---
title: "Çin’de 50’den fazla ödeme kuruluşuna yapay zekâ destekli ERP saldırısı"
description: "Caixin’e göre Çin’de 50’den fazla ödeme kuruluşunun takas hesapları yapay zekâ araçları kullanan saldırganların hedefi oldu; son dalga 24 Aralık gecesi geldi. Saldırganlar ERP sistemlerinden bankalara sahte ödeme talimatı gönderdi."
ref: china-payment-firms-ai-attack
category: security
date: 2026-12-28 07:00:00 +0300
image: /assets/og/china-payment-firms-ai-attack-tr.png
tldr: "Çin’de yapay zekâ araçları kullanan saldırganlar şirketlerin ERP sistemlerine sızıp bankalara sahte ödeme talimatı gönderdi; 50’den fazla ödeme kuruluşu hedef alındı, bir şirket milyonlarca yuan kaybetti."
points:
  - "Saldırılar Kingdee ve Yonyou ERP sistemlerini bankaya doğrudan bağlayan şirketleri hedef aldı; son dalga 24 Aralık gecesi yaşandı."
  - "Saldırganlar şirket tarafındaki açıklardan ERP ve ofis otomasyon sistemlerine girip kodu değiştirdi ve bankaya yetkisiz transfer talimatı gönderdi."
  - "Kingdee ve Yonyou 25 Aralık’ta müşterilerini acil uyardı; Kingdee ek onay, alıcı beyaz listesi, işlem limiti ve gerekirse doğrudan ödemenin durdurulmasını önerdi."
  - "Bloomberg’e göre bu, eylülden beri Avrupa, ABD, Japonya ve Güney Kore’yi de vuran yapay zekâ destekli saldırı dalgasının ana karadaki ilk vakası."
sources:
  - name: Business Standard (Bloomberg)
    title: "AI-driven cyberattacks hit China’s payment firms on Christmas Eve"
    url: https://www.business-standard.com/world-news/ai-driven-cyberattacks-hit-china-s-payment-firms-on-christmas-eve-126122700172_1.html
  - name: SiliconANGLE
    title: "More than 50 Chinese payment firms targeted by hackers using AI tools"
    url: https://siliconangle.com/2026/12/27/more-than-50-chinese-payment-firms-targeted-by-hackers-using-ai-tools/
  - name: BleepingComputer
    title: "Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals"
    url: https://www.bleepingcomputer.com/news/security/coinbase-confirms-christmas-day-exploit-after-80-million-in-crypto-withdrawals/
---

Çin’de 50’den fazla üçüncü taraf ödeme kuruluşunun takas hesapları, yapay zekâ araçları kullanan saldırganların hedefi oldu. Çin’in ekonomi yayını Caixin’in haberine göre son saldırı dalgası 24 Aralık gecesi geldi ve en az bir şirket birkaç milyon yuan kaybetti. Saldırganlar bankalara doğrudan bağlı kurumsal kaynak planlama (ERP) sistemlerini ele geçirip sahte ödeme talimatı gönderdi.

## Ne oldu

Hedef alınan şirketlerin çoğu, Çin’in iki büyük kurumsal yazılım üreticisi Kingdee ve Yonyou’nun ERP sistemlerini kullanıyordu. Bu sistemler “banka-şirket doğrudan bağlantısı” ile çalışıyor: ERP, ödeme talimatını insan araya girmeden doğrudan bankaya iletebiliyor.

SiliconANGLE’ın aktardığına göre saldırganlar şirket tarafındaki açıklardan ERP ve ofis otomasyon sistemlerine girdi, sistem kodunu değiştirdi ve bankalara yetkisiz transfer talimatları gönderdi. Bir vakada zayıf halka, Şanghay merkezli bir ödeme şirketinin aracısı olarak çalışan bir “dördüncü taraf” sağlayıcıydı; China UnionPay’den bir kaynak bu sağlayıcının arayüzünün ele geçirildiğini doğruladı. Hangi yapay zekâ araçlarının kullanıldığı ve saldırının arkasında kimin olduğu açıklanmadı.

Kingdee ve Yonyou 25 Aralık’ta müşterilerine acil uyarı gönderdi. Bloomberg’e göre Çin Halk Bankası’na atfedilen bir siber güvenlik uyarısının ardından bankalar kurumsal müşterilerinden çevrim içi transferlere ek onay adımı eklemelerini istedi.

## Savunma tarafı ne yapmalı

Kingdee’nin önerileri, ERP’den bankaya doğrudan ödeme yapan her şirket için geçerli:

- Çevrim içi bankacılık ödemelerinde ikinci bir onay adımı açın.
- Alıcı hesaplar için beyaz liste ve işlem başına limit tanımlayın.
- Ek doğrulama kurulana kadar gerekirse doğrudan bağlantılı ödemeleri durdurun.
- Ödeme talimatı üretebilen arayüzleri ve aracı sağlayıcıların erişimini yeniden gözden geçirin.

## Neden önemli

Bloomberg’e göre bu, eylül sonundan beri Avrupa, ABD, Japonya, Güney Kore, Avustralya, Latin Amerika ve Hong Kong’daki finans sistemlerini vuran yapay zekâ destekli saldırı dalgasının Çin anakarasındaki ilk bilinen vakası. SiliconANGLE’ın aktardığı CrowdStrike verilerine göre yapay zekâ destekli sızma sayısı eylülde 42 iken kasımda 457’ye çıktı. Saldırının hedefi verinin kendisi değil, ödeme akışı: kod değişikliğiyle meşru görünen talimatlar doğrudan paraya dönüşüyor. Aynı hafta Coinbase de bir para yatırma işleme hatasının istismar edilerek şirket fonlarının çalındığını doğruladı; zincir üstü analistler kaybı 80 milyon doların üzerinde tahmin ediyor, Coinbase tutarı açıklamadı.

## Benim yorumum

14 yılı aşkın süredir backend geliştiren biri olarak bu saldırıda en çok dikkatimi çeken şey, zayıf noktanın yeni bir açık değil, otomasyonun kendisi olması. ERP’nin bankaya insan onayı olmadan talimat gönderebilmesi verimli bir tasarım, ama kodu değiştirebilen biri için de aynı derecede verimli. Yapay zekâ araçları saldırganın bu tür zincirleri bulma hızını artırıyor; savunmanın cevabı ise eski usul kontroller: ikinci onay, limit ve beyaz liste. Türkiye’de de ERP’yi bankaya doğrudan bağlayan şirketlerin bu hafta bu ayarları kontrol etmesi gerekiyor.
