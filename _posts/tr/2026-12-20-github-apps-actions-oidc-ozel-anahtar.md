---
title: "GitHub Apps artık Actions’ta özel anahtar olmadan OIDC ile kimlik doğruluyor"
description: "GitHub 18 Aralık’ta GitHub Apps için iş yükü federasyonunu genel önizlemeye açtı. Actions iş akışları, uygulamanın özel anahtarını secret olarak saklamadan kısa ömürlü token alabiliyor."
ref: github-apps-oidc-federation
category: dev
date: 2026-12-20 07:00:00 +0300
image: /assets/og/github-apps-oidc-federation-tr.png
tldr: "GitHub Apps, Actions iş akışlarının OIDC token’ını kabul ediyor; özel anahtarı secret’ta tutmaya gerek kalmıyor."
points:
  - "Özellik 18 Aralık’ta genel önizlemeye açıldı; genel kullanım tarihi verilmedi."
  - "Şimdilik yalnızca kendi organizasyonuna kurulabilen özel GitHub Apps ve aynı organizasyondaki iş akışları destekleniyor."
  - "Her politika tek depo, tek iş akışı dosyası ve tek dal için geçerli; uygulama başına en fazla 10 politika var."
  - "actions/create-github-app-token v3.5.0 veya üstü ve id-token: write izni gerekiyor."
sources:
  - name: GitHub Changelog
    title: "GitHub Apps now trust Actions workflows as credentials"
    url: https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/
  - name: KBY Technologies
    title: "GitHub Apps Workload Federation: Actions Without a Private Key"
    url: https://www.kbytechnologies.com/news-platforms/github-apps-workload-federation-preview-actions-oidc-no-private-key
  - name: DEV Community
    title: "GitHub Apps can now trust an Actions workflow instead of a private key"
    url: https://dev.to/leobaniak/github-apps-can-now-trust-an-actions-workflow-instead-of-a-private-key-4pb1
---

GitHub, GitHub Apps için “iş yükü federasyonu” özelliğini 18 Aralık’ta genel önizlemeye açtı. Artık bir GitHub Actions iş akışı, OIDC token’ını kısa ömürlü bir kurulum token’ıyla değiştirebiliyor. Böylece uygulamanın özel anahtarını Actions secret’larında saklamak ve düzenli olarak yenilemek gerekmiyor.

## Ne oldu

Bugüne kadar bir iş akışında GitHub App kimliğiyle işlem yapmak için uygulamanın özel anahtarı secret olarak saklanıyordu. Yeni modelde organizasyon sahibi ya da uygulama yöneticisi, uygulamaya bir federasyon politikası ekliyor. İş akışı bu politikaya uyduğunda GitHub, uygulamanın kurulum izinleriyle sınırlı, kısa ömürlü bir token veriyor.

Kurallar:

- **Kapsam:** Şimdilik yalnızca kendi organizasyonuna kurulabilen özel GitHub Apps destekleniyor ve iş akışı da aynı organizasyonda olmalı. Tek desteklenen token sağlayıcı GitHub Actions; başka sağlayıcılar ve daha esnek politikalar planlanıyor.
- **Politika:** Her politika tek bir depo, tek bir iş akışı dosyası, tek bir dal ve belirtilen tetikleyici olaylar için geçerli. Bir uygulamaya en fazla 10 politika eklenebiliyor.
- **İş akışı:** `actions/create-github-app-token` v3.5.0 veya üstü kullanılıyor. `client-id` veriliyor, `private-key` kaldırılıyor ve işe `id-token: write` izni ekleniyor.
- **Temizlik:** Tüm iş akışları taşındıktan sonra özel anahtar secret’ı silinmeli.

## Dikkat edilmesi gerekenler

KBY Technologies’in derlediği notlara göre yeniden kullanılabilir iş akışları için her çağıran iş akışına ayrı politika gerekiyor. Politikası olan bir uygulama, politikalar silinmeden herkese açık yapılamıyor ya da başka hesaba devredilemiyor. Bazı JWT uç noktaları hâlâ özel anahtar istiyor. En önemli uyarı da şu: KBY’ye göre “güvenilen bir iş akışını düzenleyebilen herkes uygulama gibi davranabilir”. Yani dal koruması ve kod sahipliği kuralları artık daha kritik.

## Neden önemli

CI ortamlarındaki secret’lar son haftalarda sık hedef oluyor. [19 Aralık’ta yazdığımız Redis sızıntısında](/tr/2026/12/19/redis-sizinti-imza-anahtari-musteri-yedekleri/) bir CI imza anahtarı söz konusuydu. Uzun ömürlü bir özel anahtarın hiç saklanmaması, sızma ihtimali olan bir sırrın ortadan kalkması demek. Kısa ömürlü token çalınsa bile kısa sürede geçersiz oluyor.

## Benim yorumum

Bulut sağlayıcılarında OIDC ile secret’sız dağıtım yıllardır var; GitHub’ın kendi uygulamaları için bunu sunması gecikmiş ama doğru bir adım. Bir backend geliştiricisi olarak CI’daki her uzun ömürlü anahtarı birer risk olarak görüyorum. Önizleme kısıtları sıkı, ama tek depoda çalışan otomasyon uygulamaları için hemen denenebilir. Taşırken dal korumasını da gözden geçirmek şart, çünkü güven artık anahtarda değil iş akışı dosyasında.
