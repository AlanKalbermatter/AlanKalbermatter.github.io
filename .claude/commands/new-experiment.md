---
description: Scaffold an experiment write-up with metrics frontmatter, then interview me for setup, numbers and findings
argument-hint: <what was tested>
---

Create a new experiment write-up for this site about: $ARGUMENTS

Read `CLAUDE.md` (schema, writing conventions) and `.claude/anonymization.local.md` first.

1. **Scaffold.** Pick a kebab-case slug. Create `src/content/posts/experiments/<slug>.mdx` and
   `notebooks/<slug>/{data,transcripts,scripts}/` (with `.gitkeep` files). Frontmatter, which must validate
   against `src/content.config.ts`:

   ```yaml
   ---
   title: "<working title>"
   description: "TODO(alan): one sentence: what was tested and what happened"
   pubDatetime: <now, ISO 8601 with -03:00 offset>
   draft: true
   tags: [experiments, <tool>, <2-3 more>]
   aiAssist:
     share: "~0%"
     note: "TODO: fill in at the end of drafting."
   sources: []
   experiment:
     hypothesis: "TODO(alan)"
     setup:
       tool: "TODO(alan)"
       model: "TODO(alan)"
       harness: "TODO(alan)"
       versions: {}
     metrics:
       - { name: "TODO(alan)", value: "TODO", unit: "", baseline: "TODO" }
     runs: 0
     repo: "https://github.com/AlanKalbermatter/AlanKalbermatter.github.io/tree/main/notebooks/<slug>"
     status: running
   ---
   ```

2. **Interview me**, one or two questions at a time, prefer multiple choice:
   - Hypothesis: what did I expect, compared with what baseline?
   - Setup: tool, model (exact ID), harness, versions, hardware if relevant, how a run was defined.
   - Method: how many runs, what was held constant, how each metric was measured (tool, script, by hand).
   - Results: each metric's value, unit and baseline. Ask where the raw data is and copy or link it into
     `notebooks/<slug>/data/`. If the data isn't there yet, the metric stays `TODO(alan)`.
   - Cost: tokens or money, and how it was counted.
   - Status: running, concluded or abandoned, and why. A negative or abandoned result is a valid post: write it
     up honestly, don't soften it.
   - Threats to validity: small samples, confounders, things I didn't control.

3. **Draft** the body: why I ran it, setup, method, results (point to the summary table, then discuss), what I
   think it means, limitations, what's next. Never invent numbers, versions or links: use `TODO(alan): …`.
   Only cite sources you opened in this session. Keep `draft: true`.

4. **Disclose.** Set `aiAssist` honestly.

5. **Verify.** Run `pnpm run build` (or `corepack pnpm run build`), fix schema errors, and list the remaining
   `TODO(alan)` items. Check `notebooks/<slug>/` for anything that breaks the anonymization rules or contains
   secrets. Suggest `/review-post`.

Do not commit or push.
