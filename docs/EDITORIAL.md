# Ufuk Daily / Ufuk Günlük: editorial guide

This is the rulebook for every issue. The daily scheduled run follows it step by step.

## The paper

- Site: https://news.ufukozdemir.dev (EN at `/`, TR at `/tr/`). Repo: `hebelemece/news`, GitHub Pages from `main`.
- Owner and editor: Ufuk Özdemir (https://ufukozdemir.dev). Readers are mostly Turkish developers and tech-curious people.
- Eight desks (`category:`): `ai` (Yapay Zekâ), `tech` (Teknoloji), `cars` (Otomobil), `economy` (Ekonomi), `security` (Siber Güvenlik), `science` (Bilim), `games` (Oyun), `agenda` (Gündem).
- One issue per day. Issue number is counted from `launch:` in `_config.yml` (No. 1 = 2026-12-13).

## Daily workflow

1. **Start clean.** Fetch `main`, create branch `issue/YYYY-MM-DD`.
2. **Scan the last 24–36 hours** (Istanbul time) for each desk. Use several searches per desk; prefer primary sources (company posts, regulators, Resmî Gazete, SEC filings, official statements).
3. **Pick 8 stories, one per desk.** If a desk truly has nothing worth reading that day, skip it rather than pad it, and say so in the PR. Choose stories that change something for the reader (a decision, a price, a rule, a product, a deadline). Skip: rumours with one source, rewritten press releases, celebrity gossip, crime and accident news, anything already covered in an earlier issue unless there is real news.
4. **Verify.** Every story needs at least 2 independent sources; link the primary source whenever one exists. If sources disagree, say so in the story and say which way you read it.
5. **Write the Turkish and English versions** (see Style). Same facts, same structure; each should read as if written in that language, not translated.
6. **Mark one story `lead: true`**: the one with the widest impact for a Turkish reader.
7. **Make the share images:** `NODE_PATH=$(npm root -g) node tools/og-image.js` (renders only the missing ones into `assets/og/`).
8. **Build and check:** `LANG=C.UTF-8 bundle exec jekyll build --strict_front_matter`, then run the checks in `.github/workflows/build.yml` mentally or by pushing. Open the front page and one story to check they look right.
9. **Open a pull request** titled `Sayı N · DD Ay YYYY` with a short Turkish summary: the headlines, one line each on why they were chosen, and anything uncertain. Wait for the "Build site" check to pass (fix and push again if it fails), then **merge it yourself** with a merge commit. Merging publishes the issue; Ufuk reviews it afterwards on the live site.
10. After merging, wait about two minutes and check that the Turkish front page and every new story URL return HTTP 200.

## Files and front matter

- English: `_posts/en/YYYY-MM-DD-<english-slug>.md` → `/YYYY/MM/DD/<slug>/`
- Turkish: `_posts/tr/YYYY-MM-DD-<turkish-slug>.md` → `/tr/YYYY/MM/DD/<slug>/` (ASCII slug, no Turkish characters)
- Both versions share the same `ref`.

```yaml
---
title: "Headline, under ~75 characters, no clickbait"
description: "Two sentences: what happened and why it matters. Under ~200 characters."
ref: short-shared-key
category: ai            # ai | tech | cars | economy | security | science | games | agenda
lead: true              # only on one story per day
date: 2026-12-14 07:00:00 +0300
image: /assets/og/<ref>-<lang>.png
tldr: "One sentence for the front page brief."
points:
  - "3–4 bullet facts with numbers and dates."
sources:
  - name: Publisher
    title: "Exact article or document title"
    url: https://...
---
```

Use typographic quotes and apostrophes in front matter (“ ” ’), not straight ones.

## Structure of a story (300–550 words)

1. **Opening paragraph** (no heading): 2–3 sentences that frame the story in plain words. No "In today's fast-paced world".
2. `## Ne oldu` / `## What happened`: the facts, with dates, numbers and who said what.
3. One or two optional sections when useful (`## Kimi ilgilendiriyor`, `## Taraflar nerede duruyor`, a small table).
4. `## Neden önemli` / `## Why it matters`.
5. Last section:
   - every desk except `agenda`: `## Benim yorumum` / `## My take`: Ufuk's view, first person, 3–5 sentences, clearly opinion. On `economy`, no investment advice: no buy/sell calls on assets, currencies or rates.
   - `agenda`: `## Sırada ne var` / `## What comes next`. **No opinion** on politics, parties, politicians, elections or policy; report positions of all sides fairly.

## Style

- Write like a person: short sentences, active voice, concrete numbers. Turkish uses natural Turkish (not translated English); English is plain international English.
- First person is Ufuk. Never invent personal anecdotes or experiences he has not stated publicly. Facts he has stated: backend developer in Ankara with 14+ years of experience (C#/.NET), about a year of building and shipping AI agents at work, writes about agentic coding on ufukozdemir.dev.
- No fake urgency ("son dakika", "breaking", "şok"), no exclamation marks in headlines, no emojis.
- Dates: "13 Aralık" / "December 13". Money: "14,5 milyar dolar" / "$14.5 billion". Lira: "28.075,50 TL" / "28,075.50 lira".

## Copyright and accuracy

- Write from scratch. Never copy sentences from sources. At most one short quote (under 15 words) per source, in quotation marks, credited.
- No images from news sites or photos of people. Visuals are the generated share cards only.
- If a fact cannot be confirmed by two sources, leave it out or say clearly that it is unconfirmed.
- Corrections: fix the text, add `updated: YYYY-MM-DD HH:MM:SS +0300` to the front matter, and add a line at the end: `*Düzeltme (tarih): ...*` / `*Correction (date): ...*`.

## New developments during the day

Between morning issues a separate run checks every two hours for a major development on any desk and, if there is one, publishes a story right away.

**What counts as major** (all of these must hold):
- It happened or was confirmed in the last few hours and is not already covered on the site.
- Most readers of that desk would want to know today, not tomorrow: e.g. a central bank rate decision or a sharp currency move, a major outage or actively exploited flaw in widely used software, a flagship AI model release or a major AI safety event, a large earthquake or disaster in Türkiye, a major law or regulation taking effect, an official price change that affects many people, a big game or console launch/delay, a successful or failed major space mission.
- It is confirmed by an official or primary source, or by at least two independent established outlets. Rumours, leaks and single-source reports never qualify.

**Not major:** routine company news, opinion pieces, market noise, sports results, celebrity news, crime stories, anything whose main source is social media.

**How it is published:**
1. Same story structure, both languages, `breaking: true` in the front matter, `date:` set to the current Istanbul time.
2. Agenda developments are written strictly as facts: who, what, when, official statements from each side; no opinion section.
3. Share image, build and checks as usual; commit to branch `update/YYYY-MM-DD-<ref>`, open a PR, wait for the "Build site" check to pass, then merge it (this is the one case where a run merges its own PR).
4. If the story turns out wrong or changes later, correct it as described under Corrections.

A front page shows the newest `breaking: true` story of the day as the lead, with a "Yeni gelişme" / "New development" label.

Do not publish more than three new-development stories in one day; if more seem to qualify, pick the most important.
