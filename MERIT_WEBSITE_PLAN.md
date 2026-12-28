# Merit Sexual Health Guide — Full React + Vite Implementation Plan

> **Purpose:** This document is a complete, ready-to-execute technical, design, UX, and content blueprint for transforming the existing single-file Arabic guide (`index.html`) into a modern, responsive, accessible, multi-route **React + Vite + TypeScript** web application for **مبادرة ميريت (Merit Initiative)**.
>
> **Critical Content Rule:** Preserve **100% of the factual medical content, Arabic phrasing/tone, founder introduction, exact window-period numbers, disclaimers, contact details, and all 12 WHO/CDC references** from the existing `index.html`. Do **not** invent diagnoses, drug dosages, clinic addresses, medical claims, statistics, or unverified external links.

---

## 1. Product Vision & Goals

- **Language & Direction:** Arabic-first UI (`lang="ar"`, `dir="rtl"`), with proper `<bdi dir="ltr">` handling for English medical acronyms (`HIV`, `HBV`, `HCV`, `HPV`, `HSV-1 / HSV-2`, `PrEP`, `PEP`, `U=U`, `NAT`, `NAAT`, `CD4`, `RPR`, `VDRL`, `LGV`), phone numbers, URLs, and numeric ranges (`10–33`).
- **Aesthetic & Tone:** Warm, modern, approachable **friendly healthcare** feel — trustworthy and calm, **not** cold, overly clinical, sterile, or intimidating. Zero stigma, zero fear-mongering.
- **Top Priorities:**
  1. Exceptional mobile and desktop **responsiveness** (360px phones → 1440px+ desktops).
  2. Effortless **usability and navigation** (fast search, clear sticky navigation, categorized friendly index / فهرس).
  3. **Privacy-first architecture** (zero sensitive data collection, zero backend forms, client-side only).
  4. **Accessibility** (WCAG AA contrast in both Light & Dark modes, keyboard support, screen-reader landmarks, reduced motion).

---

## 2. Brand Identity — «ميريت» (Merit)

### 2.1 Name & Founder
- **Display Name:** **ميريت** / **مبادرة ميريت**
- **Guide Title:** **دليل الصحة الجنسية**
- **Founder (from `index.html`):** علي همام، مؤسس مبادرة ميريت.
- **Status Badge (preserve verbatim):** `محتوى تثقيفي — قيد المراجعة الطبية` | `آخر إعداد: ديسمبر 2026`.

### 2.2 Suggested Slogan
- **Primary Recommended Slogan:**
  > **«معلومة موثوقة… بسرية تامة وبلا وصم»**
- **Alternative Options (keep configurable in one `siteConfig.ts` constant):**
  1. «صحتك الجنسية… بعلمٍ وهدوءٍ وخصوصية»
  2. «وعيك يحميك… وسريتك أمانة»
  3. «دليلك الهادئ لصحة جنسية واعية»

### 2.3 Logo Direction
Create a lightweight inline SVG brand mark component (`<BrandLogo />`) combining:
- A soft rounded teal square (`rounded-2xl`, `--primary` / `#147A7E`) enclosing a friendly shield/leaf with a plus stroke (`Lucide`, stroke `2`).
- Paired with the Arabic wordmark **«ميريت»** in **`Reem Kufi` 700** and optional small subtitle `دليل الصحة الجنسية` in `Tajawal` on desktop header/footer.
- The wordmark in the hero also uses `Reem Kufi` 700 for a warm, recognizable identity.

### 2.4 Real Contact & Social Constants (from `index.html`)
Store these in `src/config/siteConfig.ts`:
- **WhatsApp Number (international):** `201155890128`
- **Phone Display / `tel:`:** `01155890128` (`dir="ltr"`)
- **Default WhatsApp URL:**
  `https://wa.me/201155890128?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A9%20%D8%A7%D9%84%D8%AC%D9%86%D8%B3%D9%8A%D8%A9`
- **X (Twitter):** `https://x.com/XErinW1` (display `@XErinW1` with `dir="ltr"`)
- **Core Free Services:**
  1. تحليل مجاني (Free Testing)
  2. حزمة وقائية مجانية (Free Prevention Kit)
  3. استشارة مجانية وسرية (Free Confidential Consultation)
- **Privacy Guarantee:** جميع خدمات مبادرة ميريت مجانية بالكامل، وتُقدَّم مع الالتزام التام بالسرية وحماية خصوصية المستفيدين، ولا تُشارك بياناتهم أو تفاصيل تواصلهم دون موافقتهم.

---

## 3. Visual Design System & Color Tokens (Friendly Calm — NOT "AI SaaS")

**Approved direction (user decision):** Warm, friendly, approachable healthcare guide — calm teal instead of cold navy, soft rounded cards, generous spacing, and a gentle tone. Medical accuracy and WCAG AA contrast remain non-negotiable, and the PEP emergency band stays visually distinct. See `ui-mockup.html` (النسخة الودودة v3) as the visual reference.

**Guardrails:** No neon colors, no glowing dots, no emoji, no cluttered nested boxes, no pure-black dark mode, and no gratuitous animations. Use soft elevation (`--shadow`) sparingly and reserve crimson/red strictly for 72h PEP and emergency alerts.

### 3.1 Semantic Color Tokens

