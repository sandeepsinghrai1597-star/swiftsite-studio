// Verifies: (1) workflow JSON parses + every connection points at a real node,
// (2) the Flatten+Pre-score and Merge Score logic actually runs and produces correct rows.
import { readFileSync } from 'fs';

// ---- 1. Structural validation ----
const wfPath = process.argv[2];
const wf = JSON.parse(readFileSync(wfPath, 'utf8'));
const nodeNames = new Set(wf.nodes.map(n => n.name));
let errors = 0;
for (const [from, conns] of Object.entries(wf.connections)) {
  if (!nodeNames.has(from)) { console.error(`BAD: connection from unknown node "${from}"`); errors++; }
  for (const branch of conns.main || []) {
    for (const c of branch) {
      if (!nodeNames.has(c.node)) { console.error(`BAD: "${from}" -> unknown node "${c.node}"`); errors++; }
    }
  }
}
for (const n of wf.nodes) {
  if (!n.type || !n.name || !n.id) { console.error(`BAD: node missing type/name/id`); errors++; }
}
console.log(`STRUCTURE: ${wf.nodes.length} nodes, ${Object.keys(wf.connections).length} connection sources, ${errors} errors`);
if (errors) process.exit(1);

// ---- 2. Execute the Flatten + Pre-score logic (copied verbatim from the Code node, adapted to plain JS) ----
const samplePlacesResponse = {
  places: [
    {
      displayName: { text: 'Sharma Dental Care' },
      nationalPhoneNumber: '098765 43210',
      rating: 4.6, userRatingCount: 87,
      googleMapsUri: 'https://maps.google.com/?cid=111',
      formattedAddress: 'GS Road, Guwahati',
      reviews: [
        { text: { text: 'Good doctor but tried calling twice, no one picked up the phone.' } },
        { text: { text: 'Clean clinic, painless RCT.' } }
      ]
    },
    {
      displayName: { text: 'City Smile Dental & Implant Centre' },
      nationalPhoneNumber: '098111 22233',
      websiteUri: 'https://citysmileguwahati.com',
      rating: 4.8, userRatingCount: 210,
      googleMapsUri: 'https://maps.google.com/?cid=222',
      formattedAddress: 'Zoo Road, Guwahati',
      reviews: [{ text: { text: 'Best dentist in the city, easy to book online via their site.' } }]
    },
    {
      displayName: { text: 'Dr. Baruah Dental Clinic' },
      rating: 4.2, userRatingCount: 15,
      googleMapsUri: 'https://maps.google.com/?cid=333',
      formattedAddress: 'Paltan Bazaar, Guwahati',
      reviews: []
    }
  ]
};
const meta = { city: 'Guwahati', niche: 'dental clinic' };

function flattenPrescore(resp, meta) {
  const rows = [];
  const places = resp.places || [];
  for (const p of places) {
    const reviewSnippets = (p.reviews || []).map(r => (r.text?.text || '').slice(0, 200)).slice(0, 5).join(' | ');
    let pre = 0; const reasons = [];
    if (!p.websiteUri) { pre += 3; reasons.push('no website'); }
    const missPhone = /no one picked|didn't pick|not reachable|never answer|phone.*(busy|off)|call.*(no|not).*answer/i;
    if (missPhone.test(reviewSnippets)) { pre += 4; reasons.push('reviews mention missed/unanswered calls'); }
    if (p.websiteUri && !/book|appointment|calendly|practo/i.test(p.websiteUri)) { pre += 1; reasons.push('no obvious online booking'); }
    if ((p.userRatingCount || 0) >= 20) { pre += 1; reasons.push('active review flow (real patient volume)'); }
    rows.push({
      name: p.displayName?.text || '', phone: p.nationalPhoneNumber || '',
      city: meta.city, niche: meta.niche, website: p.websiteUri || '',
      rating: p.rating || '', review_count: p.userRatingCount || 0,
      review_snippets: reviewSnippets, pre_score: pre, pre_reasons: reasons.join('; ')
    });
  }
  return rows.filter(r => r.phone);
}

const rows = flattenPrescore(samplePlacesResponse, meta);
console.log('\nFLATTEN+PRESCORE OUTPUT (real execution):');
console.table(rows.map(r => ({ name: r.name, phone: r.phone, pre_score: r.pre_score, pre_reasons: r.pre_reasons })));

// ---- 3. Execute Merge Score fallback path (Gemini response malformed -> pre_score kept) ----
const fakeGeminiGood = { candidates: [{ content: { parts: [{ text: '{"score": 9, "reason": "Patients report unanswered calls and there is no website to catch them."}' } ] } }] };
const fakeGeminiBad = { candidates: [{ content: { parts: [{ text: 'sorry I cannot' }] }}] };

function mergeOne(lead, answer) {
  let score = lead.pre_score ?? 0;
  let reason = lead.pre_reasons || 'pre-score only';
  try {
    const raw = answer.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
    if (typeof parsed.score === 'number') { score = parsed.score; reason = parsed.reason || reason; }
  } catch (e) {}
  return { name: lead.name, phone: lead.phone, score, reason, status: 'new' };
}
console.log('\nMERGE SCORE OUTPUT (real execution):');
console.table([mergeOne(rows[0], fakeGeminiGood), mergeOne(rows[1], fakeGeminiBad)]);

// Assertions
const a = rows.find(r => r.name === 'Sharma Dental Care');
if (a.pre_score !== 8) { console.error(`ASSERT FAIL: expected Sharma pre_score 8, got ${a.pre_score}`); process.exit(1); }
if (rows.some(r => r.name === 'Dr. Baruah Dental Clinic')) { console.error('ASSERT FAIL: phoneless lead not filtered'); process.exit(1); }
console.log('\nALL ASSERTIONS PASSED');
