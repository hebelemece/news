---
title: "1Password ihlali sahte iş mülakatıyla başlamış: çalınan GitHub token’ı üretime kod soktu"
description: "1Password, kasımdaki güvenlik ihlalinin LinkedIn’deki sahte bir işe alım görüşmesi ve kötü amaçlı bir kodlama testiyle başladığını açıkladı. Saldırgan çalınan GitHub CLI token’ıyla üretime 24 dakikalığına kod soktu."
ref: 1password-breach-fake-interview
category: security
date: 2026-12-21 07:00:00 +0300
image: /assets/og/1password-breach-fake-interview-tr.png
tldr: "1Password ihlali, bir geliştiricinin sahte mülakatta çalıştırdığı kodlama testiyle başladı; kasa verileri alınmadı."
points:
  - "Bir geliştirici 14 Kasım’da sahte “işe alımcı”nın verdiği canlı kodlama testini kişisel bilgisayarında çalıştırdı."
  - "Saldırgan geliştiricinin şirket Linux cihazına ulaştı ve her ağdan kullanılabilen bir GitHub CLI token’ı çaldı."
  - "19 Kasım’da yanlış ayarlanmış etiket koruması yüzünden kötü amaçlı kod 24 dakika üretimde kaldı."
  - "Sadece ABD ortamındaki bazı kullanıcıların ad, e-posta ve SRP doğrulayıcıları alındı; kasa verileri alınmadı."
sources:
  - name: BleepingComputer
    title: "1Password links November security breach to fake job interview"
    url: https://bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview
  - name: SecurityWeek
    title: "Fake Job Interview Led to 1Password Data Breach"
    url: https://www.securityweek.com/fake-job-interview-led-to-1password-data-breach/
  - name: Crypto Briefing
    title: "1Password retires corporate Linux devices after fake recruiter breach"
    url: https://cryptobriefing.com/1password-retires-linux-devices-after-breach/
---

Parola yöneticisi 1Password, kasımda yaşadığı güvenlik ihlalinin kök neden raporunu yayımladı. Saldırı, bir geliştiriciye LinkedIn’de yaklaşan sahte bir “işe alımcı” ve kötü amaçlı kod içeren bir kodlama testiyle başlamış. Saldırgan çalınan bir GitHub token’ıyla şirketin özel kod depolarına girdi ve üretime 24 dakikalığına kötü amaçlı kod soktu.

## Ne oldu

BleepingComputer ve SecurityWeek’in aktardığı rapora göre olaylar şöyle gelişti:

| Tarih (UTC) | Olay |
|---|---|
| Kasım başı | Sahte işe alımcı, “büyük bir Avrupa fintech şirketi” adına arka uç pozisyonu için geliştiriciye LinkedIn’den yazdı. |
| 14 Kasım | Geliştirici “canlı kodlama testi” deposunu kişisel bilgisayarında çalıştırdı. |
| 17 Kasım | Çalınan GitHub CLI OAuth token’ı ilk kez kullanıldı; özel depolar ve CI/CD sırları kopyalandı. |
| 19 Kasım | Yanlış ayarlanmış etiket koruması yüzünden bir sürüm etiketi incelemeden geçti; kötü amaçlı kod 13.46–14.11 arasında üretimdeydi. |
| 26 Kasım | Saldırganın erişimine dair son iz. |

Saldırgan, kişisel bilgisayardan geliştiricinin yalnızca kısmi güvenlik araçları olan şirket Linux cihazına SSH ile geçti ve oradan her ağdan kullanılabilen token’ı aldı. Üretimdeki kod bir veritabanı dışa aktardı ve bir API yolunu değiştirdi.

Alınan veriler sadece ABD ortamındaki (1Password.com) “bir kısım” kullanıcıya ait: ad, e-posta, hesap ve kullanıcı kimlikleri, SRP doğrulayıcıları, bazı davet ve kurtarma token’ları ve özel kaynak kodu. Etkilenen kişi sayısı açıklanmadı. 1Password’e göre kasa verileri alınmadı, uygulamalar değiştirilmedi ve alınan bilgilerle hesaplara girilemiyor. Kanada ve AB bölgeleri etkilenmedi.

Şirket saldırıyı “yapay zekâ destekli” olarak tanımlıyor; kanıt olarak OpenCode kullanıcı ajanlarını, saldırının hızını ve commit mesajlarını gösteriyor. Saldırıyı kimseye atfetmedi; CrowdStrike soruşturmayı doğruluyor. Önlem olarak token’ları iptal etti, iç kimlik bilgilerini yeniledi ve kurumsal Linux cihazlarını filodan çıkarıyor.

## Ne yapmalı

- 1Password kullanıcıları, çalınan ad ve e-postalarla gelecek oltalama mesajlarına karşı dikkatli olmalı; “hesabını koru” bağlantılarına tıklamak yerine uygulamayı ya da siteyi doğrudan açmalı.
- Şirketler, mülakat için gönderilen kodlama testlerini sadece geçici sanal makinelerde çalıştırmalı.
- İş token’ları kişisel cihazlarda tutulmamalı; kısa ömürlü token’lar ve sürüm etiketlerini incelemesiz geçirmeyen kurallar kullanılmalı.

## Neden önemli

Geliştiricileri sahte iş teklifleriyle hedef almak yeni değil; benzer kampanyalar daha önce Kuzey Kore bağlantılı gruplarla ilişkilendirildi. Bu kez hedef, çok sayıda kişi ve şirketin parolalarını saklayan bir şirketti. Zincirin her halkası küçük bir açıktı: kişisel bilgisayar, eksik korumalı bir cihaz, her yerden kullanılabilen bir token ve yanlış ayarlanmış bir kural.

## Benim yorumum

Bu saldırının Türk geliştiricilere de doğrudan dersi var: LinkedIn’den gelen “hızlı bir kodlama testi” mesajı, artık ciddi bir saldırı yöntemi. Bence en önemli ders, kişisel ve iş ortamlarını karıştırmamak. Bir de 1Password’ün zaman çizelgesini açıkça yayımlamasını takdir ediyorum; böyle raporlar hepimizin kendi sürecini gözden geçirmesine yardım ediyor.
