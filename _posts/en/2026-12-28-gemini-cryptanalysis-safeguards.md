---
title: "Google adds cryptanalysis safeguards to Gemini Carbon and Neon"
description: "Google DeepMind said on December 27 that its Gemini Carbon and Neon models will refuse requests aimed at breaking widely used encryption. Post-quantum migration and educational use stay allowed."
ref: gemini-cryptanalysis-safeguards
category: ai
date: 2026-12-28 07:00:00 +0300
image: /assets/og/gemini-cryptanalysis-safeguards-en.png
tldr: "Google is blocking its newest Gemini models from helping with requests that would weaken widely used encryption, and is writing the ban into its usage policy."
points:
  - "The safeguards began rolling out on Gemini Carbon and Neon as of December 27."
  - "Blocked: breaking widely used cryptographic schemes, weakening the hardness assumptions behind them, and complexity-class work that would affect cryptography."
  - "Allowed: porting code to post-quantum cryptography, security reviews, textbook cryptanalysis and proof checking."
  - "Google admits the safeguards may refuse some legitimate requests and says it will work to reduce false positives."
sources:
  - name: Google DeepMind
    title: "Dedicated cryptanalysis safeguards for Gemini"
    url: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
  - name: TechCrunch
    title: "Google says it’s adding guardrails to prevent Gemini from weakening cryptography"
    url: https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/
  - name: 9to5Google
    title: "Google adding ‘cryptanalysis safeguards’ to Gemini Neon and Carbon"
    url: https://9to5google.com/2026/12/27/gemini-neon-carbon-safeguards/
---

Google is adding dedicated safeguards to its newest Gemini models, Carbon and Neon, that refuse requests aimed at breaking widely used encryption. According to a Google DeepMind post on December 27, the company will also explicitly ban using its models to reduce the security of cryptography in its usage policy. Coming after similar filters Anthropic added to Claude this month, it is another major lab drawing an explicit line around cryptography.

## What happened

Google DeepMind says recent progress in cryptanalysis suggests some widely used schemes may be weaker against AI- or quantum-equipped attackers than previously thought. On December 2, the NSA, CISA and the US Office of the National Cyber Director urged a faster move to post-quantum encryption, and Google was one of seven labs and internet companies that pledged to support that transition.

The new safeguards target three kinds of requests:

- breaking widely used cryptographic schemes,
- weakening the mathematical hardness assumptions that cryptography relies on,
- narrowing gaps between computational complexity classes in ways that would affect cryptography.

Porting code to post-quantum algorithms, building secure software with cryptographic libraries, security reviews, textbook study of cryptanalysis, and generating and checking mathematical proofs all remain allowed. Google says it expects the guardrails “to affect a limited number of very specific requests.”

## Who is affected

People who use Gemini for security research or mathematics will notice first. Google openly says the safeguards may sometimes produce unnecessary refusals. Something similar [happened with Claude Opus 5.6](/2026/12/24/claude-opus-5-6-blocks-math-research/), when mathematicians complained that ordinary number theory questions were being blocked. TechCrunch notes that research by Anthropic and OpenAI on cryptographic weaknesses also set off a selloff in cryptocurrencies this month.

## Why it matters

Internet security, from banking to messaging, rests on the assumption that certain math problems are very hard to solve. If AI models are now strong enough to test those assumptions, which questions a lab answers and which it refuses is less a product decision than a security policy. Major labs taking similar steps in the same month also shows that moving to post-quantum encryption is no longer work that can be put off.

## My take

Having built and shipped AI agents at work for about a year, I know the hardest part of filters like this is where you draw the line. Google spelling out in detail what stays allowed is a good start, because developers need to know in advance what they can rely on. The real test is the refusal rate: as the Claude case showed, a filter drawn too wide can choke legitimate research. Our own job does not change: draw up a post-quantum migration plan for the systems we run, now.
