---
title: "NIST deprecates P-256 and Ed25519, with a cut-off at the end of 2027"
description: "The NSA, CISA and NIST sped up the move to post-quantum cryptography on December 30. P-256, Ed25519 and curves under 384 bits are deprecated now and disallowed after 2027."
ref: usg-pqc-p256-deprecated
category: security
date: 2027-01-01 07:00:00 +0300
image: /assets/og/usg-pqc-p256-deprecated-en.png
tldr: "US agencies deprecated small elliptic curves including P-256 and Ed25519; new uses are disallowed after December 31, 2027."
points:
  - "ODNI, ONCD, NSA, CISA and NIST issued a joint statement on December 30; NIST published an accelerated transition schedule the same day."
  - "DSA, Diffie-Hellman IKE groups 22, 23 and 24 and pairing-based cryptography should be mitigated “immediately.”"
  - "Curves under 384 bits are deprecated now; after December 31, 2027 they are allowed only to verify old signatures."
  - "RSA, P-384 and P-521 are deprecated after 2028; quantum-vulnerable algorithms are planned to be generally disallowed after 2032."
sources:
  - name: Forethreat
    title: "US government urges faster post-quantum migration as NIST deprecates P-256 and other smaller elliptic curves"
    url: https://forethreat.com/news/us-post-quantum-cryptography-follow-up-nist-accelerated-transition-dec-2026/
  - name: Symbolic Software
    title: "How to Interpret the NSA’s Followup Guidance on Post-Quantum Migration"
    url: https://symbolic.software/blog/2026-12-31-usg-post-quantum-follow-up/
  - name: CISA
    title: "USG Follow-Up Joint Statement on Post Quantum Cryptography"
    url: https://www.cisa.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography
  - name: NIST CSRC
    title: "Cryptographic Algorithm Transitions"
    url: https://csrc.nist.gov/projects/crypto-transitions
---

The US government has brought forward the end of the elliptic curves most widely used today on the web, in SSH and in signatures. In a joint statement on December 30, the Office of the Director of National Intelligence (ODNI), the Office of the National Cyber Director (ONCD), the NSA, CISA and NIST deprecated curves under 384 bits, including P-256 and Ed25519. After December 31, 2027, they will no longer be allowed for new uses.

## What happened

The statement follows a first joint statement on December 2. The agencies say mathematical work by US frontier AI labs produced “novel findings that pose a risk” to some traditional public-key cryptography. NIST also points to continued progress toward a cryptanalytically relevant quantum computer.

The agencies set two priorities. DSA, Diffie-Hellman IKE groups 22, 23 and 24, and elliptic-curve pairing-based cryptography are the most exposed and should be mitigated “immediately.” Prime-field curves other than P-384 and P-521, including P-256 and Ed25519, should be replaced quickly. Symbolic Software writes that this scope also covers X25519 and secp256k1.

## The NIST timeline

| When | What changes |
|---|---|
| Now | Curves under 384 bits deprecated; finite-field DH and MQV with FIPS 186-type parameters disallowed |
| After Dec 31, 2027 | Small curves disallowed, except to verify old signatures and recompute keys for protected data |
| After Dec 31, 2028 | RSA and curves from P-384 up deprecated |
| After Dec 31, 2032 | Quantum-vulnerable public-key algorithms planned to be generally disallowed |

Approved hybrid schemes such as X25519MLKEM768 in TLS can keep their classical part.

## What is contested

Symbolic Software calls the lack of any figure on how many security bits P-256, X25519 and Ed25519 have lost “unacceptable.” It argues there is no basis for panic changes, since officials said the threat has not grown since December 2. There is still no public proof behind the P-256 rumour [we covered on December 15](/2026/12/15/chrome-p-256-ca-deadline/), but there is now an official timetable.

## Why it matters

US agencies and their suppliers must follow this schedule, and much of the rest of the world usually follows them. TLS certificates, SSH keys, JWT and OIDC signatures, code signing and crypto wallets all rely on these curves.

## My take

A year is short; most teams do not even have an inventory of which key is used where. I would start there: turn on hybrid post-quantum key exchange in TLS, generate new SSH keys with P-384, and plan the algorithm change for JWT signatures. There is no need to panic, but there is no room left to put it off either.
