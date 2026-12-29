import type { Dil, Metin } from '@/lib/i18n'
import { sayiBicim } from '@/lib/i18n'

export type SahneProjesi = {
  slug: string
  ad: Metin
  ust: Metin
  soru: Metin
  yaptim: Metin
  /** Kanıt sayısı sıfırdan buna kadar sayar. */
  sayi: number
  sayiYaz: (v: number, dil: Dil) => string
  not: Metin
  /** Sayı bir başarıyı değil, bulunan sınırı gösteriyorsa kırmızı çıkar. */
  olumsuz?: boolean
  kayit: readonly { tur: 'tamam' | 'hata'; ad: Metin; metin: Metin }[]
  pano: Metin
}

/** Ana sayfadaki sabit sahne. Detay metinleri content/projeler.ts içinde. */
export const SAHNE: readonly SahneProjesi[] = [
  {
    slug: 'karnova',
    ad: { tr: 'Karnova', en: 'Karnova' },
    ust: { tr: '2026, sürüyor · Backend ve yapay zekâ', en: '2026, ongoing · Backend and AI' },
    soru: {
      tr: 'Bir deneme notu, öğrencinin nerede takıldığını söylemez. 40 aldıysa hangi konuda kaybetti?',
      en: 'A test score does not say where a student got stuck. If they scored 40, which topic cost them?',
    },
    yaptim: {
      tr: 'Dershaneler için beş rollü bir platform kurdum: öğrenci, öğretmen, veli, rehber, yönetici. Asistan, öğrencinin gerçek kaydını ve yüklediği belgeleri sorgulayarak cevap veriyor. Üç kişiyle başladık; Ağustos 2026’dan beri tek başıma geliştiriyorum.',
      en: 'I built a platform for tutoring centres with five roles: student, teacher, parent, counsellor and administrator. The assistant answers by querying the student’s real record and uploaded documents. Three of us started it; since August 2026 I have developed it alone.',
    },
    sayi: 5000,
    sayiYaz: (v, dil) => sayiBicim(Math.round(v), dil) + '+',
    not: {
      tr: 'otomatik test GitHub Actions’ta. Kurumlar arası yalıtım testi gerçek bir sızıntı yakaladı, kapattım.',
      en: 'automated tests on GitHub Actions. The isolation test between institutions caught a real leak, and I closed it.',
    },
    kayit: [
      {
        tur: 'tamam',
        ad: { tr: 'karnova', en: 'karnova' },
        metin: { tr: '5.000+ test geçti, yalıtım testi sızıntı yakaladı', en: '5,000+ tests passed, isolation test caught a leak' },
      },
    ],
    pano: { tr: 'karnova.me · öğrenci analizi', en: 'karnova.me · student analysis' },
  },
  {
    slug: 'smartscheduler',
    ad: { tr: 'SmartScheduler', en: 'SmartScheduler' },
    ust: { tr: '2025–2026 · Frontend Lead, 5 kişilik Scrum', en: '2025–2026 · Frontend Lead, 5-person Scrum' },
    soru: {
      tr: 'Algoritma ders programını üretti. Öğretim üyesi bir dersi taşımak isterse ne olacak?',
      en: 'The algorithm produced the timetable. What happens when a lecturer wants to move a class?',
    },
    yaptim: {
      tr: 'Takvim, müsaitlik ve kısıt ekranlarını Next.js, TypeScript ve Tailwind ile yazdım, programı üreten API’ye bağladım. Bir dersi taşıdığında hangi kısıtın kırıldığı ekranda görünüyor.',
      en: 'I wrote the calendar, availability and constraint screens in Next.js, TypeScript and Tailwind and connected them to the API that builds the timetable. Move a class and the screen shows which constraint breaks.',
    },
    sayi: 5,
    sayiYaz: (v) => String(Math.round(v)),
    not: {
      tr: 'kişilik Scrum ekibinde arayüzün sorumlusuydum.',
      en: 'people in the Scrum team, and I owned the interface.',
    },
    kayit: [
      {
        tur: 'hata',
        ad: { tr: 'scheduler', en: 'scheduler' },
        metin: { tr: 'Çar 11.00: öğretim üyesi müsait değil', en: 'Wed 11:00: lecturer not available' },
      },
      {
        tur: 'tamam',
        ad: { tr: 'scheduler', en: 'scheduler' },
        metin: { tr: 'Per 13.00: bütün kısıtlar geçti', en: 'Thu 13:00: all constraints pass' },
      },
    ],
    pano: { tr: 'güz programı · ders taşıma', en: 'autumn timetable · moving a class' },
  },
  {
    slug: 'riskradar',
    ad: { tr: 'RiskRadar', en: 'RiskRadar' },
    ust: { tr: '2026 · Veri madenciliği, 3 kişilik ekip', en: '2026 · Data mining, team of 3' },
    soru: {
      tr: 'Depremden sonra hangi bina ağır hasar görür? Elde yalnız binaların kayıtlı özellikleri var.',
      en: 'Which buildings are badly damaged in an earthquake? All we have is what is on record about each building.',
    },
    yaptim: {
      tr: '260.601 binalık veride veri analizi, öznitelik seçimi ve model karşılaştırması yaptım; kazanan modelin hatalarını tek tek inceledim.',
      en: 'On data for 260,601 buildings I did the analysis, feature selection and model comparison, then went through the winning model’s errors one by one.',
    },
    sayi: 0.866,
    sayiYaz: (v, dil) => sayiBicim(v, dil, 3),
    not: {
      tr: 'ROC-AUC, kazanan modelin skoru.',
      en: 'ROC-AUC, the winning model’s score.',
    },
    kayit: [
      {
        tur: 'tamam',
        ad: { tr: 'riskradar', en: 'riskradar' },
        metin: { tr: 'ROC-AUC 0,866 · 260.601 bina', en: 'ROC-AUC 0.866 · 260,601 buildings' },
      },
    ],
    pano: { tr: 'model karşılaştırma · ROC eğrisi', en: 'model comparison · ROC curve' },
  },
  {
    slug: 'sismik-analiz',
    ad: { tr: 'Sismik Analiz', en: 'Seismic Analysis' },
    ust: { tr: '2025 · Derin öğrenme, 4 kişilik ekip', en: '2025 · Deep learning, team of 4' },
    soru: {
      tr: 'Bir depremin büyüklüğü, geçmiş kayıtlardan tahmin edilebilir mi?',
      en: 'Can the magnitude of an earthquake be predicted from past records?',
    },
    yaptim: {
      tr: '31.915 deprem kaydıyla PyTorch’ta iki model eğittik: Bi-LSTM ve dikkat mekanizmalı LSTM.',
      en: 'With 31,915 earthquake records we trained two models in PyTorch: a Bi-LSTM and an LSTM with attention.',
    },
    sayi: 0.1,
    sayiYaz: (v, dil) => 'R² ' + sayiBicim(v, dil, 2),
    not: {
      tr: 'Model tahmin edemedi. Sonucu süslemedik, sınırlarıyla raporladık.',
      en: 'The model could not predict it. We did not dress the result up; we reported it with its limits.',
    },
    olumsuz: true,
    kayit: [
      {
        tur: 'hata',
        ad: { tr: 'sismik', en: 'seismic' },
        metin: { tr: 'R² 0,10 · olduğu gibi raporlandı', en: 'R² 0.10 · reported as it is' },
      },
    ],
    pano: { tr: 'gerçek ve tahmin edilen büyüklük', en: 'actual and predicted magnitude' },
  },
  {
    slug: 'sifre-kasam',
    ad: { tr: 'Şifre Kasam', en: 'Password Vault' },
    ust: { tr: '2026 · Mobil, bireysel', en: '2026 · Mobile, solo' },
    soru: {
      tr: '4 haneli bir PIN, kendi telefonumda ne kadar dayanır?',
      en: 'How long does a 4-digit PIN hold out on my own phone?',
    },
    yaptim: {
      tr: 'Ölçtüm: bir deneme yaklaşık 220 ms, 10.000 olasılık 37 dakikada biter. PIN’i kaldırdım. Kasa artık ana parolayla açılıyor; anahtar Argon2id ile türetiliyor, kayıtlar AES-256-GCM ile şifreli.',
      en: 'I measured it: one attempt takes about 220 ms, so all 10,000 options run out in 37 minutes. I removed the PIN. The vault now opens with a master password; the key is derived with Argon2id and entries are encrypted with AES-256-GCM.',
    },
    sayi: 37,
    sayiYaz: (v, dil) => Math.round(v) + (dil === 'tr' ? ' dk' : ' min'),
    not: {
      tr: '4 haneli PIN’in ömrüydü. Artık yok.',
      en: 'was the life of a 4-digit PIN. It is gone now.',
    },
    olumsuz: true,
    kayit: [
      {
        tur: 'hata',
        ad: { tr: 'pin', en: 'pin' },
        metin: { tr: '37 dakikada kırıldı, kaldırıldı', en: 'cracked in 37 minutes, removed' },
      },
      {
        tur: 'tamam',
        ad: { tr: 'şifre kasam', en: 'vault' },
        metin: { tr: 'Argon2id + AES-256-GCM', en: 'Argon2id + AES-256-GCM' },
      },
    ],
    pano: { tr: 'kendi cihazımda ölçüm', en: 'measured on my own device' },
  },
  {
    slug: 'fintrack',
    ad: { tr: 'FinTrack', en: 'FinTrack' },
    ust: { tr: '2026 · Web, bireysel', en: '2026 · Web, solo' },
    soru: {
      tr: 'Bir bütçe uygulaması için gerçekten kütüphane gerekir mi?',
      en: 'Does a budgeting app really need a library?',
    },
    yaptim: {
      tr: 'Hiç bağımlılık olmadan, tek dosyada yazdım. Halka grafiği Canvas 2D ile kendim çizdim; harcama verisi tarayıcıdan çıkmıyor.',
      en: 'I wrote it in one file with no dependencies. I drew the donut chart myself with Canvas 2D, and spending data never leaves the browser.',
    },
    sayi: 33,
    sayiYaz: (v) => Math.round(v) + ' KB',
    not: {
      tr: 'uygulamanın tamamı, sıfır bağımlılık.',
      en: 'for the whole app, zero dependencies.',
    },
    kayit: [
      {
        tur: 'tamam',
        ad: { tr: 'fintrack', en: 'fintrack' },
        metin: { tr: '0 bağımlılık · 33 KB', en: '0 dependencies · 33 KB' },
      },
    ],
    pano: { tr: 'akiferzurumlu.github.io/fintrack', en: 'akiferzurumlu.github.io/fintrack' },
  },
]

