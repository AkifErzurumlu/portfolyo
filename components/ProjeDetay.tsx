'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import type { Proje } from '@/content/projeler'
import { anaSayfaYolu, projeAdi, projeYolu, t, tListe, type Dil } from '@/lib/i18n'
import { abone, clamp, useSayfa } from '@/lib/kaydirma'
import ImlecIsigi from './ImlecIsigi'
import Ustluk from './Ustluk'
import stil from './ProjeDetay.module.css'

const sira = (i: number) => ({ '--i': i }) as CSSProperties

export default function ProjeDetay({
  proje,
  siradaki,
  dil,
}: {
  proje: Proje
  siradaki: Proje
  dil: Dil
}) {
  const kok = useRef<HTMLDivElement>(null)
  const cubuk = useRef<HTMLDivElement>(null)
  const icindekiler = useRef<HTMLOListElement>(null)
  const bolumKabi = useRef<HTMLDivElement>(null)
  const son = useRef<HTMLElement>(null)
  const sonAd = useRef<HTMLSpanElement>(null)
  const tr = dil === 'tr'
  useSayfa(kok, 1.4, 0.14)

  /* Okuma çubuğu, içindekiler ve kaydırdıkça yerine oturan sıradaki proje adı */
  useEffect(() => {
    const linkler = [...icindekiler.current!.querySelectorAll('a')]
    const bolumler = [...bolumKabi.current!.children]
    let sonAktif = -1
    return abone(() => {
      const max = document.documentElement.scrollHeight - innerHeight
      cubuk.current!.style.transform = `scaleX(${clamp(scrollY / Math.max(1, max))})`

      let aktif = -1
      bolumler.forEach((b, k) => {
        if (b.getBoundingClientRect().top < innerHeight * 0.45) aktif = k
      })
      if (aktif !== sonAktif) {
        linkler.forEach((l, k) => l.classList.toggle(stil.aktif!, k === aktif))
        sonAktif = aktif
      }

      const r = son.current!.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight) return
      const e = 1 - (1 - clamp((innerHeight - r.top) / (innerHeight * 1.1))) ** 3
      sonAd.current!.style.opacity = String(0.15 + 0.85 * e)
      sonAd.current!.style.transform = `translate3d(${(1 - e) * 12}vw,0,0) scale(${0.7 + 0.3 * e})`
    })
  }, [])

  const bolumler: { id: string; baslik: string; icerik: ReactNode }[] = [
    {
      id: 'sorun',
      baslik: tr ? 'Sorun' : 'The problem',
      icerik: (
        <p className={stil.buyuk} data-goster>
          {t(proje.problem, dil)}
        </p>
      ),
    },
    {
      id: 'yaklasim',
      baslik: tr ? 'Nasıl çözdüm' : 'How I solved it',
      icerik: (
        <ol className={stil.adimlar}>
          {tListe(proje.yaklasim, dil).map((adim, k) => (
            <li key={k} data-goster style={sira(k)}>
              <span>{String(k + 1).padStart(2, '0')}</span>
              <p>{adim}</p>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'rol',
      baslik: tr ? 'Benim işim' : 'My part',
      icerik: <p data-goster>{t(proje.benimIsim, dil)}</p>,
    },
    {
      id: 'sonuc',
      baslik: tr ? 'Sonuç' : 'Outcome',
      icerik: (
        <>
          <p className={stil.buyuk} data-goster>
            {t(proje.sonuc, dil)}
          </p>
          {proje.kisit && (
            <div className={stil.kisit} data-goster>
              <span className={stil.mono}>{tr ? 'Bilinen kısıt' : 'Known limitation'}</span>
              {t(proje.kisit, dil)}
            </div>
          )}
        </>
      ),
    },
    {
      id: 'ogrendigim',
      baslik: tr ? 'Öğrendiğim' : 'What I learned',
      icerik: (
        <p className={stil.alinti} data-goster>
          {t(proje.ogrenilen, dil)}
        </p>
      ),
    },
    {
      id: 'yigin',
      baslik: tr ? 'Kullandıklarım' : 'Built with',
      icerik: (
        <>
          <ul className={stil.yigin} data-goster>
            {proje.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className={stil.baglar} data-goster style={sira(1)}>
            {proje.canli && (
              <a className={`${stil.hap} ${stil.dolu}`} href={proje.canli}>
                {tr ? 'Canlı uygulamayı aç' : 'Open the live app'}
              </a>
            )}
            {proje.repo && (
              <a className={stil.hap} href={proje.repo}>
                {tr ? 'Kaynak kodu GitHub’da' : 'Source on GitHub'}
              </a>
            )}
          </div>
          {proje.repoNot && (
            <p className={stil.not} data-goster>
              {t(proje.repoNot, dil)}
            </p>
          )}
        </>
      ),
    },
  ]

  return (
    <div className={stil.sayfa} ref={kok}>
      <div className={stil.ilerleme} ref={cubuk} aria-hidden="true" />
      <ImlecIsigi />
      <Ustluk dil={dil} slug={proje.slug} />
      <main id="icerik">
        <section className={stil.kapak}>
          <a className={stil.geri} href={`${anaSayfaYolu(dil)}#isler`}>
            {/* Ok işareti Hanken Grotesk'te yok; yedek yazı tipi mockup'takiyle aynı kalsın */}
            <span style={{ fontFamily: 'system-ui' }}>←</span> {tr ? 'Bütün projeler' : 'All projects'}
          </a>
          <span className={stil.mono}>
            {proje.yil} · {t(proje.tur, dil)}
          </span>
          <h1>{projeAdi(proje, dil)}</h1>
          <p className={stil.ozet}>{t(proje.ozet, dil)}</p>
          <dl className={stil.kunye}>
            <div>
              <dt>{tr ? 'Rol' : 'Role'}</dt>
              <dd>{t(proje.rol, dil)}</dd>
            </div>
            <div>
              <dt>{tr ? 'Kapsam' : 'Scope'}</dt>
              <dd>{t(proje.tur, dil)}</dd>
            </div>
            <div>
              <dt>{tr ? 'Yıl' : 'Year'}</dt>
              <dd>{proje.yil}</dd>
            </div>
          </dl>
        </section>

        <div className={stil.govde}>
          <ol className={stil.icindekiler} ref={icindekiler}>
            {bolumler.map((b) => (
              <li key={b.id}>
                <a href={`#${b.id}`}>{b.baslik}</a>
              </li>
            ))}
          </ol>
          <div className={stil.bolumler} ref={bolumKabi}>
            {bolumler.map((b) => (
              <section key={b.id} id={b.id} aria-labelledby={`${b.id}-b`}>
                <h2 id={`${b.id}-b`} data-goster>
                  {b.baslik}
                </h2>
                {b.icerik}
              </section>
            ))}
          </div>
        </div>

        <section
          className={stil.siradaki}
          ref={son}
          aria-label={tr ? 'Sıradaki proje' : 'Next project'}
        >
          <div className={stil.siradaki__pin}>
            <span className={stil.mono}>{tr ? 'Sıradaki proje' : 'Next project'}</span>
            <a href={projeYolu(siradaki.slug, dil)}>
              <span className={stil.ad} ref={sonAd}>
                {projeAdi(siradaki, dil)}
              </span>
              <span className={stil.ozet}>{t(siradaki.ozet, dil)}</span>
            </a>
          </div>
        </section>
        <div className={`${stil['alt-cubuk']} ${stil.mono}`}>
          <span>Emin Akif Erzurumlu, {tr ? 'İstanbul' : 'Istanbul'}</span>
          <span>erzurumlu.dev</span>
        </div>
      </main>
    </div>
  )
}
