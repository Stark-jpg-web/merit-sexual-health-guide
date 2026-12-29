import type { GuideSection } from '../types';

/**
 * Conscription exemption procedures for people living with HIV in Egypt,
 * transcribed from a community awareness poster shared with Merit
 * (permission confirmed by Ali; poster authors' names removed at his
 * request). Community-shared procedures, not legal advice; steps can
 * change and should be verified with the conscription authority or a
 * trusted organisation. Not clinician/legal reviewed.
 */
export const conscriptionExemptionSection: GuideSection = {
  id: 'conscription-exemption',
  slug: 'conscription-exemption',
  category: 'basics',
  kicker: 'حقوق وإجراءات في مصر',
  title: 'التجنيد الإجباري للمتعايشين',
  englishTag: 'Conscription exemption — Egypt',
  shortLabel: 'التجنيد والإعفاء',
  icon: 'scale',
  summary:
    'إجراءات الإعفاء من التجنيد للمتعايشين مع فيروس نقص المناعة البشرية في مصر، خطوة بخطوة كما وردت في ملصق توعوي شاركه المجتمع، مع نصائح للحفاظ على الخصوصية أثناء الكشف والتحاليل. الإجراءات قد تتغير، فتأكد من الخطوات الحالية قبل ما تبدأ.',
  subsections: [
    {
      title: 'إجراءات الإعفاء خطوة بخطوة',
      bullets: [
        'التحويل إلى لجنة عليا والعرض على طبيب؛ يمكنك أن تخبر الطبيب بحالتك، مع الاحتفاظ بالخصوصية عند عرض نتيجة تحليلك.',
        'سحب عينة دم لتحليل الفيروسات.',
        'التوقيع في دفتر، وختم ورقتك باللون الأحمر.',
        'العرض على جميع العيادات الأخرى.',
        'تسليم استمارة 110 والكارت الخاص باللجنة العليا للباطنة، وصورتين للبطاقة (وجهي البطاقة على نفس الجهة).',
        'الحصول على استمارة زرقاء توضح حالتك الصحية.',
        'التوجه إلى مستشفى كوبري القبة للتحليل.',
        'الحصول على كارت أخضر «غير لائق طبياً» في التجنيد؛ اطلب تغيير جملة «غير قادر على الكسب» إن وجدت.',
        'شراء نموذج طبي وملؤه.',
      ],
      note: {
        tone: 'info',
        text: 'هذه الخطوات كما وردت في ملصق توعوي شاركه متعايشون من تجربتهم، وهي ليست استشارة قانونية ولا ضماناً لنتيجة معينة.',
      },
    },
    {
      title: 'نصائح للخصوصية',
      bullets: [
        'لا تقرأ التحليل أمام الممرض.',
        'ليس عليك أن تذهب إلى الهيئة في حالة ترشحك ضابطاً، حيث أنك بالفعل معروض على اللجنة العليا.',
        'يمكنك أن تطلب الحديث مع الطبيب على انفراد عند عرض نتيجة تحليلك، حتى تحافظ على خصوصيتك.',
      ],
    },
    {
      title: 'قبل ما تبدأ',
      paragraphs: [
        'إجراءات التجنيد والإعفاء قد تتغير من وقت لآخر، وقد تختلف التفاصيل من مكان لآخر. تأكد من الخطوات الحالية من جهة التجنيد أو من منظمة موثوقة قبل ما تبدأ، ولو احتجت نصيحة أو توجيهاً فميريت تقدر تساعدك عبر واتساب.',
      ],
    },
  ],
  symptomTags: [],
  readingMinutes: 3,
  searchKeywords:
    'تجنيد إجباري إعفاء متعايشين لجنة عليا كوبري القبة غير لائق طبياً استمارة 110 كارت أخضر conscription exemption military Egypt HIV',
};
