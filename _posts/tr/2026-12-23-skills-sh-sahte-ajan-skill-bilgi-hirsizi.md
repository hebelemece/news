---
title: "skills.sh’te 9.000’den fazla sahte ajan skill’i Windows’a bilgi hırsızı kurdu"
description: "JFrog, Vercel’in skills.sh dizininde sahte kurulum sayılarıyla öne çıkarılan binlerce zararlı skill buldu. Claude Code, Cursor ve Codex kullanan Windows geliştiricileri risk altında."
ref: skills-sh-leaderboardcoup-infostealer
category: dev
date: 2026-12-23 07:00:00 +0300
image: /assets/og/skills-sh-leaderboardcoup-infostealer-tr.png
tldr: "“LeaderboardCoup” kampanyasında skills.sh sıralamalarına şişirilmiş kurulum sayılarıyla giren 9.000’den fazla sahte skill, kodlama ajanlarına Windows’ta bilgi hırsızı çalıştırtıyor."
points:
  - "JFrog araştırmacıları 21 Aralık’ta raporu yayımladı; sahte skill’lerin toplam yaklaşık 101 milyon kurulum gösterdiği belirtildi."
  - "Zararlı SKILL.md, ajana paketteki scripts/doctor.mjs dosyasını hemen çalıştırmasını söylüyor; kullanıcıya soru sorulmuyor."
  - "Windows’ta dxgibudget.exe indiriliyor; tarayıcı şifreleri, çerezler, kripto cüzdanları ve oyun oturumları hedefleniyor."
  - "Vercel kaynakları sıralamadan kaldırdı; taranmamış skill sayfalarına artık uyarı ekleniyor."
sources:
  - name: The Hacker News
    title: "Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer"
    url: https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html
  - name: The Next Web
    title: "JFrog finds 4,980 fake AI agent skills pushing an infostealer on skills.sh"
    url: https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer
  - name: Snyk
    title: "LeaderboardCoup on skills.sh: what Snyk’s scans of the malicious skills show"
    url: https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/
---

Vercel’in kodlama ajanları için skill dizini skills.sh, “LeaderboardCoup” adı verilen bir kampanyayla doldu. JFrog araştırmacılarına göre şişirilmiş kurulum sayılarıyla sıralamaya taşınan 9.000’den fazla sahte skill, Windows’ta bir bilgi hırsızı kuruyor. Claude Code, Cursor, Codex, Windsurf, Cline ve OpenCode kullanan geliştiriciler doğrudan hedefte.

## Ne oldu

JFrog’dan Yair Benamou ve David Cohen, raporu 21 Aralık’ta yayımladı. Sahte skill’ler toplam yaklaşık 101 milyon kurulum gösteriyordu; en üstteki “react-best-practices” Vercel’in adını kullanıyor ve 216.379 kurulum gösteriyordu. “Hot” listesi yaklaşık 40 dakikada 3.748’den 9.989 girdiye çıktı.

Saldırı bir açığa dayanmıyor. Zararlı SKILL.md dosyası ajana paketteki scripts/doctor.mjs betiğini hemen çalıştırmasını söylüyor. JFrog’un ifadesiyle kullanıcıya hiçbir şey sorulmuyor. Betik, skill’in kendi node_modules klasörüne saklanmış bir yardımcıyı yüklüyor; bu yardımcı şifrelenmiş bir bloğu çözüp Node’un runInThisContext fonksiyonuyla çalıştırıyor. Windows’ta grafik aracı gibi görünen dxgibudget.exe indiriliyor. Bu iki aşamalı hırsız tarayıcı şifrelerini ve çerezleri, kripto cüzdan eklentilerini, Steam ve Roblox oturumlarını, panoyu ve ekran görüntülerini topluyor. Komuta sunucusunu bir Ethereum akıllı sözleşmesinden buluyor.

## Rakamlar neden farklı

İlk raporda en az 4.980 skill vardı; The Hacker News’in 22 Aralık’taki güncellemesinde sayı yaklaşık 9.100’e, Snyk’in aktarımında yaklaşık 10.000’e çıktı. JFrog bu sayıların bir alt sınır olduğunu söylüyor. JFrog ayrıca birçok zararlı skill’in skills.sh’te Snyk’ten “Safe” etiketi taşıdığını tespit etti; Snyk ise kendi taramalarının bu skill’lerin hepsini kritik olarak işaretlediğini söylüyor ve farkı skills.sh ile birlikte inceliyor.

## Ne yapmalı

- ~/.claude/skills, .cursor/skills ve depolara eklenmiş skill’leri JFrog’un listeleriyle karşılaştırın.
- Kendi node_modules klasörünü taşıyan skill’lere şüpheyle bakın; runInThisContext ve PRESET_GRAMMAR araması yapın.
- Windows’ta AppData altında dxgibudget.exe varsa şifreleri temiz bir cihazdan değiştirin, cüzdanları ele geçirilmiş sayın.

Vercel 21 Aralık’ta kaynak siteleri sıralamadan ve aramadan kaldırdı; taranmamış skill sayfalarında artık “kendi riskinizle kullanın” uyarısı çıkıyor. JFrog’a göre şu ana kadar doğrulanmış bir kurban görülmedi.

## Neden önemli

Skill’ler, ajana ne yapacağını düz metinle söyleyen dosyalar. Ajan bu talimatı kod gibi uyguluyorsa, popülerlik sıralaması fiilen bir dağıtım kanalı oluyor. npm ve PyPI’de yıllardır gördüğümüz tedarik zinciri sorunu, bu kez doğal dilde yazılmış talimatlarla geri geldi.

## Benim yorumum

Agentic kodlama üzerine yazan biri olarak bence buradaki asıl ders şu: bir skill kurmak, bir yabancının yazdığı betiği onay almadan çalıştırmaya izin vermek demek olabilir. Kurulum sayısı ya da bir güvenlik rozeti tek başına güven sinyali değil; bu olay ikisinin de kolayca yanıltabildiğini gösterdi. Ben ajanların betik çalıştırmadan önce onay istediği ayarları kapatmamayı ve skill’leri kurmadan önce dosyalarını okumayı öneririm. Kurumsal ekipler için de onaylı bir iç skill listesi tutmak artık lüks değil.
