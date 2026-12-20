---
title: "Anthropic’s next Claude Opus will block LLM pretraining research"
description: "Anthropic said on December 18 that its next Claude Opus model will refuse to help with large language model pretraining research. The company worries AI could speed up its own development too fast."
ref: anthropic-blocks-pretraining-research
category: ai
date: 2026-12-20 07:00:00 +0300
image: /assets/og/anthropic-blocks-pretraining-research-en.png
tldr: "Anthropic’s next Opus will refuse LLM pretraining research and hand blocked requests to an older model."
points:
  - "Blocked areas: pretraining data, tokenizers, model architectures, optimizers and scaling."
  - "General coding and machine learning that is not about LLMs are not affected."
  - "In the Claude apps, blocked requests fall back to an older model, with a visible notice."
  - "Anthropic has delayed its next major pretraining run by at least six weeks."
sources:
  - name: Implicator.ai
    title: "Anthropic Will Block Claude From LLM Pretraining Research"
    url: https://www.implicator.ai/anthropic-blocks-claude-pretraining-research/
  - name: Interesting Engineering
    title: "Anthropic limits Claude’s LLM research capabilities over safety risks"
    url: https://interestingengineering.com/ai-robotics/anthropic-claude-restricts-llm-research-capabilities
  - name: iClarified
    title: "Anthropic Says Next Claude Opus Will Block LLM Pretraining Research"
    url: https://www.iclarified.com/104628/anthropic-says-next-claude-opus-will-block-llm-pretraining-research
---

Anthropic says its next Claude Opus model will not help with research on pretraining large language models. The announcement came on December 18 from Sam McCandlish, the company’s co-founder and Responsible Scaling Officer. The reason given is the risk that AI speeds up its own development faster than people can keep it under control.

## What happened

The restriction covers five areas: pretraining data, tokenizers, model architectures, optimizers and scaling. According to Implicator, it applies to all users by default and at every model size. In the Claude apps, a blocked request falls back to an older Claude model, and the user is told so. Developers on the API can opt in to the same fallback.

General software development and machine learning that is not about LLMs are out of scope. Interesting Engineering gives fraud detection, recommendation engines and financial forecasting as examples. Most reinforcement learning and kernel work also stays open for now, although Anthropic says more restrictions may follow.

The company also said it has changed how it trains models since Claude Fable 5.2 in November. The aim is to keep released models from going far beyond Claude Opus 5.5 in LLM research. Anthropic’s own internal models are exempt. Its next major pretraining run has been delayed by at least six weeks.

## The reasoning and the reaction

McCandlish says the main risk lies in algorithmic improvements that cut the number of chips needed for training. He argues that a discovery that took humans a year could take a model hours. The company admits there will be false positives and that some legitimate work will be blocked; it has not published a false-positive rate. “We expect this approach to be unpopular,” McCandlish said, as quoted by Implicator.

An earlier safeguard in June quietly gave weaker answers without telling users. McCandlish called that the wrong choice; the new restriction will be visible. Elon Musk said its reach was too wide, and some commentators accused Anthropic of pulling up the ladder behind it.

## Why it matters

This is one of the first cases of a major AI company deliberately limiting what a commercial model can do in a specific field. Companies, universities and independent researchers working on AI may now have to use other models for this work. No release date was given for the next Opus.

## My take

As a backend developer who builds AI agents at work, I don’t expect this to touch my day-to-day work. But drawing the line is hard: ordinary engineering work that happens to mention a “tokenizer” or an “optimizer” could get caught. Making the block visible is the right call; a tool that quietly gets worse is far more harmful than one that clearly says no. Whether this actually works will depend on what the other labs do.
