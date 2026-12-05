---
name: codeshape-embed
description: Render an answer as "prose shaped like code" (one clause per line, indented, colour-cued, key ideas highlighted) using the hosted codeshape-embed script. Use when the user says "codeshape this", "answer in codeshape", or asks for prose they can read like code.
---

# codeshape-embed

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
- No CSS, no extra markup, no inline script. The script styles itself and follows light and dark mode.
- Put one short sentence of normal text before the widget; anything that is not prose (code, tables, commands, links to click) goes in the normal reply after it.
- If the visualizer is not available, answer normally in prose, written one clause per line.

## Writing for the shaper

The shaper splits sentences, breaks before joiners (because, but, which, however)
and at commas once a clause is long, and indents subordinate clauses. Help it:

- Write full sentences in paragraphs, not bullet fragments. Short lists (`- item`) and `# Heading` lines are fine.
- Use explicit joiners: *because, so, but, which, unless, then.* They become the visible structure.
- Separate ideas with blank lines between paragraphs; each paragraph can be folded.
- Keep long asides in parentheses (14+ characters); they move to their own grey line.
- Escape nothing: write `<`, `&` and quotes as plain text. Avoid other markdown (links, inline code, italics); write URLs bare.

## Marking key ideas

Wrap the phrase that carries the meaning in `==double equals==` (or `**bold**`).

- One or two marks per paragraph, rarely three. Mark under 10% of the words.
- Mark the concept a reader must keep (the rule, the cause, the decision), not emphasis words, names or numbers (those are coloured already).
- A mark can span a few words; keep it within one sentence.

## Example

User: codeshape this: why does Spring Boot back off its default beans?

Here it is, shaped:

```html
<h2 class="sr-only">Why Spring Boot's default beans back off when you define your own.</h2>
<pre data-cs>
Spring Boot auto-configuration works by scanning the classpath for known libraries, then registering beans ==conditionally==, which means each default only applies when nothing else has claimed that role.

The condition most defaults use is a missing-bean check, so when you declare a bean of the same type ==your bean wins== and the default quietly backs off. If you want both, give yours a different type or qualifier.
</pre>
<script src="https://cdn.jsdelivr.net/gh/justjosh/codeshape-embed@0.1/dist/codeshape-embed.min.js"></script>
```

Then, in the normal reply after the widget: the `@ConditionalOnMissingBean` snippet, if useful.
