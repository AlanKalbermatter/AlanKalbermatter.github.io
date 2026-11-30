---
description: Scaffold a new essay or case study with valid frontmatter, then interview me to draft it
argument-hint: <working title or topic>
---

Create a new essay/case study for this site about: $ARGUMENTS

Read `CLAUDE.md` (writing conventions, schema) and `.claude/anonymization.local.md` first.

1. **Scaffold.** Pick a short kebab-case slug from the topic. Create `src/content/posts/<slug>.mdx` (use `.md` if
   no components or diagrams are likely) with this frontmatter, which must validate against
   `src/content.config.ts`:

   ```yaml
   ---
   title: "<working title>"
   description: "TODO(alan): one-sentence summary"
   pubDatetime: <now, ISO 8601 with -03:00 offset>
   draft: true
   tags: [<2-4 lowercase kebab-case tags; reuse existing tags from src/content/posts where they fit>]
   aiAssist:
     share: "~0%"
     note: "TODO: fill in at the end of drafting."
   sources: []
   ---
   ```

   Create `notebooks/<slug>/` only if the post will have raw material.

2. **Interview me**, one or two questions at a time, prefer multiple choice. Cover: the one claim the post
   argues; who it's for; the concrete story (what was built, what broke, what changed); the numbers and where they
   come from; trade-offs and what I'd do differently; which primary sources back the technical claims. If the
   work was for an employer, ask what is cleared and apply the anonymization rules as you go.

3. **Draft** in my voice (see CLAUDE.md). Rules:
   - Never invent metrics, quotes, versions, dates or links. Anything I haven't given you becomes `TODO(alan): …`.
   - Only add a source to `sources:` (and inline links) if you opened the page in this session and it supports the
     claim. Prefer official docs, papers, changelogs and code.
   - Keep `draft: true`.

4. **Disclose.** Set `aiAssist.share` honestly (share of the final wording you produced or substantially
   rewrote) and write `aiAssist.note` describing how you helped.

5. **Verify.** Run `pnpm run build` (use `corepack pnpm` if needed) and fix any schema errors. Then list every
   remaining `TODO(alan)` with its line, and suggest running `/review-post` on the file.

Do not commit or push.
