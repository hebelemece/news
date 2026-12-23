---
title: "Google Mesajlar’da RCS ile sıfır tıklamalı uzaktan kod çalıştırma zinciri"
description: "Bir araştırmacı, tek bir RCS mesajıyla Google Mesajlar’da kullanıcı etkileşimi olmadan kod çalıştırılabildiğini gösterdi. Google zinciri kırdı; uygulamayı güncellemek gerekiyor."
ref: google-messages-rcs-zero-click
category: mobile
date: 2026-12-23 07:00:00 +0300
image: /assets/og/google-messages-rcs-zero-click-tr.png
tldr: "Gabriele Digregorio, Google Mesajlar’da RCS ekleriyle tetiklenen sıfır tıklamalı bir kod çalıştırma zinciri yayımladı; Play Store’dan uygulamayı güncellemek gerekiyor."
points:
  - "Teknik yazı 21 Aralık’ta yayımlandı; zincir Pixel 9 Pro XL ve Android 17 üzerinde gösterildi."
  - "Hazırlanmış bir RCS mesajı, dosyaları ek klasörünün dışına yazdırıp uygulamanın gömülü TinyScheme yorumlayıcısında kod çalıştırıyor."
  - "Açık 2 Eylül’de Google’a bildirildi; Google TinyScheme’i 329290063 sürüm kodunda kaldırdı."
  - "Henüz CVE numarası yok, aktif istismar bildirilmedi; araştırmacı önümüzdeki haftalarda kavram kanıtı yayımlayacak."
sources:
  - name: Tower of Hanoi
    title: "From RCS Path Traversal to Zero-Click RCE in Google Messages"
    url: https://towerofhanoi.it/writeups/google-messages-rcs-rce/
  - name: Dark Reading
    title: "Zero-Click RCE Chain Opens Devices to Takeover via Google Messages"
    url: https://www.darkreading.com/mobile-security/zero-click-rce-chain-devices-takeover-google-messages
---

Birçok Android telefonda varsayılan mesajlaşma uygulaması olan Google Mesajlar’da, tek bir RCS mesajıyla kullanıcı hiçbir şeye dokunmadan kod çalıştırılabilen bir açık zinciri ortaya çıktı. Güvenlik araştırmacısı Gabriele Digregorio ayrıntıları 21 Aralık’ta yayımladı. Google zinciri kıran güncellemeleri yayımladı; kullanıcıların uygulamayı Play Store’dan güncellemesi gerekiyor.

## Ne oldu

Tower of Hanoi ekibinden Digregorio’nun yazısına göre saldırı, hazırlanmış bir RCS ekiyle başlıyor. Bir dizin geçişi (path traversal) hatası, saldırganın dosyalarını ek klasörünün dışına yazdırıyor ve Google Mesajlar bu dosyalara güveniyor. Bu da uygulamanın içine gömülü TinyScheme yorumlayıcısında kod çalıştırmaya imkân veriyor. Ardından bir bellek taşması hatasıyla Mesajlar sürecinde yerel kod çalıştırılıyor. Kullanıcının mesajı açması bile gerekmiyor.

Zincir Pixel 9 Pro XL, Android 17, 5 Ağustos 2026 güvenlik yaması ve Mesajlar’ın 322065063 sürüm koduyla gösterildi; dizin geçişi bir Wear OS sürümünde de doğrulandı. Açık 2 Eylül’de Google’ın mobil ödül programına bildirildi, 23 Eylül’de kabul edildi ve 19 Kasım’da 5.000 dolarlık bir ödül verildi.

## Ne durumda

Google TinyScheme’i 329290063 sürüm kodunda tamamen kaldırdı; dizin geçişi hatası da daha önceki sürümlerde değiştirildi. Dark Reading kullanıcıların yalnızca güncelleme yapmasının yeterli olduğunu yazıyor. Araştırmacının kendi yazısına göre ise zincirin bazı parçaları en son sürümde hâlâ değişmemiş durumda. Bizim okumamız: zincir kırıldı, ama alttaki hataların hepsi kapanmış değil. Henüz CVE numarası atanmadı ve sahada istismar edildiğine dair bir bilgi yok. Digregorio kavram kanıtı kodunu önümüzdeki haftalarda yayımlamayı planlıyor.

## Ne yapmalı

- Play Store’da Google Mesajlar’ı açıp güncelleyin; Ayarlar’daki uygulama bilgisinden sürümün 329290063 ya da sonrası olduğunu kontrol edebilirsiniz.
- Kurumsal cihaz yöneticileri, kavram kanıtı yayımlanmadan önce filodaki Mesajlar sürümlerini kontrol etmeli.

## Neden önemli

Sıfır tıklamalı açıklar mobil güvenlikteki en tehlikeli sınıf: kullanıcının dikkatli olması hiçbir şeyi değiştirmiyor. Zimperium’dan Krishna Vishnubhotla, Dark Reading’e kurumların telefonlara “diğer uç noktalar gibi” davranması gerektiğini söyledi.

## Benim yorumum

Bir mesajlaşma uygulamasının içinde betik yorumlayıcısı bulunması bence bu hikâyenin en şaşırtıcı kısmı; saldırı yüzeyi tam da böyle beklenmedik bileşenlerden büyüyor. Google’ın yorumlayıcıyı tamamen kaldırması doğru bir karar. Uygulama güncellemeleri Play Store üzerinden sessizce geldiği için birçok kişi sürümüne hiç bakmıyor; bu sefer bakmaya değer. Kavram kanıtı çıktıktan sonra güncellenmemiş cihazlar için risk açıkça artacak.
