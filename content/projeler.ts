import type { Metin, MetinListesi } from '@/lib/i18n'

export type Proje = {
  slug: string
  ad: string
  /** İngilizce sayfadaki ad; yoksa `ad` kullanılır. */
  adEn?: string
  yil: string
  /** Kenar notu — monospace, iki satırı geçmemeli. Dürüstlük çıpası taşır. */
  kenarNotu?: Metin
  tur: Metin
  rol: Metin
  /** Kart özeti: bir ya da iki cümle. */
  ozet: Metin
  problem: Metin
  yaklasim: MetinListesi
  /** Rol ayrımı. Ekip projelerinde en kritik alan. */
  benimIsim: Metin
  sonuc: Metin
  ogrenilen: Metin
  /** Bilinen kısıt / dürüst uyarı. Varsa detay sayfasında çerçeveli kutu olur. */
  kisit?: Metin
  stack: readonly string[]
  repo?: string
  repoNot?: Metin
  canli?: string
  oneCikan: boolean
}

export const PROJELER: readonly Proje[] = [
  {
    slug: 'karnova',
    ad: 'Karnova',
    yil: '2026',
    oneCikan: true,
    kenarNotu: {
      tr: '3 kişiyle başladı\nşimdi tek başıma',
      en: 'started as a team of 3\nnow solo',
    },
    tur: {
      tr: 'Üç kişiyle başladı · Ağustos 2026’dan beri bireysel',
      en: 'Started as a team of three · solo since August 2026',
    },
    rol: {
      tr: 'Backend & Yapay Zekâ Geliştirici',
      en: 'Backend & AI Developer',
    },
    ozet: {
      tr: 'Dershanelerin öğrenci, deneme sınavı ve yoklama takibini tek yerde toplayan, öğrencinin hangi kazanımda takıldığını gösteren eğitim platformu.',
      en: 'A learning platform that brings a tutoring centre’s students, practice exams and attendance into one place, and shows which objective each student is stuck on.',
    },
    problem: {
      tr: 'Bir öğrenci matematik denemesinden 40 aldığında bu sayı, onun hangi konuda takıldığını söylemez. Öğretmen otuz kişilik bir sınıfta her öğrencinin eksiğini tek tek çıkaramaz; çıkarsa bile ertesi gün yeni bir deneme gelir. Not bir sonuçtur, teşhis değildir.',
      en: 'When a student scores 40 on a maths test, that number says nothing about where they got stuck. A teacher with thirty students cannot diagnose each one individually — and even if they could, another test arrives the next day. A grade is an outcome, not a diagnosis.',
    },
    yaklasim: {
      tr: [
        'Veri modelini not üzerine değil kazanım üzerine kurdum: her soru bir veya birden çok müfredat kazanımına bağlı, öğrenci cevapları kazanım seviyesinde toplanıyor.',
        'Yapay zekâ asistanına serbest metin ürettirmek yerine function calling verdim — model, öğrencinin gerçek kazanım verisine kendi çağırdığı fonksiyonlar üzerinden erişiyor. Bu, "iyi giden bir öğrenciye kötü gidiyorsun" demesini yapısal olarak engelliyor.',
        'Her dershanenin verisi birbirinden yalıtık: multi-tenant kurulum ve rol tabanlı yetkilendirme (RBAC) ile öğrenci, öğretmen, veli, rehber ve yönetici beş ayrı rolle giriyor. Bir kurumun başka kurumun verisini görmesini engelleyen kuralları her sayfada, her rolle deneyen otomatik bir test yazdım; bu test gerçek bir veri sızıntısını yakaladı ve düzelttim.',
        'Asistan öğrencinin verisinin yanında yüklediği belgelerden de cevap veriyor (RAG). Platform yöneticisi için iki adımlı giriş ekledim; 5.000’den fazla otomatik test GitHub Actions’a bağlı.',
      ],
      en: [
        'I built the data model around learning objectives rather than grades: every question maps to one or more curriculum objectives, and answers aggregate at the objective level.',
        'Instead of letting the AI assistant free-write, I gave it function calling — the model reaches the student’s real objective data through functions it invokes itself. That structurally prevents it from telling a thriving student they are failing.',
        'Each tutoring centre’s data is isolated: a multi-tenant setup with role-based access control (RBAC) gives five roles their own doors: students, teachers, parents, counsellors and administrators. I wrote an automated test that checks, on every page and for every role, that one institution cannot see another’s data; it caught a real data leak, which I fixed.',
        'The assistant answers from the documents a student uploads as well as from their records (RAG). I added two-step sign-in for the platform administrator, and more than 5,000 automated tests run on GitHub Actions.',
      ],
    },
    benimIsim: {
      tr: 'Mayıs 2026’da üç kişilik bir ekiple başladık; ben backend ve yapay zekâ tarafındaydım: veri modeli, REST API, Gemini entegrasyonu ve yetkilendirme katmanı. Ağustos 2026’dan beri platformu tek başıma geliştiriyorum.',
      en: 'We started as a team of three in May 2026, with me on the backend and AI side: data model, REST API, Gemini integration and the authorisation layer. Since August 2026 I have been developing the platform on my own.',
    },
    sonuc: {
      tr: 'Platform karnova.me adresinde yayında ve pilot kullanıma hazırlanıyor; pilot henüz başlamadı. Kaynak kod şu an özel; mimari kararların dokümantasyonu herkese açık.',
      en: 'The platform is live at karnova.me and being prepared for a pilot, which has not started yet. The source is currently private; the architecture documentation is public.',
    },
    ogrenilen: {
      tr: 'Bir dil modelini üretimde güvenilir kılan şey daha iyi bir prompt değil, modelin uyduramayacağı bir veri yolu açmaktır. Serbest metin üretimiyle bir öğrencinin durumu hakkında yanlış cümle kurmasını engelleyemezsiniz; function calling ile modelin cevabı veritabanındaki gerçek kayda bağlanır. Artık tahmin etmiyor, sorguluyor.',
      en: 'What makes a language model trustworthy in production is not a better prompt but a data path it cannot fabricate. Free-form generation gives you no way to stop it from saying something false about a student; with function calling its answer is tied to the actual record in the database. It stopped guessing and started querying.',
    },
    stack: ['Django 6', 'Python', 'PostgreSQL', 'Google Gemini API', 'RAG', 'REST API', 'RBAC', 'GitHub Actions'],
    repo: 'https://github.com/AkifErzurumlu/karnova-docs',
    repoNot: {
      tr: 'Kaynak kod özel. Mimari dokümantasyonu açık.',
      en: 'Source is private. Architecture docs are public.',
    },
  },

  {
    slug: 'smartscheduler',
    ad: 'SmartScheduler',
    yil: '2025 — 2026',
    oneCikan: true,
    kenarNotu: {
      tr: '5 kişilik Scrum ekibi\nFrontend Lead',
      en: '5-person Scrum team\nFrontend Lead',
    },
    tur: { tr: 'Ekip projesi · 5 kişi · Scrum', en: 'Team project · 5 people · Scrum' },
    rol: { tr: 'Frontend Lead', en: 'Frontend Lead' },
    ozet: {
      tr: 'Genetik algoritmanın ürettiği ders programını, öğretim üyesinin bakıp güvenebileceği bir arayüze çeviren iş.',
      en: 'Turning a genetically-generated timetable into an interface a faculty member can look at and actually trust.',
    },
    problem: {
      tr: 'Bir üniversitenin ders programı; derslik kapasitesi, öğretim üyesi müsaitliği, öğrenci grupları ve saat kısıtlarının hepsini aynı anda tutturmayı gerektirir. Elle yapıldığında çakışma kaçınılmazdır. Ekibimiz bu problemi genetik algoritmayla çözen bir motor yazdı — ama bir optimizasyon motorunun çıktısı ham haliyle kimsenin işine yaramaz.',
      en: 'A university timetable must satisfy room capacity, faculty availability, student cohorts and time constraints all at once. Done by hand, clashes are inevitable. Our team built a genetic-algorithm engine to solve it — but the raw output of an optimisation engine is useless to anyone on its own.',
    },
    yaklasim: {
      tr: [
        'Çözümü haftalık ızgara üzerinde görselleştirdim: hangi ders nerede, hangi kısıt yüzünden oraya kondu, hangi alternatifler elendi.',
        'What-if senaryoları ekledim — kullanıcı bir dersi taşımayı denediğinde hangi kısıtın kırıldığını anında görüyor.',
        'Arayüzü Next.js 14, TypeScript ve Tailwind ile kurdum; backend ile sözleşmeyi tiplenmiş API katmanı üzerinden sabitledik.',
      ],
      en: [
        'I visualised the solution on a weekly grid: which class sits where, which constraint put it there, which alternatives were eliminated.',
        'I added what-if scenarios — when a user tries to move a class, they immediately see which constraint breaks.',
        'I built the interface with Next.js 14, TypeScript and Tailwind, pinning the contract with the backend through a typed API layer.',
      ],
    },
    benimIsim: {
      tr: 'Beş kişilik Scrum ekibinde Frontend Lead’im. Genetik algoritma motoru ve .NET tarafındaki servisler benim işim değil — o taraf ekipteki başka bir arkadaşımın. Benim sorumluluğum, motorun ürettiği çözümü insanın okuyabileceği ve sorgulayabileceği hale getirmekti.',
      en: 'I am Frontend Lead in a five-person Scrum team. The genetic-algorithm engine and the .NET services are not my work — that side belongs to another member of the team. My responsibility was making the engine’s solution something a human can read and interrogate.',
    },
    sonuc: {
      tr: 'Çakışmasız program üretimi, senaryo karşılaştırma ve dışa aktarma çalışır durumda. Proje Docker ve GitHub Actions üzerinde sürekli entegrasyonla ilerledi.',
      en: 'Clash-free generation, scenario comparison and export all work. The project ran on Docker with GitHub Actions continuous integration.',
    },
    ogrenilen: {
      tr: 'Bir optimizasyon sisteminin en zor kısmı optimizasyon değil, ikna. Kullanıcı "bu ders neden buraya kondu" sorusunun cevabını göremiyorsa, algoritma ne kadar iyi olursa olsun sonucu elle değiştirmeye kalkıyor. Arayüzün işi sonucu göstermek değil, gerekçeyi göstermekmiş.',
      en: 'The hardest part of an optimisation system is not the optimisation — it is persuasion. If a user cannot see why a class was placed where it was, they will override it by hand no matter how good the algorithm is. The interface’s job is not to show the answer but to show the reasoning.',
    },
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'ASP.NET Core 9', 'PostgreSQL 16', 'Docker', 'GitHub Actions'],
  },
  {
    slug: 'riskradar',
    ad: 'RiskRadar',
    yil: '2026',
    oneCikan: true,
    tur: {
      tr: 'Veri madenciliği · 3 kişilik ekip',
      en: 'Data mining · team of three',
    },
    rol: {
      tr: 'Veri analizi, model karşılaştırması ve hata analizi',
      en: 'Data analysis, model comparison and error analysis',
    },
    ozet: {
      tr: 'Depremde hangi binanın ağır hasar göreceğini, binaların kayıtlı özelliklerinden tahmin eden makine öğrenmesi projesi.',
      en: 'A machine learning project that predicts which buildings will be badly damaged in an earthquake from what is on record about them.',
    },
    problem: {
      tr: 'Deprem sonrası ekipler hangi binaya önce gideceğine karar verirken elinde çoğu zaman yalnız binaların kayıtlı özellikleri olur: yaşı, kat sayısı, taşıyıcı sistemi, zemini. Soru şu: bu bilgilerle ağır hasarı önceden ne kadar iyi ayırt edebiliriz?',
      en: 'After an earthquake, teams deciding which building to reach first often have only what is on record: age, number of floors, structural system, ground. The question: how well can that information pick out severe damage in advance?',
    },
    yaklasim: {
      tr: [
        '260.601 binalık veride önce veriyi analiz ettim: sınıf dengesizliğini, eksik ve tutarsız alanları çıkardım.',
        'Modelleri aynı koşullarda, çapraz doğrulamayla karşılaştırdım; Python, pandas ve scikit-learn kullandım.',
        'L1 düzenlileştirmesiyle öznitelik sayısını 69’dan ortalama 22’ye indirdim; ROC-AUC kaybı yalnızca 0,001 oldu.',
        'Kazanan modelin hatalarını tek tek inceledim: hangi bina tiplerinde yanıldığını raporladım.',
      ],
      en: [
        'I started with the data for 260,601 buildings: class imbalance, missing and inconsistent fields.',
        'I compared models under the same conditions with cross-validation, using Python, pandas and scikit-learn.',
        'With L1 regularisation I cut the features from 69 to 22 on average; ROC-AUC dropped by only 0.001.',
        'I went through the winning model’s errors one by one and reported which building types it got wrong.',
      ],
    },
    benimIsim: {
      tr: 'Üç kişilik ekipte veri analizi, model karşılaştırması ve hata analizi bendeydi.',
      en: 'In a team of three I owned the data analysis, the model comparison and the error analysis.',
    },
    sonuc: {
      tr: 'Random Forest, çapraz doğrulamada 0,866 ROC-AUC verdi.',
      en: 'Random Forest reached 0.866 ROC-AUC in cross-validation.',
    },
    ogrenilen: {
      tr: 'Öznitelik sayısını üçte birine indirmek skoru neredeyse hiç düşürmedi. Daha çok veri sütunu her zaman daha iyi model demek değil; neyin işe yaradığını ölçmek gerekiyor.',
      en: 'Cutting the features to a third barely moved the score. More columns do not always make a better model; you have to measure what actually helps.',
    },
    stack: ['Python', 'pandas', 'scikit-learn', 'Random Forest'],
  },

  {
    slug: 'sismik-analiz',
    ad: 'Sismik Analiz',
    adEn: 'Seismic Analysis',
    yil: '2025',
    oneCikan: true,
    kenarNotu: {
      tr: 'R² = 0.10\nnegatif bulgu',
      en: 'R² = 0.10\nnegative result',
    },
    tur: { tr: 'Ekip projesi · 4 kişi', en: 'Team project · 4 people' },
    rol: { tr: 'Derin öğrenme modeli', en: 'Deep learning model' },
    ozet: {
      tr: 'Deprem büyüklüğü geçmiş zaman serisinden tahmin edilebilir mi? Cevabım hayır oldu — ve bunu saklamıyorum.',
      en: 'Can earthquake magnitude be predicted from its own past time series? My answer was no — and I am not hiding it.',
    },
    problem: {
      tr: 'Deprem kayıtları bir zaman serisidir. Zaman serisi tahmininde iyi bilinen mimariler var. Soru şuydu: bu mimariler, geçmiş büyüklük değerlerine bakarak bir sonrakini tahmin edebilir mi?',
      en: 'Earthquake records form a time series, and time-series forecasting has well-known architectures. The question was whether those architectures could predict the next magnitude from past magnitudes alone.',
    },
    yaklasim: {
      tr: [
        '31.915 kayıtlık veri setini 20 adımlık pencerelere böldüm.',
        'PyTorch ile iki model kurdum: çift yönlü LSTM ve dikkat mekanizmalı LSTM.',
        'Başarıyı doğruluk (accuracy) ile değil R² ile ölçtüm — sürekli bir değeri tahmin ederken doğruluk anlamsız bir metriktir.',
      ],
      en: [
        'I split a 31,915-record dataset into 20-step windows.',
        'I built two models in PyTorch: a bidirectional LSTM and an attention-based LSTM.',
        'I measured success with R² rather than accuracy — accuracy is a meaningless metric when predicting a continuous value.',
      ],
    },
    benimIsim: {
      tr: 'Dört kişilik ekipteki kendi notebook’um PyTorch tabanlıdır. Ekip deposundaki TensorFlow ve Bi-GRU çalışmaları başka üyelere ait; onları kendi işim gibi göstermiyorum.',
      en: 'My own notebook in this four-person team is PyTorch-based. The TensorFlow and Bi-GRU work in the team repository belongs to other members; I do not present it as mine.',
    },
    sonuc: {
      tr: 'Bi-LSTM R² = 0.10, dikkat mekanizmalı LSTM R² = 0.02. Yani her iki model de varyansın neredeyse tamamını açıklamakta başarısız. Sonuç: tek değişkenli bir kurulum deprem büyüklüğünü tahmin edemiyor.',
      en: 'Bi-LSTM R² = 0.10, attention LSTM R² = 0.02. Both models fail to explain nearly any of the variance. Conclusion: a univariate setup cannot predict earthquake magnitude.',
    },
    ogrenilen: {
      tr: 'Bu sayıları yukarı çekmek zor değildi — pencereleri örtüştürüp eğitim ve test setleri arasında sızıntı bırakmak, ya da metriği doğrulukla değiştirmek yeterdi. İkisi de rapora güzel bir grafik koyardı ve ikisi de yalan olurdu. Bir modelin çalışmadığını göstermek de bir bulgudur; asıl mühendislik, işe yaramayan sonucu işe yarıyor gibi göstermemektir.',
      en: 'Inflating these numbers would have been easy — overlap the windows and let train and test leak into each other, or swap the metric for accuracy. Either would have produced a handsome chart, and either would have been a lie. Showing that a model does not work is itself a finding; the real engineering is refusing to dress up a null result as a success.',
    },
    stack: ['Python', 'PyTorch', 'Jupyter', 'Bi-LSTM', 'Attention'],
    repo: 'https://github.com/AkifErzurumlu/seismic-analysis',
  },

  {
    slug: 'sifre-kasam',
    ad: 'Şifre Kasam',
    adEn: 'Password Vault',
    yil: '2026',
    oneCikan: false,
    kenarNotu: {
      tr: 'Argon2id + AES-GCM\nşifreli kasa',
      en: 'Argon2id + AES-GCM\nencrypted vault',
    },
    tur: { tr: 'Bireysel', en: 'Solo' },
    rol: { tr: 'Mobil geliştirme', en: 'Mobile development' },
    ozet: {
      tr: 'Flutter ile çok kullanıcılı yerel şifre yöneticisi. Kayıtlar cihazda AES-256-GCM ile şifreli; anahtar ana paroladan Argon2id ile türetiliyor.',
      en: 'A multi-user local password manager in Flutter. Records are encrypted on-device with AES-256-GCM, under a key derived from the master password with Argon2id.',
    },
    problem: {
      tr: 'Şifre yöneticilerinin çoğu bulut tabanlı. Tek cihazda kalan, internet bağlantısı gerektirmeyen ve aynı telefonu paylaşan birden fazla kişiyi destekleyen bir kasa yazmak istedim.',
      en: 'Most password managers are cloud-based. I wanted a vault that stays on one device, needs no internet connection and supports several people sharing the same phone.',
    },
    yaklasim: {
      tr: [
        'Kasa anahtarı ana paroladan Argon2id ile türetiliyor (19 MiB, 2 tur). Her kullanıcının kendi rastgele tuzu var, yani aynı parolayı kullanan iki kişi aynı anahtarı üretmiyor.',
        'Kayıtlar AES-256-GCM ile şifreleniyor. Her yazmada yeni nonce üretiliyor, böylece iki hesabın şifresinin aynı olduğu bilgisi bile sızmıyor.',
        'Parola hiç saklanmıyor, hash’i de saklanmıyor: doğrulama, anahtarla şifrelenmiş sabit bir işaretin çözülüp çözülemediğine bakılarak yapılıyor.',
        'Düz metin saklayan eski sürümden gelen kayıtlar için tek transaction içinde çalışan bir göç yazdım — veri kaybı olmadan şifreleniyor.',
      ],
      en: [
        'The vault key is derived from the master password with Argon2id (19 MiB, 2 passes). Every user gets their own random salt, so two people with the same password never share a key.',
        'Records are encrypted with AES-256-GCM. A fresh nonce per write means even the fact that two accounts share a password does not leak.',
        'The password is never stored, and neither is a hash of it: login works by checking whether a fixed marker encrypted under the key can be decrypted.',
        'For records coming from the old plain-text version I wrote a migration that runs in a single transaction — nothing is lost.',
      ],
    },
    benimIsim: {
      tr: 'Bireysel proje, tamamı bana ait.',
      en: 'A solo project, entirely mine.',
    },
    sonuc: {
      tr: 'Kasa artık şifreli. Şifreleme katmanı testli: şifrele-çöz turu, nonce rastgeleliği, yanlış parola reddi, kurcalama tespiti ve anahtar türetme maliyetinin ölçümü. Uygulama tamamen çevrimdışı.',
      en: 'The vault is encrypted now, and the crypto layer is covered by tests: round-trip, nonce randomness, wrong-password rejection, tamper detection and a measurement of key-derivation cost. The app is still fully offline.',
    },
    ogrenilen: {
      tr: 'Şifrelemeyi eklerken asıl dersi beklemediğim yerde aldım: uygulamada 4 haneli PIN vardı ve anahtarı ondan türetmek şifrelemeyi göstermelik yapacaktı. Kendi cihazımda ölçtüm — Argon2id tek türetmede ~220 ms sürüyor, yani 10.000 olasılığın tamamı 37 dakikada taranıyor. Anahtarın gücü KDF’ten değil parolanın entropisinden geliyormuş; KDF yalnızca çarpanı sağlıyor. PIN’i kaldırıp ana parolaya geçtim ve bu ölçümü kıran bir test bıraktım.',
      en: 'The real lesson came from an unexpected place. The app used a 4-digit PIN, and deriving the key from it would have made the encryption theatre. I measured it on my own machine: one Argon2id derivation takes ~220 ms, so all 10,000 possibilities fall in 37 minutes. A key’s strength comes from the password’s entropy, not from the KDF — the KDF only supplies the multiplier. I dropped the PIN for a master password and left a test that fails if that measured cost ever regresses.',
    },
    kisit: {
      tr: 'Şifreleme eklendi ama güvenlik yüzeyi bundan ibaret değil. Kasa anahtarı işletim sisteminin güvenli deposunda (Keystore / Keychain) değil, yalnızca süreç belleğinde tutuluyor. Kopyalanan şifre panoda süresiz kalıyor, ekran görüntüsü engellenmiyor ve uygulama arka plana alınınca kasa kendiliğinden kilitlenmiyor. Hepsi README’de madde madde yazılı.',
      en: 'Encryption is in, but that is not the whole security surface. The vault key lives only in process memory, not in the OS keystore. A copied password stays on the clipboard indefinitely, screenshots are not blocked, and the vault does not auto-lock when the app goes to the background. All of it is listed in the README.',
    },
    stack: ['Flutter', 'Dart', 'SQLite', 'sqflite', 'Argon2id', 'AES-256-GCM'],
    repo: 'https://github.com/AkifErzurumlu/sifre-kasam',
  },

  {
    slug: 'fintrack',
    ad: 'FinTrack',
    yil: '2026',
    oneCikan: true,
    kenarNotu: {
      tr: '0 bağımlılık\ngrafikler elle çizildi',
      en: '0 dependencies\ncharts drawn by hand',
    },
    tur: { tr: 'Bireysel', en: 'Solo' },
    rol: { tr: 'Tasarım ve geliştirme', en: 'Design and development' },
    ozet: {
      tr: 'Tek dosyalık bütçe planlayıcı. Hiçbir kütüphane kullanmadım; grafik katmanını Canvas 2D ile kendim yazdım.',
      en: 'A single-file budget planner. No libraries at all — I wrote the chart layer myself with the Canvas 2D API.',
    },
    problem: {
      tr: 'Kişisel bütçe uygulamalarının çoğu ya hesap açmanı ya da harcama verini buluta göndermeni istiyor. Halbuki bütçe, insanın en mahrem verilerinden biri. Sorun şuydu: hiçbir yere veri göndermeyen, kurulum gerektirmeyen bir bütçe aracı ne kadar küçük olabilir?',
      en: 'Most personal budgeting apps ask you either to create an account or to send your spending data to the cloud — yet a budget is among the most private data a person has. The question was: how small can a budgeting tool be if it sends data nowhere and needs no installation?',
    },
    yaklasim: {
      tr: [
        'Tüm uygulamayı tek bir HTML dosyasına yazdım: 639 satır, yaklaşık 33 KB, build adımı yok. Çift tıklayınca açılıyor.',
        'Veri tarayıcının localStorage’ında kalıyor; hiçbir sunucuya gitmiyor. Tek dış istek canlı döviz kuru için.',
        'Halka grafiği Chart.js ile değil Canvas 2D ile çizdim: dilimleri ctx.arc() ile açı hesaplayarak çıkardım, ortasını ikinci bir daireyle oyarak halkaya çevirdim.',
        'Harcama uyarıları için kural tabanlı bir motor yazdım — kira/gelir oranı, tasarruf yüzdesi, esnek giderlerdeki yoğunlaşma.',
      ],
      en: [
        'I wrote the whole app in a single HTML file: 639 lines, about 33 KB, no build step. You double-click it and it runs.',
        'Data stays in the browser’s localStorage and never reaches a server. The one outbound request is for live exchange rates.',
        'I drew the donut chart with Canvas 2D rather than Chart.js: slices computed as angles through ctx.arc(), then hollowed into a ring with a second circle.',
        'For spending warnings I wrote a rule-based engine — rent-to-income ratio, savings percentage, concentration in discretionary categories.',
      ],
    },
    benimIsim: {
      tr: 'Tasarımından koduna kadar tamamı bana ait. Finansal Teknolojiler dersi kapsamında yazıldı.',
      en: 'Entirely mine, from design to code. Written for a Financial Technologies course.',
    },
    sonuc: {
      tr: 'Gelir–gider takibi, kategori analizi, sabit abonelikler, dört para biriminde (TL, dolar, euro, gram altın) tasarruf hedefi, CSV dışa aktarım ve koyu tema — hepsi sıfır bağımlılıkla çalışıyor.',
      en: 'Income and expense tracking, category analysis, recurring subscriptions, savings goals in four units (lira, dollar, euro, gram gold), CSV export and a dark theme — all with zero dependencies.',
    },
    ogrenilen: {
      tr: 'Chart.js kurmak üç dakikalık iştir; halkayı trigonometriyle kendin çizmek bir öğleden sonra alır. Ama ikincisini yaptıktan sonra bir grafik kütüphanesinin ne yaptığını, nerede yavaşladığını ve neyi gizlediğini biliyorsun. Bağımlılık eklemek bazen düşünmeyi dışarıya vermek oluyor.',
      en: 'Installing Chart.js takes three minutes; drawing the ring yourself with trigonometry takes an afternoon. But afterwards you know what a charting library actually does, where it slows down and what it hides. Adding a dependency is sometimes outsourcing your own thinking.',
    },
    kisit: {
      tr: 'Uygulamadaki "Finansal Zeka Asistanı" bir yapay zekâ modeli değil, elle yazılmış kurallardan oluşan bir motordur. İsmi iddialı; yaptığı iş eşik kontrolüdür.',
      en: 'The app’s "Financial Intelligence Assistant" is not an AI model but an engine of hand-written rules. The name is ambitious; what it does is threshold checking.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas 2D API', 'localStorage'],
    repo: 'https://github.com/AkifErzurumlu/fintrack',
    canli: 'https://akiferzurumlu.github.io/fintrack/',
  },

  {
    slug: 'web-kutuphane',
    ad: 'Web Kütüphane',
    adEn: 'Web Library',
    yil: '2025',
    oneCikan: false,
    kenarNotu: {
      tr: 'kimlik doğrulama\nelle yazıldı',
      en: 'authentication\nwritten by hand',
    },
    tur: { tr: 'Bireysel', en: 'Solo' },
    rol: { tr: 'Full-stack', en: 'Full-stack' },
    ozet: {
      tr: 'Kitap ödünç alma ve üyelik yönetimi. Kimlik doğrulamayı hazır bir paket yerine kendim yazdım.',
      en: 'Book lending and membership management, with authentication written by hand rather than pulled from a package.',
    },
    problem: {
      tr: 'Bir kütüphanenin ihtiyacı basit görünür: kitaplar, üyeler, ödünç kayıtları. Zorluk, aynı kitabın iki kişiye aynı anda verilememesi ve her kullanıcının yalnızca kendi kayıtlarını görebilmesinde.',
      en: 'A library’s needs look simple: books, members, loan records. The difficulty is preventing the same book from being lent twice and ensuring each user sees only their own records.',
    },
    yaklasim: {
      tr: [
        'Node.js ve Express üzerinde REST uçları, sunucu tarafı şablonlar için EJS.',
        'Veri MongoDB’de, şema ve ilişkiler Mongoose ile tanımlı.',
        'Kimlik doğrulamayı hazır bir kimlik paketi yerine bcrypt ve express-session ile kendim kurdum: parola hash’lemesi, oturum saklama ve çerez ayarları elimde.',
      ],
      en: [
        'REST endpoints on Node.js and Express, with EJS for server-side templates.',
        'Data in MongoDB, schemas and relations defined through Mongoose.',
        'I built authentication myself with bcrypt and express-session rather than an off-the-shelf identity package: password hashing, session storage and cookie settings all under my control.',
      ],
    },
    benimIsim: {
      tr: 'Bireysel proje; veri modelinden arayüze kadar tamamı bana ait.',
      en: 'A solo project; everything from data model to interface is mine.',
    },
    sonuc: {
      tr: 'Üyelik, kitap kataloğu, ödünç alma ve iade akışı ile oturum tabanlı yetkilendirme çalışır durumda.',
      en: 'Membership, catalogue, lending and return flows plus session-based authorisation all work.',
    },
    ogrenilen: {
      tr: 'Kimlik doğrulamayı elle yazmak, hazır çözümlerin sessizce hallettiği kararların farkına varmayı sağlıyor: parola hash maliyeti kaç olmalı, oturum nerede saklanıyor, çerezin HttpOnly ve SameSite ayarları ne yapıyor. Üretimde hazır bir paket kullanırdım — ama artık o paketin ne yaptığını bilerek kullanırım.',
      en: 'Writing authentication by hand surfaces the decisions a ready-made solution quietly makes for you: what the password hashing cost should be, where sessions live, what HttpOnly and SameSite actually do. In production I would use a library — but now I would use it knowing what it does.',
    },
    stack: ['Node.js', 'Express', 'EJS', 'MongoDB', 'Mongoose', 'bcrypt'],
    repo: 'https://github.com/AkifErzurumlu/library-app',
  },
]

export const ARSIV: readonly { ad: Metin; stack: string }[] = [
  {
    ad: { tr: 'Sonsuz koşu oyunu', en: 'Endless runner game' },
    stack: 'C# · Unity',
  },
  {
    ad: { tr: 'Nesne yönelimli konsol oyunu', en: 'Object-oriented console game' },
    stack: 'C++',
  },
  {
    ad: { tr: 'Nesne yönelimli masaüstü uygulaması', en: 'Object-oriented desktop app' },
    stack: 'Java',
  },
]

export function projeBul(slug: string): Proje | undefined {
  return PROJELER.find((p) => p.slug === slug)
}

/** Detay sayfasının sonunda gösterilen proje; son projeden sonra başa döner. */
export function siradakiProje(slug: string): Proje {
  const i = PROJELER.findIndex((p) => p.slug === slug)
  return PROJELER[(i + 1) % PROJELER.length]!
}
