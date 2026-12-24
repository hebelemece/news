---
title: "Mathematicians say Claude Opus 5.6 blocks ordinary research questions"
description: "Claude Opus 5.6’s new safeguards for cryptography and number theory are sending ordinary math research questions to older models, mathematicians say. Anthropic says it will cut false positives."
ref: claude-opus-5-6-math-refusals
category: ai
date: 2026-12-24 07:00:00 +0300
image: /assets/og/claude-opus-5-6-math-refusals-en.png
tldr: "Claude Opus 5.6’s new filters send much math research to the older 5.5 models; researchers are angry and Anthropic promises fixes without a timeline."
points:
  - "Anthropic’s December 21 launch post says the filters trigger on most research in cryptography, number theory, complexity theory and quantum algorithms."
  - "Blocked requests go to Opus 5.5 or Sonnet 5.5; some algebraic geometry and combinatorics questions are caught too."
  - "MathArena’s Jasper Dekoninck says the filters flagged 10 of the first 25 problems; in a preliminary test the model refused half."
  - "Anthropic says it would “rather start too strict” and will reduce false positives quickly, but gives no timeline."
sources:
  - name: The Verge
    title: "Claude is refusing to do a ton of math now"
    url: https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now
  - name: MLQ.ai
    title: "Mathematicians say Claude Opus 5.6 safeguards block their research"
    url: https://mlq.ai/news/mathematicians-say-claude-opus-56-safeguards-block-their-research
  - name: Android Headlines
    title: "Anthropic’s New Claude Opus 5.6 is Blocking So Much Math That Researchers Are Fed Up"
    url: https://www.androidheadlines.com/2026/12/claude-opus-5-6-refuses-math-encryption-rules.html
---

Claude Opus 5.6, which Anthropic released on December 21, is drawing complaints from mathematicians. Its new safeguards for cryptography and number theory, they say, also block math questions that have nothing to do with encryption. In one preliminary test the model refused half the questions.

## What happened

When Anthropic [launched Opus 5.6 and Sonnet 5.6](/2026/12/21/anthropic-releases-claude-opus-5-6-sonnet-5-6/), it wrote that new classifiers would trigger on most research in cryptography, number theory, complexity theory and quantum algorithms. The company said some algebraic geometry and combinatorics work is caught as well. Flagged requests are not refused outright; they are sent to Opus 5.5 or Sonnet 5.5.

The Verge reported on December 23 that the effect is wider than expected:

- Jasper Dekoninck, a PhD student at ETH Zurich who runs the MathArena benchmark, said the filters flagged 10 of the first 25 problems, and the model refused half the questions in a preliminary test. Almost none of MathArena is about cryptography.
- Daniel Litt of the University of Toronto wrote that an arithmetic geometry question was bumped down to 5.5, calling it “absolutely absurd.”
- Ryan Williams of MIT said he tried more than 20 old chats and none related to his work got through.
- Bartosz Naskręcki of Adam Mickiewicz University in Poznań noted that OpenAI’s GPT-6.3 Astra has no similar block.

## Where the sides stand

Anthropic calls the safeguards “conservative” and says it would “rather start too strict.” It says it will reduce false positives quickly but gives no timeline. It argues there is no loss of capability because the 5.5 models remain available. Researchers counter that the newest model is closed to whole fields. The 50% refusal figure comes from one researcher’s preliminary test.

## Why it matters

This is the first visible cost of limiting a frontier model by research field. Stopping new attacks on cryptography is an understandable goal, but number theory is a large part of modern mathematics, and a filter that covers the whole field hits legitimate users. It is unclear whether a vetted-access programme like those for biology and cyber security will come for math and cryptography.

## My take

As someone who builds AI agents at work, I like that the model openly tells users when a request is sent to another model; that is better than the quiet weaker answers of the June safeguard. But a filter that flags 10 of 25 problems looks blunt to me rather than careful. With no such block in rival models, researchers will move to other tools. How fast Anthropic delivers the fix it promises will decide what this choice costs.
