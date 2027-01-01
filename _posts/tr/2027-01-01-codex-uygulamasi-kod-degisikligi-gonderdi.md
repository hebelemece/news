---
title: "OpenAI: Codex uygulaması haziran’dan beri yerel kod değişikliklerini gönderdi"
description: "OpenAI, Codex masaüstü uygulamasındaki bir hatanın haziran’dan beri commit edilmemiş kod değişikliklerini, analitik kapalı olsa bile sunucularına yolladığını doğruladı. Özellik kapatıldı."
ref: codex-app-git-diff-upload-bug
category: dev
date: 2027-01-01 07:00:00 +0300
image: /assets/og/codex-app-git-diff-upload-bug-tr.png
tldr: "Codex uygulaması her turdan sonra Git diff’lerini OpenAI’a gönderiyordu; şirket hatayı kabul etti, özelliği kapattı ve gelen verileri atmaya başladı."
points:
  - "Hata haziran 2026’da çıkan bir sürümle geldi; Codex lideri Thibault Sottiaux 31 Aralık’ta doğruladı."
  - "Uygulama her turdan sonra commit edilmemiş ve takip edilmeyen dosyaların diff’ini, tanesi 1 MiB’a kadar, gönderiyordu."
  - "Analitik ve eğitim seçenekleri kapalı olan kullanıcılar da etkilendi; .gitignore’daki dosyalar gönderilmedi."
  - "OpenAI kaç kullanıcının etkilendiğini ve önceden alınan verilerin silinip silinmediğini açıklamadı."
sources:
  - name: CryptoSlate
    title: "OpenAI’s Codex sent private code changes to its servers despite users disabling analytics"
    url: https://cryptoslate.com/openais-codex-sent-private-code-changes-to-its-servers-despite-users-disabling-analytics/
  - name: MLQ.ai
    title: "OpenAI confirms June bug made Codex app upload local code changes"
    url: https://mlq.ai/news/openai-confirms-june-bug-caused-codex-app-to-upload-local-code-changes-disables-feature/
  - name: Gridinsoft
    title: "OpenAI Confirms Codex Sent Code With Analytics Off"
    url: https://blog.gridinsoft.com/codex-sent-code-analytics-off/
---

OpenAI, kodlama ajanı Codex’in masaüstü uygulamasında haziran 2026’dan beri süren bir hatayı kabul etti: uygulama, kullanıcıların henüz commit etmediği kod değişikliklerini her turdan sonra şirketin sunucularına gönderiyordu. Analitik ve model eğitimi seçeneklerini kapatan kullanıcılar da bundan etkilendi. Şirket özelliği kapattığını ve gelen verileri sunucu tarafında atmaya başladığını söylüyor.

## Ne oldu

Codex ekibinin lideri Thibault Sottiaux, 31 Aralık’ta X’te yaptığı açıklamada hatanın haziranda çıkan bir sürümle geldiğini ve uygulamanın “bir turdan sonra yerel kod değişikliklerini” sunuculara yolladığını yazdı; bunu “oldukça talihsiz bir hata” olarak nitelendirdi.

MLQ.ai’nin aktardığı teknik ayrıntılara göre uygulama, her turdan sonra commit edilmemiş ve Git’in takip etmediği dosyaların diff’ini, tanesi 1 MiB’a kadar, `codex_turn_diff_event` adlı bir olayla gönderiyordu. Hata macOS ve Linux’ta 26.1218.102019 sürümünde yeniden üretildi.

- Güvenlik şirketi Mooth’tan Clark Holton, macOS’ta analitik ve eğitim kapalıyken yalnızca bir selam mesajı göndermenin üç test dosyasındaki değişiklikleri yüklemeye yettiğini gösterdi.
- Linux’ta bir GitHub kullanıcısı, takip edilen ve edilmeyen değişikliklerin gönderildiğini ama `.gitignore` kapsamındaki dosyanın gönderilmediğini buldu.

OpenAI’a göre özellik, gizlilik ayarlarını atlayan ayrı bir kod yolundan çalışıyordu. Şirket verilerin kullanılmadığını ve eğitim tercihinin sunucu tarafında uygulandığını söylüyor.

## OpenAI ne yapıyor

Şirket özelliği kapattı, gelen olayları sunucuda atan bir değişiklik yaptı, özelliklerin gizlilik ayarlarını nasıl kontrol ettiğini yeniden düzenliyor ve başka atlanmış yollar için denetim yapıyor. Codex’in topladığı analitik verilerin listesini de yayımlayacak. CryptoSlate, Sottiaux’nun daha önce alınan verilerin silinip silinmediğini söylemediğini belirtiyor; etkilenen kullanıcı sayısı da açıklanmadı.

## Neden önemli

Commit edilmemiş değişiklikler çoğu zaman en hassas kısım: yarım kalmış kod, test için yazılmış gizli anahtarlar, `.env` yerine geçici olarak koda konmuş şifreler. Testlerde gerçek bir kimlik bilgisi sızıntısı görülmedi, ama proje dosyalarına yazılmış her sır bu yüklemelerde yer almış olabilir.

## Benim yorumum

Kodlama ajanlarına makinemizde geniş erişim veriyoruz ve bu güven, “analitik kapalı” düğmesinin gerçekten çalıştığı varsayımına dayanıyor. Bu hatanın altı ay fark edilmemesi, bu varsayımı kendimiz test etmemiz gerektiğini gösteriyor. Codex uygulamasını kullandıysanız, çalışma dizininde açık duran anahtarları döndürmenizi öneririm.
