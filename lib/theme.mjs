// Default themes. Colours follow codeshape's legend; every value is a CSS variable
// so hosts (a blog, a notes app, a Claude widget) can override them.
//   .cs-reading  everyday font, no line numbers, em indents, browser wrapping
//   .cs-code     monospace, numbered lines, character-based wrapping

const LIGHT = `--cs-key:#5b4bc4;--cs-neg:#b8336a;--cs-name:#1f63a8;--cs-num:#9a5b00;--cs-str:#2e7d32;--cs-com:#7c7b74;--cs-guide:rgba(127,127,127,.16);--cs-mark:rgba(240,170,40,.30);`;
const DARK = `--cs-key:#b4a9f5;--cs-neg:#f08ab4;--cs-name:#7fb6f0;--cs-num:#f0b25a;--cs-str:#8fd694;--cs-com:#9c9b94;--cs-guide:rgba(200,200,200,.13);--cs-mark:rgba(240,170,40,.26);`;

export const CSS = `
.cs{${LIGHT}color:inherit}
@media (prefers-color-scheme:dark){.cs{${DARK}}}
:is([data-mode=dark],[data-theme=dark],.theme-dark,.dark) .cs{${DARK}}
:is([data-mode=light],[data-theme=light],.theme-light,.light) .cs{${LIGHT}}
.cs-row{display:flex;align-items:baseline;white-space:pre-wrap;overflow-wrap:anywhere}
.cs-t{min-width:0;background-repeat:no-repeat}
.cs-head{cursor:pointer}
.cs-hidden{display:none}
.cs-folded .cs-t::after{content:" \\2026";color:var(--cs-com)}
.cs-code{font-family:var(--cs-font,ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace);font-size:var(--cs-size,14px);line-height:var(--cs-leading,1.75);tab-size:2}
.cs-code .cs-n{flex:0 0 3ch;margin-right:1.5ch;text-align:right;color:var(--cs-com);opacity:.55;user-select:none;-webkit-user-select:none}
.cs-code .cs-head:hover .cs-n{opacity:1;color:var(--cs-key)}
.cs-code .cs-t{padding-left:calc(var(--i,0) * 2ch);background-image:repeating-linear-gradient(to right,var(--cs-guide) 0 1px,transparent 1px 2ch);background-size:calc(var(--i,0) * 2ch) 100%}
.cs-code .cs-blank{height:.9em}
.cs-reading{font-family:var(--cs-font,inherit);font-size:var(--cs-size,1em);line-height:var(--cs-leading,1.65);--cs-step:1.4em}
.cs-reading .cs-n{display:none}
.cs-reading .cs-t{padding-left:calc((var(--i,0) + 1) * var(--cs-step));text-indent:calc(-1 * var(--cs-step));background-image:repeating-linear-gradient(to right,var(--cs-guide) 0 1px,transparent 1px var(--cs-step));background-size:calc(var(--i,0) * var(--cs-step)) 100%}
.cs-reading .cs-blank{height:.75em}
.cs-reading .cs-h{font-size:1.15em;font-weight:600;margin:.5em 0 .15em}
.cs-reading .cs-h:first-child{margin-top:0}
.cs-reading .cs-h .cs-t{text-indent:0;padding-left:0}
.cs .k{color:var(--cs-key)}
.cs .ng{color:var(--cs-neg)}
.cs .ty{color:var(--cs-name)}
.cs .ac{color:var(--cs-name);font-weight:600}
.cs .nu{color:var(--cs-num)}
.cs .s{color:var(--cs-str)}
.cs .c{color:var(--cs-com);font-style:italic}
.cs .p{opacity:.55}
.cs .u{color:var(--cs-name);text-decoration:underline}
.cs .h{font-weight:600}
.cs .hash,.cs .li{color:var(--cs-com)}
.cs-plain :is(.k,.ng,.ty,.ac,.nu,.s,.u){color:inherit;font-weight:inherit}
.cs-plain .p{opacity:1}
.cs mark.key{background:var(--cs-mark);color:inherit;font-weight:600;border-radius:3px;padding:0 .12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
`.trim();
