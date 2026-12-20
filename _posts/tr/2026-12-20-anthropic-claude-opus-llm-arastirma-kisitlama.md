---
title: "Anthropic, yeni Claude Opus’ta dil modeli ön eğitim araştırmasını engelleyecek"
description: "Anthropic 18 Aralık’ta bir sonraki Claude Opus modelinin büyük dil modeli ön eğitim araştırmasına yardım etmeyeceğini açıkladı. Şirket, yapay zekânın kendi gelişimini fazla hızlandırmasından endişe ediyor."
ref: anthropic-blocks-pretraining-research
category: ai
date: 2026-12-20 07:00:00 +0300
image: /assets/og/anthropic-blocks-pretraining-research-tr.png
tldr: "Anthropic’in bir sonraki Opus modeli dil modeli ön eğitim araştırmasını reddedecek; engellenen işler eski modele devredilecek."
points:
  - "Engellenen alanlar: ön eğitim verisi, tokenizer’lar, model mimarileri, optimizer’lar ve ölçekleme."
  - "Genel kodlama ve dil modeli dışındaki makine öğrenmesi işleri kısıtlamanın dışında."
  - "Engellenen istekler Claude uygulamalarında daha eski bir modele devrediliyor; kullanıcı bunu görüyor."
  - "Anthropic bir sonraki büyük ön eğitim çalışmasını en az altı hafta erteledi."
sources:
  - name: Implicator.ai
    title: "Anthropic Will Block Claude From LLM Pretraining Research"
    url: https://www.implicator.ai/anthropic-blocks-claude-pretraining-research/
  - name: Interesting Engineering
    title: "Anthropic limits Claude’s LLM research capabilities over safety risks"
    url: https://interestingengineering.com/ai-robotics/anthropic-claude-restricts-llm-research-capabilities
  - name: iClarified
    title: "Anthropic Says Next Claude Opus Will Block LLM Pretraining Research"
    url: https://www.iclarified.com/104628/anthropic-says-next-claude-opus-will-block-llm-pretraining-research
---

Anthropic, bir sonraki Claude Opus modelinin büyük dil modellerinin ön eğitimiyle ilgili araştırmalara yardım etmeyeceğini açıkladı. Duyuruyu 18 Aralık’ta şirketin kurucu ortağı ve Sorumlu Ölçekleme Sorumlusu Sam McCandlish yaptı. Gerekçe, yapay zekânın kendi gelişimini insanların denetleyebileceğinden daha hızlı ilerletme riski.

## Ne oldu

Kısıtlama beş alanı kapsıyor: ön eğitim verisi, tokenizer’lar, model mimarileri, optimizer’lar ve ölçekleme. Implicator’a göre bunlar tüm kullanıcılar için varsayılan olarak, her model boyutunda geçerli olacak. Claude uygulamalarında engellenen bir istek daha eski bir Claude modeline devrediliyor ve kullanıcıya bu açıkça bildiriliyor. API kullanan geliştiriciler bu devri isteğe bağlı açabiliyor.

Genel yazılım geliştirme ve dil modeli dışındaki makine öğrenmesi işleri kapsam dışında. Interesting Engineering dolandırıcılık tespiti, öneri sistemleri ve finansal tahmin modellerini örnek veriyor. Pekiştirmeli öğrenme ve kernel çalışmalarının çoğu da şimdilik açık; Anthropic ilerde ek kısıtlamalar gelebileceğini söylüyor.

Şirket, eğitim yöntemini de Kasım’daki Claude Fable 5.2’den beri değiştirdiğini açıkladı. Amaç, yayımlanan modellerin dil modeli araştırmasında Claude Opus 5.5 seviyesinin çok üstüne çıkmaması. Anthropic’in kendi iç modelleri bu kuralın dışında. Bir sonraki büyük ön eğitim çalışması ise en az altı hafta ertelendi.

## Gerekçe ve tepkiler

McCandlish’e göre asıl risk, eğitim için gereken çip sayısını azaltan algoritmik iyileştirmeler. İnsanların bir yılda bulduğu bir buluşu bir modelin saatler içinde yapabileceğini söylüyor. Şirket, yanlış alarmlar olacağını ve bazı meşru işlerin de engelleneceğini kabul ediyor; bir yanlış alarm oranı yayımlanmadı. Implicator’ın aktardığına göre McCandlish, “Bu yaklaşımın sevilmeyeceğini bekliyoruz” dedi.

Haziran’daki bir önceki güvenlik önleminde model, kullanıcıya haber vermeden daha zayıf yanıtlar veriyordu. McCandlish bunun yanlış bir tercih olduğunu kabul etti; yeni sistemde kısıtlama görünür olacak. Elon Musk kısıtlamanın etki alanını fazla geniş buldu, bazı yorumcular ise Anthropic’i rakiplerin önünü kesmekle eleştirdi.

## Neden önemli

Bu, büyük bir yapay zekâ şirketinin satışa sunduğu modelin yeteneklerini belli bir alanda bilerek sınırladığı ilk örneklerden biri. Yapay zekâ araştırması yapan şirketler, üniversiteler ve bağımsız araştırmacılar artık bu işler için farklı modellere yönelmek zorunda kalabilir. Bir sonraki Opus için çıkış tarihi verilmedi.

## Benim yorumum

İşte yapay zekâ ajanları geliştiren bir backend geliştiricisi olarak bu kısıtlamanın gündelik işime dokunmayacağını düşünüyorum. Ama sınırı belirlemek kolay değil: “tokenizer” ya da “optimizer” kelimesi geçen sıradan bir mühendislik işinin de engellenmesi olası. Kısıtlamanın görünür olması doğru bir karar; sessizce kötüleşen bir araç, açıkça “hayır” diyen bir araçtan çok daha zararlı. Bunun gerçekten işe yarayıp yaramadığını, diğer laboratuvarların ne yapacağı belirleyecek.
