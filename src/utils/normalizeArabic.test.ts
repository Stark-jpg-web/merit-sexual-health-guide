import { describe, expect, it } from 'vitest';
import { buildSnippet, normalizeArabic } from './normalizeArabic';

describe('normalizeArabic', () => {
  it('returns an empty string for empty or whitespace-only input', () => {
    expect(normalizeArabic('')).toBe('');
    expect(normalizeArabic('   \t\n  ')).toBe('');
  });

  it('normalizes alef variants (أ، إ، آ، ٱ) to bare alef (ا)', () => {
    expect(normalizeArabic('أعراض')).toBe('اعراض');
    expect(normalizeArabic('إفرازات')).toBe('افرازات');
    expect(normalizeArabic('آلام')).toBe('الام');
    expect(normalizeArabic('ٱختبار')).toBe('اختبار');
    expect(normalizeArabic('أإآٱ')).toBe('اااا');
  });

  it('normalizes hamza on waw (ؤ) and hamza on yaa (ئ)', () => {
    expect(normalizeArabic('سؤال')).toBe('سوال');
    expect(normalizeArabic('مسؤول')).toBe('مسوول');
    expect(normalizeArabic('رئيسي')).toBe('رييسي');
    expect(normalizeArabic('دائماً')).toBe('دايما');
    expect(normalizeArabic('فئة')).toBe('فيه');
  });

  it('folds taa marbuta (ة) to haa (ه) by default and preserves it when disabled', () => {
    expect(normalizeArabic('عدوى منقولة جنسياً')).toBe('عدوي منقوله جنسيا');
    expect(normalizeArabic('صحة جنسية')).toBe('صحه جنسيه');
    expect(normalizeArabic('وقاية')).toBe('وقايه');

    expect(normalizeArabic('صحة جنسية', false)).toBe('صحة جنسية');
    expect(normalizeArabic('وقاية', false)).toBe('وقاية');
  });

  it('normalizes alef maqsura (ى) to yaa (ي)', () => {
    expect(normalizeArabic('عدوى')).toBe('عدوي');
    expect(normalizeArabic('مستشفى')).toBe('مستشفي');
    expect(normalizeArabic('على')).toBe('علي');
    expect(normalizeArabic('ى')).toBe('ي');
  });

  it('strips diacritics (tashkeel) and tatweel and collapses whitespace', () => {
    expect(normalizeArabic('اَلصِّحَّةُ   الْجِنْسِيَّةُ')).toBe('الصحه الجنسيه');
    expect(normalizeArabic('وِقَـــايَـــة')).toBe('وقايه');
  });

  it('lowercases Latin text alongside Arabic', () => {
    expect(normalizeArabic('  HIV  إيدز  PrEP ')).toBe('hiv ايدز prep');
  });
});

describe('buildSnippet', () => {
  it('returns a snippet centered on a normalized match', () => {
    const text = 'تظهر الأعراض أحياناً على شكل إفرازات أو حرقان عند التبول.';
    expect(buildSnippet(text, 'افرازات')).toContain('إفرازات');
  });

  it('returns an empty string for empty text', () => {
    expect(buildSnippet('', 'hiv')).toBe('');
  });
});
