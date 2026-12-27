# Book sweep

Reads every page of every Discover book, in article mode and read mode, looking for display glitches:
spaces before punctuation, missing or doubled words, titles that don't stand apart, text cut off the
screen. It makes no AI calls: "pretend translators" (`pretend-translators.ts`) cut the real book text
into phrases the ways the model does, including its usual mistakes.

```sh
npm run sweep:books:fetch     # download the books and saved translations (public data, read-only)
npm run sweep:books           # check the text of every page (a few minutes)
npm run sweep:books:screens   # open each book on a phone and a desktop screen (about 3 minutes)
```

- Data, reports (`report-0.md`) and screenshots (`screens/`) go in `/tmp/sweep`; set `SWEEP_DATA` to move them.
  Don't commit them: some of the books are in copyright.
- Slips in a book's own text (typos, printed line numbers) are listed in the report but don't fail the sweep.
- `SWEEP_SHARD=0/4` checks every fourth book, so four runs can go side by side.
- It runs every night (`.github/workflows/book-sweep.yml`) and opens a GitHub issue if something breaks.
- The screens sweep opens a sample of pages from the start of each book, not all of them.
