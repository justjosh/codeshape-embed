import { test } from "node:test";
import assert from "node:assert/strict";
import { shape, renderHTML, toText, applyMarkers, resolveWidth } from "../index.mjs";

const SAMPLE =
  "Caffeine keeps you alert by blocking adenosine, which means ==the tiredness signal== never quite reaches your brain. " +
  "This matters because **the adenosine keeps building** while you feel fine, and when the caffeine wears off it can all act at once.";

test("shapes prose into clause rows (golden output)", () => {
  assert.equal(
    toText(shape(SAMPLE, { width: 52 }).rows),
    [
      "Caffeine keeps you alert by blocking adenosine,",
      "  which means the tiredness signal never quite",
      "    reaches your brain.",
      "This matters because the adenosine keeps building",
      "  while you feel fine,",
      "  and when the caffeine wears off it can all act at",
      "    once.",
    ].join("\n")
  );
});

test("==x== and **x** both become <mark class=key>", () => {
  const html = shape(SAMPLE, { width: 52 }).rows.map((r) => r.html).join("\n");
  assert.match(html, /<mark class="key">the tiredness signal<\/mark>/);
  assert.match(html, /<mark class="key">the adenosine keeps building<\/mark>/);
  assert.doesNotMatch(html, /==|\*\*/);
});

test("plain output never contains sentinel characters", () => {
  const { rows } = shape(SAMPLE, { width: 30 });
  for (const r of rows) assert.doesNotMatch(r.plain, /[]/);
});

test("a marked phrase that wraps is balanced on every row", () => {
  const t = "Remember that ==the connection pool is shared across every request thread in the service== so size it carefully.";
  const { rows } = shape(t, { width: 30 });
  for (const r of rows.filter((r) => r.html)) {
    const opens = (r.html.match(/<mark class="key">/g) || []).length;
    const closes = (r.html.match(/<\/mark>/g) || []).length;
    assert.equal(opens, closes, r.html);
  }
  assert.ok(rows.filter((r) => r.html.includes("<mark")).length >= 2);
});

test("a sentence may start with a marker", () => {
  const { rows } = shape("First point here. ==Second== point follows.", { width: 80 });
  assert.equal(rows.filter((r) => r.kind === "prose").length, 2);
});

test("stray sentinels and unclosed markers are harmless", () => {
  assert.equal(applyMarkers("a b ==c"), "a b ==c");
});

test("HTML output escapes input and marks paragraph heads", () => {
  const html = renderHTML("Use <script> tags carefully.\n\nSecond paragraph.");
  assert.doesNotMatch(html, /<script>/);
  assert.equal((html.match(/cs-head/g) || []).length, 2);
});

test("width aliases resolve", () => {
  assert.equal(resolveWidth("narrow"), 40);
  assert.equal(resolveWidth("wide"), 76);
  assert.equal(resolveWidth(60), 60);
  assert.equal(resolveWidth("nonsense"), 56);
});
