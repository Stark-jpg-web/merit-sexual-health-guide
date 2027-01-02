# Merit and Nuit identity

## Direction
- Merit remains the character throughout the app in both modes, including all assistant states, prevention, guide, services and privacy. Nuit is the dark sky and paired homepage scene only.
- The dark hero follows the approved first mockup, with Merit standing beneath Nuit without touching her. One arm at her side and one across her chest references the Meritamun statue. The artwork is a contemporary interpretation.
- The new WebP hero assets are 600 × 420 and 900 × 630. Existing Merit character assets are retained. No new dark character sprite sheet is shipped.
- Daylight uses limestone, faience, lapis and ochre. Night uses the continuous sky and matte gold star tile.
- The About story has ten localized editions. These are drafts awaiting fluent review. No changes to core medical content or organizational privacy claims.

## Article address
The renderer applies exact, authored whole-body passage variants after language fallback and keeps titles, summaries, search, links and sharing content canonical. Seven Egyptian Arabic passages are covered in this first checkpoint. The snapshot in article-address-audit.csv inventories 3,918 actual-locale guide/news body blocks, including 7 drafted variants and 3,911 pending classification. A block marked unreviewed might already use neutral wording. All other passages are unchanged; the remaining guide and news bodies in every actual content locale still need an editorial audit and locally appropriate variants. A missing match returns the original text. Do not treat passing structural tests as full grammatical or clinical review.

## Validation
Typecheck, 216 unit tests and build:app passed locally. The test suite exercises all ten languages and seven pronoun choices plus unset across the guide body. Production-build Chromium smoke tests passed 60/60 combinations (ten languages × two themes × 360, 768 and 1440 CSS px), checking language, direction, theme, hero loading and root overflow. Mobile About checks confirmed Merit remains the character. A reproducible script is in scripts/check-identity-browser.py. Manual keyboard, screen-reader, 200% zoom, offline and medical/editorial reviews remain pending.
