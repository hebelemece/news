---
title: "WhatsApp, Instagram and Facebook went down for hours; Meta gives no cause"
description: "Meta’s apps had problems worldwide for hours on the morning of December 14. The company confirmed the disruption and apologised, but has not said what caused it."
ref: meta-outage-dec-14
category: tech
breaking: true
date: 2026-12-14 11:25:00 +0300
image: /assets/og/meta-outage-dec-14-en.png
tldr: "WhatsApp, Instagram and Facebook were disrupted worldwide this morning; Meta confirmed it but gave no cause."
points:
  - "Problems peaked around 07:00 Istanbul time, with reports from the US, India, France, Türkiye and elsewhere."
  - "Reuters, citing Downdetector, counted more than 32,900 Instagram problem reports in the US alone."
  - "The WhatsApp Business platform and ad tools were hit too; Meta’s status page showed “high disruptions”."
  - "Meta confirmed the problem to the BBC and apologised; it has not explained the cause."
sources:
  - name: Reuters
    title: "Instagram, Whatsapp, other Meta products down for thousands of US users, Downdetector shows"
    url: https://www.yahoo.com/news/us/articles/metas-instagram-facebook-whatsapp-down-045937046.html
  - name: BBC
    title: "Meta says some users ‘having trouble’ accessing platforms including Instagram, Facebook and WhatsApp"
    url: https://www.yahoo.com/news/world/articles/meta-says-users-having-trouble-061314969.html
  - name: Habertürk
    title: "Instagram, Facebook ve WhatsApp çöktü mü? Sosyal medya platformlarında küresel sorun"
    url: https://www.haberturk.com/ekonomi/son-dakika-instagram-facebook-ve-whatsapp-coktu-mu-sosyal-medya-platformlarinda-kuresel-sorun-3934734
  - name: CNBC-e
    title: "WhatsApp, Instagram ve Facebook çöktü mü? Meta’dan ilk açıklama geldi"
    url: https://www.cnbce.com/teknoloji/whatsapp-instagram-ve-facebook-coktu-mu-metadan-ilk-aciklama-geldi-h43944
---

If your messages would not send this morning and your feed would not refresh, it was not just you. Meta’s apps, led by WhatsApp, Instagram and Facebook, were disrupted around the world for several hours.

## What happened

The trouble built up late on Sunday night in the US, around 07:00 on December 14 in Istanbul. Reuters, citing Downdetector, reported more than 32,900 Instagram problem reports in the US alone. Complaints also came from India, France, Brazil and Australia. In Türkiye, users reported from early morning that they could not send messages or post.

It was not only the consumer apps. Messenger and Muse, Meta’s AI assistant, were affected as well. Meta’s status page for business products showed “high disruptions” on the WhatsApp Business platform and problems with Ads Manager.

In a statement to the BBC, Meta said it was aware that “some people are having trouble accessing Meta platforms.” The company said it was working to get things back to normal as quickly as possible and apologised.

## Where things stand

By around midday Istanbul time, several outlets reported that services had largely recovered. But when this story was written, Meta had not officially said the problem was fully fixed, and it has not given a cause. Some technical sites say a routine maintenance job went wrong; that claim is not confirmed. Nothing so far points to a cyberattack.

## Why it matters

In Türkiye, WhatsApp is the family group, the work phone and the customer service line all at once. Businesses that run bookings, orders and support through WhatsApp Business could not reach their customers this morning, and companies running ads through Meta could not manage their campaigns. A fault inside one company’s infrastructure can stop the conversations of billions of people at the same time.

## My take

On the backend side, outages like this always remind me of the same thing: every integration with an outside service needs a plan for when that service is gone. If your system sends notifications through the WhatsApp Business API, a retry queue, sensible timeouts and, where it matters, a second channel such as SMS or email are not luxuries. I hope Meta publishes an incident report; knowing the cause is the best way to prepare for the next one.
