---
title: "Ivanti takes its whole ITSM cloud offline after an automated attack"
description: "Ivanti suspended its cloud ITSM service after attackers abused credentials customers had shared with it. The attacker used them to get into Microsoft 365 tenants."
ref: ivanti-itsm-cloud-offline-storm-3429
category: security
date: 2026-12-23 07:00:00 +0300
image: /assets/og/ivanti-itsm-cloud-offline-storm-3429-en.png
tldr: "Ivanti shut down all its cloud ITSM environments after an automated attack by a group Microsoft calls Storm-3429; there is no restoration date."
points:
  - "The first suspicious activity was seen on December 17 in Ivanti’s Washington cloud region; all cloud ITSM environments were then suspended."
  - "The attacker reached a database of credentials customers had given Ivanti, such as Entra ID, Exchange OAuth and LDAP secrets."
  - "With them it signed in to Microsoft 365 with no password or MFA prompt; Ivanti says “a handful” of customers were affected."
  - "Ivanti and Microsoft say the attack was automated with AI tools; no zero-day is believed to have been used."
sources:
  - name: SecurityWeek
    title: "Ivanti Halts ITSM Cloud in Response to AI-Assisted Cyberattack"
    url: https://www.securityweek.com/ivanti-halts-itsm-cloud-in-response-to-ai-assisted-cyberattack/
  - name: CyberScoop
    title: "Ivanti takes ITSM cloud offline after automated attack using AI tools"
    url: https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/
  - name: TechTarget
    title: "Ivanti Cloud ITSM outage continues following security incident"
    url: https://www.techtarget.com/news/ivanti-cloud-itsm-outage-continues-following-security-incident/886593/
  - name: SOCRadar
    title: "Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants"
    url: https://socradar.io/blog/ivanti-itsm-breach-storm-3429-microsoft-365/
---

Ivanti has taken every cloud environment of its IT service management product, ITSM, offline after a cyberattack. The attacker used credentials that customers had shared with Ivanti to get into their Microsoft 365 tenants. Microsoft tracks the actor as Storm-3429, and there is no date for the service to return.

## What happened

The first suspicious activity appeared on December 17 in Ivanti’s Washington cloud region. Ivanti first switched off some side services, then suspended all cloud ITSM environments after suspicious sign-ins showed up elsewhere on December 20. TechTarget reported the service was still down on December 22.

The attacker reached a database holding credentials customers had entered into Ivanti ITSM for integrations. According to SOCRadar these include Exchange OAuth secrets, Entra ID client secrets, SAML/ADFS certificates, LDAP bind passwords and API keys. Posing as customers’ Ivanti-linked Entra apps, the attacker signed in to Microsoft 365 with no password or MFA prompt, then used Microsoft Graph for reconnaissance and mailbox searches.

Ivanti says it is aware of “a handful” of customers whose data may have been affected. It says the attack was automated, likely using ARTEX and other AI tools, and that it does not believe a zero-day was used. Microsoft said the actor used “an agentic offensive framework” to automate the activity. SOCRadar notes neither company has published technical evidence for the AI attribution, and the initial access vector is still unclear.

## What to do

- Treat every credential entered into Ivanti cloud ITSM as exposed and rotate it: email and Graph first, then Entra ID, LDAP and SSO. Confirm the old secrets no longer work.
- Review service principals and app grants in Entra ID, especially Mail.ReadWrite and Directory.Read.All.
- Hunt back to December 17 in service-principal sign-in logs, Graph activity logs and mailbox access logs.
- On-premises ITSM customers should confirm the November 2026 patches are installed.

## Why it matters

This attack hit a chain of trust more than a software bug: keys handed to a SaaS provider became doors into the customer’s own cloud once that provider fell. With 36 Ivanti flaws listed in CISA’s catalogue since 2021, the company was already a frequent target.

## My take

As a backend developer, I take this as a reminder that every long-lived secret we give a service is only as safe as that service. Short-lived tokens and narrow permissions, wherever possible, sharply limit this kind of knock-on damage. The AI angle gets the headlines, but the defender’s list stays the same: rotate secrets, narrow permissions, check the logs. For customers, the hardest part is Ivanti not giving a date.
