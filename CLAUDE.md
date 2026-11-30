# I'm not a lion, I swear — repo guide

Personal technical writing site of Alan Kalbermatter: long-form AI-engineering essays, anonymized case studies
and experiment write-ups. Astro 7 on the [AstroPaper](https://github.com/satnaing/astro-paper) theme (MIT),
deployed to GitHub Pages at https://alankalbermatter.github.io/.

## Commands

Node 24 (`.nvmrc`) and pnpm 11 (`packageManager` in package.json; run through `corepack pnpm` if pnpm 11
is not on the PATH).

| Command               | What it does                                                   |
| --------------------- | -------------------------------------------------------------- |
| `pnpm dev`            | Dev server at http://localhost:4321. Shows drafts, labelled.  |
| `pnpm run build`      | `astro check` + `astro build` + Pagefind index. Same as CI.    |
| `pnpm preview`        | Serve `dist/` (run a build first).                             |
| `pnpm run lint`       | ESLint.                                                        |
| `pnpm run format`     | Prettier (MDX files are ignored by design).                    |

Before saying a change is done: `pnpm run lint && pnpm run format:check && pnpm run build` must pass.

## Structure

```
astro-paper.config.ts        site title, URL, features, socials: edit this, not src/config.ts
astro.config.ts              integrations (MDX, sitemap, Mermaid), fonts, Shiki
src/content.config.ts        zod schemas (see below)
src/content/posts/           essays and case studies (.md / .mdx)
src/content/posts/experiments/  experiment write-ups → /posts/experiments/<slug>
src/content/pages/about.md   the About page
src/components/ExperimentSummary.astro   metrics table + setup at the top of experiments
src/custom/PostEnd.astro     sources list + AI-assistance note under every post
src/custom/Head.astro        extra <head> tags (per-type RSS autodiscovery)
src/utils/feed.ts            RSS builder; feeds: /rss.xml, /rss/essays.xml, /rss/experiments.xml
src/styles/theme.css         colour and font tokens (light + dark)
notebooks/<slug>/            raw data, transcripts, scripts. Not built into the site.
.claude/commands/            /new-post, /new-experiment, /review-post
```

Theme files were changed as little as possible so upstream AstroPaper updates stay mergeable. Prefer the
`src/custom/` slots and new files over editing theme files. Files changed from upstream: Header, Footer, Card,
Breadcrumb, the post page, index page, OG image routes, postFilter, theme/global/typography CSS, i18n strings.

## Content schema (`src/content.config.ts`)

Every post (essay or experiment) has:

- `title`, `description` (one sentence, used in lists, RSS and OG), `pubDatetime` (ISO with offset, e.g.
  `2026-12-02T09:00:00-03:00`), `modDatetime?`, `tags[]` (lowercase, kebab-case), `draft`.
- `aiAssist` (**required**): `share` like `"~40%"` or `"0%"`, and `note`: one or two sentences on how AI was used.
- `sources[]`: `{ title, url }` primary sources, rendered as a numbered list at the end.

Experiments also have an `experiment:` block:

- `hypothesis`, `setup` (`tool`, `model`, `harness`, `versions` map), `metrics[]` (`name`, `value`, `unit`,
  `baseline?`), `runs`, `cost?` (`amount`, `currency`, `note?`), `repo?` (link to `notebooks/<slug>` on
  GitHub), `status`: `running` | `concluded` | `abandoned`.
- Put experiment files in `src/content/posts/experiments/`. The `experiment:` block is what makes a post an
  experiment (lists, feeds, the summary table); the folder only sets the URL.

Field names follow the theme (`pubDatetime`/`modDatetime`, not `pubDate`/`updatedDate`).

## Writing conventions

**Voice.** First person, plain and specific. Short sentences, concrete nouns, real numbers. Explain trade-offs and
what didn't work. No hype words ("revolutionary", "game-changer", "unlock"), no filler intros, no "In this post
we will". American English.

**Sourcing.**

- Any claim about how a model, API, library or tool behaves links to a primary source: official docs, the paper,
  the changelog, the code. Blog posts summarizing other blog posts don't count.
- Only cite links that were actually opened and read. Never invent a URL, a quote, a version number or a metric.
- Missing facts become `TODO(alan): …` placeholders. A post with any `TODO(alan)` must stay `draft: true`.
- Numbers in experiments come from `notebooks/<slug>/` data. Say how they were measured and how many runs.

**Anonymization (employer and client work).**

- The names to keep out of the site (employers, clients, internal systems) are listed in
  `.claude/anonymization.local.md`, which is gitignored. Read it before writing or reviewing a post. This repo is
  public, so never copy those names into a tracked file, including this one, commit messages and PRs.
- Write employer work as anonymized case studies: "a localization platform", "a logistics company", "a legacy
  Java monolith".
- Never include: client or customer names, employer-internal system, service, repo or ticket names (e.g.
  `ABC-1234`), internal hostnames, IPs or URLs, code copied from employer repos, screenshots of internal tools,
  or numbers Alan hasn't explicitly cleared.
- Stockiar, AITerm, claude-deck and other side projects can be named.
- When unsure whether something is identifying, leave a `TODO(alan): cleared?` and ask.

**aiAssist disclosure.** Be honest and approximate. Count the share of the final wording that came from AI
(drafted, rewritten or substantially edited), not the share of ideas. Describe how: "Claude interviewed me and
produced a first draft that I rewrote", "only line edits and a sourcing check". Update it after the last edit.

**Code blocks.** Shiki with Vitesse light/dark. Label a block with ```` ```ts file="example.ts" ```` (not
`title=`); highlight a line with a trailing `// [!code highlight]`, diffs with `// [!code ++]` / `// [!code --]`.

**Diagrams.** Inline SVG in MDX for diagrams that matter (no JS). Mermaid code fences (```` ```mermaid ````) for
quick ones; the renderer loads only on pages that use it. Give every diagram a text explanation nearby.

## Do not

- Add analytics, trackers, comments or third-party embeds.
- Commit, push or create repos without asking Alan.
- Put secrets, tokens, client data or unredacted transcripts in `notebooks/`.
