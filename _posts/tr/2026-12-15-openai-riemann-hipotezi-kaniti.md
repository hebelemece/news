---
title: "OpenAI Riemann ve abc için kanıt yayımladı; makine onayladı, insanlar okuyamıyor"
description: "OpenAI, genişletilmiş Riemann hipotezi ve abc sanısı dahil 12 matematik makalesi yayımladı. MIT’den bir matematikçinin Lean kontrolleri olumlu, ama alan henüz kanıtları kabul etmiş değil."
ref: openai-riemann-abc-proofs
category: ai
date: 2026-12-15 07:00:00 +0300
image: /assets/og/openai-riemann-abc-proofs-tr.png
tldr: "OpenAI’ın Riemann ve abc kanıtları ilk bağımsız Lean testinden geçti; matematikçilerin onayı henüz yok."
points:
  - "OpenAI 12 Aralık’ta açık matematik deposuna 12 yeni makale ekledi."
  - "Genişletilmiş Riemann hipotezi makalesi yaklaşık 150 sayfa; ayrıca 200 ve 100 sayfayı aşan iki yapay zekâ makalesine dayanıyor."
  - "MIT’den Andrew Sutherland’ın bağımsız kontrolünde Riemann ve birkaç abc sürümü tüm testleri geçti, başka bir ifade takıldı."
  - "Kontrol yalnızca Lean’deki ifadeleri kapsıyor; makalelerle örtüşüp örtüşmedikleri ayrı bir soru."
sources:
  - name: The Decoder
    title: "Math professor calls OpenAI's new extended Riemann hypothesis proof “a psychedelic dream conjured up by a superhuman AI”"
    url: https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/
  - name: Implicator.ai
    title: "OpenAI's Riemann and abc Proofs Pass an Outside Lean Check"
    url: https://www.implicator.ai/openai-releases-twelve-manuscripts-claiming-solutions-long/
  - name: RuntimeWire
    title: "OpenAI drops 12 math proofs five days after Anthropic researcher's Claude-assisted claims"
    url: https://runtimewire.com/article/openai-claims-proofs-of-12-open-problems-in-new-math-repository-release
---

Bir kanıtın doğru olduğunu bilgisayar söylüyor ama onu anlayan kimse yoksa, problem çözülmüş sayılır mı? Matematikçiler bu soruyu artık teorik olarak tartışmıyor. OpenAI’ın hafta sonu yayımladığı 12 makale soruyu masaya koydu.

## Ne oldu

OpenAI, 12 Aralık’ta GitHub’daki matematik deposuna 12 yeni makale ve bunların Lean ile yazılmış, makinece denetlenebilir sürümlerini ekledi. İddialar büyük: genişletilmiş Riemann hipotezi, abc sanısı ve Schanuel sanısı bunların arasında. Genişletilmiş sürüm doğruysa, 1859’dan beri açık olan klasik Riemann hipotezini de kapsıyor.

MIT’den matematikçi Andrew Sutherland, Lean dosyalarını Claude Code yardımıyla bağımsız olarak kontrol etti. Riemann kanıtı ve abc’nin birkaç sürümü uyguladığı bütün testleri geçti. Başka bir ifade ise yardımcı bir önermedeki fark yüzünden karşılaştırma testinde takıldı.

## Yarış kızıştı

Yayın, Anthropic’te çalışan matematikçi Levent Alpöge’nin benzer problemleri bir meslektaşı ve Claude ile çözdüğünü duyurmasından beş gün sonra geldi. Alpöge şimdilik kanıt yerine, içi boş bırakılmış 41 Lean dosyası paylaştı. The Decoder’a göre onun Riemann kanıtı kasımda biçimsel olarak doğrulanmıştı. OpenAI öncelik iddiasında bulunmuyor ve çalışmasının bağımsız olduğunu söylüyor.

## Çekinceler

- Sutherland’ın da belirttiği gibi, test yalnızca Lean’de yazılan ifadeyi denetliyor. O ifadenin makaledeki iddiayla aynı olup olmadığına insanlar bakmalı.
- Matematikçi Abhishek Saha, Riemann kanıtını bilinen insan matematiğine pek benzemeyen “psychedelic” (halüsinasyon gibi) bir rüyaya benzetti.
- OpenAI ekimde üç makaleyi bir işaret hatası yüzünden geri çekmişti.
- RuntimeWire’a göre bu kez hangi modelin kullanıldığı ve insan katkısının ne kadar olduğu değişiklik notlarında yazmıyor.

Clay Matematik Enstitüsü de kasımda, biçimsel doğruluğun tek başına yetmediğini söylemiş, acele edilmeden yapılacak bir insan incelemesi istemişti.

## Neden önemli

Riemann hipotezi asal sayıların dağılımıyla ilgili ve yüzlerce sonuç onun doğru olduğu varsayımına dayanıyor. Asıl değişim ise yöntemde: Modeller, uzmanların okuyabildiğinden hızlı kanıt üretiyor. Darboğaz artık bulmak değil, anlamak.

## Benim yorumum

Yazılımcılar bu duruma yabancı değil: testler geçiyor, ama kodu kimse okumamış. Yeşil test değerlidir, yine de testin doğru şeyi ölçtüğünü birinin bilmesi gerekir. Lean burada çok güçlü bir test takımı, ama ifadeyi doğru yazmak hâlâ insan işi. Ben “çözüldü” demek için matematikçilerin okumasını beklerim. Hangi şirketin önce bitirdiği ise beni daha az ilgilendiriyor.
