import { ca } from './ca'
import { en } from './en'
import { es } from './es'
import type { Dictionary, Locale } from './types'

export type { Dictionary, Locale }

export const LOCALES: { code: Locale; label: string; path: string; hreflang: string }[] = [
  { code: 'en', label: 'English', path: '/', hreflang: 'en' },
  { code: 'es', label: 'Español', path: '/es/', hreflang: 'es' },
  { code: 'ca', label: 'Valencià', path: '/ca/', hreflang: 'ca-ES-valencia' },
]

export const DICTIONARIES: Record<Locale, Dictionary> = { en, es, ca }

export const LINKS = {
  demo: 'https://kincharityops-demo.pages.dev',
  repo: 'https://github.com/llyorshch/kincharityops',
  issues: 'https://github.com/llyorshch/kincharityops/issues',
  license: 'https://github.com/llyorshch/kincharityops/blob/main/LICENSE',
  video: '/video/kincharityops-intro.mp4',
  poster: '/video/poster.jpg',
}

export const DEMO_USER = { email: 'admin@demo.example', password: 'demo-password' }
