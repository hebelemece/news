---
title: "Anthropic removes hidden “umber-finch” device check from Claude Desktop"
description: "Anthropic pulled an encrypted device-scanning module from Claude Desktop on December 28 after a developer exposed it. Version 20.3155.2 no longer contains it; questions about the collected data remain open."
ref: claude-desktop-umber-finch-removed
category: ai
date: 2026-12-29 07:00:00 +0300
image: /assets/og/claude-desktop-umber-finch-removed-en.png
tldr: "A hidden module in Claude Desktop that could profile users’ devices has been switched off and removed in version 20.3155.2; Anthropic says it was a test against account farms."
points:
  - "The module shipped as an encrypted file, umber-finch.bin, unlocked by a key from Anthropic’s server after sign-in."
  - "An offline run made 153 system queries: hardware, antivirus, virtual machines, proxies, open ports and keyboard and mouse event counts."
  - "Anthropic’s Addy Osmani said on December 27 it was a test to catch account farms and resellers, and that it did not read chats."
  - "Version 20.3155.2 reached Anthropic’s download server on December 28 at 03:03 GMT without the module."
sources:
  - name: Gizmodo
    title: "Anthropic Removes a Module Accused of Being ‘Spyware’ From Claude Desktop"
    url: https://gizmodo.com/anthropic-pulls-hidden-spyware-module-from-claude-desktop-after-backlash-2000857174
  - name: Android Authority
    title: "Anthropic removes hidden device scanner from Claude"
    url: https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/
  - name: ShiftDelete.Net
    title: "Claude Desktop update removes hidden ‘umber-finch’ device check"
    url: https://shiftdelete.net/en/claude-desktop-umber-finch-device-check-removed
---

Anthropic has removed a hidden device-checking module from its Claude Desktop app after an independent developer published a breakdown of it over Christmas. Version 20.3155.2, released on December 28, no longer contains the module, which could gather more than a hundred details about a user’s computer.

## What happened

The module was found by the developer of LiteLoaderCC, an open-source plugin framework for Claude Desktop. According to Gizmodo, the developer inspected the Windows client and its network traffic on December 25 and posted the findings on GitHub.

The code shipped as an encrypted file, `resources/umber-finch.bin`. Anthropic’s server sent the decryption key shortly after sign-in, and only for accounts where a server-side switch was on. Users had no setting to turn it off. On December 25, the server requested 26 checks on a Windows machine running version 20.3155.1.

When the developer ran the decrypted program offline, it made 153 system queries and produced a report with 136 fields. These covered:

- hardware: operating system, CPU, GPU, RAM, motherboard and BIOS;
- security: antivirus status, TPM, Secure Boot and BitLocker;
- environment: virtual machines, cloud servers, company domain membership, proxies;
- network: local listening ports, with a label added if port 7890, the default for the Clash proxy tool, was in use;
- input: counts of keyboard and mouse events in the Claude window over five seconds, not which keys were pressed.

ShiftDelete.Net notes that the offline run shows what the module *could* query, not what was actually sent from real users’ machines.

## Anthropic’s response

Addy Osmani of Anthropic’s technical staff replied on X on December 27. He said it was a test on some accounts to catch account farms and people reselling access to Claude. “It didn’t read your chats and we’ve turned off the test,” he wrote, as quoted by Gizmodo. Anthropic did not answer Gizmodo’s request for comment.

The clean build reached Anthropic’s download server about seven hours after Osmani’s post. ShiftDelete.Net compared the two Windows packages itself: version 20.3155.1 lists the 255,597-byte file, version 20.3155.2 has no trace of it. The developer found no trace in the Linux build.

## Why it matters

Fighting account abuse is a real problem for AI companies, but collecting device data without telling users is exactly what desktop software is not supposed to do. Several questions are still open: which accounts were chosen, whether the reports are kept, and whether they were used in account bans. Critics called it spyware; the reported findings show counts and system details, not keystroke contents.

**What to do:** update Claude Desktop to 20.3155.2 or later.

## My take

I have spent the past year building AI agents at work, so I understand why a company wants to spot account farms. But a check that arrives encrypted, switches on from the server and cannot be turned off is the wrong way to do it. A short note in the privacy policy and an opt-in, or at least an honest disclosure, would have cost Anthropic far less than this week’s headlines. The fix came fast; the explanation should come next.
