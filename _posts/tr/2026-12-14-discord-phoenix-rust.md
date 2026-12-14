---
title: "Discord, Electron’u bıraktı: Rust ile yazılan Phoenix testte"
description: "Discord’un sıfırdan Rust ile yazılan yeni uygulaması Phoenix, Nitro aboneleriyle erken erişime açıldı. Şirket çok daha az bellek kullandığını söylüyor; herkes için ücretsiz olacak."
ref: discord-phoenix
category: games
date: 2026-12-14 07:00:00 +0300
image: /assets/og/discord-phoenix-tr.png
tldr: "Discord’un Rust ile yeniden yazılan Phoenix uygulaması Nitro erken erişiminde; oyun oynarken daha az kaynak yiyor."
points:
  - "Discord 10 Aralık’ta Phoenix’i Nitro Erken Erişim kullanıcılarına açtı; ayarlardan “Phoenix” seçeneğiyle etkinleşiyor."
  - "Masaüstü uygulaması Electron yerine Rust ve Zed’in arayüz kütüphanesi GPUI ile yazıldı; mobilde React Native bırakılıyor."
  - "Discord yaklaşık 200 MB bellek diyor; erken bir test sürümünde 290 MB ölçüldü, Electron sürümü boştayken 1–2 GB kullanabiliyor."
  - "CTO Stanislav Vishnevskiy, yeni uygulamanın hazır olduğunda herkes için ücretsiz olacağını söyledi."
sources:
  - name: Tom’s Hardware
    title: "Discord rebuilt using Rust to reduce impact on PC resources and gaming performance"
    url: https://tomshardware.com/software/applications/discord-rebuilt-using-rust-to-reduce-impact-on-pc-resources-and-gaming-performance-early-access-program-up-to-10x-less-resource-intensive-using-less-ram-and-cpu
  - name: Dexerto
    title: "How to switch to Discord Phoenix and what the new app changes"
    url: https://www.dexerto.com/gaming/how-to-switch-to-discord-phoenix-and-what-the-new-app-changes-3435803/
  - name: Hardware Busters
    title: "Discord is dropping Electron for a Rust client and an early build idles at 290MB of RAM"
    url: https://hwbusters.com/news/discord-is-dropping-electron-for-a-rust-client-and-an-early-build-idles-at-290mb-of-ram/
---

Oyun oynarken arka planda açık duran Discord, uzun süredir bilgisayarın belleğini en çok yiyen uygulamalardan biri olarak biliniyordu. Şirket bu sorunu yamayla değil, uygulamayı baştan yazarak çözmeye çalışıyor.

## Ne oldu

Discord 10 Aralık’ta, kod adı Phoenix olan yeni uygulamasını Nitro Erken Erişim kullanıcılarına açtı. Ayarlarda “Phoenix” seçeneği açılınca uygulama yeniden başlıyor ve yeni sürüme geçiyor; ayar cihaz bazında çalışıyor ve geri alınabiliyor. Discord dağıtımın birkaç gün içinde genişleyeceğini söyledi. Mobilde ilk test kullanıcıların yaklaşık yüzde 1’ine ulaştı.

Masaüstü uygulaması, web teknolojileriyle çalışan Electron yerine Rust ile sıfırdan yazıldı. Arayüz, Zed editörünü geliştiren şirketin GPU hızlandırmalı kütüphanesi GPUI ile çiziliyor. Kurucu ortak ve CTO Stanislav Vishnevskiy bunu kasımda X’te “Tauri değil, GPUI” diye doğrulamıştı. Mobilde ise React Native bırakılıyor; arayüz yerel kalıyor ama kodun büyük kısmı masaüstüyle paylaşılıyor.

## Rakamlar ne diyor

Discord yeni uygulamanın yaklaşık 200 MB bellekle çalıştığını söylüyor. Kasımda paylaşılan erken bir Windows test sürümünde bu rakam 290 MB görünüyordu. Mevcut Electron uygulaması ise boştayken bile 1–2 GB kullanabiliyor. Bir kullanıcının aynı bilgisayardaki ölçümü 607 MB’a karşı 58 MB ve işlemci kullanımında yüzde 1,1’e karşı yüzde 0,1 gösteriyor; bu tek bir ölçüm ve bağımsız testler henüz yok. Discord’un videolarında açılış süresi bir ThinkPad’de 5,55 saniyeden 33 milisaniyeye iniyor.

## Neden önemli

Discord, oyuncuların oyun sırasında açık tuttuğu neredeyse tek uygulama. Bellek fiyatlarının yükseldiği ve 16 GB’lık bilgisayarların hâlâ yaygın olduğu bir dönemde, arka planda 1–2 GB yerine birkaç yüz MB kullanan bir sohbet uygulaması oyunun kendisine daha fazla yer bırakıyor. Ayrıca büyük bir şirketin Electron’dan yerel koda dönmesi, masaüstü uygulama geliştirmede rüzgârın yönünü de gösteriyor.

## Benim yorumum

Electron, bir uygulamayı hızlıca her platforma çıkarmanın kolay yoluydu; bedelini kullanıcının belleği ödüyordu. Discord bu hesabı tersine çeviriyor ve geliştirici maliyetini üstleniyor. Eksik özellikler ve hatalar olacaktır, Discord da geri bildirim istiyor. Ama rakamlar bağımsız testlerde de tutarsa, bu yeniden yazımın diğer Electron uygulamaları için de bir ölçüt olacağını düşünüyorum.
