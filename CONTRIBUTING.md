# Contributing to Merit Sexual Health Guide

Thank you for helping keep this guide accurate, accessible, and free of stigma.

## Local setup and checks

See [`docs/maintenance-notes.md`](docs/maintenance-notes.md) for architecture notes (especially why both `index.html` and `app.html` are tracked).

```bash
npm ci
npm run typecheck   # tsc --noEmit
npm run test        # vitest run
npm run build       # tsc -b && vite build (use build:app for GitHub Pages)
```

Work on a new branch created from `main` and open a pull request. Do not commit or push directly to `main`.

## UI and accessibility requirements

- Always check **all ten supported languages** and **both light and dark themes** for every visual change. Include RTL Arabic and Urdu, long translations, mixed-script text, text enlargement, and narrow screens; use logical CSS properties and theme variables.
- Test keyboard navigation, visible focus, touch targets, and accessible labels in the selected language. Keep existing desktop layouts when a change is mobile-only.
- Respect `prefers-reduced-motion`, stop carousel rotation on interaction, and keep content visible and usable when animations are unavailable. Prefer native scrolling and lightweight progressive enhancements.
- Record the locales, themes, viewports and accessibility checks exercised in the PR.

## Adding a new guide section

Arabic (`src/data/`) is the canonical source of truth.

1. Create `src/data/sections/<slug>.ts` exporting a `GuideSection` object that matches `src/data/types.ts`.
   - Use plain, respectful, non-stigmatising language.
   - Leave `lastReviewed` unset until a qualified clinician reviews the content.
   - Reference sources using IDs from `src/data/sources.ts` via `sourceIds`.
2. Register the section in `src/data/sections/index.ts` (re-exported by `src/data/guideSections.ts`).
3. Add a navigation entry in `src/config/navigation.ts` (`TOC_GROUPS`, and `MOBILE_GUIDE_CHIPS` if appropriate).
4. Optionally add a quick summary in `src/data/quickSummaries.ts` and search synonyms in `src/data/searchSynonyms.ts`.
5. Run `npm run typecheck`, `npm run test`, and `npm run build`.

## Adding or updating a source

1. Add or edit the `SourceItem` entry in `src/data/sources.ts` with:
   - A unique `id` (e.g., `who-syphilis`, `cdc-pep-2025`).
   - `org`: `'WHO'`, `'CDC'` or `'aidsmap'`.
   - `title`: clear Arabic label.
   - `url`: verified HTTPS link to the official guidance page.
   - `lastReviewed` (optional): ISO date (`YYYY-MM-DD`) once the source and citing text have been reviewed. Leave unset until verified.
2. Reference the `id` in the relevant section's `sourceIds` array.
3. Add the matching translated entry (same `id` and `url`) in each translated `src/i18n/content/<lang>/sources.ts`.
4. You can check external links locally with `node scripts/check-source-links.mjs` (also run on a schedule by `.github/workflows/check-links.yml`).

## Translation workflow and review

- UI strings live in `src/i18n/strings/<lang>.ts`.
- Translated guide content lives in `src/i18n/content/<lang>/` and is wired up in `src/i18n/content/index.ts`.
- Medical text is never machine-translated in the browser. Missing guide sections and quick summaries use English when available, then Arabic. Missing reference entries use Arabic. News uses Arabic for Arabic readers and English for all other locales. See the [review plan](docs/overhaul.md) for language and accessibility checks.

Before approving a translation PR, reviewers check:

1. **Clinical fidelity:** meaning matches the Arabic source and cited WHO/CDC/aidsmap guidance (especially window periods, emergency PEP timing, testing, and treatment details).
2. **Respectful tone:** neutral, supportive, stigma-free wording (e.g., "sexually transmitted infection" instead of stigmatising phrasing).
3. **Consistency:** standard abbreviations (`HIV`, `PEP`, `PrEP`, `U=U`, `STI`), matching slugs/IDs/URLs, and proper RTL/LTR handling (wrap Latin terms in `<bdi dir="ltr">` inside RTL text).
4. **Transparency:** state clearly in the PR whether a fluent speaker and/or clinician reviewed the translation.

## Reporting issues

Use the templates under `.github/ISSUE_TEMPLATE/`:

- **Medical or language error** — factual, clinical, translation, or tone issues.
- **Source update** — broken links, updated guidelines, or suggested new references.

Please do not include personal health information or phone numbers in GitHub issues.
