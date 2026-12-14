---
title: "Discord drops Electron: its Rust-built Phoenix app is in testing"
description: "Discord’s new app Phoenix, rewritten from scratch in Rust, is now in early access for Nitro subscribers. Discord says it uses far less memory, and it will be free for everyone."
ref: discord-phoenix
category: games
date: 2026-12-14 07:00:00 +0300
image: /assets/og/discord-phoenix-en.png
tldr: "Discord’s Rust rewrite, Phoenix, is in Nitro early access and uses far fewer resources while you play."
points:
  - "On December 10 Discord opened Phoenix to Nitro Early Access users; it is turned on with a “Phoenix” switch in settings."
  - "The desktop app is written in Rust with GPUI, the UI library from the makers of the Zed editor, instead of Electron; mobile is leaving React Native."
  - "Discord cites about 200 MB of RAM; an early test build showed 290 MB, while the Electron app can use 1–2 GB at idle."
  - "CTO Stanislav Vishnevskiy said the new app will be free for everyone once it is ready."
sources:
  - name: Tom’s Hardware
    title: "Discord rebuilt using Rust to reduce impact on PC resources and gaming performance"
    url: https://tomshardware.com/software/applications/discord-rebuilt-using-rust-to-reduce-impact-on-pc-resources-and-gaming-performance-early-access-program-up-to-10x-less-resource-intensive-using-less-ram-and-cpu
  - name: Dexerto
    title: "How to switch to Discord Phoenix and what the new app changes"
    url: https://www.dexerto.com/gaming/how-to-switch-to-discord-phoenix-and-what-the-new-app-changes-3435803/
  - name: Hardware Busters
    title: "Discord is dropping Electron for a Rust client and an early build idles at 290MB of RAM"
    url: https://hwbusters.com/news/discord-is-dropping-electron-for-a-rust-client-and-an-early-build-idles-at-290mb-of-ram/
---

Discord, the app that sits open in the background while people play, has long been known as one of the biggest memory hogs on a gaming PC. The company is trying to fix that not with patches but by rewriting the app from scratch.

## What happened

On December 10 Discord opened its new app, code-named Phoenix, to Nitro Early Access users. Turning on the “Phoenix” switch in settings restarts the app in the new version; the setting is per device and can be turned off again. Discord said the rollout would widen within a few days. On mobile, the first test reached about 1% of users.

The desktop app has been rewritten in Rust instead of Electron, which runs on web technology. The interface is drawn with GPUI, a GPU-accelerated UI library from the company behind the Zed editor. Co-founder and CTO Stanislav Vishnevskiy confirmed this on X in November: “not Tauri, it’s GPUI.” On mobile, Discord is leaving React Native; the interface stays native, but much of the code is shared with desktop.

## What the numbers say

Discord says the new app runs in about 200 MB of RAM. An early Windows test build shown in November used about 290 MB. The current Electron app can use 1–2 GB even when idle. One user’s measurement on the same PC showed 607 MB versus 58 MB, and CPU use of 1.1% versus 0.1%; that is a single measurement, and independent tests are not out yet. In Discord’s own videos, start-up on a ThinkPad drops from 5.55 seconds to 33 milliseconds.

## Why it matters

Discord is close to the only app players keep open during a game. At a time of rising memory prices, with 16 GB PCs still common, a chat app that uses a few hundred megabytes instead of 1–2 GB leaves more room for the game itself. And a major company moving from Electron back to native code says something about where desktop app development is heading.

## My take

Electron was the easy way to ship an app on every platform quickly, and users paid for it with their RAM. Discord is flipping that trade and taking the developer cost on itself. There will be missing features and bugs, and Discord is asking for feedback. But if the numbers hold up in independent tests, I think this rewrite will become a benchmark for other Electron apps.
