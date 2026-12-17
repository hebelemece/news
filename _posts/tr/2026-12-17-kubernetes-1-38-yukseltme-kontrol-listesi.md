---
title: "Kubernetes 1.38 çıktı: yükseltmeden önce neye bakmalı"
description: "Kubernetes 1.38, 69 geliştirmeyle 16 Aralık’ta yayımlandı. Sıkılaşan IP kontrolü ve kaldırılan özellik bayrakları yükseltmeyi bozabilir; önce manifestlere ve ayarlara bakın."
ref: kubernetes-1-38
category: dev
date: 2026-12-17 07:00:00 +0300
image: /assets/og/kubernetes-1-38-tr.png
tldr: "Kubernetes 1.38 yayımlandı; can yakabilecek kısımlar sıkı IP kontrolü ve kaldırılan bayraklar."
points:
  - "16 Aralık’ta 69 geliştirmeyle çıktı: 12 kararlı, 28 beta, 29 alfa."
  - "Pod düzeyinde kaynak sınırı artık kararlı ve Pod yeniden oluşturulmadan değiştirilebiliyor."
  - "05.06.07.08 gibi belirsiz IP ve CIDR değerleri artık reddediliyor."
  - "1.35 sürümünün desteği 28 Şubat 2027’de bitiyor."
sources:
  - name: Kubernetes
    title: "Kubernetes v1.38: The Lotus of the Heart"
    url: https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/
  - name: TecAdmin
    title: "Kubernetes 1.38: Release Date, Changes & New Features"
    url: https://tecadmin.net/kubernetes-1-38-release-date-features/
---

Yılın son Kubernetes sürümü 1.38, 16 Aralık Çarşamba günü yayımlandı. İçinde 69 geliştirme var ama önce okunması gereken, artık neleri kabul etmediği.

## Ne oldu

Proje 12 özelliği kararlı, 28’ini beta, 29’unu alfa olarak sundu. Çoğu ekibin fark edeceği kararlı değişiklikler şunlar:

- **Pod düzeyinde kaynaklar:** Bir Pod’un tamamına ortak CPU ve bellek bütçesi verip Pod’u yeniden oluşturmadan değiştirebiliyorsunuz. Linux düğümlerinde varsayılan olarak açık.
- **Daha hafif listeleme:** Küme durumunu izleyen istemciler listeleri artık akış olarak alıyor. Projenin 5.000 düğümlü testinde en yavaş Pod listeleme istekleri 60 saniyeden yaklaşık 30 saniyeye indi.
- **GPU paylaşımı:** Sürücüler bir aygıtın dilimlerini bildirebiliyor, zamanlayıcı da çakışan dilimlerin birlikte dağıtılmasını önlüyor.
- **kuberc:** kubectl kısayolları ve varsayılan bayraklar, küme kimlik bilgilerinden ayrı bir dosyada duruyor.

## Yükseltmeden önce bakılacaklar

| Değişiklik | Ne yapmalı |
|---|---|
| Başında sıfır olan IP’ler (`05.06.07.08`) ve belirsiz aralıklar (`192.12.2.8/24`) reddediliyor | Manifest, Helm chart ve betiklerde arayın |
| `NodeSwap`, `DynamicResourceAllocation` gibi eski özellik bayrakları kalktı | Bayraklardan ve ayar dosyalarından silin, yoksa bileşen açılmayabilir |
| `metrics.k8s.io/v1alpha1` kaldırıldı | `metrics.k8s.io/v1` sürümüne geçin |
| kubectl’de WebSocket’i kapatan iki ortam değişkeni artık çalışmıyor | Vekil sunucunuzun WebSocket’e izin verdiğinden emin olun |
| cgroup v2 ve `LimitedSwap` ile, bellek isteği sınırına eşit olan Pod takas alanı almıyor | Takasa güvenen iş yüklerini kontrol edin |

Eski tarzda IP taşıyan nesneler, biri onları güncelleyene kadar çalışmayı sürdürüyor. Sorunun gözden kaçması bu yüzden kolay: Yükseltme sorunsuz görünüyor, haftalar sonra sıradan bir dağıtım patlıyor. API sunucusu bu değerler için bir süredir uyarı yazıyordu; işe günlüklerden başlayabilirsiniz.

Bir de güvenlik notu var. kubelet artık sertifika anahtar türünü seçebiliyor. Proje, NSA’nın bu ayki uyarısını gösterip ECDSA P-384’ü öneriyor. [P-256 tartışmasını ve Chrome’un takvimini](/tr/2026/12/15/chrome-p-256-sertifika-mart/) salı günü yazmıştık.

## Neden önemli

Kubernetes her sürümü bir yıldan biraz uzun destekliyor. 1.34’ün desteği ekimde bitti, 1.35 için tarih 28 Şubat 2027. Hâlâ 1.35 kullanıyorsanız geçiş planı ocak ayının işi. Yönetilen servisler yeni sürümü genelde biraz gecikmeyle sunuyor, yani çoğu ekibin temizlik için birkaç haftası var.

## Benim yorumum

Sıkı IP kontrolü bu sürümde en sevdiğim değişiklik, en çok homurdanılacak olan da o. Kimi sistem `05`i 5 diye okuyor, kimisi baştaki sıfırı sekizlik sayı sanıyor. Aynı adresten iki parça farklı şey anlıyorsa bu biçim değil, güvenlik meselesidir. Ben olsam yükseltme takvime girmeden, bu hafta bütün YAML dosyalarında tek bir arama yapardım. Bir saat sürer; başarısız bir dağıtımdan öğrenmekten çok daha ucuz.
