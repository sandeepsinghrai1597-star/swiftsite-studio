import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/config'

const BASE = SITE_CONFIG.siteUrl

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`,         lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ai-systems`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ai-systems/chat-agent`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ai-systems/voice-receptionist`,lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ai-systems/lead-automation`,   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/for/dentists`,     lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/for/contractors`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/for/salons`,       lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/for/real-estate`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/portfolio`,lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/about`,    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/portfolio/profix-plumbing`,         lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/portfolio/luxe-hair-studio`,        lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/portfolio/casa-bella-dining`,       lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/portfolio/peak-performance-coaching`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/portfolio/metro-realty-group`,      lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/portfolio/summit-hvac-services`,    lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
  ]
}
