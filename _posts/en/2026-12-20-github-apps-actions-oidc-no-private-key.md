---
title: "GitHub Apps can now authenticate in Actions with OIDC, no private key"
description: "GitHub opened workload federation for GitHub Apps in public preview on December 18. Actions workflows can get short-lived tokens without storing the app’s private key as a secret."
ref: github-apps-oidc-federation
category: dev
date: 2026-12-20 07:00:00 +0300
image: /assets/og/github-apps-oidc-federation-en.png
tldr: "GitHub Apps now accept an Actions workflow’s OIDC token, so the private key no longer has to sit in secrets."
points:
  - "The feature entered public preview on December 18; no general availability date was given."
  - "For now it supports only private GitHub Apps installable on their own organization, and workflows in that same org."
  - "Each policy covers one repository, one workflow file and one branch; an app can have up to 10 policies."
  - "It needs actions/create-github-app-token v3.5.0 or later and the id-token: write permission."
sources:
  - name: GitHub Changelog
    title: "GitHub Apps now trust Actions workflows as credentials"
    url: https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/
  - name: KBY Technologies
    title: "GitHub Apps Workload Federation: Actions Without a Private Key"
    url: https://www.kbytechnologies.com/news-platforms/github-apps-workload-federation-preview-actions-oidc-no-private-key
  - name: DEV Community
    title: "GitHub Apps can now trust an Actions workflow instead of a private key"
    url: https://dev.to/leobaniak/github-apps-can-now-trust-an-actions-workflow-instead-of-a-private-key-4pb1
---

GitHub opened “workload federation” for GitHub Apps in public preview on December 18. A GitHub Actions workflow can now exchange its OIDC token for a short-lived installation token. That means the app’s private key no longer has to be stored in Actions secrets and rotated by hand.

## What happened

Until now, acting as a GitHub App inside a workflow meant storing the app’s private key as a secret. In the new model, an organization owner or app manager adds a federation policy to the app. When a workflow run matches the policy, GitHub issues a short-lived token limited to the app installation’s permissions and repositories.

The rules:

- **Scope:** for now only private GitHub Apps that can be installed solely on their owning organization are supported, and the workflow must live in that same organization. GitHub Actions is the only supported token issuer; more issuers and more flexible policies are planned.
- **Policies:** each one trusts a single repository, a single workflow file, a single branch and the listed trigger events. An app can have up to 10 policies.
- **Workflow:** use `actions/create-github-app-token` v3.5.0 or later, pass `client-id`, drop `private-key` and give the job `id-token: write`.
- **Clean-up:** once every workflow has been migrated, delete the private-key secret.

## Things to watch

According to notes compiled by KBY Technologies, reusable workflows need a separate policy for each caller. An app with policies cannot be made public or transferred until the policies are deleted. Some JWT endpoints still need the private key. The most important caveat, according to KBY: anyone who can edit a trusted workflow, or the code it runs, “can act as the app.” Branch protection and code ownership rules matter more than ever.

## Why it matters

Secrets in CI systems have been a frequent target in recent weeks. The [Redis breach we covered on December 19](/2026/12/19/redis-breach-ci-signing-key-customer-backups/) involved a CI signing key. Never storing a long-lived private key removes a secret that could leak. A short-lived token that gets stolen stops working soon after.

## My take

Secret-free deployments with OIDC have been possible on the big cloud providers for years; GitHub offering it for its own apps is late but welcome. As a backend developer, I see every long-lived key in CI as a liability. The preview’s limits are tight, but automation apps that work in a single repository can try it right away. When migrating, review branch protection too, because the trust now lives in the workflow file rather than in a key.
