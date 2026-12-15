---
title: "The P-256 rumor and the real date: Chrome drops these CA keys on March 15"
description: "Nobody has proven that AI broke P-256, and Bernstein and Lange asked for evidence yesterday. But Chrome’s March 15, 2027 date is real, and site owners should check their certificate chains."
ref: p256-chrome-deadline
category: security
date: 2026-12-15 07:00:00 +0300
image: /assets/og/p256-chrome-deadline-en.png
tldr: "There is no proof P-256 is broken, but Chrome stops trusting P-256 CA keys on March 15, 2027."
points:
  - "From March 15, 2027, Chrome plans to stop trusting certificate authority (CA) keys that use ECDSA P-256."
  - "Affected sites will show a full-page warning; private in-house CAs are not covered."
  - "On December 14 Bernstein and Lange wrote that the rumor resembles an impractical machine they described in 2012."
  - "On the same day, March 15, the maximum lifetime of public TLS certificates also drops to 100 days."
sources:
  - name: Google
    title: "Keeping HTTPS Connections Safe in Chrome"
    url: https://blog.google/security/keeping-https-connections-safe-in-chrome/
  - name: D. J. Bernstein and T. Lange
    title: "Cube-root attacks"
    url: https://projectbullrun.org/statements/20261214-cuberoot.html
  - name: Schneier on Security
    title: "NSA Urging Rapid Transition to Post-Quantum Cryptography"
    url: https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html
  - name: PostQuantum.com
    title: "Is P-256 Broken? What I'm Hearing and What to Do"
    url: https://postquantum.com/post-quantum/is-p256-broken/
  - name: Evertrust
    title: "Google Chrome Distrusts ECDSA P-256 CAs on March 15, 2027"
    url: https://evertrust.io/blog/chrome-p256-ca-distrust-march-2027/
---

For two weeks the security world has been asking the same question: did AI break P-256, one of the most widely used encryption curves on the internet? No public document proves it. But there is a job with a fixed date that does not depend on the rumor, and it concerns anyone who runs a website.

## What happened

On December 2, US agencies including the NSA and CISA said AI companies had reported findings that affect some cryptography in use. They named no algorithm and said they saw no immediate, widespread threat. Bruce Schneier wrote that a source he trusts told him P-256 was broken, but that he does not know the details.

On December 3 the Chrome team gave a date. From March 15, 2027, it plans to stop trusting certificates with a P-256 CA key in their chain. Visitors to those sites will see a full-page warning.

Yesterday cryptographers Daniel J. Bernstein and Tanja Lange stepped in. They say the rumor resembles an attack machine from their own 2012 paper. Building it would take about 2^170 operations, which makes it impractical. They do not vouch for P-256; they want the NSA to show its evidence if it has any.

## What to do

1. **Check your chain.** The issue is less your own key than the key of the CA that signed it. Look at the intermediates in `openssl s_client -connect site.com:443 -showcerts`.
2. **Replace the certificate if needed.** Ask for a CA chain that does not use P-256 (P-384 or RSA).
3. **Move your server key too.** Google recommends it, but the March date does not apply to it.
4. **Turn on hybrid key exchange:** X25519MLKEM768.
5. **Automate renewals.** On March 15 the maximum lifetime of public TLS certificates also falls to 100 days.

Private CAs that are trusted only inside an organization are not affected by Chrome’s decision.

## Why it matters

Even if the rumor turns out to be wrong, the date may well stand. One unverified count reported in the press says about 27.5% of November’s certificates sat under a P-256 CA. If a CDN or hosting company handles your certificate, ask them about it.

## My take

I read this story as “inventory”, not “panic”. A note for people on the .NET side: ES256, used to sign JWTs, means P-256. You do not need to rip it out today, but you do need to know where you use it. Whether or not proof is ever published, systems that can change algorithms through configuration will have an easy time of this.
