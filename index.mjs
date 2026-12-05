// Package entry for Node, bundlers and plugins (e.g. Obsidian). DOM-free.
export { shape, renderHTML, rowsToHTML, toText, resolveWidth, DEFAULT_WIDTH, WIDTHS } from "./lib/render.mjs";
export { applyMarkers, stripMarkers } from "./lib/markers.mjs";
export { CSS } from "./lib/theme.mjs";
export { reshape, highlight } from "./codeshape.mjs";
