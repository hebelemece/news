---
title: "Z.ai opens the weights of its 754-billion-parameter GLM-5.4"
description: "China’s Z.ai published the weights of GLM-5.4, a looped Transformer model, on Hugging Face on December 23. The license is open to most companies but requires a security review for very large model providers."
ref: glm-5-4-open-weights
category: ai
date: 2026-12-25 07:00:00 +0300
image: /assets/og/glm-5-4-open-weights-en.png
tldr: "Z.ai released GLM-5.4’s roughly 754-billion-parameter weights on Hugging Face; the default build is 780 GB and the license limits very large model providers."
points:
  - "The weights went up on Hugging Face as zai-org/GLM-5.4 on December 23; since November 23 the model had only been available in Z.ai’s products and API."
  - "It is a looped Transformer that runs a 28-layer block twice, with about 754 billion parameters and a 1 million-token context window."
  - "The default 8-bit build is about 780 GB; the full-precision BF16 build is about 1.5 TB."
  - "API pricing is $1.40 per million input tokens and $4.40 per million output tokens."
sources:
  - name: Crypto Briefing
    title: "Z.ai releases open-source GLM-5.4 weights on Hugging Face"
    url: https://cryptobriefing.com/zai-releases-open-source-glm-5-4-weights/
  - name: CellCog
    title: "GLM-5.4 Is Now Open: Weights, License, Size and API Price"
    url: https://cellcog.ai/blog/glm-5-4/
  - name: VKTR
    title: "Z.ai’s GLM-5.4 Runs Its Layers Twice to Rival 2T–3T-Parameter Models"
    url: https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/
---

Chinese AI company Z.ai, formerly Zhipu AI, released the weights of its flagship GLM-5.4 model on Hugging Face on December 23. The roughly 754-billion-parameter model uses a “looped Transformer” design that runs its layers twice. That makes it one of the largest models anyone can now download and run on their own servers.

## What happened

GLM-5.4 was announced on November 23 but only offered inside Z.ai’s own products: GLM Coding Plan, ZCode and Z.ai Chat. API access opened on December 2. The company had said it needed to finish safety hardening before releasing the weights.

The key facts:

- **Architecture:** a 28-layer block from the GLM-5 base runs twice for every token, adding depth without adding parameters.
- **Context:** 1 million input tokens.
- **Size:** the default 8-bit build is about 780 GB; the BF16 build is about 1.5 TB.
- **Serving:** it runs locally with open-source frameworks such as SGLang and vLLM.
- **Price:** $1.40 per million input tokens and $4.40 per million output tokens on the API, the same as GLM-5.3.

Z.ai says the model reaches intelligence “comparable to 2T–3T parameter models,” but it has not published benchmark scores for the flagship. That claim has not been independently confirmed.

## The license detail

The license is close to MIT: most companies can use, modify and sell products built on the model. The exception is very large companies that sell access to AI models. Those above a yearly revenue threshold must pass a Z.ai security review before commercial use. Sources differ on the threshold: CellCog says $10 billion, while a developer analysis reports that the license file was first committed with $10 billion and changed to $1 billion a few hours later on release day. Only the official license text can settle it.

## Why it matters

Open-weight models let companies that cannot send data outside run strong models on their own infrastructure. In Türkiye that matters for sectors with strict data-localisation rules, such as the public sector, banking and health. On the other hand, a 780 GB model needs serious GPU capacity, which in practice still pushes most organisations toward an API or a cloud provider.

## My take

The looped design is the most interesting part of this release to me: reusing the same layers instead of adding more parameters. If it holds up, it shows size is not the only way to make models better. Without published benchmarks, though, I treat the “on par with 2–3 trillion-parameter models” claim with caution. For anyone thinking of using it in coding agents, the real question is how consistent it stays on long tasks, and independent tests will answer that.
