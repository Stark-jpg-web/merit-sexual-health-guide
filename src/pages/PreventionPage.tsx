import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  HeartHandshake,
  ShieldCheck,
  ShieldPlus,
  Syringe,
} from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../i18n/I18nProvider';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { IllustrativeFigure } from '../components/ui/IllustrativeFigure';
import { VACCINE_FORM_IMAGE } from '../data/illustrativeImages';

const PILLARS = [
  {
    id: 'barriers',
    icon: ShieldCheck,
    title: 'الواقي الذكري والحواجز الفموية',
    text: 'استخدامها بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، مع العلم أنها لا تمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).',
    more: [
      'تحقق من تاريخ الصلاحية، واحفظ الواقي بعيداً عن الحرارة والأدوات الحادة، واستخدم واقياً جديداً في كل مرة ولا تعيد استخدامه.',
      'مع الواقي اللاتكس استخدم مزلقاً مائياً أو سيليكونياً؛ الزيوت قد تضعف اللاتكس. وللجنس الفموي يمكن استخدام الواقي أو الحاجز الفموي (Dental Dam).',
    ],
  },
  {
    id: 'vaccines',
    icon: Syringe,
    title: 'اللقاحات والتطعيمات (HBV / HAV / HPV / Mpox)',
    text: 'التطعيم ضد التهاب الكبد B يُعد وسيلة الوقاية الأساسية منه، كما تتوفر لقاحات لـ HPV (مثل Gardasil — يقي ولا يعالج عدوى قائمة)، والتهاب الكبد A، وجدري القرود Mpox لبعض الفئات وفق التوصيات الطبية.',
    more: [
      'اللقاحات تقي من العدوى ولا تعالج عدوى قائمة؛ أكمل سلسلة الجرعات واحتفظ بسجل تطعيماتك.',
      'اسأل الطبيب عن اللقاح المناسب لك، خاصة مع الحمل أو ضعف المناعة أو حساسية سابقة للقاح.',
    ],
  },
  {
    id: 'prep',
    icon: ShieldPlus,
    title: 'الوقاية قبل التعرض (PrEP)',
    text: 'أدوية وقائية تُستخدم قبل التعرض المحتمل لـ HIV لدى الأشخاص الذين قد يستفيدون منها. توجد نظم يومية ونظم محددة حسب الدواء والإرشادات. نظام 2-1-1 ليس مناسباً لكل الأشخاص أو كل أنواع التعرض، ولا ينبغي تطبيقه دون مشورة مختص.',
    more: [
      'قبل البدء يلزم فحص HIV، ومع الاستمرار يلزم متابعة دورية وفحوصات حسب إرشاد مقدم الرعاية.',
      'PrEP يقي من HIV فقط؛ لا يحمي من بقية العدوى المنقولة جنسياً ولا من الحمل، لذلك يبقى الواقي مفيداً.',
    ],
  },
  {
    id: 'pep',
    icon: Clock,
    title: 'الوقاية الطارئة بعد التعرض (PEP)',
    text: 'يجب طلب الرعاية فوراً وبدء العلاج بأسرع ما يمكن بعد تعرض محتمل لـ HIV، ولا يتجاوز البدء 72 ساعة وفق الإرشادات، وتستمر الدورة عادة 28 يوماً.',
    more: [
      'كلما بدأت أسرع كان أفضل؛ لا تنتظر ظهور أعراض أو نتيجة فحص قبل طلب الرعاية.',
      'أكمل الدورة كاملة (عادة 28 يوماً) واتبع مواعيد فحوصات المتابعة التي يحددها مقدم الرعاية.',
    ],
  },
  {
    id: 'needles',
    icon: ShieldCheck,
    title: 'عدم مشاركة الإبر والأدوات الحادة',
    text: 'تجنّب مشاركة الإبر أو أدوات الحقن أو الأدوات الحادة، والتأكد من التعقيم وسلامة أدوات الوشم والثقب يقي من HIV والتهاب الكبد B وC.',
    more: [
      'استخدم أدوات معقمة لمرة واحدة، ولا تشارك شفرات الحلاقة أو فرش الأسنان التي قد تحمل دماً.',
      'في الوشم والثقب تأكد من إبر معقمة تُفتح أمامك وتُستخدم مرة واحدة، ومن مكان مرخص.',
    ],
  },
  {
    id: 'partner',
    icon: HeartHandshake,
    title: 'الفحص والحوار مع الشريك بلا وصم',
    text: 'إجراء الفحوصات المناسبة، ومناقشة الفحص مع الشريك دون لوم أو وصم. وعند تشخيص عدوى، يجب اتباع تعليمات الطبيب بشأن العلاج وإبلاغ الشركاء المعنيين بطريقة آمنة.',
    more: [
      'افحص بعد شريك جديد وبانتظام عند استمرار احتمالات التعرض، مع مراعاة فترات النافذة لكل فحص.',
      'عند تشخيص عدوى، أخبر الشركاء المعنيين بطريقة آمنة ليحصلوا على الفحص والعلاج، وتوقف عن الجنس حتى يسمح الطبيب.',
    ],
  },
];

