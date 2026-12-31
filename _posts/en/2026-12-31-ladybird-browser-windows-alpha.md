---
title: "Ladybird browser comes to Windows in its first alpha, 2026.53.0"
description: "Ladybird, the independent browser written from scratch, released its first alpha for Windows 10 and 11 on December 30. It arrives five weeks after the macOS and Linux alphas and renders with Direct3D."
ref: ladybird-windows-alpha
category: dev
date: 2026-12-31 07:00:00 +0300
image: /assets/og/ladybird-windows-alpha-en.png
tldr: "Ladybird, a browser not based on Chromium, WebKit or Gecko, can now be tried on Windows; it is an alpha with no security guarantee."
points:
  - "Version 2026.53.0 is for x64 Windows 10 and later; no Arm build has been announced."
  - "It brings Direct3D rendering, GPU video decoding, sandboxed web content and a built-in updater."
  - "The macOS and Linux alpha came out on November 23; Windows arrived earlier than planned."
  - "Ladybird is a nonprofit funded by donations and sponsors and takes no search-deal money."
sources:
  - name: Ladybird
    title: "Ladybird is now available for Windows"
    url: https://ladybird.org/posts/windows-alpha/
  - name: SiliconANGLE
    title: "Ladybird brings its from-scratch browser engine to Windows in first alpha"
    url: https://siliconangle.com/2026/12/30/ladybird-brings-its-from-scratch-browser-engine-to-windows-in-first-alpha/
  - name: WindowsForum
    title: "Ladybird Browser Windows Alpha Launches for Windows 10 and 11 x64 PCs"
    url: https://windowsforum.com/news/ladybird-browser-windows-alpha-launches-for-windows-10-and-11-x64-pcs.459231/
---

Almost every browser in use today is built on one of three engines: Chromium, WebKit or Gecko. Ladybird, written from scratch without any of them, released its first alpha for Windows 10 and 11 on December 30. The version number is 2026.53.0.

## What happened

The Windows build comes five weeks after the macOS and Linux alpha of November 23. Founder Andreas Kling wrote that the team “were originally going to do this much later” but moved Windows up because of demand.

What the Windows build brings:

- Direct3D page rendering and GPU video decoding.
- Sandboxed web content.
- Integration with Windows spell check and media controls.
- A built-in updater.

It is x64 only; no build for Arm-based Windows devices has been announced. Kling says Windows may have bugs not seen on macOS or Linux. The alpha comes with no security guarantee, and SmartScreen may block the installer.

## Who it affects

For web developers, Ladybird is a new way to check how well a site follows the standards on an engine outside the Chromium family. The project has been porting parts of its C++ code to Rust since February 2026, and for anyone wanting to contribute to open source it is a young and readable codebase.

## Why it matters

Ladybird is a 501(c)(3) nonprofit funded by donations and sponsors such as Shopify, Cloudflare and FUTO, and it takes no money from search-engine deals. Given that most of Firefox’s income comes from its Google deal, this model is an important experiment in keeping more than one independent engine alive.

## My take

Writing a browser engine from scratch and running it on three operating systems is a serious engineering feat on its own. It is not ready for daily use and doesn’t claim to be. But a web that isn’t tied to a single engine affects how every piece of front-end code we write gets tested, so I think it is worth following.
