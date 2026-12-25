# Marketing Skills for AI Agents

[![CI](https://github.com/sunaliagus/marketing-agent-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/sunaliagus/marketing-agent-skills/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Teach your AI agent to do marketing like a 10-year specialist — SEO, ads, funnels, content, and launches.**

A pack of 40 production-ready [Agent Skills](https://agentskills.io) (SKILL.md) for Claude Code, Codex, Cursor, Gemini CLI, and any agent that reads skills. Each skill is a step-by-step playbook with checklists, templates, quality gates, and anti-patterns — distilled from real campaigns, not theory.

![Demo: install and use a skill](demo.gif)

## Why this exists
Coding agents got skills. Marketers got prompts. Prompts forget; skills execute a process. These skills make an agent audit before it writes, measure before it spends, and check quality before it ships.

## The 40 skills
| Skill | What your agent learns to do |
|---|---|
| `seo-audit` | Technical + content SEO audit with prioritized fixes |
| `keyword-research` | Intent-mapped keyword clusters, no vanity volume |
| `landing-page-copy` | Conversion copy: hook, proof, objection handling, CTA |
| `meta-ads-campaign` | Lead-gen campaign structure, creative angles, budget rules |
| `email-funnel` | Welcome / nurture / launch sequences that sell without spam |
| `content-calendar` | 30-day multi-channel calendar from one core idea |
| `linkedin-post` | Hook-first posts engineered for dwell time and saves |
| `kdp-book-launch` | Amazon KDP metadata, categories, launch checklist |
| `etsy-listing-seo` | Etsy titles, tags, and listing structure that rank |
| `lead-magnet` | Lead magnet design + landing + delivery flow |
| `analytics-report` | GA4/Search Console report with decisions, not charts |
| `competitor-teardown` | Ethical competitor analysis: offer, funnel, creative |

| `google-ads` | Search campaigns: intent, copy, budget rules |
| `tiktok-shop` | Shop listings + short-video selling |
| `pinterest-traffic` | Searchable pins that drive traffic |
| `youtube-script` | Retention-first scripts and Shorts hooks |
| `whatsapp-funnel` | Click-to-chat qualification and follow-up |
| `pricing-strategy` | Tiers, anchoring, discount and test rules |
| `brand-voice` | Voice definition and consistency checks |
| `webinar-funnel` | Registration to replay, honestly |
| `rubric-design` | AI evaluation rubrics with anchors |
| `calibration` | Gold sets, kappa, drift checks |
| `safety-classification` | Safety taxonomy, severity, escalation |

| `ab-test-planner` | See skill file |
| `affiliate-program` | See skill file |
| `ai-content-policy` | See skill file |
| `app-store-optimization` | See skill file |
| `blog-seo-writing` | See skill file |
| `case-study` | See skill file |
| `community-building` | See skill file |
| `crm-automation` | See skill file |
| `influencer-outreach` | See skill file |
| `instagram-reels` | See skill file |
| `local-seo` | See skill file |
| `podcast-growth` | See skill file |
| `press-release` | See skill file |
| `product-hunt-launch` | See skill file |
| `shopify-store` | See skill file |
| `survey-research` | See skill file |
| `x-twitter-growth` | See skill file |

Languages: [Bahasa Indonesia](README.id.md) · [Bahasa Melayu](README.ms.md) · [हिन्दी](README.hi.md) · [中文](README.zh.md) · [Español](README.es.md) · [Português](README.pt.md) · [العربية](README.ar.md) · [日本語](README.ja.md)

## Install
Copy the `skills/` folder into your agent's skills directory, e.g.:
- Claude Code: `~/.claude/skills/`
- Codex: `~/.codex/skills/`
- Project-local: `.claude/skills/` in your repo

Or clone: `git clone https://github.com/sunaliagus/marketing-agent-skills`

One-command install (Claude Code):
```bash
git clone https://github.com/sunaliagus/marketing-agent-skills && cd marketing-agent-skills && ./install.sh
```
`install.sh` copies skills to `~/.claude/skills/` (pass a target dir as argument for Codex/other agents).

Step-by-step install, connect, and usage guide: [INSTALL.md](INSTALL.md)

## Included tools
- `scripts/skill-lint.js` — validate every SKILL.md (frontmatter, sections, length)
- `scripts/seo-check.js` — quick on-page SEO checks for a local HTML file
- `examples/` — worked examples for three skills

## Quality rules (every skill)
1. Audit before writing. 2. One audience, one promise. 3. Numbers only from real data — never invent metrics. 4. Quality gate checklist before delivery. 5. No engagement bait, no fake reviews, no spam.

## Author
Sunali Agus Eko Purnomo — 10+ years digital marketing, web development, AI training/evaluation and automation. https://sunaliagus.github.io

MIT License.

## Open to Remote Work

I'm Sunali Agus Eko Purnomo — 10+ years in digital marketing, AI training, AI evaluation, and AI automation. Open to remote roles and freelance projects worldwide, ready to start immediately, 40+ hours/week.

- Email: sunali.agus313@gmail.com
- LinkedIn: https://www.linkedin.com/in/sunaliagus/
- Portfolio: https://sunaliagus.github.io/
