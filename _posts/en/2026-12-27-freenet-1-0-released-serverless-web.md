---
title: "Freenet 1.0 is out: a compatibility promise for serverless apps"
description: "Freenet, redesigned by Ian Clarke, reached version 1.0 on December 25. The peer-to-peer network runs on WebAssembly contracts and promises developers that apps built on it will keep working."
ref: freenet-1-0-released
category: dev
date: 2026-12-27 07:00:00 +0300
image: /assets/og/freenet-1-0-released-en.png
tldr: "Freenet 1.0 is a peer-to-peer platform for web apps that run without servers; it has more than 180 apps, but no anonymity, and some security work is unfinished."
points:
  - "Freenet 1.0 shipped on December 25 at 16:28 UTC; the code is the same as version 0.2.181 from December 24, with only the version number changed."
  - "App logic is written as WebAssembly “contracts” and “delegates”; data lives in a distributed key-value store across the network’s nodes."
  - "The Atlas directory lists more than 180 apps; a dashboard showed 831 reporting nodes early on December 26."
  - "The new Freenet has no built-in anonymity; the app interface lacks authentication, and 4 of 18 post-quantum tasks are done."
sources:
  - name: Freenet
    title: "Freenet 1.0"
    url: https://freenet.org/about/news/freenet-1-0/
  - name: Business Upturn
    title: "Freenet reaches 1.0 with a promise that apps built on it will keep working"
    url: https://businessupturn.com/technology/freenet-reaches-1-0-with-a-promise-that-apps-built-on-it-will-keep-working/
  - name: Cryptopolitan
    title: "Freenet 1.0 launches server-free web alternative with security work unfinished"
    url: https://www.cryptopolitan.com/freenet-1-0-launches-server-free-web-alternative-with-security-work-unfinished/
---

Freenet reached version 1.0 on December 25. Its founder, Ian Clarke, calls it a decentralised replacement for the web: a peer-to-peer network where apps run without servers. The release topped Hacker News with more than 1,300 points, the most-discussed developer story of the day.

## What happened

According to Business Upturn, 1.0 shipped at 16:28 UTC on December 25, with the same code as version 0.2.181 from the day before. So 1.0 is not a feature release but a compatibility promise to developers: apps built on the platform should not break in later versions. The network had been live for a year.

Clarke started the original Freenet in 1999 as an anonymous publishing system. That Java-based network was renamed Hyphanet in March 2023; today’s system, redesigned since 2019 and first known as Locutus, took over the Freenet name. The two are not compatible.

## How it works

- The network is a global key-value store made of the computers running the software, called nodes.
- Keys are WebAssembly code. Developers write the rules for how shared data changes as “contracts” and “delegates”, and peers reconcile their copies by those rules.
- It is not a blockchain, because the whole network does not need to agree on the order of updates.
- The Rust-based core runs on Windows, macOS and Linux; there is no mobile app yet. People who do not want to run a node can use a project-hosted gateway, but that brings back a server you have to trust.

The Atlas directory lists more than 180 apps and sites, including the group chat River, the forum app Fora, the microblog Freebird, encrypted file transfer FreeHole and FreeChess.

## What is missing

The new Freenet has no built-in anonymity, and its documentation says plainly not to rely on it for that. According to Cryptopolitan, the app interface has no authentication, so other software on the same computer can impersonate a Freenet app. Of 18 tasks opened for the move to post-quantum cryptography, 4 are complete. A flaw reported in November that let devices on the same local network steal private keys was fixed in 0.2.121.

## Why it matters

With cloud infrastructure concentrated in a few large providers, the idea of a serverless app platform that cannot be shut down is drawing interest again. The 1.0 promise is a first step towards turning an experimental project into a platform people can build on.

## My take

As someone who has written server-side code for years, “no server” sounds both appealing and suspicious to me: no architecture is really understood until you know where state lives and how conflicts are resolved. It is good that Freenet offers a clear model here with WebAssembly contracts. But the missing authentication and unfinished security work show that it is suited to experiments and learning today, not to sensitive data. It is a good project to tinker with over a weekend.
