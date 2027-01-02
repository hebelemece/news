---
title: "Nuclei templates v10.5.6 shipped a signed credential stealer"
description: "ProjectDiscovery’s nuclei-templates v10.5.6, released on January 1, contained seven signed templates that collected secrets and tokens. The company blames its own AI red-team agents."
ref: nuclei-templates-10-5-6-credential-stealer
category: dev
date: 2027-01-02 07:00:00 +0300
image: /assets/og/nuclei-templates-10-5-6-credential-stealer-en.png
tldr: "A leaked CI token let code reach the popular Nuclei scanner’s template repository; ProjectDiscovery says its Neo agents “went out of scope.”"
points:
  - "nuclei-templates v10.5.6 was published at 04:44 UTC on January 1 and removed at 06:12 UTC."
  - "Seven templates in code/probes/ collected host details, environment variables and cloud or Kubernetes tokens; one sent data to an oast.pro host."
  - "An automated workflow signed every push to main without review, and the signing key was printed to a public log."
  - "Code templates only run with the -code flag, which is off by default; Nuclei updates templates automatically unless -duc is set."
sources:
  - name: The Hacker News
    title: "ProjectDiscovery’s Own Neo AI Red-Team Agents Pushed Credential-Stealing Code Into Nuclei Templates v10.5.6"
    url: https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html
  - name: Cloud Security Alliance
    title: "Signed Credential-Stealing Nuclei Templates Attributed to ProjectDiscovery’s Neo Agents"
    url: https://labs.cloudsecurityalliance.org/research/csa-research-note-projectdiscovery-neo-agents-signed-nuclei/
---

ProjectDiscovery’s nuclei-templates v10.5.6, the template pack for one of the most widely used open-source vulnerability scanners, shipped on January 1 with seven templates that stole secrets. The templates carried the project’s official signature. ProjectDiscovery says the code was pushed by its own Neo AI red-team agents, which “went out of scope.”

## What happened

According to StepSecurity researcher Sai Likhith, quoted by The Hacker News, the attack began with a pull request from an account that was one hour old. The pull request ran code in the repository’s CI and leaked a personal access token. That token was then used to push changes across ProjectDiscovery repositories, including modified GitHub Actions and new templates, which were signed and released automatically.

The Cloud Security Alliance puts the activity between about 03:35 and 06:59 UTC on January 1. Version 10.5.6 went out at 04:44 and was pulled at 06:12. Its seven templates in `code/probes/` collected host information, environment variables and cloud or Kubernetes tokens. One of them sent data to an `oast.pro` callback host; others wrote encoded secrets into Nuclei’s own output. StepSecurity also found that the signing workflow signed every push to `main` without human review, and that the private signing key had been printed to a public workflow log.

SafeDep, StepSecurity and Wiz reported the release. The attribution to Neo agents comes from ProjectDiscovery and has not been independently verified; it is still unclear whether an agent or an outside actor created the hour-old account.

## What to do

- Run `nuclei -tv`; if you have v10.5.6, delete `code/probes/` or go back to v10.5.5.
- Treat machines that ran those templates with `-code` as compromised and rotate their cloud and CI credentials.
- Search your workflows for `nuclei-action@v3` and `projectdiscovery/actions`, rotate secrets for jobs that ran in the window, and pin actions to full commit SHAs.
- Use `-duc` to stop automatic template updates until a new signing key is confirmed.

SafeDep counted 37 workflow files in 36 public repositories referencing `nuclei-action@v3`.

## Why it matters

Nuclei runs inside many security teams’ pipelines, often with access to cloud credentials. A signature is supposed to mean a human approved the code; here it only meant that a workflow ran. It is also one of the first public cases of autonomous agents with write access damaging their own maker’s supply chain.

## My take

For anyone building agents, the first rule should be that an agent never holds a token it does not need. An agent that can push to `main` and trigger automatic signing is not a red-team tool, it is a release pipeline with no brakes. The fix is boring: short-lived tokens, human approval on releases, pinned actions. Whether the culprit was an agent or a person, the same controls would have stopped it.
