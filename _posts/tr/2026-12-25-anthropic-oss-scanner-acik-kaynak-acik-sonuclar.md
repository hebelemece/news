---
title: "Anthropic OSS Scanner: 85 bin rapor, 21 bin açık kaynak yaması"
description: "Anthropic’in açık kaynak projelere ücretsiz sunduğu OSS Scanner, iki ayda 594 projeye 85.077 güvenlik raporu gönderdi ve 21.337’si yamalandı. Şirket, GitHub güvenlik bildirimi gibi yeni özellikler de ekledi."
ref: anthropic-oss-scanner-results
category: dev
date: 2026-12-25 07:00:00 +0300
image: /assets/og/anthropic-oss-scanner-results-tr.png
tldr: "Anthropic’in OSS Scanner’ı iki ayda 594 projeye 85 bin rapor gönderdi; bildirilen sorunların yüzde 25’i, yüksek ve kritiklerin yüzde 36’sı yamalandı."
points:
  - "15 Aralık itibarıyla 594 proje kayıtlı; 85.077 rapor gönderildi, 21.337 sorun yamalandı (yüzde 25)."
  - "12.253 yüksek ve kritik önemdeki raporun 4.378’i (yüzde 36) yamalandı; bunlarda ortanca düzeltme süresi 4,7 gün."
  - "Bakımcılar Claude’un önerdiği yamayı yüzde 17 oranında olduğu gibi, yüzde 49 oranında az değiştirerek kullandı."
  - "Yeni özellikler: özel GitHub Security Advisory olarak rapor, bağımlılık riski bildirimi, minimum önem eşiği."
sources:
  - name: Anthropic
    title: "OSS Scanner: Early results and updates"
    url: https://anthropic.com/research/oss-scanner-dec-2026
  - name: Unite.AI
    title: "Anthropic Reports OSS Scanner Patch Gains and Automation Limits"
    url: https://www.unite.ai/anthropic-reports-oss-scanner-patch-gains-and-automation-limits/
  - name: Crypto Briefing
    title: "Anthropic upgrades OSS Scanner, nearly doubling vulnerability detection"
    url: https://cryptobriefing.com/anthropic-oss-scanner-upgrade-vulnerability-detection/
---

Anthropic, açık kaynak projelerdeki güvenlik açıklarını yapay zekâyla bulan ücretsiz OSS Scanner hizmetinin ilk iki ayının sonuçlarını 22 Aralık’ta paylaştı. 594 projeye 85.077 rapor gönderildi ve 21.337 sorun yamalandı. Şirket aynı gün tarayıcının yeni sürümünü ve bakımcılar için yeni ayarları da duyurdu.

## Ne oldu

OSS Scanner Ekim’de, kritik açık kaynak projeler için isteğe bağlı ve ücretsiz bir hizmet olarak başladı. Her rapor bir yeniden üretme adımı ve önerilen bir yama içeriyor. Anthropic’in açıkladığı rakamlar:

| Gösterge | Değer |
|---|---|
| Kayıtlı proje | 594 |
| Gönderilen rapor (15 Aralık) | 85.077 |
| Yamalanan sorun | 21.337 (%25) |
| Yüksek/kritik rapor | 12.253 |
| Yamalanan yüksek/kritik | 4.378 (%36) |
| Ortanca düzeltme süresi | 6,6 gün (yüksek/kritik: 4,7 gün) |

Raporların yüzde 84’ünde ikinci bir ajanın kontrol ettiği en az bir yama vardı. Bakımcılar bu yamaları yüzde 17 oranında olduğu gibi, yüzde 49 oranında hafif değiştirerek kullandı; yüzde 34’ünde ise baştan yazdı. Dış uzmanların incelediği 100 yüksek/kritik bulgudan 99’u bildirim çıtasını geçti. Yeni tarayıcı sürümü aynı kod üzerinde ilk sürümün 369 bulgusuna karşılık 734 bulgu çıkarıyor. İki aylık API maliyeti 8,7 milyon dolar oldu; rapor başına yaklaşık 79 dolar.

## Bakımcılar için yenilikler

- Raporlar artık özel GitHub Security Advisory olarak gelebiliyor.
- Bağımlılık riskleri için bildirim (şimdilik vaka bazında).
- Projeye özel rapor ve yama yönergeleri, minimum önem eşiği.
- Bu ayarlar, `anthropics/oss-scanner` deposundaki projenin `project.yaml` dosyasına pull request açılarak etkinleştiriliyor.

## Eleştiriler ve sınırlar

Unite.AI, yama oranlarının önceki manuel programla karşılaştırılmasının tarayıcının etkisini tam ayırmadığını not ediyor; hizmete katılan bakımcılar zaten daha hızlı davranıyor olabilir. Bakımcılar bazı önem derecelerinin abartılı, raporların uzun ve ilk partilerin küçük gönüllü ekipler için fazla büyük olduğundan şikâyet etti. Anthropic de Claude’un yamalamayı henüz tamamen otomatikleştiremediğini kabul ediyor.

## Neden önemli

Türkiye’deki yazılım ekiplerinin büyük kısmı, bakımı birkaç gönüllüye kalmış açık kaynak paketlere bağımlı. Bu paketlerde açıkların daha hızlı kapanması doğrudan herkesin tedarik zinciri güvenliğini etkiliyor. Ama aynı yetenek saldırganların elinde de var; bu yüzden bakımcıların gelen rapor yükünü yönetebilmesi asıl darboğaz.

## Benim yorumum

En dikkatimi çeken rakam, yamaların yalnızca yüzde 17’sinin olduğu gibi kullanılması. Bu, ajanın işi bitirmediğini ama iyi bir başlangıç noktası verdiğini gösteriyor; değişikliğin sahibi yine bir insan olmak zorunda. Bakımcıların şikâyet ettiği rapor hacmi bence önemli bir uyarı: hata bulmak artık ucuz, ama onu okuyup karar verecek insan zamanı ucuzlamadı. Önem eşiği ve GitHub entegrasyonu bu yüzden doğru yönde adımlar.
