---
title: "Google Antigravity app for Android and iPhone manages coding agents"
description: "Google released Antigravity apps for Android, iPhone and iPad on December 21, so developers can start, watch and approve coding-agent work from a phone. A day earlier, Remote Agents opened to free users."
ref: antigravity-mobile-app
category: dev
date: 2026-12-22 07:00:00 +0300
image: /assets/og/antigravity-mobile-app-en.png
tldr: "Google’s Antigravity coding agents can now be started, followed and approved from Android and iPhone apps."
points:
  - "The apps launched on December 21 on Google Play and the App Store; the iOS app needs iOS or iPadOS 26 or later."
  - "They show running, waiting and pinned agent tasks, code diffs and test results, and send push alerts when an agent needs approval."
  - "Agents can run on a Mac, Windows or Linux machine through the desktop app or CLI, or in Google’s cloud with a GitHub repo."
  - "On December 20 Google opened Remote Agents, cloud agents that run while your computer is off, to free users."
sources:
  - name: 9to5Google
    title: "Google releases Antigravity app on Android and iPhone"
    url: https://9to5google.com/2026/12/21/google-antigravity-android-iphone/
  - name: Android Headlines
    title: "Google Finally Brings Antigravity to Android and iOS With New Mobile Apps"
    url: https://www.androidheadlines.com/2026/12/google-antigravity-mobile-app-android-ios.html
  - name: iClarified
    title: "Google Antigravity Launches on iPhone, iPad, and Android"
    url: https://www.iclarified.com/104661/google-antigravity-launches-on-iphone-ipad-and-android
  - name: 9to5Google
    title: "Google Antigravity now lets you create custom UI themes as free tier gets Remote Agents"
    url: https://9to5google.com/2026/12/20/google-antigravity-custom-themes-remote-agents/
---

Google released native Antigravity apps for Android, iPhone and iPad on December 21. Antigravity is Google’s agent-first coding environment, and the new apps let developers start tasks, follow an agent step by step and approve its actions from a phone. They replace the web page Google offered for remote control until now.

## What happened

According to 9to5Google, the apps are available on Google Play and the App Store; iClarified says the iOS version needs iOS or iPadOS 26 or later. The main screen is a dashboard of agent tasks across projects, filtered as running, waiting for input or pinned. From there you can:

- follow progress live and send follow-up instructions mid-task,
- approve or deny key actions, including terminal commands,
- review code diffs with syntax highlighting, file edits and test results,
- connect GitHub repositories and get push notifications when an agent finishes or needs you, even on a locked phone.

The agents themselves run elsewhere. The phone can pair over an encrypted connection with the Antigravity desktop app or CLI on macOS, Windows or Linux, or with a Googlebook. Or the work can run as a Remote Agent in a Google-managed cloud environment that keeps going with the laptop closed. On tablets and foldables the app shows several columns.

The launch came one day after Google opened Remote Agents, until then limited to paid AI Pro and Ultra plans, to free, AI Plus and Pro trial users. Google has not published exact free-tier limits. It says its new Gemini Helium model, which we covered on [December 19](/2026/12/19/google-gemini-helium-model-price/), uses up to 30% less quota per task in Antigravity.

## What is still unclear

Reports differ on some details. Android Headlines says iPhone users may need an AI Pro or Ultra plan for remote agents, which does not match Google opening the feature to free users. It also says Workspace accounts are “coming soon” on iOS and Gemini Enterprise accounts are not yet supported. Whether the apps are in the Turkish stores could not be confirmed.

## Why it matters

Coding agents now work for long stretches on their own, and the human mostly reviews and approves. Waiting at a desk for an agent to ask “may I run this command?” wastes time. Moving that approval to the phone makes agent work feel more like a CI pipeline than a chat window. It also raises the stakes of a quick tap: an approval on a small screen is still permission to run code.

## My take

I have spent about a year building agents at work, and the hardest part is not the model but the review loop. A phone app that shows the diff and the test results before I approve is useful, as long as it does not turn approval into a reflex. I would keep anything touching production or secrets for the laptop. Free Remote Agents is the bigger news for many developers in Türkiye, because it lowers the cost of trying this way of working.
