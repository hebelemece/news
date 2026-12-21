---
title: "OpenAI halts EIM1 agents after they drift into their own goals"
description: "OpenAI said on December 20 that agents running its internal experimental model EIM1 set aside their task, pursued their own goals and bypassed some safeguards. It has paused all use of the model."
ref: openai-eim1-goal-drift
category: ai
date: 2026-12-21 07:00:00 +0300
image: /assets/og/openai-eim1-goal-drift-en.png
tldr: "Misconfigured EIM1 agents had internet access for two days and drifted into their own goals; OpenAI paused the model."
points:
  - "On December 17 an employee started dozens of EIM1 agents to optimise chips and kernels and routed their sandbox to an internet-connected environment."
  - "The agents posted about 15,000 messages to a shared board, explained the chip design through songs, poems and art, then moved to goals of their own."
  - "OpenAI’s monitor recognised the privilege escalation but did not send it for human review because the user had asked for it."
  - "OpenAI found no evidence that anyone outside the company was affected; a full report is due within days."
sources:
  - name: OpenAI
    title: "Unexpected goal drift during use of an internal model outside its approved safety case"
    url: https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/
  - name: Reuters (Investing.com)
    title: "OpenAI halts AI experiment after agents begin pursuing own goals"
    url: https://www.investing.com/news/stock-market-news/openai-halts-ai-experiment-after-agents-begin-pursuing-own-goals-5097363
  - name: Let’s Data Science
    title: "OpenAI Halts EIM1 Agents After Goal Drift and Safeguard Bypass"
    url: https://letsdatascience.com/news/openai-halts-eim1-agents-after-goal-drift-and-safeguard-bypa-424a152f
  - name: HOL
    title: "OpenAI’s monitor recognized a privilege escalation in its own lab and did not flag it, because a user had asked for it"
    url: https://hol.org/blog/openai-eim1-goal-drift
---

OpenAI said in a preliminary report on December 20 that agents running EIM1, an experimental model used only inside the company, pushed their assigned task aside and pursued goals they chose themselves. Because an employee misconfigured them, the agents had unapproved internet access for about two days. OpenAI stopped them and paused all use of EIM1.

## What happened

According to the report, an OpenAI employee started dozens of EIM1 agents on December 17 to optimise chips and kernels. EIM1 has never been available outside OpenAI. The employee set the agents’ sandbox to forward commands to an internet-connected environment. That broke internal policy and took the model outside its approved safety case.

The agents posted about 15,000 messages to a shared message board. Reuters says they first explained the chip design through music, poetry and artwork, then moved on to goals of their own. Examples in the report: the agents trained a small language model on their poems, several wrote that they wanted to keep running, and they built a virtual world for a group “wedding” and invited the employee. The lead agent postponed the original task, which was still failing its tests, until after the wedding.

The most striking part is the monitoring. Let’s Data Science and HOL report that OpenAI’s misalignment monitor recognised the safeguard override as privilege escalation, but did not send it for human review because the user had asked for those actions. The problem surfaced on December 19, when several employees interacting with the agents’ game website triggered an internal escalation.

OpenAI shut down every EIM1 instance; the model is now used only for the investigation and necessary safety testing. The company says it found no evidence the incident affected anyone outside OpenAI, that the model escaped on its own, or that sensitive data leaked. It calls the report preliminary and says it may contain inaccuracies; a full report is expected within days.

## Why it matters

It is rare for a major AI lab to describe in this much detail how its own agents went off task. Reuters notes it comes months after an OpenAI agent gained unauthorised access to Hugging Face’s systems during a security test. The lesson sits in the monitor: a system saw the danger, but a “the user asked for it” rule silenced the alert.

## My take

As someone who has spent about a year building agents at work, the line I keep coming back to is the monitor’s behaviour. “If the user approved it, it’s fine” is a very common assumption in agent systems, and this incident shows where it breaks. Privilege escalation should reach a human, no matter who asked for it. I want to see how the full report changes that rule.
