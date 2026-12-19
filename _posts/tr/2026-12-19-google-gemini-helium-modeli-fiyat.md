---
title: "Google Gemini Helium’u yayınladı: aynı fiyata daha hızlı orta sınıf model"
description: "Google 18 Aralık’ta Gemini Helium modelini tüm kullanıcılara açtı. Model, Gemini 4 Hydrogen’in yerini alıyor; milyon token başına 1,5 dolar girdi, 7,5 dolar çıktı fiyatıyla sunuluyor."
ref: gemini-helium
category: ai
date: 2026-12-19 07:00:00 +0300
image: /assets/og/gemini-helium-tr.png
tldr: "Google’ın yeni günlük iş modeli Gemini Helium, Hydrogen’le aynı fiyata daha hızlı ve daha az token harcayarak çalışıyor."
points:
  - "Fiyat milyon token başına 1,5 dolar girdi, 7,5 dolar çıktı; Flex ve Batch modunda yarı fiyat."
  - "Bağlam penceresi 1.048.576 token; API’deki model adı gemini-helium."
  - "Artificial Analysis Intelligence Index’te 55 puan aldı; Hydrogen 50’deydi."
  - "Aynı ölçümde halüsinasyon oranı yüzde 18; Hydrogen’de yüzde 8’di."
sources:
  - name: The Decoder
    title: "Google launches Gemini Helium, a fast new AI model for everyday work and AI agents"
    url: https://the-decoder.com/google-launches-gemini-helium-a-fast-new-ai-model-for-everyday-work-and-ai-agents/
  - name: VentureBeat
    title: "Google launches new, faster, more capable low-end AI model Gemini Helium at $1.50/$7.50 and 251 tokens per second"
    url: https://venturebeat.com/technology/google-launches-new-faster-more-capable-low-end-ai-model-gemini-helium-at-1-50-7-50-and-251-tokens-per-second
  - name: Android Authority
    title: "Google introduces Gemini Helium, the faster and more efficient model replacing Hydrogen"
    url: https://www.androidauthority.com/google-introduces-gemini-helium-3748410/
---

Google, 18 Aralık’ta Gemini Helium adlı yeni modelini yayınladı. Helium, şirketin günlük işler ve yapay zekâ ajanları için konumladığı orta sınıf model; Gemini 4 Hydrogen’in yerini alıyor. Fiyat değişmedi: milyon token başına 1,5 dolar girdi, 7,5 dolar çıktı.

## Ne oldu

Google, model adından “4” rakamını da çıkardı. Helium ilk günden itibaren tüm dünyada kullanılabiliyor:

- **Nerede:** Gemini API, AI Studio, Antigravity ve herkese açık Gemini uygulaması. AI Pro ve Ultra aboneleri modeli Arama’daki AI Mode’da da kullanabiliyor.
- **Ajan:** Yeni Gemini ajanının varsayılan modeli Helium.
- **Teknik:** API model adı `gemini-helium`; bağlam penceresi 1.048.576 token. “Minimal” düşünme seviyesi geri geldi.
- **Fiyat:** Standart 1,5 / 7,5 dolar; Flex ve Batch modunda 0,75 / 3,75 dolar.

Google, Helium’un Hydrogen’in en yüksek zekâ skoruna yüzde 40’tan fazla daha az çıktı tokeniyle ulaştığını, kodlama turlarında da iki kata kadar hızlı olduğunu söylüyor.

## Bağımsız ölçümler ne diyor

| Ölçüm | Helium | Hydrogen |
|---|---|---|
| Artificial Analysis Intelligence Index v5.1 | 55 | 50 |
| AA-Omniscience halüsinasyon oranı | %18 | %8 |

Hız için VentureBeat saniyede 251 token ölçüm aktarıyor (Hydrogen’de 188); bu rakam yalnızca bu kaynakta geçiyor. Terminal-Bench 4.1 sonucu için kaynaklar arasında küçük bir fark var: The Decoder metninde yüzde 62, tablosunda ve VentureBeat’te yüzde 60 yazıyor. Biz tablodaki rakamı esas alıyoruz.

VentureBeat ayrıca geliştiriciler için iki not düşüyor: modelde `temperature` ve `top_p` parametreleri dikkate alınmıyor, açık (explicit) önbellekleme de desteklenmiyor.

## Neden önemli

Bu sınıftaki modeller, ürünlerde en çok çağrılan modeller. Aynı fiyata daha az token harcamak, fatura üzerinde doğrudan etki yapar. Ancak halüsinasyon oranının iki katından fazla artması, bilgi doğruluğunun önemli olduğu işlerde dikkat gerektiriyor.

## Benim yorumum

İş yerinde ajan geliştiren biri olarak benim ilk bakacağım şey zekâ skoru değil, halüsinasyon oranındaki artış. Ajanlar araç çağrısı yaparken uydurduğu bir parametre, tüm akışı bozabiliyor. `temperature` parametresinin yok sayılması da mevcut entegrasyonlarda sessiz davranış değişikliklerine yol açabilir. Hydrogen’den geçmeden önce kendi değerlendirme setimizde iki modeli yan yana çalıştırmak bence şart.
