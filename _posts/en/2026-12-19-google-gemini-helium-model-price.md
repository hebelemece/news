---
title: "Google releases Gemini Helium: a faster mid-tier model at the same price"
description: "Google made Gemini Helium available to everyone on December 18. It replaces Gemini 4 Hydrogen and costs $1.50 per million input tokens and $7.50 per million output tokens."
ref: gemini-helium
category: ai
date: 2026-12-19 07:00:00 +0300
image: /assets/og/gemini-helium-en.png
tldr: "Google’s new everyday model, Gemini Helium, costs the same as Hydrogen but runs faster and uses fewer tokens."
points:
  - "Pricing is $1.50 input and $7.50 output per million tokens; Flex and Batch cost half."
  - "Context window is 1,048,576 tokens; the API model ID is gemini-helium."
  - "It scores 55 on the Artificial Analysis Intelligence Index, against 50 for Hydrogen."
  - "Its hallucination rate on the same benchmark suite is 18%, against 8% for Hydrogen."
sources:
  - name: The Decoder
    title: "Google launches Gemini Helium, a fast new AI model for everyday work and AI agents"
    url: https://the-decoder.com/google-launches-gemini-helium-a-fast-new-ai-model-for-everyday-work-and-ai-agents/
  - name: VentureBeat
    title: "Google launches new, faster, more capable low-end AI model Gemini Helium at $1.50/$7.50 and 251 tokens per second"
    url: https://venturebeat.com/technology/google-launches-new-faster-more-capable-low-end-ai-model-gemini-helium-at-1-50-7-50-and-251-tokens-per-second
  - name: Android Authority
    title: "Google introduces Gemini Helium, the faster and more efficient model replacing Hydrogen"
    url: https://www.androidauthority.com/google-introduces-gemini-helium-3748410/
---

Google released a new model, Gemini Helium, on December 18. Helium is the company’s mid-tier model for everyday work and AI agents, and it replaces Gemini 4 Hydrogen. The price has not changed: $1.50 per million input tokens and $7.50 per million output tokens.

## What happened

Google also dropped the “4” from the model’s name. Helium is available worldwide from day one:

- **Where:** the Gemini API, AI Studio, Antigravity and the Gemini app for everyone. AI Pro and Ultra subscribers also get it in AI Mode in Search.
- **Agent:** Helium is the default model for the new Gemini agent.
- **Technical:** the API model ID is `gemini-helium`, with a 1,048,576-token context window. The “minimal” thinking level is back.
- **Pricing:** $1.50 / $7.50 standard; $0.75 / $3.75 in Flex and Batch modes.

Google says Helium matches Hydrogen’s top intelligence score with more than 40% fewer output tokens and runs coding turns up to twice as fast.

## What independent tests say

| Benchmark | Helium | Hydrogen |
|---|---|---|
| Artificial Analysis Intelligence Index v5.1 | 55 | 50 |
| AA-Omniscience hallucination rate | 18% | 8% |

On speed, VentureBeat reports 251 tokens per second (188 for Hydrogen); that figure appears only in this source. Sources differ slightly on Terminal-Bench 4.1: The Decoder’s text says 62% while its own table and VentureBeat say 60%. We go with the table.

VentureBeat also flags two things for developers: the model ignores the `temperature` and `top_p` parameters, and explicit caching is not supported.

## Why it matters

Models in this tier are the ones products call most often. Using fewer tokens at the same price shows up directly on the bill. But a hallucination rate more than twice as high calls for care wherever factual accuracy matters.

## My take

As someone who builds agents at work, the first number I look at here is not the intelligence score but the jump in hallucinations. One made-up parameter in a tool call can break a whole agent run. Ignoring `temperature` can also quietly change how existing integrations behave. Before moving off Hydrogen, I think running both models side by side on your own evaluation set is a must.
