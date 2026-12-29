import type { CSSProperties, ReactNode } from 'react'
import { sayiBicim, type Dil } from '@/lib/i18n'
import stil from './AnaSayfa.module.css'

/* Sahnenin sağındaki altı pano. Hareket eden öğeler `data-r` ile işaretli; ProjeSahnesi onları sürer. */

type PanoProps = { dil: Dil }

const KAZANIMLAR = [
  { tr: 'Üslü sayılar', en: 'Exponents', yuzde: 60 },
  { tr: 'Denklemler', en: 'Equations', yuzde: 55 },
  { tr: 'Problemler', en: 'Word problems', yuzde: 33 },
  { tr: 'Oran ve orantı', en: 'Ratio and proportion', yuzde: 12 },
]

export const yuzdeYaz = (v: number, dil: Dil) => (dil === 'en' ? `${v}%` : `%${v}`)

function Karnova({ dil }: PanoProps) {
  const tr = dil === 'tr'
  return (
    <div className={stil.kn}>
      <div className={stil.kn__not}>
        <span className={stil.mono}>{tr ? 'Matematik denemesi' : 'Maths test'}</span>
        <b>40</b>
        <span className={stil.mono}>
          {tr ? 'tek başına bir şey söylemiyor' : 'says little on its own'}
        </span>
      </div>
      <div className={stil.kn__kaz}>
        {KAZANIMLAR.map((k) => (
          <div key={k.tr} className={k.yuzde < 20 ? stil.dusuk : undefined}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{k[dil]}</span>
              <span className={stil.mono} data-r="yuzde" data-deger={k.yuzde}>
                {yuzdeYaz(0, dil)}
              </span>
            </div>
            <div className={stil.cubuk}>
              <i data-r="bar" data-deger={k.yuzde} />
            </div>
          </div>
        ))}
      </div>
      <div className={stil.kn__asis} data-r="asistan">
        <span className={stil.mono}>
          {tr ? 'Asistan · son 3 deneme sorgulandı' : 'Assistant · last 3 tests queried'}
        </span>
        {tr
          ? 'En çok oran ve orantıda kaybediyorsun. Önce kısa bir konu tekrarı, sonra 10 soru çözelim.'
          : 'You lose the most points on ratio and proportion. A short review first, then 10 questions.'}
      </div>
    </div>
  )
}

const GUNLER = {
  tr: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
}
const SAATLER = {
  tr: ['09.00', '11.00', '13.00', '15.00'],
  en: ['09:00', '11:00', '13:00', '15:00'],
}
/** Anahtar: sütun-satır. */
const DERSLER: Record<Dil, Record<string, string>> = {
  tr: {
    '1-0': 'Yapay Zekâ',
    '3-1': 'Web Geliştirme',
    '0-2': 'Algoritmalar',
    '4-0': 'Fizik',
    '2-3': 'Ağlar',
    '4-2': 'Veri Yapıları',
    '1-2': 'Mantık',
  },
  en: {
    '1-0': 'AI',
    '3-1': 'Web Development',
    '0-2': 'Algorithms',
    '4-0': 'Physics',
    '2-3': 'Networks',
    '4-2': 'Data Structures',
    '1-2': 'Logic',
  },
}

export const izgaraKonumu = (sutun: number | string, satir: number | string) => ({
  left: `calc(11% + ${sutun} * 17.8%)`,
  top: `calc(9% + ${satir} * 19%)`,
  width: '17.2%',
  height: '17.6%',
})

function SmartScheduler({ dil }: PanoProps) {
  const tr = dil === 'tr'
  return (
    <div className={stil.sg}>
      {GUNLER[dil].map((g, c) => (
        <span
          key={g}
          className={stil.baslik}
          style={{ left: `calc(11% + ${c} * 17.8% + 6px)`, top: 0 }}
        >
          {g}
        </span>
      ))}
      {SAATLER[dil].map((s, r) => (
        <span
          key={s}
          className={stil.baslik}
          style={{ left: 0, top: `calc(9% + ${r} * 19% + 6px)` }}
        >
          {s}
        </span>
      ))}
      {GUNLER[dil].flatMap((_, c) =>
        SAATLER[dil].map((_, r) => {
          const ders = DERSLER[dil][`${c}-${r}`]
          return (
            <div
              key={`${c}-${r}`}
              className={ders ? stil.ders : stil.hucre}
              style={izgaraKonumu(c, r)}
            >
              {ders}
            </div>
          )
        }),
      )}
      <div className={stil.tasinan} data-r="tasinan" style={izgaraKonumu(0, 0)}>
        {tr ? 'Veritabanları' : 'Databases'}
      </div>
      <div className={stil.durum} data-r="durum">
        {tr ? 'Veritabanları dersini taşı' : 'Move the Databases class'}
      </div>
    </div>
  )
}

