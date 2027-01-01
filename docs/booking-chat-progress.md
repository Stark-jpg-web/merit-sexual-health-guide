# Booking and Ask Merit progress

Local branch: fix/booking-chat-flow. Baseline: cached upstream/main 74d38fc. No remote changes or deployment.

Priority order: booking, chat, privacy, final verification.

Implemented
- Shared booking form for page and assistant, avoiding the previous unstable inline input wrappers.
- Reached-step navigation with prerequisite validation.
- Clear service names instead of service indices; weekly grid replaced by availability summaries.
- Month/year calendar navigation across the supported date window, with two-visit coverage filtering.
- Unicode names, localized digits, phone formats, age, known service IDs, genuine dates, Cairo date/time, 15-minute increments and distinct visits validated.
- Explicit final submission and editable validation errors, including error associations.
- Handoff hides step controls and provides internal links plus a WhatsApp recovery link.
- Booking-manager notice in all ten locales, retaining the third-party platform explanation.
- Greeting/check-in variants, mixed greeting/question handling, direct clarification choices and ordinal replies.
- Unrelated canned article suggestions removed. Search and human-contact exits retained.
- Contact-like and reservation messages skipped by the assistant logger.
- Existing repository portrait restored for favicon, Apple icon and application icons.
- Contact and Sources long-link wrapping.

Operational checks still required
- The reservation-manager-only wording is the owner-supplied access policy. WhatsApp permissions and linked devices cannot be verified from this repository.
- Google Apps Script receipt and spreadsheet contents remain unverified.
- Translations added in this change need fluent-speaker review.
- Matching remains deterministic. No model API was added. The held-out dataset is synthetic and does not establish clinical accuracy.
- Two held-out top-three misses remain for a generic Mycoplasma introduction question and a generic Merit services question.
- The production application still emits its existing large-chunk warning.
- No real reservations were submitted in tests.

Verification
- Browser booking navigation: 1→2→3→1→3 and 3→2→3, then mocked final handoff.
- 60 layout cases: ten languages × two themes × 320/768/1280px with largest font setting, reduced motion and a touch-capable browser.
- Browser logging blocked and WhatsApp opening mocked.
- Full checks and final results recorded at completion below.


Final verification
- TypeScript, translation parity (100%), production build and git diff checks passed.
- Full suite: 154 tests passed across ten files.
- Final focused suite: 35 tests passed after the greeting-order refinement.
- Final browser run passed 60 layouts, backward/forward booking navigation, mocked handoff, check-in reply, continuous typing in embedded booking and a successful request for the repository favicon.
- No changes were pushed. A local commit contains this implementation.

Age and name refinement
- Minimum age is now 17. Numeric names and names with fewer than two letters have separate localized errors. Combining marks and punctuation do not count as additional letters.
- Verified 36 booking tests, TypeScript, translation parity, production build, git diff and 20 browser cases covering all locales in both themes at 320px with enlarged text.

Calendar service labels
- Available dates now list the selected services offered on that date below the day number, with matching accessible labels.
- Long labels wrap within seven calendar columns.
- Arabic and English only, as requested. No translation files changed.
- Verified 36 booking tests, typecheck, translation parity, production build and twelve Arabic/English viewport/theme cases, including a dermatology plus PrEP split visit.

Themed appointment times
- Owner confirmed working hours: Sunday–Thursday, 15:00–21:00 in Cairo.
- Shared slot configuration offers 24 quarter-hour starts on a full working day, from 15:00 through 20:45. Closing time is exclusive.
- Replaced native time inputs in both booking entry points with a theme-aware, keyboard-operable expandable slot grid. Selected times close the grid and restore focus. Escape also closes it.
- Picker and final validator use the same slot list. Past dates, closed days, elapsed starts, off-grid values and out-of-hours times cannot be submitted.
- Invalid second dates and times clear when the first date changes. Time errors clear after a valid selection.
- Added Arabic and English labels only. The translation checker reports five new keys missing from each of the other eight languages, intentionally left for the owner's translation agent.
- TypeScript and production build passed. 41 focused tests passed. Browser checks covered four complete two-visit handoffs and twelve layout/theme cases in Arabic/English, including largest text and Escape.