| Token | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F4F8F7` | `#0D1A1E` | Primary reading canvas (soft warm mint / deep calm teal-charcoal) |
| `--band` | `#E9F3F2` | `#11232A` | Subtle alternating section bands |
| `--surface` | `#FFFFFF` | `#142A32` | Cards, panels, modals, sheets |
| `--surface-muted` | `#EDF5F4` | `#19333C` | Icon tiles, inputs, subtle fills, progress tracks |
| `--text` | `#15333C` | `#E8F3F4` | Primary headings & body copy |
| `--text-muted` | `#4C6B73` | `#A2BCC3` | Secondary text, captions, meta |
| `--text-subtle` | `#6B868D` | `#839FA7` | Kickers, index headers, subtle labels |
| `--border` | `#D8E6E6` | `#24414B` | Hairline dividers (`1px`) |
| `--border-strong` | `#B6D2D2` | `#355863` | Input/button focus edges |
| `--primary` | `#147A7E` | `#57C3C8` | Friendly medical teal |
| `--primary-hover` | `#0E6063` | `#77D4D8` | Hover/active primary |
| `--accent` | `#147A7E` | `#57C3C8` | Kickers, tags, highlight rules |
| `--accent-soft` | `#E0F2F1` | `#183940` | Active sidebar item tint, tag background |
| `--primary-ink` | `#FFFFFF` | `#062226` | Text on `--primary` buttons |
| `--hero-start` | `#0F5C63` | `#113E49` | Hero gradient start (single calm teal pair) |
| `--hero-end` | `#1A8A8B` | `#185E64` | Hero gradient end |
| `--shadow` | `0 6px 22px rgba(20,90,94,.07)` | `0 8px 24px rgba(0,0,0,.22)` | Soft card elevation |
| `--note-bg` | `#FFF6E4` | `#2D2412` | Gentle medical note background |
| `--note-border` | `#D4962A` | `#D9A13B` | `4px` caution start-side bar |
| `--note-text` | `#5C4118` | `#F5DFA8` | Caution text |
| `--urgent-bg` | `#A63636` | `#8F2B2B` | Top PEP alert strip only |
| `--urgent-soft` | `#FFF0F0` | `#33181A` | Urgent section callout surface |
| `--urgent-border` | `#C84343` | `#DC5B5B` | Urgent bar / accent |
| `--urgent-text` | `#8E2323` | `#F8B4B4` | Urgent label text |
| `--safe-soft` | `#E6F6EC` | `#122F21` | "Does not transmit" / `U=U` background |
| `--safe-border` | `#2F8A57` | `#8CE0AC` | Safe start-side bar |
| `--safe-text` | `#165B33` | `#A8E9C3` | Safe/positive text |
| `--footer-bg` | `#0E3A42` | `#09191E` | Footer background |
| `--footer-text` | `#D4E9EA` | `#B6D2D6` | Footer copy |
| `--wa-green` | `#25D366` | `#25D366` | WhatsApp floating button (dark ink icon) |

**Category accent colors** (used for article start-side rules, kicker text, and category tile bars):
`basics` `#147A7E` · `viral` `#3B7EA1` · `bacterial` `#A0722C` · `other` `#5C7A52`.

> **Friendly Design Rules:**
> - **Soft geometry:** Buttons & inputs `rounded-xl` (`12px`), icon tiles `rounded-2xl`, cards `rounded-2xl` (`16px`), hero `rounded-3xl`, modals/bottom sheets `rounded-2xl`/`rounded-t-3xl`, pills & chips `rounded-full`.
> - **Gentle elevation:** `box-shadow: var(--shadow)` on cards and floating buttons; modals/sheets get a stronger shadow.
> - **Warm hierarchy:** Use `--band` and cards with breathing room instead of long unbroken text walls; white space still matters.
> - **One hero gradient only** (calm teal pair above); no decorative gradients or glowing dots in headers, icons, or logo marks.
> - **Deep teal Dark Mode** (`#0D1A1E`) — **never** pure `#000000` or sci-fi glowing cyan-black.
> - **Reserve burgundy/red strictly for 72h PEP and emergency alerts.**
> - Ensure **≥ 4.5:1 contrast** for body text and **≥ 3:1** for large text/UI controls in both modes.

### 3.2 Typography
- **Body & Headings:** **`Tajawal`** via Google Fonts (`400`, `500`, `700`, `800`) — warm, rounded, friendly, and highly legible in long Arabic prose.
- **Wordmark:** **`Reem Kufi` 700** for «ميريت» (brief requirement) in the navbar wordmark, hero title, and footer.
- **Latin / English medical terms:** **`IBM Plex Sans`** (`400`, `500`, `600`, `700`) on `<bdi dir="ltr">` and `.en-term` for crisp `HIV`, `HPV`, `NAAT`, `U=U`, `PrEP`, `PEP`.
- **Google Fonts Import:**
  `https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&family=Reem+Kufi:wght@700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap`
- **Type Scale & Spacing:**
  - `h1` (Hero/Page title): `clamp(1.8rem, 3.4vw, 2.6rem)`, weight `800`, line-height `1.4`; hero wordmark `Reem Kufi` 700
  - `h2` (Section title): `clamp(1.3rem, 2vw, 1.55rem)`, weight `700`, line-height `1.45`
  - `h3` (Subsection): `1.05rem–1.15rem`, weight `700`, line-height `1.5`
  - Body prose: `1rem` (`16px`), line-height **`1.9`**, paragraph gap `0.85rem`
  - Small / Meta / Captions: `0.85rem` (`13.5px`), line-height `1.65`
  - **Optimal reading width:** `max-width: 70ch` for long articles.
- **Logical CSS Only:** Always use Tailwind logical utilities (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `border-s-4`) rather than `left`/`right`/`pl-`/`pr-` so RTL works natively.

---

## 4. Theme System — Light, Dark & System Mode

### 4.1 Why `localStorage` Is the Best Option
- **`localStorage` is the recommended solution** for this app because there is no backend/authentication and the site is privacy-first. Storing only a single non-personal UI flag (`merit-theme`: `"light" | "dark" | "system"`) keeps everything instant, private, and offline-capable.
- Cookies are **not** needed (no SSR requirement, unnecessary cookie footprint) and server storage would add pointless complexity and privacy exposure.

### 4.2 Behavior Requirements
- Support **3 states:** `light` (فاتح), `dark` (داكن), `system` (تلقائي حسب الجهاز) — default to `system` on first visit.
- Provide a clean one-click toggle button in the navbar (and optionally a segmented 3-option control inside the mobile drawer / footer settings).
- Respect `window.matchMedia('(prefers-color-scheme: dark)')` live changes when in `system` mode.
- Wrap all `localStorage` reads/writes in `try { ... } catch {}` so restricted/incognito browsers never crash.
- Sync across open tabs using the `window` `storage` event.
- **Prevent Flash of Unstyled Content (FOUC):** Add a tiny inline blocking `<script>` in `index.html` `<head>` before React mounts that reads `localStorage.getItem('merit-theme')`, falls back to `matchMedia('(prefers-color-scheme: dark)')`, and immediately sets `document.documentElement.dataset.theme = 'dark' | 'light'` (and toggles `.dark` class).
- Set `<meta name="theme-color">` dynamically to match active mode (`#147A7E` light / `#0D1A1E` dark).

---

## 5. Tech Stack & Project Structure

### 5.1 Recommended Packages
- **Core:** `react` (^18 or ^19), `react-dom`, `vite`, `typescript`
- **Routing:** `react-router-dom` (v6 or v7)
- **Styling:** `tailwindcss` (v3.4+ or v4) with CSS custom properties mapped cleanly to utility tokens
- **Icons:** `lucide-react` (clean, consistent stroke icons; accessible & tree-shakable)
- **Motion (optional, lightweight):** `framer-motion` (wrapped in `<MotionConfig reducedMotion="user">`) for smooth drawer/modal/tab transitions only — keep it subtle and medical-calm.
- **SEO/Head:** Simple custom `usePageMeta({ title, description })` hook updating `document.title` and `<meta name="description">`. (Zero extra dependency needed!)

