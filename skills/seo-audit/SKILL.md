---
name: seo-audit
description: "Run a technical and content SEO audit with prioritized, evidence-based fixes."
---

# Seo Audit

## When to use
Run a technical and content SEO audit with prioritized, evidence-based fixes. Use when the user asks for this outcome or a close variant.

## Inputs needed
website, landing page, or sitemap to audit. If missing, ask once, briefly, then proceed with stated assumptions.

## Process
1. Crawl key pages: status codes, titles, meta descriptions, H1s, canonicals, robots, sitemap
2. Check Core Web Vitals signals: image sizes, render-blocking assets, layout shift risks
3. Map search intent per page; flag cannibalization and thin content
4. Check internal linking: orphans, anchor quality, click depth
5. Score issues P0 (blocking indexation) to P3 (nice-to-have) with evidence per issue

## Output format
Deliver the finished artifact first, then a short summary of choices and assumptions. Use tables for comparisons and checklists for actions.

## Quality gate (check before delivering)
- [ ] One audience, one promise, throughout
- [ ] Every number sourced or labelled an estimate
- [ ] No invented proof, reviews, or metrics
- [ ] Scannable: subheads, short paragraphs, clear CTA
- [ ] Next step is explicit

## Anti-patterns
- Never recommend keyword stuffing
- Never invent traffic numbers; cite Search Console/GA4 or say unknown
- Fix indexation before content polish
