# Tasarımın uygulanması

Ana sayfa ve proje detayları, onaylanan mockup ile piksel düzeyinde karşılaştırılarak kuruldu.

- `components/AnaSayfa.module.css` ve `components/ProjeDetay.module.css` ölçüleri mockup'tan alındı. İki sayfanın gövde yazısı ve ışık parlaklığı farklıdır; bu değerler `.sayfa` üzerindedir.
- `letter-spacing` bilerek `.sayfa` üzerindedir. `em` değeri tanımlandığı öğede piksele çevrilip miras kalır; `body`'ye taşınırsa bütün metin genişlikleri değişir.
- Kaydırma React state'ine girmez. `lib/kaydirma.ts` tek `requestAnimationFrame` döngüsünü yönetir, bileşenler stilleri doğrudan yazar.
- Telefonda sol sütunun boyu bölümün son çocuğundan ölçülür. Bölümün `scrollHeight` değeri kullanılırsa ResizeObserver sonsuz büyüme döngüsüne girer.
- Bricolage Grotesque `opsz` ekseniyle yüklenir; büyük başlıkların biçimi buna bağlıdır.
- JS kapalıysa detay metinleri görünür kalır (`@media (scripting: enabled)`).

Ana sayfadaki sahne metinleri `content/anasayfa.ts`, detay metinleri `content/projeler.ts` içindedir.

```sh
npm run typecheck
npm run build
npm run verify:design
```

`verify:design` 16 rotada dili, bölümleri, proje bağlantılarını, CV'yi, site haritasını ve TR/EN yapısının aynı olduğunu denetler.
