---
title: "Google Antigravity mobil uygulaması çıktı: kodlama ajanları telefonda"
description: "Google 21 Aralık’ta Antigravity’nin Android, iPhone ve iPad uygulamalarını yayımladı; geliştiriciler kodlama ajanlarını telefondan başlatıp izleyebiliyor ve onaylayabiliyor. Bir gün önce Remote Agents ücretsiz kullanıcılara açıldı."
ref: antigravity-mobile-app
category: dev
date: 2026-12-22 07:00:00 +0300
image: /assets/og/antigravity-mobile-app-tr.png
tldr: "Google’ın Antigravity kodlama ajanları artık Android ve iPhone uygulamalarından başlatılıp izlenebiliyor ve onaylanabiliyor."
points:
  - "Uygulamalar 21 Aralık’ta Google Play ve App Store’a geldi; iOS sürümü için iOS ya da iPadOS 26 ve sonrası gerekiyor."
  - "Çalışan, bekleyen ve sabitlenen ajan görevlerini, kod farklarını ve test sonuçlarını gösteriyor; ajan onay istediğinde bildirim gönderiyor."
  - "Ajanlar masaüstü uygulaması ya da CLI ile Mac, Windows veya Linux’ta, ya da GitHub deposuyla Google bulutunda çalışabiliyor."
  - "Google 20 Aralık’ta, bilgisayar kapalıyken de çalışan bulut ajanları Remote Agents’ı ücretsiz kullanıcılara açtı."
sources:
  - name: 9to5Google
    title: "Google releases Antigravity app on Android and iPhone"
    url: https://9to5google.com/2026/12/21/google-antigravity-android-iphone/
  - name: Android Headlines
    title: "Google Finally Brings Antigravity to Android and iOS With New Mobile Apps"
    url: https://www.androidheadlines.com/2026/12/google-antigravity-mobile-app-android-ios.html
  - name: iClarified
    title: "Google Antigravity Launches on iPhone, iPad, and Android"
    url: https://www.iclarified.com/104661/google-antigravity-launches-on-iphone-ipad-and-android
  - name: 9to5Google
    title: "Google Antigravity now lets you create custom UI themes as free tier gets Remote Agents"
    url: https://9to5google.com/2026/12/20/google-antigravity-custom-themes-remote-agents/
---

Google, 21 Aralık’ta Antigravity’nin Android, iPhone ve iPad için yerel uygulamalarını yayımladı. Antigravity, Google’ın ajan odaklı kodlama ortamı; yeni uygulamalarla geliştiriciler görev başlatabiliyor, ajanı adım adım izleyebiliyor ve yaptığı işlemleri telefondan onaylayabiliyor. Uygulamalar, Google’ın bugüne kadar uzaktan kontrol için sunduğu web sayfasının yerini alıyor.

## Ne oldu

9to5Google’a göre uygulamalar Google Play ve App Store’da; iClarified’a göre iOS sürümü iOS ya da iPadOS 26 ve sonrasını istiyor. Ana ekran, projeler arasındaki ajan görevlerini çalışan, girdi bekleyen ve sabitlenen olarak ayıran bir pano. Buradan:

- ilerlemeyi canlı izleyip görevin ortasında yeni talimat verebiliyorsunuz,
- terminal komutları dahil önemli işlemleri onaylayıp reddedebiliyorsunuz,
- sözdizimi renklendirmeli kod farklarını, dosya değişikliklerini ve test sonuçlarını inceleyebiliyorsunuz,
- GitHub depolarını bağlayabiliyor, ajan işini bitirdiğinde ya da size ihtiyaç duyduğunda telefon kilitliyken bile bildirim alabiliyorsunuz.

Ajanların kendisi başka yerde çalışıyor. Telefon, macOS, Windows ya da Linux’taki Antigravity masaüstü uygulaması veya CLI ile ya da bir Googlebook ile şifreli bağlantı üzerinden eşleşiyor. İsterseniz iş, dizüstü kapalıyken de devam eden ve Google’ın yönettiği bir bulut ortamında Remote Agent olarak çalışıyor. Tablet ve katlanabilir telefonlarda uygulama birden fazla sütun gösteriyor.

Bu çıkış, Google’ın o güne kadar ücretli AI Pro ve Ultra planlarına özel olan Remote Agents’ı ücretsiz, AI Plus ve Pro deneme kullanıcılarına açmasından bir gün sonra geldi. Google ücretsiz katmanın kesin sınırlarını açıklamadı. Şirkete göre [19 Aralık’ta](/tr/2026/12/19/google-gemini-helium-modeli-fiyat/) yazdığımız Gemini Helium modeli, Antigravity’de görev başına yüzde 30’a kadar daha az kota harcıyor.

## Netleşmeyenler

Bazı ayrıntılarda haberler ayrışıyor. Android Headlines, iPhone kullanıcılarının uzak ajanlar için AI Pro ya da Ultra planına ihtiyaç duyabileceğini yazıyor; bu, Google’ın özelliği ücretsiz kullanıcılara açmasıyla örtüşmüyor. Aynı habere göre iOS’ta Workspace hesapları “yakında” geliyor, Gemini Enterprise hesapları ise henüz desteklenmiyor. Uygulamaların Türkiye mağazalarında olup olmadığı doğrulanamadı.

## Neden önemli

Kodlama ajanları artık uzun süre kendi başına çalışıyor; insan çoğunlukla inceleyip onay veriyor. Ajanın “bu komutu çalıştırabilir miyim?” diye sormasını masa başında beklemek zaman kaybı. Onayı telefona taşımak, ajanla çalışmayı bir sohbet penceresinden çok bir CI hattına benzetiyor. Öte yandan hızlı bir dokunuşun önemini de artırıyor: küçük ekranda verilen onay da kod çalıştırma izni demek.

## Benim yorumum

Yaklaşık bir yıldır işte ajan geliştiriyorum ve bence en zor kısım model değil, inceleme döngüsü. Onaylamadan önce kod farkını ve test sonuçlarını gösteren bir telefon uygulaması işe yarar; yeter ki onay vermek refleks hâline gelmesin. Üretime ya da gizli anahtarlara dokunan işleri yine de dizüstüne bırakırdım. Türkiye’deki birçok geliştirici için asıl haber ise Remote Agents’ın ücretsiz olması, çünkü bu çalışma biçimini denemenin maliyetini düşürüyor.
