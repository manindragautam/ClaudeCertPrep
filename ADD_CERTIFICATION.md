# Adding a New Certification Pack (e.g., `CCDV-P`)

`ClaudeCertPrep` uses a **pluggable Certification Pack architecture**. You do **not** need to modify `src/core/`, `src/components/`, or `src/App.tsx` to add a new certification such as **Claude Certified Developer – Professional (`CCDV-P`)**.

## Option 1: Add a Built-in TypeScript Pack (Recommended)

1. Create a folder under `src/packs/<cert-id>/` (e.g., `src/packs/ccdv-p/`):
   - `meta.ts` (`CertPackMeta` with `id`, `code`, `examConfig`, `status: 'active'`)
   - `domains.ts` (`Domain[]` with official weights and `studySections`)
   - `questions.ts` (`Question[]` with English stems and `en` + `hinglish` explanations)
   - `flashcards.ts` (`Flashcard[]`)
   - `index.ts` exporting `ccdvPPack: CertPack`
2. Register it in `src/packs/registry.ts` inside `BUILTIN_CERT_CATALOG` using a lazy `import('./ccdv-p')`.

Progress is automatically isolated in `localStorage` under each pack's `meta.id`, and the mock exam engine automatically samples questions proportional to your new pack's `weightPercent` values and scores against `meta.examConfig`.

## Option 2: Import a JSON Pack in Settings

You can also validate and import a `CertPack` JSON object directly from **Settings → Pluggable Certification Packs** at runtime without rebuilding.

## Running Locally with Bun

```bash
bun install
bun run dev
bun test
```
