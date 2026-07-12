'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { Volume2, VolumeX, RotateCcw, Send } from 'lucide-react'

// Scripted, deterministic demo chat for a fictional business ("Bright Dental
// Co."). No API calls, no storage — every reply is canned and chosen by
// simple intent matching, so the demo behaves identically for every visitor.

type Msg = { id: number; from: 'bot' | 'user'; text: string }
type Chip = { label: string; intent: string }

type BotTurn = { replies: string[]; chips: Chip[] }

// When NEXT_PUBLIC_CHAT_LIVE === 'true' (and /api/chat is wired to n8n), the
// demo becomes a real agent: free-text goes to the live pipeline. Otherwise the
// deterministic scripted demo below runs, unchanged.
const LIVE = process.env.NEXT_PUBLIC_CHAT_LIVE === 'true'

const LIVE_WELCOME: BotTurn = {
  replies: [
    "Hi! 👋 I'm a live AI assistant. Ask me anything about the business and I'll answer in real time — pricing, availability, or booking.",
  ],
  chips: [],
}

const WELCOME: BotTurn = {
  replies: [
    "Hi! 👋 I'm the Bright Dental Co. assistant. I can book appointments, answer pricing questions, or take a message — even when the office is closed. What can I do for you?",
  ],
  chips: [
    { label: '📅 Book an appointment', intent: 'book' },
    { label: '💵 How much is teeth whitening?', intent: 'pricing' },
    { label: '🌙 Is the office open right now?', intent: 'hours' },
  ],
}

const DEFAULT_CHIPS: Chip[] = [
  { label: 'Book an appointment', intent: 'book' },
  { label: 'Ask about pricing', intent: 'pricing' },
  { label: 'Talk to a human', intent: 'handoff' },
]

function botTurn(intent: string): BotTurn {
  if (intent.startsWith('book-slot:')) {
    const slot = intent.slice('book-slot:'.length)
    return {
      replies: [
        `Done — you're booked for ${slot} with Dr. Patel. 📅 A confirmation just went out by text.`,
        'And the owner got an instant WhatsApp notification with your details — no lead ever sits unseen. Anything else I can help with?',
      ],
      chips: DEFAULT_CHIPS,
    }
  }
  switch (intent) {
    case 'book':
      return {
        replies: ['Happy to! Here are the next openings — which one suits you?'],
        chips: [
          { label: 'Tomorrow, 8:00am', intent: 'book-slot:tomorrow at 8:00am' },
          { label: 'Thursday, 2:30pm', intent: 'book-slot:Thursday at 2:30pm' },
          { label: 'Friday, 10:15am', intent: 'book-slot:Friday at 10:15am' },
        ],
      }
    case 'pricing':
      return {
        replies: [
          'Teeth whitening at Bright Dental is $249 for an in-office session, or $99 for a take-home kit.',
          "I can quote that instantly because I'm trained on the clinic's real price list — I never guess. Want me to book you in?",
        ],
        chips: [
          { label: 'Yes, book me in', intent: 'book' },
          { label: 'Ask something else', intent: 'handoff' },
        ],
      }
    case 'hours':
      return {
        replies: [
          "It's after hours right now — the office opens tomorrow at 8:00am. But that's exactly why I'm here 🙂",
          'I can book you an appointment now, or take a message the team will see first thing. Which would you like?',
        ],
        chips: [
          { label: 'Book an appointment', intent: 'book' },
          { label: 'Leave a message', intent: 'message' },
        ],
      }
    case 'message':
      return {
        replies: ["Sure — type your message below and I'll deliver it with your details the moment the team opens up."],
        chips: [],
      }
    case 'message-taken':
      return {
        replies: [
          "Got it ✅ Your message is in the team's inbox, and the owner has been pinged by SMS.",
          "You'll hear back first thing tomorrow. Anything else while you're here?",
        ],
        chips: DEFAULT_CHIPS,
      }
    case 'emergency':
      return {
        replies: [
          "That sounds painful — let's get you seen quickly.",
          "I've flagged this as urgent and notified the on-call line by SMS. The first emergency slot is tomorrow at 8:00am — want me to hold it for you?",
        ],
        chips: [
          { label: 'Yes, book 8:00am', intent: 'book-slot:tomorrow at 8:00am (urgent)' },
          { label: 'Leave a message instead', intent: 'message' },
        ],
      }
    case 'insurance':
      return {
        replies: [
          'Bright Dental accepts most major plans, including Delta Dental and Cigna.',
          "For your specific plan, I'll have the front desk confirm coverage before your visit — want me to book you in and note your insurer?",
        ],
        chips: [
          { label: 'Book an appointment', intent: 'book' },
          { label: 'Leave a message', intent: 'message' },
        ],
      }
    case 'handoff':
      return {
        replies: [
          'Of course — a human is always one tap away. This is a rule the owner sets, not something I decide.',
          "I've texted the owner to call you back; during office hours that's usually within minutes. During the demo, feel free to keep testing me instead 🙂",
        ],
        chips: DEFAULT_CHIPS,
      }
    default:
      return {
        replies: [
          "Good question — I'll pass that to the front desk so you get an exact answer, and I've noted it with your chat.",
          'In the meantime I can book an appointment, quote pricing, or take a message.',
        ],
        chips: DEFAULT_CHIPS,
      }
  }
}

