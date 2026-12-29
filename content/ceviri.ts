import type { Metin } from '@/lib/i18n'

/** Ortak arayüz ve form metinleri. Proje içeriği content/projeler.ts, ana sayfa content/anasayfa.ts içinde. */
export const UI = {
  icerigeGec: { tr: 'İçeriğe geç', en: 'Skip to content' },

  formAd: { tr: 'Ad Soyad', en: 'Full name' },
  formEposta: { tr: 'E-posta', en: 'Email' },
  formMesaj: { tr: 'Mesaj', en: 'Message' },
  formGonder: { tr: 'Gönder', en: 'Send' },
  formGonderiliyor: { tr: 'Gönderiliyor…', en: 'Sending…' },
  formBasarili: {
    tr: 'Mesajınız ulaştı. Genellikle aynı gün dönerim.',
    en: 'Your message arrived. I usually reply the same day.',
  },
  formHata: {
    tr: 'Gönderilemedi. Doğrudan e-posta yazabilirsiniz:',
    en: 'Could not send. You can email me directly:',
  },
  formPostaAcildi: {
    tr: 'E-posta uygulamanız mesajla birlikte açıldı — göndermek için oradan onaylamanız yeterli.',
    en: 'Your email app opened with the message — just send it from there.',
  },
} as const satisfies Record<string, Metin>
