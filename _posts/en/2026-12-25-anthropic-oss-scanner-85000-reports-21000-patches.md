---
title: "Anthropic OSS Scanner: 85,000 reports, 21,000 open-source patches"
description: "Anthropic’s free OSS Scanner sent 85,077 security reports to 594 open-source projects in two months, and 21,337 issues were patched. The company also added features such as GitHub security advisories."
ref: anthropic-oss-scanner-results
category: dev
date: 2026-12-25 07:00:00 +0300
image: /assets/og/anthropic-oss-scanner-results-en.png
tldr: "Anthropic’s OSS Scanner sent 85,000 reports to 594 projects in two months; 25% of issues and 36% of high or critical ones have been patched."
points:
  - "As of December 15, 594 projects were enrolled; 85,077 reports were sent and 21,337 issues patched (25%)."
  - "Of 12,253 high- or critical-severity reports, 4,378 (36%) were patched, with a median time to fix of 4.7 days."
  - "Maintainers used Claude’s suggested patch unchanged 17% of the time and lightly modified it 49% of the time."
  - "New features: reports as private GitHub Security Advisories, dependency risk notices, minimum severity cutoffs."
sources:
  - name: Anthropic
    title: "OSS Scanner: Early results and updates"
    url: https://anthropic.com/research/oss-scanner-dec-2026
  - name: Unite.AI
    title: "Anthropic Reports OSS Scanner Patch Gains and Automation Limits"
    url: https://www.unite.ai/anthropic-reports-oss-scanner-patch-gains-and-automation-limits/
  - name: Crypto Briefing
    title: "Anthropic upgrades OSS Scanner, nearly doubling vulnerability detection"
    url: https://cryptobriefing.com/anthropic-oss-scanner-upgrade-vulnerability-detection/
---

On December 22 Anthropic shared the first two months of results from OSS Scanner, its free service that uses AI to find security flaws in open-source projects. It sent 85,077 reports to 594 projects, and 21,337 issues were patched. The same day it announced a new version of the scanner and new settings for maintainers.

## What happened

OSS Scanner launched in October as a free, opt-in service for critical open-source projects. Each report includes a reproducer and a suggested patch. Anthropic’s figures:

| Measure | Value |
|---|---|
| Enrolled projects | 594 |
| Reports sent (Dec 15) | 85,077 |
| Issues patched | 21,337 (25%) |
| High/critical reports | 12,253 |
| High/critical patched | 4,378 (36%) |
| Median time to fix | 6.6 days (high/critical: 4.7 days) |

84% of reports included at least one patch checked by a second agent. Maintainers used these patches unchanged 17% of the time, lightly modified 49% and rewrote them 34%. Outside experts found that 99 of 100 sampled high/critical findings met the disclosure bar. On the same code, the new scanner version finds 734 issues versus 369 for the launch version. API usage over two months cost $8.7 million, about $79 per report.

## What is new for maintainers

- Reports can now arrive as private GitHub Security Advisories.
- Notifications for dependency risks (ad hoc for now).
- Project-specific report and patch guidelines, and minimum severity cutoffs.
- These are enabled by opening a pull request to the project’s `project.yaml` in the `anthropics/oss-scanner` repository.

## Criticism and limits

Unite.AI notes that comparing patch rates with Anthropic’s earlier manual programme does not isolate the scanner’s effect, since maintainers who opt in may already act faster. Maintainers complained that some severity ratings were inflated, reports were long, and early batches were too big for small volunteer teams. Anthropic itself says Claude cannot yet fully automate patching.

## Why it matters

Most software teams, in Türkiye and elsewhere, depend on open-source packages maintained by a handful of volunteers. Faster fixes there directly improve everyone’s supply-chain security. But attackers have the same capability, so maintainers’ ability to handle the incoming report load is the real bottleneck.

## My take

The number that stands out to me is that only 17% of patches were used as-is. That says the agent does not finish the job but gives a good starting point, and a human still has to own the change. The report volume maintainers complain about is an important warning: finding bugs is now cheap, but the human time to read and decide on them has not become cheaper. Severity cutoffs and GitHub integration are steps in the right direction for exactly that reason.
