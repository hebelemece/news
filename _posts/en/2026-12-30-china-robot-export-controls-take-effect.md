---
title: "China’s robot export controls take effect: licenses for some humanoids"
description: "From December 29 China requires export licenses for certain humanoid and legged robots, joints and robot software. Robot makers that rely on cheap Chinese parts face supply uncertainty."
ref: china-robot-export-controls
category: tech
date: 2026-12-30 07:00:00 +0300
image: /assets/og/china-robot-export-controls-en.png
tldr: "Since December 29 China requires export licenses for heavy, fast or extreme-condition legged robots, powerful joints and robot software."
points:
  - "The controls were announced in early December by China’s Ministry of Commerce and customs administration and took effect on December 29, 2026."
  - "Legged robots over 80 kg with battery, faster than 20 km/h, or rated above 55°C or below −30°C need a license."
  - "Operating systems, simulation and model-training software for legged robots are covered regardless of hardware."
  - "Per Morgan Stanley, a set of actuators cost about $22,000 in China in 2025 versus an average of $58,000 elsewhere."
sources:
  - name: Interesting Engineering
    title: "China to restrict exports of humanoid robots and tech behind them"
    url: https://interestingengineering.com/ai-robotics/china-to-restrict-humanoid-robots-exports
  - name: Humanoid Mega Hub
    title: "China’s new robot export controls are now live, but many humanoids are exempt"
    url: https://www.humanoidmegahub.com/news/chinas-walking-robot-export-controls-are-live
  - name: UA.News (Ars Technica)
    title: "China to restrict robot exports from December 29 — Ars Technica"
    url: https://ua.news/en/dovkolo-svitu/kitai-obmezhit-eksport-robotiv-i-komponentiv-z-29-grudnia-ars-technica
---

A new export wall has gone up in the robot race. Since December 29 China requires a state license to sell certain humanoid and legged robots, robot joints and the software that runs them abroad.

## What happened

China’s Ministry of Commerce (MOFCOM) and the General Administration of Customs announced the rules in early December, citing national security and national interests. According to the list reported by Interesting Engineering, a legged robot needs a license if it meets any of these criteria:

| Criterion | Threshold |
|---|---|
| Weight | At least 80 kg with battery, or 65 kg without |
| Temperature | Reliable operation at 55°C or above, or −30°C or below |
| Speed / range | At least 20 km/h, or 15 km range |
| Movement | At least a 60 cm jump, or a 30 cm obstacle climb |

Wheeled-legged robots have higher mobility thresholds. Integrated joints with more than 200 N·m of torque and more than 100 N·m/kg of torque density are also covered. On the software side, operating systems, virtual simulation platforms, and data collection and model-training software for legged robots need a license regardless of hardware specs.

## Who it affects

According to Humanoid Mega Hub, most commercial humanoids on sale today fall below the thresholds: Unitree’s G1 weighs about 35 kg and Tesla’s Optimus Gen 2 about 57 kg. The bigger effect is on parts and software. Morgan Stanley data cited by Ars Technica put the cost of a set of actuators at about $22,000 in China in 2025, against an average of $58,000 elsewhere. That gap means many US and European robot companies depend on Chinese components. For companies in Türkiye running robotics and automation projects, the license process could also add waiting time for heavy-class Chinese robots and joints.

## Why it matters

This looks like a robotics version of US chip export controls, with the direction reversed. The US FCC banned foreign humanoid and quadruped robots in July. Now China is building its own controls in one of the fields where it is strongest. Unitree’s shares fell 8% after the first announcement.

## My take

The software clause is the part that stands out to me. The hardware thresholds leave most robots on the market today outside the rules, but putting model-training and simulation tools under license shows the real target is the robot’s brain. In software we are used to open source and tools moving freely; seeing that era close in robotics gives me pause. How quickly licenses are granted in practice will decide the real effect of this rule.
