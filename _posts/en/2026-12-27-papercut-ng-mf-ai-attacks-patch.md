---
title: "PaperCut NG/MF servers hit by AI-built attacks; fix due December 29"
description: "PaperCut says internet-facing NG and MF print servers are being targeted with AI-generated multi-step attacks. Versions 26.0.8 and 25.0.15 ship late on December 28 UTC; until then, cut the servers off from the internet."
ref: papercut-ng-mf-ai-attacks-patch
category: security
date: 2026-12-27 07:00:00 +0300
image: /assets/og/papercut-ng-mf-ai-attacks-patch-en.png
tldr: "Internet-facing PaperCut NG/MF servers are under attack through an unpatched exploit chain; the fix arrives at 23:00 UTC on December 28, and the company says to block outside access now."
points:
  - "PaperCut says “complex AI generated multi-step attacks” are being used against NG and MF servers reachable from the internet."
  - "Fixed versions 26.0.8 and 25.0.15 ship at 23:00 UTC on December 28; there is no patch for 24.x and earlier."
  - "Anthropic’s security researchers spotted the activity and reproduced potential exploits in a lab with Claude’s help."
  - "CVE numbers and the root cause have not been disclosed; Hive, Pocket, Mobility Print and Print Deploy are not affected."
sources:
  - name: PaperCut
    title: "Advance notice - PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
    url: https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/
  - name: SecurityOnline
    title: "PaperCut Security Update Due Dec 29 as Attacks Hit Servers"
    url: https://securityonline.info/papercut-security-update-december-29/
  - name: Rescana
    title: "PaperCut NG and MF AI-Assisted Zero-Day Exploit Chains Under Targeted Attack: Block Internet Access Now"
    url: https://www.rescana.com/post/papercut-ng-mf-ai-assisted-zero-day-exploit-chains-block-internet-access-now
  - name: CoinDesk
    title: "Coinbase exploited for more than $80 million through deposit-processing bug"
    url: https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million
---

PaperCut, print management software widely used in universities, schools and companies, says its NG and MF servers are under targeted attack. According to the company, attackers are using AI-developed attacks that chain several flaws. The fix arrives late on December 28 UTC; until then, the only effective defence is to take the server off the internet.

## What happened

PaperCut issued an urgent notice to all NG/MF customers on December 24. As reported by SecurityOnline and Rescana, the company says “complex AI generated multi-step attacks” are being developed and used against servers reachable from the internet. It also says the attack is likely timed deliberately for the holiday period, when staffing is low.

Anthropic’s security researchers noticed the activity through their own detection systems, reproduced potential exploits in their lab with Claude’s help and reported them to PaperCut under their coordinated disclosure policy. Other outside researchers also contributed.

The root cause, CVE numbers, severity scores and whether an account is needed have not been disclosed.

## What to do

| Your version | Action |
|---|---|
| 26.x (incl. 26.0.7) | Move to 26.0.8 |
| 25.x (incl. 25.0.14) | Move to 25.0.15 |
| 24.x and earlier | No backport; upgrade to 26, then 26.0.8 |

The new versions go out to all customers at once at 23:00 UTC on December 28 (10:00 AEDT on December 29). Until then:

- Block all inbound internet connections to the server at the firewall and use a VPN for remote access. Changing the port does not help.
- Check port forwarding, proxy and load balancer rules for accidental exposure.
- Look for unknown or deleted accounts, unexpected changes to scan actions and settings, unfamiliar plugin files under `[install dir]/server/lib-ext/`, a missing or edited `server.log`, and odd outbound connections.
- If you suspect a breach, secure backups first, then wipe and rebuild the application server and restore a clean backup.

PaperCut Hive, Pocket, Mobility Print and Print Deploy are not affected.

## Why it matters

PaperCut was also hit by an actively exploited flaw in 2023, and print servers sit inside the network, often with high privileges. The company warns that bots can turn a published fix into a working exploit within 24 to 48 hours, so patching on day one is critical. In the same days, Coinbase confirmed that about $80 million in corporate funds was taken through a deposit-processing bug; it says customer funds were not affected.

## My take

“AI-generated attack” is no longer a marketing line; it is in a vendor’s official advisory. That means the time between a patch and an exploit will keep shrinking. For teams on holiday duty, the practical advice is simple: if your PaperCut server is reachable from the internet, close it off today and update first thing on December 29. That the defenders also used AI to find the flaw shows this race runs both ways.
