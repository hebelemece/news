---
title: "Mistral says attacker reached Vibe coding sandboxes; rotate your keys"
description: "Mistral AI confirmed on December 27 that an intruder accessed some Vibe cloud sandboxes on November 3–4. Code from GitHub projects and secrets such as API keys may have been exposed."
ref: mistral-vibe-sandbox-breach
category: dev
date: 2026-12-29 07:00:00 +0300
image: /assets/og/mistral-vibe-sandbox-breach-en.png
tldr: "An attacker accessed a limited number of Mistral’s Vibe coding-agent sandboxes in early November; users of November 3–4 sessions should rotate credentials."
points:
  - "Only sandboxes created on November 3 and 4, 2026 and active during the attack were affected, Mistral says."
  - "Possible exposure: source code from GitHub projects, uploaded files, session history and secrets like API keys and tokens."
  - "Mistral began notifying customers on December 24 and confirmed the incident to AFP on December 27, more than 50 days later."
  - "Mistral says it contained the access within hours and revoked the stolen system credentials; it has not said how many users were hit."
sources:
  - name: SecurityWeek
    title: "Mistral AI Discloses Security Breach Affecting Vibe Users"
    url: https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/
  - name: TechRadar
    title: "‘We cannot confirm precisely what data was present’: Mistral reveals security incident hit AI ‘vibe’ sandboxes"
    url: https://www.techradar.com/pro/security/we-cannot-confirm-precisely-what-data-was-present-mistral-reveals-security-incident-hit-ai-vibe-sandboxes
  - name: Trending Topics
    title: "Cyberattack at Mistral: Users Informed Only After 50 Days"
    url: https://www.trendingtopics.eu/mistral-cyberattack-vibe-sandbox-users/
---

Mistral AI says an unidentified attacker got into some of the cloud sandboxes behind Vibe, its coding and work agent, in early November. The French company began telling affected customers on December 24 and confirmed the incident to AFP on December 27. Developers who used Vibe on November 3 or 4 may have had source code and secrets exposed.

## What happened

According to Mistral’s notice, as reported by SecurityWeek and TechRadar, a third party accessed “a limited number” of Vibe cloud sandboxes. Only sandboxes created on November 3 and 4, 2026 and active during the attack were affected. Mistral says data submitted after November 4 was not exposed.

The sandboxes are where Vibe Code and Vibe Work run tasks for users, so they can hold:

- source code pulled from GitHub-hosted projects;
- files users uploaded;
- session content and history;
- secrets such as API keys, tokens and passwords.

Mistral says it contained the access “within a few hours”, revoked the system credentials the attacker used, shut down the affected sandboxes and hardened the platform. It also admits it does not know exactly what each sandbox held. “We cannot confirm precisely which data was present in each sandbox,” the notice says, as quoted by SecurityWeek.

The company has not said how many customers were affected, how the attacker got in or who was behind it. TechRadar reports no evidence so far of the data being misused or sold. Trending Topics notes it is unclear when Mistral first detected the access; customers were told more than 50 days after the attack.

## What developers should do

- Rotate every credential that could have been inside a Vibe sandbox on November 3–4: API keys, GitHub tokens, SSH keys, cloud credentials.
- Check GitHub and cloud audit logs for activity since early November.
- Review the Mistral app’s GitHub authorisation and any code changes pushed since then.

## Why it matters

Coding agents need broad access to work: repositories, package registries, cloud accounts. That makes their sandboxes a rich target, because one session can hold the keys to a whole project. This incident is separate from the Mistral 5 model release we covered on December 18, and there is no known link to the supply-chain attack that reached some Mistral repositories in May.

## My take

Working with coding agents, this is the risk I think about most: not the model, but the secrets it touches. The practical lesson is simple. Give agents short-lived, narrowly scoped tokens instead of your personal keys, and assume anything in a cloud sandbox can leak. The 50-day gap before customers heard about it is the part Mistral will have to explain.
