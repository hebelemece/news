---
title: "HaloPSA’daki “Halo2Shell” açığı saldırılarda kullanılıyor: 2.250.115’e güncelleyin"
description: "HaloPSA sunucularını giriş yapmadan ele geçirmeye yarayan açık bir saldırı zinciri, güncellenmemiş kendi barındırılan sunuculara karşı kullanılıyor. Düzeltilmiş sürümler 2.250.115 ve 2.264.9."
ref: halopsa-halo2shell-exploited
category: security
date: 2026-12-29 07:00:00 +0300
image: /assets/og/halopsa-halo2shell-exploited-tr.png
tldr: "Saldırganlar, HaloPSA servis masası platformunda kimlik doğrulama gerektirmeyen Halo2Shell zincirini kullanıyor; kendi sunucusunda çalıştıranların 2.250.115 ya da 2.264.9’a geçmesi gerekiyor."
points:
  - "Bir araştırmacı zinciri ve kavram kanıtını 27 Aralık’ta yayımladı; zincir anonim bir istekten tam SYSTEM yetkisine uzanıyor."
  - "Halo tüm bulut örneklerini yaklaşık 8 saat kapattı ve 28 Aralık’ta 06.25’te (UTC) yamalı olarak geri açtı."
  - "CVE-2026-160777 (kimlik doğrulama atlatma, CVSS 9,8) ve CVE-2026-160778 (eksik yetkilendirme) 28 Aralık’ta yayımlandı."
  - "Huntress 28 Aralık 08.47’den (UTC) itibaren istismar gördü; Halo da güncellenmemiş kendi barındırılan sunucuların hedef alındığını doğruladı."
sources:
  - name: ForeThreat
    title: "Public “Halo2Shell” exploit chain gives unauthenticated attackers SYSTEM access on HaloPSA servers"
    url: https://forethreat.com/news/halopsa-halo2shell-unauthenticated-rce-dec-2026/
  - name: BreachNews
    title: "Halo Takes Hosted HaloPSA Platform Offline After Public Halo2Shell Exploit"
    url: https://breachnews.com/cyber-attacks/halopsa-hosted-platform-offline-halo2shell-public-exploit/
  - name: SC Media
    title: "Critical vulnerability discovered in HaloPSA platform"
    url: https://www.scworld.com/brief/critical-vulnerability-discovered-in-halopsa-platform
---

Yönetilen hizmet sağlayıcıların (MSP) yaygın kullandığı biletleme ve servis masası platformu HaloPSA için yayımlanan bir saldırı kodu artık gerçek saldırılarda kullanılıyor. Halo2Shell adı verilen zincir, hesabı olmayan bir saldırganın sunucunun tam kontrolünü ele geçirmesine izin veriyor. Halo bulut platformunu 28 Aralık’ta yamaladı; sunucuyu kendisi barındıranların 2.250.115 ya da beta 2.264.9 sürümüne geçmesi gerekiyor.

## Ne oldu

Araştırmacı Sean Bales, zinciri ve kavram kanıtını 27 Aralık akşamı GitHub’da yayımladı. Saldırı anonim bir web isteğiyle başlıyor, bilet oluşturma API’sini ve güvensiz bir veritabanı sorgusunu kullanarak yönetici yetkili bir API uygulaması yaratıyor, ardından pakette gelen wkhtmltoimage aracıyla kod çalıştırıyor. Sonuç, bir Windows sunucudaki en yüksek yetki olan NT AUTHORITY\SYSTEM.

Halo gece boyunca harekete geçti. Güvenlik duvarı kuralları ekledi, aynı açığı taşıyan ikinci bir uç nokta buldu ve 22.37’de (UTC) tüm bölgelerdeki bulut örneklerini kapattı. Bütün bulut örnekleri yaklaşık sekiz saat sonra, 28 Aralık 06.25’te yamalı olarak yeniden açıldı. BreachNews’e göre Halo, bulut platformundaki incelemede “ihlal kanıtı bulunmadığını” açıkladı ve yedi gün içinde kök neden analizi yayımlayacağını söyledi.

28 Aralık’ta iki CVE yayımlandı:

| CVE | Sorun | CVSS 3.1 |
|---|---|---|
| CVE-2026-160777 | Kimlik doğrulama atlatma | 9,8 |
| CVE-2026-160778 | Anonim makale oylama uç noktasında eksik yetkilendirme | 8,1 |

Etkilenen sürümler 2.250.115 öncesi HaloPSA ve 2.251.0–2.263.x beta sürümleri. ForeThreat’e göre güvenlik şirketi Huntress, 28 Aralık 08.47’den (UTC) itibaren henüz güncelleme yapmamış bir kuruma yönelik istismar gördü. Halo da aynı gün güncellenmemiş kendi barındırılan örneklerin hedef alındığını açıkladı ve müşterilerden bu sunucuları kapatmalarını istedi. SC Media’nın ilk özeti dahil erken haberler istismarın doğrulanmadığını söylüyordu; sonraki güncellemeler bunun yerini aldı.

## Ne yapmalı

- Kendi barındırdığınız HaloPSA’yı 2.250.115 (kararlı) ya da 2.264.9 (beta) sürümüne yükseltin.
- O zamana kadar web güvenlik duvarında `/api/tickets` ve `/api/kbarticle/vote` adreslerine gelen POST isteklerini engelleyin ya da sunucuyu kapatın.
- 28 Aralık 08.00’den (UTC) sonra yamasız hâlde internete açık kalan her sunucuyu ele geçirilmiş olabilir kabul edin: güncellemeden önce anlık görüntüsünü alın, IIS kayıtlarını saklayın.
- `Halo2Shell/1.0` kullanıcı ajanını, `HALOPSA-OP-*` adlı tanımadığınız API uygulamalarını ve cmd.exe ya da PowerShell başlatan `wkhtmltoimage.exe`’yi arayın.
- Ele geçirilmişse HaloPSA’da saklanan tüm kimlik bilgilerini ve API anahtarlarını temiz bir makineden yenileyin.

## Neden önemli

Bir MSP’nin biletleme sistemi müşterilerinin iletişim bilgilerini, cihaz listelerini ve çoğu zaman Microsoft 365 kiracıları ile uzaktan yönetim araçlarına ait kimlik bilgilerini tutuyor. Tek bir ele geçirilmiş sunucu onlarca müşteri ağının kapısını açabilir. Aynı araştırmacının daha önceki “Able2Shell” açıklaması, kasımda N-able’ı bulut tabanlı N-central hizmetini kapatmak zorunda bırakmıştı.

## Benim yorumum

Halo’nun bulut tarafındaki gece müdahalesi hızlıydı ve her şeyi kapatmak doğru karardı. Risk şimdi, yamanın tatil döneminde onu kim yönetiyorsa ona bağlı olduğu kendi barındırılan sunucularda. Şirketiniz bir MSP ile çalışıyorsa, bu hafta HaloPSA kullanıp kullanmadıklarını ve yamalı olup olmadığını doğrudan sormak için iyi bir zaman.
