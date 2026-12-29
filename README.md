# Merit Sexual Health Guide · دليل ميريت للصحة الجنسية

Merit is a community initiative in Assiut, Egypt. This Arabic-first website helps readers find sexual health information, explore testing and prevention, and reach Merit for support. It provides education and does not diagnose conditions.

[Browse the guide](https://merithealth-eg.github.io/merit-sexual-health-guide/#/guide) · [Services](https://merithealth-eg.github.io/merit-sexual-health-guide/#/services) · [Sources](https://merithealth-eg.github.io/merit-sexual-health-guide/#/sources)

## What readers can do

- Browse 22 guide sections across five categories or search by symptom or topic.
- Find HIV window periods in the HIV article and testing information in the prevention section, prevention options (including PrEP and emergency PEP), a separate vaccines page, urgent help and local services.
- Read news with source links, publication dates and context for Egypt.
- Adjust text size and theme, pause the homepage carousel, select a category with phone-only pagination, or use the full guide directly.
- Read cached content offline after the service worker has installed.

**Privacy for contributors** — Search runs locally. The Ask Merit panel retrieves excerpts locally and sends question and answer text, match information, language and page path to a configured Google Apps Script endpoint. Use synthetic examples when testing. Contact links open external services such as WhatsApp. Never submit personal or medical information in GitHub issues.

## Languages

| Status | Languages |
| --- | --- |
| Default and editorial source | Arabic |
| Also available | English, French, Spanish, German, Turkish, Swahili, Urdu, Simplified Chinese, Hindi |

The interface follows the selected language and writing direction. News currently has Arabic and English editions. Arabic readers see Arabic news and everyone else sees English news. Guide sections and quick summaries use the selected translation when available, then English, then the Arabic source.

## Technology

| Area | Implementation |
| --- | --- |
| Interface | React 18, TypeScript, Tailwind CSS 3, Lucide React |
| Navigation | React Router 6 with hash routes for static hosting |
| Content | Typed local guide data, dictionaries and on-demand locale modules |
| Carousel | CSS Scroll Snap, native touch scrolling and IntersectionObserver |
| Build and checks | Vite 6, PostCSS, Vitest and a translation parity script |
| Delivery | GitHub Actions, GitHub Pages, web manifest and service worker |

## Run locally

Use Node.js 20, as in the deployment workflow, and npm.

```sh
npm ci
npm run dev
```

Open [the React entry](http://localhost:5173/app.html) on the port printed by Vite. The tracked `index.html` is a separate static entry. Keep both files. All ten languages are enabled in development and production.

## Verify and deploy

```sh
npm run check:i18n -- --strict
npm run typecheck
npm test
npm run build:app
npm run preview
```

The Pages build copies the generated React entry to `dist/index.html`. Merges to `main` trigger the [Pages workflow](.github/workflows/deploy-pages.yml). Use a branch and pull request for changes.

## Where to make changes

- [Arabic guide](src/data/sections) and [source references](src/data/sources.ts)
- [Interface dictionaries](src/i18n/strings), [translated content](src/i18n/content) and [language availability](src/i18n/languages.ts)
- [Pages](src/pages), [shared components](src/components) and [global styles](src/styles/globals.css)
- [Public initiative details](src/config/siteConfig.ts) and [navigation](src/config/navigation.ts)

Read the [contribution guide](CONTRIBUTING.md), [maintenance notes](docs/maintenance-notes.md) and [accessibility and language review plan](docs/overhaul.md) before submitting changes. Automated checks cannot establish medical accuracy or fluency.

For every visual change, verify all ten languages (including RTL), light and dark themes, mobile and desktop widths, keyboard navigation, enlarged text and reduced motion. See the [UI requirements](CONTRIBUTING.md#ui-and-accessibility-requirements).
