# Notes

Findings, ideas and to-dos for codeshape-embed. Keep it short; move anything big into an issue.

## To do

- [ ] Merge PR #1 and create release `v0.1.0` (the skill and README point at `@0.1` on jsDelivr)
- [ ] Save the Claude skill (`skill/codeshape-embed/SKILL.md`) and try "codeshape this" for a while
- [ ] Reply to Josh Oynick's original post with a link and the name, in case he'd prefer something else
- [ ] Offer the engine commit (emphasis markers in `codeshape.mjs`) upstream to codeshape-open as a PR

## Ideas

- **Obsidian plugin** (separate repo): render ```` ```codeshape ```` blocks with `shape()` + `rowsToHTML()`; reuse the theme's `--bold-color` / `--bold-weight` so key ideas look like bold does in the vault; `**bold**` is already a key-idea marker, so existing notes work as-is. Later: a reading-view toggle for whole notes, auto width from pane width, folding and `j`/`k` keys.
- **Key-idea style option:** bold + colour (no background) as an alternative to the highlight look.
- **LLM-extendable labels:** the fixed word lists are incomplete (no *albeit*, *given that*; no negations like *fails to*, *lacks*). Cheapest option: an optional header line per block, e.g. `@joiners: albeit, given that` / `@negations: fails to, lacks`, merged into the engine's lists for that block (a few tokens per answer). Pair with `|` break hints where the rules miss a clause split. Avoid per-word inline labels: they cost tokens on every occurrence.
- **Publish to npm** if anything outside a script tag needs it.
- **Better breaks:** the rule engine sometimes misses a split (e.g. "This matters because…" stays on one line because the opening clause is under 14 characters). A model-based splitter such as SemBr could be an optional mode.

## Findings (Dec 2026)

- **No standard exists** for this format. The closest research is visual-syntactic text formatting (VSTF, Walker et al., 2005), now "Linguistically-Driven Text Formatting" by Cascade Reading. Studies are mostly positive for comprehension (a 2024 study for native and second-language readers; a year-long school study found small gains), with at least one replication that found no effect.
- **Cascade Reading holds patents** on automated cascaded formatting (trained-model and NLP-parser approaches). Fine for a free rule-based tool; get advice before anything commercial.
- **Highlighting:** a meta-analysis found instructor-chosen highlighting improves memory and comprehension (average effect size about 0.44). That supports author/LLM-chosen `==markers==`; colouring grammar words by list is untested.
- **Doesn't work:** Bionic Reading (no speed benefit in controlled tests), RSVP/Spritz (removing re-reading hurts comprehension). BeeLine gradients: mixed, mainly helps beginning readers with long lines.
- **Related conventions:** phrase-cued text (reading education), semantic line breaks (sembr.org, for source text), Information Mapping (Horn), ISO 24495-1 plain language.
- **Lineage:** codeshape.vercel.app by Josh Oynick (concept) → codeshape-open by Andrew Soon (MIT reimplementation, first commit 4 Dec 2026) → this fork.
