---
title: "GitHub CLI 2.108 fixes two flaws and makes sign-in tokens expire"
description: "GitHub’s gh 2.108, released December 16, fixes two security flaws and makes new sign-ins use expiring tokens by default. Anyone reusing an old token in scripts should check before signing in again."
ref: gh-cli-2-108-expiring-tokens
category: dev
date: 2026-12-18 07:00:00 +0300
image: /assets/og/gh-cli-2-108-expiring-tokens-en.png
tldr: "Update gh to 2.108; signing in again revokes the old token, which can break scripts that still use it."
points:
  - "gh 2.108.0 was released on December 16; GitHub asks users to update “as soon as possible”."
  - "The fixed flaws are in gh codespace cp and gh extension upgrade."
  - "New browser or device-flow gh auth login sessions now get short-lived, self-refreshing tokens."
  - "Tokens passed through GH_TOKEN, GITHUB_TOKEN or --with-token are not affected."
sources:
  - name: GitHub Changelog
    title: "GitHub CLI: Expiring tokens by default for new sign-ins"
    url: https://blog.github.com/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/
  - name: GitHub (cli/cli)
    title: "Expiring tokens are becoming the default for gh auth login [December 2026]"
    url: https://github.com/cli/cli/issues/15361
  - name: GitHub (cli/cli)
    title: "GitHub CLI v2.108.0"
    url: https://github.com/cli/cli/releases/tag/v2.108.0
  - name: DevFeed
    title: "GitHub CLI 2.108.0"
    url: https://devfeed.tech/articles/github-cli-2-108-0-187318
---

GitHub’s command-line tool gh moved to version 2.108 on December 16. The release fixes two security flaws and changes how sign-in works by default: new sign-ins now use expiring, self-refreshing tokens. For a tool installed on almost every developer’s machine, that is a small change that can quietly break things.

## What happened

**Security fixes.** Two flaws were closed:

- In `gh codespace cp`, a local file name starting with “-” could be read as an scp option (GHSA-jxhj-jfw3-9f2v).
- In `gh extension upgrade`, a manifest committed in a script extension could redirect the upgrade into a different installed extension (GHSA-pm92-hqc9-6v6p).

The release notes advise users to move to 2.108.0 “as soon as possible”. No CVE numbers or severity scores were published.

**Expiring tokens.** When you run `gh auth login` through the browser or device flow, you now get a short-lived access token that gh refreshes in the background. This applies to github.com, ghe.com and GitHub Enterprise Server 3.23 and later; older GHES versions fall back to the old kind of token. GitHub has not published the token lifetimes.

## What to do

- Existing sessions do not change. GitHub suggests `gh auth logout` and then `gh auth login` to switch. But logging out **revokes** the old token, so any copy of it in a script or CI secret stops working.
- In scripts, fetch the token with `gh auth token` each time instead of storing it.
- For Git, use `gh auth setup-git` with Git 2.46 or later; otherwise HTTPS pushes can fail a few hours after sign-in.
- To opt out, use `gh auth login --no-expiring` or `gh config set expiring_credentials disabled`.
- Tokens passed through `GH_TOKEN`, `GITHUB_TOKEN` or `--with-token` are not affected, so GitHub Actions workflows keep working.

## Why it matters

Long-lived tokens are among the things most often stolen in leaks. A token taken from a laptop or a file committed by mistake can stay useful for months. A short-lived token limits that damage to hours. The change comes after months of attacks aimed at developer tooling.

## My take

It is the right default, but do not switch blindly. I would first search repos and CI settings for copied tokens starting with `gho_`, and only then log out. For anyone giving AI agents access to gh, this is good news too: the token an agent sees becomes worthless within hours. If you use extensions, update today.
