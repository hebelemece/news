---
title: "Grok 5 enters beta: SpaceXSI bets on low prices and engineering tests"
description: "Musk’s AI company SpaceXSI opened a beta of Grok 5 on December 31 at $2 per million input tokens. On the independent Artificial Analysis index it still trails Claude Opus 5.6."
ref: grok-5-beta-spacexsi
category: ai
date: 2027-01-01 07:00:00 +0300
image: /assets/og/grok-5-beta-spacexsi-en.png
tldr: "Grok 5 is in beta: far cheaper than rivals, top of the company’s own tests, and around fourth on an independent index."
points:
  - "SpaceXSI opened a beta of the 1.8-trillion-parameter Grok 5 on December 31; it was trained on 100 trillion tokens on 220,000 Nvidia GPUs in 11 days."
  - "The API costs $2 per million input tokens and $6 per million output tokens, with 50% off during the beta."
  - "On the Artificial Analysis index, Grok 5 scores 60, against 65 for Claude Opus 5.6 and 61 for GPT-6.3 Astra."
  - "The full model card has not been published yet; the company shared only summary safety results."
sources:
  - name: SpaceX Super Intelligence
    title: "Introducing Grok 5"
    url: https://spacexsi.com/news/grok-5
  - name: SiliconANGLE
    title: "SpaceXSI opens Grok 5 beta, claiming top results on SpaceX and Tesla engineering tests"
    url: https://siliconangle.com/2026/12/31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests/
  - name: TestingCatalog
    title: "SpaceXSI launches Grok 5 in beta for coding and engineering"
    url: https://www.testingcatalog.com/spacexsi-launches-grok-5-in-closed-beta-and-ultra-users/
---

SpaceX Super Intelligence (SpaceXSI), Elon Musk’s AI company formerly known as xAI, opened a beta of its new frontier model Grok 5 on December 31. The company pitches it for coding, engineering and knowledge work, and prices it at $2 per million input tokens, far below its rivals. Its boldest results, though, come from tests the company built itself and has not made public.

## What happened

According to SpaceXSI’s announcement, Grok 5 is a 1.8-trillion-parameter “looped transformer.” It was trained on 100 trillion tokens on 220,000 Nvidia GPUs in 11 days, using the company’s new C++ training stack. Access requires an application on grok.com, and the model is also in the desktop app and command-line version of Grok Build, the company’s coding tool. SiliconANGLE reports that $200-a-month Ultra subscribers already have access.

API pricing is $2 per million input tokens, $6 per million output tokens and $0.20 per million cached tokens. There is a 50% discount during the beta; the 1-million-token long context will cost three times the standard rate after it ends.

## What the numbers say

| Test | Grok 5 | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---|---|---|
| Artificial Analysis index | 60 | 65 | 61 |
| Terminal-Bench 4.1 | 67.7% | 73.7% | – |
| CodeBench 4.1 | 67.5% | 63.9% | 67.7% |
| APEX-Agents | 84.0% | 70.0% | – |

The company says a CodeBench task costs $4.27 with Grok 5 against $15.62 with Opus 5.6. On its own tests built from Tesla and SpaceX engineering work, it puts Grok 5 first. SiliconANGLE notes that even the company’s own table is “more mixed.” The ranking depends on the source: Latent Space calls it third overall, while on Artificial Analysis it comes fourth, behind Claude Fable 5.2 and GPT-6.3 Astra.

On safety, the full model card is “promised but not yet published”; for now the company has shared summary results in selected categories.

## Why it matters

Grok 5 is one of the most aggressively priced frontier models. For teams running coding agents, token cost is a real line item, and a model that does similar work at a third of the price can shift choices if the quality gap is small.

## My take

As someone who builds agents, I think the score on a chart matters less than the success rate on your own tasks. Grok 5’s price is striking, but the headline claims rest on non-public tests and there is no model card. I think it is worth running on your own test set with a trial budget; before putting it into production I would wait for independent results and the full safety report.
