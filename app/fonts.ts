import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Instrument_Serif,
  JetBrains_Mono,
} from 'next/font/google'

// Değişken ağırlık: opsz ekseni yalnız böyle yükleniyor, büyük başlıklar ona bağlı.
const ekran = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-ekran',
  display: 'swap',
})
const govde = Hanken_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-govde',
  display: 'swap',
})
const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: 'italic',
  variable: '--font-serif',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const FONT_DEGISKENLERI = [ekran, govde, serif, mono].map((f) => f.variable).join(' ')
