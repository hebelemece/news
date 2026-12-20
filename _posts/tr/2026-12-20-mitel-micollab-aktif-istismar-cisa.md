---
title: "Mitel MiCollab’da 8 açık saldırıda kullanılıyor, CISA’nın son tarihi 21 Aralık"
description: "CISA 18 Aralık’ta Mitel MiCollab’daki sekiz açığı ve Acronis’in cPanel eklentisindeki iki açığı istismar edilen açıklar listesine ekledi. Mitel, güncellemenin hemen yapılmasını öneriyor."
ref: mitel-micollab-kev
category: security
date: 2026-12-20 07:00:00 +0300
image: /assets/og/mitel-micollab-kev-tr.png
tldr: "Mitel MiCollab’daki sekiz açık saldırılarda kullanılıyor; CISA ABD kurumlarına 21 Aralık’a kadar süre verdi."
points:
  - "CISA 18 Aralık’ta KEV listesine 10 açık ekledi: 8’i Mitel MiCollab, 2’si Acronis Backup cPanel/WHM eklentisinde."
  - "En kritik Mitel açığı CVE-2026-146868 (CVSS 9,9): istemci servisinde kısıtsız dosya yükleme."
  - "Düzeltme MiCollab 10.3 HF1 (10.3.0.105) ve MiVB SVI R2.1.0.9-6 sürümlerinde."
  - "ABD federal kurumları için son tarih Mitel’de 21 Aralık, Acronis’te 1 Ocak 2027."
sources:
  - name: Security Affairs
    title: "U.S. CISA adds Acronis and Mitel flaws to its Known Exploited Vulnerabilities catalog"
    url: https://securityaffairs.com/205952/security/u-s-cisa-adds-acronis-and-mitel-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - name: Brandefense
    title: "Mitel MiCollab MISA-2026-0015 CISA KEV Alert"
    url: https://brandefense.io/security-news/mitel-micollab-misa-2026-0015-cisa-kev-alert/
  - name: Decryption Digest
    title: "Mitel MiCollab: 8 CVEs Exploited Before Dec 21 Patch"
    url: https://www.decryptiondigest.com/blog/mitel-micollab-cve-2026-146888-cisa-kev-patch
---

ABD Siber Güvenlik ve Altyapı Güvenliği Ajansı (CISA), 18 Aralık’ta Mitel MiCollab’daki sekiz açığı aktif olarak istismar edilen açıklar (KEV) listesine ekledi. Listeye Acronis Backup’ın cPanel/WHM eklentisindeki iki açık da girdi. Mitel’in güncellenmiş güvenlik bülteni, 15 açıktan 8’inin saldırılarda kullanıldığını doğruluyor.

## Ne oldu

Mitel, MISA-2026-0015 numaralı bültenini 17 Aralık’ta güncelledi ve aktif istismarı doğruladı. MiCollab, şirketlerin sesli görüşme, konferans ve mesajlaşma için kullandığı bir iş birliği platformu. Saldırılarda kullanılan açıklardan öne çıkanlar:

| CVE | CVSS | Açık |
|---|---|---|
| CVE-2026-146868 | 9,9 | İstemci servisinde kısıtsız dosya yükleme |
| CVE-2026-146888 | 9,0 | AWV’de kimlik doğrulamasız komut çalıştırma |
| CVE-2026-155112 | 8,8 | — |
| CVE-2026-155117 | 7,8 | NuPoint Unified Messaging |
| CVE-2026-146857 | 7,2 | SQL enjeksiyonu |
| CVE-2026-146879 | 6,5 | Sabit kodlanmış kimlik bilgileri |

Listedeki diğer iki Mitel açığı CVE-2026-155111 (8,1) ve CVE-2026-146859 (7,2). CVE-2026-146888 için bir kaynak 9,9 puan verse de Security Affairs ve Brandefense 9,0 diyor; biz 9,0’ı kullandık. Bültendeki CVSS 10 puanlı iki açığın istismar edildiği ise doğrulanmadı.

Acronis tarafındaki iki açık (CVE-2026-152070 ve CVE-2026-152079, ikisi de CVSS 8,8) yerel yetki yükseltmeye izin veriyor. Saldırıların arkasında kim olduğu açıklanmadı.

## Ne yapmalı

- **MiCollab:** 10.3 HF1 (10.3.0.105) sürümüne geçin. 10.3’ten 10.3.0.18’e kadar olan sürümler etkileniyor.
- **MiVB SVI:** R2.1.0.9-6 sürümüne geçin.
- **Sıkılaştırma:** Mitel’in KB000129466 numaralı sıkılaştırma adımlarını uygulayın; bunlar hizmeti kısa süre kesebilir.
- **Acronis:** cPanel/WHM eklentisini 1.9.3.1039 veya üstüne güncelleyin.
- MiCollab internete açıksa, güncelleme öncesinde ve sonrasında sunucuya yüklenmiş beklenmedik dosyaları kontrol edin.

## Neden önemli

MiCollab Kasım’da da beş sıfırıncı gün açığıyla hedef olmuştu. Aynı ürünün bir ay içinde ikinci kez saldırıya uğraması, saldırganların bu platformu sistemli olarak taradığını gösteriyor. CISA’nın 21 Aralık son tarihi yalnızca ABD federal kurumlarını bağlıyor, ama listedeki her açık için gerçek saldırı kanıtı var. Türkiye’de Mitel santral ve iş birliği ürünlerini kullanan şirketler de aynı riskle karşı karşıya.

## Benim yorumum

Kurumsal iletişim sunucuları genelde “çalışıyorsa dokunma” diye unutulan sistemlerdir. Bu yüzden saldırganlar için cazip hedefler. Bir dosya yükleme açığı 9,9 alıyorsa, güncellemeyi hafta sonu bile beklememek gerekir. Bir de envanter meselesi var: şirkette MiCollab olduğunu bilmeyen BT ekipleri olabilir, önce ona bakmak lazım.
