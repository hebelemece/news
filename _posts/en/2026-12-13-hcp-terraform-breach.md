---
title: "HCP Terraform has been down for four days, and customers were hit"
description: "HashiCorp says an intruder got into its hosted Terraform service and that some customers were affected. The service has been offline since December 9. If it runs your infrastructure, here is what to do."
ref: hcp-terraform-breach
category: security
date: 2026-12-13 07:00:00 +0300
image: /assets/og/hcp-terraform-breach-en.png
tldr: "The HCP Terraform breach reached customers; the service has been offline since December 9."
points:
  - "HashiCorp took HCP Terraform (formerly Terraform Cloud) offline on December 9 after finding unauthorized access."
  - "A December 11 update said a “small subset of customers” was impacted and had been told directly."
  - "Self-managed Terraform and Vault are not affected, the company says."
  - "How the attacker got in and what data was read have not been disclosed; there is no date for the service’s return."
sources:
  - name: The Hacker News
    title: "HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline"
    url: https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html
  - name: TechTarget
    title: "HashiCorp takes HCP Terraform offline after confirmed intrusion"
    url: https://www.techtarget.com/news/hashicorp-takes-hcp-terraform-offline-after-confirmed-intrusion/877029/
  - name: Cloud Security Alliance
    title: "HCP Terraform Breach: When the IaC Control Plane Holds Your Cloud Keys"
    url: https://labs.cloudsecurityalliance.org/research/csa-research-note-hcp-terraform-breach-state-credentials-202/
---

For many teams that use Terraform, HCP Terraform is where the keys to their cloud live. This week it turned out someone got into that key cabinet.

## What happened

HashiCorp, owned by IBM, said it found unauthorized access to HCP Terraform, its hosted Terraform service formerly known as Terraform Cloud, and took the service fully offline on December 9. A December 11 update to security bulletin HCSEC-2026-64 says a “small subset of customers” was impacted and has been contacted directly. It is the first admission that the breach reached customers.

As of December 12 the service was still down with no return date. The company has not said how the attacker got in, when the access started or what customer data was read. HashiCorp says self-managed Terraform and Vault are not affected.

## Why it matters

HCP Terraform can hold infrastructure state files and the credentials used to reach cloud accounts. State files sometimes contain secrets, such as database passwords, in plain text. So a leak puts at risk not only Terraform but everything Terraform manages. And with the service offline, teams could not push this week’s emergency patches through their usual pipeline.

## What to do

1. **If HashiCorp emailed you:** rotate every cloud credential, API token and secret variable stored in HCP Terraform now.
2. **Even if it did not:** list which secrets live in HCP Terraform and be ready to rotate the critical ones.
3. **Check your cloud audit logs** (AWS CloudTrail, Azure Activity Log, GCP Audit Logs) for unexpected access in recent weeks.
4. **Longer term:** move from long-lived keys to short-lived credentials (dynamic credentials via OIDC).

## My take

This is the dark side of infrastructure as code: put all the keys in one place and that place becomes the most valuable target. As a backend developer, my takeaway is that cutting long-lived passwords and keys is no longer a best practice. It is a requirement.
