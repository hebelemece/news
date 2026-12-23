---
title: "Google Messages zero-click RCE chain via RCS: update the app"
description: "A researcher showed that one RCS message could run code in Google Messages with no user interaction. Google has broken the chain; users should update the app."
ref: google-messages-rcs-zero-click
category: mobile
date: 2026-12-23 07:00:00 +0300
image: /assets/og/google-messages-rcs-zero-click-en.png
tldr: "Gabriele Digregorio published a zero-click code-execution chain in Google Messages triggered by RCS attachments; update the app from the Play Store."
points:
  - "The write-up was published on December 21; the chain was shown on a Pixel 9 Pro XL running Android 17."
  - "A crafted RCS message writes files outside the attachment folder and runs code in the app’s embedded TinyScheme interpreter."
  - "It was reported to Google on September 2; Google removed TinyScheme in version code 329290063."
  - "No CVE yet and no reported exploitation; the researcher plans to release a proof of concept in the coming weeks."
sources:
  - name: Tower of Hanoi
    title: "From RCS Path Traversal to Zero-Click RCE in Google Messages"
    url: https://towerofhanoi.it/writeups/google-messages-rcs-rce/
  - name: Dark Reading
    title: "Zero-Click RCE Chain Opens Devices to Takeover via Google Messages"
    url: https://www.darkreading.com/mobile-security/zero-click-rce-chain-devices-takeover-google-messages
---

Google Messages, the default texting app on many Android phones, had a chain of flaws that let a single RCS message run code without the user touching anything. Security researcher Gabriele Digregorio published the details on December 21. Google has shipped updates that break the chain, and users should update the app from the Play Store.

## What happened

According to Digregorio, of the Tower of Hanoi team, the attack starts with a crafted RCS attachment. A path traversal bug lets the attacker write files outside the attachment folder, and Google Messages trusts those files. That gives code execution inside the app’s embedded TinyScheme interpreter. A heap out-of-bounds write then leads to native code execution in the Messages process. The user does not even need to open the message.

The chain was demonstrated on a Pixel 9 Pro XL with Android 17, the August 5, 2026 security patch and Messages version code 322065063; the path traversal was also confirmed on a Wear OS build. It was reported to Google’s mobile bug bounty on September 2, accepted on September 23, and earned a $5,000 bonus on November 19.

## Where things stand

Google removed TinyScheme entirely in version code 329290063, and changed the path traversal in earlier builds. Dark Reading says users only need to update. The researcher’s own post, however, says some parts of the chain were unchanged in the latest build. Our reading: the chain is broken, but not every underlying bug is fixed. No CVE has been assigned and there is no report of exploitation in the wild. Digregorio plans to publish proof-of-concept code in the coming weeks.

## What to do

- Open Google Messages in the Play Store and update it; you can check in the app info screen that the version is 329290063 or later.
- Company device admins should check Messages versions across their fleet before the proof of concept is out.

## Why it matters

Zero-click flaws are the most dangerous class in mobile security, because being careful changes nothing. Krishna Vishnubhotla of Zimperium told Dark Reading that companies should treat phones “like any other endpoint”.

## My take

To me, the most surprising part is that a messaging app shipped with a script interpreter inside it; attack surfaces grow from exactly these unexpected components. Removing the interpreter altogether was the right call by Google. App updates arrive quietly through the Play Store, so many people never check their version, but this time it is worth a look. Once the proof of concept is public, the risk for un-updated phones will clearly go up.
