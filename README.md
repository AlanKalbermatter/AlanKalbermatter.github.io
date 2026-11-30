# I'm not a lion, I swear

Field notes on AI engineering. Sources linked, failures included.

Source of [alankalbermatter.github.io](https://alankalbermatter.github.io/): long-form essays, anonymized case
studies and experiment write-ups by Alan Kalbermatter.

- `src/content/posts/`: essays and case studies (Markdown/MDX)
- `src/content/posts/experiments/`: experiment write-ups, each with a metrics table
- `notebooks/`: the raw data, transcripts and scripts behind the posts (not built into the site)

Every post ends with a note on how much of its wording was AI-assisted, and how.

## Run it

```sh
nvm use            # Node 24
corepack enable    # pnpm 11, pinned in package.json
pnpm install
pnpm dev           # http://localhost:4321, drafts visible
pnpm run build     # astro check + build + search index, same as CI
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Pull requests run lint,
format check, `astro check` and the build (`.github/workflows/ci.yml`).

## Credits

Built with [Astro](https://astro.build) on the [AstroPaper](https://github.com/satnaing/astro-paper) theme by
Sat Naing (MIT, see `LICENSE`). Fonts: Fraunces, Source Serif 4 and IBM Plex Mono (SIL Open Font License).
