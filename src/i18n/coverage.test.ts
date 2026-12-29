import { describe, expect, it } from 'vitest';
import { CONTENT_AR, loadContent, withFallback } from './content';
import { READY_LANGS } from './availability';
import { LANGUAGES } from './languages';
import { loadStrings } from './strings';
import { newsForLanguage } from '../pages/NewsPage';
import { NEWS_ARTICLES } from '../data/news';
import { NEWS_ARTICLES_EN } from './content/en/news';

describe('language coverage', () => {
  it('offers all ten languages in production', () => {
    expect([...READY_LANGS].sort()).toEqual(['ar', 'de', 'en', 'es', 'fr', 'hi', 'sw', 'tr', 'ur', 'zh']);
  });

  it('keeps the same news routes in Arabic and English', () => {
    expect(NEWS_ARTICLES_EN.map(a => a.slug).sort()).toEqual(NEWS_ARTICLES.map(a => a.slug).sort());
  });

  for (const { code } of LANGUAGES) {
    it(`resolves news and guide content for ${code}`, async () => {
      const news = newsForLanguage(code);
      expect(news.articles).toBe(code === 'ar' ? NEWS_ARTICLES : NEWS_ARTICLES_EN);
      expect(news.isFallback).toBe(!['ar', 'en'].includes(code));
      if (code === 'ar') return;

      const dict = await loadStrings(code);
      expect(dict['pep.titleBefore'] + dict['pep.titleAfter']).toContain('72');
      const bundle = await loadContent(code);
      expect(bundle.guideSections.map(s => s.slug)).toEqual(CONTENT_AR.guideSections.map(s => s.slug));
      expect(Object.values(bundle.sectionFallbacks ?? {})).not.toContain('ar');
      expect(Object.values(bundle.summaryFallbacks ?? {})).not.toContain('ar');
      for (const section of bundle.guideSections) {
        expect(section.category).toBe(CONTENT_AR.guideMap[section.slug].category);
      }
      for (const source of bundle.sources) {
        expect(source.url).toBe(CONTENT_AR.sourceMap[source.id].url);
      }
    });
  }

  it('fills only missing sections and summaries from English', async () => {
    const fr = await loadContent('fr');
    const en = await loadContent('en');
    const result = await withFallback({
      ...fr,
      guideSections: fr.guideSections.filter(s => s.slug !== 'hiv'),
      quickSummaries: {},
    }, 'fr');
    expect(result.guideMap.hiv).toBe(en.guideMap.hiv);
    expect(result.sectionFallbacks).toEqual({ hiv: 'en' });
    expect(result.guideMap.intro.title).toBe(fr.guideMap.intro.title);
    expect(result.quickSummaries.hiv).toBe(en.quickSummaries.hiv);
    expect(result.summaryFallbacks?.hiv).toBe('en');
  });
});