### 5.2 Clean Folder Architecture
```text
merit-sexual-health-guide/
├── public/
│   ├── _redirects                  # SPA fallback for Netlify/Cloudflare Pages
│   ├── favicon.svg                 # Merit minimal teal mark
│   └── robots.txt
├── index.html                      # lang="ar" dir="rtl", Google Fonts, anti-FOUC theme script
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx                     # ThemeProvider + RouterProvider
    ├── styles/
    │   └── globals.css             # Tokens (:root + [data-theme="dark"]), base RTL typography
    ├── config/
    │   ├── siteConfig.ts           # Brand name, slogan, WhatsApp, phone, X URL, disclaimers
    │   └── navigation.ts           # Top routes, mobile quick-scroll sections, categorized TOC
    ├── data/
    │   ├── types.ts                # Strong TypeScript interfaces for GuideSection, Source, FAQ
    │   ├── guideSections.ts        # All 18 sections faithfully migrated from existing index.html
    │   ├── testingData.ts          # Structured HIV window periods & general testing points
    │   ├── sources.ts              # All 12 WHO & CDC references verbatim
    │   └── searchSynonyms.ts       # Arabic/English search keywords & synonym groups
    ├── hooks/
    │   ├── useTheme.tsx            # Theme context (light/dark/system + localStorage + tab sync)
    │   ├── useSearch.ts            # Normalized Arabic search engine + scoring + highlights
    │   ├── useScrollSpy.ts         # IntersectionObserver for active TOC item & progress bar
    │   ├── usePageMeta.ts          # Dynamic title & meta description per route
    │   └── useBodyScrollLock.ts    # Lock scroll when mobile drawer/search modal is open
    ├── utils/
    │   ├── normalizeArabic.ts      # Enhanced Arabic normalizer from original index.html
    │   └── whatsapp.ts             # Build prefilled wa.me URLs safely
    ├── components/
    │   ├── layout/
    │   │   ├── RootLayout.tsx      # PEP bar + Navbar + main outlet + Footer + floating actions
    │   │   ├── PepUrgentBar.tsx    # Top 72h HIV PEP alert bar (dismissible per session)
    │   │   ├── Navbar.tsx          # Responsive sticky navbar (desktop + mobile modes)
    │   │   ├── MobileSectionStrip.tsx  # Horizontal scrollable quick-scroll buttons on mobile
    │   │   ├── MobileNavDrawer.tsx # Full menu + theme options + quick exit + contact
    │   │   ├── Footer.tsx          # Merit identity, privacy promise, contacts, disclaimer
    │   │   └── FloatingActions.tsx # WhatsApp floating CTA + Back-to-Top (no overlap!)
    │   ├── guide/
    │   │   ├── GuideTocSidebar.tsx # Desktop sticky scrollable categorized فهرس
    │   │   ├── GuideTocSheet.tsx   # Mobile bottom-sheet فهرس
    │   │   ├── GuideCard.tsx       # Structured card/article renderer for any GuideSection
    │   │   ├── TransmissionGrid.tsx# "كيف ينتقل" vs "لا ينتقل عبر" visual cards
    │   │   ├── Callout.tsx         # info / note / urgent / safe styled callouts
    │   │   ├── SymptomChips.tsx    # Non-diagnostic navigation filter chips
    │   │   └── ReadingProgress.tsx # Subtle top scroll progress bar on Guide/Topic pages
    │   ├── search/
    │   │   └── SearchModal.tsx     # Global command-style search overlay (Ctrl+K / /)
    │   └── ui/
    │       ├── BrandLogo.tsx       # Minimal SVG logo + «ميريت» wordmark
    │       ├── ThemeToggle.tsx     # Light / Dark / System switcher
    │       ├── IconBadge.tsx       # Clean circular tinted icon wrapper
    │       ├── Breadcrumb.tsx      # Accessible RTL breadcrumbs
    │       └── QuickExitButton.tsx # Optional privacy quick-exit button
    └── pages/
        ├── HomePage.tsx            # /
        ├── GuidePage.tsx           # /guide (full scrollable guide + categorized فهرس)
        ├── TopicDetailPage.tsx     # /guide/:slug (focused single-topic reading view)
        ├── TestingPage.tsx         # /testing
        ├── PreventionPage.tsx      # /prevention
        ├── UrgentHelpPage.tsx      # /urgent
        ├── SourcesPage.tsx         # /sources
        ├── AboutPage.tsx           # /about
        ├── ContactPage.tsx         # /contact
        ├── PrivacyPage.tsx         # /privacy
        └── NotFoundPage.tsx        # *
```

---

## 6. Site Routes & Tabs Architecture

Combine **clean dedicated routes/tabs** for direct navigation and sharing **plus** the complete scrollable **`/guide`** experience with anchor scrolling and a friendly فهرس.

| Route | Tab / Page Title | Icon (`lucide-react`) | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | الرئيسية | `Home` | Welcoming hero, slogan, instant search, intent quick-cards (72h emergency / symptoms / testing / prevention), free services strip, trust & confidentiality promises, medical disclaimer. |
| `/guide` | دليل العدوى | `BookOpen` | Full 18-section scrollable guide with category filter chips (`الكل` / `مفاهيم أساسية` / `عدوى فيروسية` / `عدوى بكتيرية` / `طفيلية وجلدية`), sticky desktop categorized **فهرس**, mobile scroll strip & bottom-sheet **فهرس**, scroll-spy, and link to dedicated topic pages. |
| `/guide/:slug` | صفحة الموضوع | Topic-specific | Deep-linkable clean page for each topic (`intro`, `sexual-health`, `sti-std`, `hiv`, `hbv`, `hcv`, `syphilis`, `hpv`, `herpes`, `chlamydia`, `gonorrhea`, `trich`, `mgen`, `other`). Breadcrumb, reading time, structured cards, "نسخ الرابط" share button, Prev/Next topic navigation, and discreet contact CTA. |
| `/testing` | الفحص وفترة النافذة | `FlaskConical` | Interactive visual comparison of HIV window periods (NAT `10–33` days, lab Ag/Ab `18–45` days, rapid/home up to `90` days), overview of blood/NAAT/swab testing, re-testing caution note, CTA for free testing. |
| `/prevention` | الوقاية | `ShieldCheck` | Barrier methods, HBV & HPV vaccines, PrEP (with 2-1-1 caution) & PEP summary, U=U highlight card, needle safety, partner testing without stigma. |
| `/urgent` | متى أطلب المساعدة؟ | `AlertTriangle` | Clear two-tier guide: **عاجل — اطلب رعاية فوراً** (incl. 72h PEP & recent sexual assault care) vs **احجز تقييماً قريباً**, plus immediate WhatsApp/phone/X actions. |
| `/sources` | المراجع | `Library` | All 12 WHO/CDC links grouped cleanly by organization, review status banner (`قيد المراجعة الطبية — آخر إعداد: ديسمبر 2026`), and note about physician review for Egypt context. |
| `/about` | من نحن | `Info` | Founder's message (علي همام), mission, core values (العلم، السرية، المجانية، غياب الوصم، الوضوح), services overview, transparency & disclaimer. |
| `/contact` | تواصل معنا | `MessageCircle` | Free & confidential contact hub: WhatsApp message helper (choose topic → opens prefilled `wa.me` link; zero data stored), direct phone `tel:01155890128`, X `@XErinW1`, privacy reassurance block. |
| `/privacy` | الخصوصية والسرية | `Lock` | Explains confidentiality commitment, zero tracking/analytics on health queries, local-only `localStorage` usage for theme preference. |
| `*` | 404 | `Compass` | Friendly Arabic message with search bar and buttons back to `/` and `/guide`. |

