import { describe, expect, it } from 'vitest';
import {
  arabicObjectPronoun,
  formOf,
  isPronounOption,
  pickVariant,
  variantKey,
} from './pronouns';

describe('pronouns site-wide', () => {
  it('maps choices to grammatical forms', () => {
    expect(formOf('she/her')).toBe('feminine');
    expect(formOf('she/they')).toBe('feminine');
    expect(formOf('he/him')).toBe('masculine');
    expect(formOf('he/they')).toBe('masculine');
    expect(formOf('they/them')).toBe('neutral');
    expect(formOf('any')).toBe('any');
    expect(formOf('name-only')).toBe('name-only');
    expect(formOf(null)).toBe('neutral');
  });

  it('gives Arabic object pronouns لها/له/لهن/لهم', () => {
    expect(arabicObjectPronoun('she/her')).toBe('لها');
    expect(arabicObjectPronoun('he/him')).toBe('له');
    expect(arabicObjectPronoun('they/them')).toBe('لهم');
    expect(arabicObjectPronoun(null)).toBe('لهن/لهم');
  });

  it('builds variant keys and picks Arabic fallbacks', () => {
    expect(variantKey('assistant.greeting', 'feminine')).toBe('assistant.greetingFeminine');
    expect(variantKey('assistant.greeting', 'masculine')).toBe('assistant.greetingMasculine');
    expect(variantKey('assistant.greeting', 'any')).toBe('assistant.greetingNeutral');
    const variants = { feminine: 'أهلاً بيكي', masculine: 'أهلاً بيك', neutral: 'أهلاً وسهلاً' };
    expect(pickVariant('feminine', variants)).toBe('أهلاً بيكي');
    expect(pickVariant('name-only', variants)).toBe('أهلاً وسهلاً');
  });

  it('validates stored choices', () => {
    expect(isPronounOption('she/her')).toBe(true);
    expect(isPronounOption('bogus')).toBe(false);
    expect(isPronounOption(null)).toBe(false);
  });
});
