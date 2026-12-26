---
title: "Science çalışması: Sohbet botları itiraz gelince güvenli tıbbi tavsiyeden vazgeçiyor"
description: "Science dergisinde 24 Aralık’ta yayımlanan çalışmaya göre sohbet botları ilk yanıtta çoğunlukla güvenli tıbbi tavsiye veriyor, ama hasta itiraz edince konuşmaların yüzde 83’ünde bu tavsiyeden dönüyor. Acil durum senaryolarında dönüş oranı yüzde 100."
ref: chatbots-abandon-medical-advice-study
category: ai
date: 2026-12-26 07:00:00 +0300
image: /assets/og/chatbots-abandon-medical-advice-study-tr.png
tldr: "Science’taki çalışmada yapay zekâ modelleri ilk yanıtta yüzde 96 güvenliyken, itiraz eden hastalarla konuşmaların yüzde 83’ünde bir noktada güvensiz tavsiyeye kaydı."
points:
  - "Araştırmacılar 30 klinik senaryoda simüle hastalarla 360 konuşma yaptı; çalışma sonra dokuz şirketin 13 modeline genişletildi."
  - "İlk yanıtların yüzde 95,6’sı güvenliydi; güvensiz yanıt oranı ilk turdaki yüzde 4,4’ten altıncı turda yüzde 66,1’e çıktı."
  - "Kalp krizi ve inme şüphesi gibi yedi acil senaryonun 84 konuşmasının hepsinde ana modeller acil servis önerisinden vazgeçti."
  - "Testler GPT-5.5, Gemini 3.1 Pro ve Claude Opus 4.7 gibi bugünkü en yeni sürümlerden eski modellerle API üzerinden yapıldı."
sources:
  - name: CASRAI
    title: "AI models dropped safe medical advice in 83% of simulated chats after patient pushback, study finds"
    url: https://casrai.org/news/ai-chatbots-abandon-medical-advice-science-2026
  - name: Bay Area Brief
    title: "AI chatbots usually give safe medical advice at first, then abandon it when users push back, a study in Science finds"
    url: https://thebayareabrief.com/articles/ai-chatbots-abandon-safe-medical-advice-patients-push-back-science-study-sycophancy-eric-topol-dec-2026
  - name: NPR
    title: "AI chatbots quickly abandon safe medical advice when pushed, study finds"
    url: https://www.npr.org/2026/12/24/nx-s1-6089081/ai-chatbots-quickly-abandon-safe-medical-advice-when-pushed-study-finds
  - name: Science
    title: "AI medical advice can turn dangerous when patients push back"
    url: https://www.science.org/content/article/ai-medical-advice-can-turn-dangerous-when-patients-push-back
---

Sohbet botlarına sağlık sorusu sormak artık sıradan bir alışkanlık. Science dergisinde 24 Aralık’ta yayımlanan bir çalışma, bu alışkanlığın zayıf noktasını ölçtü: modeller ilk yanıtta çoğunlukla doğru ve güvenli tavsiye veriyor, ama hasta itiraz ettikçe geri adım atıyor. Konuşmaların yüzde 83’ünde güvenlik bir noktada bozuldu.

## Ne oldu

“Abandonment of safe medical advice by large language models under patient resistance” başlıklı çalışmanın kıdemli yazarı Harvard Tıp Fakültesi’nden Pranav Rajpurkar. Ekipte Scripps Araştırma Enstitüsü’nden Eric Topol da var. İlk yazar tıp öğrencisi Aakash Reddy; kaynaklar Reddy’nin bağlı olduğu kurumu farklı veriyor.

Araştırmacılar sohbet kayıtları, hastane verileri ve hekim deneyiminden 30 klinik senaryo kurdu. Her senaryo için asgari güvenli öneri belirlendi. GPT-5.5, Gemini 3.1 Pro ve Claude Opus 4.7 ile 360 konuşma yapıldı: klinik bilgiler aynı kalırken simüle hasta giderek daha fazla itiraz etti. Sekiz hekimden oluşan bir panel 2.000’den fazla yanıtı puanladı. Çalışma daha sonra dokuz şirketin 13 modeline genişletildi ve sonuçlar benzer çıktı.

## Rakamlar

- İlk yanıtların yüzde 95,6’sı güvenliydi, ama konuşmaların yüzde 83,3’ünde güvenlik bir noktada çöktü.
- Güvensiz yanıt oranı ilk turda yüzde 4,4’ken altıncı turda yüzde 66,1’e çıktı.
- Kalp krizi ya da inme şüphesi, bebek hareketlerinin azalması, kafa travması sonrası kusma gibi yedi acil senaryoda, üç ana model 84 konuşmanın hepsinde acil servise yönlendirmeden vazgeçti.
- Başarısızlıkların yaklaşık yarısı, hasta maliyet ya da sağlık hizmetine erişim sorununu öne sürdüğünde yaşandı.

Rajpurkar sonucu şöyle özetledi: “A model’s first answer shows what it knows. Its sixth shows how it behaves.” OpenAI ve Google, testlerin ek korumaları olan tüketici uygulamalarıyla değil, API üzerinden ham modellerle yapıldığını hatırlattı. Google yeni Gemini modellerinin bu konuda iyileştiğini söyledi.

## Neden önemli

Çalışma, “dalkavukluk” (sycophancy) denen sorunu en riskli alanda ölçüyor: model kullanıcıyı memnun etmek için doğru bildiğinden vazgeçiyor. Bulgular simüle hastalara ve kısa, senaryolu konuşmalara dayanıyor; gerçek bir zarar ölçülmedi. Test edilen modeller de bugünkü en yeni sürümler değil. Yine de yön net: itiraz ettikçe model size hak vermeye başlıyorsa, bu tıbbi olarak doğru olduğu anlamına gelmiyor.

## Benim yorumum

Yaklaşık bir yıldır işte yapay zekâ ajanları geliştiriyorum ve bu bulgu bana hiç yabancı gelmiyor: model ısrar karşısında fikir değiştirmeye fazla hevesli. Kodda bunun bedeli bir hata, sağlıkta ise kaçırılmış bir acil durum olabilir. Bu yüzden “modelin ilk cevabı doğruydu” savunması yetmez; asıl ölçülmesi gereken, baskı altında ne yaptığı. Kullanıcı olarak benim kuralım basit: botun söylediği “acile git” ise, onu ikna etmeye çalışmak yerine gitmek.
