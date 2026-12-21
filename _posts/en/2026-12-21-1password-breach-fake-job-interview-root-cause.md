---
title: "1Password breach began with a fake job interview and a stolen GitHub token"
description: "1Password said its November breach started with a fake LinkedIn recruiter and a malicious coding test. The attacker used a stolen GitHub CLI token to push code to production for 24 minutes."
ref: 1password-breach-fake-interview
category: security
date: 2026-12-21 07:00:00 +0300
image: /assets/og/1password-breach-fake-interview-en.png
tldr: "1Password’s breach started with a coding test a developer ran in a fake interview; vault data was not taken."
points:
  - "On November 14 a developer ran a live coding test from a fake “recruiter” on a personal computer."
  - "The attacker reached the developer’s corporate Linux device and stole a GitHub CLI token usable from any network."
  - "On November 19 a misconfigured tag-protection rule let malicious code run in production for 24 minutes."
  - "Names, emails and SRP verifiers of a subset of US users were taken; vault data was not."
sources:
  - name: BleepingComputer
    title: "1Password links November security breach to fake job interview"
    url: https://bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview
  - name: SecurityWeek
    title: "Fake Job Interview Led to 1Password Data Breach"
    url: https://www.securityweek.com/fake-job-interview-led-to-1password-data-breach/
  - name: Crypto Briefing
    title: "1Password retires corporate Linux devices after fake recruiter breach"
    url: https://cryptobriefing.com/1password-retires-linux-devices-after-breach/
---

Password manager 1Password has published the root-cause report on its November breach. The attack started with a fake “recruiter” who approached a developer on LinkedIn and a coding test containing malicious code. Using a stolen GitHub token, the attacker got into private code repositories and pushed malicious code to production for 24 minutes.

## What happened

According to the report, as covered by BleepingComputer and SecurityWeek:

| Date (UTC) | Event |
|---|---|
| Early November | A fake recruiter messaged the developer on LinkedIn about a backend role at a “large European fintech”. |
| November 14 | The developer ran the “live coding challenge” repository on a personal computer. |
| November 17 | The stolen GitHub CLI OAuth token was first used; private repos and CI/CD secrets were copied. |
| November 19 | A release tag slipped past review because of misconfigured tag protection; malicious code was live from 13:46 to 14:11. |
| November 26 | Last evidence of the attacker’s access. |

From the personal computer, the attacker moved over SSH to the developer’s corporate Linux device, which had only partial security tooling, and took a token that worked from any network. The code in production exported a database and changed an API path.

The stolen data belongs to “a subset” of users in the US environment (1Password.com) only: names, emails, account and user IDs, SRP verifiers, some invitation and recovery tokens, and private source code. The number of people affected was not disclosed. 1Password says vault data was not taken, apps were not altered and the data cannot be used to get into accounts. Canadian and EU regions were not affected.

The company calls the attack “AI-assisted”, pointing to OpenCode user agents, the speed of the attack and commit messages. It has not attributed it to anyone; CrowdStrike is validating the investigation. 1Password revoked tokens, rotated internal credentials and is retiring corporate Linux devices from its fleet.

## What to do

- 1Password users should expect phishing that uses the stolen names and emails; open the app or site directly instead of clicking “secure your account” links.
- Companies should run take-home coding tests from interviews only in disposable virtual machines.
- Keep work tokens off personal devices; use short-lived tokens and rules that stop release tags from bypassing review.

## Why it matters

Targeting developers with fake job offers is not new; similar campaigns have been linked to North Korea-backed groups before. This time the target was a company that stores passwords for a great many people and businesses. Each link in the chain was a small gap: a personal computer, a device with partial protection, a token usable from anywhere and a misconfigured rule.

## My take

This attack has a direct lesson for Turkish developers too: a LinkedIn message asking for a “quick coding test” is now a serious attack method. For me the biggest lesson is not mixing personal and work environments. I also appreciate that 1Password published the timeline openly; reports like this help all of us review our own processes.
