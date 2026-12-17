---
title: "Kubernetes 1.38 is out: what to check before you upgrade"
description: "Kubernetes 1.38 arrived on December 16 with 69 enhancements. Stricter IP address checks and removed feature gates can break an upgrade, so look at your manifests and flags first."
ref: kubernetes-1-38
category: dev
date: 2026-12-17 07:00:00 +0300
image: /assets/og/kubernetes-1-38-en.png
tldr: "Kubernetes 1.38 is out, and stricter IP checks and removed flags are the parts that can hurt."
points:
  - "Released on December 16 with 69 enhancements: 12 stable, 28 beta and 29 alpha."
  - "Pod-level resource limits are now stable and can be changed without recreating the Pod."
  - "Ambiguous IP and CIDR values such as 05.06.07.08 are now rejected."
  - "Version 1.35 reaches end of life on February 28, 2027."
sources:
  - name: Kubernetes
    title: "Kubernetes v1.38: The Lotus of the Heart"
    url: https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/
  - name: TecAdmin
    title: "Kubernetes 1.38: Release Date, Changes & New Features"
    url: https://tecadmin.net/kubernetes-1-38-release-date-features/
---

Kubernetes 1.38, the last release of the year, came out on Wednesday, December 16. It has 69 enhancements, but the first thing to read is the list of what it stops accepting.

## What happened

The project shipped 12 features as stable, 28 as beta and 29 as alpha. The stable changes most teams will notice:

- **Pod-level resources:** you can give a whole Pod one shared CPU and memory budget and resize it without recreating the Pod. This is on by default on Linux nodes.
- **Lighter list requests:** clients that track cluster state now receive lists as a stream. In the project’s own test with 5,000 nodes, the slowest pod list requests dropped from 60 seconds to about 30.
- **GPU sharing:** device drivers can advertise slices of a device, and the scheduler stops conflicting slices from being handed out together.
- **kuberc:** your kubectl aliases and default flags live in their own file, separate from cluster credentials.

## Check these before upgrading

| Change | What to do |
|---|---|
| IPs with leading zeros (`05.06.07.08`) and ambiguous ranges (`192.12.2.8/24`) are rejected | Search manifests, Helm charts and scripts |
| Old feature gates such as `NodeSwap` and `DynamicResourceAllocation` are gone | Remove them from flags and config files, or a component may not start |
| `metrics.k8s.io/v1alpha1` is removed | Move to `metrics.k8s.io/v1` |
| Two kubectl variables that disabled WebSockets no longer work | Make sure your proxy lets WebSockets through |
| With `LimitedSwap` on cgroup v2, a Pod whose memory request equals its limit gets no swap | Check workloads that rely on swap |

Existing objects with an old-style IP keep working until something updates them. That makes the problem easy to miss: the upgrade looks clean, and then a routine deployment fails weeks later. The API server has been printing warnings about these values, so your logs are a good place to start.

There is a security note as well. The kubelet can now choose its certificate key type, and the project suggests ECDSA P-384, pointing to an NSA advisory from this month. We covered [the P-256 debate and Chrome’s deadline](/2026/12/15/chrome-p-256-ca-deadline/) on Tuesday.

## Why it matters

Kubernetes supports each version for a little over a year. Version 1.34 ended in October, and 1.35 follows on February 28, 2027. If you are on 1.35, planning the move belongs in January. Managed services usually take some time to offer a new version, which gives most teams a few weeks to clean up.

## My take

The stricter IP check is my favourite change, and it is also the one most likely to annoy people. Some systems read `05` as 5, others read a leading zero as octal. When two parts of a system disagree about what an address means, that is a security problem, not a style issue. I would run one search across all the YAML this week, well before anyone schedules the upgrade. It costs an hour, and it is much cheaper than finding out from a failed release.
