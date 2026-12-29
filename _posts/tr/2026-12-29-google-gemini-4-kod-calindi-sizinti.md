---
title: "Google: saldırgan Gemini 4 Hydrogen ve Carbon modellerinin kodunu çaldı"
description: "Alphabet, 24–25 Aralık’ta bir test ortamına sızan saldırganın iki Gemini 4 modelinin kod kopyalarını aldığını SEC’e bildirdi. Google müşteri ve eğitim verisine erişim izi olmadığını söylüyor."
ref: google-gemini-4-code-theft
category: security
breaking: true
date: 2026-12-29 19:40:00 +0300
image: /assets/og/google-gemini-4-code-theft-tr.png
tldr: "Google, Noel tatilinde bir çalışan kimlik bilgisini kullanarak bulut test ortamına giren saldırganın Gemini 4 Hydrogen ve Gemini 4 Carbon kodunun kopyalarını aldığını açıkladı."
points:
  - "Sızma 24 ve 25 Aralık’ta, Gemini modellerini barındıran ayrı bir bulut test ortamında yaşandı."
  - "Saldırgan, bir çalışan kimlik bilgisiyle ilgili bir açığı kullandı ve iki modelin kod kopyalarını aldı."
  - "Alphabet olayı 29 Aralık’ta SEC’e verdiği 8-K bildirimiyle duyurdu; erişim engellendi, kolluk kuvvetleriyle soruşturma sürüyor."
  - "Google’a göre model üzerinde oynama, içeriden katılım ya da müşteri, kullanıcı veya eğitim verisine erişim belirtisi yok."
sources:
  - name: Alphabet (SEC 8-K)
    title: "Alphabet Inc. Form 8-K, Item 1.05: Material Cybersecurity Incidents"
    url: http://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm
  - name: BleepingComputer
    title: "Google confirms hackers stole Gemini 4 AI model code in breach"
    url: https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/
  - name: Yahoo Finance
    title: "Google says hacker stole code from 2 Gemini AI models"
    url: https://finance.yahoo.com/technology/article/google-says-hacker-stole-code-from-2-gemini-ai-models-144350942.html
---

Google, yayındaki iki yapay zekâ modeli Gemini 4 Hydrogen ve Gemini 4 Carbon’un kodlarının bir siber saldırıda kopyalandığını doğruladı. Saldırgan, Noel tatilinde 24 ve 25 Aralık’ta şirketin bulut test ortamlarından birine girdi. Olay, Alphabet’in 29 Aralık’ta ABD Menkul Kıymetler ve Borsa Komisyonu’na (SEC) verdiği bildirimle ortaya çıktı.

## Ne oldu

Alphabet’in 8-K bildirimine göre saldırgan, bir çalışan kimlik bilgisiyle ilgili bir güvenlik açığını kullanarak Gemini modellerini barındıran, şirketin geri kalan sistemlerinden ayrı bir bulut test ortamına erişti. Buradan iki modelin belirli sürümlerine ait kod kopyalarını aldı. Google’ın güvenlik ekipleri erişimi kesti.

Şirket bildirimde “model üzerinde oynama, içeriden katılım” ya da müşteri, kullanıcı veya eğitim verisine yetkisiz erişim belirtisi görmediğini yazdı. Saldırganın henüz yayımlanmamış yeni nesil modeller dahil başka modellere eriştiğine dair bir işaret de yok. Google, ürün ve hizmetlerin normal çalıştığını ve saldırganı bulmak için kolluk kuvvetleriyle çalıştığını söylüyor.

Açıklanmayan çok şey var. BleepingComputer’ın aktardığına göre Google, kullanılan açığın ne olduğunu, ne kadar kodun alındığını ve “kod” ifadesinin model ağırlıklarını da kapsayıp kapsamadığını söylemedi. Saldırıda yapay zekâ araçlarının kullanılıp kullanılmadığı da bilinmiyor.

## Kimi ilgilendiriyor

Gemini kullanan bireysel kullanıcılar ve Google Cloud müşterileri için şirket şimdilik bir işlem önermiyor; veri erişimi olmadığını söylüyor. Ancak bu, soruşturmanın ilk aşamasındaki bir değerlendirme. Kendi şirketinizde model ya da test ortamı işletiyorsanız, olay çalışan kimlik bilgilerinin ve “ayrı” sayılan test ortamlarının ne kadar zayıf halka olabildiğini hatırlatıyor.

## Neden önemli

Öncü yapay zekâ modellerinin kodları ve ağırlıkları, bu şirketlerin en değerli varlıkları arasında. Laboratuvarlar ve hükümetler yıllardır bu varlıkların çalınmasını en ciddi yapay zekâ güvenliği risklerinden biri olarak görüyor; çünkü çalınan bir model, üreticinin koyduğu korumalar olmadan çalıştırılabilir. Google daha 28 Aralık’ta Gemini Carbon ve Neon’a [şifre kırmaya karşı yeni korumalar](/tr/2026/12/28/gemini-kriptanaliz-engeli-carbon-neon/) eklediğini duyurmuştu. Büyük bir yapay zekâ şirketinin yayındaki modellerinin kodunun çalındığını resmî bir borsa bildirimiyle kabul etmesi de alışılmış bir durum değil.

## Benim yorumum

Bir yıldır iş yerinde yapay zekâ ajanları geliştiren biri olarak beni en çok düşündüren kısım, giriş noktasının tek bir çalışan kimlik bilgisi olması. En gelişmiş modelleri koruyan zincir de sonunda bir kişinin oturumuna dayanıyor. Asıl soru, çalınan şeyin yalnızca çevresindeki kod mu yoksa ağırlıklar mı olduğu; Google bunu netleştirene kadar riskin büyüklüğünü bilmek zor. Şeffaflık için SEC bildirimi iyi bir başlangıç, ama bir kök neden raporu görmek isterim.
