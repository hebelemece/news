---
title: "Grok 5 beta çıktı: SpaceXSI ucuz fiyat ve mühendislik testleriyle iddialı"
description: "Musk’ın yapay zekâ şirketi SpaceXSI, 31 Aralık’ta Grok 5’i beta olarak açtı. Model milyon girdi tokenı için 2 dolar istiyor; bağımsız Artificial Analysis endeksinde ise Claude Opus 5.6’nın gerisinde."
ref: grok-5-beta-spacexsi
category: ai
date: 2027-01-01 07:00:00 +0300
image: /assets/og/grok-5-beta-spacexsi-tr.png
tldr: "Grok 5 beta olarak açıldı: rakiplerinden çok daha ucuz, şirketin kendi testlerinde önde, bağımsız endekste ise dördüncü sıralarda."
points:
  - "SpaceXSI, 1,8 trilyon parametreli Grok 5’i 31 Aralık’ta beta olarak açtı; model 100 trilyon token ile 220 bin Nvidia GPU’da 11 günde eğitildi."
  - "API fiyatı milyon girdi tokenı için 2 dolar, çıktı için 6 dolar; beta süresince yüzde 50 indirimli."
  - "Artificial Analysis endeksinde Grok 5 60 puan alırken Claude Opus 5.6 65, GPT-6.3 Astra 61 puanda."
  - "Tam model kartı henüz yayımlanmadı; şirket yalnızca özet güvenlik sonuçları paylaştı."
sources:
  - name: SpaceX Super Intelligence
    title: "Introducing Grok 5"
    url: https://spacexsi.com/news/grok-5
  - name: SiliconANGLE
    title: "SpaceXSI opens Grok 5 beta, claiming top results on SpaceX and Tesla engineering tests"
    url: https://siliconangle.com/2026/12/31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests/
  - name: TestingCatalog
    title: "SpaceXSI launches Grok 5 in beta for coding and engineering"
    url: https://www.testingcatalog.com/spacexsi-launches-grok-5-in-closed-beta-and-ultra-users/
---

Elon Musk’ın eski adıyla xAI olan yapay zekâ şirketi SpaceX Super Intelligence (SpaceXSI), yeni öncü modeli Grok 5’i 31 Aralık’ta beta olarak kullanıma açtı. Şirket modeli kodlama, mühendislik ve bilgi işleri için konumluyor ve milyon girdi tokenı için 2 dolarlık fiyatla rakiplerinin çok altına iniyor. Ama en iddialı sonuçlar şirketin kendi hazırladığı, kamuya açık olmayan testlerden geliyor.

## Ne oldu

SpaceXSI’nin duyurusuna göre Grok 5, 1,8 trilyon parametreli “döngülü transformer” mimarisine sahip. Model 100 trilyon token üzerinde, 220 bin Nvidia GPU’da 11 günde ve şirketin yeni C++ eğitim altyapısıyla eğitildi. Erişim için grok.com üzerinden başvuru gerekiyor; model ayrıca şirketin kodlama aracı Grok Build’in masaüstü uygulamasında ve komut satırı sürümünde var. SiliconANGLE’a göre aylık 200 dolarlık Ultra aboneleri modeli şimdiden kullanabiliyor.

API fiyatı milyon girdi tokenı için 2 dolar, çıktı için 6 dolar, önbellekli girdi için 0,20 dolar. Beta boyunca yüzde 50 indirim uygulanacak; 1 milyon tokenlık uzun bağlam ise betadan sonra standart fiyatın üç katına satılacak.

## Rakamlar ne diyor

| Test | Grok 5 | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---|---|---|
| Artificial Analysis endeksi | 60 | 65 | 61 |
| Terminal-Bench 4.1 | %67,7 | %73,7 | – |
| CodeBench 4.1 | %67,5 | %63,9 | %67,7 |
| APEX-Agents | %84,0 | %70,0 | – |

Şirket, CodeBench’te görev başına maliyetin Grok 5 için 4,27 dolar, Opus 5.6 için 15,62 dolar olduğunu söylüyor. Tesla ve SpaceX mühendislik görevlerinden oluşan kendi testlerinde ise Grok 5’i ilk sıraya koyuyor. SiliconANGLE, şirketin kendi tablosunun bile “daha karışık” bir tablo çizdiğini yazıyor. Sıralama kaynağa göre değişiyor: Latent Space modeli genel sıralamada üçüncü gösterirken Artificial Analysis’in listesinde Claude Fable 5.2 ve GPT-6.3 Astra’nın ardından dördüncü.

Güvenlik tarafında tam model kartı “söz verildi ama henüz yayımlanmadı”; şirket şimdilik yalnızca seçili kategorilerde özet sonuçlar paylaştı.

## Neden önemli

Grok 5, öncü modeller arasında fiyatı en agresif olanlardan biri. Kodlama ajanı çalıştıran ekipler için token maliyeti gerçek bir kalem; aynı işi üçte bir fiyata yapan bir model, kalite farkı küçükse tercihleri değiştirebilir.

## Benim yorumum

Ajan geliştiren biri olarak bence önemli olan tablodaki puan değil, kendi görevlerinizdeki başarı oranı. Grok 5’in fiyatı dikkat çekici, ama başlık iddiaları kamuya açık olmayan testlere dayanıyor ve model kartı yok. Ben bunu bir deneme bütçesiyle kendi test setimde çalıştırmaya değer buluyorum; üretime almak için bağımsız sonuçları ve tam güvenlik raporunu beklerim.