function matchIntent(text: string): string {
  const t = text.toLowerCase()
  if (/(book|appoint|schedul|slot|come in)/.test(t)) return 'book'
  if (/(emergency|pain|hurts|broke|chipped|cracked|swollen)/.test(t)) return 'emergency'
  if (/(price|cost|how much|fee|whiten)/.test(t)) return 'pricing'
  if (/(insurance|covered|delta|cigna|plan)/.test(t)) return 'insurance'
  if (/(open|hours|closed|tonight|weekend)/.test(t)) return 'hours'
  if (/(human|person|someone|real|staff|owner|talk to)/.test(t)) return 'handoff'
  if (/(message|voicemail|call me|callback)/.test(t)) return 'message'
  return 'fallback'
}

export default function DemoChat() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [chips, setChips] = useState<Chip[]>([])
  const [typing, setTyping] = useState(false)
  const [busy, setBusy] = useState(false)
  const [input, setInput] = useState('')
  const [sound, setSound] = useState(false)
  const [awaitingMessage, setAwaitingMessage] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  const idRef = useRef(0)
  const aliveRef = useRef(true)
  const soundRef = useRef(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  soundRef.current = sound

  const blip = useCallback(() => {
    if (!soundRef.current) return
    try {
      if (!audioCtxRef.current) audioCtxRef.current = new AudioContext()
      const ctx = audioCtxRef.current
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.value = 740
      gain.gain.setValueAtTime(0.06, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18)
      osc.connect(gain).connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.18)
    } catch {
      // audio unavailable — demo works fine silently
    }
  }, [])

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

  const playBot = useCallback(async (turn: BotTurn) => {
    setBusy(true)
    setChips([])
    for (const text of turn.replies) {
      setTyping(true)
      await sleep(Math.min(500 + text.length * 9, 1500))
      if (!aliveRef.current) return
      setTyping(false)
      setMessages((m) => [...m, { id: ++idRef.current, from: 'bot', text }])
      blip()
      await sleep(280)
      if (!aliveRef.current) return
    }
    setChips(turn.chips)
    setBusy(false)
  }, [blip])

  // Live mode: send the visitor's message to the real agent via /api/chat.
  const callLiveAgent = useCallback(async (text: string) => {
    setBusy(true)
    setChips([])
    setTyping(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json().catch(() => ({}))
      if (!aliveRef.current) return
      setTyping(false)
      const reply =
        res.ok && data?.reply
          ? data.reply
          : "Sorry — I couldn't reach the assistant just now. Please try again, or leave your details and the team will follow up."
      setMessages((m) => [...m, { id: ++idRef.current, from: 'bot', text: reply }])
      blip()
    } catch {
      if (!aliveRef.current) return
      setTyping(false)
      setMessages((m) => [
        ...m,
        { id: ++idRef.current, from: 'bot', text: 'Sorry — connection issue. Please try again in a moment.' },
      ])
    } finally {
      if (aliveRef.current) setBusy(false)
    }
  }, [blip])

  // Opening message (and replay on reset)
  useEffect(() => {
    aliveRef.current = true
    setMessages([])
    setChips([])
    setAwaitingMessage(false)
    const t = setTimeout(() => playBot(LIVE ? LIVE_WELCOME : WELCOME), 400)
    return () => {
      aliveRef.current = false
      clearTimeout(t)
    }
  }, [resetKey, playBot])

  // Keep newest message in view (scrolls the chat pane only, never the page)
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing, chips])

  const send = (text: string, intent: string) => {
    if (busy) return
    setMessages((m) => [...m, { id: ++idRef.current, from: 'user', text }])
    if (intent === 'message') setAwaitingMessage(true)
    void playBot(botTurn(intent))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    if (LIVE) {
      setMessages((m) => [...m, { id: ++idRef.current, from: 'user', text }])
      void callLiveAgent(text)
      return
    }
    if (awaitingMessage) {
      setAwaitingMessage(false)
      setMessages((m) => [...m, { id: ++idRef.current, from: 'user', text }])
      void playBot(botTurn('message-taken'))
      return
    }
    send(text, matchIntent(text))
  }

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] overflow-hidden flex flex-col h-[480px]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06] bg-[#0d1424]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#06B6D4]/15 flex items-center justify-center text-lg" aria-hidden>
            🦷
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Bright Dental Co.</p>
            <p className="text-[#10B981] text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" aria-hidden />
              AI agent · always online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white/30 border border-white/10 rounded-full px-2.5 py-1 mr-1">
            {LIVE ? 'Live agent' : 'Live demo'}
          </span>
          <button
            type="button"
            onClick={() => setSound((s) => !s)}
            aria-pressed={sound}
            aria-label={sound ? 'Mute demo sounds' : 'Enable demo sounds'}
            className="text-white/40 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            aria-label="Restart demo conversation"
            className="text-white/40 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" role="log" aria-live="polite" aria-label="Demo chat conversation">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.from === 'user'
                  ? 'bg-[#2563EB] text-white rounded-br-md'
                  : 'bg-white/[0.06] text-white/85 rounded-bl-md border border-white/[0.05]'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start" aria-hidden>
            <div className="bg-white/[0.06] border border-white/[0.05] rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5 items-center">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick replies */}
      {chips.length > 0 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => send(c.label.replace(/^[^A-Za-z]+/, ''), c.intent)}
              className="text-xs font-semibold text-[#06B6D4] border border-[#06B6D4]/30 hover:bg-[#06B6D4]/10 rounded-full px-3.5 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form onSubmit={onSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-white/[0.06]">
        <label htmlFor="demo-chat-input" className="sr-only">
          Type a message to the demo agent
        </label>
        <input
          id="demo-chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={awaitingMessage ? 'Type the message to leave…' : 'Try: "Do you take Cigna?"'}
          autoComplete="off"
          className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#2563EB]/60 focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send message"
          className="bg-[#2563EB] hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-all"
        >
          <Send size={16} />
        </button>
      </form>

      <p className="text-center text-white/20 text-[10px] pb-2.5 px-4">
        {LIVE
          ? 'Connected to a live AI agent — answers in real time from its trained knowledge base.'
          : 'Scripted demo for a fictional clinic — your agent gets trained on your real business.'}
      </p>
    </div>
  )
}
