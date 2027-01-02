---
title: "River AI releases a 2.66-trillion-parameter open model trained for $7.5M"
description: "River AI, the startup led by xAI co-founder Igor Babuschkin, released River-1-Base on December 31. It says four people trained the open-weight model in about 60 days for roughly $7.5 million."
ref: river-ai-river-1-base
category: startups
date: 2027-01-02 07:00:00 +0300
image: /assets/og/river-ai-river-1-base-en.png
tldr: "A four-person team at River AI trained a very large open-weight base model on one run costing about $7.5 million, the company says."
points:
  - "River-1-Base has 2.66 trillion parameters, 52.8 billion active per token, and a context window of about one million tokens."
  - "River says the run used 2,304 Nvidia GB300 GPUs for about 1.38 million GPU-hours, or about $7.5M at $5.45 an hour."
  - "On River’s own tests it fixed 59.91% of SWE-bench Verified tasks versus 44.40% for DeepSeek-V4-Pro-Base; it trails on trivia and non-English text."
  - "River raised $1.1 billion in August; Perplexity plans to use the model in its Perplexity Computer product."
sources:
  - name: The Next Web
    title: "Four people trained a giant open AI model for $7.5M, River AI says"
    url: https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million
  - name: Startup Fortune
    title: "River AI says four people built a 2.66 trillion parameter model for $7.5M"
    url: https://startupfortune.com/river-ai-says-four-people-built-a-266-trillion-parameter-model-for-75m/
  - name: Hugging Face
    title: "riverai-org/River-1-Base"
    url: https://huggingface.co/riverai-org/River-1-Base
---

River AI, the startup led by xAI co-founder Igor Babuschkin, released River-1-Base on December 31, an open-weight model with 2.66 trillion parameters. The company says a team of four trained it in about 60 days, and that the main training run cost roughly $7.5 million. The release was one of the top stories on Hacker News on New Year’s Day.

## What happened

River-1-Base is a sparse mixture-of-experts model: of its 2.66 trillion parameters, about 52.8 billion are used for each token. Its context window is about one million tokens. It is a base model, so it predicts text but does not follow instructions or chat; River says it is finishing its own tuned version.

According to River, the run used 2,304 Nvidia GB300 GPUs for about 1.38 million GPU-hours. At an assumed rental price of $5.45 per GPU-hour, that comes to about $7.5 million. The figure covers one run only. It excludes salaries and earlier experiments, and Babuschkin told The Next Web the total was “a bit higher,” without giving a number.

River’s own benchmark results, which have not been independently checked:

| Test | River-1-Base | DeepSeek-V4-Pro-Base |
|---|---|---|
| SWE-bench Verified (base-model version) | 59.91% | 44.40% |
| MATH | 82.18% | 71.24% |

River says the model trails DeepSeek on the SimpleQA and TriviaQA knowledge tests and is weaker on non-English text.

## The company

River raised $1.1 billion in August in a round led by General Catalyst and AMP PBC, with Nvidia and AMD Ventures among the investors. Until now it earned money by helping companies adapt other labs’ models. Perplexity says it will start using River-1-Base in its Perplexity Computer product.

The weights are free to download, but they are 5.32 TB, and a compressed version needs about 1.88 TB of GPU memory to run. The licence allows commercial use, fine-tuning and distillation, but derivatives released publicly must include “River” in their name.

## Why it matters

Until recently, training a model of this size was assumed to take a large lab and hundreds of millions of dollars. If River’s numbers hold, the cost of a frontier-scale base model has dropped to the level of a normal venture round, which changes who can compete.

## My take

The headline number is the training run, not the company: River has $1.1 billion behind it, and no four-person team gets 2,304 GB300s without that. Still, efficiency at this level is real news for startups that want to own their models instead of renting them. The weak point for us in Türkiye is the admitted gap on non-English text; I would test Turkish carefully before building on it.
