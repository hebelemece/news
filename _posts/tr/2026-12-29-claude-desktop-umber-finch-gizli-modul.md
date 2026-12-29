---
title: "Anthropic, Claude Desktop’taki gizli “umber-finch” modülünü kaldırdı"
description: "Anthropic, bir geliştiricinin ortaya çıkardığı şifreli cihaz tarama modülünü 28 Aralık’ta Claude Desktop’tan kaldırdı. 20.3155.2 sürümünde modül yok; toplanan verilerle ilgili sorular ise yanıtsız."
ref: claude-desktop-umber-finch-removed
category: ai
date: 2026-12-29 07:00:00 +0300
image: /assets/og/claude-desktop-umber-finch-removed-tr.png
tldr: "Claude Desktop’ta kullanıcının cihazını profilleyebilen gizli bir modül kapatıldı ve 20.3155.2 sürümüyle kaldırıldı; Anthropic bunun hesap çiftliklerine karşı bir test olduğunu söylüyor."
points:
  - "Modül umber-finch.bin adlı şifreli bir dosya olarak geliyordu; anahtarı girişten sonra Anthropic sunucusundan iniyordu."
  - "Çevrimdışı çalıştırıldığında 153 sistem sorgusu yaptı: donanım, antivirüs, sanal makine, proxy, açık portlar ve klavye-fare olay sayıları."
  - "Anthropic’ten Addy Osmani 27 Aralık’ta bunun hesap çiftliklerini ve erişim satanları yakalamak için bir test olduğunu, sohbetlerin okunmadığını söyledi."
  - "Modülsüz 20.3155.2 sürümü 28 Aralık’ta saat 03.03’te (GMT) Anthropic’in indirme sunucusuna geldi."
sources:
  - name: Gizmodo
    title: "Anthropic Removes a Module Accused of Being ‘Spyware’ From Claude Desktop"
    url: https://gizmodo.com/anthropic-pulls-hidden-spyware-module-from-claude-desktop-after-backlash-2000857174
  - name: Android Authority
    title: "Anthropic removes hidden device scanner from Claude"
    url: https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/
  - name: ShiftDelete.Net
    title: "Claude Desktop update removes hidden ‘umber-finch’ device check"
    url: https://shiftdelete.net/en/claude-desktop-umber-finch-device-check-removed
---

Anthropic, bağımsız bir geliştiricinin Noel’de ayrıntılarını yayımladığı gizli cihaz denetim modülünü Claude Desktop uygulamasından kaldırdı. 28 Aralık’ta çıkan 20.3155.2 sürümünde, kullanıcının bilgisayarı hakkında yüzden fazla bilgi toplayabilen modül artık bulunmuyor.

## Ne oldu

Modülü, Claude Desktop için açık kaynaklı bir eklenti altyapısı olan LiteLoaderCC’nin geliştiricisi buldu. Gizmodo’ya göre geliştirici 25 Aralık’ta Windows istemcisini ve ağ trafiğini inceledi, bulgularını GitHub’da paylaştı.

Kod, `resources/umber-finch.bin` adlı şifreli bir dosya olarak geliyordu. Şifre çözme anahtarını Anthropic sunucusu girişten kısa süre sonra, yalnızca sunucu tarafında bir anahtarın açık olduğu hesaplara gönderiyordu. Kullanıcının bunu kapatabileceği bir ayar yoktu. 25 Aralık’ta 20.3155.1 sürümünü çalıştıran bir Windows makinesinde sunucu 26 denetim istedi.

Geliştirici şifresi çözülen programı çevrimdışı çalıştırdığında 153 sistem sorgusu yapıldı ve 136 alanlı bir rapor oluştu. Sorgular şunları kapsıyordu:

- donanım: işletim sistemi, işlemci, ekran kartı, bellek, anakart ve BIOS;
- güvenlik: antivirüs durumu, TPM, Secure Boot ve BitLocker;
- ortam: sanal makineler, bulut sunucuları, şirket etki alanı üyeliği, proxy’ler;
- ağ: dinlenen yerel portlar; Clash proxy aracının varsayılan portu 7890 açıksa rapora bir etiket ekleniyordu;
- girdi: Claude penceresinde beş saniye içindeki klavye ve fare olaylarının sayısı; hangi tuşlara basıldığı değil.

ShiftDelete.Net, çevrimdışı denemenin modülün neleri *sorgulayabildiğini* gösterdiğini, gerçek kullanıcılardan neyin gönderildiğini göstermediğini hatırlatıyor.

## Anthropic ne dedi

Anthropic’in teknik ekibinden Addy Osmani 27 Aralık’ta X’te yanıt verdi. Bunun bazı hesaplarda hesap çiftliklerini ve Claude erişimini yeniden satanları yakalamak için yapılan bir test olduğunu söyledi. Gizmodo’nun aktardığına göre Osmani, “Sohbetlerinizi okumadı ve testi kapattık” diye yazdı. Anthropic, Gizmodo’nun yorum talebine yanıt vermedi.

Temiz sürüm, Osmani’nin paylaşımından yaklaşık yedi saat sonra indirme sunucusuna geldi. ShiftDelete.Net iki Windows paketini kendisi karşılaştırdı: 20.3155.1’de 255.597 baytlık dosya listeleniyor, 20.3155.2’de ise iz yok. Geliştirici Linux sürümünde de iz bulamadı.

## Neden önemli

Hesap kötüye kullanımıyla mücadele yapay zekâ şirketleri için gerçek bir sorun. Ama kullanıcıya söylemeden cihaz verisi toplamak, masaüstü yazılımın yapmaması gereken şeyin tam kendisi. Hangi hesapların seçildiği, raporların saklanıp saklanmadığı ve hesap kapatmalarında kullanılıp kullanılmadığı hâlâ bilinmiyor. Eleştirenler modülü casus yazılım olarak niteledi; bildirilen bulgular ise tuş içeriklerini değil, sayıları ve sistem bilgilerini gösteriyor.

**Ne yapmalı:** Claude Desktop’ı 20.3155.2 ya da daha yeni bir sürüme güncelleyin.

## Benim yorumum

Son bir yıldır işte yapay zekâ ajanları geliştiriyorum; bir şirketin hesap çiftliklerini tespit etmek istemesini anlıyorum. Ama şifreli gelen, sunucudan açılan ve kapatılamayan bir denetim bunun yanlış yolu. Gizlilik politikasına eklenen kısa bir not ve açık rıza, en azından dürüst bir bilgilendirme, Anthropic’e bu haftaki manşetlerden çok daha ucuza gelirdi. Düzeltme hızlı geldi; sırada açıklama olmalı.
