---
title: "NemesIIS saldırısı: yapay zekâlı hackerlar NASA’ya ve onlarca kuruma girdi"
description: "Reuters’a göre yapay zekâ araçları kullanan saldırganlar, NemesIIS açığıyla NASA, ABD Enerji Bakanlığı ve onlarca kurumun sunucularına girdi. Zararın boyutu bilinmiyor."
ref: nemesiis-us-agencies
category: security
date: 2026-12-16 07:00:00 +0300
image: /assets/og/nemesiis-us-agencies-tr.png
tldr: "NemesIIS saldırganları 13 saatten kısa sürede 81 ABD kamu sunucusuna ulaştı; fidye yazılımları da devreye girdi."
points:
  - "Infrawatch, 9–10 Aralık’ta 13 saatten kısa sürede 65 kuruma ait 81 ABD kamu sunucusuna web kabuğu yerleştirildiğini saydı."
  - "NASA, Enerji Bakanlığı ve Patent Ofisi, saldırganların internette açık unuttuğu kayıtlarda geçiyor."
  - "Reuters sızmaların ne kadar ciddi olduğunu belirleyemedi; kurbanların çoğu eyalet ve yerel kurum."
  - "8 ve 10 Aralık tarihli iki ayrı güncelleme ve yeni ASP.NET makine anahtarları gerekiyor."
sources:
  - name: SQ Magazine
    title: "NASA, Energy Department Hit in AI-Driven IIS Hacks"
    url: https://sqmagazine.co.uk/ai-hackers-target-nasa-us-agencies/
  - name: Clash Report
    title: "AI Hacking Wave Hits NASA, Energy Dept via Microsoft IIS Flaw"
    url: https://clashreport.com/world/articles/ai-hacking-nasa-energy-agencies-iis-flaw-wr5e7tl2dk
  - name: Observatorio Blockchain
    title: "NemesIIS escalates to ransomware and puts IIS security at risk"
    url: https://observatorioblockchain.com/en/cybersecurity/nemesiis-ransomware-iis-net-mallox/
---

13 Aralık’ta [toplu saldırı altındaki ASP.NET açığı NemesIIS’i](/tr/2026/12/13/nemesiis-aspnet-iis-acigi/) yazmıştık. Şimdi isimler belli oluyor. Reuters’ın incelediği verilere göre yapay zekâ araçları kullanan saldırganlar NASA’nın, ABD Enerji Bakanlığı’nın, Patent Ofisi’nin ve 80’e yakın başka kamu kurumunun sunucularına ulaştı.

## Ne oldu

Saldırganlar kendi hataları yüzünden fark edildi: Çalışma dosyalarını internette açık bıraktılar. Güvenlik şirketleri SocRadar, Hudson Rock ve Infrawatch bu dosyalara rastladı, Reuters da kayıtları inceledi. Kayıtlarda kurbanlar tek tek yazıyor ve yapay zekâ araçlarının her birinde nasıl yardım ettiği görünüyor.

Infrawatch, 65 kuruma ait 81 ABD kamu sunucusunda web kabuğu, yani saldırgana uzaktan erişim veren küçük programlar saydı. Hepsi 9 ve 10 Aralık’ta, 13 saatten kısa sürede yerleştirildi; Microsoft’un yaması 8 Aralık’ta çıkmıştı. 31 sunucuda saldırgan tam kontrol sağladı.

NASA’da çalınmış kimlik bilgileri ve posta kutusu dosyaları görünüyor. Enerji Bakanlığı durumu değerlendirdiğini ve sistemlerini güvenceye aldığını söylüyor. NASA bu tür haberlere genelde yorum yapmadığını belirtti, FBI yorum yapmadı.

## Belirsiz olanlar

- **Zararın boyutu.** Reuters sızmaların ciddiyetini belirleyemedi. Sayılar bağımsız denetimden değil, saldırganların kayıtlarından geliyor.
- **Kimin yaptığı.** Infrawatch, Çince konuşan birinin neredeyse kesin olarak ARTEX adlı yapay zekâ saldırı aracını kullandığını söylüyor. SocRadar da düşük-orta güvenle bu yönde. Hudson Rock ise dosyaların bunu kanıtlamadığını belirtiyor.
- **Yapay zekânın ne kadar kendi başına çalıştığı.** Dosyalar insansız çalıştığını da göstermiyor.

Bu arada fidye yazılımı grupları da açığı kullanmaya başladı. Cynet 9 Aralık’ta saldırıya uğrayan bir sunucuda Mallox’u belgeledi, Sophos başka ailelerle iki olay bildirdi.

## Ne yapmalı

1. **İki güncellemeyi de kurun:** CVE-2026-142748 için 8 Aralık tarihli .NET Framework, CVE-2026-105519 için 10 Aralık tarihli Windows güncellemesi. Biri diğerini içermiyor. Sonra sunucuyu yeniden başlatın.
2. **ASP.NET makine anahtarlarını** çiftlikteki her sunucuda değiştirin. Saldırganlar onları bellekten okuyor; çalınan anahtar yamadan sonra da çalışıyor.
3. **İz arayın:** IIS günlükleri, web klasörlerindeki yabancı dosyalar ve `w3wp.exe`’nin başlattığı komut satırları.
4. **Windows Server 2012 ve 2012 R2** için Cynet’e göre resmî yama yok. Bu makineleri VPN ya da izin listesi arkasına alın.

## Neden önemli

Buradaki asıl sayı 13 saat. Pek çok kurum yamayı haftalarla planlıyor; bu kampanya ise düzeltmeden sonraki iki gün içinde bitti. Infrawatch yamadan üç gün sonra bile internete açık, klasik ASP.NET çalıştıran yaklaşık 510 bin IIS sunucusu görüyordu.

## Benim yorumum

Meslek hayatım bu açığın yaşadığı platformda geçti ve eski .NET Framework uygulamalarına nasıl davranıldığını biliyorum: Çalışıyor, o zaman kimse dokunmasın. Saldırganın günlere ihtiyacı varken bu alışkanlık idare ediyordu. Aramayı ve yazmayı artık yazılım yapıyorsa bakım takvimi de değişmeli. Ben tek bir listeyle başlardım: İnternete açık hangi IIS sunucularımız var ve her birinden kim sorumlu?