function RiskRadar({ dil }: PanoProps) {
  const tr = dil === 'tr'
  return (
    <div className={stil.svgpano}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 260H400M0 0V260" stroke="#3a404b" fill="none" />
        <path d="M0 260L400 0" stroke="#3a404b" strokeDasharray="5 6" fill="none" />
        <path
          data-r="roc"
          d="M0 260C18 120 70 52 170 26S330 6 400 0"
          stroke="#ffb547"
          strokeWidth="3"
          fill="none"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
        <path
          data-r="rocAlan"
          d="M0 260C18 120 70 52 170 26S330 6 400 0V260Z"
          fill="#ffb547"
          opacity="0"
        />
      </svg>
      <div className={stil.alt}>
        <span>
          {tr
            ? 'yanlış pozitif oranı / doğru pozitif oranı'
            : 'false positive rate / true positive rate'}
        </span>
        <span>
          ROC-AUC <b data-r="auc">{sayiBicim(0, dil, 3)}</b>
          {tr ? ' · eğri temsili, skor gerçek' : ' · curve illustrative, score real'}
        </span>
      </div>
    </div>
  )
}

const NOKTA = 70
const egri = (f: (i: number) => number) =>
  Array.from(
    { length: NOKTA },
    (_, i) => `${i ? 'L' : 'M'}${((i * 400) / (NOKTA - 1)).toFixed(1)} ${f(i).toFixed(1)}`,
  ).join('')
const GERCEK = egri(
  (i) =>
    135 -
    55 * Math.sin(i * 2.7) * Math.cos(i * 1.31) -
    (i % 17 === 6 ? 95 : 0) -
    28 * Math.sin(i * 5.1),
)
const TAHMIN = egri((i) => 132 - 6 * Math.sin(i / 7))

function Sismik({ dil }: PanoProps) {
  const tr = dil === 'tr'
  const cizgi = {
    fill: 'none',
    pathLength: 1,
    strokeDasharray: '1',
    strokeDashoffset: '1',
  }
  return (
    <div className={stil.svgpano}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 65H400M0 130H400M0 195H400" stroke="#232831" fill="none" />
        <path
          data-r="gercek"
          d={GERCEK}
          stroke="#ff7a66"
          strokeWidth="2"
          strokeLinejoin="round"
          {...cizgi}
        />
        <path data-r="tahmin" d={TAHMIN} stroke="#eceae4" strokeWidth="3.5" {...cizgi} />
      </svg>
      <div className={stil.alt}>
        <span>
          <b style={{ color: '#ff7a66' }}>{tr ? 'gerçek' : 'actual'}</b> ·{' '}
          <b>{tr ? 'tahmin' : 'predicted'}</b>
        </span>
        <span>
          Bi-LSTM R² <b>{sayiBicim(0.1, dil, 2)}</b>
          {tr ? ' · dikkatli LSTM R² ' : ' · attention LSTM R² '}
          <b>{sayiBicim(0.02, dil, 2)}</b>
          {tr ? ' · eğriler temsili' : ' · curves illustrative'}
        </span>
      </div>
    </div>
  )
}

