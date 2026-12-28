---
title: "AI-assisted attack hits 50+ Chinese payment firms via ERP systems"
description: "According to Caixin, attackers using AI tools targeted settlement accounts linked to more than 50 Chinese payment firms, with the latest wave on December 24. They sent fake payment orders to banks from hijacked ERP systems."
ref: china-payment-firms-ai-attack
category: security
date: 2026-12-28 07:00:00 +0300
image: /assets/og/china-payment-firms-ai-attack-en.png
tldr: "Attackers using AI tools broke into Chinese companies’ ERP systems and sent fake payment orders to banks; more than 50 payment firms were targeted and one lost several million yuan."
points:
  - "The attacks targeted companies whose Kingdee and Yonyou ERP systems connect directly to their banks; the latest wave came on the night of December 24."
  - "Attackers used corporate-side flaws to get into ERP and office automation systems, modified code and sent unauthorized transfer orders to banks."
  - "Kingdee and Yonyou warned customers on December 25; Kingdee advised secondary approval, payee whitelists, transaction limits and suspending direct payments if needed."
  - "According to Bloomberg, it is the first mainland China case in a wave of AI-assisted attacks on financial systems that has also hit Europe, the US, Japan and South Korea since September."
sources:
  - name: Business Standard (Bloomberg)
    title: "AI-driven cyberattacks hit China’s payment firms on Christmas Eve"
    url: https://www.business-standard.com/world-news/ai-driven-cyberattacks-hit-china-s-payment-firms-on-christmas-eve-126122700172_1.html
  - name: SiliconANGLE
    title: "More than 50 Chinese payment firms targeted by hackers using AI tools"
    url: https://siliconangle.com/2026/12/27/more-than-50-chinese-payment-firms-targeted-by-hackers-using-ai-tools/
  - name: BleepingComputer
    title: "Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals"
    url: https://www.bleepingcomputer.com/news/security/coinbase-confirms-christmas-day-exploit-after-80-million-in-crypto-withdrawals/
---

Settlement accounts linked to more than 50 third-party payment firms in China were targeted by attackers using AI tools. According to Chinese business outlet Caixin, the latest wave came on the night of December 24 and at least one company lost several million yuan. The attackers took over enterprise resource planning (ERP) systems connected directly to banks and used them to send fake payment orders.

## What happened

Most of the targeted firms ran ERP systems from Kingdee and Yonyou, two of China’s largest business software vendors. These systems use a “bank-enterprise direct connection,” which lets the ERP send payment instructions straight to the bank with no human in between.

According to SiliconANGLE, the attackers got into ERP and office automation systems through corporate-side vulnerabilities, modified system code and sent unauthorized transfer orders to banks. In one case the weak link was a “fourth-party” provider acting as an agent for a Shanghai-based payment company; a China UnionPay source confirmed that provider’s interface was compromised. Which AI tools were used, and who is behind the attacks, has not been disclosed.

Kingdee and Yonyou sent urgent warnings to customers on December 25. According to Bloomberg, after a cybersecurity warning attributed to the People’s Bank of China, banks asked corporate clients to add approval steps for online transfers.

## What defenders should do

Kingdee’s advice applies to any company whose ERP pays directly through a bank:

- Turn on a second approval step for online banking payments.
- Set payee whitelists and per-transaction limits.
- Suspend direct-connection payments if needed until extra verification is in place.
- Review every interface that can create payment orders, and the access granted to intermediary providers.

## Why it matters

Bloomberg says this is the first known mainland China case in a wave of AI-assisted attacks on financial systems in Europe, the US, Japan, South Korea, Australia, Latin America and Hong Kong since late September. CrowdStrike figures cited by SiliconANGLE show AI-assisted intrusions rising from 42 in September to 457 in November. The target here is not data but the payment flow: a code change turns legitimate-looking orders straight into money. The same week, Coinbase confirmed that a deposit-processing bug was exploited to take corporate funds; on-chain analysts put the loss above $80 million, while Coinbase has not disclosed an amount.

## My take

As a backend developer of more than 14 years, what stands out to me is that the weak point is not a new flaw but the automation itself. An ERP that can send orders to a bank without human approval is an efficient design, and just as efficient for whoever can change its code. AI tools speed up how fast attackers find these chains; the defensive answer is old-fashioned controls: a second approval, limits and whitelists. Companies in Türkiye that connect their ERP directly to their bank should check those settings this week.
