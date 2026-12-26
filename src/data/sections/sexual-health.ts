import type { GuideSection } from '../types';

export const sexualHealthSection: GuideSection = {
  id: 'sexual-health',
  slug: 'sexual-health',
  category: 'basics',
  kicker: 'تعريف منظمة الصحة العالمية',
  title: 'ما الصحة الجنسية؟',
  shortLabel: 'الصحة الجنسية',
  icon: 'heart-pulse',
  summary:
    'تعرّف منظمة الصحة العالمية الصحة الجنسية بأنها حالة من السلامة الجسدية والعاطفية والنفسية والاجتماعية فيما يتصل بالجنسانية، وليست مجرد غياب المرض أو الخلل.',
  subsections: [
    {
      title: 'ومعنى ذلك عملياً',
      bullets: [
        'معلومة صحيحة: تساعدك على اتخاذ قرارات واعية.',
        'احترام وأمان: دون إكراه أو عنف أو تمييز.',
        'خدمة صحية: يمكن الوصول إليها وتحترم الخصوصية.',
        'وقاية: من العدوى ومن الحمل غير المخطط له.',
      ],
    },
  ],
  sourceIds: ['who-sti'],
  readingMinutes: 1,
  searchKeywords: 'الصحة الجنسية تعريف منظمة الصحة العالمية جسدية عاطفية نفسية اجتماعية',
};
