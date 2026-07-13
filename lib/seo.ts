import type { Metadata } from 'next'
import { SITE_CONFIG } from './config'

// Builds an absolute URL on the canonical site origin. Single source of truth —
// change SITE_CONFIG.siteUrl (e.g. when moving to a custom domain) and every
// canonical, OG url, sitemap entry, and schema @id follows.
export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE_CONFIG.siteUrl).toString()
}

type PageMeta = {
  title: string
  description: string
  /** Route path starting with "/", e.g. "/services" */
  path: string
  ogTitle?: string
  ogDescription?: string
}

// One helper for every route so canonical + Open Graph stay consistent and no
// page silently drops the OG image (page-level `openGraph` replaces the root
// layout's wholesale — it does not merge).
export function pageMetadata({ title, description, path, ogTitle, ogDescription }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: absoluteUrl(path),
      siteName: SITE_CONFIG.siteName,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle ?? title,
      description: ogDescription ?? description,
    },
  }
}
