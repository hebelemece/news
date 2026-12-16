---
title: "Vite dev server flaw is being exploited to steal AI and cloud keys"
description: "Attackers are using a critical flaw in the Vite dev server, CVE-2026-140097, to steal Claude, Codex and cloud credentials. Only servers opened to the network are at risk; a fix exists."
ref: vite-dev-server-exploited
category: dev
date: 2026-12-16 07:00:00 +0300
image: /assets/og/vite-dev-server-exploited-en.png
tldr: "Exposed Vite dev servers are being hacked for AI and cloud credentials; update and stop exposing them."
points:
  - "The flaw scores 9.1 out of 10 and lets an attacker run code with a single HTTP request, without logging in."
  - "Only projects that open the dev server to the network with --host or server.host are affected."
  - "Fixed versions: Vite 6.4.6, 7.3.8, 8.1.7, 8.2.5 and 8.3.7, and vite-plus 1.5.1."
  - "A second backdoor seen on December 12 looks first for Claude Code, Codex, Antigravity and Gemini CLI logins."
sources:
  - name: Vite (GitHub)
    title: "Security advisory GHSA-p4f5-76q4-ffq7"
    url: https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7
  - name: Help Net Security
    title: "Exploited: Vite dev server vulnerability used to plant backdoors, grab AI and cloud credentials (CVE-2026-140097)"
    url: https://www.helpnetsecurity.com/2026/12/15/cve-2026-140097-vite-dev-server-vulnerability-exploited/
  - name: Lupovis
    title: "A second Vite backdoor: _sw_rpc hides an RPC endpoint inside dev servers and steals Claude Code, Codex and Antigravity logins"
    url: https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity
---

A development server is supposed to be a private corner: your code, your machine, nobody watching. Attackers are now searching the internet for Vite dev servers that were left open, and what they want most are the keys to your AI coding tools.

## What happened

Vite, the build tool behind a large share of modern front-end projects, published the flaw on November 10. It is tracked as CVE-2026-140097 and scores 9.1 out of 10. An attacker who can reach the dev server sends a crafted request, gets code into one of Vite’s virtual modules, and Vite runs it.

Real attacks followed. Security firm Lupovis saw the first malware family on its sensors on November 15. The US agency CISA added the flaw to its list of exploited vulnerabilities on December 11 and gave federal agencies three days to act. On December 12 a second backdoor appeared, with three versions in about seven hours.

The second one is worth reading twice. According to Lupovis, it goes first for logins of Claude Code, OpenAI Codex, Antigravity and the Gemini CLI. Then it takes cloud and cluster credentials, .env files and private SSH keys. It also adds the attacker’s own SSH key, so it can return.

## Who it affects

Only projects that open the dev server to the network, with the `--host` flag or the `server.host` setting. If you run Vite with defaults on localhost, this attack does not reach you. People who test on a phone, work in containers or share a preview through a tunnel or reverse proxy should check.

| Your version | Update to |
|---|---|
| 4.0.0 – 6.4.5 | 6.4.6 |
| 7.0.0 – 7.3.7 | 7.3.8 |
| 8.0.0 – 8.1.6 | 8.1.7 |
| 8.2.0 – 8.2.4 | 8.2.5 |
| 8.3.0 – 8.3.6 | 8.3.7 |

## What to do

1. **Find your version.** Run `npm ls vite`; other tools may have installed it for you.
2. **Update**, then search scripts, Docker files and configs for `--host` and `server.host`.
3. **If the server was reachable from the internet, assume more.** Updating does not remove a backdoor. Look for unknown lines in `~/.ssh/authorized_keys` and for requests to `/_sw_rpc` in your logs.
4. **Replace the keys** that were on that machine: AI tools, cloud, SSH and everything in .env. If you confirm a break-in, rebuild the machine.

## Why it matters

Developer machines have always held valuable secrets. AI tools added a new kind: logins that cost real money to use and often come with access to your code.

## My take

I build AI agents at work, and this target list reads like the toolbox of anyone who does the same. We protect production with firewalls and then type `--host` on a laptop because the phone would not connect. My suggestion is boring: treat every AI tool login like a production password, and keep a short note of where each one lives. When something like this happens, you want to spend ten minutes replacing keys, not two hours remembering them.
