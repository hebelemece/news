---
title: "Ruby 4.1 is out: ZJIT is production-ready and memory use drops 16%"
description: "Ruby 4.1.0 shipped on December 25, as every Ruby release does. The ZJIT compiler is now production-ready, memory use on a Rails benchmark fell 16%, and post-quantum cryptography joins the standard library."
ref: ruby-4-1-released
category: dev
date: 2026-12-26 07:00:00 +0300
image: /assets/og/ruby-4-1-released-en.png
tldr: "Ruby 4.1.0 arrived on December 25 with a production-ready ZJIT, 16% lower memory use, post-quantum cryptography and official Windows builds."
points:
  - "ZJIT can now be used in production with `--zjit`; building it needs Rust 1.85.0 or newer."
  - "Memory on railsbench fell to 96 MB: 16% less than Ruby 4.0 and the lowest since 3.2."
  - "ML-KEM, ML-DSA and SLH-DSA join the standard library, and RubyGems signs with ML-DSA-65 by default."
  - "Breaking changes: Regexp objects and the result of `Symbol#to_s` are frozen, and `ObjectSpace._id2ref` is removed."
sources:
  - name: ruby-lang.org
    title: "Ruby 4.1.0 Released"
    url: https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/
  - name: LWN.net
    title: "Ruby 4.1 released"
    url: https://lwn.net/Articles/1116502/
---

The Ruby team kept its tradition: the new release came on Christmas Day again. Ruby 4.1.0, released on December 25, declares the ZJIT compiler production-ready after a year of work and cuts memory use noticeably. It also brings post-quantum cryptography, official Windows builds and debugger options aimed at coding agents.

## What happened

According to the official announcement, the main changes are:

- **ZJIT:** switched on with `--zjit` and now fit for production. Building it needs Rust 1.85.0 or newer. It inlines small methods and blocks and speeds up `super`, block and keyword calls. On rubybench it beats YJIT on 30 of 49 benchmarks, but is about 3% slower on average across 16 benchmarks that resemble real applications.
- **Memory:** use on railsbench fell to 96 MB, 16% less than Ruby 4.0 and the lowest since 3.2. Small hashes shrink from 160 to 64 bytes.
- **Post-quantum cryptography:** ML-KEM, ML-DSA and SLH-DSA are in the standard library. RubyGems now signs with ML-DSA-65 by default, falling back to RSA.
- **Ractor:** garbage collection now runs per Ractor. A 16-worker benchmark dropped from 8.27 seconds to 0.96, though Ractor is still experimental.
- **Windows:** official MSVC builds and YJIT for x64 and arm64. `sleep(0.001)` takes about 1.5 ms instead of 15.6 ms, and paths over 260 characters work without extra settings.
- **Debugging for agents:** `rdbg` gains `--batch` and `--break` options.

## Check before you upgrade

Regexp objects now come frozen and `Symbol#to_s` returns a frozen string, which can break old code that modifies the returned value. `ObjectSpace._id2ref` is gone, and `ruby2_keywords` is deprecated for removal in 4.4. prism, tsort and win32-registry become bundled gems; net-ftp and net-pop are no longer bundled. Support for 20 platforms is dropped. LWN also points readers to the detailed list of breaking changes in the announcement.

## Why it matters

For Ruby apps, Rails above all, memory is a direct line on the server bill. A 16% drop means doing the same work with less RAM without changing code. RubyGems moving to post-quantum signatures is also an early step among the big package ecosystems.

## My take

I work in C#/.NET, so I do not use Ruby closely, but two things caught my eye. First, the debugger gets options made for coding agents: language teams now accept that users are not only humans. Second, package signing switches to a post-quantum algorithm by default; I wonder when NuGet and npm will follow. If you run Ruby in production, I would compare ZJIT against YJIT on your own workloads before switching it on.
