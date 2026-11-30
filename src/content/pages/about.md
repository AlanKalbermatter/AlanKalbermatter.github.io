---
title: "About"
description: "Who writes this site, what it is for, how AI is used to write it, and where the raw data lives."
---

## Who I am

I'm Alan Kalbermatter, a senior full-stack and AI engineer based in Argentina. I work in Java and Spring Boot, TypeScript and React, Python and SQL, and I build on the Anthropic API and the Model Context Protocol (MCP) every day.

Things I've built and write about here:

- LLM pipelines that return JSON-schema structured outputs, including a post-editing and quality-verification pipeline for translations.
- Prompt externalization: moving prompts out of deploys so they can change without a release.
- Custom MCP servers in TypeScript and Java.
- Medallion (bronze/silver/gold) data pipelines that feed prediction models.
- Stockiar (TODO(alan): link), an inventory SaaS for small businesses in Argentina, with an invoice pipeline that calls an LLM only as the last resort.
- AITerm, a macOS terminal for running many Claude Code sessions at once, which I use as a lab for experiments.

TODO(alan): one or two sentences on where the name "I'm not a lion, I swear" comes from.

## What this site is

Long-form essays, case studies and experiment write-ups about AI engineering. Two rules:

1. **Claims link to primary sources.** If a post says a model, API or tool behaves a certain way, there is a link to the documentation, paper, changelog or code that shows it.
2. **Experiments publish their numbers.** Each experiment opens with a table of its metrics, setup and cost. An abandoned experiment with honest numbers is a valid post.

Work I've done for employers appears only as anonymized case studies: no client names, no internal system names, no code, and no numbers that haven't been cleared.

## How I use AI to write

Every post ends with a note built from an `aiAssist` field in its frontmatter: roughly what share of the wording was AI-assisted, and how. Typical uses are interviewing me to get a first draft out of my notes, tightening sentences, and checking a draft for unsourced claims. The ideas, the experiments, the numbers and the final call on every sentence are mine.

TODO(alan): adjust this paragraph to match how you actually work.

## Where the raw data lives

The source of this site is public at [github.com/AlanKalbermatter/AlanKalbermatter.github.io](https://github.com/AlanKalbermatter/AlanKalbermatter.github.io). Raw experiment data, transcripts and scripts sit in the repo's `notebooks/` folder, which is not published as pages, and each experiment links to its own folder.

## Elsewhere

- GitHub: [AlanKalbermatter](https://github.com/AlanKalbermatter)
- TODO(alan): LinkedIn or email, if you want them listed.