> **Anchor Back-Compatibility:** Also handle hash links cleanly on `/guide#hiv`, `/guide#urgent`, etc. If someone visits `/#hiv` from an old bookmark, gently redirect or scroll to `/guide#hiv`.

---

## 7. Navigation & فهرس UX Specification (CRITICAL)

This section carefully solves both the **mobile sticky navbar** requirement and the **desktop sticky scrollable navbar + user-friendly فهرس (NOT stuffed into the top navbar)** requirement.

### 7.1 Urgent 72h PEP Top Bar (`PepUrgentBar`)
- Slim, readable strip **above** the main navbar:
  - Text: **«تعرض محتمل لـ HIV خلال آخر 72 ساعة؟ كل ساعة تفرق: تقييم PEP يبدأ بأسرع ما يمكن.»**
  - Action pill button: `ماذا أفعل الآن؟` → navigates to `/urgent`.
  - Subtle dismiss (`X`) button stored in `sessionStorage` so it stays dismissed during that browsing session but reappears on a fresh visit (never hidden on `/urgent` itself).
- Non-sticky on very small mobile screens (or collapsible to save vertical space) so it doesn't eat viewport height; sticky only on desktop if desired, or non-sticky while the Navbar itself is `sticky top-0`. **Recommended:** Let the PEP bar scroll away naturally while keeping the **Navbar cleanly sticky at `top-0`** so reading space stays maximized!

### 7.2 Mobile Layout (`< 1024px`)
1. **Sticky Top Navbar** (`position: sticky; top: 0; z-index: 40`, height `~56–60px`, frosted translucent surface + bottom border):
   - Start side (right in RTL): `<BrandLogo />` compact mark + **«ميريت»** + small Menu toggle (`Menu` icon) to open `MobileNavDrawer` (containing all site routes, 3-state theme selector, quick-exit button, privacy link).
   - End side (left in RTL): Crisp icon buttons (min `40–44px` tap target) with accessible labels/tooltips:
     - **من نحن** (`Info` icon / compact label on `>= 420px`) → `/about`
     - **تواصل معنا** (`MessageCircle` icon / compact label on `>= 420px`) → `/contact`
     - **بحث** (`Search` icon) → opens global `SearchModal`
     - **الوضع الليلي/الفاتح** (`Moon` / `Sun` icon) → toggles theme immediately
2. **Sticky Horizontal Quick-Scroll Section Strip** (`MobileSectionStrip`, directly beneath the mobile sticky navbar, height `~44px`, `overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity`):
   - **On `/guide`:** Shows scrollable pill buttons for **all major guide anchors** (`المقدمة`، `الصحة الجنسية`، `HIV`، `الكبد B`، `الكبد C`، `الزهري`، `HPV`، `الهربس`، `الكلاميديا`، `السيلان`، `التريكوموناس`، `الميكوبلازما`، `عدوى أخرى`، `الفحص`، `الوقاية`، `الطوارئ`، `المراجع`) + a pinned **«الفهرس»** button (`ListTree` icon) that opens the full categorized `GuideTocSheet` bottom sheet! Clicking any pill smoothly scrolls to that section with exact `scroll-margin-top` offset and highlights the active pill via scroll-spy.
   - **On `/` (Home) and other pages:** Shows concise scrollable navigation pills to jump to page sections or main tabs (e.g., `الرئيسية`، `دليل العدوى`، `الفحص`، `الوقاية`، `عاجل`، `من نحن`، `تواصل معنا`).
3. **Mobile `GuideTocSheet` (Bottom Sheet):**
   - Triggered by the `الفهرس` pill button.
   - Features a quick inline filter input, **grouped collapsible categories**, descriptive icons next to each item, active indicator, and smooth close on selection/backdrop tap/`Esc`.

### 7.3 Desktop / Wide Screen Layout (`≥ 1024px`)
1. **Sticky & Scrollable Top Navbar** (`position: sticky; top: 0; z-index: 40`, height `~68px`):
   - **Do NOT put the 18-item فهرس inside the top navbar.** Keep the top navbar focused, uncluttered, and dignified.
   - **Start (Right in RTL):** `<BrandLogo />` (**ميريت** + compact slogan or `دليل الصحة الجنسية`).
   - **Center (horizontally scrollable nav track if viewport is narrow like 1024–1180px):** `overflow-x: auto; white-space: nowrap` with subtle edge fade gradients so every tab remains reachable without wrapping into two ugly rows:
     - `الرئيسية`
     - `دليل العدوى`
     - `الفحص والنافذة`
     - `الوقاية`
     - `متى أطلب المساعدة؟`
     - `من نحن`
     - `تواصل معنا`
   - **End (Left in RTL):**
     - Search trigger button styled like a sleek pill (`ابحث في الدليل...` + `Ctrl+K` hint on `xl:`) → opens `SearchModal`.
     - `ThemeToggle` (`Sun` / `Moon`).
     - Subtle `QuickExitButton` (optional, compact icon + tooltip `خروج سريع`).
