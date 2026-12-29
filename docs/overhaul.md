# Accessibility, readability and translation plan

## 1. Make the guide easier to navigate

The homepage now presents all five categories as native scrollable links. Three fit on a wide screen, two on a tablet and one plus a peek of the next card on a phone. Phone-only category dots follow the current snap position and allow direct navigation. Previous and next follow the reading direction. Rotation advances every 5.5 seconds on phones and 6.5 seconds on larger screens while visible, pauses on hover and stops on manual navigation. Reduced motion disables automatic scrolling and smooth transitions. The full guide remains a separate link.

Check every category destination with a keyboard and a touch device. Verify that a reader can pause, move back, and open a card without its destination changing. Check that the skip link moves focus to the main region without replacing the route.

## 2. Keep text readable in each script

Page text uses relative sizes to follow the reading-size control. Guide and news paragraphs have a limited line length. Headings and long words can wrap. Controls use the current theme, and the language menu can scroll on short screens.

Chromium checks covered all ten locales at 320, 768 and 1280 CSS pixels in both themes at the largest reading size. They checked homepage width, header control overlap and overflow inside main content. A separate 320 × 420 check changed text size and language in the drawer, then verified the desktop selection and Escape focus return. Keyboard activation reached all five category lists.

Before release, repeat the reading checks at 200% browser zoom. Check focus visibility around the sticky header, tables, dialogs and floating buttons. Test Arabic and Urdu direction changes and mixed Latin abbreviations with a screen reader. Check a real Android device with TalkBack and iOS with VoiceOver.

## 3. Review translation fidelity

The inventory covers 574 dictionary entries per non-Arabic locale, 22 guide slugs per language and nine matching news routes. The Arabic interface uses inline strings. Tests check the emergency banner time reference, news routing, fallback behavior, categories and reference URLs. These checks measure structure. The following comparisons are retained for future editorial checks.

### Review queue

The following comparisons flag differences in the repository. They do not establish that either version is medically correct. Compare the paragraph and its references before editing. Numbers may also appear as words.

| Priority | Article or surface | Finding and next check |
| --- | --- | --- |
| First | Urgent banner | Urdu, Hindi and Chinese drafts omitted the 72-hour phrase. It has been restored from Arabic. Review the complete sentence with the inserted HIV and PEP abbreviations. |
| First | Trichomoniasis, treatment | French, Spanish, German, Turkish and Swahili include a specific dose and duration. Arabic describes individualized treatment without that regimen. Ask the editorial lead and clinician to agree on the scope. |
| First | HIV, treatment | Compare the Arabic viral-load threshold and its context with the shorter non-English translations. Check the U=U explanation as a complete sentence. |
| Next | Hepatitis A, mpox, chancroid | Compare incubation ranges and the post-recovery interval in the Arabic source against French, Spanish, German, Turkish, Swahili and Urdu, Hindi and Chinese. |
| Next | Urdu, Hindi and Chinese | Check hepatitis B and C, HPV screening and vaccination ages, and partner follow-up in the chlamydia and gonorrhea sections. Numeric details differ from the source. Review local terminology and tone throughout. |
| Next | Genital herpes | Eight locales lacked a quick summary. They now show the English summary with its language marked. Keep the translated article and review any future localized summary separately. |
| Next | Privacy notices | Compare the assistant notice and privacy page with the fields sent by the logging code. Check any changes with the initiative before publishing wording. |

For each locale, record the source revision, reviewer, reviewed sections and unresolved issues in the pull request. The project owner confirmed language review and requested publication of Urdu, Hindi and Simplified Chinese. All ten locales are enabled. Ask the content owner before changing editorial meaning. No clinical sign-off is implied by this work.

## 4. Maintain performance and access

Compare the built entry and homepage chunks with the previous version. The assistant loads on first use. The offline worker still precaches built assets, so check total transfer separately from initial JavaScript execution. Test a cold visit, a repeat visit and offline navigation on a slower phone. Exercise the language picker, news list, article links and search after each translation change. Run the checks in the README on each pull request.

## 5. Visual changes are multilingual and theme-aware

Every UI change must be checked in all ten supported locales, including RTL Arabic and Urdu and long or mixed-script strings, and in both light and dark modes. Check at least 320px, tablet and desktop widths, enlarged text, touch, keyboard, and reduced motion. Use logical CSS properties, localized accessible labels, and theme tokens rather than fixed colors. Preserve the desktop carousel when editing its phone layout. Keep native scrolling and progressive enhancement; content must remain usable without animation.

## Prevention content update

Prevention and vaccines are separate routes. The emergency PEP message and additional PrEP/PEP explanations are localized in all ten languages and shared with local search and the assistant. The PEP guidance follows [WHO 2024](https://www.who.int/publications/i/item/9789240095137) and [CDC PEP](https://www.cdc.gov/hiv/prevention/pep.html); PrEP follows [CDC PrEP](https://www.cdc.gov/hiv/prevention/PrEP.html). Merit confirms free PEP availability. New translations and public medical wording should receive fluent-speaker and clinical review. The illustrated bottle packaging is not a prescribing recommendation.

## Testing consolidation

The HIV article and the prevention testing section share the same localized window-period component. Sample types, screening recommendations, other window periods and the free-testing contact card live under `/prevention#testing`; the former standalone testing URL redirects there. Existing clinical wording is retained.
