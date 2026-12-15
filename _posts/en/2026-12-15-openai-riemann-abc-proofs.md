---
title: "OpenAI posts Riemann and abc proofs: machines approve, humans can’t follow"
description: "OpenAI released 12 math papers, including the extended Riemann hypothesis and the abc conjecture. An MIT mathematician’s Lean checks came back positive, but the field has not accepted the proofs."
ref: openai-riemann-abc-proofs
category: ai
date: 2026-12-15 07:00:00 +0300
image: /assets/og/openai-riemann-abc-proofs-en.png
tldr: "OpenAI’s Riemann and abc proofs passed a first outside Lean check; mathematicians have not signed off yet."
points:
  - "OpenAI added 12 new manuscripts to its public math repository on December 12."
  - "The extended Riemann hypothesis paper runs about 150 pages and leans on two more AI-written papers of over 200 and over 100 pages."
  - "In an independent check by MIT’s Andrew Sutherland, Riemann and several abc versions passed every test; one other statement failed."
  - "The check covers only the statements as written in Lean. Whether they match the papers is a separate question."
sources:
  - name: The Decoder
    title: "Math professor calls OpenAI's new extended Riemann hypothesis proof “a psychedelic dream conjured up by a superhuman AI”"
    url: https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/
  - name: Implicator.ai
    title: "OpenAI's Riemann and abc Proofs Pass an Outside Lean Check"
    url: https://www.implicator.ai/openai-releases-twelve-manuscripts-claiming-solutions-long/
  - name: RuntimeWire
    title: "OpenAI drops 12 math proofs five days after Anthropic researcher's Claude-assisted claims"
    url: https://runtimewire.com/article/openai-claims-proofs-of-12-open-problems-in-new-math-repository-release
---

If a computer says a proof is correct but nobody understands it, is the problem solved? For mathematicians this is no longer a thought experiment. Twelve papers that OpenAI released over the weekend put the question on the table.

## What happened

On December 12 OpenAI added 12 manuscripts to its math repository on GitHub, along with machine-checkable versions written in Lean. The claims are big: the extended Riemann hypothesis, the abc conjecture and Schanuel’s conjecture are among them. If the extended version holds, it also covers the classic Riemann hypothesis, open since 1859.

MIT mathematician Andrew Sutherland checked the Lean files independently with the help of Claude Code. The Riemann proof and several versions of abc passed every test he ran. One other statement failed a comparison test because of a difference in a supporting lemma.

## The race is heating up

The release came five days after Levent Alpöge, a mathematician at Anthropic, announced that he and a colleague had solved similar problems with Claude. So far he has shared 41 Lean files with the proofs left blank rather than the proofs themselves. The Decoder says his Riemann proof was formally verified in November. OpenAI makes no priority claim and describes its work as independent.

## The caveats

- As Sutherland himself notes, the tests only check the statement written in Lean. People still have to confirm that it says the same thing as the paper.
- Mathematician Abhishek Saha compared the Riemann proof to a “psychedelic dream” with little resemblance to human mathematics.
- In October OpenAI withdrew three manuscripts over a sign error.
- According to RuntimeWire, this time the changelog does not say which model was used or how much humans contributed.

In November the Clay Mathematics Institute said that formal correctness is not enough on its own, and asked for unhurried human review.

## Why it matters

The Riemann hypothesis is about how prime numbers are distributed, and hundreds of results assume it is true. The bigger change is in the method: models now produce proofs faster than experts can read them. The bottleneck is no longer finding, it is understanding.

## My take

Software people know this situation: the tests pass, but nobody has read the code. A green test is valuable, yet someone has to know that it measures the right thing. Lean is a very strong test suite, but writing the statement correctly is still a human job. I will wait for mathematicians to read it before I say “solved”. Which company finished first interests me less.
