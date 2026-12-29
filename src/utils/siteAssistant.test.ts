import { describe, expect, it } from 'vitest';
import { askSiteAssistant, isUrgentQuery, type AssistantDoc } from './siteAssistant';

const DOCS: AssistantDoc[] = [
  {
    id: 'prevention',
    title: 'الوقاية واللقاحات وPrEP وPEP',
    route: '/prevention',
    category: 'وقاية',
    keywords: 'واقي كوندوم تطعيم لقاح PrEP PEP بيب بريب 72 ساعة',
    passages: [
      {
        heading: 'الوقاية بعد التعرض PEP',
        text: 'إذا تعرضت لاحتمال انتقال HIV، فالوقاية بعد التعرض PEP فعالة إذا بدأت خلال 72 ساعة من التعرض، وكلما بدأت أبكر كان أفضل. يستمر العلاج عادة 28 يوماً.',
      },
      {
        heading: 'اللقاحات',
        text: 'تتوفر لقاحات للوقاية من فيروس بي (HBV) وفيروس الورم الحليمي HPV والتهاب الكبد A. اسأل عن أماكن التطعيم المتاحة.',
      },
    ],
  },
  {
    id: 'hiv',
    title: 'HIV (فيروس نقص المناعة)',
    route: '/guide/hiv',
    category: 'دليل الأمراض',
    keywords: 'hiv aids ايدز تحليل فحص نافذة window period',
    passages: [
      {
        heading: 'What is HIV?',
        text: 'HIV is a virus that attacks the immune system. With treatment, people living with HIV can live long and healthy lives.',
      },
      {
        heading: 'Testing and the window period',
        text: 'The window period for HIV testing depends on the test: a fourth-generation laboratory test can detect HIV from 14 days, while rapid tests may need up to 90 days.',
      },
      {
        heading: 'فترة النافذة',
        text: 'فترة النافذة هي المدة بين التعرض وموعد ظهور نتيجة تحليل HIV بشكل موثوق.',
      },
    ],
  },
  {
    id: 'conscription-exemption',
    title: 'الإعفاء من التجنيد للمتعايشين مع HIV',
    route: '/conscription-exemption',
    keywords: 'تجنيد إعفاء لجنة عليا غير لائق conscription exemption',
    passages: [
      {
        heading: 'الخطوات',
        text: 'يمكن للمتعايشين مع HIV طلب الإعفاء من التجنيد عبر اللجنة الطبية العليا، ويُمنح غير اللائق طبياً شهادة إعفاء.',
      },
    ],
  },
  {
    id: 'hbv',
    title: 'التهاب الكبد B (فيروس بي)',
    route: '/guide/hbv',
    category: 'دليل الأمراض',
    keywords: 'hbv hbsag كبد',
    passages: [
      {
        heading: 'الانتقال',
        text: 'ينتقل فيروس بي عبر الدم والسوائل الجنسية، وقد يسبب التهاباً مزمناً في الكبد.',
      },
    ],
  },
  {
    id: 'services',
    title: 'خدمات ميريت والتواصل',
    route: '/services',
    category: 'خدمات',
    keywords: 'خدمات أسيوط واتساب تواصل فحص استشارة موعد',
    passages: [
      {
        heading: 'خدماتنا في أسيوط',
        text: 'نقدم خدمات الفحص والاستشارة بسرية في أسيوط قرب المستشفى الجامعي. يمكنك التواصل معنا عبر واتساب لحجز موعد.',
      },
    ],
  },
];

