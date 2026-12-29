'use client'

import { useEffect, useRef } from 'react'
import { abone, azHareket } from '@/lib/kaydirma'
import stil from './ImlecIsigi.module.css'

/** İmleci gecikmeyle izleyen soluk ışık. Dokunmatik cihazda hiç çalışmaz. */
export default function ImlecIsigi() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isik = ref.current
    if (!isik || !matchMedia('(hover:hover) and (pointer:fine)').matches) return

    let hx = innerWidth / 2
    let hy = innerHeight / 2
    let ix = hx
    let iy = hy
    const k = azHareket() ? 1 : 0.12
    const kok = document.documentElement

    const izle = (olay: PointerEvent) => {
      hx = olay.clientX
      hy = olay.clientY
      isik.classList.add(stil.acik!)
    }
    const sondur = () => isik.classList.remove(stil.acik!)
    addEventListener('pointermove', izle, { passive: true })
    kok.addEventListener('pointerleave', sondur)

    const birak = abone(() => {
      ix += (hx - ix) * k
      iy += (hy - iy) * k
      isik.style.transform = `translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0)`
    })

    return () => {
      birak()
      removeEventListener('pointermove', izle)
      kok.removeEventListener('pointerleave', sondur)
    }
  }, [])

  return <div className={stil.isik} ref={ref} aria-hidden="true" />
}
