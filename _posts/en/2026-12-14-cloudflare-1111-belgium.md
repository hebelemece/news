---
title: "Cloudflare will pull 1.1.1.1 from Belgium rather than block pirate sites"
description: "A Brussels court ordered Cloudflare, Google and Cisco to block pirate sites through their public DNS resolvers. Cloudflare will instead switch 1.1.1.1 off in Belgium on January 2."
ref: cloudflare-1111-belgium
category: tech
date: 2026-12-14 07:00:00 +0300
image: /assets/og/cloudflare-1111-belgium-en.png
tldr: "Cloudflare is switching off 1.1.1.1 in Belgium on January 2 over a court-ordered DNS block."
points:
  - "A Brussels commercial court, at the request of DAZN and The 12th Player, ordered Cloudflare, Google and Cisco to block sites through DNS."
  - "Non-compliance costs €100,000 a day; Cloudflare says fines will start in January, before its appeal is heard."
  - "From January 2, 2027, 1.1.1.1 will not answer queries from Belgian IP addresses; WARP and Zero Trust are not affected."
  - "Cisco has already pulled OpenDNS from Belgium, and Quad9 left France in November."
sources:
  - name: Cloudflare
    title: "Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium"
    url: https://blog.cloudflare.com/1111-withdrawal-from-belgium/
  - name: Techzine
    title: "Cloudflare withdraws 1.1.1.1 from Belgium following DNS blocking order"
    url: https://www.techzine.eu/news/infrastructure/146494/cloudflare-withdraws-1-1-1-1-from-belgium-following-dns-blocking-order/
  - name: TorrentFreak
    title: "Cloudflare Will Pull 1.1.1.1 From Belgium Rather Than Block Pirate Sites (Update: OpenDNS Too)"
    url: https://torrentfreak.com/cloudflare-will-pull-1-1-1-1-from-belgium-rather-than-block-pirate-sites/
---

One of the most widely used free DNS services on the internet is leaving a European country. The reason is a sports piracy case and a fine of €100,000 a day.

## What happened

The French-speaking Commercial Court of Brussels, at the request of sports rights holders DAZN and The 12th Player, ordered Cloudflare, Google and Cisco to block a list of alleged pirate sites through their public DNS resolvers. The order was issued without hearing the companies in March 2025. The core of their challenge was rejected in August.

On December 10, Cloudflare said that instead of blocking, it would switch off 1.1.1.1 in Belgium entirely. From January 2, 2027, queries from Belgian IP addresses will get no answer. The company says the €100,000-a-day fine for non-compliance would start running in January, before its appeal can be heard.

According to Cloudflare, users in Belgium will mostly see sites and apps fail to load with no explanation. Devices with 1.1.1.1 hard-coded, such as routers and sensors, may stop working. Because IP geolocation is imperfect, some users in northern France and the southern Netherlands could be affected too. Cloudflare WARP and Zero Trust are not affected.

## Where the sides stand

Cloudflare says blocking through 1.1.1.1 “would require fundamental changes to our service that are both unworkable and deeply problematic,” and argues that DNS blocking is ineffective and disproportionate against piracy. DAZN and The 12th Player sought the order to cut off access to pirated sports streams; Belgian courts have so far sided with them. Cisco temporarily withdrew OpenDNS from Belgium after a similar order and has appealed. It is not clear what Google will do.

## Why it matters

This is one of Europe’s clearest tests of whether public DNS resolvers must follow national blocklists. Quad9 left France last month for a similar reason. If such cases multiply, the result could be a DNS layer that answers differently depending on the country.

## My take

In Türkiye, most access blocks are applied through DNS and IP addresses, so this debate is familiar. As a backend developer, what worries me more is how often addresses like 1.1.1.1 are hard-coded into devices and configurations. Not depending on a single DNS provider in your own systems keeps a decision like this from breaking things overnight.
