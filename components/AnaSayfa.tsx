'use client'

import { useRef, type CSSProperties } from 'react'
import { DIGER } from '@/content/anasayfa'
import { CV, ILETISIM } from '@/content/profil'
import { projeYolu, t, type Dil } from '@/lib/i18n'
import { useSayfa } from '@/lib/kaydirma'
import Giris from './Giris'
import IletisimFormu from './IletisimFormu'
import ImlecIsigi from './ImlecIsigi'
import ProjeSahnesi from './ProjeSahnesi'
import Ustluk from './Ustluk'
import Yol from './Yol'
import stil from './AnaSayfa.module.css'

const sira = (i: number) => ({ '--i': i }) as CSSProperties

export default function AnaSayfa({ dil }: { dil: Dil }) {
  const kok = useRef<HTMLDivElement>(null)
  const tr = dil === 'tr'
  useSayfa(kok, 1.6)

  return (
    <div className={stil.sayfa} ref={kok}>
      <ImlecIsigi />
      <Ustluk dil={dil} />
      <main id="icerik">
        <Giris dil={dil} />
        <ProjeSahnesi dil={dil} />

        <section className={stil.diger} aria-labelledby="digerBas">
          <h2 className={stil['bolum-bas']} id="digerBas" data-goster>
            {tr ? 'Bir de bunlar var' : 'There is also'}
          </h2>
          <ul>
            {DIGER.map((d, i) => (
              <li key={d.ad} data-goster style={sira(i)}>
                <h3>{d.slug ? <a href={projeYolu(d.slug, dil)}>{d.ad}</a> : d.ad}</h3>
                <p>{t(d.metin, dil)}</p>
                <span className={stil.mono}>{t(d.tur, dil)}</span>
              </li>
            ))}
          </ul>
        </section>

        <Yol dil={dil} />

        <section className={stil.iletisim} id="iletisim" aria-labelledby="iletisimBas">
          <h2 id="iletisimBas" data-goster>
            {tr ? 'Benimle çalışmak isterseniz.' : 'If you would like to work with me.'}
          </h2>
          <p className={stil.bilgi} data-goster style={sira(1)}>
            {tr
              ? 'Backend, mobil ve yapay zekâ işleri için ulaşabilirsiniz. Şubat 2027’den itibaren staj yerimi arıyorum.'
              : 'Reach out about backend, mobile and AI work. I am looking for an internship from February 2027.'}
          </p>
          <div className={stil.iletisim__izgara}>
            <div data-goster style={sira(2)}>
              <a
                className={`${stil.hap} ${stil.dolu} ${stil.eposta}`}
                href={`mailto:${ILETISIM.eposta}`}
              >
                {ILETISIM.eposta}
              </a>
              <ul className={stil.baglantilar}>
                {[
                  ['LinkedIn', ILETISIM.linkedin],
                  ['GitHub', ILETISIM.github],
                  [tr ? 'CV’yi indir' : 'Download CV', CV[dil]],
                ].map(([ad, adres]) => (
                  <li key={ad}>
                    <a href={adres}>
                      {ad} <span aria-hidden="true">›</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <IletisimFormu dil={dil} />
          </div>
          <div className={`${stil['alt-cubuk']} ${stil.mono}`}>
            <span>{tr ? 'Emin Akif Erzurumlu, İstanbul' : 'Emin Akif Erzurumlu, Istanbul'}</span>
            <span>erzurumlu.dev</span>
          </div>
        </section>
      </main>
    </div>
  )
}
