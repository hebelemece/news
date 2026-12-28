---
title: "Google, Gemini Carbon ve Neon’a şifre kırmaya karşı kriptanaliz engeli ekliyor"
description: "Google DeepMind 27 Aralık’ta Gemini Carbon ve Neon modellerine, yaygın şifreleme sistemlerini kırmaya yönelik istekleri reddeden yeni korumalar eklediğini açıkladı. Kuantum sonrası geçiş ve eğitim amaçlı kullanım serbest kalıyor."
ref: gemini-cryptanalysis-safeguards
category: ai
date: 2026-12-28 07:00:00 +0300
image: /assets/og/gemini-cryptanalysis-safeguards-tr.png
tldr: "Google, Gemini’nin en yeni modellerinin yaygın şifreleme sistemlerini zayıflatacak isteklere yardım etmesini engelliyor; bunu kullanım politikasında da açıkça yasaklıyor."
points:
  - "Korumalar 27 Aralık itibarıyla Gemini Carbon ve Neon modellerinde devreye girmeye başladı."
  - "Engellenen alanlar: yaygın şifreleme şemalarını kırmak, şifrelemenin dayandığı zorluk varsayımlarını zayıflatmak ve bunlara etki edecek karmaşıklık sınıfı çalışmaları."
  - "Kuantum sonrası şifrelemeye kod taşıma, güvenlik incelemesi, ders kitabı düzeyinde kriptanaliz ve ispat doğrulama serbest kalıyor."
  - "Google, korumaların bazı meşru istekleri de reddedebileceğini kabul ediyor ve hatalı engellemeleri azaltmaya çalışacağını söylüyor."
sources:
  - name: Google DeepMind
    title: "Dedicated cryptanalysis safeguards for Gemini"
    url: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
  - name: TechCrunch
    title: "Google says it’s adding guardrails to prevent Gemini from weakening cryptography"
    url: https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/
  - name: 9to5Google
    title: "Google adding ‘cryptanalysis safeguards’ to Gemini Neon and Carbon"
    url: https://9to5google.com/2026/12/27/gemini-neon-carbon-safeguards/
---

Google, en yeni Gemini modelleri Carbon ve Neon’a yaygın şifreleme sistemlerini kırmaya yönelik istekleri reddeden özel korumalar ekliyor. Google DeepMind’ın 27 Aralık’taki duyurusuna göre şirket, modellerinin kriptografinin güvenliğini azaltmak için kullanılmasını kullanım politikasında da açıkça yasaklayacak. Anthropic’in bu ay Claude için getirdiği benzer filtrelerden sonra, büyük laboratuvarlar arasında kriptografiye açık bir sınır çizen bir şirket daha oluyor.

## Ne oldu

Google DeepMind, son aylardaki kriptanaliz ilerlemelerinin bazı yaygın şifreleme şemalarının yapay zekâ ya da kuantum bilgisayarlı saldırganlara karşı sanıldığından zayıf olabileceğini gösterdiğini söylüyor. ABD’de NSA, CISA ve Ulusal Siber Direktörlük 2 Aralık’ta kuantum sonrası şifrelemeye geçişin hızlandırılması çağrısında bulunmuştu. Google da bu geçişi destekleme sözü veren yedi laboratuvar ve internet şirketinden biriydi.

Yeni korumalar şu üç tür isteği hedefliyor:

- Yaygın kullanılan şifreleme şemalarını kırmak,
- Şifrelemenin dayandığı matematiksel zorluk varsayımlarını zayıflatmak,
- Hesaplama karmaşıklığı sınıfları arasındaki farkı kriptografiyi etkileyecek şekilde daraltmak.

Kodu kuantum sonrası algoritmalara taşımak, kriptografi kütüphaneleriyle güvenli yazılım geliştirmek, güvenlik incelemesi, ders kitabı düzeyinde kriptanaliz çalışması ve matematiksel ispat üretip doğrulamak ise serbest kalıyor. Google, korumaların “sınırlı sayıda çok belirli isteği” etkilemesini beklediğini söylüyor.

## Kimi ilgilendiriyor

Gemini’yi güvenlik araştırması ya da matematik için kullananlar ilk etkiyi görecek kesim. Google, korumaların zaman zaman gereksiz ret üretebileceğini açıkça kabul ediyor. Benzer bir tablo [Claude Opus 5.6’da da yaşanmış](/tr/2026/12/24/claude-opus-5-6-matematik-arastirma-engel/), matematikçiler sayılar kuramındaki sıradan soruların da engellendiğinden şikâyet etmişti. TechCrunch’a göre Anthropic ve OpenAI’ın kriptografik zayıflıklara dair araştırmaları bu ay kripto paralarda satış dalgasını da tetiklemişti.

## Neden önemli

Bankacılıktan mesajlaşmaya kadar internetin güvenliği, bazı matematik problemlerinin çözülmesinin çok zor olduğu varsayımına dayanıyor. Yapay zekâ modelleri bu varsayımları sınayacak kadar güçlendiyse, laboratuvarların hangi soruya yanıt verip hangisini reddedeceği artık bir ürün kararından çok bir güvenlik politikası meselesi. Büyük laboratuvarların aynı ay içinde benzer adımlar atması, kuantum sonrası şifrelemeye geçişin artık ertelenebilecek bir iş olmadığını da gösteriyor.

## Benim yorumum

Bir yıldır işte ajan geliştiren biri olarak, bu tür filtrelerin en zor yanının sınırı nereye çektiğiniz olduğunu biliyorum. Google’ın neyin serbest kaldığını bu kadar ayrıntılı yazması iyi bir başlangıç, çünkü geliştiricinin neye güvenebileceğini önceden bilmesi gerekiyor. Asıl mesele ise ret oranı: Claude’daki örnekte gördüğümüz gibi geniş tutulan bir filtre meşru araştırmayı da boğabilir. Bizim tarafımızda yapılacak iş değişmiyor: kullandığımız sistemlerde kuantum sonrası şifrelemeye geçiş planını şimdiden çıkarmak.
