import type { GuideSection } from '../types';

export const lgvSection: GuideSection = {
  id: 'lgv',
  slug: 'lgv',
  category: 'bacterial',
  kicker: 'عدوى بكتيرية أقل شيوعاً',
  title: 'الورم الحبيبي الليمفي المنقول جنسياً',
  englishTag: 'LGV',
  shortLabel: 'LGV',
  icon: 'circle-dot-dashed',
  isInfection: true,
  summary:
    'عدوى بكتيرية تسببها أنواع معينة من بكتيريا الكلاميديا. قد تسبب قرحة تناسلية صغيرة عابرة، أو تضخماً وألماً في الغدد الليمفاوية، أو التهاباً وألماً أو إفرازات في المستقيم.',
  callout: {
    tone: 'info',
    text: 'أي ألم شرجي مستمر أو تضخم في الغدد الليمفاوية يحتاج إلى تقييم طبي وفحوصات متخصصة، لأن الشكل والأعراض وحدها لا تحدد السبب.',
  },
  sourceIds: ['who-sti', 'aidsmap-chlamydia'],
  symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
  readingMinutes: 1,
  searchKeywords: 'LGV الورم الحبيبي الليمفي كلاميديا التهاب المستقيم ألم شرجي تضخم غدد',
};
