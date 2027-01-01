import type { AssistantDoc, AssistantPassage } from '../../utils/siteAssistant';
import type { ContentBundle } from '../../i18n/content';
import type { NewsArticle } from '../../data/news';
import { PEP_URGENCY, PEP_DETAILS, PREP_DETAILS } from '../../data/preventionDetails';
import { SITE_CONFIG } from '../../config/siteConfig';

type Translate = (key: string, fallback: string) => string;

const PILLAR_AR: { title: string; text: string; more: string[] }[] = [
  {
    title: 'الواقي الذكري',
    text: 'استخدام الواقي الذكري بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، لكنه لا يمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).',
    more: [
      'تحقق من تاريخ الصلاحية، واحفظ الواقي بعيداً عن الحرارة والأدوات الحادة، واستخدم واقياً جديداً في كل مرة ولا تعيد استخدامه.',
      'مع الواقي اللاتكس استخدم مزلقاً مائياً أو سيليكونياً؛ الزيوت قد تضعف اللاتكس.',
    ],
  },
  {
    title: 'اللقاحات والتطعيمات (HBV / HAV / HPV / Mpox)',
    text: 'التطعيم ضد التهاب الكبد B يُعد وسيلة الوقاية الأساسية منه، كما تتوفر لقاحات لـ HPV (مثل Gardasil — يقي ولا يعالج عدوى قائمة)، والتهاب الكبد A، وجدري القرود Mpox لبعض الفئات وفق التوصيات الطبية.',
    more: [
      'اللقاحات تقي من العدوى ولا تعالج عدوى قائمة؛ أكمل سلسلة الجرعات واحتفظ بسجل تطعيماتك.',
      'اسأل الطبيب عن اللقاح المناسب لك، خاصة مع الحمل أو ضعف المناعة أو حساسية سابقة للقاح.',
    ],
  },
  {
    title: 'الوقاية قبل التعرض (PrEP)',
    text: 'أدوية وقائية تُستخدم قبل التعرض المحتمل لـ HIV لدى الأشخاص الذين قد يستفيدون منها. توجد نظم يومية ونظم محددة حسب الدواء والإرشادات. نظام 2-1-1 ليس مناسباً لكل الأشخاص أو كل أنواع التعرض، ولا ينبغي تطبيقه دون مشورة مختص.',
    more: [
      'قبل البدء يلزم فحص HIV، ومع الاستمرار يلزم متابعة دورية وفحوصات حسب إرشاد مقدم الرعاية.',
      'PrEP يقي من HIV فقط؛ لا يحمي من بقية العدوى المنقولة جنسياً ولا من الحمل، لذلك يبقى الواقي مفيداً.',
    ],
  },
  {
    title: 'الوقاية الطارئة بعد التعرض (PEP)',
    text: 'يجب طلب الرعاية فوراً وبدء العلاج بأسرع ما يمكن بعد تعرض محتمل لـ HIV، ولا يتجاوز البدء 72 ساعة وفق الإرشادات، وتستمر الدورة عادة 28 يوماً.',
    more: [
      'كلما بدأت أسرع كان أفضل؛ لا تنتظر ظهور أعراض أو نتيجة فحص قبل طلب الرعاية.',
      'أكمل الدورة كاملة (عادة 28 يوماً) واتبع مواعيد فحوصات المتابعة التي يحددها مقدم الرعاية.',
    ],
  },
  {
    title: 'عدم مشاركة الإبر والأدوات الحادة',
    text: 'تجنّب مشاركة الإبر أو أدوات الحقن أو الأدوات الحادة، والتأكد من التعقيم وسلامة أدوات الوشم والثقب يقي من HIV والتهاب الكبد B وC.',
    more: [
      'استخدم أدوات معقمة لمرة واحدة، ولا تشارك شفرات الحلاقة أو فرش الأسنان التي قد تحمل دماً.',
      'في الوشم والثقب تأكد من إبر معقمة تُفتح أمامك وتُستخدم مرة واحدة، ومن مكان مرخص.',
    ],
  },
  {
    title: 'الفحص والحوار مع الشريك بلا وصم',
    text: 'إجراء الفحوصات المناسبة، ومناقشة الفحص مع الشريك دون لوم أو وصم. وعند تشخيص عدوى، يجب اتباع تعليمات الطبيب بشأن العلاج وإبلاغ الشركاء المعنيين بطريقة آمنة.',
    more: [
      'افحص بعد شريك جديد وبانتظام عند استمرار احتمالات التعرض، مع مراعاة موعد الفحص المناسب لكل تحليل.',
      'عند تشخيص عدوى، أخبر الشركاء المعنيين بطريقة آمنة ليحصلوا على الفحص والعلاج، وتوقف عن الجنس حتى يسمح الطبيب.',
    ],
  },
];

