---
title: "TypeScript 7.1 çıktı: Content Mapper’larla .vue ve .sql dosyalarına tip denetimi"
description: "Microsoft 17 Aralık’ta TypeScript 7.1’i yayımladı. Yeni Content Mapper desteği .vue, .sql, .graphql ve CSS Modules dosyalarını tsc içinde denetliyor; sürüm yeni bir derleyici API’si ve deneysel WebAssembly derlemesi de getiriyor."
ref: typescript-7-1
category: dev
date: 2026-12-21 07:00:00 +0300
image: /assets/og/typescript-7-1-tr.png
tldr: "TypeScript 7.1, Vue, SQL ve GraphQL dosyalarını tsc’de denetleyen Content Mapper’ları ve yeni derleyici API’sini getirdi."
points:
  - "Content Mapper’lar Vue, Astro, Svelte, MDX ve CSS Modules gibi araçların TypeScript’e denetlenebilir sanal dosya vermesini sağlıyor."
  - "Mapper’ları çalıştırmak için --runExternalCode bayrağı gerekiyor; bu, dış kod çalıştırmak anlamına geliyor."
  - "Microsoft’un ölçümünde mui-docs denetimi 19,1 saniyeden 8,77 saniyeye, vscode 19,4 saniyeden 14,9 saniyeye indi."
  - "Kurulum npm install -D typescript; dağıtıcı koşullu tiplerde daha sıkı denetim yeni hatalar çıkarabilir."
sources:
  - name: Microsoft TypeScript Blog
    title: "Announcing TypeScript 7.1"
    url: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
  - name: AlternativeTo
    title: "TypeScript 7.1 brings content mappers to more file types"
    url: https://alternativeto.net/news/2026/12/typescript-7-1-brings-content-mappers-to-more-file-types/
  - name: LavX News
    title: "TypeScript 7.1 ships Content Mappers for .sql, .vue, and .graphql imports"
    url: https://news.lavx.hu/article/typescript-7-1-ships-content-mappers-for-sql-vue-and-graphql-imports
---

Microsoft, TypeScript 7.1’i 17 Aralık’ta yayımladı. Sürümün en çok konuşulan yeniliği Content Mapper’lar: artık .vue, .sql, .graphql ya da CSS Modules dosyalarından yapılan import’lar doğrudan tsc ve editör içinde tip denetiminden geçebiliyor. Yanında yeni bir derleyici API’si, deneysel bir WebAssembly derlemesi ve belirgin hız kazançları var.

## Ne oldu

Content Mapper, TypeScript’e eklenen bir eklenti noktası. Vue, Astro, Svelte, MDX veya CSS Modules gibi araçlar, kendi dosyalarını TypeScript’in anlayabileceği sanal dosyalara çeviriyor; TypeScript de bunları normal kod gibi denetliyor. LavX’e göre mapper’lar ayrı süreçler olarak çalışıyor, stdio üzerinden JSON-RPC ile konuşuyor ve tsconfig.json’a kaydediliyor. İlk örnekler arasında SQL için Reylo, css-modules-content-mapper ve @gql.tada/content-mapper var.

Önemli iki sınır var. Birincisi, mapper’ları çalıştırmak için `--runExternalCode` bayrağı gerekiyor; VS Code da bunu çalışma alanı güvenine bağlıyor. İkincisi, TypeScript bu dosyalar için JavaScript üretmiyor; çalışma zamanında hâlâ bir bundler eklentisi ya da loader lazım.

Sürümdeki diğer yenilikler:

- `typescript/sync`, `/async`, `/fs`, `/ast` gibi giriş noktalarına bölünmüş yeni derleyici API’si ve artımlı güncellemeler için anlık görüntü modeli
- Tarayıcılar, Playground ve WASI ortamları için deneysel WebAssembly (wasip1) derlemesi
- `--target es2026` artık kararlı; `--lib esnext` ile `Promise.allKeyed` ve `Iterator.zip` geliyor

## Performans

| Kod tabanı | 7.0 → 7.1 süre | 7.0 → 7.1 bellek |
|---|---|---|
| vscode | 19,4 sn → 14,9 sn | 8.401 → 6.162 MiB |
| mui-docs | 19,1 sn → 8,77 sn | 7.043 → 3.580 MiB |
| sentry | 17,5 sn → 12,8 sn | — |

Ölçümler Microsoft’un, `--noEmit` ve dört denetleyici iş parçacığıyla yaptığı testlerden.

## Kimi ilgilendiriyor

Vue, Svelte ya da Astro kullananlar, vue-tsc gibi sarmalayıcıların yerini alabilecek mapper paketlerini izlemeli. Yükseltmeden önce dağıtıcı koşullu tiplerdeki sıkılaşmanın ve güncellenen DOM tiplerinin yeni hata çıkarıp çıkarmadığına bakmak gerekiyor.

## Neden önemli

TypeScript yıllardır sadece .ts ve .js dosyalarını anlıyordu; diğer her şey için ayrı araçlar ve `declare module` hileleri gerekiyordu. Content Mapper’lar bu boşluğu dil aracının kendisinde kapatıyor. 7.2’nin derleme hızı ve belleğe odaklanacağı açıklandı.

## Benim yorumum

Ben daha çok C# ve .NET tarafındayım, ama bu değişikliği önemli buluyorum: .vue gibi dosyalardaki tip hatalarını ayrı bir araç yerine tsc’nin yakalaması, CI hattını sadeleştirebilir. Yine de `--runExternalCode` bayrağını hafife almamak lazım: bu, depodaki bir paketin derleme sırasında kod çalıştırması demek. Güvenmediğim bir repoda bu bayrağı açmam.
