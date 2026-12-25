---
name: calibration
description: "Run rater calibration: gold sets, agreement metrics, drift checks."
---

# Calibration

## When to use
Run rater calibration: gold sets, agreement metrics, drift checks. Use when the user asks for this outcome or a close variant.

## Inputs needed
rubric, rater pool, sample items. If missing, ask once, briefly, then proceed with stated assumptions.

## Process
1. Build gold set with adjudicated labels and rationales
2. Compute agreement: percent, Cohen's kappa, Fleiss' kappa
3. Error analysis by criterion and rater pattern
4. Feedback loops: examples, retraining, re-test
5. Drift monitoring schedule and thresholds

## Output format
Deliver the finished artifact first, then a short summary of choices and assumptions. Use tables for comparisons and checklists for actions.

## Quality gate (check before delivering)
- [ ] One audience, one promise, throughout
- [ ] Every number sourced or labelled an estimate
- [ ] No invented proof, reviews, or metrics
- [ ] Scannable: subheads, short paragraphs, clear CTA
- [ ] Next step is explicit

## Anti-patterns
- Gold labels need documented rationale
- Kappa without context misleads; report base rates
- Never punish raters on ambiguous items
