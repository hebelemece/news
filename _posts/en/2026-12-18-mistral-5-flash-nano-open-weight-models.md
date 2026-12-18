---
title: "Mistral releases Mistral 5 Flash and Nano open-weight models"
description: "Mistral released downloadable Mistral 5 Flash and Nano preview models on December 17, trained with Nvidia. They are Europe’s answer to China’s lead in open models, with a licence catch for big companies."
ref: mistral-5-flash-nano
category: ai
date: 2026-12-18 07:00:00 +0300
image: /assets/og/mistral-5-flash-nano-en.png
tldr: "Mistral’s new Nano runs on a single H100, but companies with more than $1 billion in revenue need a separate deal."
points:
  - "Flash has about 422 billion parameters, 24 billion active per request; Nano has 95 billion, about 6.7 billion active."
  - "Both take text and images and support a 1 million token context."
  - "API prices per million tokens: Flash $0.21 in / $0.60 out, Nano $0.105 / $0.30."
  - "The licence is a modified MIT: firms with over $1 billion in annual revenue need a separate agreement, even to self-host."
sources:
  - name: TechCrunch
    title: "Mistral takes aim at China’s open AI dominance with two new models"
    url: https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/
  - name: Trending Topics
    title: "Mistral 5 Builds on Nvidia to Beat China’s Open-Weight Models"
    url: https://www.trendingtopics.eu/mistral-5-nvidia-china-open-weight-models/
  - name: i10x News
    title: "Mistral 5 Flash costs 70% less than Large 4, with a $1B license catch"
    url: https://i10x.ai/news/mistral-5-flash-nano-price-license-benchmarks-open-weights
---

French AI company Mistral released the first two models of its Mistral 5 family on December 17: Flash and Nano. Both are open-weight previews, so anyone can download the weights. With them, Mistral wants to put Europe back into a field that Chinese labs have led for two years.

## What happened

Both models use a mixture-of-experts design: the full model is large, but only part of it runs for each request.

| Model | Total parameters | Active parameters | Hardware |
|---|---|---|---|
| Flash | ~422 billion | 24 billion | 8×H100 or 2×B200 |
| Nano | 95 billion | ~6.7 billion | One H100 |

Both accept text and images and handle a 1 million token context. On Mistral’s API, Flash costs $0.21 per million input tokens and $0.60 per million output tokens; Nano costs half that.

These are Mistral’s first models pre-trained from scratch with Nvidia. Flash saw about 30 trillion tokens of training data, roughly 9% of it from Nvidia. Nvidia CEO Jensen Huang called open models “the lifeblood of innovation”.

## How good are they

Sources do not agree here. In Artificial Analysis scores shared by Mistral, Flash is almost level with DeepSeek V4.1 Flash (40.4 against 40.6) and behind it on the coding agent index (43.1 against 49). TechCrunch reports that Flash trails Kimi K3.1. Some headlines say Mistral “beats” China, but the numbers do not support that; we read it as catching up, not overtaking. There are no independent tests yet, and the model cards say external safety testing is still under way.

## The licence detail

The licence is a modified MIT. Companies with more than $1 billion in annual revenue need a separate agreement with Mistral, even to run the model on their own servers or offer it as a service. In Türkiye that covers the large banks, telecom operators and retailers.

## Why it matters

Open-weight models are the only realistic option for companies that cannot send data outside. DeepSeek, Qwen and Kimi have led that space. A cheap European model that fits on one GPU will make the shortlist for teams with data-residency or privacy concerns. Mistral says the models support about 50 languages; we could not confirm that Turkish is one of them.

## My take

Nano fitting on a single H100 matters more to me than the benchmark table. When you build agents, every tool call that goes to an outside API costs money and raises a data question; a local model that is good enough solves both. But read the licence: “open” does not mean “free” for a large company. I would test Nano on real tasks from my own workflows, with a small test set of my own, before trusting any leaderboard.
