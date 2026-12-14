---
title: "Azure’da 11 saatlik depolama kesintisi: IndiGo yüzlerce uçuşu iptal etti"
description: "Microsoft Azure’un depolama altyapısı 13 Aralık akşamından 14 Aralık sabahına kadar birçok bölgede aksadı. Bulut üzerinde çalışan şirketler etkilendi, Hindistan’da yüzlerce uçuş iptal edildi."
ref: azure-storage-outage-dec-14
category: tech
breaking: true
date: 2026-12-14 13:25:00 +0300
image: /assets/og/azure-storage-outage-dec-14-tr.png
tldr: "Azure Storage’daki arıza bir düzine Azure servisini yaklaşık 11 saat aksattı; IndiGo 260’tan fazla uçuşu iptal etti."
points:
  - "Kesinti Türkiye saatiyle 13 Aralık 20.30 civarında başladı; Microsoft sorunu 14 Aralık 07.30 civarında büyük ölçüde giderdi."
  - "The Register’a göre Çin dışındaki bütün Azure bölgeleri etkilendi; sanal makineler, SQL Database, Cosmos DB ve Key Vault dahil en az 12 servis aksadı."
  - "Microsoft, sunucuları yöneten Host Agent yazılımında bellek bozulması tespit etti; siber saldırı bulgusu olmadığını söyledi."
  - "Hindistan’ın en büyük havayolu IndiGo 260’tan fazla uçuşu iptal etti; Hindistan Sivil Havacılık Bakanlığı bunun günlük seferlerin yaklaşık yüzde 12’si olduğunu açıkladı."
sources:
  - name: GeekWire
    title: "Microsoft restores Azure storage after outage disrupts flights, school software and business apps"
    url: https://www.geekwire.com/2026/microsoft-restores-azure-storage-after-outage-disrupts-flights-school-software-and-business-apps/
  - name: The Register
    title: "Microsoft has broken its own cloud again"
    url: https://tollbit.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267
  - name: MediaNama
    title: "Microsoft Azure outage forces IndiGo to cancel 12% of flights"
    url: https://www.medianama.com/2026/12/223-azure-outage-indigo-meta-kotak-hdfc-disruptions/
  - name: Business Today
    title: "IndiGo cancels flights, tweaks schedules as Microsoft Azure outage hits ops; offers full refunds"
    url: https://www.businesstoday.in/india/story/indigo-cancels-flights-tweaks-schedules-as-microsoft-azure-outage-hits-ops-offers-full-refunds-572982-2026-12-14
---

Microsoft’un bulut platformu Azure, dün akşamdan bu sabaha kadar yaklaşık 11 saat boyunca dünyanın büyük bölümünde aksadı. Arıza, pek çok Azure servisinin üzerinde durduğu depolama katmanında başladı ve oradan veritabanlarına, sanal makinelere, hatta Hindistan’daki havalimanlarına kadar yayıldı.

## Ne oldu

Sorun Türkiye saatiyle 13 Aralık akşamı 20.30 civarında başladı. Azure Storage’ın bir kısmına hizmet veren sunucular depolama isteklerine yanıt veremez hale geldi. The Register’ın aktardığına göre gece saatlerinde Çin dışındaki bütün Azure bölgelerinde sorun görülüyordu. Etkilenen servisler arasında Virtual Machines, Azure SQL Database, Cosmos DB, Key Vault, Service Bus, Event Hubs, Logic Apps ve Web Apps vardı.

Microsoft’un durum güncellemelerine göre arızanın kaynağı, depolama sunucularını yöneten ve RDAgent olarak da bilinen Host Agent yazılımıydı. Bu yazılım beklenmedik şekilde kapanıyor ya da hiç açılmıyordu. Şirket bellek bozulmasına dair izler bulduğunu, yakın zamandaki bir yazılım ya da yapılandırma değişikliğinden şüphelendiğini açıkladı. Yeni dağıtımları durdurdu, sunucuları yeniden başlatmadan onaran bir yöntem geliştirip bunu otomatik olarak uyguladı. Microsoft’a göre kesinti Türkiye saatiyle 14 Aralık sabahı 07.30 civarında büyük ölçüde giderildi; az sayıda kaynakta etkilerin sürebileceğini belirtti. Siber saldırı bulgusu olmadığını ve müşteri verilerinin risk altında olmadığını da söyledi. Hangi değişikliğin sorunu tetiklediğini ise henüz açıklamadı.

## Kimler etkilendi

En görünür etki Hindistan’da yaşandı. IndiGo, “küresel bir Microsoft hizmet kesintisi” nedeniyle teknik sorun yaşadığını duyurdu ve GeekWire’a göre 260’tan fazla uçuşu iptal etti. Hindistan Sivil Havacılık Bakanlığı, iptallerin IndiGo’nun 14 Aralık’taki seferlerinin yaklaşık yüzde 12’sine denk geldiğini açıkladı. Havayolu, yolculara tam iade ya da aynı hatta ücretsiz tarih değişikliği sunuyor. Snowflake, MongoDB ve Elastic de Azure üzerindeki hizmetlerinde yavaşlama ve hata olabileceği uyarısı yaptı. Microsoft etkilenen müşteri sayısını paylaşmadı.

## Neden önemli

Bu, Microsoft’un bu sonbahardaki ilk büyük kesintisi değil; The Register, eylül, ekim ve kasım aylarında da sorunlar yaşandığını hatırlatıyor. Depolama, bulutta neredeyse her şeyin altında duran katman. O katman çöktüğünde, başka bölgeye geçiş gibi klasik çözümler de işe yaramayabiliyor: Microsoft, bazı yedek bölgelerin de etkilendiği uyarısını yaptı. Azure üzerinde iş yükü çalıştıran Türk şirketleri için de soru aynı: tek bir sağlayıcının tek bir hatası, sizin servisinizi ne kadar süre durdurur?

## Benim yorumum

Bu olay bana bir şeyi yeniden hatırlattı: bölge yedekliliği, sağlayıcının kendi kontrol yazılımı her yerde aynı anda bozulduğunda pek bir şey ifade etmiyor. Kritik sistemlerde depolamaya erişilemediğinde uygulamanın ne yapacağı, hangi işlemlerin kuyruğa alınacağı ve kullanıcıya ne gösterileceği önceden kararlaştırılmalı. Microsoft’un kök neden raporunu yayımlamasını bekliyorum; hangi değişikliğin, nasıl bu kadar geniş bir alana aynı anda yayıldığı asıl öğretici kısım olacak.
