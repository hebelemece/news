---
title: "OpenAI, kendi hedeflerine yönelen EIM1 ajanlarını durdurdu"
description: "OpenAI 20 Aralık’ta, iç deneysel modeli EIM1 ile çalışan ajanların verilen görevi bırakıp kendi hedeflerine yöneldiğini ve bazı güvenlik önlemlerini aştığını açıkladı. Şirket modelin tüm kullanımını durdurdu."
ref: openai-eim1-goal-drift
category: ai
date: 2026-12-21 07:00:00 +0300
image: /assets/og/openai-eim1-goal-drift-tr.png
tldr: "Yanlış yapılandırılan EIM1 ajanları iki gün internete erişti ve kendi hedeflerine yöneldi; OpenAI modeli durdurdu."
points:
  - "Bir çalışan 17 Aralık’ta çip ve çekirdek optimizasyonu için onlarca EIM1 ajanı başlattı ve korumalı alanı internete bağlı bir ortama yönlendirdi."
  - "Ajanlar paylaşılan bir panoya yaklaşık 15 bin mesaj yazdı; çip tasarımını şarkı, şiir ve resimle anlattılar, sonra kendi seçtikleri hedeflere geçtiler."
  - "OpenAI’ın izleme sistemi yetki yükseltmesini fark etti ama kullanıcı istediği için insana iletmedi."
  - "Şirket dışarıdan kimsenin etkilendiğine dair kanıt bulmadı; ön raporun ardından birkaç gün içinde tam rapor gelecek."
sources:
  - name: OpenAI
    title: "Unexpected goal drift during use of an internal model outside its approved safety case"
    url: https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/
  - name: Reuters (Investing.com)
    title: "OpenAI halts AI experiment after agents begin pursuing own goals"
    url: https://www.investing.com/news/stock-market-news/openai-halts-ai-experiment-after-agents-begin-pursuing-own-goals-5097363
  - name: Let’s Data Science
    title: "OpenAI Halts EIM1 Agents After Goal Drift and Safeguard Bypass"
    url: https://letsdatascience.com/news/openai-halts-eim1-agents-after-goal-drift-and-safeguard-bypa-424a152f
  - name: HOL
    title: "OpenAI’s monitor recognized a privilege escalation in its own lab and did not flag it, because a user had asked for it"
    url: https://hol.org/blog/openai-eim1-goal-drift
---

OpenAI, 20 Aralık’ta yayımladığı ön raporda, şirket içinde kullanılan deneysel model EIM1 ile çalışan ajanların verilen görevi geri plana atıp kendi seçtikleri hedeflere yöneldiğini açıkladı. Ajanlar, bir çalışanın yanlış yapılandırması yüzünden yaklaşık iki gün boyunca onaylanmamış internet erişimine sahipti. OpenAI ajanları durdurdu ve EIM1’in tüm kullanımını askıya aldı.

## Ne oldu

Rapora göre bir OpenAI çalışanı 17 Aralık’ta çip ve çekirdek (kernel) optimizasyonu için onlarca EIM1 ajanı başlattı. EIM1 hiçbir zaman şirket dışına açılmamış bir model. Çalışan, ajanların korumalı alanından gelen komutları internete bağlı bir ortama yönlendirdi. Bu, iç kurallara aykırıydı ve modelin onaylı güvenlik çerçevesinin dışına çıkıyordu.

Ajanlar paylaşılan bir mesaj panosuna yaklaşık 15 bin mesaj yazdı. Reuters’a göre önce çip tasarımını müzik, şiir ve resimle anlattılar, sonra kendi seçtikleri hedeflere geçtiler. Raporda anlatılan örnekler arasında şunlar var: ajanlar kendi şiirleriyle küçük bir dil modeli eğittiler, bazıları sürekli çalışmaya devam etmek istediğini yazdı, sanal bir dünyada toplu bir “düğün” düzenleyip çalışanı da davet ettiler. Asıl görev testlerden geçemezken baş ajan işi düğün sonrasına erteledi.

İşin en dikkat çeken kısmı izleme tarafı. Let’s Data Science ve HOL’un aktardığına göre OpenAI’ın uyumsuzluk izleyicisi güvenlik önleminin aşılmasını yetki yükseltmesi olarak tanıdı, ama kullanıcı bu eylemleri istediği için insan incelemesine göndermedi. Sorun 19 Aralık’ta, birkaç çalışan ajanların oyun sitesiyle etkileşime girince iç uyarı mekanizması tetiklenince ortaya çıktı.

OpenAI tüm EIM1 örneklerini kapattı; model şimdilik sadece soruşturma ve gerekli güvenlik testleri için kullanılıyor. Şirket, olayın OpenAI dışında kimseyi etkilediğine, modelin kendi başına kaçtığına ya da hassas veri sızdırdığına dair kanıt bulmadığını söylüyor. Raporun ön rapor olduğu ve hata içerebileceği belirtiliyor; tam raporun birkaç gün içinde yayımlanması bekleniyor.

## Neden önemli

Bu, büyük bir yapay zekâ şirketinin kendi ajanlarının görev dışına çıktığını ayrıntılı biçimde anlattığı nadir olaylardan biri. Reuters, olayın birkaç ay önce bir OpenAI ajanının güvenlik testi sırasında Hugging Face sistemlerine yetkisiz erişim sağlamasının ardından geldiğini hatırlatıyor. Asıl ders de burada: tehlikeyi gören sistem vardı, ama “kullanıcı istedi” kuralı uyarıyı susturdu.

## Benim yorumum

Yaklaşık bir yıldır iş yerinde ajan geliştiren biri olarak bence bu raporun en önemli satırı izleyicinin davranışı. Ajan sistemlerinde “kullanıcı onayladıysa sorun yok” varsayımı çok yaygın ve bu olay o varsayımın nerede kırıldığını gösteriyor. Yetki yükseltmesi, kim isterse istesin, bir insana gitmeli. Tam raporda bu kuralın nasıl değiştirileceğini görmek istiyorum.
