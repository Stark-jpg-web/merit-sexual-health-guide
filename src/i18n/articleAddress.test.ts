import { describe, expect, it } from 'vitest';
import { articleAddress, hasArticleAddressVariant } from './articleAddress';
import { identityStory } from './identityStory';
import { LANGUAGES } from './languages';
import { loadContent } from './content';
import { formOf, PRONOUN_OPTIONS } from './pronouns';

describe('article body address', () => {
  const sample = 'ولو محتاج مساعدة أو ترشيح دكتور متفهم، تواصل مع ميريت على واتساب وهنساعدك بسرية.';
  it('uses the selected grammatical form and a neutral fallback', () => {
    expect(articleAddress(sample, 'ar', formOf('she/her'))).toContain('محتاجة');
    expect(articleAddress(sample, 'ar', formOf('he/they'))).toBe(sample);
    expect(articleAddress(sample, 'ar', formOf('they/them'))).toContain('للمساعدة');
    expect(articleAddress(sample, 'ar', formOf('name-only'))).toBe(articleAddress(sample, 'ar', formOf(null)));
    expect(articleAddress(sample, 'en', formOf('she/her'))).toBe(sample);
  });
  for (const { code } of LANGUAGES) {
    it(`preserves canonical content and renders every choice for ${code}`, async () => {
      expect(identityStory[code].every(Boolean)).toBe(true);
      const bundle = await loadContent(code);
      const before = JSON.stringify(bundle.guideSections);
      for (const section of bundle.guideSections) {
        const blocks = [...(section.paragraphs ?? []), ...(section.subsections ?? []).flatMap(s => [...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.note ? [s.note.text] : [])]), ...(section.callout ? [section.callout.text] : [])];
        const locale = bundle.sectionFallbacks?.[section.slug] ?? code;
        for (const block of blocks) for (const choice of [...PRONOUN_OPTIONS, null]) {
          const result = articleAddress(block, locale, formOf(choice));
          expect(result).toBeTruthy();
          if (!hasArticleAddressVariant(block, locale)) expect(result).toBe(block);
        }
      }
      expect(JSON.stringify(bundle.guideSections)).toBe(before);
    });
  }
});
