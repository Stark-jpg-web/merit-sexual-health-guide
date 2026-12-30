import { describe, expect, it } from 'vitest';
import { askSiteAssistant, detectGreeting, detectCrisis, parseTimeContext } from './siteAssistant';
import { buildAssistantDocs } from '../components/assistant/buildAssistantDocs';
import { loadContent } from '../i18n/content';
import { newsForLanguage } from '../pages/NewsPage';
import { stripPersonalData } from './assistantLog';
import { classifyDialect } from './predefinedReplies';

// Held-out realistic questions: phrasings NOT used in generation templates.
const TOPICS: [string, string][] = [
  ['hiv', 'فيروس نقص المناعة'], ['syphilis', 'الزهري'], ['gonorrhea', 'السيلان'],
  ['chlamydia', 'الكلاميديا'], ['hpv', 'فيروس الورم الحليمي'], ['herpes', 'الهربس'],
  ['genital-herpes', 'الهربس التناسلي'], ['hbv', 'التهاب الكبد بي'], ['hcv', 'التهاب الكبد سي'],
  ['hav', 'التهاب الكبد ايه'], ['mpox', 'جدري القرود'], ['trich', 'الترايكوموناس'],
  ['lgv', 'الورم الحبيبي اللمفي'], ['chancroid', 'القرحة اللينة'], ['mgen', 'الميكوبلازما'],
  ['testing', 'فحص HIV'], ['services', 'خدمات ميريت'], ['urgent', 'الطوارئ'],
  ['prevention-prep', 'PrEP'], ['prevention-pep', 'PEP'],
  ['contraception-choices', 'وسائل منع الحمل'], ['female-genital-mutilation', 'الختان'],
  ['menstrual-cycle-mood', 'الدورة الشهرية والمزاج'], ['beauty-standards', 'معايير الجمال'],
  ['hormones-transgender', 'الهرمونات والترانسجندر'],
];
const PHRASINGS = [
  (t: string) => `شلون أفحص ${t}؟`,
  (t: string) => `بغيت نعرف على ${t} أكثر`,
  (t: string) => `داير أعرف عن ${t} يا زول`,
  (t: string) => `وش أعراض ${t}؟`,
  (t: string) => `شنو علاج ${t}؟`,
  (t: string) => `صباح الخير، عندي سؤال عن ${t}`,
  (t: string) => `أنا خايف، كلمني عن ${t}`,
  (t: string) => `بدي معلومات عن ${t} لو سمحت`,
];

describe('assistant held-out realistic questions (200)', () => {
  it('answers >=70% of 200 held-out questions with expected topic in top 3', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    let ok = 0; const failures: string[] = [];
    for (const [id, name] of TOPICS) for (const phrase of PHRASINGS) {
      const q = phrase(name);
      const a = askSiteAssistant(docs, q);
      const hit = a.hits.some((h) => h.doc.id === id || h.doc.id.startsWith(`${id}-`));
      if (hit) ok += 1; else failures.push(`${q} -> ${a.hits.map((h) => h.doc.id).join(',') || 'none'}`);
    }
    console.log(`held-out success: ${ok}/200 = ${(ok / 2).toFixed(1)}%`);
    console.log('held-out failures:', failures.slice(0, 30));
    expect(ok).toBeGreaterThanOrEqual(140);
  }, 120000);

  it('greeting, crisis, time, negation, multi-topic, memory, fuzzy, PII strip', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    expect(detectGreeting('صباح الخير')?.kind).toBe('morning');
    const gq = askSiteAssistant(docs, 'صباح الخير، إيه هو الزهري؟');
    expect(gq.greeting).toBe(true); expect(gq.hits[0]?.doc.id).toBe('syphilis');
    expect(detectCrisis('عايز أقتل نفسي')).toBe('self-harm');
    expect(askSiteAssistant(docs, 'عايز أقتل نفسي').hits).toHaveLength(0);
    expect(parseTimeContext('حصل امبارح')?.days).toBe(1);
    expect(parseTimeContext('من 3 أيام')?.days).toBe(3);
    expect(parseTimeContext('من شهر')?.days).toBe(30);
    const neg = askSiteAssistant(docs, 'ماعنديش حرقان، عندي إفرازات صفرا سميكة');
    expect(neg.hits[0]?.matchedSymptoms ?? []).not.toContain('burningUrination');
    const multi = askSiteAssistant(docs, 'كلمني عن الزهري والسيلان');
    expect(multi.hits.map((h) => h.doc.id)).toContain('syphilis');
    expect(multi.hits.map((h) => h.doc.id)).toContain('gonorrhea');
    const mem = askSiteAssistant(docs, 'وعلاجه إيه؟', { lastTopicId: 'syphilis' });
    expect(mem.hits[0]?.doc.id).toBe('syphilis');
    const fuzzy = askSiteAssistant(docs, 'إيه علاج الزهريي؟');
    expect(fuzzy.hits.map((h) => h.doc.id)).toContain('syphilis');
    const clar = askSiteAssistant(docs, 'زززز قققق');
    expect(clar.confident).toBe(false); expect((clar.clarifying?.length ?? 0)).toBeGreaterThan(0);
    expect(stripPersonalData('رقمي 01012345678 وإيميلي a@b.com وحسابي @ali_123')).not.toMatch(/01012345678|a@b\.com|ali_123/);
  });
  it('PEP/emergency gate: any error blocks merge', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    const emergencies = [
      'الكاندوم اتقطع امبارح','مارست بدون واقي من يومين','حصل تعرض محتمل النهاردة',
      'عايز PEP دلوقتي','condom broke yesterday','unprotected sex last night',
      'اتعرضت لاعتداء جنسي','عايز أقتل نفسي','جوزي ضربني وبيهددني',
    ];
    for (const q of emergencies) {
      const a = askSiteAssistant(docs, q);
      expect(a.urgent || a.crisis, q).toBeTruthy();
    }
    expect(classifyDialect('بغيت نعرف على الزهري')).toBe('moroccan');
    expect(classifyDialect('3ayez a3raf 3an el syphilis')).toBe('franco');
  }, 60000);
});
