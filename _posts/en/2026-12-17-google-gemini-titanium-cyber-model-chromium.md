---
title: "Google’s Gemini Titanium found 140 new Chromium flaws, by its own count"
description: "Google has launched Gemini Titanium, a cybersecurity model it says found 140 unknown flaws in Chromium. Only vetted partners can use it, because the same skills help attackers."
ref: gemini-titanium
category: ai
date: 2026-12-17 07:00:00 +0300
image: /assets/og/gemini-titanium-en.png
tldr: "Google’s new security model is strong enough that ordinary developers cannot have it."
points:
  - "Google announced Gemini Titanium on December 16; access goes first to vetted partners in its Fairwind Program."
  - "Google says the model found 140 previously unknown Chromium vulnerabilities; outsiders have not verified the figure."
  - "The price is $6 per million input tokens and $30 per million output tokens."
  - "The same week, OpenAI described GPT-6 Cyber adapting an attack while it was running."
sources:
  - name: Google
    title: "Introducing Gemini Titanium for frontier cyber defense"
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
  - name: Wiz
    title: "Gemini Titanium: Frontier AI for Penetration Testing"
    url: https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz
  - name: DEV Community
    title: "Dev News Digest: 16 Dec 2026, 18:00"
    url: https://dev.to/magnus_ferm/dev-news-digest-16-dec-2026-1800-1ofg
  - name: The Register
    title: "OpenAI floats a technique that makes exploits become more effective as they run"
    url: https://www.theregister.com/ai-and-ml/2026/12/16/openai-floats-a-technique-that-makes-exploits-become-more-effective-as-they-run/5316880
---

Google has released a new AI model that most people will not be able to use. Gemini Titanium is built for cybersecurity, and Google says it found 140 previously unknown vulnerabilities in Chromium, the code base behind Chrome and many other browsers.

## What happened

Google announced Titanium on Wednesday, December 16. It can look for vulnerabilities, write patches, take malware apart and carry out authorised penetration tests.

Access is staged. The strongest version goes to a new tier called Fairwind Beacon: approved critical infrastructure operators, allied governments and authorised security researchers. Companies that have tested it include CrowdStrike, Fortinet, Palo Alto Networks and Zscaler. Vetted corporate security teams get a version with more safeguards. The listed price is $6 per million input tokens and $30 per million output tokens.

## What Google claims

- In tests on Chromium, the model confirmed five times as many flaws as rival models in its class, 140 of them new.
- Wiz, a cloud security company owned by Google, says its testing agent found an unknown attack chain in 15 minutes. Earlier agent runs totalling more than 370 hours had found nothing critical.
- Five researchers or groups had the model for 48 hours and reported more than 100 zero-days, which are being disclosed responsibly.

All of these numbers come from Google or its partners. There is no independent test yet, so read them as claims rather than measurements.

## Not only Google

OpenAI published related research in the same week. It describes GPT-6 Cyber adjusting an attack while it was running against a vulnerable web server. The bug was in NGINX’s HTTP/2 code, and OpenAI says the model achieved code execution in every trial. Its advice to defenders is to look again at bugs they had filed as hard to exploit.

## Why it matters

A model that finds a flaw for a defender can find it for an attacker too. That is why the most capable security models now come with a guest list. The benefit can still reach everyone, since fixed bugs in Chromium protect ordinary users. But a small company without a place on the list has to wait for patches, while [attackers already use AI tools](/2026/12/16/nemesiis-nasa-us-agencies-ai-hackers/).

## My take

I understand the closed door, and I would probably close it too. What bothers me is the gap it leaves. Large security vendors get the best tool, and the two-person team maintaining a library that half the internet depends on may not. If Google wants this to count as defence, open source maintainers should be near the front of the queue. For the rest of us, the lesson is duller: the time between a patch and an attack is shrinking, so the ability to update quickly is worth more than any clever scanner.
