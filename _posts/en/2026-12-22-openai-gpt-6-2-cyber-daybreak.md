---
title: "OpenAI GPT-6.2 Cyber: an exploit-finding model for vetted defenders"
description: "OpenAI released GPT-6.2 Cyber on December 21 to selected security teams in its Daybreak Red programme. It finds and patches flaws in compiled software and firmware, and is not open to the public."
ref: openai-gpt-6-2-cyber
category: ai
date: 2026-12-22 07:00:00 +0300
image: /assets/og/openai-gpt-6-2-cyber-en.png
tldr: "OpenAI’s GPT-6.2 Cyber finds and patches flaws in binaries and firmware, but only vetted Daybreak Red customers can use it."
points:
  - "GPT-6.2 Cyber went to selected Daybreak Red customers on December 21; it is also coming to Amazon Bedrock."
  - "On ExploitBench Plus it reached code execution in 82.7% of cases, against 63.5% for Gemini Titanium and 36.5% for Claude Mythos 5.2 (OpenAI’s figures)."
  - "Daybreak Red customers also get GPT-6.3 Astra with fewer refusals; the wider Daybreak Blue tier can test older models."
  - "OpenAI added controls that block high-risk activity even for approved users and plans a cryptography pilot; pricing was not disclosed."
sources:
  - name: OpenAI
    title: "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak"
    url: https://openai.com/index/introducing-gpt-6-2-cyber/
  - name: SiliconANGLE
    title: "OpenAI launches GPT-6.2 Cyber to find exploits and patch the bugs behind them"
    url: https://siliconangle.com/2026/12/21/openai-launches-gpt-6-2-cyber-to-find-exploits-and-patch-the-bugs-behind-them/
  - name: TestingCatalog
    title: "OpenAI launches GPT-6.2 Cyber for Daybreak defenders"
    url: https://www.testingcatalog.com/openai-launches-gpt-6-2-cyber-for-daybreak-defenders/
---

OpenAI released GPT-6.2 Cyber on December 21, a model built to find security flaws, write working exploits for them and then patch the bugs. It is not a public product: only selected companies in Daybreak Red, OpenAI’s tier for authorised offensive security testing, can use it. The release is the latest step in a race between AI labs to give defenders their strongest hacking models first.

## What happened

OpenAI calls GPT-6.2 Cyber its strongest model for finding exploits, fixing the bugs behind them and red-teaming its own patches. Its focus is compiled software: it works on binaries and firmware without needing the source code. According to SiliconANGLE, when it had no working test environment it sometimes built its own emulator to run the firmware.

OpenAI published these results, which have not been checked independently:

| Test | GPT-6.2 Cyber | Comparison |
|---|---|---|
| ExploitBench Plus (Chrome flaw to code execution) | 82.7% | Gemini Titanium 63.5%, Claude Mythos 5.2 36.5% |
| ExploitGym, standard settings | 78.3% | 75.4% with ASLR and stack canaries on |

OpenAI says the model used less than a fifth of the output tokens Gemini Titanium needed. In internal tests it chained six flaws in a network appliance’s firmware into remote root access, and found an authentication bypass in an internet-facing firewall in about two hours.

## Who gets access

- **Daybreak Red:** selected customers get GPT-6.2 Cyber, also through Amazon Bedrock, plus GPT-6.3 Astra with fewer refusals.
- **Daybreak Blue:** a larger group can test GPT-6 Astra and GPT-6.1 Sol with fewer refusals.
- OpenAI plans to widen access in the new year. It has not published pricing.

OpenAI says it held back wider access until it tightened account security and misuse monitoring, and added controls that block high-risk activity even for approved users. A separate pilot, Daybreak for Cryptography, will give trusted researchers access while general use for breaking widely used encryption stays restricted.

## Why it matters

The same model that patches a firewall can break into one. OpenAI’s answer is gated access, and the comparison it chose is telling: its rivals are Google’s [Gemini Titanium, which we covered on December 17](/2026/12/17/google-gemini-titanium-cyber-model-chromium/), and Anthropic’s Claude Mythos 5.2. For companies that ship routers, appliances or industrial devices, these tools could find old bugs in firmware nobody has read in years, but the vendors without access will not see them first.

## My take

As a backend developer who has spent the past year building AI agents, I find the binary focus the most important part: most real-world vulnerable code is firmware and closed software, not neat open-source repos. I also think the gate is the right call for now, but it creates two classes of defenders: big vendors with Daybreak Red access and everyone else. I would like to see OpenAI say how small vendors and national CERTs, including Türkiye’s USOM, can get in. The benchmark numbers are OpenAI’s own, so I would wait for independent tests before treating the lead over Google and Anthropic as settled.
