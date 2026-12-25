---
title: "Z.ai, 754 milyar parametreli GLM-5.4’ün ağırlıklarını açtı"
description: "Çinli Z.ai, döngülü Transformer mimarisiyle çalışan GLM-5.4 modelinin ağırlıklarını 23 Aralık’ta Hugging Face’te yayımladı. Lisans çoğu şirkete serbest ama çok büyük model sağlayıcılarına güvenlik incelemesi şartı koyuyor."
ref: glm-5-4-open-weights
category: ai
date: 2026-12-25 07:00:00 +0300
image: /assets/og/glm-5-4-open-weights-tr.png
tldr: "Z.ai, GLM-5.4’ün yaklaşık 754 milyar parametrelik ağırlıklarını Hugging Face’te açtı; varsayılan sürüm 780 GB, lisans büyük model sağlayıcılarına sınır koyuyor."
points:
  - "Ağırlıklar 23 Aralık’ta Hugging Face’te zai-org/GLM-5.4 adıyla yayımlandı; model 23 Kasım’dan beri yalnızca Z.ai ürünlerinde ve API’de kullanılabiliyordu."
  - "Model 28 katmanlık bir bloğu iki kez çalıştıran döngülü bir Transformer; yaklaşık 754 milyar parametre ve 1 milyon token bağlam penceresi var."
  - "Varsayılan 8 bit sürüm yaklaşık 780 GB, tam hassasiyetli BF16 sürümü yaklaşık 1,5 TB."
  - "API fiyatı milyon giriş token’ı başına 1,40 dolar, çıkış için 4,40 dolar."
sources:
  - name: Crypto Briefing
    title: "Z.ai releases open-source GLM-5.4 weights on Hugging Face"
    url: https://cryptobriefing.com/zai-releases-open-source-glm-5-4-weights/
  - name: CellCog
    title: "GLM-5.4 Is Now Open: Weights, License, Size and API Price"
    url: https://cellcog.ai/blog/glm-5-4/
  - name: VKTR
    title: "Z.ai’s GLM-5.4 Runs Its Layers Twice to Rival 2T–3T-Parameter Models"
    url: https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/
---

Çinli yapay zekâ şirketi Z.ai (eski adıyla Zhipu AI), amiral gemisi modeli GLM-5.4’ün ağırlıklarını 23 Aralık’ta Hugging Face’te herkese açtı. Yaklaşık 754 milyar parametreli model, katmanlarını iki kez çalıştıran “döngülü Transformer” mimarisini kullanıyor. Böylece şu anda indirilip kendi sunucunuzda çalıştırılabilen en büyük modellerden biri oldu.

## Ne oldu

GLM-5.4 ilk olarak 23 Kasım’da duyurulmuş, ama yalnızca Z.ai’nin kendi ürünlerinde (GLM Coding Plan, ZCode, Z.ai Chat) sunulmuştu. API erişimi 2 Aralık’ta açıldı. Şirket ağırlıkları yayımlamadan önce güvenlik sertleştirmesini tamamlaması gerektiğini söylemişti.

Modelin temel özellikleri:

- **Mimari:** GLM-5 tabanındaki 28 katmanlık bir blok her token için iki kez çalışıyor. Bu, parametre sayısını artırmadan modele derinlik katıyor.
- **Bağlam:** 1 milyon token giriş.
- **Boyut:** Varsayılan 8 bit sürüm yaklaşık 780 GB, BF16 sürüm yaklaşık 1,5 TB.
- **Çalıştırma:** SGLang ve vLLM gibi açık kaynak çatılarla yerelde çalıştırılabiliyor.
- **Fiyat:** API’de milyon giriş token’ı 1,40 dolar, çıkış 4,40 dolar; GLM-5.3 ile aynı.

Z.ai modelin “2-3 trilyon parametreli modellerle karşılaştırılabilir” zekâya ulaştığını söylüyor, ama amiral gemisi model için kıyas sonuçları yayımlamadı. Bu iddia henüz bağımsız olarak doğrulanmış değil.

## Lisansta dikkat edilecek nokta

Lisans MIT’ye yakın: çoğu şirket modeli kullanabilir, değiştirebilir ve ticari ürünlerde satabilir. İstisna, yapay zekâ modellerine erişim satan çok büyük şirketler. Belirli bir yıllık gelir eşiğini aşanların ticari kullanımdan önce Z.ai’nin güvenlik incelemesinden geçmesi gerekiyor. Eşik konusunda kaynaklar ayrışıyor: CellCog 10 milyar dolar diyor; bir geliştirici analizi ise lisans dosyasının yayın günü önce 10 milyar, birkaç saat sonra 1 milyar dolar olarak güncellendiğini aktarıyor. Bu farkı yalnızca resmî lisans metni netleştirebilir.

## Neden önemli

Açık ağırlıklı modeller, verisini dışarı göndermek istemeyen şirketlerin kendi altyapısında güçlü modeller çalıştırmasını sağlıyor. Türkiye’de kamu, bankacılık ve sağlık gibi veri yerelleştirme kuralı sıkı sektörler için bu seçenek önemli. Öte yandan 780 GB’lık bir modeli çalıştırmak için ciddi GPU kapasitesi gerekiyor; bu da pratikte çoğu kurumu yine API’ye ya da bulut sağlayıcılarına yönlendiriyor.

## Benim yorumum

Döngülü mimari bence bu sürümün en ilginç kısmı: daha fazla parametre eklemek yerine aynı katmanları tekrar kullanmak. İşe yararsa, modelleri büyütmenin tek yolunun boyut olmadığını gösterir. Ama kıyas sonuçları açıklanmadan “2-3 trilyonluk modellerle aynı seviye” iddiasına temkinli bakıyorum. Kodlama ajanlarında kullanmayı düşünen biri için asıl soru, modelin uzun görevlerde ne kadar tutarlı kaldığı; bunu bağımsız testler gösterecek.
