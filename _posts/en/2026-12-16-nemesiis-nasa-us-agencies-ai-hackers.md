---
title: "NemesIIS: AI-aided hackers hit NASA and dozens of US agencies"
description: "Attackers using AI tools and the NemesIIS flaw got into servers at NASA, the US Energy Department and dozens of other agencies, Reuters reports. How deep they went is not known."
ref: nemesiis-us-agencies
category: security
date: 2026-12-16 07:00:00 +0300
image: /assets/og/nemesiis-us-agencies-en.png
tldr: "NemesIIS attackers used AI tools to reach 81 US government servers in under 13 hours; ransomware has now joined in."
points:
  - "Security firm Infrawatch counted web shells on 81 US government servers at 65 organisations, planted in under 13 hours on December 9–10."
  - "NASA, the Energy Department and the Patent Office are in the attackers’ own logs, which were left open online."
  - "Reuters could not establish how serious the intrusions were; most of the victims are state and local bodies."
  - "Two separate updates are needed, from December 8 and December 10, plus new ASP.NET machine keys."
sources:
  - name: SQ Magazine
    title: "NASA, Energy Department Hit in AI-Driven IIS Hacks"
    url: https://sqmagazine.co.uk/ai-hackers-target-nasa-us-agencies/
  - name: Clash Report
    title: "AI Hacking Wave Hits NASA, Energy Dept via Microsoft IIS Flaw"
    url: https://clashreport.com/world/articles/ai-hacking-nasa-energy-agencies-iis-flaw-wr5e7tl2dk
  - name: Observatorio Blockchain
    title: "NemesIIS escalates to ransomware and puts IIS security at risk"
    url: https://observatorioblockchain.com/en/cybersecurity/nemesiis-ransomware-iis-net-mallox/
---

On December 13 we wrote about [NemesIIS, the ASP.NET flaw under mass attack](/2026/12/13/nemesiis-aspnet-iis-flaw/). Now there are names. Data reviewed by Reuters shows that hackers using AI tools reached servers at NASA, the US Energy Department, the Patent Office and nearly 80 other public bodies.

## What happened

The attackers were found because of their own mistake: they left their working files open on the internet. Security firms SocRadar, Hudson Rock and Infrawatch came across them, and Reuters went through the records. The logs list victims and show how AI tools helped with each one.

Infrawatch counted web shells, small programs that give an attacker remote access, on 81 US government servers at 65 organisations. They were planted in under 13 hours on December 9 and 10, right after Microsoft’s patch of December 8. On 31 servers the attacker had full control.

At NASA, the data points to stolen credentials and mailbox files. The Energy Department says it is assessing the activity and has secured its systems. NASA said it does not generally comment on such reports, and the FBI declined to comment.

## What is still uncertain

- **How bad it is.** Reuters could not determine the severity. The counts come from the attackers’ logs, not from an independent audit.
- **Who did it.** Infrawatch says a Chinese-speaking actor was almost certainly using an AI attack framework called ARTEX. SocRadar leans the same way with low to moderate confidence. Hudson Rock says the files do not prove it.
- **How independent the AI was.** The same files do not show that it worked without people.

Separately, ransomware groups have started using the flaw. Cynet documented Mallox on an attacked server on December 9, and Sophos reported two cases involving other families.

## What to do

1. **Install both updates:** the December 8 .NET Framework update for CVE-2026-142748 and the December 10 Windows update for CVE-2026-105519. One does not include the other. Restart afterwards.
2. **Replace the ASP.NET machine keys** on every server in the farm. Attackers read them from memory, and a stolen key works even after patching.
3. **Check the traces:** IIS logs, unknown files in web folders, and shells started by `w3wp.exe`.
4. **On Windows Server 2012 and 2012 R2,** Cynet says there is no official patch. Put those machines behind a VPN or an allowlist.

## Why it matters

The useful number here is 13 hours. Many organisations plan patches in weeks, and this campaign was finished within two days of the fix. Infrawatch still saw about 510,000 internet-facing IIS servers running classic ASP.NET three days after the patch.

## My take

I have spent my career on the platform this flaw lives in, and I know how old .NET Framework apps are treated: they work, so nobody touches them. That habit was affordable when attackers needed days. If software now does the searching and the typing for them, the maintenance calendar has to change too. I would start with one list: every IIS server we have that faces the internet, and who is responsible for it.
