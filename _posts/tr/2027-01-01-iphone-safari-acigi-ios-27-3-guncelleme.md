---
title: "iPhone’lara Safari üzerinden saldırı kiti: iOS 27.3’ün altındakiler risk altında"
description: "Araştırmacılar, yeni bulunan iki iOS açığını zincirleyen bir saldırı kitinin canlı sitelerde denendiğini söylüyor. iVerify’a göre 350 milyona kadar iPhone hâlâ güncellenmedi."
ref: ios-d0wnp0ur-exploit-kit
category: mobile
date: 2027-01-01 07:00:00 +0300
image: /assets/og/ios-d0wnp0ur-exploit-kit-tr.png
tldr: "Ele geçirilmiş sitelerden tıklama gerektirmeden çalışan bir iOS saldırı kiti üç günde 433 kez değiştirildi; korunmak için iOS 27.3 veya üstü gerekiyor."
points:
  - "Bir araştırmacı 27 Aralık’ta istismar kodunu X’te yayımladı; saldırganlar yaklaşık 14 saat sonra kodu canlı sitelerde kullanmaya başladı."
  - "30 Aralık’a kadar kit 433 kez, bunların 40’ı tek bir saatte olmak üzere değiştirildi."
  - "Apple ana Safari açığını iOS ve iPadOS 27.3’te kapattı; eski iPad’ler için iPadOS 26.7.4 gerekiyor."
  - "iVerify, kullanımdaki iPhone’ların yaklaşık üçte birinin, 350 milyona kadar cihazın güncellenmediğini tahmin ediyor."
sources:
  - name: Reuters / Investing.com
    title: "Hackers race to weaponize recently discovered iOS vulnerabilities, researchers say"
    url: https://www.investing.com/news/economy-news/hackers-race-to-weaponize-recently-discovered-ios-vulnerabilities-researchers-say-5108862
  - name: MacRumors
    title: "Why You Should Update Your iPhone Before the New Year"
    url: https://www.macrumors.com/2026/12/31/why-should-update-iphone-before-new-year/
  - name: CBS News
    title: "Millions of iPhones may be vulnerable to hackers, experts say. Here’s how to protect your device."
    url: https://www.cbsnews.com/news/iphone-vulnerable-hackers-update-ios-27/
---

Güvenlik araştırmacıları, yakın zamanda bulunan iki iOS açığını birleştiren bir saldırı kitinin ele geçirilmiş web sitelerinde gerçek ziyaretçiler üzerinde denendiğini söylüyor. Saldırı, Safari’de bir sayfayı açmak dışında hiçbir tıklama ya da indirme gerektirmiyor. iOS 27.3’ün altındaki sürümleri kullanan iPhone’lar risk altında ve güvenlik şirketi iVerify’a göre bu 350 milyona kadar cihaz demek.

## Ne oldu

Reuters’ın haberine göre bir araştırmacı 27 Aralık’ta istismar kodunu X’te herkese açık paylaştı. Yaklaşık 14 saat sonra saldırganlar kodu canlı sitelerde kullanmaya başladı. Araştırmacıların “d0wnp0ur” adını verdiği kit, 30 Aralık’a kadar 433 kez değiştirildi; bunların 40’ı tek bir saat içinde yapıldı. Kit, iki açığı zincirliyor ve başarılı olursa oturum bilgilerini çalarak saldırganın hesaplara şifre ya da ikinci doğrulama adımı olmadan girmesine yol açabiliyor.

iVerify’ın tehdit istihbaratı başkanı Austin Larsen, bu tür kampanyaları yürütme yeteneğinin artık her seviyeden saldırgana açıldığını söyledi. iVerify kitin hâlâ güvenilir çalışmadığını ve kişisel veri çalmak için kullanıldığını görmediğini de ekliyor. Apple yorum taleplerine yanıt vermedi.

## Ne yapmalı

| Cihaz | Gereken sürüm |
|---|---|
| iPhone ve yeni iPad’ler | iOS / iPadOS 27.3 veya üstü |
| Eski iPad’ler | iPadOS 26.7.4 |

Apple ana Safari açığını 14 Aralık’taki iOS 27.3 ile kapattı. 21 Aralık’ta çıkan iOS 27.3.1 ise [22 Aralık’ta yazdığımız](/tr/2026/12/22/ios-27-3-1-sifir-gun-acigi-guncelleme/) başka bir sıfırıncı gün açığını düzeltiyor; en güvenli yol en son sürüme geçmek. Kaynaklar burada ayrışıyor: Reuters en son sürümü 27.3 olarak verirken MacRumors 27.3.1’i gösteriyor. Hiçbir kaynak açıkların CVE numaralarını vermiyor.

## Neden önemli

Bu saldırı zinciri için kullanıcının bir hata yapması gerekmiyor; meşru ama ele geçirilmiş bir siteyi ziyaret etmek yetiyor. Kodun herkese açık olması, daha önce yalnızca devlet destekli grupların yapabildiği bir işi sıradan saldırganlara da açıyor. Larsen, grup biraz daha gelişirse yakında büyük bir toplu istismar dalgası görülebileceği uyarısında bulunuyor.

## Benim yorumum

Telefon güncellemeleri çoğumuzun “sonra yaparım” dediği bir iş, ama burada pencere saatlerle ölçülüyor: kod yayımlandıktan 14 saat sonra kullanılmaya başlandı. Ailede, özellikle yaşlı akrabaların telefonlarında otomatik güncellemenin açık olup olmadığına bakmak bugün yapılabilecek en faydalı şey. Ayarlar > Genel > Yazılım Güncelleme’den birkaç dakikada kontrol edilebiliyor.
