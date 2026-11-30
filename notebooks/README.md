# notebooks/

Raw material behind the posts: experiment data, session transcripts and scripts.
Nothing here is built into the site. Posts link to these folders on GitHub.

```
notebooks/<post-slug>/
├─ data/          # CSV/JSON exports, metric dumps (no secrets, no client data)
├─ transcripts/   # session transcripts, redacted
└─ scripts/       # whatever produced the numbers, runnable
```

Before committing anything here, check it against the anonymization rules in `CLAUDE.md`:
no employer or client names, no internal system names, no credentials, tokens or personal data.
