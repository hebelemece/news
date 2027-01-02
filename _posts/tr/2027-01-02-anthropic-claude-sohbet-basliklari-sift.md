---
title: "Anthropic, Claude sohbet başlıklarını 2,5 yıl Sift’e göndermiş"
description: "Anthropic, Claude’daki sohbet, proje ve artifact başlıklarının Haziran 2024-Aralık 2026 arasında dolandırıcılık önleme firması Sift’e gittiğini açıkladı. Bazı mobil konum verileri de paylaşıldı."
ref: anthropic-claude-chat-titles-sift
category: ai
date: 2027-01-02 07:00:00 +0300
image: /assets/og/anthropic-claude-chat-titles-sift-tr.png
tldr: "Anthropic, Claude’un web ve masaüstü uygulamalarının sohbet başlıklarını iki buçuk yıl boyunca dışarıdaki bir dolandırıcılık tespit şirketine gönderdiğini kabul edip özür diledi."
points:
  - "Web’deki Claude ve Claude Desktop’taki sohbet, proje ve artifact başlıkları Haziran 2024-Aralık 2026 arasında Sift’e gitti."
  - "Eylül 2025-Temmuz 2026 arasındaki mobil uygulama sürümleri, konum izni veren kullanıcıların konum verisini de gönderdi."
  - "API, terminaldeki Claude Code, Amazon Bedrock, Google Vertex AI ve Microsoft Foundry etkilenmedi."
  - "Anthropic etkilenen kullanıcı sayısını açıklamadı; Sift başlıklarla model eğitmediğini ve verileri sildiğini söylüyor."
sources:
  - name: Anthropic
    title: "Chat titles and location data erroneously shared with our fraud prevention provider"
    url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  - name: Quartz
    title: "Anthropic apologizes for sharing Claude chat titles and location data"
    url: https://qz.com/anthropic-apologizes-claude-chat-titles-location-data-sift-010127
  - name: Cyber Security News
    title: "Anthropic Admits Claude Shared Private Chat Titles With Outside Company for Over Two Years"
    url: https://cybersecuritynews.com/claude-shared-private-chat-titles/
---

Anthropic, Claude sohbetlerinin başlıklarını Haziran 2024’ten Aralık 2026’ya kadar yanlışlıkla Sift’e gönderdiğini açıkladı. Sift, şirketin sahte hesapları yakalamak için kullandığı dış bir hizmet sağlayıcı. Bazı durumlarda mobil uygulamalardan konum verisi de gitti. Şirket sohbetlerin tamamının paylaşılmadığını söylüyor; ancak başlıklar çoğu zaman kullanıcının ilk isteminden üretildiği için bir sohbetin neyle ilgili olduğunu yine de ele verebiliyor.

## Ne oldu

Anthropic’in destek sayfasındaki duyuruya göre Sift’e sohbet, proje ve artifact başlıklarıyla bazı sayfa adresleri gitti. Süreler ürüne göre değişiyor:

| Ürün | Dönem |
|---|---|
| Web’de Claude ve Claude Desktop (tüm planlar) | Haziran 2024 – Aralık 2026 |
| Web’de Claude Code | Ocak – Mayıs 2026 |
| Claude Desktop içindeki Claude Code | Ocak – Aralık 2026 |
| Claude Duet (web ve masaüstü) | Eylül – Aralık 2026 |
| Mobil uygulamada konum (yalnızca konum izni verildiyse) | Eylül 2025 – Temmuz 2026 sürümleri |

API, terminaldeki Claude Code, Claude for Government, Amazon Bedrock, Google Vertex AI ve Microsoft Foundry etkilenmedi. Anthropic kaç kişinin etkilendiğini açıklamadı. Sift, Anthropic’e başlıkları model eğitiminde kullanmadığını ve verileri sildiğini bildirdi; silme işleminin tamamlandığı henüz doğrulanmadı.

Sızıntı, araştırmacı David Bellamy’nin Claude Desktop’ın Sift’in izleme kodunu yüklediğini ve ona sohbetle ilgili veri gönderdiğini göstermesiyle ortaya çıktı. Anthropic’in mühendislik yöneticisi Rahul Patil “iki gizlilik olayı” için özür diledi. Diğeri, [29 Aralık’ta yazdığımız](/tr/2026/12/29/claude-desktop-umber-finch-gizli-modul/) gizli cihaz kontrolüydü. Patil gizlilik ilkelerini yayımlayacaklarını ve gereksiz veri toplamayı kaldıracaklarını söyledi.

## Kullanıcılar ne yapmalı

- iOS ve Android’deki Claude uygulamasını 1.260709 ya da daha yeni bir sürüme güncelleyin.
- Tarayıcıda açık Claude sekmelerini yenileyin, Claude Desktop’ı yeniden başlatın.
- Şirketler, sohbet başlıklarında ya da sayfa adreslerinde müşteri, çalışan veya proje adı geçip geçmediğini kontrol etmeli.

## Neden önemli

Bu açıklama, OpenAI’ın Codex uygulamasının yerel kod değişikliklerini sunucularına gönderdiğini kabul ettiği günlerde geldi. İki olay da yapay zekâ uygulamalarındaki “eğitimi kapat” ve “analitiği kapat” ayarlarının her veri akışını kapsamadığını gösteriyor. Müşteri işlerini sohbet araçlarına taşıyan şirketler için tek bir başlık bile gizli bir bilgi olabilir.

## Benim yorumum

Bu araçlarla çalışan herkes için sohbet başlıkları, neredeyse üzerinde çalışılan işlerin kaydı gibi. Buradaki asıl sorun Sift’ten çok, şirket içinde kimsenin bunu iki buçuk yıl boyunca fark etmemesi. İş yerinde yapay zekâ ajanları geliştirirken dışarı giden her çağrının haritasını çıkarmayı öğreniyorsunuz; sağlayıcılar da kendilerini aynı ölçüte tabi tutmalı. Hassas işlerle uğraşan ekipler için şimdilik etkilenmeyen API ve terminal araçları daha güvenli yol.
