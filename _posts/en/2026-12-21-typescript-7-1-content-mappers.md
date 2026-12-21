---
title: "TypeScript 7.1 ships Content Mappers for .vue, .sql and .graphql files"
description: "Microsoft released TypeScript 7.1 on December 17. New Content Mappers let tsc type-check .vue, .sql, .graphql and CSS Modules imports; the release also brings a new compiler API and an experimental WebAssembly build."
ref: typescript-7-1
category: dev
date: 2026-12-21 07:00:00 +0300
image: /assets/og/typescript-7-1-en.png
tldr: "TypeScript 7.1 adds Content Mappers that type-check Vue, SQL and GraphQL files in tsc, plus a new compiler API."
points:
  - "Content Mappers let tools such as Vue, Astro, Svelte, MDX and CSS Modules hand TypeScript checkable virtual files."
  - "Running mappers requires the --runExternalCode flag, which means executing external code."
  - "In Microsoft’s benchmark, checking mui-docs dropped from 19.1 to 8.77 seconds and vscode from 19.4 to 14.9 seconds."
  - "Install with npm install -D typescript; stricter checks on distributive conditional types may surface new errors."
sources:
  - name: Microsoft TypeScript Blog
    title: "Announcing TypeScript 7.1"
    url: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
  - name: AlternativeTo
    title: "TypeScript 7.1 brings content mappers to more file types"
    url: https://alternativeto.net/news/2026/12/typescript-7-1-brings-content-mappers-to-more-file-types/
  - name: LavX News
    title: "TypeScript 7.1 ships Content Mappers for .sql, .vue, and .graphql imports"
    url: https://news.lavx.hu/article/typescript-7-1-ships-content-mappers-for-sql-vue-and-graphql-imports
---

Microsoft released TypeScript 7.1 on December 17. The headline feature is Content Mappers: imports from .vue, .sql, .graphql or CSS Modules files can now be type-checked directly in tsc and the editor. The release also brings a new compiler API, an experimental WebAssembly build and clear speed gains.

## What happened

A Content Mapper is a new plugin point. Tools such as Vue, Astro, Svelte, MDX or CSS Modules turn their own files into virtual files TypeScript understands, and TypeScript checks them like normal code. According to LavX, mappers run as separate processes, talk JSON-RPC over stdio and are registered in tsconfig.json. Early examples include Reylo for SQL, css-modules-content-mapper and @gql.tada/content-mapper.

There are two important limits. First, mappers only run with the `--runExternalCode` flag, and VS Code ties this to workspace trust. Second, TypeScript does not emit JavaScript for these files, so you still need a bundler plugin or loader at runtime.

Other additions in the release:

- A new compiler API split into entry points such as `typescript/sync`, `/async`, `/fs` and `/ast`, with a snapshot model for incremental updates
- An experimental WebAssembly (wasip1) build for browsers, the Playground and WASI runtimes
- `--target es2026` is now stable; `--lib esnext` adds `Promise.allKeyed` and `Iterator.zip`

## Performance

| Codebase | Time, 7.0 → 7.1 | Memory, 7.0 → 7.1 |
|---|---|---|
| vscode | 19.4 s → 14.9 s | 8,401 → 6,162 MiB |
| mui-docs | 19.1 s → 8.77 s | 7,043 → 3,580 MiB |
| sentry | 17.5 s → 12.8 s | — |

The figures come from Microsoft’s tests with `--noEmit` and four checker threads.

## Who it affects

Vue, Svelte and Astro users should watch for mapper packages that could replace wrappers like vue-tsc. Before upgrading, check whether the stricter rules for distributive conditional types and the updated DOM types produce new errors.

## Why it matters

For years TypeScript only understood .ts and .js files; everything else needed separate tools and `declare module` workarounds. Content Mappers close that gap inside the language tooling itself. Microsoft says 7.2 will focus on build speed and memory.

## My take

I mostly work on the C# and .NET side, but I think this change matters: having tsc catch type errors in files like .vue instead of a separate tool can simplify a CI pipeline. Still, the `--runExternalCode` flag deserves respect: it means a package in the repo runs code during the build. I would not turn it on in a repo I don’t trust.
