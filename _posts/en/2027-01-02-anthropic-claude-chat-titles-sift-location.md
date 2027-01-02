---
title: "Anthropic sent Claude chat titles to fraud vendor Sift for 2.5 years"
description: "Anthropic says chat, project and artifact titles from Claude went to fraud-prevention firm Sift from June 2024 to December 2026, plus some mobile location data. Full chats were not shared."
ref: anthropic-claude-chat-titles-sift
category: ai
date: 2027-01-02 07:00:00 +0300
image: /assets/og/anthropic-claude-chat-titles-sift-en.png
tldr: "Anthropic admits Claude’s web and desktop apps sent conversation titles to an outside fraud-detection company for two and a half years and apologises."
points:
  - "Titles of chats, projects and artifacts from Claude on the web and Claude Desktop went to Sift from June 2024 to December 2026."
  - "Claude mobile apps from September 2025 to July 2026 sent location data for users who had granted location access."
  - "The API, Claude Code in the terminal, Amazon Bedrock, Google Vertex AI and Microsoft Foundry were not affected."
  - "Anthropic has not said how many users were affected; Sift says it does not train on the titles and is deleting them."
sources:
  - name: Anthropic
    title: "Chat titles and location data erroneously shared with our fraud prevention provider"
    url: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  - name: Quartz
    title: "Anthropic apologizes for sharing Claude chat titles and location data"
    url: https://qz.com/anthropic-apologizes-claude-chat-titles-location-data-sift-010127
  - name: Cyber Security News
    title: "Anthropic Admits Claude Shared Private Chat Titles With Outside Company for Over Two Years"
    url: https://cybersecuritynews.com/claude-shared-private-chat-titles/
---

Anthropic says it mistakenly sent the titles of Claude conversations to Sift, an outside company it uses to catch fraudulent accounts, from June 2024 until December 2026. In some cases, location data from the mobile apps went too. The company says full conversations were not shared, but titles are often written from the user’s first prompt, so they can still reveal what a chat was about.

## What happened

According to Anthropic’s support notice, Sift received chat, project and artifact titles and some page addresses from Claude. The periods differ by product:

| Product | Period |
|---|---|
| Claude on the web and Claude Desktop (all plans) | June 2024 – December 2026 |
| Claude Code on the web | January – May 2026 |
| Claude Code inside Claude Desktop | January – December 2026 |
| Claude Duet (web and desktop) | September – December 2026 |
| Mobile app location (only if location access was granted) | September 2025 – July 2026 versions |

The API, Claude Code in the terminal, Claude for Government, Amazon Bedrock, Google Vertex AI and Microsoft Foundry were not affected. Anthropic has not said how many people were affected. Sift told Anthropic it does not use the titles to train models and is deleting the data; the deletion has not been confirmed as complete.

The leak surfaced after researcher David Bellamy showed that Claude Desktop loaded Sift’s tracker and sent it chat-related data. Anthropic engineering head Rahul Patil apologised for “two privacy incidents,” the other being the hidden device check we [reported on December 29](/2026/12/29/claude-desktop-umber-finch-device-check-removed/), and promised to publish privacy principles and cut unnecessary data collection.

## What users should do

- Update the Claude app on iOS and Android to version 1.260709 or later.
- Refresh open Claude tabs in the browser and restart Claude Desktop.
- Companies should check whether chat titles or page addresses contained client, staff or project names.

## Why it matters

This comes in the same days as OpenAI’s admission that its Codex app had sent local code changes to its servers. Both cases show that the “training off” and “analytics off” switches do not cover every data flow inside an AI app. For companies that put client work into chat tools, a title alone can be a confidential detail.

## My take

For anyone who works with these tools, chat titles are basically a log of what they are working on. The problem here is less Sift than the fact that no one inside the company noticed for two and a half years. When you build AI agents at work, you learn to map every outbound call; vendors should hold themselves to the same standard. For teams that handle sensitive work, the API and terminal tools, which were not affected, are the safer path for now.
