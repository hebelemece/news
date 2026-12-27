---
title: "StarCraft II’de harita yayını kapatıldı: oyuncu önbelleğinde şüpheli dosyalar"
description: "Blizzard, StarCraft II Arcade’de harita yayınlamayı geçici olarak durdurdu ve ilgili hesapları kapattı. Bazı oyuncuların önbelleğinde şüpheli dosyalar bulundu; şirket bunların çalıştırıldığına dair kanıt olmadığını söylüyor."
ref: starcraft-2-map-publishing-malware
category: games
date: 2026-12-27 07:00:00 +0300
image: /assets/og/starcraft-2-map-publishing-malware-tr.png
tldr: "Blizzard, StarCraft II Arcade’de harita yayınını şüpheli dosyalar nedeniyle durdurdu; oyuncuların Battle.net önbelleğini taramaları ve Arcade’den bir süre uzak durmaları öneriliyor."
points:
  - "Blizzard 23 Aralık akşamı Arcade’de harita yayınını geçici olarak kapattığını, sorumlu hesapları yasaklayıp haritalarını sildiğini duyurdu."
  - "Şirkete göre sorun, bazı oyuncuların bilgisayarındaki önbellekte bulunan şüpheli dosyalarla sınırlı; dosyaların çalıştırıldığına dair kanıt yok."
  - "Bir oyuncu, Windows Defender’ın Bladabindi arka kapısı ve WannaCrypt fidye yazılımı uyarısı verdiğini bildirdi; bu doğrulanmadı."
  - "Blizzard yayının ne zaman açılacağını ve kaç oyuncunun etkilendiğini açıklamadı."
sources:
  - name: Blizzard Forumları
    title: "Map publishing has been disabled"
    url: https://us.forums.blizzard.com/en/sc2/t/map-publishing-has-been-disabled/33298/29
  - name: GamerFuzion
    title: "StarCraft 2 Arcade Malware Scare: Blizzard Disables Map Publishing, What to Check"
    url: https://www.gamerfuzion.com/starcraft-2-arcade-malware-map-publishing-disabled-blizzard-statement-what-to-check/
  - name: LAVX News
    title: "Blizzard disables StarCraft II Arcade map publishing over suspicious cached files"
    url: https://news.lavx.hu/article/blizzard-disables-starcraft-ii-arcade-map-publishing-over-suspicious-cached-files
---

Blizzard, StarCraft II’nin oyuncu yapımı haritalarının paylaşıldığı Arcade bölümünde yeni harita yayınlamayı geçici olarak durdurdu. Bazı oyuncuların bilgisayarında, Arcade’e girdikten sonra önbelleğe inen şüpheli dosyalar bulundu. 16 yaşındaki oyunun tatil döneminde en çok konuşulan konusu, Hacker News’in ön sayfasına kadar taşındı.

## Ne oldu

Oyuncular 22 Aralık’ta resmî forumda şüpheli dosyalarla ilgili başlıklar açtı. Blizzard topluluk yöneticisi 23 Aralık akşamı (ABD Orta saatiyle 19.40) “Map Publishing Disabled” başlıklı bir duyuru yayımladı. Duyuruya göre şirket:

- ekip olası sorunları incelerken Arcade’de harita yayınını geçici olarak kapattı,
- sorumlu hesapları yasakladı ve haritalarını sildi,
- sorunun bazı oyuncuların bilgisayarındaki önbellekte bulunan şüpheli dosyalarla sınırlı göründüğünü söyledi,
- bu dosyaların çalıştırıldığına dair kanıt bulmadığını, ancak incelemenin sürdüğünü belirtti.

Blizzard zararlı yazılımın adını vermedi. GamerFuzion’ın aktardığına göre bir oyuncu, yalnızca Arcade sekmesini açmanın `C:\ProgramData\Blizzard Entertainment\Battle.net\Cache` klasörüne dosya indirdiğini ve Windows Defender’ın “Backdoor:MSIL/Bladabindi” ile “Ransom:Win32/WannaCrypt” uyarısı verdiğini yazdı. Bu bilgi tek bir oyuncu raporuna dayanıyor ve Blizzard tarafından doğrulanmadı.

## Oyuncular ne yapmalı

Blizzard bir temizlik adımı açıklamadı. Güvenlik açısından makul öneriler şunlar:

- Antivirüs tanımlarını güncelleyin, önce Battle.net önbellek klasörünü, sonra tüm sistemi tarayın.
- İşaretlenen dosyaları karantinaya alın, elle açmayın.
- Blizzard açıklama yapana kadar Arcade ve Custom Games sekmelerinden uzak durun.
- Forumlarda paylaşılan “temizleme araçlarını” kullanmayın.
- Önbellek dışında bir şey bulunursa internetten çıkın, çevrim dışı tarama yapın ve şifrelerinizi başka bir cihazdan değiştirin.

Duyuruda yalnızca yayının kapatıldığı söyleniyor; dereceli maçlar ve co-op modunun etkilendiğine dair bir bilgi yok.

## Neden önemli

Oyuncu yapımı içerik, eski oyunları yıllarca yaşatan şey. Ama bir platformun içerik yükleme kanalı, kötü niyetli dosyaların oyunculara ulaşması için de bir yol olabiliyor. Blizzard yayını Nisan 2025’te de, haritalarda rahatsız edici videolar gösterilmesi üzerine kapatmıştı; bu kez konu doğrudan oyuncu bilgisayarlarının güvenliği.

## Benim yorumum

Bir oyun istemcisinin, kullanıcı yalnızca bir sekmeyi açtı diye başka kullanıcıların yüklediği dosyaları diske indirmesi, güvenlik açısından her zaman riskli bir tasarım. Dosyanın çalıştırılmamış olması iyi haber, ama dosyanın orada olması bile kötü. Blizzard’ın hızlı davranıp yayını kapatması doğru; şimdi oyuncuların beklediği şey, neyin indiğini ve nasıl temizleneceğini anlatan net bir açıklama.
