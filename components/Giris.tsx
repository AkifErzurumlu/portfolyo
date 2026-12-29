'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import type { Dil } from '@/lib/i18n'
import { aralik, ikiUc, sur, yumusak } from '@/lib/kaydirma'
import stil from './AnaSayfa.module.css'

const harfler = (metin: string, bas: number) =>
  [...metin].map((h, i) => (
    <span
      key={i}
      className={stil.harf}
      aria-hidden="true"
      style={{ '--i': i + bas } as CSSProperties}
    >
      {h === ' ' ? '\u00a0' : h}
    </span>
  ))

/** Harfler yükselir, sonra isim iki yana açılıp niyet cümlesi görünür. */
export default function Giris({ dil }: { dil: Dil }) {
  const bolum = useRef<HTMLElement>(null)
  const s1 = useRef<HTMLSpanElement>(null)
  const s2 = useRef<HTMLSpanElement>(null)
  const niyet = useRef<HTMLDivElement>(null)
  const alt = useRef<HTMLDivElement>(null)
  const tr = dil === 'tr'

  // 0.00–0.55  isim iki yana açılır ve söner
  // 0.25–0.60  niyet cümlesi gelir
  // 0.80–1.00  niyet cümlesi yukarı kalkar, sahne başlar
  useEffect(() => {
    const sol = s1.current!.style
    const sag = s2.current!.style
    const orta = niyet.current!.style
    const altta = alt.current!.style
    return sur(bolum.current!, (p) => {
      const ac = ikiUc(aralik(p, 0, 0.55))
      sol.transform = `translate3d(${-ac * 60}vw,0,0)`
      sag.transform = `translate3d(${ac * 60}vw,0,0)`
      sol.opacity = sag.opacity = String(1 - aralik(p, 0.2, 0.5))
      altta.opacity = String(1 - aralik(p, 0, 0.18))
      const gel = yumusak(aralik(p, 0.25, 0.6))
      const git = aralik(p, 0.8, 1)
      orta.opacity = String(gel * (1 - git))
      orta.transform = `translate3d(0,${(1 - gel) * 40 - git * 60}px,0) scale(${0.94 + gel * 0.06})`
    })
  }, [])

  return (
    <section className={stil.giris} id="ust" ref={bolum} aria-label={tr ? 'Giriş' : 'Intro'}>
      <div className={stil.giris__pin}>
        <h1 className={stil.ad} aria-label="Emin Akif Erzurumlu">
          <span className={stil.satir} ref={s1}>
            {harfler('Emin Akif', 0)}
          </span>
          <span className={stil.satir} ref={s2}>
            {harfler('Erzurumlu', 9)}
          </span>
        </h1>
        <div className={stil.niyet} ref={niyet}>
          <p>
            {tr
              ? 'Altı proje. Her birinde bir soru, yaptığım iş ve bir kanıt.'
              : 'Six projects. Each with a question, the work I did and a proof.'}
          </p>
        </div>
        <div className={stil.giris__alt} ref={alt}>
          <p>
            {tr ? 'Çalıştığını ' : 'I write software I can '}
            <span className={stil.serif}>{tr ? 'kanıtlayabildiğim' : 'prove'}</span>
            {tr
              ? ' yazılımlar yazıyorum. Backend ve yapay zekâ, yazılım mühendisliği 4. sınıf.'
              : ' works. Backend and AI, final-year software engineering student.'}
          </p>
        </div>
      </div>
    </section>
  )
}