2. **Dedicated Desktop Sticky & Independently Scrollable فهرس (`GuideTocSidebar`) — ONLY on `/guide` and `/guide/:slug`:**
   - Grid layout: `290px` sticky sidebar (on the right/start side in RTL) + `minmax(0, 1fr)` main reading column (`max-width: 1240px` container centered).
   - `position: sticky; top: 84px; max-height: calc(100vh - 104px); overflow-y: auto;` with a subtle slim styled scrollbar.
   - **User-Friendly Enhancements (massive upgrade over the old flat list + "عرض المزيد"):**
     - **Mini Filter Input** at top of the sidebar (`صفّي الفهرس...`) to jump instantly.
     - **5 Logical Collapsible Groups** (all visible without hiding 14 items behind a mystery button; user can collapse/expand groups anytime):
       1. **مفاهيم أساسية** (المقدمة، ما الصحة الجنسية؟، عدوى أم مرض؟)
       2. **عدوى فيروسية** (`HIV`، التهاب الكبد `B`، التهاب الكبد `C`، `HPV`، الهربس البسيط)
       3. **عدوى بكتيرية** (الزهري، الكلاميديا، السيلان، الميكوبلازما التناسلية)
       4. **عدوى طفيلية وجلدية أخرى** (التريكوموناس، عدوى أخرى: قمل العانة / الجرب / المليساء / القرحة اللينة وLGV)
       5. **الفحص والوقاية والمساعدة** (الفحص وفترة النافذة، الوقاية، متى أطلب المساعدة؟، المراجع الطبية)
     - **Scroll-Spy Active Highlight** (`aria-current="true"`, soft teal pill + start-side accent bar).
     - **Tiny Reading Progress Bar** inside the sidebar header (`تقدمك في القراءة`).
     - **Collapse Sidebar Toggle** button so readers who want a wider distraction-free view can tuck the sidebar into a compact floating `الفهرس` toggle button.
     - **Quick CTA Card** pinned softly at the bottom of the sidebar: *"تحتاج استشارة أو تحليلاً مجانياً؟"* → discreet WhatsApp link.

### 7.4 Floating Actions Collision Prevention
- **WhatsApp Floating Button** (`position: fixed; bottom: 20px; inset-inline-start` or `end` — pick **end/left side in RTL** or keep **start/right with proper `padding`**, ensuring it **never** covers the desktop sidebar text or mobile reading content!).
  - **Recommended RTL Placement:** Place `FloatingActions` at **`bottom-5 end-5`** (bottom-left visually in RTL) so it stays completely clear of the right-side **فهرس** sidebar on desktop and natural reading start edge! Stack the **Back-to-Top** button directly **above** the WhatsApp button with `gap-3`.
  - Keep WhatsApp button compact on mobile (`52px` circle, label hidden on scroll down or subtle pill) and ensure footer adds `pb-24` so nothing gets covered at the bottom of the page.

---

## 8. Descriptive Icon Mapping (`lucide-react`)

Use crisp `18–20px` stroke icons (`strokeWidth={1.75}`), aligned cleanly with Arabic text (`gap-2`). Remember to mirror directional arrows/chevrons in RTL (`ArrowLeft` points forward in RTL, or use `rtl:rotate-180`).

### 8.1 Navigation & Global UI
- **Brand logo:** custom calm geometric SVG (`<BrandLogo />`)
- **الرئيسية:** `Home`
- **دليل العدوى:** `BookOpen`
- **الفهرس:** `ListTree`
- **الفحص وفترة النافذة:** `FlaskConical`
- **الوقاية:** `ShieldCheck`
- **متى أطلب المساعدة؟ / طوارئ:** `AlertTriangle` / `Siren` (sparingly)
- **المراجع الطبية:** `Library`
- **من نحن:** `Info` / `Users`
- **تواصل معنا:** `MessageCircle`
- **الخصوصية والسرية:** `Lock`
- **بحث:** `Search`
- **مسح البحث:** `X`
- **الوضع الفاتح / الداكن / تلقائي:** `Sun` / `Moon` / `Monitor`
- **فتح القائمة (Mobile):** `Menu`
- **العودة للأعلى:** `ArrowUp`
- **خروج سريع:** `LogOut`
- **نسخ الرابط / مشاركة:** `Link2` / `Check` (after copy)
- **فتح رابط خارجي (WHO/CDC/X):** `ExternalLink`
- **اتصال هاتفي:** `Phone`
- **واتساب / X:** clean minimal inline brand SVGs (preserve exact brand recognition from existing `index.html`).

### 8.2 Guide Categories & Medical Sections
- **مفاهيم أساسية:** `Compass`
- **المقدمة:** `FileText`
- **ما الصحة الجنسية؟:** `HeartHandshake`
- **عدوى أم مرض؟ (`STI` vs `STD`):** `Scale` / `HelpCircle`
- **عدوى فيروسية (Group):** `ShieldAlert` or `Activity`
- **HIV:** `Shield`
- **التهاب الكبد B / C:** `Droplets` (or `Activity`)
- **HPV:** `Sparkles` or `CircleDot`
- **الهربس البسيط:** `Flame` (subtle muted tone) or `Thermometer`
- **عدوى بكتيرية (Group):** `Microscope`
- **الزهري / الكلاميديا / السيلان / الميكوبلازما:** `Microscope`, `Stethoscope`, `ClipboardList`
- **عدوى طفيلية وجلدية أخرى:** `Layers` / `ScanLine`
- **طرق الانتقال:** `ArrowLeftRight`
- **لا ينتقل عبر:** `CheckCircle2` (soft green)
- **الأعراض المحتملة:** `Activity`
- **فترة النافذة:** `Clock`
- **الوقاية / اللقاحات:** `ShieldCheck` / `Syringe`
- **العلاج والمتابعة:** `Pill` / `Stethoscope`
- **ملاحظة طبية / تنبيه:** `AlertCircle` (amber)
- **عاجل / خلال 72 ساعة:** `ClockAlert` or `AlertTriangle` (crimson accent)
- **الخدمات المجانية:** `Gift` / `Heart`

---

## 9. Search Engine Specification

Upgrade the existing `norm()` search from `index.html` into a fast, friendly, client-side search experience (`src/utils/normalizeArabic.ts` + `src/hooks/useSearch.ts`).

### 9.1 Arabic Normalization Rules
Keep all existing logic and safely enhance it:
1. Lowercase with `toLocaleLowerCase('ar')`.
2. Unicode `NFD` decomposition & remove Arabic diacritics (`[\u064B-\u065F\u0670]`) and Tatweel (`ـ`).
3. Normalize Alef forms: `[أإآٱ]` → `ا`.
4. Normalize Alef Maqsura: `ى` → `ي`.
5. Soft match Ta Marbuta (`ة` ↔ `ه`) as an extra normalized fallback if exact normalized match returns fewer hits.
6. Trim and collapse multiple spaces.

