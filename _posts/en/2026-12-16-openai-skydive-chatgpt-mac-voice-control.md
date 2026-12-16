---
title: "OpenAI’s Skydive lets ChatGPT run your Mac by voice, for Pro users first"
description: "OpenAI launched Skydive on December 14: ChatGPT watches your Mac’s screen live and carries out spoken commands. It is limited to Pro and Business Premium plans for now."
ref: openai-skydive
category: ai
date: 2026-12-16 07:00:00 +0300
image: /assets/og/openai-skydive-en.png
tldr: "OpenAI’s Skydive controls a Mac in real time by voice, but only on the most expensive ChatGPT plans for now."
points:
  - "Skydive follows the screen as live video instead of taking one screenshot after another."
  - "OpenAI says it is 17 times faster than its existing computer use by default, and up to 26 times on the fastest setting."
  - "It is open to Business Premium users worldwide and to Pro users outside the EEA, the UK and Switzerland."
  - "OpenAI estimates the allowance at about 5 hours a week on the lowest Pro tier and 25 on the highest."
sources:
  - name: OpenAI (X)
    title: "You speak. Skydive does. Introducing Skydive in ChatGPT"
    url: https://x.com/OpenAI/status/2132557293476823050
  - name: MacRumors
    title: "OpenAI Launches Skydive for Real-Time Mac Control in ChatGPT"
    url: https://www.macrumors.com/2026/12/14/openai-skydive-real-time-mac-control/
  - name: The Next Web
    title: "OpenAI’s Skydive lets ChatGPT run your Mac by voice at human speed"
    url: https://thenextweb.com/news/openai-skydive-chatgpt-mac-computer-use-voice
---

AI agents that use a computer for you have existed for a while, but watching one work was painful: look, think, click, wait. OpenAI’s Skydive, launched on December 14, tries to remove the waiting. You talk, and ChatGPT moves around your Mac while you watch.

## What happened

Skydive lives inside the ChatGPT app for Mac. Earlier tools took a screenshot, decided on a step, then took another. Skydive receives the screen as a live video stream. You can ask it by voice or text to open apps, write an email, rearrange windows or find files.

OpenAI says it is 17 times faster than ChatGPT’s existing computer use at the default speed and up to 26 times faster at the top setting. These are the company’s own numbers, and I found no independent test yet.

## Who can use it

| Plan | Access | Estimated weekly use |
|---|---|---|
| Free, Go, Plus | No | – |
| Pro, lowest tier | Yes | about 5 hours |
| Pro, middle tier | Yes | about 10 hours |
| Pro, highest tier | Yes | about 25 hours |
| Business Premium | Yes, worldwide | not in the reports |

Pro users in the European Economic Area, the UK and Switzerland are excluded for now. Türkiye is not on that list. A Windows version is “coming soon”, and Bloomberg reported that Plus users may get access this month, though OpenAI’s announcement does not say so. Usage comes out of the limits you already share between ChatGPT and Codex.

## What it sees

Everything on your screen, including messages and video calls. OpenAI says it does not store screen images, video or audio and does not plan to train on them. If a safety check is triggered, it may keep a transcript of what you said, a record of actions and a text summary of the screen.

You stay in charge in three ways: moving the mouse takes over, pressing Escape twice stops it, and it pauses for your approval before steps such as sending a message or permanently deleting files.

## Why it matters

Speed changes what this is good for. A slow agent is something you leave alone with a task. A fast one becomes a way to use the computer, and OpenAI points to people who find typing or using a mouse difficult. It also arrives days after [GPT-6.3 Astra](/2026/12/14/gpt-6-3-astra/), whose long-running mode aims at the opposite: work you do not watch.

## My take

I build agents at work, and the part I look at first is not speed but permissions. An assistant that sees the whole screen also reads whatever a web page or an email puts there, including text written to mislead it. The coverage I read does not say how Skydive handles that. The approval step is a good start. I would still close my password manager and my production terminals before saying the first word.
