---
title: "EVE Online’da veri ihlali: karakterler gerçek kimliklerle eşleşebilir"
description: "EVE Online’ın geliştiricisi, çoğu hesabın e-posta, kullanıcı adı ve karakter adlarının çalındığını açıkladı. Bazı eski hesaplarda gerçek ad ve doğum tarihi de var. Parolalar etkilenmedi."
ref: eve-online-breach
category: games
date: 2026-12-15 07:00:00 +0300
image: /assets/og/eve-online-breach-tr.png
tldr: "EVE Online ihlalinde çoğu hesabın e-posta ve karakter adları sızdı; parolalar etkilenmedi."
points:
  - "Saldırgan 5 Aralık’ta, giriş hizmetine ait iç kullanım amaçlı bir kimlik bilgisiyle toplu veri çekti."
  - "Çoğu hesapta e-posta, kullanıcı adı ve karakter adları; bazılarında gerçek ad ve doğum tarihi de alındı."
  - "Parola, ödeme bilgisi, karakterler ve oyun içi varlıklar etkilenmedi."
  - "EVE Vanguard oyuncuları da aynı hesap sistemini kullandığı için etkilenmiş olabilir."
sources:
  - name: EVE Online
    title: "Important EVE Online Security Update – 11 December 2026"
    url: https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026
  - name: BleepingComputer
    title: "EVE Online data breach exposes players' real-world identities"
    url: https://bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities
  - name: This Week in Videogames
    title: "EVE Online Player Identities Compromised in Data Breach"
    url: https://thisweekinvideogames.com/news/eve-online-player-identities-compromised-in-data-breach/
---

EVE Online casusluk, ihanet ve uzun süren sahte kimliklerle ünlü bir oyun. Bu yüzden bir karakterin arkasında kimin olduğunun açığa çıkması, başka bir oyundakinden daha ciddi bir sorun. Şimdi olan da tam bu.

## Ne oldu

Oyunun geliştiricisi Fenris Creations (eski adıyla CCP Games) 11 Aralık’ta bir veri ihlali duyurdu. Açıklamaya göre bir saldırgan, 5 Aralık’ta şirketin web sitelerinden birinde yanlışlıkla açıkta kalan, giriş hizmetine ait iç kullanım amaçlı bir kimlik bilgisini ele geçirdi. Bununla toplu halde hesap bilgisi çekti. Şirket durumu 9 Aralık’ta fark etti ve aynı gün açığı kapatıp kimlik bilgisini değiştirdi.

| Alınan veri | Alınmayan veri |
|---|---|
| E-posta, kullanıcı adı, karakter adları (çoğu hesap) | Parolalar |
| Ad soyad ve doğum tarihi (bazı hesaplar, çoğu Haziran 2019 öncesi) | Ödeme bilgileri |

Karakterlere, oyun içi varlıklara veya oyun parası ISK’ye erişim olmadı. Şirket ele geçirilmiş bir hesap ya da yayımlanmış veri görmediğini söylüyor. Kaç oyuncunun etkilendiğini ise açıklamadı.

## Oynuyorsanız

- Hem EVE hesabınızda hem de e-postanızda iki adımlı doğrulamayı açın.
- EVE parolanızı başka yerde de kullanıyorsanız oralarda değiştirin.
- Karakter adınızla ya da gerçek adınızla gelen mesajlara şüpheyle yaklaşın. Şirketin etkilenenlere gönderdiği e-postalarda giriş bağlantısı yok.
- Karakterlerinizi birbirinden veya gerçek kimliğinizden ayrı tutuyorsanız, bu bağlantıların artık bilindiğini varsayın. Uyarı şirketin kendisinden.

EVE Vanguard oyuncuları da aynı hesapları kullandığı için etkilenmiş olabilir.

## Neden önemli

Parola değiştirilir, ama “bu karakter şu kişi” bilgisi geri alınamaz. EVE’de yıllarca gizli tutulan ikinci karakterler ve rakip ittifaklara sızan oyuncular için bu, oyunun kendisini etkileyebilir. Oyun şirketleri de son aylarda sık hedef oluyor: ekimde Capcom’da 11 milyondan fazla hesabın bilgileri açığa çıkmış, kasımda RuneScape’in yapımcısı Jagex saldırıya uğramıştı.

## Benim yorumum

Burada karmaşık bir saldırı değil, web sitesinde unutulmuş bir anahtar var. Backend yazan herkesin kâbusu budur: servisler arası kimlik bilgisi bir yerden sızar ve kapılar içeriden açılır. Böyle anahtarların kısa ömürlü ve dar yetkili olması gerekir; tek bir anahtar bütün hesapları okuyabilmemeli. Şirketin iki günde ayrıntılı ve açık bir duyuru yapmasını ise olumlu buluyorum.
