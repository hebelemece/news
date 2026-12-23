---
title: "Ivanti, otomatik saldırı sonrası tüm ITSM bulut ortamlarını kapattı"
description: "Ivanti, müşterilerin paylaştığı kimlik bilgilerinin kötüye kullanıldığı bir saldırı sonrası bulut ITSM hizmetini askıya aldı. Saldırgan bu bilgilerle Microsoft 365 hesaplarına girdi."
ref: ivanti-itsm-cloud-offline-storm-3429
category: security
date: 2026-12-23 07:00:00 +0300
image: /assets/og/ivanti-itsm-cloud-offline-storm-3429-tr.png
tldr: "Ivanti, Microsoft’un Storm-3429 dediği grubun otomatik saldırısı sonrası tüm bulut ITSM ortamlarını kapattı; hizmetin ne zaman döneceği belli değil."
points:
  - "İlk şüpheli hareket 17 Aralık’ta Ivanti’nin Washington bulut bölgesinde görüldü; tüm bulut ITSM ortamları askıya alındı."
  - "Saldırgan, müşterilerin Ivanti’ye verdiği Entra ID, Exchange OAuth ve LDAP gibi kimlik bilgilerinin tutulduğu veritabanına ulaştı."
  - "Bu bilgilerle Microsoft 365’e şifre ya da MFA sorulmadan girildi; Ivanti “bir avuç” müşterinin etkilendiğini söylüyor."
  - "Ivanti ve Microsoft saldırının yapay zekâ araçlarıyla otomatikleştirildiğini söylüyor; sıfırıncı gün açığı kullanıldığı düşünülmüyor."
sources:
  - name: SecurityWeek
    title: "Ivanti Halts ITSM Cloud in Response to AI-Assisted Cyberattack"
    url: https://www.securityweek.com/ivanti-halts-itsm-cloud-in-response-to-ai-assisted-cyberattack/
  - name: CyberScoop
    title: "Ivanti takes ITSM cloud offline after automated attack using AI tools"
    url: https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/
  - name: TechTarget
    title: "Ivanti Cloud ITSM outage continues following security incident"
    url: https://www.techtarget.com/news/ivanti-cloud-itsm-outage-continues-following-security-incident/886593/
  - name: SOCRadar
    title: "Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants"
    url: https://socradar.io/blog/ivanti-itsm-breach-storm-3429-microsoft-365/
---

Ivanti, BT hizmet yönetimi ürünü ITSM’in tüm bulut ortamlarını bir siber saldırı sonrası kapattı. Saldırgan, müşterilerin Ivanti’ye verdiği kimlik bilgilerini kullanarak Microsoft 365 hesaplarına girdi. Microsoft saldırganı Storm-3429 olarak adlandırıyor; hizmetin ne zaman döneceği henüz belli değil.

## Ne oldu

İlk şüpheli hareket 17 Aralık’ta Ivanti’nin Washington bulut bölgesinde görüldü. Ivanti önce bazı yan hizmetleri kapattı, 20 Aralık’ta başka ortamlarda da şüpheli girişler görülünce tüm bulut ITSM ortamlarını askıya aldı. TechTarget’a göre 22 Aralık itibarıyla hizmet hâlâ kapalıydı.

Saldırgan, müşterilerin entegrasyon için Ivanti ITSM’e girdiği kimlik bilgilerinin tutulduğu veritabanına ulaştı. SOCRadar’a göre bunlar arasında Exchange OAuth sırları, Entra ID uygulama sırları, SAML/ADFS sertifikaları, LDAP şifreleri ve API anahtarları var. Saldırgan bu bilgilerle müşterilerin Ivanti’ye bağlı Entra uygulamaları gibi davranarak Microsoft 365’e girdi; şifre ya da MFA sorulmadı. Ardından Microsoft Graph üzerinden keşif yaptı ve posta kutularında arama yaptı.

Ivanti, verisi etkilenmiş olabilecek “bir avuç” müşteriden haberdar olduğunu söylüyor. Şirket, saldırının otomatik olduğunu ve muhtemelen ARTEX gibi yapay zekâ araçlarıyla yapıldığını, sıfırıncı gün açığı kullanılmadığını düşündüğünü açıkladı. Microsoft da etkinliğin “ajan tabanlı bir saldırı çerçevesiyle” otomatikleştirildiğini söyledi. SOCRadar, iki şirketin de yapay zekâ iddiasına dair teknik kanıt yayımlamadığını not ediyor. İlk erişimin nasıl sağlandığı da henüz açık değil.

## Ne yapmalı

- Ivanti bulut ITSM’e girilmiş her kimlik bilgisini sızmış sayıp yenileyin; önce e-posta ve Graph, sonra Entra ID, LDAP ve SSO. Eski sırların artık çalışmadığını doğrulayın.
- Entra ID’deki servis hesaplarını ve uygulama izinlerini, özellikle Mail.ReadWrite ve Directory.Read.All yetkilerini gözden geçirin.
- 17 Aralık’a kadar geriye giderek servis hesabı giriş kayıtlarını, Graph etkinlik kayıtlarını ve posta erişim kayıtlarını tarayın.
- Kurum içi ITSM kullananlar kasım 2026 yamalarının yüklü olduğunu kontrol etsin.

## Neden önemli

Bu saldırı bir yazılım açığından çok bir güven zincirini hedef aldı: bir SaaS sağlayıcısına verilen anahtarlar, o sağlayıcı düşünce doğrudan müşterinin kendi bulutuna açılan kapılara dönüştü. CISA’nın listesinde 2021’den bu yana 36 Ivanti açığı bulunması, şirketi zaten sık hedef alınan bir isim yapıyor.

## Benim yorumum

Bir backend geliştiricisi olarak bence buradaki ders, bir hizmete verdiğimiz her kalıcı sırrın o hizmetin güvenliği kadar güvenli olması. Mümkün olan yerde uzun ömürlü sırlar yerine kısa ömürlü token’lar ve dar yetkiler kullanmak bu tür zincirleme etkiyi ciddi ölçüde sınırlıyor. Yapay zekâ iddiası dikkat çekici, ama savunma tarafında yapılacaklar aynı kalıyor: sırları yenile, yetkileri daralt, kayıtları tara. Ivanti’nin net bir tarih vermemesi ise müşteriler için en zor kısım.
