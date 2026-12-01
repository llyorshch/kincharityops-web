export type Locale = 'en' | 'es' | 'ca'

export interface Item {
  title: string
  text: string
}

export interface Dictionary {
  lang: string
  ogLocale: string
  meta: { title: string; description: string }
  skip: string
  nav: { features: string; video: string; screens: string; privacy: string; openSource: string; faq: string; demo: string }
  langLabel: string
  hero: {
    eyebrow: string
    title: string
    lead: string
    ctaDemo: string
    ctaVideo: string
    note: string
  }
  video: { title: string; text: string; caption: string; fallback: string }
  audience: { title: string; text: string; points: string[] }
  features: { title: string; lead: string; items: Item[] }
  screens: { title: string; lead: string; items: { key: 'dashboard' | 'fees' | 'duplicates' | 'reports'; title: string; text: string; alt: string }[] }
  privacy: { title: string; lead: string; items: Item[] }
  how: { title: string; lead: string; steps: Item[]; costTitle: string; costText: string }
  openSource: { title: string; text: string; ctaCode: string; ctaIssues: string; license: string }
  roadmap: { title: string; lead: string; items: string[] }
  faq: { title: string; items: { q: string; a: string }[] }
  final: { title: string; text: string; ctaDemo: string; credentials: string; user: string; password: string }
  footer: { tagline: string; code: string; demo: string; license: string; data: string }
  notFound: { title: string; text: string; back: string }
}
