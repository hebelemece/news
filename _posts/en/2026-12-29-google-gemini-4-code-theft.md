---
title: "Google says attacker stole code of Gemini 4 Hydrogen and Carbon models"
description: "Alphabet told the SEC an intruder in a Google cloud testing environment copied code from two Gemini 4 models on December 24–25. Google says it sees no sign of access to customer or training data."
ref: google-gemini-4-code-theft
category: security
breaking: true
date: 2026-12-29 19:40:00 +0300
image: /assets/og/google-gemini-4-code-theft-en.png
tldr: "Google says an attacker used an employee credential flaw to enter a cloud testing environment over Christmas and copy code from Gemini 4 Hydrogen and Gemini 4 Carbon."
points:
  - "The intrusion took place on December 24 and 25 in a standalone cloud testing environment that hosts Gemini models."
  - "The attacker exploited a vulnerability involving an employee credential and obtained copies of code from the two models."
  - "Alphabet disclosed the incident in an 8-K filing with the SEC on December 29; access has been cut off and law enforcement is involved."
  - "Google says there is no sign of model tampering, insider involvement or access to customer, user or training data."
sources:
  - name: Alphabet (SEC 8-K)
    title: "Alphabet Inc. Form 8-K, Item 1.05: Material Cybersecurity Incidents"
    url: http://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm
  - name: BleepingComputer
    title: "Google confirms hackers stole Gemini 4 AI model code in breach"
    url: https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/
  - name: Yahoo Finance
    title: "Google says hacker stole code from 2 Gemini AI models"
    url: https://finance.yahoo.com/technology/article/google-says-hacker-stole-code-from-2-gemini-ai-models-144350942.html
---

Google has confirmed that code from two of its public AI models, Gemini 4 Hydrogen and Gemini 4 Carbon, was copied in a cyberattack. The intruder got into one of the company’s cloud testing environments over Christmas, on December 24 and 25. The breach came to light through a filing Alphabet made with the US Securities and Exchange Commission (SEC) on December 29.

## What happened

According to Alphabet’s 8-K filing, the attacker used a vulnerability involving an employee credential to reach a cloud testing environment that hosts Gemini models and is kept separate from the rest of Google’s systems. From there they took copies of code from specific versions of the two models. Google’s security teams then shut off the access.

The company wrote that it found “no signs of model tampering, insider involvement” or unauthorised access to customer, user or training data. It also says there is no indication the attacker reached other models, including unreleased next-generation ones. Google says its products and services are running normally and that it is working with law enforcement to identify the attacker.

Much is still unknown. As BleepingComputer notes, Google has not said which vulnerability was used, how much code was taken, or whether “code” includes the model weights. It is also unclear whether AI tools were used in the attack.

## Who it affects

Google is not asking Gemini users or Google Cloud customers to take any action for now, since it says no data was accessed. That is an early-stage assessment, though. If your company runs its own models or test environments, this is a reminder of how weak a single staff credential and a supposedly isolated test setup can be.

## Why it matters

The code and weights of frontier AI models are among the most valuable assets these companies own. Labs and governments have long treated model theft as one of the most serious AI security risks, because a stolen model can be run without the safeguards its maker added. Only on December 28, Google announced [new anti-cryptanalysis safeguards](/2026/12/28/gemini-cryptanalysis-safeguards/) for Gemini Carbon and Neon. A major AI company admitting in an official securities filing that code from its live models was stolen is also highly unusual.

## My take

As someone who has spent the past year building AI agents at work, what strikes me most is that the way in was a single employee credential. Even the chain protecting the most advanced models ends at one person’s session. The real question is whether what was taken is surrounding code or the weights themselves, and until Google says so the size of the risk is hard to judge. The SEC filing is a decent start on transparency, but I would like to see a proper root-cause report.
