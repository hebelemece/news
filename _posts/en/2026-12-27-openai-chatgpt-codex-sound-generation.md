---
title: "ChatGPT and Codex get sound generation: effects, ambience and music"
description: "OpenAI added a text-to-stereo-sound model to all paid ChatGPT and Codex plans. There are no songs, vocals or voice cloning, and every clip carries an invisible watermark."
ref: openai-chatgpt-sound-generation
category: ai
date: 2026-12-27 07:00:00 +0300
image: /assets/og/openai-chatgpt-sound-generation-en.png
tldr: "OpenAI’s new sound model generates sound effects, ambience, instrumental music and speech from text in ChatGPT and Codex, on every paid plan from Go up, on web and desktop."
points:
  - "The model turns a text description into stereo sound effects, ambience, instrumental music or scripted speech."
  - "It is on Go, Plus, Pro, Business, Enterprise and Edu plans on web and desktop; free users, the mobile apps and the API are left out for now."
  - "Songs, lyrics, a named artist’s style and voice cloning are not supported, and existing audio cannot be edited."
  - "Every clip carries Google DeepMind’s SynthID watermark; in OpenAI’s tests, 98.7% of violating prompts were blocked."
sources:
  - name: Android Headlines
    title: "ChatGPT and Codex Get Sound Generation on All Paid Plans"
    url: https://www.androidheadlines.com/2026/12/chatgpt-codex-sound-generation-paid-plans.html
  - name: AlphaSignal
    title: "OpenAI Drops Audio Generation Into ChatGPT Turning Text Into Stereo Sound"
    url: https://alphasignal.ai/news/openai-drops-audio-generation-into-chatgpt-turning-text-into-stereo-sound
  - name: ai.info
    title: "OpenAI brings sound generation to paid ChatGPT and Codex plans"
    url: https://ai.info/news/openai-chatgpt-codex-sound-generation
---

OpenAI has added a text-to-sound model to ChatGPT and its coding tool Codex. You describe a sound, and the model produces a stereo clip of sound effects, ambience, instrumental music or speech. It is not on the free plan, but it is open to everyone from Go, the cheapest paid plan, upwards.

## What happened

OpenAI announced the feature on December 24. According to Android Headlines and AlphaSignal:

- It is a separate model trained specifically for text-to-audio. OpenAI documents it in a “Sound System Card”.
- Users can describe which sound plays, with what character and when, and refine it in follow-up messages. Each revision replaces the previous one.
- Paired with GPT-6.3 Astra, sounds can be matched to visual cues in a scene at set timestamps.
- In Codex, the target is software projects, such as adding sound effects to a game.

It is available on Go, Plus, Pro, Business, Enterprise and Edu plans on web and desktop. The mobile apps are not listed, and there is no API at launch. Usage limits, maximum clip length and export formats have not been published.

## Limits and safety

The model does not make songs, lyrics or singing, will not copy a named artist’s style and does not clone voices. It takes no audio input, so existing recordings cannot be edited or used as a reference.

Every clip gets an inaudible SynthID watermark developed by Google DeepMind, and OpenAI offers a public tool to check for it. The watermark is harder to detect in very short clips or when mixed with other sounds. Prompts are screened before generation and outputs after. In OpenAI’s tests, 98.7% of violating prompts were blocked; the weakest areas were self-harm (96.3%) and sexual content (96.6%).

## Why it matters

Sound has lagged behind images and video in AI generation. Sound effects and ambience are among the most time-consuming jobs for people making videos, games and animation. Bundling this into ChatGPT at no extra cost takes the competition with rivals such as Google’s Lyria music model straight to users. Shipping the watermark by default is a step against fake-audio concerns.

## My take

The Codex side is the most interesting to me: a coding agent that can also make the sound for the game or app it is writing shortens the gap between a prototype and a finished product. Leaving out voice cloning and songs is the right call; they stayed out of the riskiest areas from the start. But without usage limits and an API, it is hard to say how this fits into a real workflow. Once there is an API, it becomes possible to have agents generate and test sound assets alongside the code.
