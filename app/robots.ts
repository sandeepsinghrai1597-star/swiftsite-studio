import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/config'

const BASE = SITE_CONFIG.siteUrl

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/thank-you'] },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  }
}
