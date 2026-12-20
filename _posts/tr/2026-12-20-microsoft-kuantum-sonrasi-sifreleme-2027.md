---
title: "Microsoft kuantum sonrası şifreleme hedefini 2029’dan 2027 sonuna çekti"
description: "Microsoft 18 Aralık’ta kritik ürünlerini kuantum sonrası şifrelemeye geçirme hedefini 2027 sonuna çektiğini açıkladı. Gerekçe, yapay zekânın şifreleme zayıflıklarını bulmayı hızlandırması."
ref: microsoft-pqc-2027
category: tech
date: 2026-12-20 07:00:00 +0300
image: /assets/og/microsoft-pqc-2027-tr.png
tldr: "Microsoft kuantum sonrası şifrelemeye geçişi iki yıl öne çekti; Apple, Google, Amazon ve diğerleri ortak açıklamaya imza attı."
points:
  - "Microsoft’un kritik ürün ve hizmetleri için hedef tarih 2029’dan 2027 sonuna çekildi."
  - "Geçiş, klasik ve kuantum sonrası algoritmaları birlikte çalıştıran hibrit şifrelemeyle yapılacak."
  - "Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI ve Oracle ortak açıklamada Microsoft’la birlikte."
  - "Ayrıntılı yol haritası Ocak 2027’nin sonunda yayımlanacak."
sources:
  - name: CyberScoop
    title: "Microsoft joins tech industry push for faster post-quantum encryption adoption"
    url: https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/
  - name: Quantum Computing Report
    title: "Microsoft Accelerates Post-Quantum Cryptography Transition to End of 2027, Citing AI-Driven Cryptographic Threats"
    url: https://quantumcomputingreport.com/microsoft-accelerates-post-quantum-cryptography-transition-to-end-of-2027-citing-ai-driven-cryptographic-threats/
  - name: Microsoft Trust Center
    title: "AI-Accelerated Cryptographic Risk"
    url: https://www.microsoft.com/en-us/trust-center/security/ai-accelerated-cryptographic-risk
---

Microsoft, kritik ürün ve hizmetlerini kuantum sonrası şifrelemeye (PQC) geçirme hedefini 2029’dan 2027 sonuna çekti. Şirket, öncü yapay zekâ laboratuvarlarının bulgularına göre yapay zekânın bugünkü şifrelemenin dayandığı matematiğe yeni saldırı yolları bulmayı hızlandırdığını söylüyor. Amazon, Apple, Google ve Meta dahil sekiz büyük şirket de daha hızlı geçişi destekleyen ortak bir açıklamaya imza attı.

## Ne oldu

Duyuruyu 18 Aralık’ta Azure’un teknoloji direktörü Mark Russinovich yaptı. Russinovich gerekçeyi “yapay zekâyla hızlanan bir tehdit ortamı” olarak tanımladı ve geçişi sektörün yaşadığı en önemli güvenlik dönüşümlerinden biri olarak nitelendirdi.

Öne çıkanlar:

- **Hibrit şifreleme:** Geçiş, klasik ve kuantum sonrası algoritmaları birlikte çalıştırarak yapılacak. Böylece yeni algoritmalardan birinde sorun çıkarsa eskisi koruma sağlamaya devam edecek.
- **PQCA üyeliği:** Microsoft, Linux Foundation bünyesindeki Post-Quantum Cryptography Alliance’a katıldı. Hedef, algoritma değişikliklerinin uygulama yeniden yazılmadan, yapılandırma güncellemesiyle yapılabilmesi.
- **Ortak açıklama:** Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI ve Oracle, Microsoft ile birlikte daha hızlı PQC benimsenmesini destekledi. CyberScoop’a göre Google ve Cloudflare benzer ya da daha kısa süreler belirlemiş durumda.
- **Yol haritası:** Ayrıntılı plan Ocak 2027’nin sonunda yayımlanacak.

Quantum Computing Report’a göre PQC algoritmaları Windows, Azure Linux ve .NET’in kullandığı SymCrypt kütüphanesinde zaten var. 2027 başında şifreleme envanteri çıkaran araçlar ve GitHub’da kaynak kod taraması da gelecek. ABD hükümeti de kendi PQC hedefini kısa süre önce 2035’ten 2030’a çekmişti.

## Müşterilere ne öneriliyor

Microsoft’un önerisi üç adımda: önce internete açık sistemleri ve uzaktan erişimi güncellemek, ardından kullanılan protokol ve algoritmaların envanterini çıkarıp TLS 1.3 ile başlamak, zamanında güncellenemeyecek sistemleri ise ayırıp izlemek.

## Neden önemli

Bugüne kadar kuantum sonrası şifreleme, yıllar sonra gelecek güçlü kuantum bilgisayarlara karşı bir hazırlık olarak görülüyordu. Microsoft’un gerekçesi tabloyu değiştiriyor: tehdit artık yapay zekânın şifreleme matematiğindeki zayıflıkları bulma hızı. Bu, Türkiye’de bankalardan kamu kurumlarına kadar Microsoft altyapısı kullanan herkesin planlarını da öne çekecek.

## Benim yorumum

Ben .NET ile çalışan bir backend geliştiricisi olarak işin en zor kısmının envanter olduğunu düşünüyorum: hangi servis hangi algoritmayı kullanıyor, çoğu ekip bilmiyor. Yapılandırmayla algoritma değiştirme hedefi doğru, çünkü her uygulamayı yeniden yazmak gerçekçi değil. 2027 sonu, büyük kurumlar için çok kısa bir süre. Şimdiden TLS sürümlerine ve sabit kodlanmış algoritmalara bakmaya başlamak mantıklı.
