---
title: "Ladybird tarayıcısı Windows’a geldi: ilk alfa sürüm 2026.53.0"
description: "Sıfırdan yazılan bağımsız tarayıcı Ladybird, 30 Aralık’ta Windows 10 ve 11 için ilk alfa sürümünü yayımladı. macOS ve Linux alfasından beş hafta sonra gelen sürüm Direct3D ile çiziyor."
ref: ladybird-windows-alpha
category: dev
date: 2026-12-31 07:00:00 +0300
image: /assets/og/ladybird-windows-alpha-tr.png
tldr: "Chromium, WebKit ya da Gecko’ya dayanmayan Ladybird tarayıcısı artık Windows’ta da denenebiliyor; sürüm alfa ve güvenlik garantisi yok."
points:
  - "Sürüm 2026.53.0, x64 Windows 10 ve üstü için; Arm sürümü duyurulmadı."
  - "Direct3D ile çizim, GPU ile video çözme, korumalı alanda (sandbox) web içeriği ve yerleşik güncelleyici var."
  - "macOS ve Linux alfası 23 Kasım’da çıkmıştı; Windows planlanandan erken geldi."
  - "Ladybird bağışla ve sponsorlarla finanse edilen kâr amacı gütmeyen bir kuruluş; arama motoru anlaşmasından para almıyor."
sources:
  - name: Ladybird
    title: "Ladybird is now available for Windows"
    url: https://ladybird.org/posts/windows-alpha/
  - name: SiliconANGLE
    title: "Ladybird brings its from-scratch browser engine to Windows in first alpha"
    url: https://siliconangle.com/2026/12/30/ladybird-brings-its-from-scratch-browser-engine-to-windows-in-first-alpha/
  - name: WindowsForum
    title: "Ladybird Browser Windows Alpha Launches for Windows 10 and 11 x64 PCs"
    url: https://windowsforum.com/news/ladybird-browser-windows-alpha-launches-for-windows-10-and-11-x64-pcs.459231/
---

Bugün kullandığımız tarayıcıların neredeyse hepsi üç motordan birine dayanıyor: Chromium, WebKit ya da Gecko. Bunların hiçbirini kullanmadan sıfırdan yazılan Ladybird, 30 Aralık’ta Windows 10 ve 11 için ilk alfa sürümünü yayımladı. Sürüm numarası 2026.53.0.

## Ne oldu

Windows sürümü, 23 Kasım’da çıkan macOS ve Linux alfasından beş hafta sonra geldi. Proje kurucusu Andreas Kling, duyuruda Windows’u “aslında çok daha sonra” çıkarmayı planladıklarını, gelen talep üzerine takvimi öne çektiklerini yazdı.

Windows sürümünde öne çıkanlar:

- Direct3D ile sayfa çizimi ve GPU ile video çözme.
- Web içeriğinin korumalı alanda (sandbox) çalışması.
- Windows’un yazım denetimi ve medya kontrolleriyle entegrasyon.
- Yerleşik güncelleyici.

Sürüm yalnızca x64 için; Arm tabanlı Windows cihazlar için bir sürüm duyurulmadı. Kling, Windows’ta macOS ve Linux’ta görülmeyen hatalar olabileceğini söylüyor. Alfa sürüm hiçbir güvenlik garantisiyle gelmiyor ve SmartScreen kurulum dosyasını engelleyebilir.

## Kimi ilgilendiriyor

Web geliştiricileri için Ladybird, sitelerin standartlara ne kadar uyduğunu Chromium dışı bir motorda test etmenin yeni bir yolu. Proje Şubat 2026’dan beri C++ kodunun bir kısmını Rust’a taşıyor; açık kaynak katkı yapmak isteyenler için de görece genç ve okunabilir bir kod tabanı.

## Neden önemli

Ladybird, 501(c)(3) statüsünde bir vakıf; Shopify, Cloudflare ve FUTO gibi sponsorlardan ve bağışlardan para alıyor, arama motoru anlaşmalarından gelir almıyor. Firefox’un gelirinin büyük kısmının Google anlaşmasından geldiği düşünülürse, bu model web’in bağımsız motor sayısı açısından önemli bir deneme.

## Benim yorumum

Bir tarayıcı motorunu sıfırdan yazıp üç işletim sisteminde çalıştırmak, kendi başına ciddi bir mühendislik başarısı. Bugün günlük kullanım için hazır değil ve öyle olduğunu iddia da etmiyor. Ama web’in tek bir motora mahkûm olmaması, ileride yazdığımız her ön yüz kodunun nasıl test edildiğini de etkileyecek; bu yüzden takip etmeye değer buluyorum.