function SifreKasam({ dil }: PanoProps) {
  const tr = dil === 'tr'
  const kilitli = tr ? 'Kasa kilitli' : 'Vault locked'
  return (
    <div className={stil.tel}>
      <div className={stil.tel__ic}>
        <div className={stil.kat} data-r="pinKat">
          <span className={stil.mono}>{kilitli}</span>
          <div className={stil.noktalar}>
            {[0, 1, 2, 3].map((i) => (
              <i key={i} data-r="nokta" />
            ))}
          </div>
          <span className={stil.kod} data-r="kod">
            0000
          </span>
          <span className={stil.mono}>
            {tr ? 'denenen kod · geçen süre' : 'code tried · time spent'}
          </span>
          <span className={stil.sayac} data-r="sayac">
            {tr ? '0 dk' : '0 min'}
          </span>
          <div className={stil.tus}>
            {[...'123456789 0 '].map((c, i) => (
              <span key={i} data-r="tus">
                {c.trim() || null}
              </span>
            ))}
          </div>
        </div>
        <div className={stil.kat} data-r="parolaKat" style={{ opacity: 0 }}>
          <span className={stil.mono}>{kilitli}</span>
          <svg
            className={stil.kilit}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </svg>
          <div className={stil.alanp}>
            {tr ? 'Ana parola' : 'Master password'}
            <br />
            <b>••••••••••••</b>
          </div>
          <span className={stil.rozet}>Argon2id · 19 MiB</span>
          <span className={stil.rozet}>AES-256-GCM</span>
          <span className={stil.mono} style={{ marginTop: 'auto' }}>
            {tr ? 'PIN yok' : 'No PIN'}
          </span>
        </div>
      </div>
    </div>
  )
}

const DILIMLER = [
  { tr: 'Kira', en: 'Rent', renk: '#ffb547', bas: 0, pay: 0.38 },
  { tr: 'Market', en: 'Groceries', renk: '#eceae4', bas: 0.38, pay: 0.24 },
  { tr: 'Ulaşım', en: 'Transport', renk: '#7fd6a4', bas: 0.62, pay: 0.2 },
  { tr: 'Diğer', en: 'Other', renk: '#ff7a66', bas: 0.82, pay: 0.18 },
]

function FinTrack({ dil }: PanoProps) {
  const tr = dil === 'tr'
  const yazi = (fontFamily: string): CSSProperties => ({ fontFamily })
  return (
    <div className={stil.svgpano}>
      <svg data-r="halka" viewBox="0 0 400 260" aria-hidden="true">
        {DILIMLER.map((d) => (
          <circle
            key={d.tr}
            data-r="dilim"
            data-bas={d.bas}
            data-pay={d.pay}
            cx="130"
            cy="130"
            r="86"
            fill="none"
            stroke={d.renk}
            strokeWidth="30"
            pathLength="1"
            strokeDasharray="0 1"
            transform="rotate(-90 130 130)"
          />
        ))}
        <text
          x="130"
          y="124"
          textAnchor="middle"
          fill="#eceae4"
          style={yazi('var(--ekran)')}
          fontWeight="800"
          fontSize="34"
          data-r="toplam"
        >
          ₺0
        </text>
        <text
          x="130"
          y="150"
          textAnchor="middle"
          fill="#a2a6ad"
          style={yazi('var(--mono)')}
          fontSize="12"
        >
          {tr ? 'bu ay harcanan' : 'spent this month'}
        </text>
        {DILIMLER.map((d, i) => (
          <g key={d.tr}>
            <rect x="262" y={78 + i * 30} width="12" height="12" rx="2" fill={d.renk} />
            <text x="284" y={89 + i * 30} fill="#eceae4" style={yazi('var(--govde)')} fontSize="14">
              {d[dil]}
            </text>
          </g>
        ))}
      </svg>
      <div className={stil.alt}>
        <span>
          {tr
            ? 'Canvas 2D ile elle çizilen halka, burada temsili'
            : 'donut hand-drawn with Canvas 2D, illustrative here'}
        </span>
        <span>
          <b>0</b> {tr ? 'bağımlılık' : 'dependencies'} · <b>33 KB</b>
        </span>
      </div>
    </div>
  )
}

export const PANOLAR: Record<string, (props: PanoProps) => ReactNode> = {
  karnova: Karnova,
  smartscheduler: SmartScheduler,
  riskradar: RiskRadar,
  'sismik-analiz': Sismik,
  'sifre-kasam': SifreKasam,
  fintrack: FinTrack,
}
