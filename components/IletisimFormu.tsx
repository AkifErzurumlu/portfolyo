'use client'

import { useState, type CSSProperties, type FormEvent } from 'react'
import { UI } from '@/content/ceviri'
import { FORM_ANAHTARI, FORM_UC_NOKTASI, ILETISIM } from '@/content/profil'
import { t, type Dil } from '@/lib/i18n'
import stil from './AnaSayfa.module.css'

type Durum = 'bosta' | 'gonderiliyor' | 'basarili' | 'hata' | 'posta'

/**
 * Site saf statik olduğu için formu alacak bir sunucumuz yok.
 *
 * FORM_ANAHTARI tanımlıysa gönderi Web3Forms'a gider. Tanımlı değilse ya da
 * istek başarısız olursa mesaj `mailto` ile kullanıcının e-posta istemcisinde
 * önceden doldurulmuş olarak açılır. İki yolda da mesaj kaybolmaz — bir iş
 * başvurusunu sessizce yutmak, formu hiç koymamaktan kötüdür.
 */
export default function IletisimFormu({ dil }: { dil: Dil }) {
  const [durum, setDurum] = useState<Durum>('bosta')

  const postaAc = (ad: string, eposta: string, mesaj: string) => {
    const konu = encodeURIComponent(
      dil === 'tr' ? `Portfolyo üzerinden mesaj — ${ad}` : `Message from portfolio — ${ad}`,
    )
    const govde = encodeURIComponent(`${mesaj}\n\n—\n${ad}\n${eposta}`)
    window.location.href = `mailto:${ILETISIM.eposta}?subject=${konu}&body=${govde}`
    setDurum('posta')
  }

  async function gonder(olay: FormEvent<HTMLFormElement>) {
    olay.preventDefault()
    const form = olay.currentTarget
    const veri = new FormData(form)

    const ad = String(veri.get('ad') ?? '').trim()
    const eposta = String(veri.get('eposta') ?? '').trim()
    const mesaj = String(veri.get('mesaj') ?? '').trim()

    // Bal küpü doldurulmuşsa gönderen bir bot. Sessizce başarılı gösteriyoruz:
    // bota hata dönmek, ona neyi atlaması gerektiğini öğretir.
    if (String(veri.get('website') ?? '')) {
      setDurum('basarili')
      form.reset()
      return
    }

    if (!FORM_ANAHTARI) {
      postaAc(ad, eposta, mesaj)
      form.reset()
      return
    }

    setDurum('gonderiliyor')

    try {
      const yanit = await fetch(FORM_UC_NOKTASI, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_ANAHTARI,
          subject: `Portfolyo — ${ad}`,
          name: ad,
          email: eposta,
          message: mesaj,
        }),
      })

      if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`)

      setDurum('basarili')
      form.reset()
    } catch {
      setDurum('hata')
    }
  }

  return (
    <form
      className={stil.form}
      onSubmit={gonder}
      data-goster
      style={{ '--i': 3 } as CSSProperties}
    >
      <label htmlFor="f-ad">{t(UI.formAd, dil)}</label>
      <input
        id="f-ad"
        name="ad"
        autoComplete="name"
        required
        maxLength={80}
        disabled={durum === 'gonderiliyor'}
      />
      <label htmlFor="f-eposta">{t(UI.formEposta, dil)}</label>
      <input
        id="f-eposta"
        name="eposta"
        type="email"
        autoComplete="email"
        required
        maxLength={120}
        disabled={durum === 'gonderiliyor'}
      />
      <label htmlFor="f-mesaj">{t(UI.formMesaj, dil)}</label>
      <textarea
        id="f-mesaj"
        name="mesaj"
        rows={6}
        required
        maxLength={2000}
        disabled={durum === 'gonderiliyor'}
      />
      <input
        className={stil.bal}
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className={stil.form__alt}>
        <button
          className={`${stil.hap} ${stil.dolu}`}
          type="submit"
          disabled={durum === 'gonderiliyor'}
        >
          {t(durum === 'gonderiliyor' ? UI.formGonderiliyor : UI.formGonder, dil)}
        </button>
        <span className={stil.form__durum} role="status">
          {durum === 'basarili' && t(UI.formBasarili, dil)}
          {durum === 'posta' && t(UI.formPostaAcildi, dil)}
          {durum === 'hata' && (
            <>
              {t(UI.formHata, dil)}{' '}
              <a href={`mailto:${ILETISIM.eposta}`}>{ILETISIM.eposta}</a>
            </>
          )}
        </span>
      </div>
    </form>
  )
}
