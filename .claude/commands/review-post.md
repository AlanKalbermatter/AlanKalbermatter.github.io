---
description: Review a post for sources, unverified claims, anonymization, aiAssist and readability before publishing
argument-hint: <path to post, or slug>
---

Review this post before publication: $ARGUMENTS
(If given a slug, find it under `src/content/posts/`. If nothing is given, review the most recently modified
post.)

Read `CLAUDE.md` and `.claude/anonymization.local.md` first. This is a review: report findings, don't rewrite
the post unless I ask. Check each area and report findings with line numbers.

1. **Schema and build.** Run `pnpm run build` (or `corepack pnpm run build`). Report schema errors. List every
   `TODO(alan)`. A post with any TODO can't have `draft: false`.

2. **Sources.**
   - Open every URL in `sources:` and in the body. Report dead links, redirects to unrelated pages, and links that
     don't support the claim they're attached to (quote the relevant passage when they do).
   - Flag non-primary sources where a primary one exists.

3. **Unverified claims.** List each factual claim about a model, API, tool, version, price, benchmark or
   behaviour that has no link and isn't the author's own measurement. For experiments, check that every number in
   the body matches `experiment.metrics` and is traceable to `notebooks/<slug>/`, and that run counts and method
   are stated.

4. **Anonymization.** Search the post, its frontmatter and `notebooks/<slug>/` for every name and pattern in
   `.claude/anonymization.local.md`, plus internal-looking hostnames, IPs, ticket keys (`[A-Z]{2,}-\d+`), repo or
   service names, code that looks lifted from an employer codebase, and numbers about employer work that aren't
   listed as cleared. Each hit is a blocker.

5. **aiAssist.** Is `share` plausible for how this post was produced (check git history and session context if
   available)? Does `note` say how AI was used, specifically? Flag vague or understated disclosures.

6. **Readability.** Measure length and reading time, the longest paragraphs, and passive or hedged sentences. Check
   that the opening states the point within the first two paragraphs, headings are scannable, and the voice rules
   in CLAUDE.md hold (no hype words, no filler). Check that diagrams have a nearby text explanation and that images
   have alt text.

Finish with a verdict: **ready to publish**, **ready after fixes** (list them), or **not ready** (blockers), and
the exact frontmatter changes needed to publish (`draft: false`, `pubDatetime`).
