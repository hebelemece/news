---
title: "River AI, 7,5 milyon dolara eğitilen dev açık modeli yayımladı"
description: "xAI kurucu ortağı Igor Babuschkin’in yönettiği River AI, 31 Aralık’ta River-1-Base’i yayımladı. Şirkete göre açık ağırlıklı model dört kişilik ekiple yaklaşık 60 günde, 7,5 milyon dolara eğitildi."
ref: river-ai-river-1-base
category: startups
date: 2027-01-02 07:00:00 +0300
image: /assets/og/river-ai-river-1-base-tr.png
tldr: "River AI’daki dört kişilik bir ekip, şirketin açıklamasına göre yaklaşık 7,5 milyon dolarlık tek bir eğitim turuyla çok büyük bir açık ağırlıklı temel model eğitti."
points:
  - "River-1-Base’in 2,66 trilyon parametresi var; her token için 52,8 milyarı kullanılıyor, bağlam penceresi yaklaşık 1 milyon token."
  - "River’a göre eğitimde 2.304 Nvidia GB300 GPU ile yaklaşık 1,38 milyon GPU-saat kullanıldı; saati 5,45 dolardan bu yaklaşık 7,5 milyon dolar ediyor."
  - "River’ın kendi testlerinde SWE-bench Verified görevlerinin yüzde 59,91’ini çözdü, DeepSeek-V4-Pro-Base yüzde 44,40’ta kaldı; bilgi soruları ve İngilizce dışı metinlerde geride."
  - "River ağustosta 1,1 milyar dolar yatırım aldı; Perplexity modeli Perplexity Computer ürününde kullanacak."
sources:
  - name: The Next Web
    title: "Four people trained a giant open AI model for $7.5M, River AI says"
    url: https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million
  - name: Startup Fortune
    title: "River AI says four people built a 2.66 trillion parameter model for $7.5M"
    url: https://startupfortune.com/river-ai-says-four-people-built-a-266-trillion-parameter-model-for-75m/
  - name: Hugging Face
    title: "riverai-org/River-1-Base"
    url: https://huggingface.co/riverai-org/River-1-Base
---

xAI’ın kurucu ortaklarından Igor Babuschkin’in yönettiği girişim River AI, 31 Aralık’ta 2,66 trilyon parametreli açık ağırlıklı modeli River-1-Base’i yayımladı. Şirket modeli dört kişilik bir ekibin yaklaşık 60 günde eğittiğini ve ana eğitim turunun yaklaşık 7,5 milyon dolara mal olduğunu söylüyor. Model, yılbaşı günü Hacker News’te en çok konuşulan haberlerden biri oldu.

## Ne oldu

River-1-Base seyrek bir uzmanlar karışımı (mixture-of-experts) modeli: 2,66 trilyon parametresinin her token için yaklaşık 52,8 milyarı devreye giriyor. Bağlam penceresi yaklaşık 1 milyon token. Bu bir temel model; metin tahmin ediyor ama talimat izlemiyor ya da sohbet etmiyor. River, kendi ince ayarlı sürümünü tamamlamak üzere olduğunu söylüyor.

River’a göre eğitimde 2.304 Nvidia GB300 GPU ile yaklaşık 1,38 milyon GPU-saat kullanıldı. GPU-saat başına 5,45 dolarlık varsayılan kiralama fiyatıyla bu yaklaşık 7,5 milyon dolar ediyor. Rakam yalnızca tek bir eğitim turunu kapsıyor; maaşlar ve önceki deneyler dahil değil. Babuschkin The Next Web’e toplamın “biraz daha yüksek” olduğunu söyledi ama rakam vermedi.

River’ın bağımsız olarak doğrulanmamış kendi test sonuçları:

| Test | River-1-Base | DeepSeek-V4-Pro-Base |
|---|---|---|
| SWE-bench Verified (temel model sürümü) | yüzde 59,91 | yüzde 44,40 |
| MATH | yüzde 82,18 | yüzde 71,24 |

River, modelin SimpleQA ve TriviaQA bilgi testlerinde DeepSeek’in gerisinde kaldığını ve İngilizce dışındaki metinlerde daha zayıf olduğunu kabul ediyor.

## Şirket

River ağustosta General Catalyst ve AMP PBC liderliğinde, Nvidia ve AMD Ventures’ın da katıldığı bir turda 1,1 milyar dolar topladı. Şimdiye kadar gelirini şirketlerin başka laboratuvarların modellerini uyarlamasına yardım ederek elde ediyordu. Perplexity, River-1-Base’i Perplexity Computer ürününde kullanmaya başlayacağını açıkladı.

Ağırlıklar ücretsiz indirilebiliyor ama boyutu 5,32 TB; sıkıştırılmış sürümü çalıştırmak bile yaklaşık 1,88 TB GPU belleği gerektiriyor. Lisans ticari kullanıma, ince ayara ve damıtmaya izin veriyor; ancak herkese açık yayımlanan türev modellerin adında “River” geçmesi gerekiyor.

## Neden önemli

Yakın zamana kadar bu büyüklükte bir modeli eğitmenin büyük bir laboratuvar ve yüz milyonlarca dolar gerektirdiği varsayılıyordu. River’ın rakamları doğruysa, öncü ölçekte bir temel modelin maliyeti sıradan bir girişim yatırım turunun seviyesine inmiş demektir; bu da kimin rekabet edebileceğini değiştiriyor.

## Benim yorumum

Manşetteki rakam şirketin değil, eğitim turunun maliyeti: River’ın arkasında 1,1 milyar dolar var ve dört kişilik hiçbir ekip bu destek olmadan 2.304 GB300’e ulaşamaz. Yine de bu düzeyde verimlilik, modelini kiralamak yerine sahip olmak isteyen girişimler için gerçek bir haber. Türkiye’deki bizler için zayıf nokta, şirketin de kabul ettiği İngilizce dışı metin açığı; üzerine bir şey kurmadan önce Türkçeyi dikkatle test ederdim.
