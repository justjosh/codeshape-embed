// Importance markers: authors (or an AI) flag the concepts that matter in a passage.
// ==term== (Obsidian highlight syntax) and **term** are both accepted. They become
// private-use sentinels that the engine's highlighter turns into <mark class="key">.

export const OPEN = "";
export const CLOSE = "";

const MARK_RE = /==(?=\S)([^\n=]+?)(?<=\S)==|\*\*(?=\S)([^\n*]+?)(?<=\S)\*\*/g;

/** Replace ==x== and **x** with sentinels. Stray sentinels in the input are removed. */
export function applyMarkers(text) {
  return String(text)
    .replace(/[]/g, "")
    .replace(MARK_RE, (_, a, b) => OPEN + (a ?? b) + CLOSE);
}

/** Remove sentinels (for plain-text output). */
export function stripMarkers(text) {
  return String(text).replace(/[]/g, "");
}
