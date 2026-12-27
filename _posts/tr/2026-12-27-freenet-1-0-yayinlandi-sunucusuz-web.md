---
title: "Freenet 1.0 yayınlandı: sunucusuz uygulamalar için uyumluluk sözü"
description: "Ian Clarke’ın yeniden tasarladığı Freenet, 25 Aralık’ta 1.0 sürümüne ulaştı. WebAssembly sözleşmeleriyle çalışan eşler arası ağ, geliştiricilere bundan sonra uygulamalarının bozulmayacağı sözünü veriyor."
ref: freenet-1-0-released
category: dev
date: 2026-12-27 07:00:00 +0300
image: /assets/og/freenet-1-0-released-tr.png
tldr: "Freenet 1.0, sunucu olmadan çalışan web uygulamaları için eşler arası bir platform; 180’den fazla uygulama var ama anonimlik yok ve bazı güvenlik işleri bitmedi."
points:
  - "Freenet 1.0, 25 Aralık’ta 16.28 UTC’de yayınlandı; kod 24 Aralık’taki 0.2.181 sürümüyle aynı, değişen yalnızca sürüm numarası."
  - "Uygulama mantığı WebAssembly “sözleşmeleri” ve “delegeleri” olarak yazılıyor; veri, ağdaki düğümlerde dağıtık bir anahtar-değer deposunda tutuluyor."
  - "Atlas dizininde 180’den fazla uygulama listeleniyor; 26 Aralık sabahı panoda 831 düğüm raporlandı."
  - "Yeni Freenet’te yerleşik anonimlik yok; uygulama arayüzünde kimlik doğrulama eksik, kuantum sonrası şifreleme işlerinin 18’inden 4’ü tamam."
sources:
  - name: Freenet
    title: "Freenet 1.0"
    url: https://freenet.org/about/news/freenet-1-0/
  - name: Business Upturn
    title: "Freenet reaches 1.0 with a promise that apps built on it will keep working"
    url: https://businessupturn.com/technology/freenet-reaches-1-0-with-a-promise-that-apps-built-on-it-will-keep-working/
  - name: Cryptopolitan
    title: "Freenet 1.0 launches server-free web alternative with security work unfinished"
    url: https://www.cryptopolitan.com/freenet-1-0-launches-server-free-web-alternative-with-security-work-unfinished/
---

Freenet, 25 Aralık’ta 1.0 sürümüne ulaştı. Kurucusu Ian Clarke’ın “web’in merkeziyetsiz alternatifi” olarak tanımladığı bu eşler arası ağda uygulamalar sunucusuz çalışıyor. Yeni sürüm Hacker News’te 1.300’ü aşkın puanla günün en çok konuşulan geliştirici haberi oldu.

## Ne oldu

Business Upturn’ün aktardığına göre 1.0, 25 Aralık’ta 16.28 UTC’de yayınlandı ve kodu bir gün önceki 0.2.181 sürümüyle aynı. Yani 1.0 yeni bir özellik değil, geliştiricilere verilen bir uyumluluk sözü: bu platform üzerine yazılan uygulamalar sonraki sürümlerde bozulmayacak. Ağ, bir yıldır canlı olarak çalışıyordu.

Clarke, ilk Freenet’i 1999’da anonim yayın sistemi olarak başlatmıştı. Java ile yazılan o ağ Mart 2023’te Hyphanet adını aldı; 2019’dan beri yeniden tasarlanan ve önce Locutus adıyla bilinen bugünkü sistem Freenet adını devraldı. İkisi birbiriyle uyumlu değil.

## Nasıl çalışıyor

- Ağ, yazılımı çalıştıran bilgisayarlardan, yani düğümlerden oluşan küresel bir anahtar-değer deposu.
- Anahtarlar WebAssembly kodu. Geliştirici, paylaşılan verinin nasıl değişeceğini “sözleşme” ve “delege” olarak yazıyor; eşler kopyalarını bu kurallara göre uzlaştırıyor.
- Tüm ağın güncelleme sırası üzerinde anlaşması gerekmediği için bir blokzincir değil.
- Rust ile yazılan çekirdek Windows, macOS ve Linux’ta çalışıyor; mobil uygulama henüz yok. Kendi düğümünü kurmak istemeyenler projenin barındırdığı ağ geçidini kullanabiliyor, ama bu durumda güvenilmesi gereken bir sunucu yeniden devreye giriyor.

Atlas dizininde grup sohbeti River, forum uygulaması Fora, mikroblog Freebird, şifreli dosya aktarımı FreeHole ve FreeChess dahil 180’den fazla uygulama ve site listeleniyor.

## Eksikler

Yeni Freenet’te yerleşik anonimlik yok ve belgeler buna güvenilmemesi gerektiğini açıkça söylüyor. Cryptopolitan’a göre uygulama arayüzünde kimlik doğrulama olmadığı için aynı bilgisayardaki başka bir yazılım bir Freenet uygulamasını taklit edebiliyor. Kuantum sonrası şifrelemeye geçiş için açılan 18 görevden 4’ü tamamlandı. Kasımda bildirilen ve aynı yerel ağdaki cihazların özel anahtar çalmasına izin veren açık 0.2.121’de kapatıldı.

## Neden önemli

Bulut altyapısı birkaç büyük sağlayıcıda toplanmışken, sunucusuz ve kapatılamayan bir uygulama platformu fikri yeniden ilgi görüyor. 1.0 sözü, deneysel bir projeyi üzerine bir şey inşa edilebilecek bir platforma çevirmeye yönelik ilk adım.

## Benim yorumum

Yıllarca sunucu tarafı yazan biri olarak “sunucu yok” fikri bana hem çekici hem de şüpheli geliyor: durumu nerede tuttuğunuzu ve çakışmaları nasıl çözdüğünüzü bilmeden hiçbir mimari gerçekten anlaşılamaz. Freenet’in burada WebAssembly sözleşmeleriyle net bir model sunması güzel. Ama kimlik doğrulama eksikliği ve tamamlanmamış güvenlik işleri, bunun bugün hassas veri için değil, deneme ve öğrenme için uygun olduğunu gösteriyor. Hafta sonu kurcalamak için iyi bir proje.
