# codeshape-embed

Read prose like code: one clause per line, indented by structure, with colour on the words that change meaning and a highlight on the ideas that matter.

![codeshape-embed rendering two paragraphs](docs/demo-light.png)

codeshape-embed is a fork of [codeshape-open](https://github.com/andrewsoonqn/codeshape-open). It adds:

- **Importance markers.** Wrap a phrase in `==double equals==` (the same as Obsidian highlights) or `**bold**` and it renders as a highlighted key idea. The engine colours grammar; the markers let an author, or an AI writing the text, flag *meaning*.
- **An embeddable renderer.** One script tag turns every `<pre data-cs>` on a page into shaped prose that fits its container, follows light and dark mode, and folds by paragraph.
- **Two styles.** `reading` (the default) uses the page's own font with section headings and natural wrapping, for everyday and research reading. `code` keeps codeshape's monospace, numbered look.
- **A DOM-free package API** for Node, bundlers and editor plugins.

## Use it on a page

```html
<pre data-cs>
Plain prose goes here. Mark the ==key idea== in each paragraph.
</pre>
<script src="https://cdn.jsdelivr.net/gh/justjosh/codeshape-embed@0.1/dist/codeshape-embed.min.js"></script>
```

### Choosing a style

Reading style is the default, so a plain `<pre data-cs>` gives you that. Add `data-style="code"` for the code look:

```html
<pre data-cs>                     <!-- reading: page font, headings, no line numbers -->
<pre data-cs data-style="code">   <!-- code: monospace, numbered lines -->
```

Each block on a page can use either style. From code, pass `style`: `renderHTML(text, { style: "code" })`. With Claude, ask for it: "/codeshape in code style".

Optional attributes on the `<pre>`:

| Attribute | Values | Default |
| --- | --- | --- |
| `data-style` | `reading` (page font, browser wrapping, section headings) or `code` (monospace, numbered lines) | `reading` |
| `data-numbers` | `true` / `false` | off for reading, on for code |
| `data-colors` | `true` / `false` (false keeps only the key-idea highlights) | `true` |
| `data-width` | `auto`, `narrow` (40), `normal` (56), `wide` (76), or a number: how long a clause can get before it breaks | `auto` (fits the container) |

Click the first line of a paragraph to fold it.

The script also exposes `window.CodeshapeEmbed` with `mount(el, text, opts)`, `renderHTML(text, opts)`, `autoRender(root)` and the `CSS` string.

## Use it from code

```js
import { shape, renderHTML, toText, CSS } from "codeshape-embed";

const { rows } = shape("Some prose with a ==key idea== in it.", { width: 56 });
console.log(toText(rows));          // plain, indented text
const html = renderHTML(text);                      // reading style (default)
const code = renderHTML(text, { style: "code" });   // code style
// Both return an HTML string; add CSS once to style it.
```

`shape` and `renderHTML` don't touch the DOM, so they run in Node, workers and editor plugins.

## Use it with Claude

`skill/codeshape/SKILL.md` is a skill that teaches Claude to answer in this format. Claude writes ordinary prose with a few `==markers==`, and the hosted script does the shaping and colouring, so it costs barely more than a normal reply. Ask for it with `/codeshape` or "codeshape this"; it answers in reading style unless you ask for "code style".

## Colour key

| Colour | Meaning |
| --- | --- |
| Highlight, bold | Key idea (from `==markers==`) |
| Purple | Joiners and sentence adverbs: *because, but, however, which* |
| Pink | Negations: *not, never, without* |
| Blue | Names; bold blue for acronyms |
| Amber | Numbers |
| Green | Quoted text |
| Grey italic | Long parentheticals, pulled onto their own line |

Every colour is a CSS variable (`--cs-key`, `--cs-neg`, `--cs-name`, `--cs-num`, `--cs-str`, `--cs-com`, `--cs-mark`, `--cs-guide`), as are the font (`--cs-font`), size (`--cs-size`) and line height (`--cs-leading`).

## How the shaping works

The engine is codeshape-open's deterministic rule set: no API calls and no model. It splits sentences, breaks before joiners and at punctuation once a clause is long enough, nests subordinate clauses deeper, and wraps at a soft word. The full rules are in [docs/UPSTREAM-README.md](docs/UPSTREAM-README.md).

The idea has a research history under the name visual-syntactic text formatting (VSTF): cascading text by grammatical structure has been studied since the mid-2000s, with mostly positive results for comprehension. This project is an independent, rule-based take on that idea. See [docs/RESEARCH.md](docs/RESEARCH.md) for the evidence, including what doesn't work.

## Development

```bash
npm install
npm test        # node:test, golden-output tests
npm run build   # dist/codeshape-embed.min.js
open examples/demo.html
```

Changes to `codeshape.mjs` are kept small and self-contained so they can be offered upstream. Everything this fork adds lives in `lib/`, `index.mjs`, `skill/` and `test/`.

## Credits

- **Concept and original tool:** [codeshape](https://codeshape.vercel.app/) by Josh Oynick ([@oynickj](https://x.com/oynickj/status/2128269100728074352)).
- **Engine:** [codeshape-open](https://github.com/andrewsoonqn/codeshape-open) by Andrew Soon (MIT), an independent reimplementation of codeshape's rules.
- This project is not affiliated with either.

## License

MIT. See [LICENSE](LICENSE). The Geist fonts in `fonts/` are by Vercel under the SIL Open Font License 1.1 (see `fonts/OFL.txt`).
