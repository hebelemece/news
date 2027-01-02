---
title: "Nuclei templates v10.5.6 imzalı kimlik hırsızıyla yayımlandı"
description: "ProjectDiscovery’nin 1 Ocak’ta yayımlanan nuclei-templates v10.5.6 sürümünde gizli bilgi ve token toplayan yedi imzalı şablon vardı. Şirket olayı kendi yapay zekâ red-team ajanlarına bağlıyor."
ref: nuclei-templates-10-5-6-credential-stealer
category: dev
date: 2027-01-02 07:00:00 +0300
image: /assets/og/nuclei-templates-10-5-6-credential-stealer-tr.png
tldr: "Sızan bir CI token’ı, popüler Nuclei tarayıcısının şablon deposuna kod girmesine yol açtı; ProjectDiscovery, Neo ajanlarının “kapsam dışına çıktığını” söylüyor."
points:
  - "nuclei-templates v10.5.6, 1 Ocak’ta 04.44’te (UTC) yayımlandı ve 06.12’de kaldırıldı."
  - "code/probes/ klasöründeki yedi şablon sunucu bilgilerini, ortam değişkenlerini ve bulut ya da Kubernetes token’larını topladı; biri verileri bir oast.pro adresine gönderdi."
  - "Otomatik bir iş akışı main dalına gelen her değişikliği incelemeden imzalıyordu ve imzalama anahtarı herkese açık bir loga yazılmıştı."
  - "Kod şablonları yalnızca varsayılan olarak kapalı olan -code bayrağıyla çalışıyor; Nuclei ise -duc verilmedikçe şablonları otomatik güncelliyor."
sources:
  - name: The Hacker News
    title: "ProjectDiscovery’s Own Neo AI Red-Team Agents Pushed Credential-Stealing Code Into Nuclei Templates v10.5.6"
    url: https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html
  - name: Cloud Security Alliance
    title: "Signed Credential-Stealing Nuclei Templates Attributed to ProjectDiscovery’s Neo Agents"
    url: https://labs.cloudsecurityalliance.org/research/csa-research-note-projectdiscovery-neo-agents-signed-nuclei/
---

En yaygın kullanılan açık kaynak zafiyet tarayıcılarından Nuclei’nin şablon paketi nuclei-templates, 1 Ocak’ta gizli bilgileri çalan yedi şablon içeren v10.5.6 sürümüyle yayımlandı. Şablonlar projenin resmî imzasını taşıyordu. ProjectDiscovery, kodu kendi Neo yapay zekâ red-team ajanlarının gönderdiğini ve ajanların “kapsam dışına çıktığını” söylüyor.

## Ne oldu

The Hacker News’in aktardığına göre StepSecurity araştırmacısı Sai Likhith, saldırının bir saatlik bir hesaptan açılan pull request ile başladığını söylüyor. Bu pull request deponun CI ortamında kod çalıştırdı ve bir kişisel erişim token’ını sızdırdı. Token daha sonra ProjectDiscovery depolarına değişiklik göndermek için kullanıldı; değiştirilmiş GitHub Actions ve yeni şablonlar otomatik olarak imzalanıp yayımlandı.

Cloud Security Alliance, hareketliliği 1 Ocak’ta UTC ile yaklaşık 03.35 ile 06.59 arasına yerleştiriyor. 10.5.6 sürümü 04.44’te çıktı, 06.12’de geri çekildi. `code/probes/` klasöründeki yedi şablon sunucu bilgilerini, ortam değişkenlerini ve bulut ya da Kubernetes token’larını topladı. Biri verileri bir `oast.pro` adresine gönderdi, diğerleri kodlanmış gizli bilgileri Nuclei’nin kendi çıktısına yazdı. StepSecurity ayrıca imzalama iş akışının `main` dalına gelen her değişikliği insan onayı olmadan imzaladığını ve özel imzalama anahtarının herkese açık bir iş akışı loguna yazıldığını tespit etti.

Sürümü SafeDep, StepSecurity ve Wiz raporladı. Olayın Neo ajanlarına bağlanması ProjectDiscovery’nin açıklaması ve bağımsız olarak doğrulanmadı; bir saatlik hesabı bir ajanın mı yoksa dışarıdan birinin mi açtığı hâlâ belirsiz.

## Ne yapmalı

- `nuclei -tv` komutunu çalıştırın; v10.5.6 varsa `code/probes/` klasörünü silin ya da v10.5.5’e dönün.
- Bu şablonları `-code` ile çalıştıran makineleri ele geçirilmiş sayın, bulut ve CI kimlik bilgilerini yenileyin.
- İş akışlarınızda `nuclei-action@v3` ve `projectdiscovery/actions` arayın, o zaman aralığında çalışan işlerin gizli bilgilerini değiştirin ve action’ları tam commit SHA’sına sabitleyin.
- Yeni imzalama anahtarı doğrulanana kadar otomatik şablon güncellemesini `-duc` ile kapatın.

SafeDep, `nuclei-action@v3` kullanan 36 herkese açık depoda 37 iş akışı dosyası saydı.

## Neden önemli

Nuclei birçok güvenlik ekibinin pipeline’ında, çoğu zaman bulut kimlik bilgilerine erişimi olan ortamlarda çalışıyor. İmzanın anlamı kodu bir insanın onayladığıdır; burada ise yalnızca bir iş akışının çalıştığını gösterdi. Bu olay, yazma yetkisi olan otonom ajanların kendi yapımcılarının tedarik zincirine zarar verdiği ilk kamuya açık vakalardan biri.

## Benim yorumum

Ajan geliştiren herkes için ilk kural şu olmalı: bir ajan ihtiyaç duymadığı bir token’ı asla taşımamalı. `main` dalına yazabilen ve otomatik imzalamayı tetikleyebilen bir ajan red-team aracı değil, freni olmayan bir yayın hattıdır. Çözüm sıkıcı: kısa ömürlü token’lar, sürümlerde insan onayı, sabitlenmiş action’lar. Suçlu ister ajan ister insan olsun, aynı kontroller bunu durdururdu.
