---
title: "NIST P-256 ve Ed25519’u kullanım dışı ilan etti: 2027 sonuna kadar geçiş"
description: "ABD’nin NSA, CISA ve NIST’i 30 Aralık’ta kuantum sonrası kriptografiye geçişi hızlandırdı. P-256, Ed25519 ve 384 bitin altındaki eğriler artık önerilmiyor; 2027 sonundan sonra yasaklanacak."
ref: usg-pqc-p256-deprecated
category: security
date: 2027-01-01 07:00:00 +0300
image: /assets/og/usg-pqc-p256-deprecated-tr.png
tldr: "ABD kurumları P-256 ve Ed25519 dahil küçük eliptik eğrileri kullanım dışı bıraktı; 31 Aralık 2027’den sonra yeni kullanımları yasak."
points:
  - "ODNI, ONCD, NSA, CISA ve NIST 30 Aralık’ta ortak açıklama yaptı; NIST aynı gün hızlandırılmış geçiş takvimini yayımladı."
  - "DSA, IKE 22, 23 ve 24 numaralı Diffie-Hellman grupları ve eşleme tabanlı kriptografi “hemen” bırakılmalı."
  - "384 bitin altındaki eğriler şimdiden kullanım dışı; 31 Aralık 2027’den sonra yalnızca eski imzaları doğrulamak için izinli."
  - "RSA, P-384 ve P-521 2028 sonundan sonra kullanım dışı kalacak; kuantuma açık algoritmaların 2032 sonundan sonra genel olarak yasaklanması planlanıyor."
sources:
  - name: Forethreat
    title: "US government urges faster post-quantum migration as NIST deprecates P-256 and other smaller elliptic curves"
    url: https://forethreat.com/news/us-post-quantum-cryptography-follow-up-nist-accelerated-transition-dec-2026/
  - name: Symbolic Software
    title: "How to Interpret the NSA’s Followup Guidance on Post-Quantum Migration"
    url: https://symbolic.software/blog/2026-12-31-usg-post-quantum-follow-up/
  - name: CISA
    title: "USG Follow-Up Joint Statement on Post Quantum Cryptography"
    url: https://www.cisa.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography
  - name: NIST CSRC
    title: "Cryptographic Algorithm Transitions"
    url: https://csrc.nist.gov/projects/crypto-transitions
---

ABD hükümeti, bugün web’de, SSH’ta ve imzalarda en yaygın kullanılan eliptik eğrilerin sonunu öne çekti. Ulusal İstihbarat Direktörlüğü (ODNI), Ulusal Siber Direktörlük (ONCD), NSA, CISA ve NIST’in 30 Aralık’taki ortak açıklamasıyla P-256 ve Ed25519 dahil 384 bitin altındaki eğriler kullanım dışı ilan edildi. 31 Aralık 2027’den sonra bu eğrilerin yeni kullanımlara izni olmayacak.

## Ne oldu

Açıklama, 2 Aralık’taki ilk ortak açıklamanın devamı. Kurumlar, ABD’deki öncü yapay zekâ laboratuvarlarının matematik alanındaki bulgularının bazı klasik açık anahtarlı şifrelemeler için “risk oluşturan yeni bulgular” ortaya çıkardığını söylüyor. NIST ayrıca kriptanalitik açıdan anlamlı bir kuantum bilgisayara doğru süren ilerlemeye işaret ediyor.

Kurumlar iki öncelik belirledi. DSA, IKE 22, 23 ve 24 numaralı Diffie-Hellman grupları ve eliptik eğri eşleme tabanlı kriptografi en savunmasız gruplar; bunlar “hemen” bırakılmalı. P-384 ve P-521 dışındaki asal alan eğrileri ise, P-256 ve Ed25519 dahil, hızla değiştirilmeli. Symbolic Software, bu kapsamın X25519 ve secp256k1’i de içerdiğini yazıyor.

## NIST takvimi

| Tarih | Ne değişiyor |
|---|---|
| Şimdi | 384 bitin altındaki eğriler kullanım dışı; FIPS 186 tipi parametrelerle sonlu alan DH ve MQV yasak |
| 31 Aralık 2027 sonrası | Küçük eğriler yasak; yalnızca eski imzaları doğrulamak ve korunan verinin anahtarlarını yeniden hesaplamak için izinli |
| 31 Aralık 2028 sonrası | RSA ile P-384 ve üstü eğriler kullanım dışı |
| 31 Aralık 2032 sonrası | Kuantuma açık açık anahtarlı algoritmaların genel olarak yasaklanması planlanıyor |

TLS’teki X25519MLKEM768 gibi onaylı hibrit şemalar klasik bileşenlerini koruyabiliyor.

## Tartışmalı noktalar

Symbolic Software, P-256, X25519 ve Ed25519’un ne kadar güvenlik biti kaybettiğine dair hiçbir rakam verilmemesini “kabul edilemez” buluyor. Yazıya göre yetkililer tehdidin 2 Aralık’tan bu yana büyümediğini söylediği için panikle değişiklik yapmanın bir gerekçesi yok. [15 Aralık’ta yazdığımız](/tr/2026/12/15/chrome-p-256-sertifika-mart/) P-256 söylentisine dair kamuya açık bir kanıt hâlâ yok; ama artık resmî bir takvim var.

## Neden önemli

ABD kamu kurumları ve onlarla çalışan şirketler bu takvime uymak zorunda, geri kalanı da genellikle onları izliyor. TLS sertifikaları, SSH anahtarları, JWT ve OIDC imzaları, kod imzalama ve kripto cüzdanlar bu eğrilere dayanıyor.

## Benim yorumum

Bir yıl kısa bir süre; çoğu ekip hangi sistemde hangi anahtarın kullanıldığının envanterine bile sahip değil. Ben işe buradan başlardım: TLS’te hibrit kuantum sonrası anahtar değişimini açmak, yeni SSH anahtarlarını P-384 ile üretmek ve JWT imzalarında algoritma değişikliğini planlamak. Panik gerekmiyor, ama erteleme lüksü de kalmadı.
