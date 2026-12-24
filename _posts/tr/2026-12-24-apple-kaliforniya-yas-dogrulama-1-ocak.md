---
title: "Apple’dan 1 Ocak’ta Kaliforniya’daki gençler için yaş doğrulama kuralı"
description: "Apple, 1 Ocak 2027’den itibaren Kaliforniya’da Apple Hesabı açan 18 yaş altı kullanıcıların yaşını ebeveynin onaylamasını şart koşuyor. Uygulama geliştiriciler yaş aralığını Declared Age Range API ile alacak."
ref: apple-california-teen-accounts
category: mobile
date: 2026-12-24 07:00:00 +0300
image: /assets/og/apple-california-teen-accounts-tr.png
tldr: "Kaliforniya’da 1 Ocak’tan itibaren 18 yaş altı yeni Apple Hesapları ebeveyn onayı gerektiriyor; uygulamalar yaş aralığını Apple’dan alacak."
points:
  - "1 Ocak 2027’den itibaren Kaliforniya’da yeni Apple Hesabı açan 18 yaş altı kullanıcının yaşını bir ebeveyn ya da veli onaylayacak."
  - "Kaliforniya’nın AB 1043 yasası işletim sistemlerinin uygulamalara 13 altı, 13–15, 16–17 ve 18+ yaş aralıklarını iletmesini istiyor."
  - "Yasaya göre ihmal halinde çocuk başına 2.500 dolar, kasıt halinde 7.500 dolara kadar ceza var."
  - "1 Ocak’tan önce indirilmiş uygulamaların yaş sinyalini 1 Temmuz 2027’ye kadar istemesi gerekiyor; Google Play de Ocak’ta başlıyor."
sources:
  - name: MacRumors
    title: "New Apple Account Rules for California Teens Start January 1"
    url: https://www.macrumors.com/2026/12/23/apple-account-rules-california/
  - name: Kelley Drye & Warren
    title: "California Takes Action on Youth Online Safety: FAQs on the Digital Age Assurance Act"
    url: https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/faq-digital-age-assurance-act-california-youth-safety-on-the-internet
  - name: Deepak Gupta
    title: "App Store Age Laws: What Changes on January 1, 2027"
    url: https://guptadeepak.com/app-store-age-laws-2027/
---

Apple, Kaliforniya’daki yeni bir yasa nedeniyle 1 Ocak 2027’den itibaren 18 yaş altı kullanıcıların hesap açma kurallarını değiştiriyor. Bu tarihten sonra Kaliforniya’da yeni Apple Hesabı açan bir gencin yaşını ebeveyni ya da velisi onaylayacak. Uygulamalar da kullanıcının yaş aralığını Apple’dan otomatik olarak alabilecek.

## Ne oldu

MacRumors’ın 23 Aralık’taki haberine göre Apple, geliştiricilere kullanıcının yaş aralığını Declared Age Range API üzerinden veriyor. 1 Ocak’tan sonra açılan hesaplar, bir uygulama istediğinde bu bilgiyi otomatik olarak paylaşacak. Apple yaşı kredi kartı ya da kimlikle doğruluyor; Avustralya, Brezilya, Singapur ve İngiltere’de selfie de kabul ediliyor.

Apple’ın yaş kontrolleri Avustralya, Brezilya, Singapur, Güney Kore, İngiltere ve Teksas’ta zaten uygulanıyor. Endonezya ve BAE sırada; Utah ve Louisiana kuralları 2027’nin ilerleyen aylarında gelecek. Apple, yine 1 Ocak’ta yürürlüğe girecek Alabama yasası için ise eyalet kurallarını kesinleştirmediği gerekçesiyle hazırlığı durdurdu.

## Yasa ne istiyor

Arkasındaki yasa, 13 Ekim 2025’te imzalanan Kaliforniya Dijital Yaş Güvencesi Yasası (AB 1043):

- İşletim sistemi şirketleri hesap kurulurken doğum tarihi ya da yaş soracak ve geliştiricilere 13 altı, 13–15, 16–17 ya da 18 ve üstü şeklinde bir yaş aralığı iletecek.
- Geliştiriciler bu sinyali uygulama indirilip açıldığında istemek zorunda; sinyali aldıktan sonra kullanıcının yaş aralığını yasal olarak “biliyor” sayılıyorlar.
- Cezalar: ihmal halinde etkilenen çocuk başına 2.500 dolar, kasıt halinde 7.500 dolara kadar.
- 1 Ocak’tan önce indirilmiş uygulamalar için son tarih 1 Temmuz 2027.

Google da Play Store’un Kaliforniya’daki kullanıcılar için Ocak 2027’den itibaren yaş aralığı döndüreceğini açıkladı. Hukuk firması Kelley Drye’ın ve Gupta’nın analizine göre yasa ebeveyn onayı ya da resmi yaş doğrulaması şart koşmuyor; yani Apple’ın ebeveyn onayı adımı yasanın istediğinin ötesine geçiyor.

## Kimi ilgilendiriyor

ABD App Store’unda uygulaması olan her geliştirici, Türkiye’den yayın yapanlar da dahil, Kaliforniya’daki kullanıcılar için bu sinyali istemek ve yaşa göre davranmak zorunda kalacak. Çocuklara yönelik içerik, sosyal özellikler ya da reklam barındıran uygulamalar için bu bir uyum işi.

## Neden önemli

Yaş doğrulaması uygulama bazında değil, işletim sistemi ve uygulama mağazası düzeyinde yapılmaya başlıyor. Bu model eyaletten eyalete ve ülkeden ülkeye yayılıyor; Apple’ın listesi her ay uzuyor.

## Benim yorumum

Geliştirici açısından yaş bilgisinin işletim sisteminden tek bir API ile gelmesi, her uygulamanın kendi yaş kontrolünü yazmasından daha temiz bir çözüm. Ama sinyali aldığınız anda yaşı “biliyor” sayılmanız, çocuk başına cezalarla birlikte ciddi bir sorumluluk demek. ABD’de kullanıcısı olan ekiplerin, 1 Temmuz’u beklemeden API’yi entegre edip yaş aralığına göre ne değişeceğini şimdiden belirlemesi bence doğru olur.