/**
 * Builds the assistant's index from content already bundled with the site in
 * the current language. Nothing is fetched and nothing leaves the browser.
 */
export function buildAssistantDocs(
  content: ContentBundle,
  news: NewsArticle[],
  t: Translate,
): AssistantDoc[] {
  const docs: AssistantDoc[] = [];

  for (const section of content.guideSections) {
    const passages: AssistantPassage[] = [{ text: section.summary }];
    section.paragraphs?.forEach((text) => passages.push({ text }));
    if (section.transmitYes?.length) {
      passages.push({ text: section.transmitYes.join(' ') });
    }
    if (section.transmitNo?.length) {
      passages.push({ text: section.transmitNo.join(' ') });
    }
    section.subsections?.forEach((sub) => {
      sub.paragraphs?.forEach((text) =>
        passages.push({ heading: sub.title, text }),
      );
      sub.bullets?.forEach((text) =>
        passages.push({ heading: sub.title, text }),
      );
      if (sub.note) passages.push({ heading: sub.title, text: sub.note.text });
      sub.table?.rows.forEach((row) =>
        passages.push({ heading: sub.title, text: row.join(' — ') }),
      );
    });
    if (section.callout) passages.push({ text: section.callout.text });

    // Documented symptoms for compatibility ranking: the look/feel and
    // possible-symptoms subsections, in whichever language is bundled.
    const symptomText = (section.subsections ?? [])
      .filter((sub) =>
        /شكله|أعراض|symptom|signs|looks and feels|sintoma|síntoma|symptôm|belirti|dalili|علامات|लक्षण|症状/i.test(
          sub.title,
        ),
      )
      .flatMap((sub) => [
        ...(sub.paragraphs ?? []),
        ...(sub.bullets ?? []),
        ...(sub.note ? [sub.note.text] : []),
      ])
      .join(' ');
    docs.push({
      id: section.slug,
      title: section.title,
      route: `/guide/${section.slug}`,
      category: content.categoryMeta[section.category]?.label,
      keywords: `${section.searchKeywords} ${section.englishTag ?? ''} ${section.shortLabel}`,
      symptoms: symptomText || undefined,
      passages,
    });
  }

  for (const article of news) {
    docs.push({
      id: `news-${article.slug}`,
      title: article.title,
      route: `/news/${article.slug}`,
      category: t('news.title', 'الأخبار'),
      keywords: `${article.tag} ${article.source}`,
      passages: [
        { text: article.summary },
        ...article.body.map((text) => ({ text })),
        ...(article.bullets ?? []).map((text) => ({ text })),
        { heading: t('news.egyptBoxTitle', 'يعني إيه لينا في مصر؟'), text: article.egyptBox },
      ],
    });
  }

  const PILLAR_IDS = ['barriers', 'vaccines', 'prep', 'pep', 'needles', 'partner'];
  const PILLAR_KEYWORDS = [
    'واقي كوندوم كاندوم حواجز مزلق مقاس اختيار الكاندوم اللمس ملامسة الجلد جلد لجلد من غير إيلاج condom size fit latex skin-to-skin',
    'لقاح لقاحات تطعيم تطعيمات التطعيم فين اللقاح منين فاكسيرا المصل واللقاح العزبي الإسعاف صيدلية الحميات تطعيم بي مجانا تطعيم فيروس بي مجاناً لقاح hpv بيحمي امتى لقاح HPV بعد 3 شهور vaccine vaccines Gardasil HBV HAV HPV Mpox VACSERA Ezaby Esaaf',
    'PrEP بريب وقاية قبل التعرض 2-1-1',
    'PEP بيب وقاية بعد التعرض 72 ساعة طارئة جنس بدون واقي تعرض حديث',
    'إبر ابر حقن وشم ثقب needles',
    'شريك حوار إبلاغ partner',
  ];
  PILLAR_AR.forEach((pillar, i) => {
    const title = t(`prevention.pillar.${i}.title`, pillar.title);
    const passages: AssistantPassage[] = [
      { heading: title, text: t(`prevention.pillar.${i}.text`, pillar.text) },
      ...pillar.more.map((more, j) => ({
        heading: title,
        text: t(`prevention.pillar.${i}.more.${j}`, more),
      })),
    ];
    if (PILLAR_IDS[i] === 'barriers') {
      const chooseTitle = t(
        'prevention.condomChooseTitle',
        'إزاي تختار الكاندوم المناسب',
      );
      const chooseAr = [
        'المقاس والملاءمة: لازم يكون مظبوط على الجسم، لا ضيق يخنق ولا واسع يزحلق. المقاسات والأشكال بتختلف من شركة لشركة، فجرّب أكتر من نوع لحد ما تلاقي المريح — الكاندوم اللي بيزحلق أو بيضغط احتماله أكبر يفشل أو يتشال.',
        'الخامة: اللاتكس هو الأساسي. لو عندك أو عند شريكك حساسية من اللاتكس، استخدم كاندوم بولي أيزوبرين أو بولي يوريثان. الكاندوم المصنوع من جلد الخروف لا يحمي من العدوى المنقولة جنسياً.',
        'الاستخدام: الكاندوم الذكري بيتلبس على القضيب قبل بداية الاتصال الجنسي، ويُستخدم طوال العلاقة.',
        'بص على تاريخ الصلاحية والعبوة: لازم تكون مقفولة وفيها فقاعة هوا صغيرة ومن غير قطع أو تلف. واحفظ الكاندوم في مكان بارد وجاف — الحرارة والاحتكاك لفترة طويلة، زي المحفظة، ممكن يضعفوه.',
        'المزلق: مع كاندوم اللاتكس استخدم مزلق مائي أو سيليكوني. المنتجات الزيتية (زيوت، كريمات، فازلين) ممكن تتلف اللاتكس.',
        'المبيد المنوي: الكاندوم اللي فيه نونوكسينول-9 مش موصى به للوقاية من العدوى المنقولة جنسياً — ممكن يسبب تهيج ومش بيضيف حماية.',
        'الرفيع أو المضلّع أو بنكهة دي اختيارات راحة؛ المهم علامة جودة (زي CE) وكاندوم هتستخدمه فعلاً كل مرة.',
        'استخدم كاندوم واحد بس في المرة — أبداً اتنين فوق بعض، الاحتكاك ممكن يقطعهم — وكاندوم جديد لكل مرة وعند التبديل بين الجنس المهبلي أو الشرجي أو الفموي.',
      ];
      passages.push({ heading: title, text: t('prevention.skinToSkinNote', 'في احتمالية للعدوى عن طريق ملامسة الجلد للجلد في فيروسات وبكتيريا جلدية زي الهربس والزهري وHPV، حتى من غير إيلاج، والواقي بيقلل الخطر لكنه ما بيغطيش كل الجلد. والشرخ الشرجي ممكن يزود نسبة الإصابة بفيروس نقص المناعة البشري HIV لأن الجلد المفتوح والدم بيخلوا دخول الفيروس أسهل.') });
      chooseAr.forEach((item, j) => {
        passages.push({
          heading: chooseTitle,
          text: t(`prevention.condomChoose.${j}`, item),
        });
      });
    }
    if (PILLAR_IDS[i] === 'vaccines') {
      passages.push({
        heading: t('prevention.vaxTitle', 'جدول سريع لتطعيمات البالغين'),
        text: `${t('prevention.vaxHbvLabel', 'التهاب الكبد B')}: ${t('prevention.vaxHbvValue', '3 جرعات على 6 أشهر (0، 1، 6) لمعظم البالغين')} ${t('prevention.vaxHavLabel', 'التهاب الكبد A')}: ${t('prevention.vaxHavValue', 'جرعتان على 6 أشهر لمن لديهم خطر أعلى')} ${t('prevention.vaxHpvLabel', 'HPV')}: ${t('prevention.vaxHpvValue', '3 جرعات على 6 أشهر')} ${t('prevention.vaxWhereTitle', 'أين يمكن الحصول على كل لقاح؟')} ${t('prevention.vaxWherePlaces', 'فاكسيرا، المصل واللقاح، صيدلية العزبي، صيدلية الإسعاف')} ${t('prevention.vaxWhereNote', 'التوفر بيختلف حسب اللقاح والفرع، فاتأكد قبل ما تروح.')} ${t('prevention.vaxHbvFreeNote', 'تطعيم فيروس بي الكبدي متوفر مجاناً في مستشفيات الحميات للمتعايشين مع فيروس نقص المناعة.')} ${t('prevention.vaxHpvProtectionNote', 'لقاح HPV بيقي وبيحمي من الإصابة في المستقبل، لكن الحماية مش فورية: بتتبني مع الوقت، وبعد 3 شهور على الأقل من بدء التطعيم واستكمال الجرعات حسب الجدول، واللقاح ما بيعالجش عدوى موجودة أصلاً.')}`,
      });
    }
    if (PILLAR_IDS[i] === 'pep') {
      passages.push({ heading: title, text: t(...PEP_URGENCY) }, ...PEP_DETAILS.map(([key, fallback]) => ({ heading: title, text: t(key, fallback) })));
    }
    if (PILLAR_IDS[i] === 'prep') {
      passages.push(...PREP_DETAILS.map(([key, fallback]) => ({ heading: title, text: t(key, fallback) })));
    }
    docs.push({
      id: `prevention-${PILLAR_IDS[i]}`,
      title,
      route: PILLAR_IDS[i] === 'vaccines' ? '/vaccines' : '/prevention#' + PILLAR_IDS[i],
      category: PILLAR_IDS[i] === 'vaccines' ? t('nav.vaccines', 'اللقاحات') : t('prevention.title', 'الوقاية وPrEP/PEP'),
      keywords: PILLAR_KEYWORDS[i],
      passages,
    });
  });
  docs.push({
    id: 'prevention-doxy-pep',
    title: t('prevention.doxyTitle', 'Doxy-PEP: وقاية بعد التعرض لعدوى بكتيرية'),
    route: '/prevention',
    category: t('prevention.title', 'الوقاية وPrEP/PEP'),
    keywords: 'doxy doxy-pep دوكسيسيكلين زهري كلاميديا سيلان',
    passages: [
      {
        heading: t('prevention.doxyTitle', 'Doxy-PEP: وقاية بعد التعرض لعدوى بكتيرية'),
        text: t(
          'prevention.doxyBody',
          'جرعة واحدة من الدوكسيسيكلين 200 مجم خلال 72 ساعة بعد جنس بدون واقي تُحدث انخفاضات كبيرة في الزهري والكلاميديا؛ أما تأثيرها على السيلان فأصغر ومتغير حسب مقاومة البكتيريا للمضادات الحيوية محلياً، فلا ينبغي الاعتماد عليها للوقاية من السيلان. تُناقش مع الطبيب لمن لديه خطر متكرر، وهي لا تحمي من HIV، ولا تُغني عن الواقي.',
        ),
      },
    ],
  });
  docs.push({
    id: 'prevention-pack',
    title: t('prevention.title', 'الوقاية وPrEP/PEP'),
    route: '/prevention',
    keywords: 'وقاية U=U حزمة وقائية',
    passages: [
      {
        heading: t('prevention.packTitle', 'اطلب حزمة وقائية مجانية'),
        text: t(
          'prevention.packBody',
          'يمكنك طلب حزمة وقائية من ميريت عبر واتساب بسرية تامة.',
        ),
      },
    ],
  });

  const testingPassages: AssistantPassage[] = [
    {
      heading: t('testing.clinicTitle', 'اعرف أقرب مكان للفحص'),
      text: [
        t('testing.clinicAsk', 'هتسأل على الدكتور علي هناك'),
        t('testing.clinicHours', 'مواعيدنا من الأحد للخميس.'),
        t(
          'testing.clinicAddress',
          'مكاننا: فيصل، شارع العشرين، برج النور، الدور الأول علوي، بجوار مجوهرات آل تيم، أمام صيدلية الوكيل.',
        ),
        t(
          'testing.clinicMapHint',
          'لو احتجت تشوف المكان على الخريطة هتكتب: صيدلية الوكيل نزلة بهجت.',
        ),
        t('testing.clinicDailyTest', 'بنقدم فحص HIV والزهري كل يوم.'),
        t('testing.clinicPrep', 'البريب (PrEP) يوم الأربع فقط.'),
        t('testing.clinicPep', 'وPEP كل يوم.'),
        t('testing.clinicDerm', 'عيادة الجلدية يوم الأحد.'),
        t('testing.clinicInternal', 'عيادة الباطنة يوم الاتنين.'),
        t('testing.clinicPsych', 'عيادة النفسية يوم التلات والخميس بحجز مسبق.'),
      ].join(' '),
    },
    {
      heading: t('testing.whenTitle', 'متى يجب الفحص؟'),
      text: t('testing.whenIntro', 'بعد 14 يوم من وقت التعرض، وباقي الخيارات حسب نوع التحليل:'),
    },
    ...content.windowPeriods.map((w) => ({
      heading: `${w.name} (${w.englishName})`,
      text: `${w.rangeLabel}. ${w.description}`,
    })),
    ...content.generationWindows.map((w) => ({
      heading: `${w.name} (${w.englishName})`,
      text: w.daysLabel,
    })),
    ...content.testingMethods.map((m) => ({
      heading: m.title,
      text: m.description,
    })),
  ];
  docs.push({
    id: 'testing',
    title: t('testing.title', 'اعرف أقرب مكان للفحص ومتى يجب الفحص؟'),
    route: '/testing',
    keywords:
      'فحص تحليل متى يجب الفحص بعد 14 يوم نافذة فترة النافذة window period NAT PCR HIV سريع جيل رابع متى أفحص العنوان فيصل الدكتور علي المواعيد عيادة الجلدية عيادة الباطنة عيادة النفسية مكان الفحص أقرب مكان فحص كل يوم فحص HIV والزهري كل يوم تحليل كل يوم',
    passages: testingPassages,
  });

  docs.push({
    id: 'services',
    title: t('services.title', 'خدماتنا'),
    route: '/services',
    keywords:
      'خدمات خدمة واتساب مجاني مجانا خصم معمل تحاليل أسيوط طلب حزمة PEP PrEP واقي مزلق استشارة',
    passages: [
      {
        text: t(
          'services.intro',
          'تقدم ميريت خدماتها بسرية تامة، ميريت معاكم في كل مكان، ويمكن طلب أي خدمة عبر واتساب. كما يوجد خصم على تحاليل المعامل الخارجية.',
        ),
      },
      {
        heading: t('services.freeHeading', 'خدمات مجانية'),
        text: SITE_CONFIG.freeServices
          .map((srv, i) => t(`site.free.${i}`, srv))
          .join('، '),
      },
      {
        heading: t('services.labHeading', 'خصم على تحاليل المعامل'),
        text: `${t('services.labBadge', 'حتى 60% خصم')}. ${t('services.cta', 'اطلب عبر واتساب')}`,
      },
    ],
  });

  docs.push({
    id: 'urgent',
    title: t('urgent.title', 'متى أطلب المساعدة الطبية؟ (طوارئ)'),
    route: '/urgent',
    keywords: 'طوارئ عاجل PEP 72 ساعة اعتداء اغتصاب تعرض حديث',
    passages: [
      {
        text: t(
          'urgent.metaDescription',
          'عاجل: تعرض محتمل لـ HIV خلال 72 ساعة يحتاج PEP فوراً. لا تنتظر الأعراض أو نتيجة فحص.',
        ),
      },
    ],
  });

  docs.push({
    id: 'about',
    title: t('about.title', 'إحنا مين؟'),
    route: '/about',
    keywords: 'ميريت مبادرة أسيوط إحنا مين؟ تواصل واتساب شعار حقوق صحية قانونية',
    passages: [
      {
        heading: t('about.motto', 'شعارنا'),
        text: t('site.slogan', 'إنشاء مجتمع يمكنه الوصول إلى حقوقه الصحية والقانونية'),
      },
      {
        text: t(
          'home.aboutBody',
          'مبادرة ميريت مبادرة مجتمعية، ميريت معاكم في كل مكان، للحد من وصم فيروس HIV وتسهيل الوصول للفحص والوقاية، بسرية تامة ودون تسجيل بيانات شخصية على الموقع.',
        ),
      },
      {
        heading: t('contact.title', 'تواصل معانا'),
        text: t(
          'contact.lead',
          'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة. بسرية تامة عبر واتساب.',
        ),
      },
    ],
  });

  docs.push({
    id: 'booking',
    title: t('booking.title', 'حجز معاد'),
    route: '/booking',
    keywords:
      'استمارة الوصول الاسم المفضل طلب خدمة حجز معاد احجز موعد تسجيل خدمة سيجنال تليجرام واتساب كلندر تقويم أيام الشغل مواعيد الخدمات هتيجي مرتين جلدية الأحد باطنة الاثنين نفسية الثلاثاء الخميس عدد الطلبات مليان تعارض access form preferred name booking appointment service request signal telegram whatsapp calendar working days',
    passages: [
      {
        heading: t('booking.title', 'حجز معاد'),
        text: `${t('booking.intro', 'احجز مع ميريت بسرية تامة وهنكلمك للتأكيد.')} ${t('booking.workingDays', 'أيام الشغل: من الأحد للخميس.')} ${t('booking.calendarHint', 'في الكالندر، اليوم المظلّل هو اللي الخدمة اللي اخترتها متوفرة فيه، وباقي الأيام مظلّلة ومش متاحة للخدمة دي.')} ${t('booking.conflictWhy', 'لو الخدمات اللي اخترتها مش بتتقدم في نفس اليوم، هنسألك تحب تيجي مرتين ولا لأ، لأن كل خدمة ليها أيامها ومش هينفع يتعملوا كلهم في زيارة واحدة.')}`,
      },
    ],
  });

  return docs;
}
