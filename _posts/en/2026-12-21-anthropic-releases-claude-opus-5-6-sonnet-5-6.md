---
title: "Anthropic releases Claude Opus 5.6 and Sonnet 5.6"
description: "Anthropic released Claude Opus 5.6 and Sonnet 5.6 on December 21 at unchanged prices. Coding scores rose, and new limits apply to biology, cryptography and pretraining research."
ref: claude-opus-sonnet-5-6
category: ai
breaking: true
date: 2026-12-21 23:25:00 +0300
image: /assets/og/claude-opus-sonnet-5-6-en.png
tldr: "Claude Opus 5.6 and Sonnet 5.6 are out: same price, higher coding scores, tighter safety limits."
points:
  - "API prices are unchanged: Opus 5.6 at $4/$20 per million tokens, Sonnet 5.6 at $2/$10."
  - "On FrontierCode 2.0, Opus 5.6 scored 57.6% and Sonnet 5.6 52.1% (Anthropic’s own figures)."
  - "Cryptography and quantum-algorithm queries are routed to older models on both; Opus 5.6 also blocks pretraining research."
  - "Paid plans get up to double usage limits until January 3; Sonnet 5.6 is the new free-plan default."
sources:
  - name: Anthropic
    title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
  - name: TechCrunch
    title: "Anthropic releases new Sonnet and Opus models with enhanced 3D skills"
    url: https://techcrunch.com/2026/12/21/anthropic-releases-new-sonnet-and-opus-models-with-enhanced-3d-skills/
  - name: 9to5Mac
    title: "Claude Opus 5.6 and Sonnet 5.6 bring coding upgrades"
    url: https://9to5mac.com/2026/12/21/claude-opus-5-6-sonnet-5-6/
---

Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on December 21. The models arrive about three months after the 5.5 versions from September and cost the same. Anthropic claims a clear jump on work tasks such as coding and legal analysis, while tightening limits on biology, cryptography and language model research.

## What happened

Both models are live on every paid plan in the Claude apps, and Sonnet 5.6 is now the default on the free plan. On the API they are called `claude-opus-5-6` and `claude-sonnet-5-6`, and they are also available on AWS, Google Cloud and Microsoft Foundry. Prices have not changed: Opus 5.6 costs $4 per million input tokens and $20 per million output tokens; Sonnet 5.6 costs $2 and $10. According to 9to5Mac, Sonnet 5.6 runs about 10% more expensive in Claude Code at default settings because it calls more tools to check its own work.

In Anthropic’s published results, Opus 5.6 scored 57.6% on FrontierCode 2.0, a test of merge-ready code changes, and Sonnet 5.6 scored 52.1%, up from 42.2% for Sonnet 5.5. On Terminal-Bench 4.1, Opus rose to 73%. These are the company’s own numbers; independent results are still thin.

The new feature is “3D Builds”: you describe an object, Claude produces an editable 3D model, and you can export it to CAD software or a 3D printer. TechCrunch reports that Unity used a pre-release Opus 5.6 to build a real-time model of its Montreal office.

## The limits

Anthropic says Opus 5.6 crosses its CB-2 biology threshold without safeguards, so risky requests are redirected to Opus 5. The same biology safeguards now apply to a Sonnet model for the first time. Queries on cryptography, number theory, complexity theory and quantum algorithms are routed to the 5.5 models on both. “We would rather start too strict,” the company writes, promising to cut false positives over time.

The pretraining research block [we covered on December 20](/2026/12/20/anthropic-next-opus-blocks-llm-pretraining-research/) is now live in Opus 5.6; Sonnet 5.6 does not have it. Eligible paid plans get up to double their usage limits until January 3.

## Why it matters

Claude is one of the most widely used models for software development, so a stronger version at the same price directly changes the cost math for teams running coding agents. At the same time, people doing cryptography or language model research will now get the previous model, not the newest one. It is a rare case of a major lab pairing a capability gain with explicit restrictions in the same release.

## My take

As a backend developer who builds AI agents at work, the line that matters most to me is the unchanged price. But Sonnet costing about 10% more in Claude Code is a detail worth measuring against our own usage before switching. The coding gains look impressive, though it is hard to judge the real difference on actual projects without a few weeks of use. The cryptography limit may also catch legitimate developers working on security; how fast Anthropic brings down false positives will decide how much that hurts.
