# Research background

What's known about formatting prose for faster comprehension, gathered December 2026. There is no standard; this is the evidence the design leans on.

- **No standard exists** for this format. The closest research is visual-syntactic text formatting (VSTF, Walker et al., 2005), now "Linguistically-Driven Text Formatting" by Cascade Reading. Studies are mostly positive for comprehension (a 2024 study for native and second-language readers; a year-long school study found small gains), with at least one replication that found no effect.
- **Cascade Reading holds patents** on automated cascaded formatting (trained-model and NLP-parser approaches). This project uses simple word-list rules, not a trained model or parser; anyone building on it commercially should get their own advice.
- **Highlighting:** a meta-analysis found instructor-chosen highlighting improves memory and comprehension (average effect size about 0.44). That supports author/LLM-chosen `==markers==`; colouring grammar words by list is untested.
- **Doesn't work:** Bionic Reading (no speed benefit in controlled tests), RSVP/Spritz (removing re-reading hurts comprehension). BeeLine gradients: mixed, mainly helps beginning readers with long lines.
- **Related conventions:** phrase-cued text (reading education), semantic line breaks (sembr.org, for source text), Information Mapping (Horn), ISO 24495-1 plain language.
- **Lineage:** codeshape.vercel.app by Josh Oynick (concept) → codeshape-open by Andrew Soon (MIT reimplementation, first commit 4 Dec 2026) → this fork.