function ExpandableArticle({
  id,
  icon: Icon,
  title,
  open,
  onToggle,
  children,
}: {
  id: string;
  icon: typeof ShieldCheck;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section id={id} className="merit-card scroll-anchor p-5 sm:p-6">
      <h2 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={onToggle}
          className="flex w-full items-center gap-2.5 text-start text-primary"
        >
          <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="flex-1 text-[16.5px] font-bold text-text">{title}</span>
          <ChevronDown
            className={`w-5 h-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </h2>
      {open && (
        <div id={`${id}-body`} className="mt-3 space-y-3 expand-transition">
          {children}
        </div>
      )}
    </section>
  );
}

export default function PreventionPage() {
  const { t } = useI18n();
  const { hash } = useLocation();
  const [openId, setOpenId] = useState<string | null>('barriers');
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  usePageMeta({
    title: t('prevention.title', 'الوقاية واللقاحات وPrEP/PEP'),
    description:
      t(
        'prevention.metaDescription',
        'خطوات عملية للوقاية من العدوى المنقولة جنسياً: الواقي، اللقاحات، PrEP، PEP، ومبدأ U=U.',
      ),
  });

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    setOpenId(id);
    const el = document.getElementById(id);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }, [hash]);

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('prevention.crumb', 'الوقاية واللقاحات') },
    ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <ShieldPlus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('prevention.kicker', 'خطوات عملية بلا وصم')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('prevention.heading', 'الوقاية وتقليل احتمالات انتقال العدوى')}
        </h1>
      </div>

      <Callout
        tone="safe"
        title={t('prevention.uuTitle', 'مبدأ U=U (غير قابل للكشف = لا ينتقل جنسياً)')}
      >
        {t('prevention.uuBodyBefore', 'العلاج المنتظم للشخص المتعايش مع')}{' '}
        <bdi dir="ltr">HIV</bdi>{' '}
        {t(
          'prevention.uuBodyAfter',
          'قد يخفض الحمل الفيروسي إلى مستوى غير قابل للكشف؛ وعند استمرار عدم الكشف لا يحدث انتقال جنسي للفيروس.',
        )}
      </Callout>

      <div className="space-y-4">
        {PILLARS.map(({ id, icon, title, text, more }, i) => (
          <ExpandableArticle
            key={id}
            id={id}
            icon={icon}
            title={t(`prevention.pillar.${i}.title`, title)}
            open={openId === id}
            onToggle={() => toggle(id)}
          >
            <p className="m-0 text-[14.5px] text-text-muted leading-relaxed">
              {t(`prevention.pillar.${i}.text`, text)}
            </p>
            <ul className="m-0 ps-5 list-disc space-y-1.5 text-[14.5px] text-text-muted leading-relaxed">
              {more.map((item, j) => (
                <li key={j}>{t(`prevention.pillar.${i}.more.${j}`, item)}</li>
              ))}
            </ul>
            {id === 'barriers' && (
              <div className="space-y-2">
                <h3 className="m-0 text-[14.5px] font-bold text-text">
                  {t('prevention.condomChooseTitle', 'إزاي تختار الكاندوم المناسب')}
                </h3>
                <ul className="m-0 ps-5 list-disc space-y-1.5 text-[14.5px] text-text-muted leading-relaxed">
                  {[
                    'المقاس والملاءمة: لازم يكون مظبوط على الجسم، لا ضيق يخنق ولا واسع يزحلق. المقاسات والأشكال بتختلف من شركة لشركة، فجرّب أكتر من نوع لحد ما تلاقي المريح — الكاندوم اللي بيزحلق أو بيضغط احتماله أكبر يفشل أو يتشال.',
                    'الخامة: اللاتكس هو الأساسي. لو عندك أو عند شريكك حساسية من اللاتكس، استخدم كاندوم بولي أيزوبرين أو بولي يوريثان. الكاندوم المصنوع من جلد الخروف لا يحمي من العدوى المنقولة جنسياً.',
                    'النوع: الكاندوم الخارجي بيتلبس على القضيب، والداخلي بيتحط جوه المهبل أو الشرج. الاتنين بيحموا لو اتستخدموا صح — اختار اللي يريحك إنت وشريكك.',
                    'بص على تاريخ الصلاحية والعبوة: لازم تكون مقفولة وفيها فقاعة هوا صغيرة ومن غير قطع أو تلف. واحفظ الكاندوم في مكان بارد وجاف — الحرارة والاحتكاك لفترة طويلة، زي المحفظة، ممكن يضعفوه.',
                    'المزلق: مع كاندوم اللاتكس استخدم مزلق مائي أو سيليكوني. المنتجات الزيتية (زيوت، كريمات، فازلين) ممكن تتلف اللاتكس.',
                    'المبيد المنوي: الكاندوم اللي فيه نونوكسينول-9 مش موصى به للوقاية من العدوى المنقولة جنسياً — ممكن يسبب تهيج ومش بيضيف حماية.',
                    'الرفيع أو المضلّع أو بنكهة دي اختيارات راحة؛ المهم علامة جودة (زي CE) وكاندوم هتستخدمه فعلاً كل مرة.',
                    'استخدم كاندوم واحد بس في المرة — أبداً اتنين فوق بعض، الاحتكاك ممكن يقطعهم — وكاندوم جديد لكل مرة وعند التبديل بين الجنس المهبلي أو الشرجي أو الفموي.',
                  ].map((item, j) => (
                    <li key={j}>{t(`prevention.condomChoose.${j}`, item)}</li>
                  ))}
                </ul>
              </div>
            )}
            {(id === 'prep' || id === 'pep') && (
              <figure className="m-0 space-y-1.5">
                <img
                  src={id === 'prep' ? './images/prep-bottle.svg' : './images/pep-bottle.svg'}
                  alt={t(
                    id === 'prep' ? 'prevention.prepPhotoAlt' : 'prevention.pepPhotoAlt',
                    id === 'prep'
                      ? 'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)'
                      : 'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)',
                  )}
                  className="w-full max-w-[280px] rounded-2xl border border-border object-cover"
                  loading="lazy"
                />
                <figcaption className="text-[12.5px] text-text-subtle">
                  {t(
                    id === 'prep' ? 'prevention.prepPhotoCaption' : 'prevention.pepPhotoCaption',
                    id === 'prep'
                      ? 'أقراص PrEP المتاحة في ميريت.'
                      : 'أقراص PEP المتاحة في ميريت — ابدأ بأسرع ما يمكن خلال 72 ساعة.',
                  )}
                </figcaption>
              </figure>
            )}
            {id === 'vaccines' && (
              <IllustrativeFigure
                image={VACCINE_FORM_IMAGE}
                alt={t(
                  'prevention.vaccinePhotoAlt',
                  'يدان بقفازين تسحبان اللقاح من قارورة صغيرة إلى سرنجة',
                )}
                caption={t(
                  'prevention.vaccinePhotoCaption',
                  'شكل توضيحي للقاح (قارورة وسرنجة) — قد تختلف العبوة حسب نوع اللقاح والشركة.',
                )}
                maxWidthClass="max-w-[320px]"
              />
            )}
            {id === 'vaccines' && (
              <div className="space-y-2">
                <h3 className="m-0 text-[14.5px] font-bold text-text">
                  {t('prevention.vaxWhereTitle', 'أين يمكن الحصول على كل لقاح؟')}
                </h3>
                <ul className="m-0 p-0 list-none grid gap-2">
                  {[
                    { key: 'hbv', label: t('prevention.vaxHbvLabel', 'التهاب الكبد B') },
                    { key: 'hav', label: t('prevention.vaxHavLabel', 'التهاب الكبد A') },
                    { key: 'hpv', label: t('prevention.vaxHpvLabel', 'فيروس الورم الحلمي HPV') },
                    { key: 'mpox', label: t('prevention.vaxMpoxLabel', 'جدري القرود Mpox') },
                  ].map((row) => (
                    <li
                      key={row.key}
                      className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
                    >
                      <span className="text-[14.5px] font-bold text-text">{row.label}</span>
                      <span className="text-[13.5px] text-text-muted">
                        {t(
                          'prevention.vaxWhereWip',
                          'مكان الحصول عليه: سيُضاف لاحقاً (قيد العمل)',
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ExpandableArticle>
        ))}
      </div>

      <ExpandableArticle
        id="doxy-pep"
        icon={ShieldCheck}
        title={t('prevention.doxyTitle', 'Doxy-PEP: وقاية بعد التعرض لعدوى بكتيرية')}
        open={openId === 'doxy-pep'}
        onToggle={() => toggle('doxy-pep')}
      >
        <p className="m-0 text-[14.5px] text-text-muted leading-relaxed">
          {t(
            'prevention.doxyBody',
            'جرعة واحدة من الدوكسيسيكلين 200 مجم خلال 72 ساعة بعد جنس بدون واقي تُحدث انخفاضات كبيرة في الزهري والكلاميديا؛ أما تأثيرها على السيلان فأصغر ومتغير حسب مقاومة البكتيريا للمضادات الحيوية محلياً، فلا ينبغي الاعتماد عليها للوقاية من السيلان. تُناقش مع الطبيب لمن لديه خطر متكرر (مثل الرجال الذين يمارسون الجنس مع رجال، أو من أُصيب بعدوى بكتيرية خلال آخر 12 شهراً)، وهي لا تحمي من HIV ولا تُغني عن الواقي.',
          )}
        </p>
        <ul className="m-0 ps-5 list-disc space-y-1.5 text-[14.5px] text-text-muted leading-relaxed">
          <li>
            {t(
              'prevention.doxyMore.0',
              'تُستخدم فقط بمشورة طبية؛ أخبر الطبيب عن حساسية المضادات الحيوية أو الحمل أو أدوية أخرى تتناولها.',
            )}
          </li>
          <li>
            {t(
              'prevention.doxyMore.1',
              'حتى مع استخدامها يبقى الفحص الدوري مهماً، لأنها لا تمنع كل العدوى وقد تزيد مقاومة البكتيريا للمضادات عند الإفراط.',
            )}
          </li>
        </ul>
        <Callout tone="note" title={t('prevention.doxyCalloutTitle', 'قبل ما تستخدمها')}>
          {t(
            'prevention.doxyCalloutBody',
            'لا تُؤخذ بشكل متكرر بدون متابعة، ولا تُستخدم بديلاً عن الفحص الدوري. اسأل مقدم الرعاية هل هي مناسبة لحالتك.',
          )}
        </Callout>
      </ExpandableArticle>

      <ExpandableArticle
        id="adult-vaccines"
        icon={Syringe}
        title={t('prevention.vaxTitle', 'جدول سريع لتطعيمات البالغين')}
        open={openId === 'adult-vaccines'}
        onToggle={() => toggle('adult-vaccines')}
      >
        <ul className="m-0 p-0 list-none grid gap-2">
          {[
            {
              key: 'hbv',
              label: t('prevention.vaxHbvLabel', 'التهاب الكبد B'),
              value: t(
                'prevention.vaxHbvValue',
                '3 جرعات على مدى 6 شهور (0 و1 و6) لمعظم البالغين، ومن لم يكمل السلسلة يكملها',
              ),
            },
            {
              key: 'hav',
              label: t('prevention.vaxHavLabel', 'التهاب الكبد A'),
              value: t(
                'prevention.vaxHavValue',
                'جرعتان خلال 6 شهور لمن هم أكثر عرضة، ومنهم الرجال الذين يمارسون الجنس مع رجال',
              ),
            },
            {
              key: 'hpv',
              label: t('prevention.vaxHpvLabel', 'فيروس الورم الحلمي HPV'),
              value: t(
                'prevention.vaxHpvValue',
                '3 جرعات على مدى 6 شهور؛ من سن 9 وحتى 26 سنة، والأفضل قبل بداية النشاط الجنسي؛ وفوق 26 يُتخذ القرار مع الطبيب',
              ),
            },
          ].map((row) => (
            <li
              key={row.key}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
            >
              <span className="text-[14.5px] font-bold text-text">{row.label}</span>
              <span className="text-[13.5px] text-text-muted">{row.value}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 text-[14.5px] text-text-muted leading-relaxed">
          {t(
            'prevention.vaxNote',
            'قد يختلف الجدول حسب العمر والحالة الصحية والتطعيمات السابقة؛ الطبيب يؤكد الجرعات والمواعيد المناسبة لك، ومن لم يكمل سلسلة بدأها يكملها عادة دون البدء من جديد.',
          )}
        </p>
      </ExpandableArticle>

      <div className="merit-card bg-band p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <strong className="block text-[17px] text-text mb-1">
            {t('prevention.packTitle', 'اطلب حزمة وقائية مجانية')}
          </strong>
          <p className="m-0 text-sm text-text-muted">
            {t(
            'prevention.packBody',
            'PEP وPrEP والواقي والمزلق مجاناً من مبادرة ميريت، وبسرية تامة دون مشاركة بياناتك.',
          )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={buildWhatsappUrl(
              t(
        'prevention.waMessage',
        'مرحباً، أريد التواصل بخصوص طلب حزمة وقائية مجانية من مبادرة ميريت.',
      ),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold hover:opacity-95 transition"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>{t('prevention.waCta', 'واتساب')}</span>
          </a>
          <Link
            to="/urgent"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-urgent-border bg-urgent-soft text-urgent-text text-sm font-bold hover:opacity-95 transition"
          >
            <span>{t('prevention.urgentCta', 'تعرض خلال 72 ساعة؟')}</span>
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}
