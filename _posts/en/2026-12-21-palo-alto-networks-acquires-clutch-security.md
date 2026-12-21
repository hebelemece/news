---
title: "Palo Alto Networks to buy AI agent security startup Clutch Security"
description: "Palo Alto Networks said on December 17 it will acquire Israeli startup Clutch Security. Terms were not disclosed; reports in November put talks at about $500 million."
ref: palo-alto-clutch-security
category: startups
date: 2026-12-21 07:00:00 +0300
image: /assets/og/palo-alto-clutch-security-en.png
tldr: "Palo Alto is buying Clutch Security, which tracks AI agent identities; the 2023 startup had raised $28.5 million."
points:
  - "The deal was announced on December 17; Calcalist reported in November that talks were around $500 million."
  - "Clutch was founded in late 2023 and raised $28.5 million: an $8.5 million seed and a $20 million Series A."
  - "It finds and tracks the non-human identities AI agents use, such as API keys, service accounts and tokens."
  - "The deal is expected to close in Palo Alto’s fiscal third quarter of 2027."
sources:
  - name: Palo Alto Networks (PR Newswire)
    title: "Palo Alto Networks to Acquire Clutch Security to Discover and Secure All AI Agent Identities Across the Enterprise"
    url: https://finviz.com/news/434764/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise
  - name: CTech (Calcalist)
    title: "Palo Alto Networks to acquire Israeli cyber startup Clutch Security in $500 million deal"
    url: https://www.calcalistech.com/ctechnews/article/46krmv61s
  - name: SecurityWeek
    title: "Palo Alto Networks Confirms Clutch Security Deal Following Reported $500M Talks"
    url: https://securityweek.com/palo-alto-networks-confirms-clutch-security-deal-following-reported-500m-talks
---

Cybersecurity giant Palo Alto Networks said on December 17 that it will acquire Israeli startup Clutch Security. Clutch builds a platform that finds the AI agents inside a company and protects the credentials they use. Terms were not disclosed; Calcalist reported in November that the two sides were negotiating at about $500 million.

## What happened

Clutch was founded in late 2023 by Ofir Har-Chen (CEO), Sagi Haas (CTO) and Tal Kimhi. According to CTech, it has raised $28.5 million:

| Round | Date | Amount | Lead investor |
|---|---|---|---|
| Seed | July 2024 | $8.5 million | Lightspeed, Merlin Ventures |
| Series A | January 2025 | $20 million | SignalFire |

If the $500 million figure is right, that is an exit of roughly 17 times the money raised by a company founded in 2023. Neither company has confirmed the number.

Clutch’s product tracks so-called non-human identities: API keys, service accounts, tokens and permissions. Its Identity Lineage Graph links each agent or identity to where it came from, which people it is tied to, where the credential is used and what it can reach. In the press release, Har-Chen said agents act “through the non-human identities that give them access”. Lee Klarich, Palo Alto’s chief product and technology officer, said most enterprises cannot see where all their AI agents are running.

The technology will be folded into Palo Alto’s Prisma AIRS and Idira identity security platforms. The deal is expected to close in Palo Alto’s fiscal third quarter of 2027, subject to customary conditions.

## Why it matters

AI agents do more and more work inside company systems, and they do it with keys and tokens, not human logins. Big security vendors such as Palo Alto entering this space through acquisitions shows there is an exit path for startups focused on agent security.

## My take

I read this deal alongside today’s [1Password breach story](/2026/12/21/1password-breach-fake-job-interview-root-cause/): there, too, everything started with one stolen token. When building agents, the least considered question is which key lets the agent reach what. I expect tools in this space to become as standard as code scanners over the next year.