describe('askSiteAssistant', () => {
  it('answers an Arabic PEP timing question with the prevention doc and flags urgency', () => {
    const answer = askSiteAssistant(
      DOCS,
      'تعرضت امبارح، آخد البيب بعد قد ايه؟ لازم أبدأ خلال 72 ساعة؟',
    );
    expect(answer.urgent).toBe(true);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('الوقاية بعد التعرض PEP');
    expect(answer.hits[0]?.excerpt).toContain('72 ساعة');
  });

  it('answers an Arabic conscription exemption question', () => {
    const answer = askSiteAssistant(DOCS, 'ازاي آخد إعفاء من التجنيد لو عندي HIV؟');
    expect(answer.urgent).toBe(false);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('conscription-exemption');
    expect(answer.hits[0]?.excerpt).toContain('الإعفاء من التجنيد');
  });

  it('answers an Arabic vaccine question from the vaccines passage of prevention', () => {
    const answer = askSiteAssistant(
      DOCS,
      'ايه اللقاحات المتاحة للوقاية من فيروس بي و HPV؟',
    );
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('اللقاحات');
    expect(answer.hits[0]?.excerpt).toContain('HPV');
  });

  it('answers an English HIV testing window period question', () => {
    const answer = askSiteAssistant(DOCS, 'How long is the HIV testing window period?');
    expect(answer.urgent).toBe(false);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
    expect(answer.hits[0]?.excerpt).toContain('window period');
    expect(answer.hits[0]?.excerpt).toContain('14 days');
  });

  it('answers an Arabic services question', () => {
    const answer = askSiteAssistant(DOCS, 'ايه الخدمات المتاحة في أسيوط؟');
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('services');
  });

  it('matches through diacritics and ة/ه variants', () => {
    const answer = askSiteAssistant(DOCS, 'مَا هِيَ فَتْرَةُ النَّافِذَةِ لِتَحْلِيلِ HIV؟');
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
    expect(answer.hits[0]?.excerpt).toContain('فترة النافذة');
  });

  it('matches through ى/ي variants and Arabic-Indic digits', () => {
    const services = askSiteAssistant(DOCS, 'فين المستشفي الجامعي في أسيوط؟');
    expect(services.hits[0]?.doc.id).toBe('services');

    const pep = askSiteAssistant(DOCS, 'ازاي اخد البيب خلال ٧٢ ساعه؟');
    expect(pep.urgent).toBe(true);
    expect(pep.hits[0]?.doc.id).toBe('prevention');
  });

  it('uses synonyms to reach a doc that never mentions the query term', () => {
    // سنط (genital warts) appears nowhere in the fixture; the synonym map
    // points it at prevention (HPV vaccine), and the excerpt should come
    // from the vaccines passage, not the PEP passage.
    const answer = askSiteAssistant(DOCS, 'عندي سنط');
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('اللقاحات');
    expect(answer.hits[0]?.excerpt).toContain('HPV');
  });

  it('returns no confident answer for gibberish or stopword-only queries', () => {
    const gibberish = askSiteAssistant(DOCS, 'زقزقة بلابل خرافية xyzzy plugh');
    expect(gibberish.confident).toBe(false);
    expect(gibberish.hits).toEqual([]);
    expect(gibberish.urgent).toBe(false);

    const stopwordsOnly = askSiteAssistant(DOCS, 'ايه ازاي فين؟');
    expect(stopwordsOnly.confident).toBe(false);
    expect(stopwordsOnly.hits).toEqual([]);

    const empty = askSiteAssistant(DOCS, '   ');
    expect(empty).toEqual({ urgent: false, hits: [], confident: false });
  });

  it('keeps a weak single passage match as an unconfident hit', () => {
    const answer = askSiteAssistant(DOCS, 'long');
    expect(answer.confident).toBe(false);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
  });

  it('returns at most 3 hits, deduped by doc id, sorted by score', () => {
    const answer = askSiteAssistant([...DOCS, DOCS[0], DOCS[1]], 'HIV تحليل فحص وقاية لقاح');
    expect(answer.hits.length).toBeLessThanOrEqual(3);
    const ids = answer.hits.map((hit) => hit.doc.id);
    expect(new Set(ids).size).toBe(ids.length);
    const scores = answer.hits.map((hit) => hit.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  it('only ever excerpts verbatim text from the source passages', () => {
    const queries = [
      'تعرضت امبارح، آخد البيب بعد قد ايه؟ لازم أبدأ خلال 72 ساعة؟',
      'ازاي آخد إعفاء من التجنيد لو عندي HIV؟',
      'ايه اللقاحات المتاحة للوقاية من فيروس بي و HPV؟',
      'How long is the HIV testing window period?',
      'ايه الخدمات المتاحة في أسيوط؟',
      'عندي سنط',
      'long',
    ];
    for (const query of queries) {
      const answer = askSiteAssistant(DOCS, query);
      expect(answer.hits.length).toBeGreaterThan(0);
      for (const hit of answer.hits) {
        const verbatim =
          hit.doc.passages.some((passage) => passage.text.includes(hit.excerpt)) ||
          hit.excerpt === hit.doc.title;
        expect(verbatim, `excerpt for ${hit.doc.id} must be verbatim`).toBe(true);
        expect(hit.excerpt.length).toBeLessThanOrEqual(320);
      }
    }
  });
});

describe('isUrgentQuery', () => {
  it('flags PEP, recent exposure, assault and emergency queries', () => {
    expect(isUrgentQuery('أحتاج PEP بسرعة')).toBe(true);
    expect(isUrgentQuery('آخد البيب امتى؟')).toBe(true);
    expect(isUrgentQuery('تعرضت لاعتداء جنسي امبارح')).toBe(true);
    expect(isUrgentQuery('حصل اغتصاب وعايز مساعدة طوارئ')).toBe(true);
    expect(isUrgentQuery('I was raped yesterday')).toBe(true);
    expect(isUrgentQuery('help after a sexual assault')).toBe(true);
    expect(isUrgentQuery('this is an emergency')).toBe(true);
    expect(isUrgentQuery('recent exposure to HIV')).toBe(true);
    expect(isUrgentQuery('72 hours after exposure')).toBe(true);
    expect(isUrgentQuery('agression sexuelle, urgence')).toBe(true);
    expect(isUrgentQuery('强奸后怎么办')).toBe(true);
  });

  it('does not flag PrEP, routine or look-alike queries', () => {
    expect(isUrgentQuery('ما هي الوقاية قبل التعرض PrEP؟')).toBe(false);
    expect(isUrgentQuery('ازاي اخد البريب؟')).toBe(false);
    expect(isUrgentQuery('أعراض السفلس ايه؟')).toBe(false);
    expect(isUrgentQuery('عايز اروح لطبيب الأسنان')).toBe(false);
    expect(isUrgentQuery('grape juice and pepper')).toBe(false);
    expect(isUrgentQuery('')).toBe(false);
  });
});
