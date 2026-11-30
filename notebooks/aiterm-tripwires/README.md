# aiterm-tripwires

Raw material for the experiment "Tripwires: telling idle agents that something changed"
(`src/content/posts/experiments/aiterm-tripwires.mdx`).

## data/

- `check-asks-per-day.csv`: per active day, how many of my typed prompts asked a session to go check
  the issue tracker, code host or team chat (`check_asks`), out of all my typed prompts (`prompts`).
  Aggregate counts only; no prompt text. Generated 2026-11-30 from my local Claude Code transcripts for
  the last 45 days. `period` is relative to launch (2026-11-19, 19:30 UTC).

## How the counts are made

A script reads the Claude Code transcripts (`~/.claude/projects/*/*.jsonl`) and keeps user prompts that
were typed (not tool results, not sidechains), are at most 400 characters, and don't match AITerm's own
injected formats. A prompt counts as a "check ask" when it pairs a go-look verb (check, look, any update,
and Spanish equivalents) with a source word (tracker, ticket, review, pipeline, thread, comment,
channel, or an issue key).

Known limits:

- It's a regex proxy, so it misses paraphrases and can count false positives.
- AITerm's own input is told apart by format and length only.
- Transcripts older than about 30 days are gone from disk, so a recomputed baseline depends on the window.
  The baseline recorded on launch day (about 1.4 asks per active day over 27 days) is the fixed reference.

TODO(alan): decide whether to publish the measurement script here (it currently lives in the AITerm repo
and names the specific products, which this post keeps generic).

## transcripts/, scripts/

Empty on purpose for now. Transcripts are not published: they contain work content.
