---
title: "HCP Terraform dört gündür kapalı: HashiCorp müşterilerin etkilendiğini doğruladı"
description: "HashiCorp, barındırılan Terraform hizmetine yetkisiz erişim olduğunu ve bazı müşterilerin etkilendiğini açıkladı. Hizmet 9 Aralık’tan beri kapalı. Altyapınızı bununla yönetiyorsanız yapmanız gerekenler var."
ref: hcp-terraform-breach
category: security
date: 2026-12-13 07:00:00 +0300
image: /assets/og/hcp-terraform-breach-tr.png
tldr: "HCP Terraform ihlali müşterileri etkiledi; hizmet 9 Aralık’tan beri kapalı."
points:
  - "HashiCorp, HCP Terraform’u (eski adıyla Terraform Cloud) 9 Aralık’ta yetkisiz erişim tespit edince kapattı."
  - "11 Aralık’taki güncellemede “küçük bir müşteri grubunun” etkilendiği ve bu müşterilere doğrudan haber verildiği söylendi."
  - "Şirket, kendi sunucusunda çalışan Terraform ve Vault’un etkilenmediğini söylüyor."
  - "Saldırganın nasıl girdiği ve hangi verilerin okunduğu henüz açıklanmadı; hizmetin ne zaman döneceği belli değil."
sources:
  - name: The Hacker News
    title: "HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline"
    url: https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html
  - name: TechTarget
    title: "HashiCorp takes HCP Terraform offline after confirmed intrusion"
    url: https://www.techtarget.com/news/hashicorp-takes-hcp-terraform-offline-after-confirmed-intrusion/877029/
  - name: Cloud Security Alliance
    title: "HCP Terraform Breach: When the IaC Control Plane Holds Your Cloud Keys"
    url: https://labs.cloudsecurityalliance.org/research/csa-research-note-hcp-terraform-breach-state-credentials-202/
---

Terraform kullanan ekiplerin çoğu için HCP Terraform, bulut altyapısının anahtarlarını tutan yer. Bu hafta o anahtarlığa birinin girdiği ortaya çıktı.

## Ne oldu

HashiCorp, IBM’e ait barındırılan Terraform hizmeti HCP Terraform’da (eski adıyla Terraform Cloud) yetkisiz erişim tespit ettiğini açıkladı ve 9 Aralık’ta hizmeti tamamen kapattı. 11 Aralık’ta güvenlik bülteni HCSEC-2026-64’e eklenen güncellemede, “küçük bir müşteri grubunun” etkilendiği ve bu müşterilere doğrudan bilgi verildiği yazıyor. Bu, müşteri tarafında da etki olduğunun ilk kez kabul edilmesi.

12 Aralık itibarıyla hizmet hâlâ kapalıydı ve dönüş tarihi açıklanmamıştı. Şirket saldırganın nasıl girdiğini, erişimin ne zaman başladığını ve hangi müşteri verilerinin okunduğunu da paylaşmadı. HashiCorp’a göre kendi sunucularında çalıştırılan Terraform ve Vault bu olaydan etkilenmedi.

## Neden önemli

HCP Terraform, altyapının “state” dosyalarını ve bulut hesaplarına erişim için kullanılan kimlik bilgilerini saklayabiliyor. Bu dosyalarda bazen veritabanı şifreleri gibi gizli bilgiler de düz metin olarak bulunuyor. Yani bir sızıntı, yalnızca Terraform’u değil, Terraform’un yönettiği her şeyi riske atabilir. Üstelik hizmet kapalı olduğu için ekipler bu hafta acil yamalarını da her zamanki akışla yayına alamadı.

## Ne yapmalı

1. **HashiCorp’tan e-posta geldiyse:** HCP Terraform’da kayıtlı bütün bulut kimlik bilgilerini, API token’larını ve değişkenlerdeki gizli bilgileri hemen yenileyin.
2. **E-posta gelmediyse bile:** Hangi gizli bilgilerin HCP Terraform’da tutulduğunun listesini çıkarın ve kritik olanları yenilemeye hazır olun.
3. **Bulut hesaplarınızın denetim kayıtlarını** (AWS CloudTrail, Azure Activity Log, GCP Audit Logs) son haftalardaki beklenmedik erişimler için inceleyin.
4. **Uzun vadede:** Kalıcı anahtarlar yerine kısa ömürlü kimlik bilgilerine (OIDC ile dinamik kimlik) geçmeyi düşünün.

## Benim yorumum

Bu olay, “altyapıyı kodla yönetmek” fikrinin karanlık tarafını gösteriyor: Bütün anahtarları tek bir yerde toplayınca o yer en değerli hedef oluyor. Backend geliştiren biri olarak benim çıkardığım ders şu: Kalıcı şifre ve anahtarları mümkün olduğunca azaltmak, artık bir “iyi uygulama” değil, zorunluluk.
