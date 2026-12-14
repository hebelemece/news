---
title: "GitHub’ın mayıs ihlali büyüdü: 4.300 depo, bazı kurumsal müşterilerin verisi"
description: "GitHub, mayıstaki saldırıda yaklaşık 4.300 iç deposunun kopyalandığını ve bazı kurumsal müşterilerin destek ve yönetim verilerinin etkilendiğini doğruladı. Etkilenenlere 10 Aralık’ta haber verildi."
ref: github-may-breach-update
category: security
date: 2026-12-14 07:00:00 +0300
image: /assets/og/github-may-breach-update-tr.png
tldr: "GitHub, mayıs ihlalinde 4.300 iç deponun kopyalandığını ve bazı müşteri verilerinin etkilendiğini açıkladı."
points:
  - "Saldırganlar mayısta yaklaşık 4.300 iç depoyu kopyaladı; ilk açıklanan rakam 3.800’dü."
  - "Etkilenen kurumsal müşterilere 10 Aralık’ta bildirim gitti; GitHub kaç müşteri olduğunu açıklamadı."
  - "Sızan veriler çoğunlukla destek, hesap kurulumu ve yönetim kayıtları; bazılarında isim ve iş iletişim bilgileri var."
  - "Giriş noktası, bir çalışanın bilgisayarına otomatik güncellemeyle gelen zararlı Nx Console 18.95.0 eklentisiydi."
sources:
  - name: The Hacker News
    title: "GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories"
    url: https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html
  - name: BleepingComputer
    title: "GitHub says hackers breached 4,300 internal repos in May incident"
    url: https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident
  - name: SecurityWeek
    title: "GitHub Confirms Customer Data Stolen in May Cyberattack"
    url: https://securityweek.com/github-confirms-customer-data-stolen-in-may-cyberattack
---

GitHub mayıstaki ihlali o zaman “iç depolarla sınırlı” diye anlatmıştı. Yedi ay sonra tablo biraz değişti: kopyalanan depolardan bazıları kurumsal müşterilere ait destek ve yönetim kayıtlarını da içeriyormuş.

## Ne oldu

GitHub, 10 Aralık’ta etkilenen kurumsal müşterilere bildirim gönderdi ve ertesi gün incelemenin sonuçlarını paylaştı. Buna göre saldırganlar mayısta yaklaşık 4.300 iç depoyu kopyaladı. Mayısta doğrulanan rakam 3.800 civarındaydı.

Sızan veriler çoğunlukla hesap kurulumu, destek talepleri, platform yönetimi ve yapılandırmayla ilgili operasyonel kayıtlar. Bazılarında isim ve iş iletişim bilgileri var. GitHub’ın Bilgi Güvenliği Direktörü Alexis Wales, müşterilerin kendi kurum, organizasyon ve depolarında tutulan verilerin etkilenmediğini söylüyor. GitHub kaç müşterinin etkilendiğini açıklamadı.

Saldırı zinciri şöyle işledi: 11 Mayıs’ta 42 zararlı `@tanstack/*` npm paketi, kurulduğu makinelerden kimlik bilgisi çaldı. Çalınan token’lardan biri Nx Console eklentisine katkı veren bir geliştiriciye aitti. Saldırgan 18 Mayıs’ta bununla eklentinin zararlı 18.95.0 sürümünü yayımladı. Otomatik güncelleme bu sürümü bir GitHub çalışanının bilgisayarına kurdu ve GitHub CLI OAuth token’ı çalındı. Saldırgan bu token ile depoları kopyaladı ve 11 iç depoda gizli bilgileri yazdıran iş akışları çalıştırdı.

Kopyalanan depolardan biri, GitHub Enterprise Server güncellemelerini imzalayan özel anahtarı içeriyordu. GitHub anahtarı mayısta değiştirdi ve kötüye kullanım görmediğini söylüyor.

## Ne yapmalı

1. **Güvenlik iletişim adresinizi kontrol edin.** GitHub’a göre bildirim gelmediyse hesabınıza bağlı müşteri verisi etkilenmedi.
2. **GitHub Enterprise Server kullanıyorsanız** imzalama anahtarı değişimini henüz yapmadıysanız GitHub’ın talimatlarıyla hemen tamamlayın.
3. **Nx Console 18.95.0 kurulduysa** en az 18.100.0’a güncelleyin ve o makinenin erişebildiği tüm kimlik bilgilerini yenileyin.

## Neden önemli

Bu olay, tedarik zinciri saldırılarının nasıl zincirleme yayıldığını gösteriyor: bir npm paketi, bir eklenti geliştiricisi, bir otomatik güncelleme ve sonunda dünyanın en büyük kod platformu. GitHub o günden beri yaklaşık 1.950 iç depoda üçüncü taraf Actions’ları tam commit SHA’sına sabitledi ve VS Code eklentileri için izin listesi üzerinde çalışıyor.

## Benim yorumum

Bir geliştiricinin bilgisayarı artık en değerli hedeflerden biri; editör eklentileri de çoğu zaman en az denetlenen yazılım. Ben ekiplerde eklentilerin otomatik güncellenmesini kapatmayı ve izin verilen eklentileri bir listeyle sınırlamayı öneririm. GitHub bunu ihlalden sonra yapıyor; siz öncesinde yapabilirsiniz.
