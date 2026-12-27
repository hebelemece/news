---
title: "ChatGPT ve Codex’e ses üretimi geldi: efekt, ortam sesi ve müzik"
description: "OpenAI, ChatGPT ve Codex’in tüm ücretli planlarına metinden stereo ses üreten yeni bir model ekledi. Şarkı, vokal ve ses klonlama yok; her klipte görünmez bir filigran var."
ref: openai-chatgpt-sound-generation
category: ai
date: 2026-12-27 07:00:00 +0300
image: /assets/og/openai-chatgpt-sound-generation-tr.png
tldr: "OpenAI’nin yeni ses modeli ChatGPT ve Codex’te metinden ses efekti, ortam sesi, enstrümantal müzik ve konuşma üretiyor; Go’dan itibaren tüm ücretli planlarda, webde ve masaüstünde."
points:
  - "Model, metin tarifinden stereo ses efekti, ortam sesi, enstrümantal müzik ve senaryolu konuşma üretiyor."
  - "Go, Plus, Pro, Business, Enterprise ve Edu planlarında web ve masaüstünde açık; ücretsiz kullanıcılar, mobil uygulamalar ve API şimdilik dışarıda."
  - "Şarkı, sözlü müzik, belirli bir sanatçı tarzı ve ses klonlama desteklenmiyor; var olan bir ses dosyası düzenlenemiyor."
  - "Her klipte Google DeepMind’ın SynthID filigranı var; OpenAI testlerinde kural dışı isteklerin yüzde 98,7’si engellendi."
sources:
  - name: Android Headlines
    title: "ChatGPT and Codex Get Sound Generation on All Paid Plans"
    url: https://www.androidheadlines.com/2026/12/chatgpt-codex-sound-generation-paid-plans.html
  - name: AlphaSignal
    title: "OpenAI Drops Audio Generation Into ChatGPT Turning Text Into Stereo Sound"
    url: https://alphasignal.ai/news/openai-drops-audio-generation-into-chatgpt-turning-text-into-stereo-sound
  - name: ai.info
    title: "OpenAI brings sound generation to paid ChatGPT and Codex plans"
    url: https://ai.info/news/openai-chatgpt-codex-sound-generation
---

OpenAI, ChatGPT ve kodlama aracı Codex’e metinden ses üreten yeni bir model ekledi. Kullanıcılar bir sesi tarif ediyor; model ses efekti, ortam sesi, enstrümantal müzik ya da konuşma olarak stereo bir klip üretiyor. Özellik ücretsiz planda yok, ama en ucuz ücretli plan olan Go’dan itibaren herkese açık.

## Ne oldu

OpenAI özelliği 24 Aralık’ta duyurdu. Android Headlines ve AlphaSignal’in aktardığına göre:

- Model, özellikle metinden sese eğitilmiş ayrı bir model. OpenAI bunu bir “Sound System Card” ile belgeledi.
- Kullanıcı hangi sesin, hangi karakterde ve ne zaman çalacağını tarif edebiliyor; takip mesajlarıyla sonucu düzeltebiliyor. Her düzeltme önceki sürümün yerini alıyor.
- GPT-6.3 Astra ile birlikte kullanıldığında sesler bir sahnedeki görsel ipuçlarına belirli zaman damgalarında eşlenebiliyor.
- Codex’te hedef yazılım projeleri: örneğin bir oyuna ses efekti eklemek.

Özellik Go, Plus, Pro, Business, Enterprise ve Edu planlarında web ve masaüstünde açık. Mobil uygulamalar listede yok, API da ilk aşamada sunulmuyor. Kullanım sınırları, en uzun klip süresi ve dışa aktarma biçimleri henüz açıklanmadı.

## Sınırlar ve güvenlik

Model şarkı, şarkı sözü ya da vokal üretmiyor; adı verilen bir sanatçının tarzını taklit etmiyor ve ses klonlamıyor. Ses girdisi almadığı için var olan bir kayıt düzenlenemiyor ya da referans olarak kullanılamıyor.

Her klipe Google DeepMind’ın geliştirdiği, duyulmayan SynthID filigranı ekleniyor ve OpenAI bunu kontrol etmek için herkese açık bir araç sunuyor. Filigran çok kısa kliplerde ya da başka seslerle karıştırıldığında zor tespit ediliyor. İstekler üretimden önce, sonuçlar da üretimden sonra taranıyor. OpenAI’nin testlerinde kural dışı isteklerin yüzde 98,7’si engellendi; en zayıf alanlar kendine zarar (yüzde 96,3) ve cinsel içerik (yüzde 96,6) oldu.

## Neden önemli

Ses, yapay zekâ üretiminde görsel ve videonun gerisinde kalmıştı. Ses efekti ve ortam sesi, video, oyun ve animasyon yapanların en çok zaman harcadığı işlerden. Bu aracın ChatGPT’ye ek ücret olmadan gelmesi, Google’ın Lyria müzik modeli gibi rakiplerle rekabeti doğrudan kullanıcı tarafına taşıyor. Filigranın varsayılan olarak gelmesi ise sahte ses kaygılarına karşı atılmış bir adım.

## Benim yorumum

Benim için en ilginç kısım Codex tarafı: bir kodlama ajanının, yazdığı oyun ya da uygulama için sesi de üretebilmesi, prototip ile bitmiş ürün arasındaki mesafeyi kısaltıyor. Ses klonlama ve şarkıyı dışarıda bırakmak doğru bir karar; en riskli alanlara baştan girmemişler. Ama kullanım sınırları ve API olmadan bunun bir iş akışına nasıl oturacağını söylemek zor. API geldiğinde, ajanların ses varlıklarını da kodla birlikte üretip test ettiği bir düzen kurmak mümkün olacak.
