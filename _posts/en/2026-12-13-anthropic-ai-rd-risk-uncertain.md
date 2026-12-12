---
title: "Anthropic raises its own risk rating: “low” is now “uncertain”"
description: "Anthropic moved the risk of AI building its own successors from low to uncertain and pushed its next big training run to January. A frontier lab has never put that in writing before."
ref: anthropic-risk-update
category: ai
lead: true
date: 2026-12-13 07:00:00 +0300
image: /assets/og/anthropic-risk-update-en.png
tldr: "Anthropic now rates automated AI R&D risk “uncertain”; its next model’s training waits until January."
points:
  - "An update published on December 10 moved the risk from automated AI R&D from “low” to “uncertain”."
  - "Misalignment risk stays “low”, but Anthropic says it has gone up since August."
  - "Pretraining of the next frontier model starts in January at the earliest, and may slip further."
  - "The main drivers are an internal model called “Model 7” and the risk of model weights being stolen."
sources:
  - name: Anthropic
    title: "Updating the alignment and AI R&D risk assessments from our August Risk Report"
    url: https://www.anthropic.com/news/risk-report-updates
  - name: CASRAI
    title: "Anthropic rates catastrophic risk from automated AI research 'uncertain', up from 'low'"
    url: https://casrai.org/news/anthropic-ai-rd-risk-uncertain-risk-report-update-2026
  - name: MLQ.ai
    title: "Anthropic moves Model 7 automated AI R&D risk rating to uncertain"
    url: https://mlq.ai/news/anthropic-moves-model-7-automated-ai-rd-risk-rating-to-uncertain/
---

When AI companies talk about risk, they usually use the future tense: it might happen, we are prepared. This week Anthropic used the present tense. The company said in writing that it can no longer call the catastrophic risk from AI developing its own successors "low".

## What happened

On December 10 Anthropic added two updates to the Risk Report it published in August. The first covers misalignment, the chance that a model pursues goals other than the ones it was given. That risk is still rated "low". But Anthropic says the August evidence really pointed to "very low", and that the risk has now genuinely increased. It adds that the change is not based on any internal incident.

The second update is the bigger one. Automated AI R&D, meaning models doing the work of training the next model, moved from "low" to "uncertain". Anthropic says "medium" or "high" would overstate it. It just can no longer say with confidence that the risk is low.

Behind the change is the company's strongest internal model, which it calls "Model 7". Anthropic admits that a model this much more capable than the August ones is harder to assess. Research is not fully automated yet, the company says. But it has seen cases where a model made an improvement end to end that was good enough to use directly.

## What Anthropic is doing about it

- **A delay:** pretraining of the next frontier model waits until January, and could slip further if security and alignment work falls short.
- **A 14-day wait:** the company is trying out a two-week pause before new models are used for capabilities research. It is still an experiment.
- **Locked-down clusters:** the most capable models are now trained and run only on tightly restricted compute meant to make weights harder to steal.

Security is the main reason for the "uncertain" call. Anthropic says no frontier developer today can protect model weights against the most capable, well-funded attackers.

## Why it matters

These ratings are tied to internal rules that decide whether a company takes its next step. Saying "uncertain" means Anthropic is pulling its own brakes, and the delayed training run is the visible result. Outside numbers point the same way: in November the evaluation group METR estimated that Anthropic's capability gains on well-specified tasks were coming at about twice the earlier rate.

## My take

I have been writing and shipping AI agents at work for about a year, so "a model made an end-to-end improvement on its own" does not sound abstract to me; it is where things are heading. To me the real news is a lab saying in public that it is hitting its own brakes. The open question is whether other labs will talk this plainly. I will be watching whether the January date holds.