### 9.2 Synonym & Keyword Map (`src/data/searchSynonyms.ts`)
Include all `data-search` terms from the original `index.html` **verbatim** plus helpful everyday Arabic/English synonyms so users find what they need regardless of phrasing:
- `ايدز` / `aids` / `cd4` / `prep` / `pep` / `بريب` / `بيب` / `72 ساعة` / `u=u` → `hiv`
- `فيروس بي` / `الصفراء` / `يرقان` / `hbsag` → `hbv`
- `فيروس سي` / `anti-hcv` / `hcv rna` → `hcv`
- `سفلس` / `السفلس` / `rpr` / `vdrl` / `قرحة غير مؤلمة` → `syphilis`
- `سنط` / `ثآليل` / `ثالول` / `قرنبيط` / `جارداسيل` / `gardasil` → `hpv`
- `فقاعات` / `بثور` / `hsv` / `قروح فموية` / `قروح تناسلية` → `herpes`
- `حرقان البول` / `إفرازات` → scores `chlamydia`, `gonorrhea`, `trich`, `mgen`, `herpes`
- `رغوية` / `رائحة سمكية` → `trich`
- `قمل` / `جرب` / `مليساء` / `molluscum` / `lgv` / `chancroid` → `other`
- `تحليل` / `فحص` / `نافذة` / `window period` / `nat` / `naat` → `testing`
- `واقي` / `كوندوم` / `تطعيم` / `لقاح` → `prevention`
- `طوارئ` / `عاجل` / `اعتداء` / `اغتصاب` / `ألم خصية` → `urgent`

### 9.3 Search UX Details
- Triggered from navbar button, mobile icon, hero search box, or keyboard shortcuts **`Ctrl+K` / `Cmd+K` / `/`**.
- Shows **suggested quick queries** when empty: `حرقان البول`، `إفرازات`، `قرح`، `HIV`، `HPV`، `PEP 72 ساعة`، `الزهري`.
- **Live grouped results** with count announced via `aria-live="polite"`.
- Highlights matched snippet inside result cards using calm `<mark>` styling.
- Keyboard navigation (`ArrowDown` / `ArrowUp` / `Enter` / `Esc`).
- Clicking a result navigates directly to `/guide/:slug` (or scrolls smoothly to `/guide#<id>`), closes the modal, and focuses the heading.

---

## 10. Key Page Blueprints

### 10.1 Home Page (`/`)
Warm, reassuring, scannable layout (matches `ui-mockup.html` v3):
1. **Friendly Hero Card** (single calm teal gradient `rounded-3xl`, white search box inside):
   - Eyebrow pill: `مبادرة ميريت · محتوى تثقيفي مجاني وسري`
   - Wordmark title (`Reem Kufi` 700): **دليل الصحة الجنسية**
   - Slogan line: **«معلومة موثوقة… بسرية تامة وبلا وصم»**
   - Short lead sentence from existing HTML: *"معلومات مبسطة عن العدوى وطرق انتقالها وأعراضها والفحوصات والوقاية. المعرفة الصحية تساعد على اتخاذ قرار واعٍ، ولا تغني عن التشخيص الطبي."*
   - Prominent **Search Input** (`rounded-2xl`) with live results dropdown / `Ctrl+K` modal and example query chips (`حرقان البول` · `إفرازات` · `HIV` · `HPV` · `الزهري`).
   - Review status line: *«محتوى تثقيفي — قيد المراجعة الطبية · آخر إعداد: ديسمبر 2026»*
2. **Lucide 3-Column Icon Grid — «من أين تبدأ؟» (brief §5):**
   - 9 soft `rounded-2xl` tiles in a 3-column grid, `Lucide` icons `24px`, `strokeWidth={2}`, `currentColor` (urgent tile uses `--urgent-text` / `--urgent-soft`):
     المقدمة · الوقاية · الفحوصات · العدوى · التطعيم · الصحة الجنسية · الطوارئ · التواصل · المراجع.
3. **Intent Quick-Cards (4 Soft Cards):**
   - **تعرض محتمل خلال 72 ساعة؟** (urgent rose card) → `/urgent`
   - **أبحث عن معلومة عن عدوى أو عرض** → `/guide`
   - **أريد فهم الفحوصات وفترة النافذة** → `/testing`
   - **الوقاية واللقاحات وPrEP/PEP** → `/prevention`
4. **Free & Confidential Services Card:**
   - Three pills: `تحليل مجاني` | `حزمة وقائية مجانية` | `استشارة سرية`
   - Reassurance text: *"كل الخدمات مجانية بالكامل وبسرية تامة دون مشاركة بياناتك."*
   - Two clear action buttons: **تواصل عبر واتساب** (`wa.me`) and **تواصل عبر X** (`@XErinW1`).
5. **Explore by Category (4 Soft Tiles with category-color bar):**
   - `مفاهيم أساسية` | `عدوى فيروسية` | `عدوى بكتيرية` | `عدوى طفيلية وجلدية` → navigates to `/guide?category=...`.
6. **Gentle Medical Disclaimer Card** (soft amber note) + **Founder Short Preview** linking to `/about`.

### 10.2 Guide Page (`/guide`) & Topic Detail Page (`/guide/:slug`)
- **Full Scrollable `/guide`:**
  - Desktop: 2-column layout (`GuideTocSidebar` sticky + reading stream).
  - Mobile: `MobileSectionStrip` + `GuideTocSheet` button.
  - Top **Category Filter Chips** (`الكل` / `مفاهيم أساسية` / `عدوى فيروسية` / `عدوى بكتيرية` / `طفيلية وجلدية`).
  - Optional collapsible **Non-Diagnostic Symptom Filter Chips** (`حرقان البول`، `إفرازات`، `قرح / بثور`، `طفح جلدي`، `ألم`، `بلا أعراض`) with clear inline reminder: *"تُستخدم هذه الفلاتر للوصول السريع للمعلومات فقط، ولا تُعد تشخيصاً."*
  - Each article renders cleanly using structured UI blocks rather than dense walls of text:
    - Badge tag (`HIV`, `HBV`, `Syphilis`, etc.) + category pill
    - Plain-language summary
    - Subsections with clear icons (`طرق الانتقال`، `لا ينتقل عبر`، `الأعراض المحتملة`، `التشخيص/الفحص`، `الوقاية والعلاج`)
    - Styled `<Callout type="note">` / `<Callout type="info">` / `<Callout type="urgent">`
    - Action button: `قراءة في صفحة مستقلة` (`/guide/:slug`) + `نسخ الرابط`
- **Focused `/guide/:slug`:**
  - Same sidebar on desktop, calm single-topic reading flow, breadcrumbs, estimated reading time, Prev/Next topic cards at the bottom, and contextual discreet support banner.

### 10.3 Testing & Window Period (`/testing`)
- Structured visual **HIV Window Period Timeline / Comparison Cards** using **only exact figures from `index.html`**:
  - **اختبار الحمض النووي (`NAT`):** عادة خلال `10–33` يوماً
  - **اختبار المستضد/الأجسام المضادة المخبري من الوريد:** خلال `18–45` يوماً
  - **الاختبارات السريعة والمنزلية:** تختلف وقد تحتاج حتى `90` يوماً
  - Clear bar visualization scaling proportionally to 90 days (accessible text labels always visible!).
