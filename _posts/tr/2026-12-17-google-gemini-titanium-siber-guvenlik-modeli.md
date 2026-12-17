---
title: "Google Gemini Titanium: Chromium’da 140 yeni açık bulduğu söyleniyor"
description: "Google, siber güvenlik modeli Gemini Titanium’u tanıttı ve Chromium’da bilinmeyen 140 açık bulduğunu söylüyor. Saldırganın da işine yarayabileceği için modele yalnızca onaylı ortaklar erişiyor."
ref: gemini-titanium
category: ai
date: 2026-12-17 07:00:00 +0300
image: /assets/og/gemini-titanium-tr.png
tldr: "Google’ın yeni güvenlik modeli, sıradan geliştiricilere verilmeyecek kadar güçlü bulunuyor."
points:
  - "Google, Gemini Titanium’u 16 Aralık’ta duyurdu; erişim önce Fairwind Programı’ndaki onaylı ortaklara açılıyor."
  - "Google’a göre model Chromium’da daha önce bilinmeyen 140 açık buldu; bu sayıyı bağımsız olarak doğrulayan yok."
  - "Fiyat, milyon girdi token’ı için 6, milyon çıktı token’ı için 30 dolar."
  - "Aynı hafta OpenAI, GPT-6 Cyber’ın bir saldırıyı çalışırken uyarlayabildiğini anlattı."
sources:
  - name: Google
    title: "Introducing Gemini Titanium for frontier cyber defense"
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
  - name: Wiz
    title: "Gemini Titanium: Frontier AI for Penetration Testing"
    url: https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz
  - name: DEV Community
    title: "Dev News Digest: 16 Dec 2026, 18:00"
    url: https://dev.to/magnus_ferm/dev-news-digest-16-dec-2026-1800-1ofg
  - name: The Register
    title: "OpenAI floats a technique that makes exploits become more effective as they run"
    url: https://www.theregister.com/ai-and-ml/2026/12/16/openai-floats-a-technique-that-makes-exploits-become-more-effective-as-they-run/5316880
---

Google, çoğu kişinin kullanamayacağı yeni bir yapay zekâ modeli çıkardı. Gemini Titanium siber güvenlik için geliştirildi. Google’a göre model, Chrome’un ve pek çok tarayıcının temelindeki Chromium’da daha önce bilinmeyen 140 açık buldu.

## Ne oldu

Google, Titanium’u 16 Aralık Çarşamba günü duyurdu. Model güvenlik açığı arıyor, yama yazıyor, zararlı yazılımı çözümlüyor ve izinli sızma testleri yapabiliyor.

Erişim kademeli. En güçlü sürüm, Fairwind Beacon adlı yeni katmana açık: onaylı kritik altyapı işletmecileri, müttefik hükümetler ve yetkili güvenlik araştırmacıları. Modeli deneyen şirketler arasında CrowdStrike, Fortinet, Palo Alto Networks ve Zscaler var. Onaydan geçen kurumsal güvenlik ekipleri ise daha fazla koruma içeren bir sürüm alıyor. Liste fiyatı, milyon girdi token’ı için 6, milyon çıktı token’ı için 30 dolar.

## Google ne iddia ediyor

- Chromium testlerinde model, sınıfındaki rakiplerin beş katı doğrulanmış açık buldu; bunların 140’ı yeniydi.
- Google’ın sahibi olduğu bulut güvenliği şirketi Wiz, test ajanının 15 dakikada bilinmeyen bir saldırı zinciri bulduğunu söylüyor. Önceki denemeler toplam 370 saati aşmış, kritik bir bulgu çıkmamıştı.
- Modeli 48 saat kullanan beş araştırmacı ya da grup, 100’den fazla sıfırıncı gün açığı bildirdi. Açıklar sorumlu bildirim sürecinde.

Bu sayıların hepsi Google’dan ya da ortaklarından geliyor. Henüz bağımsız bir test yok; ölçüm değil, iddia olarak okumak gerekiyor.

## Yalnızca Google değil

OpenAI de aynı hafta benzer bir araştırma yayımladı. Araştırmada GPT-6 Cyber, açık barındıran bir web sunucusuna yönelik saldırıyı çalışırken uyarlıyor. Açık NGINX’in HTTP/2 kodundaydı; OpenAI, modelin her denemede kod çalıştırmayı başardığını söylüyor. Savunma ekiplerine önerisi, “istismarı zor” diye kenara ayırdıkları açıklara yeniden bakmaları.

## Neden önemli

Savunmacı için açık bulan model, saldırgan için de bulur. En yetenekli güvenlik modelleri bu yüzden artık davetli listesiyle geliyor. Yararı yine de herkese ulaşabilir; Chromium’da kapanan her açık sıradan kullanıcıyı da koruyor. Ama listede olmayan küçük bir şirket yamayı beklemek zorunda. Oysa [saldırganlar yapay zekâ araçlarını şimdiden kullanıyor](/tr/2026/12/16/nemesiis-nasa-abd-kurumlari-yapay-zeka-saldiri/).

## Benim yorumum

Kapının kapalı olmasını anlıyorum, herhâlde ben de kapatırdım. Beni rahatsız eden, geride kalan boşluk. En iyi aracı büyük güvenlik şirketleri alıyor; internetin yarısının dayandığı bir kütüphaneyi ayakta tutan iki kişilik ekip ise belki alamıyor. Google buna savunma diyecekse açık kaynak geliştiricileri sıranın önlerinde olmalı. Geri kalanımız için ders daha sıradan: Yamayla saldırı arasındaki süre kısalıyor. Hızlı güncelleme yapabilmek, en parlak tarayıcıdan daha değerli.
