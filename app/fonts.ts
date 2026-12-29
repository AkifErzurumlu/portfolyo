import localFont from 'next/font/local'

// Dosyalar Google Fonts'tan, projede duruyor: Vercel'de next/font/google derlemeyi düşürüyordu
// (Google oraya uzantısız adres döndürüyor, Next'in yükleyicisi bunu çözemiyor).
// Yedek yazı tipleri globals.css'te: next/local yedeği latin parçasının hemen arkasına koyuyor,
// ş, ğ, ı harfleri latin-ext yerine Arial'e düşerdi.
// next/font seçenekleri sabit değer istiyor, bu yüzden aralıklar tekrar ediyor.
const ekran = localFont({
  src: './yazi/bricolage-latin.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-ekran',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }],
})
const ekranExt = localFont({
  src: './yazi/bricolage-latin-ext.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-ekran-ext',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF' }],
})
const govde = localFont({
  src: './yazi/hanken-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-govde',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }],
})
const govdeExt = localFont({
  src: './yazi/hanken-latin-ext.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-govde-ext',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF' }],
})
const serif = localFont({
  src: './yazi/instrument-latin.woff2',
  weight: '400',
  style: 'italic',
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }],
})
const serifExt = localFont({
  src: './yazi/instrument-latin-ext.woff2',
  weight: '400',
  style: 'italic',
  variable: '--font-serif-ext',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF' }],
})
const mono = localFont({
  src: './yazi/jetbrains-latin.woff2',
  weight: '400 500',
  style: 'normal',
  variable: '--font-mono',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }],
})
const monoExt = localFont({
  src: './yazi/jetbrains-latin-ext.woff2',
  weight: '400 500',
  style: 'normal',
  variable: '--font-mono-ext',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF' }],
})

export const FONT_DEGISKENLERI = [ekran, ekranExt, govde, govdeExt, serif, serifExt, mono, monoExt]
  .map((f) => f.variable)
  .join(' ')
