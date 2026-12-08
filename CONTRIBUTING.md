# Contributing to ClaudeCertPrep

Contributions from fellow learners preparing for Anthropic certifications are very welcome!

## Ways to Contribute

1. **Add or refine practice questions & flashcards** (especially Python SDK, Agent SDK, MCP, and Claude Code scenarios).
2. **Improve Hinglish explanations**: Keep technical terms in English (`stop_reason`, `PreToolUse`, `cache_control`, `FastMCP`) and use natural Hindi connecting words for clarity.
3. **Add a new Certification Pack** (e.g., `CCDV-P` — Claude Certified Developer – Professional, or Architect tracks). See [ADD_CERTIFICATION.md](./ADD_CERTIFICATION.md).

## Local Checks Before Opening a PR

```bash
bun install
bun test
bun run lint
bun run build
```

All tests (`bun test`), `oxlint` (`bun run lint`), and TypeScript/Vite builds (`bun run build`) must pass with zero warnings or errors.
