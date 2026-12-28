---
title: "Android’de ocaktan itibaren kayıtsız uygulamaya 24 saat bekleme"
description: "Google’ın Android geliştirici doğrulaması Ocak 2027’de Google Play, Galaxy Store ve beş büyük üreticinin mağazasıyla küresel olarak başlıyor. Kayıtsız geliştiricilerin uygulamaları için 24 saatlik bekleme süresi geliyor."
ref: android-developer-verification-january-2027
category: mobile
date: 2026-12-28 07:00:00 +0300
image: /assets/og/android-developer-verification-january-2027-tr.png
tldr: "Ocaktan itibaren sertifikalı Android cihazlarda kayıtsız geliştiricilerin uygulamalarını yüklemek, 24 saat bekleme gerektiren özel bir ayar ya da ADB ile mümkün olacak."
points:
  - "Google 19 Kasım’da küresel uygulamanın Ocak 2027’de Google Play, Galaxy Store, Honor, Oppo, Xiaomi, Transsion ve Vivo mağazalarıyla başlayacağını açıkladı."
  - "Brezilya, Endonezya, Singapur ve Tayland’da kurallar 30 Eylül’den beri uygulanıyor; diğer mağazalar için hedef tarih 1 Mart 2027."
  - "Kayıtsız uygulama yüklemek isteyen kullanıcılar gelişmiş akışı açıp 24 saat bekleyecek; ADB ile yükleme bu adımı atlıyor."
  - "Tam dağıtım için kayıt ücreti 25 dolar; öğrenci ve hobi hesapları ücretsiz ama en fazla 50 cihazla sınırlı."
sources:
  - name: Android Developers Blog
    title: "Expanding Android developer verification in 2027"
    url: https://developer.android.com/blog/posts/android-developer-verification-2027
  - name: PPC Land
    title: "Google wants a name behind every Android app by March 2027"
    url: https://ppc.land/google-wants-a-name-behind-every-android-app-by-march-2027/
  - name: DroidFeats
    title: "Android Sideloading Rules Go Global in January, With a 24-Hour Wait"
    url: https://droidfeats.com/android-sideloading-rules-global-january/
---

Android’de uygulama yükleme kuralları birkaç gün içinde değişmeye başlıyor. Google’ın geliştirici doğrulama sistemi Ocak 2027’de Google Play, Samsung Galaxy Store ve beş büyük üreticinin mağazasıyla küresel olarak devreye giriyor. Kimliğini Google’a doğrulatmamış geliştiricilerin uygulamalarını yüklemek isteyenler 24 saatlik bir bekleme süresiyle karşılaşacak.

## Ne oldu

Google’ın Android Uygulama Güvenliği ürün direktörü Matthew Forsythe 19 Kasım’daki blog yazısında küresel uygulamanın Ocak 2027’de başlayacağını açıkladı. İlk aşamaya katılan yedi dağıtıcı şunlar: Google Play, Galaxy Store, Honor, Oppo, Xiaomi, Transsion ve Vivo. Kurallar 30 Eylül’den beri Brezilya, Endonezya, Singapur ve Tayland’da uygulanıyor.

Google’a göre koruma, birkaç ay içinde tüm ülkelere ve sertifikalı cihazlardaki tüm yükleme kaynaklarına genişleyecek. PPC Land’in derlediği takvime göre diğer mağazalar için hedef tarih 1 Mart 2027; web sitelerinden indirilen APK dosyaları da 2027 içinde kapsama girecek. Sistem Android 8 ve üzeri sertifikalı cihazlarda sistem güncellemesi gerektirmeden çalışıyor.

## Kullanıcı için ne değişiyor

| Durum | Ne olacak |
|---|---|
| Kayıtlı geliştiricinin uygulaması | Değişiklik yok |
| Kayıtsız geliştiricinin uygulaması | Gelişmiş akış açılıp 24 saat beklenmeden yüklenemiyor |
| Telefonda zaten olan kayıtsız uygulama | Güncelleme için de aynı izin ya da ADB gerekiyor |
| Bilgisayardan ADB ile yükleme | Kontrol ve bekleme uygulanmıyor |

Gelişmiş akışta kullanıcı geliştirici modunu açıyor, başkası tarafından yönlendirilmediğini doğrulayan bir kontrolden geçiyor ve 24 saat sonra parmak izi ya da PIN ile onay veriyor. Google’ın SSS sayfası bu beklemenin dolandırıcıların yarattığı aciliyet hissini kırmak için konduğunu söylüyor. Her kayıtsız uygulamada yine bir uyarı ekranı çıkıyor.

## Geliştirici için ne değişiyor

Tam dağıtım için kayıt ücreti 25 dolar ve bireysel geliştiricilerden kimlik isteniyor. Google’a göre bir uygulamayı kaydetmek on dakikadan kısa sürüyor. Öğrenci ve hobi geliştiricileri için ücretsiz “sınırlı dağıtım” hesapları var; bunlarla paylaşılabilecek cihaz sayısı 20’den 50’ye çıkarıldı.

## Neden önemli

Türkiye’de de Play Store dışından APK yüklemek yaygın: bankaların eski sürümleri, açık kaynak uygulamalar ya da bölgesel olarak kısıtlı uygulamalar bu yolla yükleniyor. Google, sahte uygulamalarla yapılan dolandırıcılığı azaltmayı hedeflediğini söylüyor; eleştirenler ise Android’in açık yapısının daraldığını savunuyor. Türkiye’nin ocaktaki ilk dalgada olup olmadığı açıklanmadı.

## Benim yorumum

Dolandırıcılığa karşı 24 saatlik bekleme mantıklı bir fren; telefonda sahte banka uygulaması kurdurmaya çalışan biri bir gün beklemeyi kolay kabul etmez. Benim asıl merak ettiğim, kendi küçük araçlarını APK olarak dağıtan bağımsız geliştiricilerin ne yapacağı. 50 cihaz sınırı bir hobi projesi için yeterli olabilir, ama topluluk tarafından kullanılan açık kaynak uygulamalar için 25 dolar ve kimlik doğrulaması yeni bir eşik. Android’de uygulama dağıtan herkesin bu ay kaydını tamamlaması en sorunsuz yol gibi görünüyor.
