---
title: "Palo Alto Networks, yapay zekâ ajanı güvenliği girişimi Clutch Security’yi alıyor"
description: "Palo Alto Networks 17 Aralık’ta İsrailli girişim Clutch Security’yi satın alacağını açıkladı. Bedel açıklanmadı; kasımdaki haberlere göre yaklaşık 500 milyon dolar konuşuluyordu."
ref: palo-alto-clutch-security
category: startups
date: 2026-12-21 07:00:00 +0300
image: /assets/og/palo-alto-clutch-security-tr.png
tldr: "Palo Alto, yapay zekâ ajanlarının kimliklerini izleyen Clutch Security’yi alıyor; 2023’te kurulan şirket 28,5 milyon dolar toplamıştı."
points:
  - "Satın alma 17 Aralık’ta açıklandı; Calcalist kasımda yaklaşık 500 milyon dolarlık bir pazarlık olduğunu yazmıştı."
  - "Clutch 2023 sonunda kuruldu, 8,5 milyon dolar tohum ve 20 milyon dolar A serisi olmak üzere 28,5 milyon dolar topladı."
  - "Şirket, yapay zekâ ajanlarının kullandığı API anahtarı, servis hesabı ve token gibi insan dışı kimlikleri buluyor ve izliyor."
  - "İşlemin Palo Alto’nun 2027 mali yılının üçüncü çeyreğinde tamamlanması bekleniyor."
sources:
  - name: Palo Alto Networks (PR Newswire)
    title: "Palo Alto Networks to Acquire Clutch Security to Discover and Secure All AI Agent Identities Across the Enterprise"
    url: https://finviz.com/news/434764/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise
  - name: CTech (Calcalist)
    title: "Palo Alto Networks to acquire Israeli cyber startup Clutch Security in $500 million deal"
    url: https://www.calcalistech.com/ctechnews/article/46krmv61s
  - name: SecurityWeek
    title: "Palo Alto Networks Confirms Clutch Security Deal Following Reported $500M Talks"
    url: https://securityweek.com/palo-alto-networks-confirms-clutch-security-deal-following-reported-500m-talks
---

Siber güvenlik devi Palo Alto Networks, İsrailli girişim Clutch Security’yi satın alacağını 17 Aralık’ta açıkladı. Clutch, şirketlerdeki yapay zekâ ajanlarını ve bu ajanların kullandığı kimlik bilgilerini bulup koruyan bir platform geliştiriyor. Bedel açıklanmadı; Calcalist kasımda tarafların yaklaşık 500 milyon dolar üzerinden görüştüğünü yazmıştı.

## Ne oldu

Clutch 2023 sonunda Ofir Har-Chen (CEO), Sagi Haas (CTO) ve Tal Kimhi tarafından kuruldu. CTech’e göre şirket bugüne kadar 28,5 milyon dolar topladı:

| Tur | Tarih | Tutar | Lider yatırımcı |
|---|---|---|---|
| Tohum | Temmuz 2024 | 8,5 milyon dolar | Lightspeed, Merlin Ventures |
| A serisi | Ocak 2025 | 20 milyon dolar | SignalFire |

Eğer 500 milyon dolar rakamı doğruysa, 2023’te kurulmuş bir şirket için toplanan paranın yaklaşık 17 katı bir çıkış demek. Ancak iki şirket de rakamı doğrulamadı.

Clutch’ın ürünü, “insan dışı kimlikler” denen API anahtarlarını, servis hesaplarını, token’ları ve izinleri izliyor. Şirketin Identity Lineage Graph adlı aracı, her ajanı ya da kimliği nereden geldiğine, hangi kişiyle ilişkili olduğuna, kimlik bilgisinin nerede kullanıldığına ve neye erişebildiğine bağlıyor. Har-Chen basın bülteninde ajanların “erişim veren insan dışı kimlikler üzerinden” hareket ettiğini söyledi. Palo Alto’nun ürün ve teknoloji yöneticisi Lee Klarich ise çoğu şirketin ajanlarının nerede çalıştığını göremediğini belirtti.

Teknoloji, Palo Alto’nun Prisma AIRS ve Idira kimlik güvenliği platformlarına eklenecek. İşlemin, olağan koşullar sağlanırsa şirketin 2027 mali yılının üçüncü çeyreğinde kapanması bekleniyor.

## Neden önemli

Yapay zekâ ajanları şirket sistemlerinde giderek daha fazla iş yapıyor ve bunu insan kimlikleriyle değil, anahtar ve token’larla yapıyor. Palo Alto gibi büyük güvenlik şirketlerinin bu alana satın almayla girmesi, ajan güvenliğine odaklanan girişimler için bir çıkış yolu olduğunu gösteriyor.

## Benim yorumum

Bu satın almayı bugünkü sayıdaki [1Password ihlali haberiyle](/tr/2026/12/21/1password-ihlali-sahte-is-mulakati/) birlikte okuyorum: orada da her şey çalınan tek bir token’la başladı. Ajan geliştirirken en az düşünülen konu, ajanın hangi anahtarla neye erişebildiği. Bence önümüzdeki yıl bu alandaki araçlar, kod tarama araçları kadar standart hale gelecek.
