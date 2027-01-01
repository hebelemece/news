---
title: "OpenAI: Codex app sent local code changes to its servers since June"
description: "OpenAI confirmed that a bug in the Codex desktop app had sent uncommitted code changes to its servers since June, even with analytics turned off. The feature is now disabled."
ref: codex-app-git-diff-upload-bug
category: dev
date: 2027-01-01 07:00:00 +0300
image: /assets/og/codex-app-git-diff-upload-bug-en.png
tldr: "The Codex app uploaded Git diffs to OpenAI after every turn; the company admitted the bug, turned the feature off and now discards incoming data."
points:
  - "The bug shipped in June 2026; Codex lead Thibault Sottiaux confirmed it on December 31."
  - "After each turn the app sent diffs of uncommitted and untracked files, up to 1 MiB each."
  - "Users with analytics and training turned off were affected too; files in .gitignore were not sent."
  - "OpenAI has not said how many users were affected or whether data already received was deleted."
sources:
  - name: CryptoSlate
    title: "OpenAI’s Codex sent private code changes to its servers despite users disabling analytics"
    url: https://cryptoslate.com/openais-codex-sent-private-code-changes-to-its-servers-despite-users-disabling-analytics/
  - name: MLQ.ai
    title: "OpenAI confirms June bug made Codex app upload local code changes"
    url: https://mlq.ai/news/openai-confirms-june-bug-caused-codex-app-to-upload-local-code-changes-disables-feature/
  - name: Gridinsoft
    title: "OpenAI Confirms Codex Sent Code With Analytics Off"
    url: https://blog.gridinsoft.com/codex-sent-code-analytics-off/
---

OpenAI has admitted a bug in the desktop app of its Codex coding agent that ran from June 2026: after every turn, the app sent users’ uncommitted code changes to the company’s servers. Users who had turned off analytics and model training were affected too. The company says it has disabled the feature and now discards the incoming data on its servers.

## What happened

Codex lead Thibault Sottiaux said on X on December 31 that the bug shipped in June and caused the app “to send local code changes after a turn” to OpenAI’s servers. He called it “a pretty unfortunate mistake.”

Technical details reported by MLQ.ai show that the app sent diffs of uncommitted and untracked files, up to 1 MiB each, through an event called `codex_turn_diff_event`. The bug was reproduced on macOS and Linux in version 26.1218.102019.

- Clark Holton of security firm Mooth showed on macOS, with analytics and training off, that sending a simple greeting was enough to upload changes from three test files.
- On Linux, a GitHub user found that tracked and untracked changes were sent, but a file covered by `.gitignore` was not.

According to OpenAI, the feature ran through a separate code path that skipped the privacy checks. The company says the data was not used and that the training opt-out was still enforced on its servers.

## What OpenAI is doing

OpenAI has disabled the feature, added a server-side change that discards incoming events, is reworking how features check privacy settings and is auditing for other missed paths. It will also publish a list of the analytics Codex collects. CryptoSlate notes that Sottiaux did not say whether data already received has been deleted, and no number of affected users has been given.

## Why it matters

Uncommitted changes are often the most sensitive part of a project: half-finished code, secrets written for a quick test, passwords dropped into code instead of a `.env` file. Testers found no real credential leaks, but any secret written into project files could have been in these uploads.

## My take

We give coding agents broad access to our machines, and that trust rests on the assumption that the “analytics off” switch actually works. That this bug went unnoticed for six months shows we need to test that assumption ourselves. If you used the Codex app, I would rotate any keys that were sitting in your working directory.
