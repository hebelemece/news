---
title: "GitHub CLI 2.108: iki güvenlik düzeltmesi, girişte süresi dolan token"
description: "GitHub, 16 Aralık’ta yayımlanan gh 2.108 sürümünde iki güvenlik açığını kapattı ve yeni girişlerde süresi dolan tokenları varsayılan yaptı. Eski tokenı betiklerde kullananların dikkat etmesi gerekiyor."
ref: gh-cli-2-108-expiring-tokens
category: dev
date: 2026-12-18 07:00:00 +0300
image: /assets/og/gh-cli-2-108-expiring-tokens-tr.png
tldr: "gh’yi 2.108’e güncelleyin; yeniden giriş yaparsanız eski token iptal olur ve onu kullanan betikler bozulabilir."
points:
  - "gh 2.108.0, 16 Aralık’ta yayımlandı; GitHub kullanıcıların “en kısa sürede” güncellemesini istiyor."
  - "Düzeltilen açıklar gh codespace cp ve gh extension upgrade komutlarında."
  - "Tarayıcı veya cihaz akışıyla yapılan yeni gh auth login girişleri artık kendini yenileyen kısa ömürlü token alıyor."
  - "GH_TOKEN, GITHUB_TOKEN ve --with-token ile verilen tokenlar etkilenmiyor."
sources:
  - name: GitHub Changelog
    title: "GitHub CLI: Expiring tokens by default for new sign-ins"
    url: https://blog.github.com/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/
  - name: GitHub (cli/cli)
    title: "Expiring tokens are becoming the default for gh auth login [December 2026]"
    url: https://github.com/cli/cli/issues/15361
  - name: GitHub (cli/cli)
    title: "GitHub CLI v2.108.0"
    url: https://github.com/cli/cli/releases/tag/v2.108.0
  - name: DevFeed
    title: "GitHub CLI 2.108.0"
    url: https://devfeed.tech/articles/github-cli-2-108-0-187318
---

GitHub’ın komut satırı aracı gh, 16 Aralık’ta 2.108 sürümüne geçti. Sürüm iki güvenlik açığını kapatıyor ve oturum açmanın varsayılan davranışını değiştiriyor: Yeni girişler artık süresi dolan, kendini yenileyen tokenlarla yapılıyor. Neredeyse her geliştiricinin makinesinde olan bir araç için bu küçük ama sessizce iş bozabilecek bir değişiklik.

## Ne oldu

**Güvenlik düzeltmeleri.** İki açık kapatıldı:

- `gh codespace cp` komutunda “-” ile başlayan bir yerel dosya adı scp seçeneği gibi yorumlanabiliyordu (GHSA-jxhj-jfw3-9f2v).
- `gh extension upgrade` komutunda, bir betik eklentisine konan bir manifest, güncellemeyi kurulu başka bir eklentiye yönlendirebiliyordu (GHSA-pm92-hqc9-6v6p).

Sürüm notları kullanıcılara 2.108.0’a “en kısa sürede” geçmelerini öneriyor. Açıklar için CVE numarası ya da önem puanı yayımlanmadı.

**Süresi dolan tokenlar.** Tarayıcı veya cihaz akışıyla `gh auth login` yaptığınızda artık kısa ömürlü bir erişim tokenı alıyorsunuz; gh bu tokenı arka planda yeniliyor. Değişiklik github.com, ghe.com ve GitHub Enterprise Server 3.23 ve sonrasında geçerli. Daha eski GHES sürümleri eski tip tokena düşüyor. GitHub token ömrünü açıklamadı.

## Ne yapmalı

- Mevcut oturumlar değişmiyor. GitHub yeni modele geçmek için `gh auth logout` ve ardından `gh auth login` öneriyor. Ama çıkış yapmak eski tokenı **iptal ediyor**. O tokenı bir betiğe ya da CI sırrına kopyaladıysanız orası çalışmayı bırakır.
- Betiklerde tokenı saklamak yerine her seferinde `gh auth token` ile alın.
- Git için `gh auth setup-git` kullanın ve Git 2.46 veya üstünde olun; aksi halde HTTPS ile push, girişten birkaç saat sonra hata verebilir.
- İstemiyorsanız `gh auth login --no-expiring` veya `gh config set expiring_credentials disabled` ile eski davranışa dönebilirsiniz.
- `GH_TOKEN`, `GITHUB_TOKEN` ortam değişkenleri ve `--with-token` ile verilen tokenlar etkilenmiyor; GitHub Actions iş akışlarınız olduğu gibi çalışır.

## Neden önemli

Uzun ömürlü tokenlar sızıntılarda en sık çalınan şeylerden biri. Bir dizüstü bilgisayardan ya da yanlışlıkla commit edilen bir dosyadan çıkan token, aylarca işe yarayabiliyor. Kısa ömürlü token bu zararı saatlerle sınırlıyor. Değişiklik, son aylarda geliştirici araçlarını hedef alan saldırıların arttığı bir dönemde geliyor.

## Benim yorumum

Doğru bir varsayılan, ama geçişi sessizce yapmayın. Ben önce `grep` ile depolarda ve CI ayarlarında `gho_` ile başlayan kopyalanmış tokenları arardım, sonra çıkış yapardım. Yapay zekâ ajanlarına gh erişimi verenler için bu ayrıca iyi bir haber: Ajanın gördüğü token birkaç saat sonra değersizleşiyor. Eklenti kullanıyorsanız güncellemeyi bugün yapın.
