---
title: "Redis breach: package signing key replaced, customer backups stolen"
description: "Redis says attackers hijacked GitHub accounts on December 13–14 and stole backups of 26 customer databases. APT and RPM users need to install the new signing key."
ref: redis-breach-signing-key
category: security
date: 2026-12-19 07:00:00 +0300
image: /assets/og/redis-breach-signing-key-en.png
tldr: "An attacker in Redis’s development systems stole CI secrets and the package signing key; APT and RPM users must switch keys."
points:
  - "The attack began on December 13; on December 14 malicious workflows were pushed to 9 public repos from two engineers’ GitHub accounts."
  - "8.4 MB of backup data from 26 entry-level customer databases was stolen."
  - "The private key that signs APT packages was stolen; Redis has replaced it."
  - "Redis has so far found no tampering with distributed packages or container images."
sources:
  - name: BleepingComputer
    title: "Redis suffers security breach exposing customer database backups"
    url: https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/
  - name: SecurityWeek
    title: "Redis Development Systems Hacked, Customer Data Exposed"
    url: https://www.securityweek.com/redis-development-systems-hacked-customer-data-exposed/
  - name: The Hacker News
    title: "Two Redis Engineers’ GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key"
    url: https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html
---

Redis says an attack on its development and CI systems exposed its package signing key and some customer database backups. Anyone who installs Redis from the official APT or RPM repositories needs to remove the old key and set up the new one. The company says it has found no tampering with distributed packages so far.

## What happened

The timeline:

- **December 13:** initial compromise. According to SecurityWeek and The Hacker News, the attacker reached Redis’s test-results service and read credentials stored there.
- **December 14:** GitHub tokens of two engineers were hijacked. According to StepSecurity, one account pushed 27 commits to 9 repositories within 15 minutes. Affected repos include the RediSearch, RedisJSON and RedisTimeSeries projects. The malicious workflows exfiltrated CI secrets.
- **Afterwards:** Redis said workflows that ran in internal repositories exposed “a limited number of credentials.”

What was taken:

- **8.4 MB of backup data from 26 entry-level databases**, bought through third-party services and held in Redis-managed storage. Redis has contacted those customers directly.
- **The APT package-signing private key**, from a build environment.

Official Redis client libraries were not affected. StepSecurity said it saw no sign that the stolen key had been abused, but found four deleted workflow runs, likely removed to hide traces of the attack.

Sources differ on one point: BleepingComputer and SecurityWeek report that the key has been replaced, while The Hacker News described the rotation as under way. Redis’s instructions to users indicate the new key is published.

## What to do

- If you install or update Redis from the official APT or RPM repositories, remove the old trusted key and configure the new one.
- If you installed or updated Redis software on or after December 14, follow Redis’s incident guidance. The company calls this date a precautionary cutoff.
- On the CI side: check your GitHub Actions workflows for steps that dump the whole `secrets` context into logs.

## Why it matters

Redis is one of the most widely used data stores in the world, and the signing key is what guarantees that the software users download really comes from Redis. The attack adds to a run of incidents aimed at developer infrastructure, such as the [HCP Terraform breach](/2026/12/13/hcp-terraform-breach/).

## My take

What makes me think most here is that the way in was a test-results service. Nobody treats that kind of service as “production,” yet it held real credentials. CI environments are now a primary target. Moving from long-lived tokens to short-lived, OIDC-based credentials is, in my view, not something to put off.
