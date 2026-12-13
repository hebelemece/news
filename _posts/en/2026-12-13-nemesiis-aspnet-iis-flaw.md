---
title: "NemesIIS: critical ASP.NET flaw under mass attack, thousands of servers compromised"
description: "NemesIIS, patched in Microsoft’s December updates, is being widely exploited, and a second IIS flaw got an emergency fix. If you run ASP.NET apps, here is what to do."
ref: nemesiis-iis
category: security
date: 2026-12-13 17:30:00 +0300
image: /assets/og/nemesiis-iis-en.png
tldr: "The ASP.NET NemesIIS flaw is under mass attack; patch, reboot and rotate machine keys."
points:
  - "CVE-2026-142748 (NemesIIS), CVSS 9.8, allows unauthenticated remote code execution."
  - "Affected: Windows Server 2012–2025 running ASP.NET on IIS with .NET Framework 3.5 or 4.x."
  - "Huntress’s count of compromised servers grew from 2,261 to 3,004, across about 2,700 organizations."
  - "Microsoft also shipped an emergency fix on December 10 for CVE-2026-105519 in IIS, which is also being exploited."
sources:
  - name: The Hacker News
    title: "Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts"
    url: https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html
  - name: Cybernews
    title: "Everything is on fire: admins hit by Microsoft web server and Terraform security crises at the same time"
    url: https://cybernews.com/security/admins-face-double-crisis-microsoft-terraform/
  - name: Help Net Security
    title: "Microsoft rushes out emergency patch for new exploited IIS vulnerability (CVE-2026-105519)"
    url: https://helpnetsecurity.com/2026/12/11/microsoft-iis-cve-2026-105519-exploitation
  - name: Tenable
    title: "CVE-2026-105519: Frequently asked questions about Microsoft IIS zero-day vulnerability patched out of band"
    url: https://www.tenable.com/blog/cve-2026-105519-frequently-asked-questions-about-microsoft-iis-zero-day-vulnerability-patched
---

It has been a rough week for teams running Windows servers. A critical ASP.NET flaw turned into a mass attack after its patch came out, and then an emergency fix arrived for a second IIS flaw.

## What happened

CVE-2026-142748, nicknamed NemesIIS and found by Searchlight Cyber researcher Adam Kues, affects the ASP.NET Framework and Microsoft’s IIS web server. It scores 9.8 on CVSS. An unauthenticated attacker can send crafted requests and run code with the web application’s permissions. Microsoft fixed it in its December security updates, but attacks spread quickly once details were public.

Attackers first steal ASP.NET machine keys, which lets them come back even after a patch. Then they drop web shells and install tools such as Cobalt Strike. Some cases involved cryptominers and attempts to deploy Mallox ransomware. Security firm Huntress counted 2,261 compromised hosts at about 1,437 organizations on December 10, and a later update raised that to 3,004 servers at about 2,724 organizations.

Meanwhile, on December 10 Microsoft released an out-of-band fix for a separate IIS flaw, CVE-2026-105519, which is also being exploited as a zero-day. In apps that use ASP.NET Forms authentication it lets an attacker reach a protected page by spelling its path differently. The US cybersecurity agency CISA gave federal agencies until today, December 13, to fix it.

## Who it affects

Every Windows Server version from 2012 to 2025 running ASP.NET on IIS with .NET Framework 3.5 or 4.x, especially internet-facing servers. Apps on modern .NET (Core) running on Kestrel are not listed among those affected.

## What to do

1. **Install the December updates:** the December 8 .NET Framework update and the December 10 IIS emergency fix, then **reboot**. Without a reboot the fix is not active.
2. **Rotate machine keys:** patching does not close access an attacker already has. If a key was stolen, they can return. Change the ASP.NET machine keys and restart IIS.
3. **Look for traces:** check web folders for unexpected files and for suspicious processes started by w3wp.exe.
4. **If patching is delayed:** limit direct internet access and block known exploit patterns with WAF rules.

## My take

I have written backend code in C# and .NET for well over a decade, so this one feels close to home. Plenty of old .NET Framework apps still run on IIS in the corporate world. To me the real lesson is the second step: patching and relaxing is not enough, you also have to replace keys that may have been stolen. If you have a server whose patch is overdue, make time for it tonight.