export const DIGER: readonly { ad: string; slug?: string; metin: Metin; tur: Metin }[] = [
  {
    ad: 'ClimateTogether',
    metin: {
      tr: 'Üniversite, araştırma ve belediye modüllerinin REST API’lerini ASP.NET Core, Entity Framework Core ve PostgreSQL ile yazdım; JWT ile yetkilendirme, sayfalar Next.js. GitLab’da merge request ve CI ile çalışıyoruz.',
      en: 'I wrote the REST APIs for the university, research and municipality modules with ASP.NET Core, Entity Framework Core and PostgreSQL; JWT for authorisation, pages in Next.js. We work with merge requests and CI on GitLab.',
    },
    tur: { tr: 'Ekip projesi, 2026', en: 'Team project, 2026' },
  },
  {
    ad: 'Jarvis',
    metin: {
      tr: 'Modeli bilgisayarda çalışan, kendi notlarımdan cevap veren Türkçe masaüstü asistanı. Node.js, Ollama, Tauri.',
      en: 'A Turkish desktop assistant whose model runs on my own computer and answers from my own notes. Node.js, Ollama, Tauri.',
    },
    tur: { tr: 'Bireysel, 2026', en: 'Solo, 2026' },
  },
  {
    ad: 'Web Kütüphane',
    slug: 'web-kutuphane',
    metin: {
      tr: 'Üyelikli kitap okuma ve takip uygulaması. Girişi hazır paket yerine bcrypt ve express-session ile kendim kurdum. Node.js, Express, MongoDB.',
      en: 'A members-only app for reading and tracking books. I built sign-in myself with bcrypt and express-session instead of a ready-made package. Node.js, Express, MongoDB.',
    },
    tur: { tr: 'Bireysel, 2025', en: 'Solo, 2025' },
  },
]

