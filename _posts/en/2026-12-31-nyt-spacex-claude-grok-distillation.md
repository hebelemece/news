---
title: "NYT: SpaceX staff secretly used Anthropic’s Claude to train Grok"
description: "The New York Times reports that SpaceX engineers used answers from Anthropic’s Claude to improve Grok for more than a year. Elon Musk calls the report “half-truths and outright lies.”"
ref: spacex-claude-grok-distillation
category: ai
date: 2026-12-31 07:00:00 +0300
image: /assets/og/spacex-claude-grok-distillation-en.png
tldr: "The NYT says SpaceX fed Claude outputs into Grok, a practice called distillation that Anthropic’s terms ban; Musk disputes the account."
points:
  - "According to the report, hundreds of people preparing Grok’s training data compared its answers with Claude’s and sometimes fed Claude’s answers straight in."
  - "A coding project aimed to collect 1 million step-by-step Claude solutions and stopped at about 100,000."
  - "After Anthropic complained in November, SpaceX and Tesla staff lost access; Grok trainers remain blocked."
  - "Reuters says SpaceX shares fell more than 3% on the morning of December 30."
sources:
  - name: Reuters (WHBL)
    title: "SpaceX covertly used Anthropic AI to train Grok, New York Times reports"
    url: https://whbl.com/2026/12/30/spacex-covertly-used-anthropic-ai-to-train-grok-new-york-times-reports/
  - name: TNW
    title: "Musk disputes report on SpaceX’s use of Claude to train Grok"
    url: https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation
  - name: IBTimes
    title: "Elon Musk’s SpaceX Reportedly Got Caught Using Claude to Make Grok Smarter. He Denies It."
    url: https://www.ibtimes.com/spacex-used-anthropic-claude-train-grok-3811442
---

SpaceX engineers spent more than a year using answers from Anthropic’s Claude to improve Grok, the chatbot from xAI, according to a New York Times report published on December 30. The practice is known as distillation, and Anthropic’s terms of service forbid it. Elon Musk denies the account.

## What happened

The paper says it spoke to more than a dozen current and former employees. According to the report, hundreds of people who prepare Grok’s training data compared Grok’s answers with Claude’s and at times fed Claude-generated answers directly into Grok. One coding project aimed to gather 1 million examples of Claude solving programming tasks step by step; it stopped at about 100,000.

When access was restricted in January, some engineers reportedly moved to personal accounts and third-party services. In November, after senior Anthropic leaders complained, SpaceX and Tesla staff were told their access was disabled “effective immediately.” Tesla engineers and some SpaceX staff got it back within days; those who train Grok stayed blocked.

On X, Musk said a “microscopic number” of Anthropic coding examples was irrelevant and that he himself had briefly cut off Anthropic usage over “tainted data.” Anthropic and OpenAI declined to comment; SpaceX and Tesla did not respond.

## Where the sides stand

Accounts differ on who cut off access: the NYT points to Anthropic’s complaint, Musk says the decision was his. Reuters, TNW and IBTimes, which reported the story, did not verify the claims independently; the details all rest on the NYT’s sources.

There is a commercial side too. Reuters notes that Anthropic agreed in May to use all of SpaceX’s Colossus 1 facility in Memphis, and Anthropic’s IPO filings show it could pay SpaceX up to $120.5 billion through 2029.

## Why it matters

Distillation means training your own model on a rival model’s outputs, and every major AI lab bans it in its terms. If the report is right, it raises the question of how that ban is enforced in a market where the same companies are both customers and competitors. At his April trial against OpenAI, Musk said xAI had “partly” distilled OpenAI’s models.

## My take

As someone who builds agents on top of these APIs, I suspect few people read the clause about not using outputs to train a competing model. This story shows that clause is a real weapon between the big players. We don’t know today which side’s account is right, but if Anthropic did win the right to audit SpaceX’s usage, how closely providers can watch their customers becomes a debate of its own.
