---
title: "NemesIIS: ASP.NET’teki kritik açık toplu saldırı altında, binlerce sunucu ele geçirildi"
description: "Microsoft’un aralık güncellemesinde kapattığı NemesIIS açığı yaygın biçimde istismar ediliyor. Ayrıca IIS’te ikinci bir açık için acil yama çıktı. ASP.NET uygulaması çalıştıran herkesin yapması gerekenler var."
ref: nemesiis-iis
category: security
date: 2026-12-13 17:30:00 +0300
image: /assets/og/nemesiis-iis-tr.png
tldr: "ASP.NET’teki NemesIIS açığı toplu saldırı altında; yama, yeniden başlatma ve machine key yenileme şart."
points:
  - "CVE-2026-142748 (NemesIIS), CVSS 9.8: kimlik doğrulama olmadan uzaktan kod çalıştırmaya izin veriyor."
  - "Etkilenenler: IIS ve .NET Framework 3.5/4.x üzerinde ASP.NET çalıştıran Windows Server 2012–2025 sürümleri."
  - "Huntress’e göre ele geçirilen sunucu sayısı 2.261’den 3.004’e çıktı; yaklaşık 2.700 kurum etkilendi."
  - "Microsoft ayrıca IIS’teki CVE-2026-105519 için 10 Aralık’ta acil yama yayımladı; bu açık da istismar ediliyor."
sources:
  - name: The Hacker News
    title: "Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts"
    url: https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html
  - name: Cybernews
    title: "Everything is on fire: admins hit by Microsoft web server and Terraform security crises at the same time"
    url: https://cybernews.com/security/admins-face-double-crisis-microsoft-terraform/
  - name: Help Net Security
    title: "Microsoft rushes out emergency patch for new exploited IIS vulnerability (CVE-2026-105519)"
    url: https://helpnetsecurity.com/2026/12/11/microsoft-iis-cve-2026-105519-exploitation
  - name: Tenable
    title: "CVE-2026-105519: Frequently asked questions about Microsoft IIS zero-day vulnerability patched out of band"
    url: https://www.tenable.com/blog/cve-2026-105519-frequently-asked-questions-about-microsoft-iis-zero-day-vulnerability-patched
---

Bu hafta Windows sunucu yöneten ekipler için zor geçti. ASP.NET’te kapatılan kritik bir açık, yama çıktıktan sonra toplu saldırıya dönüştü. Arkasından IIS’te ikinci bir açık için acil yama geldi.

## Ne oldu

Searchlight Cyber araştırmacısı Adam Kues’in bulduğu ve NemesIIS adı verilen CVE-2026-142748, ASP.NET Framework ile Microsoft’un web sunucusu IIS’i etkiliyor. CVSS puanı 9.8. Açık, kimlik doğrulaması yapılmamış bir saldırganın hazırlanmış isteklerle web uygulamasının yetkileriyle kod çalıştırmasına izin veriyor. Microsoft açığı aralık ayı güvenlik güncellemeleriyle kapattı. Ancak ayrıntılar ortaya çıktıktan sonra saldırılar hızla yayıldı.

Saldırganlar önce ASP.NET “machine key” anahtarlarını çalıyor; bu sayede yama yapılsa bile sunucuya geri dönebiliyor. Ardından web shell yüklüyor, Cobalt Strike gibi araçlar kuruyor. Bazı vakalarda kripto para madenciliği yazılımı ve Mallox fidye yazılımı denemeleri görüldü. Güvenlik şirketi Huntress, 10 Aralık’ta yaklaşık 1.437 kurumda 2.261 ele geçirilmiş sunucu saydı. Sonraki güncellemede bu sayı yaklaşık 2.724 kurumda 3.004 sunucuya çıktı.

Aynı günlerde Microsoft, IIS’teki ayrı bir açık olan CVE-2026-105519 için 10 Aralık’ta olağan takvim dışı acil yama yayımladı. Bu açık da sıfırıncı gün olarak istismar ediliyor. ASP.NET Forms kimlik doğrulaması kullanan uygulamalarda korumalı bir sayfaya, yolu farklı yazarak erişmeye izin veriyor. ABD siber güvenlik ajansı CISA, federal kurumlara bu açığı kapatmaları için bugün, 13 Aralık’a kadar süre verdi.

## Kimi ilgilendiriyor

IIS üzerinde ve .NET Framework 3.5 ya da 4.x ile ASP.NET çalıştıran, Windows Server 2012’den 2025’e kadar her sürüm. Özellikle internete açık sunucular risk altında. Modern .NET (Core) ile Kestrel üzerinde çalışan uygulamalar haberlerde etkilenenler arasında sayılmıyor.

## Ne yapmalı

1. **Aralık güncellemelerini kurun:** 8 Aralık’taki .NET Framework güncellemesini ve 10 Aralık’taki IIS acil yamasını yükleyin, ardından sunucuyu **yeniden başlatın**. Yeniden başlatmadan yama devreye girmiyor.
2. **Machine key’leri yenileyin:** Yama mevcut bir erişimi kapatmıyor. Saldırgan anahtarı çaldıysa geri dönebilir. ASP.NET machine key’lerini değiştirin ve IIS’i yeniden başlatın.
3. **İz arayın:** Web dizinlerinde beklenmeyen dosyaları ve w3wp.exe’nin başlattığı şüpheli süreçleri kontrol edin.
4. **Yama gecikecekse:** İnternete doğrudan erişimi kısıtlayın ve WAF kurallarıyla bilinen istismar kalıplarını engelleyin.

## Benim yorumum

On yılı aşkın süredir C# ve .NET ile backend yazan biri olarak bu haber bana uzak değil. Kurumsal dünyada hâlâ çok sayıda eski .NET Framework uygulaması IIS üzerinde çalışıyor. Bu olaydaki asıl ders bence ikinci adımda: Yamayı yapıp rahatlamak yetmiyor, çalınmış olabilecek anahtarları da değiştirmek gerekiyor. Yaması gecikmiş bir sunucunuz varsa bu akşam buna vakit ayırın.
