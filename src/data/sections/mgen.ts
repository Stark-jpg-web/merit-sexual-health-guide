import type { GuideSection } from '../types';

export const mgenSection: GuideSection = {
  id: 'mgen',
  slug: 'mgen',
  category: 'bacterial',
  kicker: 'عدوى بكتيرية',
  title: 'الميكوبلازما التناسلية',
  englishTag: 'Mycoplasma genitalium',
  shortLabel: 'الميكوبلازما',
  icon: 'circle-dot-dashed',
  isInfection: true,
  summary:
    'بكتيريا قد تصيب عنق الرحم أو مجرى البول، وقد تصيب المستقيم. تنتقل غالباً عبر الجنس المهبلي أو الشرجي، ولا يزال دور الانتقال الفموي غير محسوم.',
  subsections: [
    {
      title: 'الأعراض المحتملة',
      bullets: [
        'إفرازات مهبلية أو من القضيب.',
        'حرقان أو ألم عند التبول.',
        'نزيف بعد العلاقة أو بين الدورات لدى بعض النساء.',
        'ألم بالحوض أو أعراض التهاب عنق الرحم لدى بعض الحالات.',
        'كثير من الإصابات لا تسبب أعراضاً.',
      ],
    },
  ],
  callout: {
    tone: 'note',
    title: 'تنبيه مهم حول الفحص والعلاج',
    text: 'يُستخدم اختبار جزيئي عند وجود داعٍ طبي. قد تكون البكتيريا مقاومة لبعض المضادات؛ لذلك يجب أن يحدد الطبيب العلاج، ولا يُنصح بالفحص العشوائي أو العلاج الذاتي.',
  },
  testNameCopy: [{ label: 'تحليل الميكوبلازما', value: 'M. genitalium NAAT' }],
  sourceIds: ['cdc-mgen'],
  symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
  readingMinutes: 2,
  searchKeywords:
    'الميكوبلازما التناسلية Mycoplasma genitalium Mgen إفرازات حرقان التبول نزيف بعد الجنس عنق الرحم مجرى البول مقاومة مضادات',
};
