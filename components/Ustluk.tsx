'use client'

import { useEffect, useRef } from 'react'
import { ERZ_PATH, ERZ_VIEW_BOX } from '@/lib/brand'
import { anaSayfaYolu, digerDil, projeYolu, type Dil } from '@/lib/i18n'
import stil from './Ustluk.module.css'

/** `slug` verilirse proje detayının, verilmezse ana sayfanın üst çubuğu. */
export default function Ustluk({ dil, slug }: { dil: Dil; slug?: string }) {
  const saat = useRef<HTMLSpanElement>(null)
  const tr = dil === 'tr'
  const karsi = digerDil(dil)
  const kok = slug ? anaSayfaYolu(dil) : ''

  useEffect(() => {
    const yaz = () => {
      if (!saat.current) return
      saat.current.textContent = new Intl.DateTimeFormat('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Istanbul',
      }).format(new Date())
    }
    yaz()
    const sayac = setInterval(yaz, 20000)
    return () => clearInterval(sayac)
  }, [])

  return (
    <header className={slug ? stil.ust : `${stil.ust} ${stil.ana}`}>
      <a
        href={kok || '#ust'}
        aria-label={slug ? (tr ? 'Ana sayfa' : 'Home') : tr ? 'Başa dön' : 'Back to top'}
      >
        <svg width="58" height="22" viewBox={ERZ_VIEW_BOX} fill="currentColor" aria-hidden="true">
          <path d={ERZ_PATH} />
        </svg>
      </a>
      {!slug && (
        <span className={stil.saat} aria-hidden="true">
          İstanbul <span ref={saat}>--:--</span>
        </span>
      )}
      <nav>
        <a href={`${kok}#isler`}>{tr ? 'Projeler' : 'Projects'}</a>
        {!slug && <a href="#yol">{tr ? 'Yol' : 'Path'}</a>}
        <a href={`${kok}#iletisim`}>{tr ? 'İletişim' : 'Contact'}</a>
        <a
          href={slug ? projeYolu(slug, karsi) : anaSayfaYolu(karsi)}
          lang={karsi}
          hrefLang={karsi}
        >
          {karsi.toUpperCase()}
        </a>
      </nav>
    </header>
  )
}
