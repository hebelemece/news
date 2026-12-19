---
title: "Node.js 26’da JSON.parse açığı: CVE-2026-143945 için 26.15.1’e geçin"
description: "Node.js 17 Aralık’ta JSON.parse() fonksiyonundaki kritik bir bellek açığını duyurdu. Node.js 26.0.0–26.15.0 etkileniyor; çözüm 26.15.1 sürümü ve süreçleri yeniden başlatmak."
ref: nodejs-26-json-parse-cve
category: dev
date: 2026-12-19 07:00:00 +0300
image: /assets/og/nodejs-26-json-parse-cve-tr.png
tldr: "Node.js 26’daki JSON.parse açığı tek bir istekle sunucuyu çökertebiliyor; düzeltme 26.15.1’de."
points:
  - "CVE-2026-143945, CVSS 9,8; V8 14.6’nın JSON ayrıştırıcısındaki use-after-free hatası."
  - "Etkilenen: Node.js 26.0.0–26.15.0 ve 27.0.0-alpha.0.3.0’a kadar alfa sürümler. Node 22 ve 24 etkilenmiyor."
  - "Düzeltme: 26.15.1 ve 27.0.0-alpha.0.4.0. Bilinen bir geçici çözüm yok."
  - "Aktif istismar bildirilmedi; Node.js ekibi belirli koşullarda uzaktan kod çalıştırmayı gösterdi."
sources:
  - name: JFrog Security Research
    title: "All You Need to Know About CVE-2026-143945"
    url: https://research.jfrog.com/post/all-you-need-to-know-about-cve-2026-143945/
  - name: OX Security
    title: "CVE-2026-143945: Critical JSON.parse() Flaw in Node.js 26 Opens Servers to Remote Code Execution"
    url: https://www.ox.security/blog/cve-2026-143945-node-js-json-parse-rce/
---

Node.js 26 kullanan herkesin bu hafta sonu yapması gereken bir güncelleme var. Node.js projesi 17 Aralık’ta `JSON.parse()` fonksiyonunda CVE-2026-143945 numaralı kritik bir açık duyurdu. CVSS puanı 9,8; düzeltme Node.js 26.15.1 sürümünde.

## Ne oldu

Açık, Node.js 26’nın içinde gelen V8 14.6 motorunun JSON ayrıştırıcısında. Belirli biçimde bozuk ve çok derin iç içe bir JSON reddedilirken V8, hâlâ kullanılan belleği serbest bırakıyor. Süreç bozulmuş bellekle çalışmaya devam ediyor. Bu hata türüne “use-after-free” deniyor.

- **Etkilenen:** Node.js 26.0.0–26.15.0 (şu anki LTS hattı) ve 27.0.0-alpha.0.3.0’a kadar alfa sürümler.
- **Etkilenmeyen:** Node.js 22 ve 24; bunlar daha eski bir V8 kullanıyor.
- **Düzeltme:** 26.15.1 ve 27.0.0-alpha.0.4.0. V8 tarafında hata ekimde düzeltilmişti.

Etkisi iki katmanlı. Uygulamaya JSON gönderebilen kimliği doğrulanmamış biri, örneğin bir framework’ün body parser’ı üzerinden, süreci çökertebiliyor. Node.js güvenlik ekibi ayrıca resmî 26.15.0 binary’sine karşı uzaktan kod çalıştıran bir istismar gösterdi. Bunun için ayrıştırılan JSON’u yanıtta geri döndüren bir uç nokta, birebir aynı binary ve önünde ters vekil sunucu (reverse proxy) olmaması gerekiyordu. Testlerde önüne nginx konan uygulamada kod çalıştırma engellendi ama çökme engellenemedi. `try/catch` bozulmayı önlemiyor.

Kaynaklar düzeltmenin tarihinde ayrışıyor: OX Security 26.15.1’in 12 Aralık’ta çıktığını, duyurunun 17 Aralık’ta yapıldığını yazıyor; JFrog açıklama ve düzeltmeyi 17 Aralık olarak veriyor. Vahşi ortamda istismar bildirilmedi.

## Ne yapmalı

1. `node --version` ile sürümü kontrol edin; 26.x ise 26.15.1’e yükseltin.
2. Dockerfile’larda `FROM node:26` ya da sabitlenmiş eski 26 etiketlerini arayın, imajları yeniden derleyin.
3. Uzun süre çalışan servisler dahil tüm Node.js süreçlerini yeniden başlatın; yeni binary ancak böyle devreye girer.

Proje, yükseltme dışında işe yarayan bir çözüm olmadığını söylüyor. Derin iç içe JSON’u ayrıştırmadan önce reddetmek yalnızca bilinen tetikleyiciye karşı koruyor.

## Neden önemli

`JSON.parse()` neredeyse her Node.js API’sinin giriş kapısı. Aynı ay 9 Aralık’ta 17 açığı kapatan bir güvenlik sürümü daha yayımlanmıştı; 26 hattında olanlar bu ay iki kez güncelleme yapmak zorunda.

## Benim yorumum

Ben .NET tarafında çalışıyorum ama bu açık, ekiplerin çoğunun atladığı bir adımı hatırlatıyor: paketi güncellemek yetmez, süreci de yeniden başlatmak gerekir. Container imajlarında `node:26` gibi kayan etiketler kullananlar, imajı yeniden derlemedikçe eski binary’de kalıyor. Bu hafta sonu bir `node --version` taraması, pazartesi sabahki sürprizlerden ucuz.
