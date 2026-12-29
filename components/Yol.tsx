'use client'

import { useEffect, useRef } from 'react'
import { YOL } from '@/content/anasayfa'
import { t, type Dil } from '@/lib/i18n'
import { abone, clamp } from '@/lib/kaydirma'
import stil from './AnaSayfa.module.css'

/** Çizgi kaydırmayla dolar, geçilen durak yanar. */
export default function Yol({ dil }: { dil: Dil }) {
  const liste = useRef<HTMLOListElement>(null)
  const dolgu = useRef<HTMLSpanElement>(null)
  const tr = dil === 'tr'

  useEffect(() => {
    const ol = liste.current!
    const duraklar = [...ol.querySelectorAll('li')]
    return abone(() => {
      const r = ol.getBoundingClientRect()
      const oran = clamp((innerHeight * 0.62 - r.top) / r.height)
      dolgu.current!.style.transform = `scaleY(${oran})`
      duraklar.forEach((d) =>
        d.classList.toggle(stil.gecti!, (d.offsetTop + 10) / r.height <= oran + 0.001),
      )
    })
  }, [])

  return (
    <section className={stil.yol} id="yol" aria-labelledby="yolBas">
      <div className={stil.yol__bas}>
        <h2 className={stil['bolum-bas']} id="yolBas">
          {tr ? 'Buraya nasıl geldim' : 'How I got here'}
        </h2>
        <p>
          {tr
            ? 'Topkapı Üniversitesi’nde yazılım mühendisliği okuyorum. Çizgi kaydırdıkça bugüne, sonra aradığım yere uzanıyor.'
            : 'I study software engineering at Topkapı University. As you scroll, the line runs to today, then to where I want to be next.'}
        </p>
      </div>
      <ol ref={liste}>
        <span className={stil.dolgu} ref={dolgu} aria-hidden="true" />
        {YOL.map((d) => (
          <li key={d.tarih.tr} className={d.hedef ? stil.hedef : undefined}>
            <span className={stil.mono}>{t(d.tarih, dil)}</span>
            <h3>{t(d.baslik, dil)}</h3>
            <p>{t(d.metin, dil)}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
