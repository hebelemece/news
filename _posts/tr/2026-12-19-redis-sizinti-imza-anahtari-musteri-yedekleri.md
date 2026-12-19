---
title: "Redis’e saldırı: paket imza anahtarı değişti, müşteri yedekleri çalındı"
description: "Redis, 13–14 Aralık’taki saldırıda GitHub hesaplarının ele geçirildiğini ve 26 müşteri veritabanının yedeğinin çalındığını açıkladı. APT ve RPM kullananların yeni imza anahtarını kurması gerekiyor."
ref: redis-breach-signing-key
category: security
date: 2026-12-19 07:00:00 +0300
image: /assets/og/redis-breach-signing-key-tr.png
tldr: "Redis’in geliştirme sistemlerine sızan saldırgan CI sırlarını ve paket imza anahtarını çaldı; APT/RPM kullanıcılarının anahtarı değiştirmesi gerekiyor."
points:
  - "Saldırı 13 Aralık’ta başladı; 14 Aralık’ta iki mühendisin GitHub hesabıyla 9 açık depoya zararlı iş akışları eklendi."
  - "26 giriş seviyesi müşteri veritabanından toplam 8,4 MB yedek verisi çalındı."
  - "APT paketlerini imzalayan özel anahtar çalındı; Redis anahtarı değiştirdi."
  - "Redis şu ana kadar dağıtılan paketlerde veya container imajlarında değişiklik bulmadı."
sources:
  - name: BleepingComputer
    title: "Redis suffers security breach exposing customer database backups"
    url: https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/
  - name: SecurityWeek
    title: "Redis Development Systems Hacked, Customer Data Exposed"
    url: https://www.securityweek.com/redis-development-systems-hacked-customer-data-exposed/
  - name: The Hacker News
    title: "Two Redis Engineers’ GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key"
    url: https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html
---

Redis, geliştirme ve CI sistemlerine yönelik bir saldırıda paket imzalama anahtarının ve bazı müşteri veritabanı yedeklerinin çalındığını açıkladı. Redis’i resmî APT veya RPM depolarından kuranların eski anahtarı kaldırıp yenisini tanımlaması gerekiyor. Şirket, dağıtılan paketlerde şu ana kadar bir değişiklik bulmadığını söylüyor.

## Ne oldu

Olayın zaman çizelgesi şöyle:

- **13 Aralık:** İlk sızma. SecurityWeek ve The Hacker News’e göre saldırgan Redis’in test sonuçları servisine erişip burada saklanan kimlik bilgilerini okudu.
- **14 Aralık:** İki mühendisin GitHub token’ları ele geçirildi. StepSecurity’nin analizine göre hesaplardan biri 15 dakika içinde 9 depoya 27 commit gönderdi. Etkilenen depolar arasında RediSearch, RedisJSON ve RedisTimeSeries projeleri var. Zararlı iş akışları CI sırlarını dışarı çıkardı.
- **Sonrası:** Redis, iç depolarda çalışan iş akışlarının “sınırlı sayıda kimlik bilgisini” açığa çıkardığını söyledi.

Çalınanlar:

- Redis tarafından yönetilen depolamada tutulan, üçüncü taraf hizmetler üzerinden satın alınmış **26 giriş seviyesi veritabanından 8,4 MB** yedek verisi. Redis bu müşterilerle doğrudan iletişime geçti.
- Bir derleme ortamından **APT paket imzalama özel anahtarı**.

Resmî Redis istemci kütüphaneleri etkilenmedi. StepSecurity, çalınan anahtarın kötüye kullanıldığına dair bir iz görmediğini, ancak saldırının izlerini gizlemek için silinmiş dört iş akışı çalıştırması bulduğunu bildirdi.

Kaynaklar bir noktada ayrışıyor: BleepingComputer ve SecurityWeek anahtarın değiştirildiğini yazarken, The Hacker News değişimin “sürdüğünü” aktarıyordu. Redis’in kullanıcılara yönelik talimatı yeni anahtarın yayımlandığını gösteriyor.

## Ne yapmalı

- Redis’i resmî APT veya RPM depolarından kuruyor ya da güncelliyorsanız eski güvenilir anahtarı kaldırın, yeni anahtarı tanımlayın.
- 14 Aralık ve sonrasında Redis yazılımı kurduysanız veya güncellediyseniz Redis’in olay rehberini izleyin. Şirket bu tarihi ihtiyat amaçlı bir sınır olarak veriyor.
- CI tarafında: GitHub Actions iş akışlarında `secrets` bağlamının tamamını loglara basan adımlar olup olmadığını kontrol edin.

## Neden önemli

Redis, dünyada en yaygın kullanılan veri depolarından biri ve paket imza anahtarı, kullanıcıların indirdiği yazılımın gerçekten Redis’ten geldiğinin tek garantisi. Saldırı, son haftalarda [HCP Terraform](/tr/2026/12/13/hcp-terraform-ihlali/) gibi geliştirici altyapısını hedef alan olaylar dizisine ekleniyor.

## Benim yorumum

Bu olayda beni en çok düşündüren şey, giriş noktasının bir test sonuçları servisi olması. Kimse o tür bir servisi “üretim” olarak görmüyor ama içinde gerçek kimlik bilgileri duruyordu. CI ortamları artık ana hedef; uzun ömürlü token yerine kısa ömürlü, OIDC tabanlı kimlik bilgilerine geçmek bence ertelenecek bir iş değil.
