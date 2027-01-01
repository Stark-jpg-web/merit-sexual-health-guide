# Deferred booking translations

The owner requested Arabic and English updates while a separate agent handles the other eight languages.

Only the ten booking labels listed in `src/i18n/pendingTranslations.json` may use English temporarily in the listed locales. The runtime uses an existing locale translation first, followed by this explicit English fallback. Arabic retains its source wording. Other missing keys follow the previous path.

The deployment checker still fails for unlisted missing keys, empty translations and missing guide articles. It reports pending English fallbacks without treating them as completed translations. Strict mode also fails on pending fallbacks.

When translating these labels, update the language dictionaries normally. They take precedence immediately. Remove completed keys/locales from the pending manifest when appropriate.

Verification commands:

- `npm run build:app` runs the actual Pages build.
- `node scripts/verify-i18n-gate.mjs` checks that permitted fallbacks pass and unrelated regressions fail.
- `npm run test` covers the application and runtime fallback.

The Pages entry-copy command uses Node so the same command works on Windows and Linux.
