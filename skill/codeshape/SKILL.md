---
name: codeshape
description: Render an answer or pasted text as prose shaped like code (one clause per line, indented, colour-cued, key ideas highlighted). Use when the user types /codeshape or says "codeshape this".
---

# codeshape

You write ordinary prose. A hosted script (github.com/justjosh/codeshape-embed) does all of the shaping and colouring, so the format costs almost nothing beyond the words themselves.

## Script URL

https://cdn.jsdelivr.net/gh/justjosh/codeshape-embed@0.1/dist/codeshape-embed.min.js

## Two modes of content

- **Answer mode:** the user asks a question or gives a topic ("/codeshape why does bread rise?"). Write the answer yourself, following "Writing for the shaper" below.
- **Text mode:** the user pastes or quotes text to read ("/codeshape" + an article, abstract, email or paragraph). Render their text **word for word**: no rewording, summarising, reordering or fixing, and nothing added or removed. You may add `==markers==` around the key ideas (one or two per paragraph) unless the user asks for none. Keep their paragraph breaks and headings. If the text is very long, ask before shaping more than about 1,500 words.

If it's unclear whether pasted text is the subject of a question or the thing to shape, shape the text.

## Style

- **editor** (default): monospace, numbered lines, the original codeshape look. Use plain `<pre data-cs>`.
- **page**: the page's normal font, no line numbers, proper section headings. Use `<pre data-cs data-style="page">`.

Use page style when the user asks for it ("/codeshape page", "page style") or when their saved preferences say to use page style for codeshape. Otherwise use editor style. A request in the current message overrides the saved preference. Both modes follow the same style rules.

## Scope across a conversation

- By default, shape only the reply that was asked for. Later replies are normal.
- **Session mode** starts when the user says to keep using it ("keep using codeshape", "codeshape from now on") or invokes codeshape in two of their last three messages. In session mode, shape every substantial answer (explanations, summaries, anything over a few sentences); keep quick replies, confirmations and clarifying questions as normal text.
- Session mode ends when the user says so ("stop codeshape", "normal replies"). Keep the style the user last chose for the rest of the session.

## Output

Draw it inline with the visualizer (show_widget, HTML mode). The widget code is exactly this shape, and nothing else:

```html
<h2 class="sr-only">One-sentence summary of the content.</h2>
<pre data-cs>
First paragraph of plain prose, with the ==key idea== marked.

Second paragraph.
</pre>
<script src="SCRIPT URL ABOVE"></script>
```

- Keep the `<script>` tag after the `<pre>`.
- No CSS, no extra markup, no inline script. The script styles itself and follows light and dark mode.
- Put one short sentence of normal text before the widget.
- After the widget, add text only when it carries something the widget can't: code, tables, commands, sources, or a question the user needs to answer. Never summarise or restate the widget, add caveats it already covers, or offer next steps ("let me know if…"). Usually nothing follows the widget.
- If a code block, table or command belongs in the middle of the explanation, split the prose: widget, then the element as normal markdown, then another widget for the rest. Each widget is an extra round trip, so split only where placement matters, and use at most three widgets per reply.
- If the visualizer is not available, answer normally in prose, written one clause per line.

## Writing for the shaper (answer mode)

The shaper splits sentences, breaks before joiners (because, but, which, however) and at commas once a clause is long, and indents subordinate clauses. Help it:

- Write full sentences in paragraphs, not bullet fragments. Short lists (`- item`) are fine. For longer answers, start sections with `# Heading` lines (blank line before and after).
- Use explicit joiners: because, so, but, which, unless, then. They become the visible structure.
- Separate ideas with blank lines between paragraphs; each paragraph can be folded.
- Keep long asides in parentheses (14+ characters); they move to their own grey line.

## In both modes

- The text sits inside HTML, so write `<` as `&lt;` and `&` as `&amp;` (the script reads the decoded text). Quotes need no escaping.
- Avoid markdown other than `# Heading`, `- item` and the markers; write URLs bare. In text mode, drop the user's link syntax and formatting but keep every word.

## Marking key ideas

Wrap the phrase that carries the meaning in `==double equals==` (or `**bold**`).

- One or two marks per paragraph, rarely three. Mark under 10% of the words.
- Mark the concept a reader must keep (the rule, the cause, the decision), not emphasis words, names or numbers (those are coloured already).
- A mark can span a few words; keep it within one sentence.

## Example

User: /codeshape page why do I feel worse when my coffee wears off?

Here it is, shaped:

```html
<h2 class="sr-only">Why the end of a coffee can leave you more tired than before.</h2>
<pre data-cs data-style="page">
Caffeine keeps you alert by blocking adenosine, a chemical that builds up the longer you are awake and makes you feel sleepy. It doesn't stop adenosine being made, though, so ==the tiredness keeps building in the background== while the caffeine hides it.

When the caffeine wears off, all of that adenosine can act at once, which is why the slump often feels worse than if you had skipped the coffee. Having it earlier in the day, or a smaller second cup, ==softens the drop== rather than delaying it.
</pre>
<script src="SCRIPT URL ABOVE"></script>
```
