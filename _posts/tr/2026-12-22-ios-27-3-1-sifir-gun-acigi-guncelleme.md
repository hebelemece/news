---
title: "iOS 27.3.1 çıktı: saldırılarda kullanılan iPhone açığı kapatıldı"
description: "Apple 21 Aralık’ta iOS 27.3.1’i yayımladı ve hedefli saldırılarda kullanılmış olabilecek CVE-2026-145459 yedekleme açığını kapattı. Aynı gün gelen güncellemeler Private Relay IP sızıntısını ve bir TLS sertifika hatasını da düzeltiyor."
ref: ios-27-3-1-zero-day
category: security
date: 2026-12-22 07:00:00 +0300
image: /assets/og/ios-27-3-1-zero-day-tr.png
tldr: "iOS 27.3.1, hedefli saldırılarda kullanılmış olabilecek bir yedekleme açığını kapatıyor; iPhone ve iPad’ler hemen güncellenmeli."
points:
  - "CVE-2026-145459: yedekleme sırasında işlenen özel hazırlanmış bir SQLite veritabanı, iPhone ve iPad’de saldırganın kodunu çalıştırabiliyor."
  - "Apple, açığın belirli kişilere yönelik “son derece gelişmiş bir saldırıda” kullanılmış olabileceğini söylüyor."
  - "Açığı Maddie Stone (OpenAI) ve Bill Marczak (Citizen Lab) bildirdi; düzeltme yalnızca iOS ve iPadOS 27.3.1’de."
  - "Apple 21 Aralık’ta yaklaşık 15 güncelleme yayımladı; Private Relay IP sızıntısı ve TLS sertifika denetimi de düzeltildi."
sources:
  - name: Apple
    title: "About the security content of iOS 27.3.1 and iPadOS 27.3.1"
    url: https://support.apple.com/en-us/150281
  - name: MacRumors
    title: "Apple Releases iOS 27.3.1 With Security Fixes"
    url: https://www.macrumors.com/2026/12/21/apple-releases-ios-27-3-1-with-bug-fixes/
  - name: Apfelpatient
    title: "iOS 27.3.1 & Co.: Apple closes three security vulnerabilities"
    url: https://www.apfelpatient.com/news/ios-27-3-1-macos-27-3-1-updates
  - name: ForeThreat
    title: "Apple Patches Actively Exploited iOS MobileBackup Zero-Day CVE-2026-145459 in iOS 27.3.1"
    url: https://forethreat.com/news/apple-ios-27-3-1-cve-2026-145459-dec-2026/
---

Apple, iOS 27.3’ten bir hafta sonra, 21 Aralık’ta iOS 27.3.1 ve iPadOS 27.3.1’i yayımladı. Güncelleme, iPhone’un yedekleme bileşenindeki CVE-2026-145459 açığını kapatıyor. Apple’a göre bu açık belirli kişilere karşı çoktan kullanılmış olabilir. iPhone 11 ve sonrası bir telefonu olan herkesin güncellemeyi hemen yüklemesi gerekiyor.

## Ne oldu

Apfelpatient ve ForeThreat’in aktardığı güvenlik notlarına göre, yedekleme sırasında işlenen özel hazırlanmış bir SQLite veritabanı, saldırganın cihazda kod çalıştırmasına yol açabiliyordu. Apple, bu veritabanlarının işlendiği klasörleri kısıtlayarak açığı kapattı. Şirket, açığın iOS 27.3 öncesi sürümlerde hedef alınan kişilere karşı “son derece gelişmiş bir saldırıda” kullanılmış olabileceğine dair bir rapordan haberdar olduğunu söylüyor. Her zamanki gibi kimin, kimi hedef aldığını açıklamadı.

Açığı OpenAI adına Maddie Stone ile Citizen Lab’den Bill Marczak bildirdi. Citizen Lab’in adının geçmesi genellikle gazetecilere, aktivistlere ya da yetkililere karşı kullanılan ticari casus yazılımlara işaret ediyor; ancak şimdilik bir atıf yapılmadı. 21 Aralık itibarıyla açık, ABD siber güvenlik ajansı CISA’nın istismar edilen açıklar listesinde yoktu.

Güncelleme iki açığı daha kapatıyor:

- **CVE-2026-145443 (WebKit):** iCloud Özel Geçiş (Private Relay) açıkken bile bir web sitesi gerçek IP adresinizi öğrenebiliyordu. MacRumors’a göre iOS 26.6.1’de kapatılan bu sızıntı iOS 27.3 ile geri gelmişti.
- **CVE-2026-114015 (BoringSSL):** sertifika doğrulama hatası yüzünden ağda araya giren bir saldırgan trafiği dinleyebiliyordu.

Apple aynı gün macOS Golden Gate 27.3.1, watchOS 27.3.1, visionOS 27.3.1, tvOS 27.3.1 ile iOS 18.7.13 ve macOS Tahoe 26.7.5 gibi eski cihaz sürümleri dahil yaklaşık 15 güncelleme çıkardı. İstismar edilen yedekleme açığı yalnızca iOS ve iPadOS 27.3.1 notlarında yer alıyor. Eski sistemlerin notlarında sadece sertifika düzeltmesi var; bu, o cihazların yedekleme açığından etkilenmediği anlamına gelmiyor.

## Ne yapmalı

- Ayarlar > Genel > Yazılım Güncelleme yolundan iOS 27.3.1’i yükleyin, otomatik güncellemeyi açın.
- Mac, Apple Watch ve Apple TV’leri de güncelleyin; TLS düzeltmesi neredeyse hepsini kapsıyor.
- Şirketler güncellemeyi MDM ile dağıtmalı ve hâlâ 27.3 ya da daha eski sürümde kalan cihazları tespit etmeli.
- Gazeteci ve aktivist gibi risk altındaki kişiler Kilitleme Modu’nu (Lockdown Mode) düşünmeli.

## Neden önemli

Saldırıda kullanılan iPhone açıkları nadir ve değerli; genellikle az sayıda hedefe karşı sessizce kullanılıyor. Yama çıktıktan sonra ayrıntıları çözmek kolaylaşıyor ve risk, güncellemeyen herkese yayılıyor. Private Relay düzeltmesi de gizlilik için bu özelliğe güvenenler açısından önemli. [16 Aralık’ta](/tr/2026/12/16/ios-27-3-siri-ai-turkce-hangi-iphone/) yazdığımız iOS 27.3 artık bir adım geride.

## Benim yorumum

Bence bu, hafta sonunu beklemeden aynı gün yüklenmesi gereken bir güncelleme. Bence dikkat çeken ayrıntı, teşekkür satırı: bir OpenAI araştırmacısı ile Citizen Lab birlikte. Yapay zekâ şirketlerinin başka üreticilerin ürünlerinde açık araması sıradan hâle geliyor ve bunu kullanıcılar için iyi buluyorum. Apple’dan beklediğim de şu: hâlâ iOS 26’da kalan iPhone’ların risk altında olup olmadığını açıkça söylesin, insanlar hangi notta hangi açığın geçtiğine bakarak tahmin yürütmek zorunda kalmasın.
