---
title: "Azure storage outage lasts 11 hours; IndiGo cancels hundreds of flights"
description: "Microsoft Azure’s storage layer failed across many regions from the evening of December 13 to the morning of December 14. Businesses on the cloud were hit, and hundreds of flights were cancelled in India."
ref: azure-storage-outage-dec-14
category: tech
breaking: true
date: 2026-12-14 13:25:00 +0300
image: /assets/og/azure-storage-outage-dec-14-en.png
tldr: "A fault in Azure Storage disrupted a dozen Azure services for about 11 hours; IndiGo cancelled more than 260 flights."
points:
  - "The outage began around 17:30 UTC on December 13; Microsoft said it was broadly mitigated around 04:30 UTC on December 14."
  - "According to The Register, every Azure region except China was affected; at least 12 services, including Virtual Machines, SQL Database, Cosmos DB and Key Vault, had problems."
  - "Microsoft found memory corruption in the Host Agent software that manages servers and said there was no sign of a cyberattack."
  - "India’s largest airline, IndiGo, cancelled more than 260 flights; India’s civil aviation ministry put it at about 12% of the day’s schedule."
sources:
  - name: GeekWire
    title: "Microsoft restores Azure storage after outage disrupts flights, school software and business apps"
    url: https://www.geekwire.com/2026/microsoft-restores-azure-storage-after-outage-disrupts-flights-school-software-and-business-apps/
  - name: The Register
    title: "Microsoft has broken its own cloud again"
    url: https://tollbit.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267
  - name: MediaNama
    title: "Microsoft Azure outage forces IndiGo to cancel 12% of flights"
    url: https://www.medianama.com/2026/12/223-azure-outage-indigo-meta-kotak-hdfc-disruptions/
  - name: Business Today
    title: "IndiGo cancels flights, tweaks schedules as Microsoft Azure outage hits ops; offers full refunds"
    url: https://www.businesstoday.in/india/story/indigo-cancels-flights-tweaks-schedules-as-microsoft-azure-outage-hits-ops-offers-full-refunds-572982-2026-12-14
---

Microsoft’s cloud platform, Azure, was disrupted across most of the world for about 11 hours, from last night until this morning. The fault started in the storage layer that many Azure services sit on, and spread from there to databases, virtual machines and even airport counters in India.

## What happened

The trouble began around 17:30 UTC (20:30 in Istanbul) on December 13, when servers behind part of Azure Storage stopped answering storage requests. The Register reported that by late evening every Azure location except China was affected. Services with problems included Virtual Machines, Azure SQL Database, Cosmos DB, Key Vault, Service Bus, Event Hubs, Logic Apps and Web Apps.

According to Microsoft’s status updates, the culprit was the Host Agent, also known as RDAgent, the software that manages the storage servers. It kept shutting down or failing to start. Microsoft said it saw signs of memory corruption and suspects a recent software or configuration change. It halted new deployments, built a fix that repairs the agent without rebooting servers, and rolled it out automatically. Microsoft said the outage was broadly mitigated around 04:30 UTC (07:30 in Istanbul) on December 14, with a small number of resources possibly still affected. It said it found no evidence of a cyberattack and that customer data was not at risk. It has not said which change triggered the failure.

## Who was hit

The most visible damage was in India. IndiGo said it had technical issues because of a “global Microsoft service outage” and, according to GeekWire, cancelled more than 260 flights. India’s civil aviation ministry said the cancellations made up about 12% of IndiGo’s flights on December 14. The airline is offering a full refund or a free change of date on the same route. Snowflake, MongoDB and Elastic warned that their services on Azure could fail or slow down. Microsoft has not said how many customers were affected.

## Why it matters

This is not Microsoft’s first big outage this autumn; The Register points to problems in September, October and November as well. Storage sits underneath almost everything in the cloud. When it fails, the usual fallback of switching to another region may not help: Microsoft warned that some paired backup regions were affected too. For companies in Türkiye running workloads on Azure, the question is the same as everywhere: how long can one mistake at one provider stop your service?

## My take

This reminded me of something I keep relearning: region redundancy means little when the provider’s own control software breaks everywhere at once. For critical systems, decide ahead of time what the app does when storage is unreachable, which operations get queued and what users see. I am waiting for Microsoft’s root cause report; how a single change reached so many regions at the same time will be the part worth learning from.
