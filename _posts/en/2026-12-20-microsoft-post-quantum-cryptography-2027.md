---
title: "Microsoft moves its post-quantum encryption target up to end of 2027"
description: "Microsoft said on December 18 it will move critical products to post-quantum cryptography by the end of 2027 instead of 2029. It cites AI speeding up the discovery of weaknesses in encryption."
ref: microsoft-pqc-2027
category: tech
date: 2026-12-20 07:00:00 +0300
image: /assets/og/microsoft-pqc-2027-en.png
tldr: "Microsoft pulled its post-quantum deadline two years forward; Apple, Google, Amazon and others signed a joint statement."
points:
  - "The target for Microsoft’s critical products and services moves from 2029 to the end of 2027."
  - "The move uses hybrid cryptography, running classical and post-quantum algorithms together."
  - "Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI and Oracle joined Microsoft in a joint statement."
  - "A detailed roadmap is due at the end of January 2027."
sources:
  - name: CyberScoop
    title: "Microsoft joins tech industry push for faster post-quantum encryption adoption"
    url: https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/
  - name: Quantum Computing Report
    title: "Microsoft Accelerates Post-Quantum Cryptography Transition to End of 2027, Citing AI-Driven Cryptographic Threats"
    url: https://quantumcomputingreport.com/microsoft-accelerates-post-quantum-cryptography-transition-to-end-of-2027-citing-ai-driven-cryptographic-threats/
  - name: Microsoft Trust Center
    title: "AI-Accelerated Cryptographic Risk"
    url: https://www.microsoft.com/en-us/trust-center/security/ai-accelerated-cryptographic-risk
---

Microsoft has brought forward its target for moving critical products and services to post-quantum cryptography (PQC), from 2029 to the end of 2027. The company says findings from frontier AI labs show AI is speeding up the discovery of new attacks on the maths behind today’s encryption. Eight other big companies, including Amazon, Apple, Google and Meta, signed a joint statement backing a faster switch.

## What happened

Azure CTO Mark Russinovich made the announcement on December 18. He described the reason as “an AI-accelerated threat landscape” and called the transition one of the most consequential security changes the industry has faced.

The key points:

- **Hybrid cryptography:** the move will run classical and post-quantum algorithms side by side, so that if one of the new algorithms turns out to be weak, the old one still protects the data.
- **PQCA membership:** Microsoft joined the Post-Quantum Cryptography Alliance, run under the Linux Foundation. The goal is to let algorithms be swapped through configuration updates rather than application rewrites.
- **Joint statement:** Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI and Oracle backed faster PQC adoption alongside Microsoft. According to CyberScoop, Google and Cloudflare have already set similar or shorter timelines.
- **Roadmap:** the detailed plan will be published at the end of January 2027.

According to Quantum Computing Report, PQC algorithms are already in SymCrypt, the library behind Windows, Azure Linux and .NET. Tools to inventory cryptography and scan source code in GitHub are due in early 2027. The US government recently moved its own PQC deadline from 2035 to 2030.

## What customers are told to do

Microsoft’s advice comes in three steps: first update internet-facing systems and remote access; then inventory the protocols and algorithms in use and start with TLS 1.3; and finally isolate and monitor systems that cannot be upgraded in time.

## Why it matters

Until now, post-quantum cryptography was seen as preparation for powerful quantum computers that are still years away. Microsoft’s reasoning changes that picture: the threat is now how fast AI can find weaknesses in the maths of encryption. That will pull forward the plans of everyone running on Microsoft infrastructure, from banks to public agencies in Turkey.

## My take

As a backend developer working with .NET, I think the hardest part is the inventory: most teams don’t know which service uses which algorithm. Swapping algorithms through configuration is the right goal, because rewriting every application is not realistic. The end of 2027 is a very short time for large organisations. Starting now with TLS versions and hard-coded algorithms makes sense.
