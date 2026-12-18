---
title: "Mistral 5 Flash ve Nano çıktı: Nvidia ile eğitilen açık ağırlıklı modeller"
description: "Mistral, 17 Aralık’ta indirilebilir ağırlıklı Mistral 5 Flash ve Nano önizleme modellerini yayımladı. Avrupa’nın açık model alanındaki Çin üstünlüğüne cevabı; lisansında büyük şirketler için bir şart var."
ref: mistral-5-flash-nano
category: ai
date: 2026-12-18 07:00:00 +0300
image: /assets/og/mistral-5-flash-nano-tr.png
tldr: "Mistral’in yeni Nano modeli tek bir H100’de çalışıyor; yıllık geliri 1 milyar doları aşan şirketler ise ayrı anlaşma yapmak zorunda."
points:
  - "Flash toplam yaklaşık 422 milyar parametreli, her istekte 24 milyarı çalışıyor; Nano 95 milyar toplam, yaklaşık 6,7 milyar aktif."
  - "İki model de metin ve görsel alıyor, 1 milyon token bağlamı destekliyor."
  - "Fiyat milyon token başına Flash’ta 0,21 / 0,60 dolar, Nano’da 0,105 / 0,30 dolar (girdi / çıktı)."
  - "Lisans değiştirilmiş MIT: yıllık geliri 1 milyar doları aşan şirketler kendi sunucusunda çalıştırmak için bile ayrı anlaşma yapmalı."
sources:
  - name: TechCrunch
    title: "Mistral takes aim at China’s open AI dominance with two new models"
    url: https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/
  - name: Trending Topics
    title: "Mistral 5 Builds on Nvidia to Beat China’s Open-Weight Models"
    url: https://www.trendingtopics.eu/mistral-5-nvidia-china-open-weight-models/
  - name: i10x News
    title: "Mistral 5 Flash costs 70% less than Large 4, with a $1B license catch"
    url: https://i10x.ai/news/mistral-5-flash-nano-price-license-benchmarks-open-weights
---

Fransız yapay zekâ şirketi Mistral, 17 Aralık’ta Mistral 5 ailesinin ilk iki modelini yayımladı: Flash ve Nano. İkisi de ağırlıkları indirilebilen “açık ağırlıklı” önizleme modeller. Mistral bu modellerle, son iki yılda Çinli şirketlerin hâkim olduğu açık model alanında Avrupa’yı yeniden oyuna sokmak istiyor.

## Ne oldu

İki model de “uzmanlar karışımı” (mixture-of-experts) mimarisinde. Yani modelin tamamı büyük, ama her istekte yalnızca bir kısmı çalışıyor:

| Model | Toplam parametre | Aktif parametre | Donanım |
|---|---|---|---|
| Flash | ~422 milyar | 24 milyar | 8×H100 veya 2×B200 |
| Nano | 95 milyar | ~6,7 milyar | Tek H100 |

İkisi de metin ve görsel alıyor, 1 milyon tokenlık bağlamı destekliyor. Mistral’in API fiyatı milyon token başına Flash için 0,21 dolar girdi, 0,60 dolar çıktı; Nano için bunun yarısı.

Bunlar Mistral’in Nvidia ile birlikte sıfırdan ön eğittiği ilk modeller. Flash yaklaşık 30 trilyon token üzerinde eğitildi; bu verinin yaklaşık yüzde 9’u Nvidia’dan geldi. Nvidia CEO’su Jensen Huang açık modelleri yeniliğin “can damarı” diye niteledi.

## Ne kadar iyi

Burada kaynaklar aynı şeyi söylemiyor. Mistral’in paylaştığı Artificial Analysis puanlarında Flash, DeepSeek V4.1 Flash ile neredeyse başa baş (40,4’e karşı 40,6). Kodlama ajanı ölçümünde ise geride (43,1’e karşı 49). TechCrunch, Flash’ın Kimi K3.1’in gerisinde kaldığını yazıyor. Bazı başlıklar “Çin’i geçti” dese de rakamlar bunu desteklemiyor; bizim okumamız “yakaladı, geçmedi” yönünde. Bağımsız testler henüz yok; model kartları dış güvenlik testlerinin sürdüğünü belirtiyor.

## Lisans ayrıntısı

Lisans değiştirilmiş bir MIT. Yıllık geliri 1 milyar doları aşan şirketler, modeli kendi sunucularında çalıştırmak ya da hizmet olarak sunmak için bile Mistral’le ayrı anlaşma yapmak zorunda. Türkiye’de büyük bankalar, telekom ve perakende şirketleri bu sınırın üstünde.

## Neden önemli

Açık ağırlıklı modeller, verisini dışarı çıkarmak istemeyen şirketlerin tek gerçekçi seçeneği. Bu alanda son dönemde DeepSeek, Qwen ve Kimi öndeydi. Avrupa merkezli, tek GPU’da çalışan ve ucuz bir model, özellikle KVKK ve veri yerelliği kaygısı olan ekipler için listeye girer. Mistral modellerin yaklaşık 50 dili desteklediğini söylüyor; Türkçenin bunlar arasında olup olmadığını doğrulayamadık.

## Benim yorumum

Nano’nun tek H100’e sığması, kâğıt üstündeki puanlardan daha önemli bir haber. Ajan geliştirirken her araç çağrısında dışarıdaki bir API’ye gitmek hem maliyet hem de veri sorusu doğuruyor; yerel ve yeterince iyi bir model bu ikisini birden çözüyor. Ama lisansı dikkatle okumak gerek: “açık” kelimesi büyük bir şirket için “ücretsiz” anlamına gelmiyor. Ben önce Nano’yu kendi iş akışlarımdaki gerçek görevlerle, benchmark’larla değil, kendi küçük test setiyle denemeyi öneririm.