Visit order refinement
- Appointment 1 and appointment 2 are selection labels, not chronological restrictions.
- Both dates may be chosen in either order within the valid booking window. They must remain distinct and together cover all selected services.
- An earlier second date now remains selected when it is still valid after a first-date edit.
- Verified the exact January 13 / January 3 example through mocked submission in Arabic and English, both themes, with twelve viewport checks. All 44 focused tests, TypeScript, build and diff checks passed.

Service summary emphasis
- Selected service names are highlighted with theme-aware teal badges, separate from their weekday text.
- Arabic/English, both themes and three widths checked (twelve cases). TypeScript, production build, forty booking tests and diff checks passed.

Upstream pull and merge
- Pulled upstream/main at 55f61ae and retained the local booking, chat, schedule, icons and service emphasis.
- Imported upstream's optional Telegram confirmation, its configured endpoint, backend script and translations. Existing translated values were preserved on overlapping keys. No new translations were authored in the merge.
- Shared booking creates the Telegram payload after successful validation and retains local handoff navigation.
- Earlier frontend-only descriptions in this progress history predate Telegram integration. Optional Telegram confirmation sends booking details to the configured backend; see booking-setup.md.
- Verified TypeScript, 190 automated tests, production build and twelve mocked booking/browser layouts with external requests blocked. No live Telegram code or production storage was tested.

Telegram local-development repair
- Selecting Telegram now uses OTP as the primary flow and does not open WhatsApp. Submit/status labels match the selected channel. A WhatsApp fallback remains an explicit link.
- Replaced the startup boolean with a shared promise and per-effect subscription, fixing React StrictMode cleanup leaving the component stuck in its starting state.
- Added explicit retry after startup failure and showed Telegram storage disclosure before Telegram submission.
- OTP copy describes Telegram account verification, not verification of a separately typed phone number.
- A read-only health GET reported ok=true, bot token set, bot username Merithealthchatbot and sheet set. No live reservation or OTP was sent.
- Arabic/English browser tests ran on the actual Vite development server with StrictMode. They checked one start request per mount, startup failure/retry, bot deep link, wrong/correct OTP, no automatic WhatsApp opening and narrow-screen layout. All passed.
- Final checks: TypeScript, all 190 tests, production build and diff validation passed.

Guide index full-text search
- Desktop index and mobile/tablet sheet share a memoized index of active-language article content.
- Searches include titles, keywords, summaries, paragraphs, transmission lists, subsections, bullets, tables, callouts and test-copy labels/values. Technical source IDs are not indexed as body text.
- Arabic normalization is preserved. Every query word must occur somewhere in the indexed article.
- Placeholder and accessible search labels updated in Arabic and English only.
- Twelve dedicated tests cover body-only matches, nested fields, normalization and unrelated content. Twelve browser cases verified actual article-body matches on desktop, tablet and mobile, both themes and Arabic/English.
- Final checks: all 202 tests, TypeScript, production build and diff validation passed.

Published-site deployment repair
- Confirmed upstream main 626df78 contains the booking fixes, but GitHub Actions run 53065023140 failed in build:app because ten English booking labels were missing from the eight deferred locales. Deployment was skipped, leaving the older published build.
- Added an exact pending-translation manifest and matching runtime English fallback, without editing the deferred language dictionaries.
- Kept validation failures for unrelated missing/empty translations and missing articles. Strict mode still rejects pending translations.
- Added regression verification of that gate and made the Pages entry-copy command portable across Windows and Linux.
- The exact npm run build:app command now passes locally. Publication still requires the deployment repair to be merged and the Pages workflow to complete.
- Verified 204 passing tests, the translation-gate regression script, TypeScript and the actual Pages build. A browser check confirmed English fallback labels in the built French booking view.

Publication follow-up
- PR #118 opened after explicit owner approval.
- The CLI token cannot modify workflow files. The translation-gate regression guard now runs inside build:app instead, leaving the upstream workflow unchanged.
- Re-ran the exact Pages build successfully after that adjustment.
