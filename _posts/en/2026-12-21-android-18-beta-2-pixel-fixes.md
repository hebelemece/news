---
title: "Android 18 Beta 2 reaches Pixels with 11 fixes; Pixel 6a left out"
description: "Google released Android 18 Beta 2 for the Pixel 7 and newer on December 17. It fixes 11 Beta 1 bugs; the Pixel 6a will not get Android 18."
ref: android-18-beta-2
category: mobile
date: 2026-12-21 07:00:00 +0300
image: /assets/og/android-18-beta-2-en.png
tldr: "Android 18 Beta 2 reached Pixel 7 and newer with 11 fixes; leaving the beta wipes the phone."
points:
  - "Beta 2 arrived on December 17, about two weeks after Beta 1, for devices from the Pixel 7 to the Pixel 11."
  - "It fixes 11 bugs, including the Pixel Launcher going black, lock-screen crashes and frozen app bubbles."
  - "The Pixel 6a is not on Google’s Android 18 list."
  - "Leaving the beta wipes the device; users on the Android 17 QPR3 beta lose their no-wipe exit."
sources:
  - name: AndroidHeadlines
    title: "Android 18 Beta 2 Rolls Out to Pixel Phones With 11 Key Fixes Before the Holidays"
    url: https://www.androidheadlines.com/2026/12/android-18-beta-2-pixel-bug-fixes-downgrade-warning.html
  - name: Beebom
    title: "Android 18 Beta 2 Rolls out with Important Fixes and One Pixel Phone Misses out"
    url: https://gadgets.beebom.com/news/android-18-beta-2-for-google-pixel-rolling-out
  - name: ShiftDelete.Net
    title: "Android 18 Beta 2 yayınlandı"
    url: https://shiftdelete.net/android-18-beta-2-yayinlandi
---

Google released the second beta of Android 18 for Pixel phones on December 17. Beta 2 fixes 11 bugs from the first beta and covers devices from the Pixel 7 to the Pixel 11. The Pixel 6a will not get Android 18.

## What happened

Beta 2 arrived about two weeks after Beta 1. According to ShiftDelete, the build is DP21.261204.009 and includes the December 2026 security patch. It is available for the Pixel 7, 8, 9, 10 and 11 series, the Fold and Tablet models and the Android Emulator. Beebom, citing Google’s list, reports that the Pixel 6a will not receive Android 18.

AndroidHeadlines lists fixes including:

- The Pixel Launcher going black when moving icons
- System UI locking up after using the Define chip
- Lock-screen crashes while entering a PIN or SIM PIN
- Frozen app bubbles and Microsoft Teams setup failures
- Accidental Circle to Search launches and Health Connect permission errors

Changes from Beta 1 carry over: per-process memory limits for background services, HEIF/HEIC-to-JPEG conversion in the Photo Picker, and a PNG decoder written in Rust.

## Who it affects

App developers should test their apps against the background memory limits and the Photo Picker change. For everyday users, the beta is not for a main phone. Leaving the beta fully wipes the device, so back up first. People on the Android 17 QPR3 beta who install this lose the option to move to stable QPR3 without a wipe. Because the downgrade update can leave a corrupted screen state, reboot the phone manually at least once before accepting it.

## Why it matters

Betas arrive every two weeks. ShiftDelete says platform stability is targeted for February; Beebom expects the stable release in the second quarter of 2027, though Google has not given a date. Changes like the memory limits could affect many apps that run in the background once Android 18 goes stable.

## My take

For developers, I think the real topic in this release is not the fixes but the background memory limits that came with Beta 1. Apps that do work in the background and are not tested now will come back as complaints in the stable release. I would not run the beta on a main phone; the wipe risk is a big price for small new features.
