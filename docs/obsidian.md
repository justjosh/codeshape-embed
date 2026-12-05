# Obsidian plugin (planned, separate repo)

An Obsidian plugin can reuse this package without changes, because the shaping
and HTML rendering are DOM-free.

## Shape of the plugin

- **Repo:** its own repository (Obsidian's community list expects `manifest.json`, `main.js` and `styles.css` at the root of a plugin repo).
- **Dependency:** `codeshape-embed` from npm, or from GitHub at a tag (`github:justjosh/codeshape-embed#v0.1.0`).
- **Code block:** register a processor for ```` ```codeshape ```` fenced blocks:

  ```ts
  import { Plugin } from "obsidian";
  import { shape, rowsToHTML } from "codeshape-embed";

  export default class CodeshapePlugin extends Plugin {
    async onload() {
      this.registerMarkdownCodeBlockProcessor("codeshape", (src, el) => {
        el.innerHTML = rowsToHTML(shape(src, { width: 64 }).rows);
      });
    }
  }
  ```

- **Styles:** write the package's `CSS` string into the plugin's `styles.css` at build time. The theme already switches on Obsidian's `.theme-dark` / `.theme-light` body classes.
- **Markers:** `==key==` is Obsidian's own highlight syntax, so notes read the same with or without the plugin.

## Later ideas

- A command that toggles reading view for the whole note (shape every paragraph, not just code blocks).
- Auto width from the pane width (the browser layer's `mount()` already does this with a ResizeObserver).
- Folding and `j`/`k` navigation in reading view.
