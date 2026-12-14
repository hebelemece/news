---
title: "WhatsApp, Instagram ve Facebook saatlerce aksadı; Meta nedenini açıklamadı"
description: "Meta’nın uygulamaları 14 Aralık sabahı dünya genelinde saatlerce sorun yaşadı. Şirket sorunu doğruladı ve özür diledi, ama nedeni henüz açıklamadı."
ref: meta-outage-dec-14
category: tech
breaking: true
date: 2026-12-14 11:25:00 +0300
image: /assets/og/meta-outage-dec-14-tr.png
tldr: "WhatsApp, Instagram ve Facebook sabah saatlerinde dünya genelinde aksadı; Meta sorunu doğruladı, nedeni açıklamadı."
points:
  - "Sorunlar Türkiye saatiyle sabah 07.00 civarında yoğunlaştı; ABD, Hindistan, Fransa ve Türkiye dahil birçok ülkeden şikâyet geldi."
  - "Reuters’a göre Downdetector’da yalnızca ABD’de 32.900’den fazla Instagram şikâyeti kaydedildi."
  - "WhatsApp Business platformu ve reklam yönetim araçları da etkilendi; Meta’nın durum sayfası “yüksek kesinti” bildirdi."
  - "Meta, BBC’ye yaptığı açıklamada sorunu doğrulayıp özür diledi; nedeni ise henüz açıklanmadı."
sources:
  - name: Reuters
    title: "Instagram, Whatsapp, other Meta products down for thousands of US users, Downdetector shows"
    url: https://www.yahoo.com/news/us/articles/metas-instagram-facebook-whatsapp-down-045937046.html
  - name: BBC
    title: "Meta says some users ‘having trouble’ accessing platforms including Instagram, Facebook and WhatsApp"
    url: https://www.yahoo.com/news/world/articles/meta-says-users-having-trouble-061314969.html
  - name: Habertürk
    title: "Instagram, Facebook ve WhatsApp çöktü mü? Sosyal medya platformlarında küresel sorun"
    url: https://www.haberturk.com/ekonomi/son-dakika-instagram-facebook-ve-whatsapp-coktu-mu-sosyal-medya-platformlarinda-kuresel-sorun-3934734
  - name: CNBC-e
    title: "WhatsApp, Instagram ve Facebook çöktü mü? Meta’dan ilk açıklama geldi"
    url: https://www.cnbce.com/teknoloji/whatsapp-instagram-ve-facebook-coktu-mu-metadan-ilk-aciklama-geldi-h43944
---

Bu sabah mesajı gitmeyen, akışı yenilenmeyen tek kişi siz değildiniz. Meta’nın WhatsApp, Instagram ve Facebook başta olmak üzere bütün uygulamaları dünya genelinde saatlerce aksadı.

## Ne oldu

Sorunlar ABD’de pazar gecesi, Türkiye saatiyle 14 Aralık sabahı 07.00 civarında yoğunlaştı. Reuters, Downdetector verilerine dayanarak yalnızca ABD’de 32.900’den fazla kullanıcının Instagram’da sorun bildirdiğini yazdı. Şikâyetler Hindistan, Fransa, Brezilya ve Avustralya’dan da geldi. Türkiye’de de kullanıcılar sabah saatlerinden itibaren mesaj gönderemediklerini, paylaşım yapamadıklarını bildirdi.

Etkilenen servisler yalnızca tüketici uygulamalarıyla sınırlı kalmadı. Messenger ve Meta’nın yapay zekâ asistanı Muse da aksadı. Meta’nın işletmelere yönelik durum sayfası, WhatsApp Business platformunda “yüksek kesinti”, reklam yönetim aracı Ads Manager’da da sorun olduğunu gösterdi.

Meta, BBC’ye yaptığı açıklamada bazı kullanıcıların “Meta platformlarına erişmekte sorun yaşadığının” farkında olduğunu söyledi. Şirket, hizmetleri olabildiğince hızlı normale döndürmek için çalıştığını belirtip özür diledi.

## Şu an durum ne

Türkiye saatiyle öğleye doğru birçok yayın organı servislerin büyük ölçüde toparlandığını bildirdi. Ancak Meta, bu haber yazılırken sorunun tamamen çözüldüğünü resmi olarak duyurmamıştı. Kesintinin nedeni de açıklanmadı. Bazı teknik siteler planlı bir bakım çalışmasının ters gittiğini öne sürüyor, ama bu iddia doğrulanmış değil. Bir siber saldırıya işaret eden bir bilgi de yok.

## Neden önemli

Türkiye’de WhatsApp pek çok kişi için hem aile grubu hem iş telefonu hem de müşteri hizmetleri kanalı. Randevularını, siparişlerini ve destek taleplerini WhatsApp Business üzerinden yürüten işletmeler, sabah saatlerinde müşterilerine ulaşamadı. Reklamlarını Meta üzerinden yöneten şirketler de kampanyalarına müdahale edemedi. Tek bir şirketin altyapısındaki sorun, birkaç milyar kişinin iletişimini aynı anda durdurabiliyor.

## Benim yorumum

Backend tarafında bu tür kesintiler bana hep aynı şeyi hatırlatıyor: dışarıdaki bir servise bağlı her entegrasyonun, o servis yokken ne yapacağı baştan düşünülmeli. WhatsApp Business API’ye bildirim gönderen bir sistemde yeniden deneme kuyruğu, makul zaman aşımları ve gerekirse SMS ya da e-posta gibi ikinci bir kanal lüks değil. Meta’nın ileride bir olay raporu yayımlamasını umuyorum; nedenini bilmek, bir sonrakine hazırlanmanın en iyi yolu.
