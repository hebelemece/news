---
title: "Ansible Galaxy offline after zero-day breach; rotate your tokens"
description: "Red Hat has kept Ansible Galaxy offline since December 26 after an attacker used a zero-day to break into its infrastructure. Admin credentials and GitHub tokens were exposed, and users should rotate tokens."
ref: ansible-galaxy-breach
category: dev
date: 2026-12-30 07:00:00 +0300
image: /assets/og/ansible-galaxy-breach-en.png
tldr: "Ansible Galaxy is offline after a December 7 zero-day breach came to light; collections downloaded since December 7 should be verified and the GitHub app revoked."
points:
  - "An attacker exploited a zero-day in Galaxy’s import component on December 7; Lava spotted the breach on December 26 and reported it to Red Hat."
  - "According to Lava, 31 Galaxy API tokens, 62 GitHub user tokens, the production database password, an AWS key and admin credentials were exposed."
  - "The database held 38,215 user accounts, 6,686 API tokens and 20,432 linked GitHub accounts."
  - "StepSecurity found no malicious changes in 1,026 collection versions published December 7–26, but tampering cannot be fully ruled out."
sources:
  - name: BleepingComputer
    title: "Red Hat takes Ansible Galaxy offline following security breach"
    url: https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/
  - name: SecurityWeek
    title: "Red Hat Investigating Ansible Galaxy Hack"
    url: https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/
  - name: Lava
    title: "Lava Uncovers Breach of Ansible’s Official Registry"
    url: https://lava.security/blog/ansible-galaxy-compromise
---

The most widely used package registry for infrastructure automation is down. Red Hat has kept Ansible Galaxy offline since December 26 because of a security breach; an attacker broke in on December 7 and obtained administrator access.

## What happened

According to security firm Lava, the attacker exploited a zero-day in the component that processes newly uploaded collections. The flaw let attacker code run during the documentation-gathering step, and when that step failed, its output went to a public log.

The timeline:

- **December 7:** The attack. BleepingComputer reports six collections were uploaded within 16 minutes of the first breach; SecurityWeek says 14 uploads were counted in under 20 minutes.
- **December 26:** Lava spotted the breach and reported it to Red Hat; Galaxy went offline.
- **December 27:** Red Hat disabled the documentation step.
- **December 28:** The Ansible community team confirmed the incident and said credentials were rotated and all sessions ended.

Lava says the exposed data includes 31 Galaxy API tokens, 62 GitHub user tokens, the production database password, an AWS key pair, the GitHub OAuth app secret and password hashes for four administrators. The database held 38,215 user accounts and 20,432 linked GitHub accounts. Because the attack code was fixed so quickly when it failed, Lava thinks AI tools may have been used.

## What to do

- List every collection downloaded from Galaxy since December 7, including those pulled by CI/CD pipelines, internal repositories and mirrors.
- Compare the SHA-256 checksum of saved archives with the one recorded at approval; for signed collections, verify the manifest signature with a trusted key.
- If you ever signed in to Galaxy with GitHub, rotate your API tokens and revoke “Ansible Galaxy” under GitHub’s authorized OAuth apps.
- If you run Private Automation Hub or Galaxy NG, Lava says they may be at risk because they share the same component.

## Why it matters

A working admin token could have been enough to push a malicious update to any collection. It is good news that StepSecurity found no malicious changes in the 1,026 versions it reviewed, but it says it could only see copies preserved by mirrors. Red Hat has not yet published the full scope of the impact.

## My take

Ansible collections usually run on servers with the highest privileges, so this breach can reach further than a bad npm package. It shows again that pinning versions is not enough on its own; you also need to check that the file you downloaded is the file you approved. If your team has automation tied to Galaxy, I would put token rotation at the top of this week’s list. And until Galaxy is back, keep your local caches instead of clearing them, because you may need them for the review.
