---
title: "Ruby 4.1 çıktı: ZJIT üretime hazır, bellek kullanımı yüzde 16 düştü"
description: "Ruby 4.1.0 her yıl olduğu gibi 25 Aralık’ta yayımlandı. ZJIT derleyicisi üretime hazır hale geldi, Rails testinde bellek kullanımı yüzde 16 azaldı ve kuantum sonrası şifreleme standart kütüphaneye girdi."
ref: ruby-4-1-released
category: dev
date: 2026-12-26 07:00:00 +0300
image: /assets/og/ruby-4-1-released-tr.png
tldr: "Ruby 4.1.0, üretime hazır ZJIT, yüzde 16 daha az bellek, kuantum sonrası şifreleme ve resmî Windows paketleriyle 25 Aralık’ta yayımlandı."
points:
  - "ZJIT artık `--zjit` ile üretimde kullanılabiliyor; derlemek için Rust 1.85.0 veya üstü gerekiyor."
  - "railsbench testinde bellek kullanımı 96 MB’a indi: Ruby 4.0’a göre yüzde 16 daha az, 3.2’den bu yana en düşük."
  - "ML-KEM, ML-DSA ve SLH-DSA standart kütüphaneye girdi; RubyGems varsayılan olarak ML-DSA-65 ile imzalıyor."
  - "Kırıcı değişiklikler: Regexp nesneleri ve `Symbol#to_s` sonucu donduruldu, `ObjectSpace._id2ref` kaldırıldı."
sources:
  - name: ruby-lang.org
    title: "Ruby 4.1.0 Released"
    url: https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/
  - name: LWN.net
    title: "Ruby 4.1 released"
    url: https://lwn.net/Articles/1116502/
---

Ruby ekibi geleneği bozmadı: yeni sürüm yine Noel günü geldi. 25 Aralık’ta yayımlanan Ruby 4.1.0, bir yıldır geliştirilen ZJIT derleyicisini üretime hazır ilan ediyor ve bellek kullanımını belirgin biçimde düşürüyor. Sürümde kuantum sonrası şifreleme, Windows için resmî paketler ve kodlama ajanlarını düşünen hata ayıklayıcı seçenekleri de var.

## Ne oldu

Resmî duyuruya göre öne çıkan değişiklikler şunlar:

- **ZJIT:** `--zjit` bayrağıyla açılıyor ve artık üretimde kullanılabilir durumda. Derlemek için Rust 1.85.0 veya üstü gerekiyor. Küçük metot ve blokları satır içine alıyor; `super`, blok ve anahtar sözcüklü çağrıları hızlandırıyor. rubybench verilerine göre 49 testin 30’unda YJIT’ten hızlı, ama gerçek uygulamaya benzeyen 16 testte ortalamada yaklaşık yüzde 3 yavaş.
- **Bellek:** railsbench testinde kullanım 96 MB’a düştü. Bu Ruby 4.0’a göre yüzde 16 daha az ve 3.2’den bu yana en düşük değer. Küçük hash’ler 160 bayttan 64 bayta indi.
- **Kuantum sonrası şifreleme:** ML-KEM, ML-DSA ve SLH-DSA standart kütüphanede. RubyGems artık varsayılan olarak ML-DSA-65 ile imzalıyor ve gerekirse RSA’ya dönüyor.
- **Ractor:** Çöp toplama artık her Ractor için ayrı çalışıyor. 16 işçili bir testte süre 8,27 saniyeden 0,96 saniyeye indi, ama Ractor hâlâ deneysel.
- **Windows:** x64 ve arm64 için resmî MSVC paketleri ve YJIT desteği geldi. `sleep(0.001)` yaklaşık 15,6 ms yerine 1,5 ms sürüyor; 260 karakterden uzun yollar ek ayar gerektirmiyor.
- **Ajanlar için hata ayıklama:** `rdbg` aracına `--batch` ve `--break` seçenekleri eklendi.

## Yükseltmeden önce bakılacaklar

Regexp nesneleri artık dondurulmuş geliyor ve `Symbol#to_s` dondurulmuş string döndürüyor; bu dönen değeri değiştiren eski kodu kırabilir. `ObjectSpace._id2ref` kaldırıldı, `ruby2_keywords` 4.4’te kaldırılmak üzere kullanımdan düşürüldü. prism, tsort ve win32-registry bundled gem’e dönüştü; net-ftp ve net-pop artık pakete dahil değil. 20 platformun desteği bırakıldı. LWN de duyuruda bu kırıcı değişikliklerin ayrıntılı listesine dikkat çekiyor.

## Neden önemli

Rails başta olmak üzere Ruby uygulamaları için bellek, sunucu maliyetinin doğrudan kalemi. Yüzde 16’lık düşüş, kod değiştirmeden daha az RAM ile aynı işi yapmak demek. RubyGems’in kuantum sonrası imzaya geçmesi ise büyük paket ekosistemleri arasında erken bir adım.

## Benim yorumum

C#/.NET tarafında çalıştığım için Ruby’yi yakından kullanmıyorum, ama iki şey dikkatimi çekti. Birincisi, hata ayıklayıcıya kodlama ajanları için ayrı seçenekler eklenmesi: dil ekipleri artık kullanıcının sadece insan olmadığını kabul ediyor. İkincisi, paket imzasında kuantum sonrası algoritmaya varsayılan olarak geçilmesi; NuGet ve npm’in de bu yola ne zaman gireceğini merak ediyorum. Üretimde Ruby kullananlara tavsiyem, ZJIT’i hemen açmak yerine önce kendi iş yüklerinde YJIT ile karşılaştırmaları.
