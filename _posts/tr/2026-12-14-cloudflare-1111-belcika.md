---
title: "Cloudflare, korsan site engeli yerine 1.1.1.1’i Belçika’dan çekiyor"
description: "Brüksel’deki bir mahkeme Cloudflare, Google ve Cisco’dan DNS üzerinden korsan siteleri engellemesini istedi. Cloudflare engellemek yerine 1.1.1.1’i 2 Ocak’ta Belçika’da kapatacak."
ref: cloudflare-1111-belgium
category: tech
date: 2026-12-14 07:00:00 +0300
image: /assets/og/cloudflare-1111-belgium-tr.png
tldr: "Cloudflare, mahkemenin DNS engeli kararı yüzünden 1.1.1.1’i 2 Ocak’ta Belçika’da kapatıyor."
points:
  - "Brüksel Ticaret Mahkemesi, DAZN ve The 12th Player’ın talebiyle Cloudflare, Google ve Cisco’ya DNS üzerinden site engeli emri verdi."
  - "Uymamanın cezası günlük 100 bin euro; Cloudflare cezaların ocakta, itiraz görülmeden işlemeye başlayacağını söylüyor."
  - "2 Ocak 2027’den itibaren Belçika IP’lerinden gelen 1.1.1.1 sorguları cevapsız kalacak; WARP ve Zero Trust etkilenmiyor."
  - "Cisco’nun OpenDNS’i Belçika’dan zaten çekildi; Quad9 da kasımda Fransa’dan çıkmıştı."
sources:
  - name: Cloudflare
    title: "Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium"
    url: https://blog.cloudflare.com/1111-withdrawal-from-belgium/
  - name: Techzine
    title: "Cloudflare withdraws 1.1.1.1 from Belgium following DNS blocking order"
    url: https://www.techzine.eu/news/infrastructure/146494/cloudflare-withdraws-1-1-1-1-from-belgium-following-dns-blocking-order/
  - name: TorrentFreak
    title: "Cloudflare Will Pull 1.1.1.1 From Belgium Rather Than Block Pirate Sites (Update: OpenDNS Too)"
    url: https://torrentfreak.com/cloudflare-will-pull-1-1-1-1-from-belgium-rather-than-block-pirate-sites/
---

İnternetin en çok kullanılan ücretsiz DNS servislerinden biri, bir Avrupa ülkesinden çekiliyor. Sebep bir korsan yayın davası ve günlük 100 bin euroluk ceza.

## Ne oldu

Brüksel’deki Fransızca Ticaret Mahkemesi, spor yayın haklarına sahip DAZN ve The 12th Player’ın talebiyle Cloudflare, Google ve Cisco’ya, herkese açık DNS çözümleyicileri üzerinden bazı korsan siteleri engelleme emri verdi. Karar Mart 2025’te karşı taraf dinlenmeden alınmıştı. Şirketlerin itirazının özü ağustosta reddedildi.

Cloudflare 10 Aralık’ta yaptığı açıklamada, engelleme yapmak yerine 1.1.1.1’i Belçika’da tamamen kapatacağını duyurdu. 2 Ocak 2027’den itibaren Belçika’ya ait IP adreslerinden gelen sorgulara cevap verilmeyecek. Şirket, karara uymamanın günlük 100 bin euroluk cezasının ocakta, temyiz görülmeden işlemeye başlayacağını söylüyor.

Cloudflare’e göre bu durumda Belçika’daki kullanıcılar çoğu zaman bir açıklama görmeden “site açılmıyor” hatasıyla karşılaşacak. 1.1.1.1’i sabit olarak kullanan modem, sensör gibi cihazlar çalışmayabilir. IP konumlandırması kusursuz olmadığı için Fransa’nın kuzeyi ve Hollanda’nın güneyindeki bazı kullanıcılar da etkilenebilir. Cloudflare WARP ve Zero Trust bu karardan etkilenmiyor.

## Taraflar nerede duruyor

Cloudflare, engellemenin 1.1.1.1’de “hem uygulanamaz hem de derinden sorunlu” temel değişiklikler gerektireceğini söylüyor. Şirkete göre DNS engeli korsanlığa karşı etkisiz ve orantısız. DAZN ve The 12th Player ise kararı korsan spor yayınlarına erişimi kesmek için istedi; Belçika mahkemeleri şimdiye kadar onlardan yana karar verdi. Cisco, aynı tür bir karar sonrasında OpenDNS’i Belçika’dan geçici olarak çekmişti ve bu karara itiraz etti. Google’ın ne yapacağı açık değil.

## Neden önemli

Bu, “herkese açık DNS sağlayıcıları ulusal engel listelerine uymak zorunda mı” sorusunun Avrupa’daki en net sınavlarından biri. Quad9 geçen ay benzer bir nedenle Fransa’dan çıkmıştı. Bu örnekler çoğalırsa, ülkelere göre farklı cevap veren bir DNS altyapısı ortaya çıkabilir.

## Benim yorumum

Türkiye’de erişim engellerinin büyük kısmı DNS ve IP üzerinden uygulandığı için bu tartışma bize yabancı değil. Bir backend geliştirici olarak beni asıl düşündüren, 1.1.1.1 gibi adreslerin cihazlara ve yapılandırmalara sabit yazılması. Kendi sistemlerinizde tek bir DNS sağlayıcısına bağımlı kalmamak, böyle bir kararın sizi bir gecede etkilemesini önler.
