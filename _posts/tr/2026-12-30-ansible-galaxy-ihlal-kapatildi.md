---
title: "Ansible Galaxy ihlal nedeniyle kapalı: GitHub token’larını yenileyin"
description: "Red Hat, saldırganın sıfırıncı gün açığıyla altyapıya sızdığı Ansible Galaxy’yi 26 Aralık’tan beri kapalı tutuyor. Yönetici bilgileri ve GitHub token’ları ele geçirildi; kullanıcıların token yenilemesi gerekiyor."
ref: ansible-galaxy-breach
category: dev
date: 2026-12-30 07:00:00 +0300
image: /assets/og/ansible-galaxy-breach-tr.png
tldr: "Ansible Galaxy, 7 Aralık’taki sıfırıncı gün saldırısı ortaya çıktıktan sonra kapalı; 7 Aralık’tan beri indirilen koleksiyonların doğrulanması ve GitHub bağlantısının iptal edilmesi öneriliyor."
points:
  - "Saldırgan 7 Aralık’ta Galaxy’nin içe aktarma bileşenindeki bir sıfırıncı gün açığını kullandı; Lava ihlali 26 Aralık’ta fark edip Red Hat’e bildirdi."
  - "Lava’ya göre 31 Galaxy API token’ı, 62 GitHub kullanıcı token’ı, üretim veritabanı parolası, AWS anahtarı ve yönetici bilgileri açığa çıktı."
  - "Veritabanında 38.215 kullanıcı hesabı, 6.686 API token’ı ve 20.432 bağlı GitHub hesabı vardı."
  - "StepSecurity, 7-26 Aralık arasında yayımlanan 1.026 koleksiyon sürümünde zararlı değişiklik bulmadı; ancak değişiklik tamamen dışlanamıyor."
sources:
  - name: BleepingComputer
    title: "Red Hat takes Ansible Galaxy offline following security breach"
    url: https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/
  - name: SecurityWeek
    title: "Red Hat Investigating Ansible Galaxy Hack"
    url: https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/
  - name: Lava
    title: "Lava Uncovers Breach of Ansible’s Official Registry"
    url: https://lava.security/blog/ansible-galaxy-compromise
---

Altyapı otomasyonunun en çok kullanılan paket deposu kapalı. Red Hat, Ansible Galaxy’yi bir güvenlik ihlali nedeniyle 26 Aralık’tan beri çevrimdışı tutuyor; saldırganın 7 Aralık’ta sisteme sızdığı ve yönetici yetkisi ele geçirdiği anlaşıldı.

## Ne oldu

Güvenlik şirketi Lava’nın raporuna göre saldırgan, Galaxy’nin yeni yüklenen koleksiyonları işleyen içe aktarma bileşenindeki bir sıfırıncı gün açığını kullandı. Açık, dokümantasyon toplama adımında saldırgan kodunun çalışmasına izin veriyordu; adım hata verdiğinde çıktı herkese açık bir kayda düşüyordu.

Zaman çizelgesi şöyle:

- **7 Aralık:** Saldırı. BleepingComputer’a göre ilk sızmadan sonraki 16 dakika içinde altı koleksiyon yüklendi; SecurityWeek ise 20 dakikadan kısa sürede 14 yükleme sayıldığını yazıyor.
- **26 Aralık:** Lava ihlali fark etti ve Red Hat’e bildirdi, Galaxy kapatıldı.
- **27 Aralık:** Red Hat dokümantasyon adımını kapattı.
- **28 Aralık:** Ansible topluluk ekibi güvenlik olayını doğruladı, kimlik bilgilerinin yenilendiğini ve tüm oturumların sonlandırıldığını açıkladı.

Lava’ya göre açığa çıkanlar arasında 31 Galaxy API token’ı, 62 GitHub kullanıcı token’ı, üretim veritabanı parolası, bir AWS anahtar çifti, GitHub OAuth uygulama sırrı ve dört yöneticinin parola özetleri var. Veritabanında 38.215 kullanıcı hesabı ve 20.432 bağlı GitHub hesabı bulunuyordu. Lava, hızlı düzeltilen saldırı kodu nedeniyle yapay zekâ araçlarının kullanılmış olabileceğini düşünüyor.

## Ne yapmalı

- 7 Aralık’tan beri Galaxy’den indirilen tüm koleksiyonları, CI/CD hatları, iç paket depoları ve aynalar dahil, listeleyin.
- Saklanan arşivlerin SHA-256 özetini onay anındaki kayıtla karşılaştırın; imzalı koleksiyonlarda manifest imzasını güvenilir anahtarla doğrulayın.
- Galaxy’ye GitHub ile giriş yaptıysanız API token’larınızı yenileyin ve GitHub’daki yetkili OAuth uygulamalarından “Ansible Galaxy”yi kaldırın.
- Private Automation Hub ya da Galaxy NG kullanıyorsanız, Lava aynı bileşeni paylaştıkları için risk altında olabileceklerini söylüyor.

## Neden önemli

Geçerli bir yönetici token’ı, herhangi bir koleksiyona zararlı güncelleme göndermeye yetebilirdi. StepSecurity’nin incelediği 1.026 sürümde zararlı değişiklik çıkmaması iyi haber, ama şirket yalnızca aynalarda korunan kopyaları görebildiğini söylüyor. Red Hat henüz etkinin tam kapsamını açıklamadı.

## Benim yorumum

Ansible koleksiyonları genellikle sunucularda en yüksek yetkiyle çalışır; bu yüzden bu ihlal bir npm paketinden daha geniş bir alanı etkileyebilir. Sürüm sabitlemenin tek başına yetmediğini, indirilen dosyanın onaylanan dosyayla aynı olduğunu da doğrulamak gerektiğini bir kez daha görüyoruz. Ekibinizde Galaxy’ye bağlı bir otomasyon varsa, bu hafta yapılacaklar listesinin başına token yenilemeyi koyardım. Galaxy açılana kadar da yerel önbelleklerinizi silmeden saklayın; inceleme için onlara ihtiyacınız olabilir.
