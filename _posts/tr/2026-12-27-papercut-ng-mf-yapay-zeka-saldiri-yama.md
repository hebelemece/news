---
title: "PaperCut NG/MF sunucularına yapay zekâ ile yazılmış saldırı: yama 29 Aralık’ta"
description: "PaperCut, internete açık NG ve MF baskı sunucularının yapay zekâ ile üretilmiş çok adımlı saldırılarla hedef alındığını açıkladı. 26.0.8 ve 25.0.15 sürümleri 29 Aralık gecesi geliyor; o zamana kadar sunucuyu internetten kesin."
ref: papercut-ng-mf-ai-attacks-patch
category: security
date: 2026-12-27 07:00:00 +0300
image: /assets/og/papercut-ng-mf-ai-attacks-patch-tr.png
tldr: "İnternete açık PaperCut NG/MF sunucuları yamasız açıklar zinciriyle saldırı altında; düzeltme 29 Aralık 02.00 TSİ’de geliyor, şirket sunucuya dışarıdan erişimi şimdiden kapatmayı öneriyor."
points:
  - "PaperCut’a göre “karmaşık, yapay zekâ ile üretilmiş çok adımlı saldırılar” internetten erişilebilen NG ve MF sunucularına karşı kullanılıyor."
  - "Düzeltilmiş 26.0.8 ve 25.0.15 sürümleri 28 Aralık 23.00 UTC’de (29 Aralık 02.00 TSİ) yayımlanacak; 24.x ve öncesine yama yok."
  - "Etkinliği Anthropic’in güvenlik araştırmacıları fark etti ve olası açıkları Claude yardımıyla laboratuvarda yeniden üretti."
  - "CVE numaraları ve kök neden henüz açıklanmadı; Hive, Pocket, Mobility Print ve Print Deploy etkilenmiyor."
sources:
  - name: PaperCut
    title: "Advance notice - PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
    url: https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/
  - name: SecurityOnline
    title: "PaperCut Security Update Due Dec 29 as Attacks Hit Servers"
    url: https://securityonline.info/papercut-security-update-december-29/
  - name: Rescana
    title: "PaperCut NG and MF AI-Assisted Zero-Day Exploit Chains Under Targeted Attack: Block Internet Access Now"
    url: https://www.rescana.com/post/papercut-ng-mf-ai-assisted-zero-day-exploit-chains-block-internet-access-now
  - name: CoinDesk
    title: "Coinbase exploited for more than $80 million through deposit-processing bug"
    url: https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million
---

Üniversitelerde, okullarda ve şirketlerde yaygın kullanılan baskı yönetim yazılımı PaperCut, NG ve MF sunucularının hedefli saldırı altında olduğunu açıkladı. Şirkete göre saldırganlar birden fazla açığı zincirleyen, yapay zekâ ile geliştirilmiş saldırılar kullanıyor. Düzeltme 29 Aralık gecesi gelecek; o zamana kadar tek etkili önlem sunucuyu internetten kesmek.

## Ne oldu

PaperCut 24 Aralık’ta tüm NG/MF müşterilerine acil bir uyarı yayımladı. SecurityOnline ve Rescana’nın aktardığına göre şirket, “karmaşık, yapay zekâ ile üretilmiş çok adımlı saldırıların” internetten erişilebilen sunuculara karşı geliştirilip kullanıldığını söylüyor. Şirket ayrıca saldırının personelin az olduğu yılbaşı dönemine bilerek denk getirilmiş olabileceğini belirtiyor.

Etkinliği Anthropic’in güvenlik araştırmacıları kendi tespit mekanizmalarıyla fark etti; olası açıkları Claude’un yardımıyla laboratuvarda yeniden üretip koordineli açıklama politikası çerçevesinde PaperCut’a bildirdi. Başka dış araştırmacılar da katkı verdi.

Kök neden, CVE numaraları, önem puanları ve saldırının hesap gerektirip gerektirmediği henüz açıklanmadı.

## Ne yapmalı

| Kullandığınız sürüm | Yapılacak |
|---|---|
| 26.x (26.0.7 dahil) | 26.0.8’e geçin |
| 25.x (25.0.14 dahil) | 25.0.15’e geçin |
| 24.x ve öncesi | Yama yok; önce 26’ya, sonra 26.0.8’e geçin |

Yeni sürümler 28 Aralık 23.00 UTC’de, yani 29 Aralık 02.00 TSİ’de tüm müşterilere aynı anda açılacak. O zamana kadar:

- Sunucuya internetten gelen tüm bağlantıları güvenlik duvarında kapatın, uzaktan erişim için VPN kullanın. Port değiştirmek işe yaramıyor.
- Port yönlendirme, proxy ve yük dengeleyici kurallarında yanlışlıkla açık kalmış bir yol olup olmadığını kontrol edin.
- Bilinmeyen ya da silinmiş hesaplar, tarama eylemlerinde ve ayarlarda beklenmedik değişiklik, `[kurulum dizini]/server/lib-ext/` altında tanımadığınız eklenti dosyaları, silinmiş ya da değiştirilmiş `server.log` ve garip dış bağlantılar arayın.
- İhlal şüphesi varsa önce yedekleri koruma altına alın, sonra uygulama sunucusunu silip yeniden kurun ve temiz bir yedekten dönün.

PaperCut Hive, Pocket, Mobility Print ve Print Deploy etkilenmiyor.

## Neden önemli

PaperCut 2023’te de aktif olarak istismar edilen bir açıkla gündeme gelmişti; baskı sunucuları ağın içinde, çoğu zaman yüksek yetkilerle çalışıyor. Şirket, yama yayımlandıktan sonra botların düzeltmeyi 24–48 saat içinde silaha çevirebileceği uyarısında bulunuyor. Yani yamayı ilk gün uygulamak kritik. Aynı günlerde Coinbase da bir para yatırma hatası üzerinden yaklaşık 80 milyon dolarlık şirket fonunun çalındığını doğruladı; şirkete göre müşteri fonları etkilenmedi.

## Benim yorumum

“Yapay zekâ ile üretilmiş saldırı” ifadesi artık bir pazarlama cümlesi değil, bir tedarikçinin resmî uyarısında geçiyor. Bu da yama ile istismar arasındaki sürenin kısalacağı anlamına geliyor. Tatil döneminde nöbet tutan ekipler için pratik öneri basit: PaperCut sunucunuz internete açıksa bugün kapatın, 29 Aralık sabahı ilk iş güncelleyin. Burada savunma tarafının da yapay zekâ kullanarak açığı bulmuş olması, bu yarışın iki yönlü olduğunu gösteriyor.
