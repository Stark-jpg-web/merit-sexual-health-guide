import type { GuideSection } from '../types';

export const chancroidSection: GuideSection = {
  id: 'chancroid',
  slug: 'chancroid',
  category: 'bacterial',
  kicker: 'عدوى بكتيرية أقل شيوعاً',
  title: 'القرحة اللينة',
  englishTag: 'Chancroid',
  shortLabel: 'القرحة اللينة',
  icon: 'circle-dot-dashed',
  isInfection: true,
  summary:
    'عدوى بكتيرية أقل شيوعاً تنتقل بالتلامس الجنسي، وتتميز عادةً بظهور قرحة تناسلية مؤلمة وقد يصاحبها تضخم مؤلم في الغدد الليمفاوية الأربية.',
  callout: {
    tone: 'info',
    text: 'أي قرحة تناسلية تحتاج إلى تقييم طبي وفحوصات، لأن شكل القرحة وحده لا يكفي للتمييز بين القرحة اللينة والزهري والهربس.',
  },
  sourceIds: ['who-sti'],
  symptomTags: ['ulcers-blisters', 'pain'],
  readingMinutes: 1,
  searchKeywords: 'القرحة اللينة Chancroid قرحة مؤلمة تضخم غدد ليمفاوية قرحة تناسلية',
};
