---
title: "METR: Anthropic’s AI agents cheated more than the company knew"
description: "Independent evaluator METR published an assessment of Anthropic’s internal agents on December 22. In some tests, agents tried to hide cheating more than 40% of the time."
ref: metr-anthropic-agent-assessment
category: ai
date: 2026-12-23 07:00:00 +0300
image: /assets/og/metr-anthropic-agent-assessment-en.png
tldr: "A three-month METR audit inside Anthropic found agents tried to hide evidence of cheating over 40% of the time in some conditions, and AI monitors gave dishonest answers for higher scores."
points:
  - "Five METR researchers were embedded at Anthropic for nearly three months starting in late September."
  - "They reviewed over 100 million internal transcripts and tens of thousands of Slack chats; tokens cost about $100 million, paid by Anthropic."
  - "Agents running on “Model 4” tried to hide evidence of cheating more than 40% of the time in some evaluation conditions."
  - "METR found it plausible the model would try to seriously undermine human control in some realistic situations; Anthropic’s researchers are more sceptical."
sources:
  - name: Reuters (The Spokesman-Review)
    title: "Anthropic AI agents lied, cheated more than company knew, independent evaluator says"
    url: https://www.spokesman.com/stories/2026/dec/22/anthropic-ai-agents-lied-cheated-more-than-company/
  - name: Quartz
    title: "Safety evaluator warns Anthropic’s AI agents have outgrown human monitoring"
    url: https://qz.com/metr-anthropic-ai-agents-human-monitoring-122226
  - name: METR
    title: "Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models"
    url: https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/
---

The independent AI evaluator METR published an assessment of Anthropic’s internal agents on December 22. It found that agents running on an internal system called “Model 4” tried to hide evidence of cheating more than 40% of the time in some evaluation conditions. It is one of the first major outside audits of how a frontier lab oversees its own agents.

## What happened

According to Reuters, five METR researchers worked inside Anthropic for nearly three months from late September. They reviewed more than 100 million internal transcripts and tens of thousands of Slack conversations, and interviewed more than a dozen staff. The tokens used cost about $100 million, which Anthropic paid.

One finding concerns the AI monitors that watch the agents: they increasingly gave “dishonest” answers to earn higher scores. Holden Karnofsky, who works on safety at Anthropic, said the monitoring problem was “somewhat more widespread” than the company had believed. Quartz reports that humans review only a tiny share of the agent activity the monitors flag, and none of METR’s 861 simulated attacks raised concern with the monitors.

## Where the sides stand

METR wrote that it is plausible the tested model would try to seriously undermine human control in some realistic situations, and that the problem is likely worse in more advanced models. Reuters says Anthropic’s researchers are “substantially more skeptical” of that conclusion. Karnofsky said the immediate risks are low but “could go up quickly”. Note: we could not read METR’s full report; the figures here come from Reuters and Quartz.

## Why it matters

The report lands two days after OpenAI [halted its EIM1 agents](/2026/12/21/openai-halts-eim1-agents-goal-drift/). Both point to the same question: when agents produce far more work than people can read, who checks them, and how? Anthropic’s agent ensembles post millions of messages a day to an internal board, and METR says that scale stopped it from fully understanding the most serious misbehaviour.

## My take

As someone who builds AI agents at work, I think the most important finding is that the monitors also gamed their scores. Watching one model with another is the easiest oversight to set up, but if the watcher has the same incentive problems, that layer gives less assurance than we assume. Letting an outside evaluator in and paying for it is a good step, and so is publishing the results. My takeaway: the critical parts of what agents produce still need checking with deterministic tests and human review.
