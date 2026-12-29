import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const SAHNE = ['karnova', 'smartscheduler', 'riskradar', 'sismik-analiz', 'sifre-kasam', 'fintrack']
const PROJELER = [...SAHNE, 'web-kutuphane']
const root = path.resolve('out')
const count = (html, re) => [...html.matchAll(re)].length
const routeOf = (slug, locale) =>
  slug
    ? (locale === 'tr' ? '/projeler/' : '/en/projects/') + slug + '/'
    : locale === 'tr'
      ? '/'
      : '/en/'

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8')

function inspect(slug, locale) {
  const route = routeOf(slug, locale)
  const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8')
  assert(html.includes(`lang="${locale}"`), `Wrong language: ${route}`)
  assert(sitemap.includes(`<loc>https://erzurumlu.dev${route}</loc>`), `Not in sitemap: ${route}`)
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
  assert(main, `Missing main: ${route}`)
  assert.equal(count(main, /<h1\b/g), 1, `Expected one h1: ${route}`)
  assert.equal(count(main, /<img\b/g), 0, `Raster illustration found: ${route}`)

  if (slug) {
    for (const id of ['sorun', 'yaklasim', 'rol', 'sonuc', 'ogrendigim', 'yigin'])
      assert(main.includes(`<section id="${id}"`), `Missing section ${id}: ${route}`)
    const next = PROJELER[(PROJELER.indexOf(slug) + 1) % PROJELER.length]
    assert(main.includes(`href="${routeOf(next, locale)}"`), `Wrong next project: ${route}`)
  } else {
    assert.equal(count(main, /<article\b/g), SAHNE.length, `Expected six scenes: ${route}`)
    for (const s of PROJELER)
      assert(main.includes(`href="${routeOf(s, locale)}"`), `Missing link to ${s}: ${route}`)
    const cv = main.match(/href="(\/cv\/[^"]+)"/)?.[1]
    assert(cv?.endsWith(`_${locale.toUpperCase()}.pdf`), `Wrong CV: ${route}`)
    assert(fs.existsSync(path.join(root, cv)), `CV file missing: ${cv}`)
    assert(!main.includes('href="tel:'), `Phone number found: ${route}`)
  }

  return [...main.matchAll(/<(\/?)([a-z][a-z0-9-]*)([^>]*)>/gi)]
    .map((m) => m[1] + m[2] + ':' + (m[3].match(/class="([^"]*)"/)?.[1] ?? ''))
    .join('\n')
}

for (const slug of ['', ...PROJELER])
  assert.equal(
    inspect(slug, 'en'),
    inspect(slug, 'tr'),
    `Locale changes page structure: ${slug || 'home'}`,
  )

console.log(JSON.stringify({ status: 'passed', routes: (PROJELER.length + 1) * 2 }))
