---
title: "GitHub’s May breach was bigger: 4,300 repos and some enterprise customer data"
description: "GitHub has confirmed that about 4,300 internal repositories were copied in May and that some enterprise customers’ support and admin data was exposed. Affected customers were told on December 10."
ref: github-may-breach-update
category: security
date: 2026-12-14 07:00:00 +0300
image: /assets/og/github-may-breach-update-en.png
tldr: "GitHub says its May breach copied 4,300 internal repos and exposed some customer data."
points:
  - "Attackers copied about 4,300 internal repositories in May, up from the 3,800 first reported."
  - "Affected enterprise customers were notified on December 10; GitHub has not said how many."
  - "The data is mostly support, account setup and admin records; some include names and business contact details."
  - "The way in was a malicious Nx Console 18.95.0 extension that auto-updated onto an employee’s laptop."
sources:
  - name: The Hacker News
    title: "GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories"
    url: https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html
  - name: BleepingComputer
    title: "GitHub says hackers breached 4,300 internal repos in May incident"
    url: https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident
  - name: SecurityWeek
    title: "GitHub Confirms Customer Data Stolen in May Cyberattack"
    url: https://securityweek.com/github-confirms-customer-data-stolen-in-may-cyberattack
---

In May, GitHub described its breach as limited to internal repositories. Seven months later the picture has shifted: some of the copied repositories also held support and admin records belonging to enterprise customers.

## What happened

GitHub notified affected enterprise customers on December 10 and published the results of its review the next day. Attackers copied about 4,300 internal repositories in May, more than the roughly 3,800 confirmed at the time.

The exposed data is mainly operational: account setup, support cases, platform administration and configuration. Some records include names and business contact details. GitHub CISO Alexis Wales says “no data hosted within customer enterprises, organizations, or repositories was impacted.” GitHub has not said how many customers were affected.

The attack chain: on May 11, 42 malicious `@tanstack/*` npm packages stole credentials from machines that installed them. One stolen token belonged to a contributor to the Nx Console extension. On May 18 the attacker used it to publish a malicious version, 18.95.0. Auto-update installed it on a GitHub employee’s laptop, where it stole a GitHub CLI OAuth token. With that token the attacker copied the repositories and ran workflows in 11 internal repositories that printed secrets.

One copied repository held the private key used to sign GitHub Enterprise Server update packages. GitHub replaced it in May and says it has seen no misuse.

## What to do

1. **Check your security contact inbox.** GitHub says that if you got no notice, no customer information tied to your account was affected.
2. **If you run GitHub Enterprise Server** and have not finished the signing key rotation, do it now using GitHub’s instructions.
3. **If Nx Console 18.95.0 was ever installed,** upgrade to at least 18.100.0 and rotate every credential that machine could reach.

## Why it matters

The incident shows how supply chain attacks cascade: an npm package, an extension maintainer, an auto-update and finally the world’s largest code platform. Since then GitHub has pinned third-party Actions to full commit SHAs across about 1,950 internal repositories and is working on an allowlist for VS Code extensions.

## My take

A developer’s laptop is now one of the most valuable targets, and editor extensions are often the least scrutinized software on it. I would turn off automatic extension updates in teams and limit extensions to an approved list. GitHub is doing that after a breach; you can do it before one.
