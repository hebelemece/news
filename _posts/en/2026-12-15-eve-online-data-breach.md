---
title: "EVE Online breach can link characters to the real people behind them"
description: "EVE Online’s developer says emails, usernames and character names were taken for most accounts. Some older accounts also lost real names and birth dates. Passwords were not affected."
ref: eve-online-breach
category: games
date: 2026-12-15 07:00:00 +0300
image: /assets/og/eve-online-breach-en.png
tldr: "EVE Online’s breach exposed emails and character names for most accounts; passwords were not affected."
points:
  - "On December 5 an attacker used an internal credential for the login service to collect data at scale."
  - "Emails, usernames and character names were taken for most accounts, plus real names and birth dates for some."
  - "Passwords, payment details, characters and in-game assets were not affected."
  - "EVE Vanguard players may be affected too, because the game uses the same accounts."
sources:
  - name: EVE Online
    title: "Important EVE Online Security Update – 11 December 2026"
    url: https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026
  - name: BleepingComputer
    title: "EVE Online data breach exposes players' real-world identities"
    url: https://bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities
  - name: This Week in Videogames
    title: "EVE Online Player Identities Compromised in Data Breach"
    url: https://thisweekinvideogames.com/news/eve-online-player-identities-compromised-in-data-breach/
---

EVE Online is famous for espionage, betrayal and false identities kept up for years. So exposing who is behind a character is a bigger deal here than in most games. That is exactly what has happened.

## What happened

On December 11 the game’s developer, Fenris Creations (formerly CCP Games), announced a data breach. It says that on December 5 an attacker got hold of an internal credential for the login service, which had been left exposed by mistake on one of the company’s websites. They used it to collect account information at scale. The company noticed on December 9, closed the hole and replaced the credential the same day.

| Taken | Not taken |
|---|---|
| Email, username, character names (most accounts) | Passwords |
| Full name and birth date (some accounts, mostly from before June 2019) | Payment details |

There was no access to characters, in-game assets or ISK, the game’s currency. The company says it has seen no hijacked accounts and no published data. It has not said how many players are affected.

## If you play

- Turn on two-factor authentication for both your EVE account and your email.
- If you use your EVE password anywhere else, change it there.
- Be suspicious of messages that use your character name or your real name. The emails the company sends to affected players contain no login links.
- If you keep your characters separate from each other or from your real identity, assume those links are now known. That warning comes from the company itself.

EVE Vanguard players may be affected too, as the game uses the same accounts.

## Why it matters

You can change a password, but you cannot take back “this character is that person”. For players with secret second characters, or spies inside rival alliances, this could affect the game itself. Game companies have also been frequent targets lately: more than 11 million Capcom accounts were exposed in October, and RuneScape maker Jagex was hit in November.

## My take

This was not a sophisticated attack; it was a key left lying on a website. It is the nightmare of anyone who writes backends: a service credential leaks somewhere and the doors open from the inside. Keys like that should be short-lived and narrow in scope, and no single one should be able to read every account. I do give the company credit for a detailed, plain announcement within two days.
