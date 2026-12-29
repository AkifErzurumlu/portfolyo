import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjeDetay from '@/components/ProjeDetay'
import { PROJELER, projeBul, siradakiProje } from '@/content/projeler'
import { PROFIL } from '@/content/profil'
import { projeAdi } from '@/lib/i18n'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PROJELER.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const proje = projeBul(slug)
  if (!proje) return {}

  return {
    title: `${projeAdi(proje, 'tr')} — ${PROFIL.ad}`,
    description: proje.ozet.tr,
    alternates: {
      canonical: `/projeler/${slug}`,
      languages: { tr: `/projeler/${slug}`, en: `/en/projects/${slug}` },
    },
  }
}

export default async function Sayfa({ params }: Props) {
  const { slug } = await params
  const proje = projeBul(slug)
  if (!proje) notFound()

  return <ProjeDetay proje={proje} siradaki={siradakiProje(slug)} dil="tr" />
}
