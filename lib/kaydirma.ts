import Lenis from 'lenis'
import { useEffect, type RefObject } from 'react'

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const aralik = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const yumusak = (t: number) => 1 - (1 - t) ** 3
export const ikiUc = (t: number) => t * t * (3 - 2 * t)
export const ara = (a: number, b: number, t: number) => a + (b - a) * t

export const azHareket = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* Sitedeki tek requestAnimationFrame döngüsü: önce Lenis ilerler, sonra aboneler çizer. */
const aboneler = new Set<() => void>()
let lenis: Lenis | null = null
let kare = 0

function dongu(zaman: number) {
  lenis?.raf(zaman)
  aboneler.forEach((ciz) => ciz())
  kare = requestAnimationFrame(dongu)
}

/** Her karede çalışır; dönen işlev aboneliği bitirir, son abone gidince döngü durur. */
export function abone(ciz: () => void): () => void {
  if (aboneler.size === 0) {
    if (!azHareket()) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })
    kare = requestAnimationFrame(dongu)
  }
  aboneler.add(ciz)
  return () => {
    aboneler.delete(ciz)
    if (aboneler.size > 0) return
    cancelAnimationFrame(kare)
    lenis?.destroy()
    lenis = null
  }
}

/** Sabitlenen bölümün 0–1 ilerlemesini izler; ilerleme değişmediyse çizmez. */
export function sur(bolum: HTMLElement, ciz: (p: number) => void): () => void {
  let son = -1
  return abone(() => {
    const r = bolum.getBoundingClientRect()
    const vh = innerHeight
    if (r.bottom < 0 || r.top > vh) return
    const p = clamp(-r.top / Math.max(1, r.height - vh))
    if (Math.abs(p - son) < 0.00005) return
    son = p
    ciz(p)
  })
}

export function kaydir(hedef: number | HTMLElement, secenek: { duration: number; offset?: number }) {
  if (lenis) lenis.scrollTo(hedef, secenek)
  else if (typeof hedef === 'number') scrollTo({ top: hedef })
  else hedef.scrollIntoView()
}

/** Sayfa kökü: `#` bağlantıları yumuşak kayar, `data-goster` öğeleri görününce belirir. */
export function useSayfa(kok: RefObject<HTMLElement | null>, sure: number, ofsetOrani = 0) {
  useEffect(() => {
    const el = kok.current
    if (!el) return

    const tikla = (olay: MouseEvent) => {
      const a = (olay.target as Element).closest('a[href^="#"]')
      const hedef = a && document.getElementById(a.getAttribute('href')!.slice(1))
      if (!hedef) return
      olay.preventDefault()
      kaydir(hedef, { duration: sure, offset: -innerHeight * ofsetOrani })
    }
    el.addEventListener('click', tikla)

    const gozcu = new IntersectionObserver(
      (kayitlar) =>
        kayitlar.forEach((k) => {
          if (!k.isIntersecting) return
          k.target.classList.add('geldi')
          gozcu.unobserve(k.target)
        }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    el.querySelectorAll('[data-goster]').forEach((e) => gozcu.observe(e))

    return () => {
      el.removeEventListener('click', tikla)
      gozcu.disconnect()
    }
  }, [kok, sure, ofsetOrani])
}