- Overview cards for testing methods (`تحاليل الدم`، `اختبارات NAAT`، `مسحة مباشرة من قرحة/فقاعة`، `إعادة الفحص`).
- Prominent `<Callout type="note">`: early negative result does not always rule out infection; follow provider guidance.
- Direct CTA: **اطلب تحليلاً مجانياً عبر واتساب**.

### 10.4 Prevention (`/prevention`)
- Grid of structured prevention pillars directly from `index.html`:
  1. الحواجز والواقي الذكري (مع توضيح حدودها مع التلامس الجلدي).
  2. اللقاحات (`HBV` و`HPV` — مع توضيح أن `HPV` لا يعالج عدوى قائمة).
  3. **`PrEP`** (نظم يومية ونظم محددة؛ تنبيه واضح أن نظام `2-1-1` ليس مناسباً للجميع دون مشورة مختص).
  4. **`PEP`** (طارئ خلال 72 ساعة، دورة عادة 28 يوماً).
  5. **`U=U`** card (حمل فيروسي غير قابل للكشف مع العلاج المنتظم = لا انتقال جنسي).
  6. عدم مشاركة الإبر والأدوات الحادة وسلامة التعقيم.
  7. الفحص والحوار مع الشريك دون لوم أو وصم.

### 10.5 Urgent Help (`/urgent`)
- Calm, clear, scannable priority split:
  - **Tier 1 — عاجل: اذهب فوراً** (`urgent` soft crimson card with exact 5 bullet items from `index.html`, highlighting 72h PEP and recent sexual assault care).
  - **Tier 2 — احجز تقييماً قريباً** (`note` soft amber card with exact 6 bullet items from `index.html`).
  - Reassurance `<Callout type="info">`: لا تنتظر ظهور الأعراض لإجراء الفحص إذا كان هناك تعرض يستدعي ذلك.
  - Clear contact actions (WhatsApp, phone `01155890128`, X `@XErinW1`).

### 10.6 Contact Page (`/contact`)
- **Zero backend forms** collecting sensitive personal/medical info! (Huge privacy advantage.)
- Instead, provide an interactive **Privacy-Friendly WhatsApp Message Builder**:
  - User selects a service pill (`تحليل مجاني` | `حزمة وقائية مجانية` | `استشارة سرية` | `سؤال عام`)
  - Optionally adds a simple non-sensitive preview message
  - Button opens `https://wa.me/201155890128?text=...` in a new tab with `rel="noopener noreferrer"`
  - Note: *"لا تُحفظ رسالتك على هذا الموقع أبداً."*
- Direct cards for **الاتصال الهاتفي** (`01155890128`) and **منصة X** (`@XErinW1`).
- Privacy promise block explaining confidentiality.

### 10.7 About Us (`/about`)
- Warm founder letter from **علي همام** (exact text from `#intro`).
- Mission & Values grid (`المعلومة العلمية المبسطة`، `السرية والخصوصية التامة`، `المجانية الكاملة`، `مناهضة الوصم والتخويف`، `الأمان والاحترام`).
- Medical Review Transparency section (status: قيد المراجعة الطبية، آخر إعداد: ديسمبر 2026, requirement for specialist physician review especially for Egypt service availability).

### 10.8 Sources (`/sources`)
- All **12 exact URLs** from `index.html`, grouped clearly under:
  - **منظمة الصحة العالمية (WHO)** — 2 references (STIs, Syphilis)
  - **مراكز السيطرة على الأمراض والوقاية منها (CDC)** — 10 references (HIV testing, PEP, Chlamydia, Gonorrhea, Herpes, HPV, Hepatitis B symptoms, Viral hepatitis & sexual activity, Trichomoniasis, Mycoplasma genitalium)
- Each link opens in a new tab with `rel="noopener noreferrer"` and displays `ExternalLink` icon + note about verifying/updating links and adding per-chapter review dates before final publication.

---

## 11. Complete Content Preservation Checklist (From Original `index.html`)

The implementing AI **must** migrate all 18 sections with zero omissions:

1. `intro` — مقدمة (علي همام، مؤسس مبادرة ميريت + تنبيه عدم التشخيص الذاتي)
2. `sexual-health` — ما الصحة الجنسية؟ (تعريف WHO + 4 نقاط عملية)
3. `sti-std` — عدوى أم مرض؟ (`STI` vs `STD`)
4. `hiv` — فيروس نقص المناعة البشرية (`HIV` — `CD4`, `AIDS`, التاريخ، طرق الانتقال، ما لا ينقل الفيروس، الأعراض، فترة النافذة `NAT 10–33` / `18–45` / `حتى 90`، `PrEP` و`2-1-1`، `PEP` `72 ساعة` / `28 يوماً`، `U=U`)
5. `hbv` — التهاب الكبد الفيروسي B (`HBV` — `HBsAg`, `anti-HBc`, `anti-HBs`, اللقاح)
6. `hcv` — التهاب الكبد الفيروسي C (`HCV` — `Anti-HCV`, `HCV RNA`, علاج >95%، لا يوجد لقاح)
7. `syphilis` — الزهري (`Syphilis` — `Treponema pallidum`, 4 مراحل، العين/الأذن/الأعصاب، `RPR`/`VDRL`, البنسلين)
8. `hpv` — فيروس الورم الحليمي البشري (`HPV` — الثآليل، التغيرات الخلوية، `Gardasil 9`)
9. `herpes` — الهربس البسيط (`HSV-1 / HSV-2` — `acyclovir`, `valacyclovir`)
10. `chlamydia` — الكلاميديا (`Chlamydia trachomatis` — نساء/رجال/مستقيم/حلق، `NAAT`)
11. `gonorrhea` — السيلان (`Neisseria gonorrhoeae` — نساء/رجال/مستقيم/حلق، مقاومة المضادات، `NAAT`)
12. `trich` — التريكوموناس (`Trichomonas vaginalis` — نساء/رجال، علاج مضاد للطفيليات)
13. `mgen` — الميكوبلازما التناسلية (`Mycoplasma genitalium` — اختبار جزيئي، مقاومة المضادات)
14. `other` — عدوى أخرى (قمل العانة، الجرب، المليساء المعدية، القرحة اللينة و`LGV`)
15. `testing` — الفحص وفترة النافذة
16. `prevention` — الوقاية وتقليل احتمالات انتقال العدوى
17. `urgent` — متى يجب طلب المساعدة الطبية؟ (عاجل + احجز تقييماً قريباً)
18. `sources` — المراجع الطبية (12 رابطاً كاملاً)

