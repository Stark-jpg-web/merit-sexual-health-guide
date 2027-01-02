import { it, expect } from 'vitest';
import { loadContent } from './content';
import { LANGUAGES } from './languages';
import { newsForLanguage } from '../pages/NewsPage';
import { hasArticleAddressVariant, articleAddress } from './articleAddress';
import { PRONOUN_OPTIONS, formOf } from './pronouns';

it('inventories article body coverage by locale and stable block position', async () => {
  const rows: { locale: string; slug: string; block: string; status: string }[] = [];
  const seen = new Set<string>();
  for (const {code} of LANGUAGES) {
    const bundle = await loadContent(code);
    const add = (locale: typeof code, slug: string, block: string, text: string) => {
      const id = [locale, slug, block].join(',');
      if (seen.has(id)) return;
      seen.add(id);
      rows.push({ locale, slug, block, status: hasArticleAddressVariant(text, locale) ? 'variant-draft' : 'unreviewed' });
      for (const option of [...PRONOUN_OPTIONS, null]) expect(articleAddress(text, locale, formOf(option))).toBeTruthy();
    };
    for (const section of bundle.guideSections) {
      const locale = bundle.sectionFallbacks?.[section.slug] ?? code;
      section.paragraphs?.forEach((text,i) => add(locale,section.slug,`paragraph.${i}`,text));
      section.subsections?.forEach((sub,i) => {
        sub.paragraphs?.forEach((text,j) => add(locale,section.slug,`section.${i}.paragraph.${j}`,text));
        sub.bullets?.forEach((text,j) => add(locale,section.slug,`section.${i}.bullet.${j}`,text));
        if (sub.note) add(locale,section.slug,`section.${i}.note`,sub.note.text);
      });
      if (section.callout) add(locale,section.slug,'callout',section.callout.text);
    }
    const sourceLocale = code === 'ar' ? 'ar' : 'en';
    for (const item of newsForLanguage(code).articles) {
      item.body.forEach((text,i) => add(sourceLocale,`news/${item.slug}`,`paragraph.${i}`,text));
      item.bullets?.forEach((text,i) => add(sourceLocale,`news/${item.slug}`,`bullet.${i}`,text));
      add(sourceLocale,`news/${item.slug}`,'context',item.egyptBox);
    }
  }
  const variants = rows.filter(row => row.status === 'variant-draft').length;
  expect(variants).toBeGreaterThan(0);
  console.log(`Article body inventory: ${rows.length} actual-locale blocks; ${variants} authored variants; ${rows.length - variants} awaiting editorial classification.`);
});
