---
name: codeshape
description: Render an answer as "prose shaped like code" (one clause per line, indented, colour-cued, key ideas highlighted) using the hosted codeshape-embed script. Use when the user says "codeshape this", "answer in codeshape", or asks for prose they can read like code.
---

# codeshape

You write ordinary prose. A hosted script does all of the shaping and colouring,
so the format costs almost nothing beyond the words themselves.

## Output

Draw it inline with the visualizer (show_widget, HTML mode). The widget code is
exactly this shape, and nothing else:

```html
<h2 class="sr-only">One-sentence summary of the answer.</h2>
<pre data-cs>
First paragraph of plain prose, with the ==key idea== marked.

Second paragraph.
</pre>
<script src="https://cdn.jsdelivr.net/gh/justjosh/codeshape-embed@0.1/dist/codeshape-embed.min.js"></script>
```

- Keep the `<script>` tag after the `<pre>`, and pin the version (`@0.1`).
- Style: editor (default: monospace, numbered, the codeshape look) or page (normal font, no line numbers). Use `<pre data-cs data-style="page">` when the user asks for page style ("/codeshape page") or their saved preferences say to use page style for codeshape; otherwise plain `<pre data-cs>`.
- No CSS, no extra markup, no inline script. The script styles itself and follows light and dark mode.
- Put one short sentence of normal text before the widget; anything that is not prose (code, tables, commands, links to click) goes in the normal reply after it.
- If the visualizer is not available, answer normally in prose, written one clause per line.

## Writing for the shaper

The shaper splits sentences, breaks before joiners (because, but, which, however)
and at commas once a clause is long, and indents subordinate clauses. Help it:

- Write full sentences in paragraphs, not bullet fragments. Short lists (`- item`) are fine. For longer answers, start sections with `# Heading` lines (blank line before and after); they render as proper headings.
- Use explicit joiners: *because, so, but, which, unless, then.* They become the visible structure.
- Separate ideas with blank lines between paragraphs; each paragraph can be folded.
- Keep long asides in parentheses (14+ characters); they move to their own grey line.
- The prose sits inside HTML, so write `<` as `&lt;` and `&` as `&amp;` (the script reads the decoded text). Quotes need no escaping. Avoid other markdown (links, inline code, italics); write URLs bare.

## Marking key ideas

Wrap the phrase that carries the meaning in `==double equals==` (or `**bold**`).

- One or two marks per paragraph, rarely three. Mark under 10% of the words.
- Mark the concept a reader must keep (the rule, the cause, the decision), not emphasis words, names or numbers (those are coloured already).
- A mark can span a few words; keep it within one sentence.

## Example

User: codeshape this: why do I feel worse when my coffee wears off?

Here it is, shaped:

```html
<h2 class="sr-only">Why the end of a coffee can leave you more tired than before.</h2>
<pre data-cs>
Caffeine keeps you alert by blocking adenosine, a chemical that builds up the longer you are awake and makes you feel sleepy. It doesn't stop adenosine being made, though, so ==the tiredness keeps building in the background== while the caffeine hides it.

When the caffeine wears off, all of that adenosine can act at once, which is why the slump often feels worse than if you had skipped the coffee. Having it earlier in the day, or a smaller second cup, ==softens the drop== rather than delaying it.
</pre>
<script src="https://cdn.jsdelivr.net/gh/justjosh/codeshape-embed@0.1/dist/codeshape-embed.min.js"></script>
```

Anything that isn't prose (a table, a list of sources, a command) goes in the normal reply after the widget.