---

## 12. Accessibility, Privacy, Performance & Deployment

### 12.1 Accessibility Checklist
- First focusable element: RTL Skip-to-Content link (`تخطَّ إلى المحتوى الرئيسي`).
- Exactly one semantic `<h1>` per page; clean heading hierarchy (`h1` → `h2` → `h3`).
- Landmarks: `<header>`, `<nav aria-label="...">`, `<main>`, `<aside aria-label="فهرس الدليل">`, `<footer>`.
- Scroll-spy links set `aria-current="true"`; route tabs set `aria-current="page"`.
- Modals & drawers (`SearchModal`, `MobileNavDrawer`, `GuideTocSheet`) support `Esc` to close, focus trapping, and restoring focus on close.
- Minimum `44×44px` interactive touch targets on mobile.
- Respect `prefers-reduced-motion: reduce` for scrolling, progress transitions, and drawer animations.
- `scroll-margin-top` calculated dynamically so anchored headings never hide beneath sticky bars.

### 12.2 Privacy Best Practices
- **Zero third-party trackers, analytics pixels, or ad scripts** (essential for user trust on a sexual health platform).
- **Zero server-side form submission** of health symptoms or contact details.
- **`localStorage`** stores only `merit-theme` (and optional sidebar collapsed state). **`sessionStorage`** stores only PEP bar dismissal.
- **Optional Quick Exit Button** (`خروج سريع`): Immediately navigates via `window.location.replace('https://www.google.com')` for users browsing in non-private environments. Keep it discreet and unobtrusive (tooltip + icon in header/drawer).

### 12.3 Performance & SEO
- Route-level code splitting via `React.lazy()` + `<Suspense>` with a clean calm loading skeleton.
- Preconnect to Google Fonts and use `display=swap`.
- `usePageMeta` sets unique Arabic `<title>` (`{Page} | مبادرة ميريت`) and `<meta name="description">` per route.
- Open Graph tags in `index.html` (`og:locale="ar_EG"`, `og:type="website"`, `og:title`, `og:description`).
- Add `public/_redirects` (`/* /index.html 200`) for Netlify/Cloudflare Pages, and document Vercel rewrite (`vercel.json`) if deployed on Vercel.

---

## 13. Suggested Implementation Order (Step-by-Step for the Implementing AI)

1. **Scaffold Project:** Initialize React + Vite + TypeScript (preserving the original `index.html` as backup e.g. `legacy/index.legacy.html` until migration is verified), install `react-router-dom`, `lucide-react`, and Tailwind CSS.
2. **Design Tokens, Fonts & Anti-FOUC Theme:** Set up `index.html` (`lang="ar" dir="rtl"`, `Tajawal` + `Reem Kufi` + `IBM Plex Sans`, anti-FOUC inline script), `globals.css` (friendly teal Light/Dark tokens, soft rounded surfaces, `--shadow`), and `useTheme.tsx`.
3. **Config & Complete Content Migration:** Create `siteConfig.ts`, `types.ts`, `guideSections.ts` (all 18 sections verbatim from legacy HTML), `testingData.ts`, `sources.ts` (all 12 URLs), and `searchSynonyms.ts`.
4. **Core Utilities & Hooks:** Build `normalizeArabic.ts`, `useSearch.ts`, `useScrollSpy.ts`, `usePageMeta.ts`, `useBodyScrollLock.ts`, and `whatsapp.ts`.
5. **Layout & Navigation Shell:** Build `BrandLogo`, `PepUrgentBar`, `Navbar` (mobile sticky icons + desktop sticky scrollable tabs without فهرس), `MobileSectionStrip`, `MobileNavDrawer`, `ThemeToggle`, `QuickExitButton`, `Footer`, and collision-free `FloatingActions`.
6. **Search Modal & Friendly فهرس:** Build `SearchModal` (`Ctrl+K` / `/` + Arabic normalization + highlight) and `GuideTocSidebar` (desktop sticky, scrollable, categorized, collapsible, filterable, scroll-spy) + `GuideTocSheet` (mobile bottom sheet).
7. **Reusable Content Components:** Build `Callout`, `GuideCard`, `TransmissionGrid`, `SymptomChips`, `ReadingProgress`, `Breadcrumb`, and `IconBadge`.
8. **Build All Pages & Routes:** Wire up `/`, `/guide`, `/guide/:slug`, `/testing`, `/prevention`, `/urgent`, `/sources`, `/about`, `/contact`, `/privacy`, and `*` (404) with `React.lazy`.
9. **QA & Verification Pass** (see Section 14).

---

## 14. Verification & Acceptance Criteria

Before declaring the build complete, verify every item below:

- [ ] `npm run build` and TypeScript type-check (`tsc --noEmit`) pass with **0 errors**.
- [ ] Every single section (all 18), exact timeframe (`10–33`, `18–45`, `90`, `72`, `28`), disclaimer, founder note, phone (`01155890128`), X handle (`@XErinW1`), and all 12 WHO/CDC URLs are present and accurate.
- [ ] **No FOUC** when refreshing in Dark Mode; toggling Light/Dark/System persists cleanly in `localStorage` and syncs across tabs.
- [ ] **Mobile (`360px` & `390px`):** Sticky top navbar shows Merit logo, About Us, Contact Us, Search, Theme toggle, Menu; horizontal scrollable quick-scroll section strip works smoothly with zero body horizontal overflow; `GuideTocSheet` opens/filters/scrolls/closes cleanly.
- [ ] **Tablet (`768px`) & Laptop (`1024px`):** Top navbar stays sticky and scrollable without ugly multi-row wrapping or overflow glitches; no elements overlap.
- [ ] **Desktop (`1280px` & `1440px`):** Top navbar stays clean (NO 18-item فهرس stuffed inside); `GuideTocSidebar` sits sticky on the right (RTL start), scrolls independently, highlights active section, filters live, and collapses smoothly; floating WhatsApp/Back-to-Top sit cleanly on the bottom-left (RTL end) with zero overlap.
- [ ] **Arabic Search:** Typing with/without diacritics, `أ/إ/آ/ا`, `ى/ي`, `ة/ه`, English acronyms (`HIV`, `HPV`, `Mgen`, `PEP`), and everyday terms (`حرقان البول`, `إفرازات`, `سفلس`, `سنط`) returns accurate highlighted results.
- [ ] **Accessibility:** Full keyboard navigation (`Tab`, `Esc`, `Ctrl+K`), visible focus rings, `aria-current`, `aria-live`, skip-to-content link, AA contrast verified in both Light & Dark modes.
