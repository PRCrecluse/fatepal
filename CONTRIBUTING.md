# Contributing to FatePal

A useful report includes a synthetic example, the exact command, the chart convention under test, your Node.js and time-zone database versions, and the field that differed. Keep real birth data private. A named time zone without an offset may need multiple candidates.

1. Run `npm ci --ignore-scripts` and `npm test` in a fresh checkout.
2. Keep existing case IDs stable. Change one input per new comparison and describe which outputs should remain fixed. A comparison against the same engine checks reproducibility only. Identify independent references separately.
3. Update `src/cases.mjs` and the assertions in `scripts/generate.mjs` together. Use `npm run data` to regenerate JSONL and indexes. Inspect all changes to counts, schema, documentation and language versions.
4. Run `npm run verify` and `npm run build`. Check `dist/index.html` with network disabled on desktop and mobile. Test the UTC gap, both sides of a fold and the Markdown download.
5. Include source links and retain the [original credits](NOTICE.md). Keep third-party code under its own license. Update versioned notices when changing engines.

Open a pull request with the smallest reproduction. Never include access tokens, account details, private server code or personal reports.
