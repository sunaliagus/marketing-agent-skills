---
name: safety-classification
description: "Classify AI content safety: categories, severity, escalation, publication-safe examples."
---

# Safety Classification

## When to use
Classify AI content safety: categories, severity, escalation, publication-safe examples. Use when the user asks for this outcome or a close variant.

## Inputs needed
policy categories, content types, escalation path. If missing, ask once, briefly, then proceed with stated assumptions.

## Process
1. Taxonomy: category, severity, action matrix
2. Decision rules with borderline examples (synthetic, safe)
3. Escalation paths for high-severity classes
4. Quality checks: double-label sample, adjudication
5. Reporting: rates by category with confidence notes

## Output format
Deliver the finished artifact first, then a short summary of choices and assumptions. Use tables for comparisons and checklists for actions.

## Quality gate (check before delivering)
- [ ] One audience, one promise, throughout
- [ ] Every number sourced or labelled an estimate
- [ ] No invented proof, reviews, or metrics
- [ ] Scannable: subheads, short paragraphs, clear CTA
- [ ] Next step is explicit

## Anti-patterns
- Use publication-safe synthetic examples only
- No graphic detail beyond classification need
- Follow the platform policy provided, not assumptions
