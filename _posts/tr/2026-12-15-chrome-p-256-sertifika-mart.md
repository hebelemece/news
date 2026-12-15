---
title: "P-256 söylentisi ve gerçek takvim: Chrome 15 Mart’ta bu anahtarlara güvenmeyecek"
description: "Yapay zekânın P-256’yı kırdığı söylentisi kanıtlanmış değil; Bernstein ve Lange dün kanıt istedi. Ama Chrome’un 15 Mart 2027 tarihi kesin ve sitelerin sertifika zincirini kontrol etmesi gerekiyor."
ref: p256-chrome-deadline
category: security
date: 2026-12-15 07:00:00 +0300
image: /assets/og/p256-chrome-deadline-tr.png
tldr: "P-256’nın kırıldığı kanıtlanmadı, ama Chrome 15 Mart 2027’de P-256 CA anahtarlarına güveni bitiriyor."
points:
  - "Chrome, 15 Mart 2027’den itibaren ECDSA P-256 kullanan sertifika otoritesi (CA) anahtarlarına güvenmeyi bırakmayı planlıyor."
  - "Etkilenen sitelerde tam sayfa uyarı çıkacak; kurum içi özel CA’lar kapsam dışı."
  - "Bernstein ve Lange 14 Aralık’ta, söylentinin 2012’de tarif ettikleri pratik olmayan bir makineye benzediğini yazdı."
  - "Aynı gün, 15 Mart’ta, herkese açık TLS sertifikalarının azami ömrü de 100 güne iniyor."
sources:
  - name: Google
    title: "Keeping HTTPS Connections Safe in Chrome"
    url: https://blog.google/security/keeping-https-connections-safe-in-chrome/
  - name: D. J. Bernstein ve T. Lange
    title: "Cube-root attacks"
    url: https://projectbullrun.org/statements/20261214-cuberoot.html
  - name: Schneier on Security
    title: "NSA Urging Rapid Transition to Post-Quantum Cryptography"
    url: https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html
  - name: PostQuantum.com
    title: "Is P-256 Broken? What I'm Hearing and What to Do"
    url: https://postquantum.com/post-quantum/is-p256-broken/
  - name: Evertrust
    title: "Google Chrome Distrusts ECDSA P-256 CAs on March 15, 2027"
    url: https://evertrust.io/blog/chrome-p256-ca-distrust-march-2027/
---

İki haftadır güvenlik dünyasında aynı soru dolaşıyor: Yapay zekâ, internetin en yaygın şifreleme eğrilerinden P-256’yı kırdı mı? Bunu kanıtlayan bir belge yok. Ama söylentiden bağımsız, takvimi belli bir iş var ve site yönetenleri ilgilendiriyor.

## Ne oldu

2 Aralık’ta ABD’nin NSA ve CISA gibi kurumları, yapay zekâ şirketlerinin kullanımdaki bazı şifreleme yöntemlerini etkileyen bulgular bildirdiğini açıkladı. Algoritma adı verilmedi, yakın ve yaygın bir tehdit görülmediği belirtildi. Bruce Schneier, güvendiği bir kaynağın P-256’nın kırıldığını söylediğini, ancak ayrıntıyı bilmediğini yazdı.

Chrome ekibi 3 Aralık’ta tarih verdi: 15 Mart 2027’den itibaren, zincirinde P-256 kullanan bir CA anahtarı bulunan sertifikalara güvenmeyi bırakmayı planlıyor. Bu sitelere girenler tam sayfa uyarı görecek.

Dün de kriptograflar Daniel J. Bernstein ve Tanja Lange devreye girdi. Onlara göre söylenti, 2012’deki makalelerinde anlattıkları saldırı makinesine benziyor. O makineyi kurmak yaklaşık 2^170 işlem gerektirdiği için pratik değil. P-256’ya kefil olmuyorlar; NSA’nın elinde bir şey varsa kanıtını göstermesini istiyorlar.

## Ne yapmalı

1. **Zinciri kontrol edin.** Sorun kendi anahtarınızdan çok, onu imzalayan CA’nın anahtarı. `openssl s_client -connect site.com:443 -showcerts` çıktısındaki ara sertifikalara bakın.
2. **Gerekirse sertifikayı yenileyin.** P-256 kullanmayan (P-384 veya RSA) bir CA zinciri isteyin.
3. **Sunucu anahtarını da taşıyın.** Google bunu öneriyor ama mart tarihi bunun için geçerli değil.
4. **Hibrit anahtar değişimini açın:** X25519MLKEM768.
5. **Yenilemeyi otomatikleştirin.** 15 Mart’ta herkese açık TLS sertifikalarının azami ömrü de 100 güne iniyor.

Yalnızca kurum içinde güvenilen özel CA’lar Chrome’un kararından etkilenmiyor.

## Neden önemli

Söylenti yanlış çıksa bile tarih değişmeyebilir. Basında yer alan, doğrulanmamış bir sayıma göre kasımdaki sertifikaların yaklaşık yüzde 27,5’i P-256 bir CA’ya bağlıydı. Sertifikasını CDN ya da barındırma şirketine bırakanlar da bunu sağlayıcılarına sormalı.

## Benim yorumum

Ben bu haberi “panik” değil “envanter” diye okuyorum. .NET tarafında çalışanlar için bir not: JWT imzalarken kullanılan ES256, P-256 demek. Bugün söküp atmak gerekmiyor, ama nerede kullandığınızı bilmek gerekiyor. Kanıt yayımlansa da yayımlanmasa da, algoritmayı yapılandırmadan değiştirebilen sistemler bu dönemi rahat geçirecek.
