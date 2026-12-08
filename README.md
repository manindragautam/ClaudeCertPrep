# ClaudeCertPrep

An open-source, local-first **multi-certification study app & timed exam simulator** built with **Bun + Vite + React + TypeScript + Tailwind CSS**.

Currently loaded with **Claude Certified Developer – Foundations (`CCDV-F` v1.1)** using the refreshed **8-domain exam blueprint** (`70` questions: `60` scored + `10` unscored, `120` minutes, `720/1000` passing score, Python SDK & CLI focus) and aligned with [Claude Academy Courses](https://academy.claude.com/courses).

---

## Features

- **Pluggable Multi-Certification Architecture**: Add future exams (such as **Claude Certified Developer – Professional `CCDV-P`**) as self-contained packs under `src/packs/` or via JSON import in **Settings** without modifying the core engine or UI. See [ADD_CERTIFICATION.md](./ADD_CERTIFICATION.md).
- **Settings → Hinglish Toggle (Exam-Safe Hybrid)**:
  - **English** is enabled by default.
  - **Hinglish Mode** switches study guides, hints, flashcards, and answer explanations into natural Indian Hinglish (English technical terms + Hindi connecting words) while keeping exam questions and options in official English so you stay exam-ready.
- **5 Complete Prep Modes**:
  1. **Dashboard**: Readiness score, weighted 8-domain mastery bars, weak-area focus alerts, and customizable target exam date countdown.
  2. **Study Guides & Cheat Sheets**: Deep-dive notes across all 8 domains with Python SDK / Agent SDK / FastMCP snippets, comparison tables, and exam traps.
  3. **Topic Practice Quiz**: Filter by domain, difficulty, or status (`unattempted`, `wrong`, `bookmarked`) with instant distractor explanations.
  4. **Timed Mock Exam Simulator**: `70`-question (`120` min), `35`-question (`60` min), and `15`-question (`25` min) domain-weighted exams with review flags, question navigator palette, `720/1000` scaled scoring, and full answer review.
  5. **Flashcards**: Keyboard-friendly flip cards (`Space`, `←`, `→`) with confidence tracking (`Need Review`, `Good`, `Mastered`).
- **100% Local & Private**: Zero API keys required. Progress is saved locally per certification ID with JSON export/import backup in Settings.

---

## CCDV-F Blueprint Coverage (84 Questions • 30 Flashcards)

| # | Domain | Exam Weight | Practice Questions |
|---|---|---:|---:|
| 1 | Applications and Integration | 20% | 16 |
| 2 | Agents and Workflows | 17% | 14 |
| 3 | Prompt and Context Engineering | 15% | 13 |
| 4 | Model Selection and Optimization | 12% | 11 |
| 5 | Tools and MCP (Model Context Protocol) | 10% | 8 |
| 6 | Eval, Testing, and Debugging | 10% | 8 |
| 7 | Claude Code | 8% | 7 |
| 8 | Security and Safety | 8% | 7 |
| | **Total** | **100%** | **84** |

---

## Quick Start (Requires [Bun](https://bun.sh/))

```bash
# 1. Clone the repository
git clone https://github.com/manindragautam/ClaudeCertPrep.git
cd ClaudeCertPrep

# 2. Install dependencies
bun install

# 3. Start the app locally
bun run dev
```

### Verification Commands

```bash
bun test       # Run unit & certification pack integrity tests
bun run lint   # Run oxlint (0 warnings/errors)
bun run build  # Type-check with tsc and build production bundle
```

---

## Official Study Links

- [Claude Academy Courses](https://academy.claude.com/courses)
- [Anthropic Partner Path: Claude Developer](https://anthropic-partners.skilljar.com/path/claude-developer)
- [Anthropic Partner Path: CCDV-F](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations)

---

## Contributing & License

Contributions are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) and [ADD_CERTIFICATION.md](./ADD_CERTIFICATION.md).  
Licensed under the [MIT License](./LICENSE).

> **Disclaimer:** This is an independent community study and practice tool and is not officially affiliated with or endorsed by Anthropic. Practice questions are original scenarios written to reflect publicly documented exam domains and SDK best practices.
