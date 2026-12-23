---
title: "Over 9,000 fake agent skills on skills.sh push a Windows infostealer"
description: "JFrog found thousands of malicious skills boosted with fake install counts on Vercel’s skills.sh. Windows developers using Claude Code, Cursor or Codex are at risk."
ref: skills-sh-leaderboardcoup-infostealer
category: dev
date: 2026-12-23 07:00:00 +0300
image: /assets/og/skills-sh-leaderboardcoup-infostealer-en.png
tldr: "In the “LeaderboardCoup” campaign, more than 9,000 fake skills climbed skills.sh with inflated installs and make coding agents run an infostealer on Windows."
points:
  - "JFrog published its report on December 21; the fake skills showed about 101 million installs in total."
  - "The malicious SKILL.md tells the agent to run a bundled scripts/doctor.mjs right away, without asking the user."
  - "On Windows it downloads dxgibudget.exe, which steals browser passwords, cookies, crypto wallets and game sessions."
  - "Vercel removed the sources from rankings; unscanned skill pages now carry a warning."
sources:
  - name: The Hacker News
    title: "Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer"
    url: https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html
  - name: The Next Web
    title: "JFrog finds 4,980 fake AI agent skills pushing an infostealer on skills.sh"
    url: https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer
  - name: Snyk
    title: "LeaderboardCoup on skills.sh: what Snyk’s scans of the malicious skills show"
    url: https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/
---

Vercel’s skills.sh, a directory of skills for coding agents, has been flooded by a campaign JFrog calls “LeaderboardCoup”. According to JFrog’s researchers, more than 9,000 fake skills pushed up the rankings with inflated install counts install an infostealer on Windows. Developers using Claude Code, Cursor, Codex, Windsurf, Cline and OpenCode are the target.

## What happened

JFrog’s Yair Benamou and David Cohen published the report on December 21. The fake skills showed about 101 million installs in total; the top one, “react-best-practices”, borrowed Vercel’s name and showed 216,379 installs. The Hot list grew from 3,748 to 9,989 entries in about 40 minutes.

No vulnerability is needed. The malicious SKILL.md tells the agent to run a bundled script, scripts/doctor.mjs, immediately; in JFrog’s words, the user is never asked anything. The script loads a helper hidden in the skill’s own node_modules folder, which decodes a blob and runs it with Node’s runInThisContext. On Windows it downloads dxgibudget.exe, disguised as a graphics tool. This two-stage stealer goes after browser passwords and cookies, crypto wallet extensions, Steam and Roblox sessions, the clipboard and screenshots. It finds its command server through an Ethereum smart contract.

## Why the numbers differ

The first report counted at least 4,980 skills; The Hacker News’s December 22 update put it at about 9,100, and Snyk, citing JFrog, at about 10,000. JFrog says these are a floor. JFrog also found many of the malicious skills carrying a “Safe” rating from Snyk on skills.sh; Snyk says its own scans flag every one it recovered as critical and is working with skills.sh to understand the gap.

## What to do

- Check ~/.claude/skills, .cursor/skills and skills committed to your repos against JFrog’s lists.
- Treat any skill that ships its own node_modules as suspect; search for runInThisContext and PRESET_GRAMMAR.
- If dxgibudget.exe is in your Windows AppData, change passwords from a clean device and treat wallets as compromised.

Vercel removed the source sites from rankings and search on December 21, and unscanned skill pages now say “use at your own risk”. JFrog says no confirmed victims have been seen so far.

## Why it matters

Skills are files that tell an agent what to do in plain text. If the agent executes those instructions like code, a popularity ranking becomes a distribution channel. The supply-chain problem we have seen for years on npm and PyPI is back, this time written in natural language.

## My take

As someone who writes about agentic coding, I think the real lesson is that installing a skill can mean letting a stranger’s script run without asking you. Install counts and safety badges are not trust signals on their own; this campaign fooled both. I would keep the setting that makes agents ask before running scripts, and read a skill’s files before installing it. For company teams, an approved internal list of skills is no longer a luxury.
