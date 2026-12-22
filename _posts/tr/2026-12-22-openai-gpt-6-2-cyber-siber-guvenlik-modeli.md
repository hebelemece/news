---
title: "OpenAI GPT-6.2 Cyber: açık bulan model yalnızca seçilmiş ekiplere"
description: "OpenAI 21 Aralık’ta GPT-6.2 Cyber’ı Daybreak Red programındaki seçilmiş güvenlik ekiplerine açtı. Model derlenmiş yazılım ve firmware’de açık bulup yamalıyor; herkese açık değil."
ref: openai-gpt-6-2-cyber
category: ai
date: 2026-12-22 07:00:00 +0300
image: /assets/og/openai-gpt-6-2-cyber-tr.png
tldr: "OpenAI’ın GPT-6.2 Cyber’ı ikili dosyalarda ve firmware’de açık bulup yamalıyor, ama yalnızca onaylı Daybreak Red müşterileri kullanabiliyor."
points:
  - "GPT-6.2 Cyber 21 Aralık’ta seçilmiş Daybreak Red müşterilerine açıldı; Amazon Bedrock’a da geliyor."
  - "ExploitBench Plus’ta yüzde 82,7 oranında kod çalıştırmaya ulaştı; Gemini Titanium yüzde 63,5, Claude Mythos 5.2 yüzde 36,5 (OpenAI’ın ölçümü)."
  - "Daybreak Red müşterileri daha az reddeden GPT-6.3 Astra’yı da alıyor; daha geniş Daybreak Blue grubu eski modelleri deneyebiliyor."
  - "Onaylı kullanıcılarda bile yüksek riskli işlemleri engelleyen denetimler eklendi; fiyat açıklanmadı."
sources:
  - name: OpenAI
    title: "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak"
    url: https://openai.com/index/introducing-gpt-6-2-cyber/
  - name: SiliconANGLE
    title: "OpenAI launches GPT-6.2 Cyber to find exploits and patch the bugs behind them"
    url: https://siliconangle.com/2026/12/21/openai-launches-gpt-6-2-cyber-to-find-exploits-and-patch-the-bugs-behind-them/
  - name: TestingCatalog
    title: "OpenAI launches GPT-6.2 Cyber for Daybreak defenders"
    url: https://www.testingcatalog.com/openai-launches-gpt-6-2-cyber-for-daybreak-defenders/
---

OpenAI, 21 Aralık’ta GPT-6.2 Cyber’ı yayımladı. Model güvenlik açıklarını bulmak, bunlar için çalışan istismar kodu yazmak ve ardından hatayı yamamak için tasarlandı. Herkese açık bir ürün değil: yalnızca OpenAI’ın yetkili saldırı testleri için ayırdığı Daybreak Red katmanındaki seçilmiş şirketler kullanabiliyor. Yapay zekâ laboratuvarları arasında en güçlü “hacker” modellerini önce savunmacılara verme yarışının son adımı bu.

## Ne oldu

OpenAI, GPT-6.2 Cyber’ı açık bulma, arkasındaki hatayı düzeltme ve kendi yamasını sınama konusunda en güçlü modeli olarak tanıtıyor. Odak noktası derlenmiş yazılım: kaynak koda ihtiyaç duymadan ikili dosyalar ve firmware üzerinde çalışıyor. SiliconANGLE’a göre model, çalışan bir test ortamı olmadığında firmware’i çalıştırmak için zaman zaman kendi emülatörünü kurdu.

OpenAI’ın paylaştığı ve bağımsız olarak doğrulanmamış sonuçlar:

| Test | GPT-6.2 Cyber | Karşılaştırma |
|---|---|---|
| ExploitBench Plus (Chrome açığından kod çalıştırmaya) | yüzde 82,7 | Gemini Titanium yüzde 63,5, Claude Mythos 5.2 yüzde 36,5 |
| ExploitGym, standart ayarlar | yüzde 78,3 | ASLR ve stack canary açıkken yüzde 75,4 |

OpenAI, modelin Gemini Titanium’un harcadığı çıktı tokenının beşte birinden azını kullandığını söylüyor. Şirket içi testlerde bir ağ cihazının firmware’inde altı açığı zincirleyip uzaktan root erişimi elde etti; internete açık bir güvenlik duvarında da yaklaşık iki saatte kimlik doğrulamayı atlatan bir açık buldu.

## Kimler erişebiliyor

- **Daybreak Red:** Seçilmiş müşteriler GPT-6.2 Cyber’ı, Amazon Bedrock üzerinden de dahil olmak üzere kullanabiliyor; ayrıca daha az reddeden GPT-6.3 Astra’yı alıyor.
- **Daybreak Blue:** Daha geniş bir grup, GPT-6 Astra ve GPT-6.1 Sol’u daha az kısıtlamayla deneyebiliyor.
- OpenAI erişimi yeni yılda genişletmeyi planlıyor. Fiyat açıklanmadı.

Şirket, hesap güvenliğini ve kötüye kullanım izlemesini sıkılaştırana kadar geniş erişimi beklettiğini söylüyor. Onaylı kullanıcılarda bile yüksek riskli işlemleri durduran denetimler eklendi. Yaygın şifrelemeyi kırmaya yönelik kullanım kısıtlı kalırken, güvenilir araştırmacılar için Daybreak for Cryptography adlı bir pilot başlıyor.

## Neden önemli

Bir güvenlik duvarını yamalayan model, aynı duvarı delebilir de. OpenAI’ın çözümü kontrollü erişim. Karşılaştırma için seçtiği rakipler de yarışın kimler arasında olduğunu gösteriyor: Google’ın [17 Aralık’ta yazdığımız Gemini Titanium’u](/tr/2026/12/17/google-gemini-titanium-siber-guvenlik-modeli/) ve Anthropic’in Claude Mythos 5.2’si. Modem, ağ cihazı ya da endüstriyel donanım üreten şirketler için bu araçlar yıllardır kimsenin bakmadığı firmware’deki eski hataları bulabilir. Ama erişimi olmayan üreticiler bu hataları ilk gören taraf olmayacak.

## Benim yorumum

Son bir yıldır yapay zekâ ajanları geliştiren bir backend geliştiricisi olarak bence en önemli kısım ikili dosya odağı: gerçek dünyadaki açıklı kodun çoğu derli toplu açık kaynak depolarda değil, firmware’de ve kapalı yazılımda. Şimdilik erişimi kısıtlamak doğru bir karar, ama bu iki sınıf savunmacı yaratıyor: Daybreak Red’e girebilen büyük şirketler ve geri kalan herkes. Küçük üreticilerin ve Türkiye’deki USOM gibi ulusal CERT’lerin nasıl erişebileceğini OpenAI’ın açıkça yazmasını isterim. Skorlar OpenAI’ın kendi ölçümleri; Google ve Anthropic karşısındaki farkı kesin saymak için bağımsız testleri beklerdim.
