import { IdentityArt } from '../components/ui/IdentityArt';
import { BottlePhoto } from '../components/ui/BottlePhoto';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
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
import { PEP_URGENCY, PEP_DETAILS, PREP_DETAILS } from '../data/preventionDetails';
import { VACCINE_FORM_IMAGE } from '../data/illustrativeImages';

const PILLARS = [
  {
    id: 'barriers',
    icon: ShieldCheck,
    title: 'الواقي الذكري',
    text: 'استخدام الواقي الذكري بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، لكنه لا يمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).',
    more: [
      'تحقق من تاريخ الصلاحية، واحفظ الواقي بعيداً عن الحرارة والأدوات الحادة، واستخدم واقياً جديداً في كل مرة ولا تعيد استخدامه.',
      'مع الواقي اللاتكس استخدم مزلقاً مائياً أو سيليكونياً؛ الزيوت قد تضعف اللاتكس.',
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
      'افحص بعد شريك جديد وبانتظام عند استمرار احتمالات التعرض، مع مراعاة موعد الفحص المناسب لكل تحليل.',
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
          <span className="flex-1 text-base font-bold text-text">{title}</span>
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

export default function PreventionPage({ vaccinesOnly = false }: { vaccinesOnly?: boolean }) {
  const { t } = useI18n();
  const { hash } = useLocation();
  const [openId, setOpenId] = useState<string | null>(vaccinesOnly ? 'vaccines' : 'pep');
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  usePageMeta({
    title: vaccinesOnly ? t('nav.vaccines', 'اللقاحات') : t('prevention.title', 'الوقاية وPrEP/PEP'),
    description: vaccinesOnly ? t('prevention.pillar.1.text', PILLARS[1].text) : t(
        'prevention.metaDescription',
        'خطوات عملية للوقاية من العدوى المنقولة جنسياً: الواقي، PrEP، PEP، ومبدأ U=U.',
      ),
  });

  useEffect(() => {
    if (!hash) { setOpenId(vaccinesOnly ? 'vaccines' : 'pep'); return; }
    const id = hash.slice(1);
    setOpenId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const timer = window.setTimeout(() => el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), 60);
    return () => window.clearTimeout(timer);
  }, [hash, vaccinesOnly]);

  if (!vaccinesOnly && hash === '#testing') return <Navigate replace to="/testing" />;
  if (!vaccinesOnly && ['#vaccines', '#adult-vaccines'].includes(hash)) return <Navigate replace to={'/vaccines' + hash} />;

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: vaccinesOnly ? t('nav.vaccines', 'اللقاحات') : t('prevention.crumb', 'الوقاية') },
    ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <ShieldPlus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('prevention.kicker', 'خطوات عملية بلا وصم')}</span>
        </div>
        <h1 className="merit-heading text-2xl sm:text-3xl font-bold text-text m-0">
          <span>{vaccinesOnly ? t('nav.vaccines', 'اللقاحات') : t('prevention.heading', 'الوقاية وتقليل احتمالات انتقال العدوى')}</span>
          <IdentityArt pose="prevention" />
        </h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link className="font-bold text-primary underline underline-offset-4" to={vaccinesOnly ? '/prevention' : '/vaccines'}>
          {vaccinesOnly ? t('nav.preventionFull', 'الوقاية') : t('nav.vaccines', 'اللقاحات')} <ForwardArrow className="inline w-4 h-4" />
        </Link>
        {!vaccinesOnly && <Link to="/testing" className="font-bold text-primary underline underline-offset-4">
          {t('testing.title', 'اعرف أقرب مكان للفحص وإمتى لازم الفحص؟')} <ForwardArrow className="inline w-4 h-4" />
        </Link>}
      </div>
      {!vaccinesOnly && <Callout tone="urgent" title={t('prevention.pepUrgencyTitle', '72 ساعة ممكن تغيّر حياتك')}>
        <p className="m-0">{t(...PEP_URGENCY)}</p>
        <a href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold underline mt-2">
          <WhatsAppIcon className="w-5 h-5" />{t('prevention.waCta', 'واتساب')}
        </a>
      </Callout>}
      {!vaccinesOnly && <Callout
        tone="safe"
        title={t('prevention.uuTitle', 'مبدأ U=U (غير قابل للكشف = لا ينتقل جنسياً)')}
      >
        {t('prevention.uuBodyBefore', 'العلاج المنتظم للشخص المتعايش مع')}{' '}
        <bdi dir="ltr">HIV</bdi>{' '}
        {t(
          'prevention.uuBodyAfter',
          'قد يخفض الحمل الفيروسي إلى مستوى غير قابل للكشف؛ وعند استمرار عدم الكشف لا يحدث انتقال جنسي للفيروس.',
        )}
      </Callout>}

      <div className="space-y-4">
        {(vaccinesOnly ? [1] : [3, 2, 0, 4, 5]).map(i => ({ ...PILLARS[i], i })).map(({ id, icon, title, text, more, i }) => (
          <ExpandableArticle
            key={id}
            id={id}
            icon={icon}
            title={t(`prevention.pillar.${i}.title`, title)}
            open={openId === id}
            onToggle={() => toggle(id)}
          >
            <p className="m-0 text-sm text-text-muted leading-relaxed">
              {t(`prevention.pillar.${i}.text`, text)}
            </p>
            <ul className="m-0 ps-5 list-disc space-y-1.5 text-sm text-text-muted leading-relaxed">
              {more.map((item, j) => (
                <li key={j}>{t(`prevention.pillar.${i}.more.${j}`, item)}</li>
              ))}
            </ul>
            {id === 'barriers' && (
              <p className="m-0 text-sm font-semibold text-text">
                {t('prevention.skinToSkinNote', 'في احتمالية للعدوى عن طريق ملامسة الجلد للجلد في فيروسات وبكتيريا جلدية زي الهربس والزهري وHPV، حتى من غير إيلاج، والواقي بيقلل الخطر لكنه ما بيغطيش كل الجلد. والشرخ الشرجي ممكن يزود نسبة الإصابة بفيروس نقص المناعة البشري HIV لأن الجلد المفتوح والدم بيخلوا دخول الفيروس أسهل.')}
              </p>
            )}
            {id === 'barriers' && (
              <div className="space-y-2">
                <h3 className="m-0 text-sm font-bold text-text">
                  {t('prevention.condomChooseTitle', 'إزاي تختار الكاندوم المناسب')}
                </h3>
                <ul className="m-0 ps-5 list-disc space-y-1.5 text-sm text-text-muted leading-relaxed">
                  {[
                    'المقاس والملاءمة: لازم يكون مظبوط على الجسم، لا ضيق يخنق ولا واسع يزحلق. المقاسات والأشكال بتختلف من شركة لشركة، فجرّب أكتر من نوع لحد ما تلاقي المريح — الكاندوم اللي بيزحلق أو بيضغط احتماله أكبر يفشل أو يتشال.',
                    'الخامة: اللاتكس هو الأساسي. لو عندك أو عند شريكك حساسية من اللاتكس، استخدم كاندوم بولي أيزوبرين أو بولي يوريثان. الكاندوم المصنوع من جلد الخروف لا يحمي من العدوى المنقولة جنسياً.',
                    'الاستخدام: الكاندوم الذكري بيتلبس على القضيب قبل بداية الاتصال الجنسي، ويُستخدم طوال العلاقة.',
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
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,190px)] items-center">
                <div className="space-y-3 text-sm text-text-muted leading-relaxed">
                  {(id === 'pep' ? PEP_DETAILS : PREP_DETAILS).map(([key, fallback]) => <p key={key} className="m-0">{t(key, fallback)}</p>)}
                  <a className="text-primary underline underline-offset-4" href={id === 'pep' ? 'https://www.who.int/publications/i/item/9789240095137' : 'https://www.cdc.gov/hiv/prevention/PrEP.html'} target="_blank" rel="noopener noreferrer">{id === 'pep' ? 'WHO — PEP' : 'CDC — PrEP'}</a>
                </div>
              <figure className="m-0 space-y-1.5">
                <div className="max-w-[230px] mx-auto">
                  <BottlePhoto kind={id} />
                </div>
                <figcaption className="text-xs text-text-subtle">
                  {t(
                    id === 'prep' ? 'prevention.prepPhotoCaption' : 'prevention.pepPhotoCaption',
                    id === 'prep'
                      ? 'صورة توضيحية لأقراص PrEP المتاحة في ميريت — قد تختلف العبوة.'
                      : 'صورة توضيحية لأقراص PEP المتاحة في ميريت — قد تختلف العبوة؛ ابدأ بأسرع ما يمكن خلال 72 ساعة.',
                  )}
                </figcaption>
              </figure>
              </div>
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
                <h3 className="m-0 text-sm font-bold text-text">
                  {t('prevention.vaxWhereTitle', 'أين يمكن الحصول على كل لقاح؟')}
                </h3>
                <ul className="m-0 p-0 list-none grid gap-2">
                  {[
                    { key: 'hbv', label: t('prevention.vaxHbvLabel', 'التهاب الكبد B') },
                    { key: 'hav', label: t('prevention.vaxHavLabel', 'التهاب الكبد A') },
                    { key: 'hpv', label: t('prevention.vaxHpvLabel', 'فيروس الورم الحليمي HPV') },
                    { key: 'mpox', label: t('prevention.vaxMpoxLabel', 'جدري القرود Mpox') },
                  ].map((row) => (
                    <li
                      key={row.key}
                      className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
                    >
                      <span className="text-sm font-bold text-text">{row.label}</span>
                      <span className="text-sm text-text-muted">
                        {t(
                          'prevention.vaxWherePlaces',
                          'فاكسيرا، المصل واللقاح، صيدلية العزبي، صيدلية الإسعاف',
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="m-0 text-sm text-text-muted">
                  {t(
                    'prevention.vaxWhereNote',
                    'التوفر بيختلف حسب اللقاح والفرع، فاتأكد قبل ما تروح.',
                  )}
                </p>
                <p className="m-0 text-sm font-semibold text-text">
                  {t(
                    'prevention.vaxHpvProtectionNote',
                    'لقاح HPV بيقي وبيحمي من الإصابة في المستقبل، لكن الحماية مش فورية: بتتبني مع الوقت، وبعد 3 شهور على الأقل من بدء التطعيم واستكمال الجرعات حسب الجدول، واللقاح ما بيعالجش عدوى موجودة أصلاً.',
                  )}
                </p>
                <p className="m-0 text-sm font-semibold text-text">
                  {t(
                    'prevention.vaxHbvFreeNote',
                    'تطعيم فيروس بي الكبدي متوفر مجاناً في مستشفيات الحميات للمتعايشين مع فيروس نقص المناعة.',
                  )}
                </p>
              </div>
            )}
          </ExpandableArticle>
        ))}
      </div>

      {!vaccinesOnly && <Link to="/testing" className="merit-card bg-band p-5 sm:p-6 flex items-center justify-between gap-4">
        <span>
          <strong className="block text-lg text-text">{t('testing.title', 'اعرف أقرب مكان للفحص وإمتى لازم الفحص؟')}</strong>
          <span className="block mt-1 text-sm text-text-muted">{t('testing.whenIntro', 'بعد 14 يوم من وقت التعرض، وباقي الخيارات حسب نوع التحليل.')}</span>
        </span>
        <ForwardArrow className="w-5 h-5 shrink-0 text-primary" />
      </Link>}

      {!vaccinesOnly && <ExpandableArticle
        id="doxy-pep"
        icon={ShieldCheck}
        title={t('prevention.doxyTitle', 'Doxy-PEP: وقاية بعد التعرض لعدوى بكتيرية')}
        open={openId === 'doxy-pep'}
        onToggle={() => toggle('doxy-pep')}
      >
        <p className="m-0 text-sm text-text-muted leading-relaxed">
          {t(
            'prevention.doxyBody',
            'جرعة واحدة من الدوكسيسيكلين 200 مجم خلال 72 ساعة بعد جنس بدون واقي تُحدث انخفاضات كبيرة في الزهري والكلاميديا؛ أما تأثيرها على السيلان فأصغر ومتغير حسب مقاومة البكتيريا للمضادات الحيوية محلياً، فلا ينبغي الاعتماد عليها للوقاية من السيلان. تُناقش مع الطبيب لمن لديه خطر متكرر (مثل الرجال الذين يمارسون الجنس مع رجال، أو من أُصيب بعدوى بكتيرية خلال آخر 12 شهراً)، وهي لا تحمي من HIV ولا تُغني عن الواقي.',
          )}
        </p>
        <ul className="m-0 ps-5 list-disc space-y-1.5 text-sm text-text-muted leading-relaxed">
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
      </ExpandableArticle>}

      {vaccinesOnly && <ExpandableArticle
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
              label: t('prevention.vaxHpvLabel', 'فيروس الورم الحليمي HPV'),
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
              <span className="text-sm font-bold text-text">{row.label}</span>
              <span className="text-sm text-text-muted">{row.value}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 text-sm text-text-muted leading-relaxed">
          {t(
            'prevention.vaxNote',
            'قد يختلف الجدول حسب العمر والحالة الصحية والتطعيمات السابقة؛ الطبيب يؤكد الجرعات والمواعيد المناسبة لك، ومن لم يكمل سلسلة بدأها يكملها عادة دون البدء من جديد.',
          )}
        </p>
      </ExpandableArticle>}

      {!vaccinesOnly && <div className="merit-card bg-band p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <strong className="block text-lg text-text mb-1">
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
      </div>}
    </div>
  );
}
