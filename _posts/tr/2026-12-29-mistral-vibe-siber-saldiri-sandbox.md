---
title: "Mistral Vibe’a siber saldırı: kodlama sandbox’larına erişildi, anahtarları değiştirin"
description: "Mistral AI, 3–4 Kasım’da bir saldırganın bazı Vibe bulut sandbox’larına eriştiğini 27 Aralık’ta doğruladı. GitHub projelerinden kodlar ve API anahtarı gibi gizli bilgiler açığa çıkmış olabilir."
ref: mistral-vibe-sandbox-breach
category: dev
date: 2026-12-29 07:00:00 +0300
image: /assets/og/mistral-vibe-sandbox-breach-tr.png
tldr: "Bir saldırgan kasım başında Mistral’ın Vibe kodlama ajanının bazı sandbox’larına erişti; 3–4 Kasım oturumlarını kullananlar kimlik bilgilerini yenilemeli."
points:
  - "Mistral’a göre yalnızca 3 ve 4 Kasım 2026’da oluşturulan ve saldırı sırasında aktif olan sandbox’lar etkilendi."
  - "Açığa çıkmış olabilecekler: GitHub projelerinden kaynak kod, yüklenen dosyalar, oturum geçmişi, API anahtarı ve token gibi gizli bilgiler."
  - "Mistral müşterileri 24 Aralık’ta bilgilendirmeye başladı ve olayı 27 Aralık’ta AFP’ye doğruladı; saldırının üzerinden 50 günden fazla geçmişti."
  - "Şirket erişimi saatler içinde durdurduğunu ve çalınan sistem kimlik bilgilerini iptal ettiğini söylüyor; kaç kullanıcının etkilendiğini açıklamadı."
sources:
  - name: SecurityWeek
    title: "Mistral AI Discloses Security Breach Affecting Vibe Users"
    url: https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/
  - name: TechRadar
    title: "‘We cannot confirm precisely what data was present’: Mistral reveals security incident hit AI ‘vibe’ sandboxes"
    url: https://www.techradar.com/pro/security/we-cannot-confirm-precisely-what-data-was-present-mistral-reveals-security-incident-hit-ai-vibe-sandboxes
  - name: Trending Topics
    title: "Cyberattack at Mistral: Users Informed Only After 50 Days"
    url: https://www.trendingtopics.eu/mistral-cyberattack-vibe-sandbox-users/
---

Mistral AI, kimliği belirsiz bir saldırganın kasım başında kodlama ve iş ajanı Vibe’ın arkasındaki bazı bulut sandbox’larına girdiğini açıkladı. Fransız şirket etkilenen müşterileri 24 Aralık’ta bilgilendirmeye başladı ve olayı 27 Aralık’ta AFP’ye doğruladı. 3 ya da 4 Kasım’da Vibe kullanan geliştiricilerin kaynak kodları ve gizli bilgileri açığa çıkmış olabilir.

## Ne oldu

SecurityWeek ve TechRadar’ın aktardığı bildirime göre üçüncü bir taraf, Vibe bulut sandbox’larının “sınırlı bir kısmına” erişti. Yalnızca 3 ve 4 Kasım 2026’da oluşturulan ve saldırı sırasında aktif olan sandbox’lar etkilendi. Mistral, 4 Kasım’dan sonra gönderilen verilerin açığa çıkmadığını söylüyor.

Sandbox’lar Vibe Code ve Vibe Work’ün kullanıcılar adına görev çalıştırdığı ortamlar. Bu yüzden içlerinde şunlar bulunabiliyor:

- GitHub’da barındırılan projelerden çekilen kaynak kod;
- kullanıcıların yüklediği dosyalar;
- oturum içeriği ve geçmişi;
- API anahtarı, token ve parola gibi gizli bilgiler.

Mistral erişimi “birkaç saat içinde” durdurduğunu, saldırganın kullandığı sistem kimlik bilgilerini iptal ettiğini, etkilenen sandbox’ları kapattığını ve platformu güçlendirdiğini söylüyor. Her sandbox’ta tam olarak ne olduğunu bilmediğini de kabul ediyor. SecurityWeek’in aktardığı bildirimde “Her sandbox’ta tam olarak hangi verinin bulunduğunu doğrulayamıyoruz” deniyor.

Şirket kaç müşterinin etkilendiğini, saldırganın nasıl girdiğini ya da arkasında kimin olduğunu açıklamadı. TechRadar’a göre şu ana kadar verilerin kötüye kullanıldığına ya da satıldığına dair bir kanıt yok. Trending Topics ise Mistral’ın erişimi ilk ne zaman fark ettiğinin belirsiz olduğunu not ediyor; müşteriler saldırıdan 50 günden fazla sonra haberdar edildi.

## Geliştiriciler ne yapmalı

- 3–4 Kasım’da bir Vibe sandbox’ında bulunmuş olabilecek her kimlik bilgisini yenileyin: API anahtarları, GitHub token’ları, SSH anahtarları, bulut erişim bilgileri.
- Kasım başından bu yana GitHub ve bulut denetim kayıtlarını kontrol edin.
- Mistral uygulamasının GitHub yetkisini ve o tarihten sonra gönderilen kod değişikliklerini gözden geçirin.

## Neden önemli

Kodlama ajanlarının çalışmak için geniş erişime ihtiyacı var: depolar, paket kayıtları, bulut hesapları. Bu da sandbox’larını değerli bir hedef yapıyor; tek bir oturum bütün bir projenin anahtarlarını taşıyabiliyor. Bu olay 18 Aralık’ta yazdığımız Mistral 5 model duyurusundan ayrı; mayısta bazı Mistral depolarına ulaşan tedarik zinciri saldırısıyla da bilinen bir bağlantısı yok.

## Benim yorumum

Kodlama ajanlarıyla çalışırken en çok düşündüğüm risk tam olarak bu: model değil, modelin dokunduğu gizli bilgiler. Pratik ders basit. Ajanlara kişisel anahtarlarınızı değil, kısa ömürlü ve dar yetkili token’lar verin; bulut sandbox’ındaki her şeyin sızabileceğini varsayın. Müşterilerin haberdar olmasından önceki 50 günlük boşluk ise Mistral’ın açıklaması gereken kısım.
