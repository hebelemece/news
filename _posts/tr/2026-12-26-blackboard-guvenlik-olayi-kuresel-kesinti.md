---
title: "Blackboard güvenlik olayı: Öğrenme platformu dünya genelinde kapatıldı"
description: "Blackboard, 26 Aralık’ta bir güvenlik olayını incelerken Blackboard LMS’i dünya genelinde önlem amaçlı kapattı. 70’ten fazla ülkede 980’i aşkın kurum platformu kullanıyor; Belçika’da sınav dönemindeki üniversiteler etkilendi."
ref: blackboard-lms-global-outage
category: security
breaking: true
date: 2026-12-26 19:27:00 +0300
image: /assets/og/blackboard-lms-global-outage-tr.png
tldr: "Blackboard bir güvenlik olayı nedeniyle LMS hizmetini tüm dünyada kapattı; ne olduğu, veri sızıp sızmadığı ve ne zaman açılacağı henüz belli değil."
points:
  - "Durum sayfasındaki “Blackboard LMS Service Interruption - Global” kaydı 26 Aralık 09.47 UTC’de (12.47 TSİ) açıldı; 19.24 TSİ itibarıyla kesinti sürüyordu."
  - "Şirket bir güvenlik olayını incelediğini ve sistemi önlem olarak çevrimdışı tuttuğunu söyledi; saldırı türü, veri erişimi ya da dönüş saati açıklanmadı."
  - "Blackboard’a göre LMS 70’ten fazla ülkede 980’i aşkın kurumda kullanılıyor; SafeAssign ve Ally gibi diğer ürünler çalışır görünüyor."
  - "Belçika’da KU Leuven, Antwerp ve Hasselt üniversiteleri dahil en az yedi kurumun platformu sınav döneminde erişilemez oldu."
sources:
  - name: Blackboard
    title: "Blackboard LMS Service Interruption - Global"
    url: https://status.blackboard.com/incidents/c35ypdd8l8zq
  - name: DataBreaches.net
    title: "Blackboard takes its learning platform offline worldwide over security incident, cutting off universities"
    url: https://databreaches.net/2026/12/26/blackboard-takes-its-learning-platform-offline-worldwide-over-security-incident-cutting-off-universities/
  - name: ShiftDelete.Net
    title: "Blackboard takes its LMS offline worldwide over a security incident"
    url: https://shiftdelete.net/en/blackboard-lms-offline-worldwide-security-incident
  - name: Belgium Now
    title: "Blackboard security incident knocks out learning platforms at KU Leuven, UAntwerpen and UHasselt"
    url: https://belgium-now.com/2026/12/26/blackboard-outage-flemish-universities-learning-platforms/
---

Üniversitelerin en yaygın kullandığı öğrenme yönetim sistemlerinden Blackboard LMS, 26 Aralık sabahından beri dünya genelinde kapalı. Blackboard, bir güvenlik olayını incelediğini ve platformu önlem olarak çevrimdışı aldığını açıkladı. Şirkete göre sistem 70’ten fazla ülkede 980’i aşkın kurumda kullanılıyor.

## Ne oldu

Blackboard’un durum sayfasında “Blackboard LMS Service Interruption - Global” başlıklı kayıt 26 Aralık’ta 09.47 UTC’de, yani Türkiye saatiyle 12.47’de açıldı. Şirket notunda bir güvenlik olayını araştırdığını, hizmeti güvenli biçimde geri getirene kadar kapalı tutacağını ve ekiplerinin aralıksız çalıştığını yazdı. Bir sonraki güncellemeyi ABD Doğu saatiyle öğlen, yani Türkiye saatiyle 20.00 için söz verdi.

Durum sayfası “Global” bileşenini büyük kesinti olarak gösteriyor. Bölgesel satırlar ise çalışır görünüyor; üniversitelerden gelen raporlar bunun gerçeği yansıtmadığını gösteriyor. Bağımsız izleme servisi IsDown’a göre kesinti Türkiye saatiyle 19.24’te hâlâ sürüyordu. SafeAssign ve Ally gibi diğer Blackboard ürünleri çalışır durumda listeleniyor.

Şirket ne olduğunu, veriye erişilip erişilmediğini, fidye yazılımı olup olmadığını ve hizmetin ne zaman döneceğini söylemedi. “Siber saldırı” ya da “ihlal” ifadelerini de kullanmadı.

## Kimi etkiliyor

En görünür etki Belçika’da. Belçika kamu yayıncısı VRT’nin aktardığına göre KU Leuven’in Toledo platformu yerel saatle 08.45’ten beri erişilemiyor. Antwerp Üniversitesi, Hasselt Üniversitesi, LUCA School of Arts ile Odisee, UCLL ve VIVES de etkilenenler arasında. Bu kurumlar sınav dönemindeyken öğrenciler ders materyallerine ulaşamıyor. Antwerp Üniversitesi kesinti birkaç gün sürerse sınav takvimini aynı süre kadar kaydırabileceğini söyledi. Hong Kong Çin Üniversitesi de kesinti bildirdi.

Türkiye’de de Blackboard kullanan üniversiteler var; İzmir Ekonomi Üniversitesi ve MEF Üniversitesi bunlardan ikisi. Bu kurumların etkilenip etkilenmediğine dair bir açıklama görmedik.

## Neden önemli

Bir öğrenme platformu yalnızca ders notu tutmuyor; ödevler, sınav sonuçları, öğrenci kimlik bilgileri ve kurum içi yazışmalar da orada duruyor. Bir sağlayıcının güvenlik olayı yüzünden tüm müşterilerini aynı anda kapatması, sorunun tek bir kurumla sınırlı olmadığını düşündürüyor.

Blackboard kullanan kurumların BT ekipleri için bugünden yapılabilecekler belli: Blackboard’a bağlı tek oturum açma (SSO) ve LTI entegrasyonlarının anahtarlarını gözden geçirmek, olağandışı giriş kayıtlarına bakmak ve öğrencilere sahte “şifrenizi yenileyin” e-postalarına karşı uyarı göndermek.

## Benim yorumum

Bir hizmeti kendi isteğiyle, hem de tüm dünyada kapatmak kolay verilen bir karar değil; bu, Blackboard’un olayı ciddiye aldığını gösteriyor. Ama durum sayfasında bölgelerin “çalışıyor” görünmesi ve birkaç cümlelik açıklama, müşterilere planlama yapacak bilgi vermiyor. SaaS bir platforma bağımlı her ekip için ders net: tedarikçi düştüğünde ne yapacağınızı önceden yazmış olmanız gerekiyor. Şirketin veri erişimi konusunda ne diyeceği, bu olayın bir kesinti mi yoksa bir ihlal mi olduğunu belirleyecek.
