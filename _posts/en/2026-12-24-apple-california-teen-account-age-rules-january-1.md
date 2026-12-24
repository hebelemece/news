---
title: "Apple’s new age rules for California teens start January 1"
description: "From January 1, 2027, under-18s in California who create a new Apple Account need a parent to confirm their age. Developers will get the age range through Apple’s Declared Age Range API."
ref: apple-california-teen-accounts
category: mobile
date: 2026-12-24 07:00:00 +0300
image: /assets/og/apple-california-teen-accounts-en.png
tldr: "New Apple Accounts for under-18s in California need parental age confirmation from January 1; apps will receive the age range from Apple."
points:
  - "From January 1, 2027, a parent or guardian must confirm the age of an under-18 in California who creates a new Apple Account."
  - "California’s AB 1043 requires operating systems to pass apps an age band: under 13, 13–15, 16–17 or 18 and over."
  - "Penalties run up to $2,500 per affected child for negligence and $7,500 for intentional violations."
  - "Apps downloaded before January 1 must request the age signal by July 1, 2027; Google Play starts in January too."
sources:
  - name: MacRumors
    title: "New Apple Account Rules for California Teens Start January 1"
    url: https://www.macrumors.com/2026/12/23/apple-account-rules-california/
  - name: Kelley Drye & Warren
    title: "California Takes Action on Youth Online Safety: FAQs on the Digital Age Assurance Act"
    url: https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/faq-digital-age-assurance-act-california-youth-safety-on-the-internet
  - name: Deepak Gupta
    title: "App Store Age Laws: What Changes on January 1, 2027"
    url: https://guptadeepak.com/app-store-age-laws-2027/
---

Apple is changing how under-18s in California open accounts from January 1, 2027, because of a new state law. After that date, a parent or guardian must confirm the age of a teenager who creates a new Apple Account in California. Apps will also be able to receive the user’s age range from Apple automatically.

## What happened

MacRumors reported on December 23 that Apple gives developers a user’s age range through its Declared Age Range API. Accounts created from January 1 will share it automatically when an app asks. Apple checks age with a credit card or ID; in Australia, Brazil, Singapore and the UK a selfie is accepted too.

Apple’s age checks already run in Australia, Brazil, Singapore, South Korea, the UK and Texas. Indonesia and the UAE are next, and rules for Utah and Louisiana come later in 2027. Apple has paused its work for Alabama’s law, which also takes effect on January 1, because the state has not finalised its rules.

## What the law requires

The law behind this is California’s Digital Age Assurance Act (AB 1043), signed on October 13, 2025:

- Operating system makers must ask for a birth date or age at account setup and pass developers an age band: under 13, 13–15, 16–17, or 18 and over.
- Developers must request this signal when the app is downloaded and launched; once they have it, they are legally treated as knowing the user’s age range.
- Penalties: up to $2,500 per affected child for negligent violations and up to $7,500 for intentional ones.
- For apps downloaded before January 1, the deadline is July 1, 2027.

Google says the Play Store will return age ranges for California users from January 2027. According to analyses by the law firm Kelley Drye and by Gupta, the law itself requires neither parental consent nor formal age verification, so Apple’s parental confirmation step goes beyond what the law demands.

## Who is affected

Every developer with an app in the US App Store, including those publishing from Turkey, will need to request this signal for users in California and act on it. For apps with content for children, social features or ads, this is a compliance task.

## Why it matters

Age checks are moving from individual apps to the operating system and the app store. The model is spreading from state to state and country to country, and Apple’s list grows every month.

## My take

From a developer’s point of view, getting age from the operating system through one API is cleaner than every app writing its own age check. But being treated as “knowing” the age once you receive the signal, with per-child penalties, is a real responsibility. Teams with US users would do well, in my view, to integrate the API now and decide what changes by age range, rather than waiting for July 1.
