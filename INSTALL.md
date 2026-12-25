# Install & Use — Step by Step

## 1. Choose your agent
Works with Claude Code, Codex, Cursor, Gemini CLI, and any agent that reads Agent Skills (SKILL.md).

## 2. Install (pick one)
### Option A — skills.sh CLI (recommended)
```bash
npx skills add sunaliagus/marketing-agent-skills
```
List first without installing: `npx skills add sunaliagus/marketing-agent-skills --list`
Install one skill only: `npx skills add sunaliagus/marketing-agent-skills --skill seo-audit`

### Option B — clone + installer
```bash
git clone https://github.com/sunaliagus/marketing-agent-skills
cd marketing-agent-skills
./install.sh            # installs to ~/.claude/skills
./install.sh ~/.codex/skills   # or any target folder
```

### Option C — manual
Copy any folder from `skills/` into your agent's skills directory (e.g. `~/.claude/skills/seo-audit/`).

## 3. Verify
Restart your agent session, then ask: "What marketing skills do you have?" — the 23 skills should be listed. Or run the linter: `npm test`.

## 4. Use it
Just describe the outcome; the agent picks the matching skill:
- "Audit my landing page SEO" → `seo-audit`
- "Plan a Meta Ads lead campaign for my course, budget $300" → `meta-ads-campaign`
- "Write a LinkedIn post about shipping my open-source project" → `linkedin-post`
- "Design a rubric to evaluate chatbot answers" → `rubric-design`

Tip: give the inputs each skill lists (offer, audience, budget, links). The skill asks once if something essential is missing, then proceeds with stated assumptions.

## 5. Update
```bash
cd marketing-agent-skills && git pull && ./install.sh
```
Or re-run `npx skills add sunaliagus/marketing-agent-skills`.

## Troubleshooting
- Skill not detected: check the folder contains SKILL.md and frontmatter `name` matches the folder name; restart the agent.
- YAML errors: descriptions must be quoted if they contain colons — run `npm test` to validate.
- Wrong agent folder: pass your agent's skills path to `./install.sh <path>`.
