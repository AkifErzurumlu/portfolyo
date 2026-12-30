'use client'

import { useEffect, useRef } from 'react'
import { SAHNE } from '@/content/anasayfa'
import { projeYolu, sayiBicim, t, type Dil } from '@/lib/i18n'
import { ara, aralik, clamp, ikiUc, kaydir, sur, yumusak } from '@/lib/kaydirma'
import { izgaraKonumu, PANOLAR, yuzdeYaz } from './SahnePanolari'
import stil from './AnaSayfa.module.css'

const N = SAHNE.length

export default function ProjeSahnesi({ dil }: { dil: Dil }) {
  const sahne = useRef<HTMLElement>(null)
  const sol = useRef<HTMLDivElement>(null)
  const ekran = useRef<HTMLDivElement>(null)
  const ray = useRef<HTMLDivElement>(null)
  const kayit = useRef<HTMLDivElement>(null)
  const tr = dil === 'tr'

  /* Mobilde sol sütunun boyu, bölümlerin içeriğinden ölçülür */
  useEffect(() => {
    const kutu = sol.current!
    const bolumler = [...kutu.children]
    const halka = ekran.current!.querySelector('[data-r="halka"]')!
    const mobil = matchMedia('(max-width:860px)')

    const olc = () => {
      halka.setAttribute('viewBox', mobil.matches ? '30 30 345 200' : '0 0 400 260')
      if (!mobil.matches) {
        kutu.style.height = ''
        return
      }
      // Bölümün kutusu değil son çocuğu ölçülür, yoksa ölçüm kendini büyütür
      // Sayaç son değeriyle ölçülür: "0" açıklamanın yanına sığar, "5.000+" onu alt satıra iter
      const boylar = bolumler.map((b, i) => {
        const son = b.lastElementChild as HTMLElement
        const sayi = son.querySelector('b')!
        const simdiki = sayi.textContent
        const proje = SAHNE[i]!
        sayi.textContent = proje.sayiYaz(proje.sayi, dil)
        const boy = son.offsetTop + son.offsetHeight
        sayi.textContent = simdiki
        return boy
      })
      kutu.style.height = `${Math.max(...boylar) + 8}px`
    }

    const gozcu = new ResizeObserver(olc)
    bolumler.forEach((b) => gozcu.observe(b))
    addEventListener('resize', olc)
    document.fonts.ready.then(olc)
    olc()
    return () => {
      gozcu.disconnect()
      removeEventListener('resize', olc)
    }
  }, [dil])

  // Her proje sahnenin 1/6'sı. Projenin kendi ilerlemesi q (0–1):
  // 0.00–0.12  başlık gelir, sağdaki pano aşağıdan yukarı açılır
  // 0.08–0.24  soru · 0.26–0.42 yaptığım · 0.44–0.60 kanıt, sayı sayar, kayda satır düşer
  // 0.86–1.00  bölüm yukarı kalkar, sıradaki gelir
  useEffect(() => {
    const pano = ekran.current!
    const bul = <E extends HTMLElement | SVGElement = HTMLElement>(ad: string) =>
      pano.querySelector<E>(`[data-r="${ad}"]`)!
    const hepsi = <E extends HTMLElement | SVGElement = HTMLElement>(ad: string) => [
      ...pano.querySelectorAll<E>(`[data-r="${ad}"]`),
    ]

    const parcalar = ([...sol.current!.children] as HTMLElement[]).map((bolum, i) => {
      const panoEl = pano.children[i] as HTMLElement
      const dugme = ray.current!.children[i] as HTMLElement
      return {
        proje: SAHNE[i]!,
        bolum,
        vuruslar: [...bolum.querySelectorAll<HTMLElement>(`.${stil.vurus}`)],
        kanit: bolum.querySelector<HTMLElement>(`.${stil.kanit} b`)!,
        pano: panoEl,
        panoIc: panoEl.lastElementChild as HTMLElement,
        dugme,
        dolgu: dugme.firstElementChild as HTMLElement,
      }
    })

    const barlar = hepsi('bar')
    const yuzdeler = hepsi('yuzde')
    const asistan = bul('asistan')
    const tasinan = bul('tasinan')
    const durum = bul('durum')
    const roc = bul<SVGElement>('roc')
    const rocAlan = bul<SVGElement>('rocAlan')
    const auc = bul('auc')
    const gercek = bul<SVGElement>('gercek')
    const tahmin = bul<SVGElement>('tahmin')
    const kod = bul('kod')
    const noktalar = hepsi('nokta')
    const tuslar = hepsi('tus')
    const sayac = bul('sayac')
    const pinKat = bul('pinKat')
    const parolaKat = bul('parolaKat')
    const dilimler = hepsi<SVGElement>('dilim')
    const toplam = bul<SVGElement>('toplam')
    let sonTus = -2
    let kayitSayisi = -1

    return sur(sahne.current!, (ham) => {
      const p = aralik(ham, 0.01, 0.99)
      const etkin = Math.min(N - 1, Math.floor(p * N))
      let kayitlar = 0

      parcalar.forEach((x, i) => {
        const q = p * N - i
        const gir = i === 0 ? 1 : yumusak(aralik(q, 0, 0.12))
        const cik = i === N - 1 ? 0 : aralik(q, 0.86, 1)
        const gorunur = gir * (1 - cik)
        x.bolum.style.opacity = String(gorunur)
        x.bolum.style.transform = `translate3d(0,${(1 - gir) * 50 - ikiUc(cik) * 60}px,0)`
        x.bolum.style.visibility = gorunur > 0.001 ? 'visible' : 'hidden'
        ;(
          [
            [0.08, 0.24],
            [0.26, 0.42],
            [0.44, 0.6],
          ] as const
        ).forEach(([a, z], k) => {
          const v = yumusak(aralik(q, a, z))
          x.vuruslar[k]!.style.opacity = String(v)
          x.vuruslar[k]!.style.transform = `translate3d(0,${(1 - v) * 22}px,0)`
        })
        x.kanit.textContent = x.proje.sayiYaz(x.proje.sayi * yumusak(aralik(q, 0.44, 0.62)), dil)

        if (q >= 0.58) kayitlar += x.proje.kayit.length
        else if (i === 1 && q >= 0.36) kayitlar += 1
        else if (i === 4 && q >= 0.4) kayitlar += 1

        const ac = i === 0 ? 1 : yumusak(aralik(q, -0.08, 0.1))
        x.pano.style.clipPath = `inset(${(1 - ac) * 100}% 0 0 0 round 6px)`
        x.panoIc.style.transform = `scale(${1.08 - 0.08 * ac})`

        x.dugme.classList.toggle(stil.aktif!, i === etkin)
        x.dolgu.style.transform = `scaleX(${clamp(q)})`
      })

      // Karnova: kazanım çubukları dolar, asistan cevap verir
      const q0 = p * N
      const dol = yumusak(aralik(q0, 0.22, 0.45))
      barlar.forEach((e) => (e.style.width = `${Number(e.dataset.deger) * dol}%`))
      yuzdeler.forEach(
        (e) => (e.textContent = yuzdeYaz(Math.round(Number(e.dataset.deger) * dol), dil)),
      )
      const as = yumusak(aralik(q0, 0.4, 0.55))
      asistan.style.opacity = String(as)
      asistan.style.transform = `translate3d(0,${(1 - as) * 14}px,0)`

      // SmartScheduler: ders Çar 11.00'e gider, reddedilir, Per 13.00'e yerleşir
      const q1 = p * N - 1
      const a1 = ikiUc(aralik(q1, 0.2, 0.34))
      const a2 = ikiUc(aralik(q1, 0.44, 0.58))
      const sutun = ara(ara(0, 2, a1), 3, a2)
      const satir = ara(ara(0, 1, a1), 2, a2)
      Object.assign(tasinan.style, izgaraKonumu(sutun.toFixed(3), satir.toFixed(3)))
      const red = q1 >= 0.34 && q1 < 0.44
      const yerlesti = q1 >= 0.58
      tasinan.style.background = red
        ? 'var(--kirmizi)'
        : yerlesti
          ? 'var(--yesil)'
          : 'var(--yazi)'
      durum.textContent =
        q1 < 0.2
          ? tr
            ? 'Veritabanları dersini taşı'
            : 'Move the Databases class'
          : q1 < 0.34
            ? tr
              ? 'Çarşamba 11.00 deneniyor…'
              : 'Trying Wednesday 11:00…'
            : red
              ? tr
                ? 'Taşınamaz: öğretim üyesi çarşamba 11.00’de başka derste'
                : 'Cannot move: the lecturer teaches another class on Wednesday at 11:00'
              : yerlesti
                ? tr
                  ? 'Taşındı: bütün kısıtlar geçti'
                  : 'Moved: all constraints pass'
                : tr
                  ? 'Perşembe 13.00 deneniyor…'
                  : 'Trying Thursday 13:00…'
      durum.style.color = red ? 'var(--kirmizi)' : yerlesti ? 'var(--yesil)' : 'var(--soluk)'

      // RiskRadar: ROC eğrisi çizilir, skor sayar
      const q2 = p * N - 2
      roc.style.strokeDashoffset = String(1 - ikiUc(aralik(q2, 0.14, 0.5)))
      rocAlan.style.opacity = String(0.14 * aralik(q2, 0.45, 0.6))
      auc.textContent = sayiBicim(0.866 * yumusak(aralik(q2, 0.44, 0.62)), dil, 3)

      // Sismik: önce gerçek veri, sonra düz kalan tahmin
      const q3 = p * N - 3
      gercek.style.strokeDashoffset = String(1 - ikiUc(aralik(q3, 0.1, 0.36)))
      tahmin.style.strokeDashoffset = String(1 - ikiUc(aralik(q3, 0.3, 0.5)))

      // Şifre Kasam: sayaç 37 dakikaya çıkar, PIN ekranı yerini ana parolaya bırakır
      const q4 = p * N - 4
      const dene = aralik(q4, 0.12, 0.4)
      const deniyor = dene > 0 && dene < 1
      const kodNo = Math.min(9999, Math.floor(9999 * dene))
      sayac.textContent = Math.round(37 * dene) + (tr ? ' dk' : ' min')
      kod.textContent = String(kodNo).padStart(4, '0')
      const adim = Math.floor(dene * 400)
      noktalar.forEach((n, i) => n.classList.toggle(stil.dolu!, deniyor && i < (adim % 4) + 1))
      const tusNo = deniyor ? kodNo % 10 : -1
      if (tusNo !== sonTus) {
        tuslar.forEach((e) => e.classList.toggle(stil.bas!, e.textContent === String(tusNo)))
        sonTus = tusNo
      }
      const deg = ikiUc(aralik(q4, 0.42, 0.56))
      pinKat.style.opacity = String(1 - deg)
      pinKat.style.filter = `blur(${deg * 6}px)`
      pinKat.style.transform = `scale(${1 - deg * 0.06})`
      parolaKat.style.opacity = String(deg)
      parolaKat.style.transform = `translate3d(0,${(1 - deg) * 20}px,0)`

      // FinTrack: halka dilim dilim çizilir, toplam sayar
      const h5 = ikiUc(aralik(p * N - 5, 0.12, 0.5))
      dilimler.forEach((d) => {
        const bas = Number(d.dataset.bas)
        const pay = Number(d.dataset.pay)
        const boy = clamp((h5 - bas) / pay) * pay
        d.style.strokeDasharray = `${Math.max(0, boy - 0.004)} 1`
        d.style.strokeDashoffset = String(-bas)
      })
      toplam.textContent = '₺' + sayiBicim(Math.round(18450 * h5), dil)

      if (kayitlar !== kayitSayisi) {
        kayitSayisi = kayitlar
        const satirlar = SAHNE.flatMap((pr) => pr.kayit)
          .slice(0, kayitlar)
          .slice(-3)
          .map((k) => {
            const satirEl = document.createElement('div')
            const isaret = document.createElement('i')
            satirEl.className = stil[k.tur]!
            isaret.textContent = k.tur === 'tamam' ? '✓' : '✗'
            satirEl.append(isaret, ` ${t(k.ad, dil)} ${t(k.metin, dil)}`)
            return satirEl
          })
        if (satirlar.length === 0) {
          const bos = document.createElement('div')
          bos.textContent = tr
            ? 'kanıt kaydı boş, kaydırdıkça dolacak'
            : 'proof log is empty, it fills as you scroll'
          satirlar.push(bos)
        }
        kayit.current!.replaceChildren(...satirlar)
      }
    })
  }, [dil, tr])

  const git = (i: number) => {
    const el = sahne.current!
    const ust = el.getBoundingClientRect().top + scrollY
    const boy = el.offsetHeight - innerHeight
    kaydir(ust + boy * (0.01 + 0.98 * ((i + 0.62) / N)), { duration: 1.6 })
  }

  return (
    <section
      className={stil.sahne}
      id="isler"
      ref={sahne}
      aria-label={tr ? 'Projeler' : 'Projects'}
    >
      <div className={stil.sahne__pin}>
        <div className={stil.sol} ref={sol}>
          {SAHNE.map((p) => (
            <article key={p.slug} className={stil.bolum}>
              <span className={stil.mono}>{t(p.ust, dil)}</span>
              <h2>{t(p.ad, dil)}</h2>
              <div className={stil.vurus}>
                <span className={`${stil.mono} ${stil.etiket}`}>{tr ? 'Soru' : 'Question'}</span>
                <p className={stil.soru}>{t(p.soru, dil)}</p>
              </div>
              <div className={stil.vurus}>
                <span className={`${stil.mono} ${stil.etiket}`}>
                  {tr ? 'Yaptığım' : 'What I did'}
                </span>
                <p>{t(p.yaptim, dil)}</p>
              </div>
              <div className={stil.vurus}>
                <span className={`${stil.mono} ${stil.etiket}`}>{tr ? 'Kanıt' : 'Proof'}</span>
                <div className={p.olumsuz ? `${stil.kanit} ${stil.olumsuz}` : stil.kanit}>
                  <b>{p.sayiYaz(0, dil)}</b>
                  <span>{t(p.not, dil)}</span>
                </div>
                <a className={stil.oku} href={projeYolu(p.slug, dil)}>
                  {tr ? 'Projenin tamamını oku' : 'Read the whole project'}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className={stil.sag}>
          <div className={stil.ekran} ref={ekran}>
            {SAHNE.map((p, i) => {
              const Pano = PANOLAR[p.slug]!
              return (
                <div key={p.slug} className={stil.pano} style={{ zIndex: i + 1 }}>
                  <div className={stil.pano__ust}>
                    <span>{t(p.pano, dil)}</span>
                    <span>{tr ? 'temsili, örnek veri' : 'illustrative, sample data'}</span>
                  </div>
                  <div className={stil.pano__ic}>
                    <Pano dil={dil} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className={stil.kayit} ref={kayit} aria-live="polite" />
        </div>
        <div
          className={stil.ray}
          ref={ray}
          role="group"
          aria-label={tr ? 'Projeye git' : 'Go to project'}
        >
          {SAHNE.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={tr ? `${p.ad.tr} bölümüne git` : `Go to ${p.ad.en}`}
              onClick={() => git(i)}
            >
              <i />
              {t(p.ad, dil)}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