export const YOL: readonly { tarih: Metin; baslik: Metin; metin: Metin; hedef?: boolean }[] = [
  {
    tarih: { tr: '2023', en: '2023' },
    baslik: { tr: 'Yazılım mühendisliğine başladım', en: 'Started software engineering' },
    metin: {
      tr: 'Topkapı Üniversitesi, lisans.',
      en: 'Topkapı University, BSc.',
    },
  },
  {
    tarih: { tr: '2025', en: '2025' },
    baslik: { tr: 'İlk ekip projeleri', en: 'First team projects' },
    metin: {
      tr: 'Sismik Analiz’de dört kişiyle iki LSTM modeli eğittik; Web Kütüphane’yi tek başıma yazdım.',
      en: 'In Seismic Analysis four of us trained two LSTM models; I built Web Library on my own.',
    },
  },
  {
    tarih: { tr: '2025–2026', en: '2025–2026' },
    baslik: { tr: 'SmartScheduler’da Frontend Lead', en: 'Frontend Lead on SmartScheduler' },
    metin: {
      tr: 'Beş kişilik Scrum ekibinde arayüzün sorumlusuydum.',
      en: 'I owned the interface in a five-person Scrum team.',
    },
  },
  {
    tarih: { tr: 'Mayıs 2026', en: 'May 2026' },
    baslik: { tr: 'Karnova’yı üç kişi başlattık', en: 'Three of us started Karnova' },
    metin: {
      tr: 'Backend ve yapay zekâ tarafı bendeydi.',
      en: 'I had the backend and AI side.',
    },
  },
  {
    tarih: { tr: 'Ağustos 2026', en: 'August 2026' },
    baslik: { tr: 'Karnova’yı tek başıma sürdürüyorum', en: 'I carry Karnova on alone' },
    metin: {
      tr: 'Beş rol, 5.000’den fazla test, pilota hazırlık.',
      en: 'Five roles, more than 5,000 tests, getting ready for a pilot.',
    },
  },
  {
    tarih: { tr: 'Şubat 2027', en: 'February 2027' },
    baslik: { tr: 'Zorunlu staj: aradığım yer burası', en: 'Required internship: this is what I am looking for' },
    metin: {
      tr: '45 iş günü, haftada 4 gün, İstanbul Avrupa Yakası’nda ofiste. Backend ya da yapay zekâ ekibi.',
      en: '45 working days, 4 days a week, on site on the European side of Istanbul. A backend or AI team.',
    },
    hedef: true,
  },
  {
    tarih: { tr: 'Haziran 2027', en: 'June 2027' },
    baslik: { tr: 'Mezuniyet', en: 'Graduation' },
    metin: {
      tr: 'Ardından yeni mezun pozisyonları.',
      en: 'Then graduate roles.',
    },
  },
]
