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

interface Pillar {
  id: string;
  icon: typeof ShieldCheck;
  title: string;
  text: string;
  para: string;
  tips: string[];
  note: string;
  vaccines?: string[];
}

const PILLARS: Pillar[] = [
  {
    id: 'barriers',
    icon: ShieldCheck,
    title: 'الواقي الذكري والحواجز الفموية',
    text: 'استخدامها بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، مع العلم أنها لا تمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).',
    para: 'الواقي الذكري الخارجي يقلل كثيراً من انتقال HIV والعدوى المنقولة جنسياً عند استخدامه من البداية إلى النهاية في كل مرة. استخدم مزلقاً مائياً أو سيليكونياً مع اللاتكس، ولا تستخدم زيتاً أو لوشن لأنه قد يضعف الواقي.',
    tips: [
      'الواقي الأنثوي (الداخلي) خيار إضافي للجنس المهبلي أو الشرجي، ويستخدمه أي شخص بغض النظر عن جنسه.',
      'الحاجز الفموي (Dental dam) أو قطعة لاتكس نظيفة تقلل التلامس المباشر أثناء الجنس الفموي المهبلي أو الشرجي.',
      'الواقي لا يغطي كل الجلد؛ لذلك لا يمنع تماماً الهربس وHPV والزهري وMpox، لكنه يقلل خطرها.',
    ],
    note: 'استخدم واقياً جديداً في كل مرة، وتأكد من تاريخ الصلاحية، ولا تستخدم واقيين معاً.',
  },
  {
    id: 'vaccines',
    icon: Syringe,
    title: 'اللقاحات والتطعيمات (HBV / HAV / HPV / Mpox)',
    text: 'التطعيم ضد التهاب الكبد B يُعد وسيلة الوقاية الأساسية منه، كما تتوفر لقاحات لـ HPV (مثل Gardasil — يقي ولا يعالج عدوى قائمة)، والتهاب الكبد A، وجدري القرود Mpox لبعض الفئات وفق التوصيات الطبية.',
    para: 'التطعيم يحمي قبل التعرض للفيروس، ولا يعالج عدوى قائمة؛ لذلك يُفضل أخذه في أقرب فرصة، خاصة لمن لم يأخذه في الطفولة. تختلف الجدولة حسب العمر واللقاح والحالة الصحية، ويمكن للطبيب أو مقدم الرعاية أن يوضح ما يناسبك.',
    vaccines: [
      'التهاب الكبد B (HBV): لقاح مثل Engerix-B — 3 جرعات على مدى 6 شهور (0 و1 و6) لمعظم البالغين. أماكن التوفّر: قيد الإعداد وستُضاف لاحقاً.',
      'التهاب الكبد A (HAV): لقاح مثل Havrix — جرعتان خلال 6 شهور لمن هم أكثر عرضة. أماكن التوفّر: قيد الإعداد وستُضاف لاحقاً.',
      'فيروس الورم الحليمي HPV: لقاح مثل Gardasil 9 أو Cervarix حسب المتاح — 3 جرعات للبالغين على مدى 6 شهور. أماكن التوفّر: قيد الإعداد وستُضاف لاحقاً.',
      'جدري القرود Mpox: لقاح مثل JYNNEOS / Imvanex لبعض الفئات المعرضة للخطر وفق توصية الطبيب. أماكن التوفّر: قيد الإعداد وستُضاف لاحقاً.',
    ],
    tips: [
      'من فاتته جرعة يكمل السلسلة ولا يعيدها من البداية.',
      'اسأل الطبيب عن اللقاحات المناسبة لعمرك وحالتك الصحية.',
      'احتفظ بسجل التطعيمات إن أمكن، فقد تحتاجه لاحقاً.',
    ],
    note: 'قائمة أماكن التوفّر التفصيلية لكل لقاح قيد الإعداد وستُحدَّث لاحقاً.',
  },
  {
    id: 'prep',
    icon: ShieldPlus,
    title: 'الوقاية قبل التعرض (PrEP)',
    text: 'أدوية وقائية تُستخدم قبل التعرض المحتمل لـ HIV لدى الأشخاص الذين قد يستفيدون منها. توجد نظم يومية ونظم محددة حسب الدواء والإرشادات. نظام 2-1-1 ليس مناسباً لكل الأشخاص أو كل أنواع التعرض، ولا ينبغي تطبيقه دون مشورة مختص.',
    para: 'PrEP دواء يُستخدم قبل التعرض المحتمل لـ HIV لمنع العدوى، وليس علاجاً بعد التعرض؛ بعد التعرض المحتمل يلزم تقييم PEP.',
    tips: [
      'يوجد نظام يومي، وأنظمة أخرى تعتمد على نوع الدواء ونوع التعرض؛ نظام 2-1-1 لا يناسب الجميع أو كل حالات التعرض.',
      'PrEP لا يحمي من بقية العدوى المنقولة جنسياً، لذلك استمر في استخدام الواقي عند الحاجة.',
      'الالتزام بالجرعات ضروري، ويُطلب فحص HIV قبل البدء والمتابعة الدورية أثناء الاستخدام.',
    ],
    note: 'القرار بشأن PrEP يكون مع مقدم الرعاية بناءً على تاريخك الصحي ونمط التعرض، وهو خيار للنساء والرجال والأشخاص المتحولين جنسياً حسب الحالة.',
  },
  {
    id: 'pep',
    icon: Clock,
    title: 'الوقاية الطارئة بعد التعرض (PEP)',
    text: 'يجب طلب الرعاية فوراً وبدء العلاج بأسرع ما يمكن بعد تعرض محتمل لـ HIV، ولا يتجاوز البدء 72 ساعة وفق الإرشادات، وتستمر الدورة عادة 28 يوماً.',
    para: 'PEP دورة علاج مضادة للفيروسات تبدأ بأسرع ما يمكن بعد تعرض محتمل لـ HIV، وخلال 72 ساعة كحد أقصى؛ وكلما بدأت أبكر كان أفضل.',
    tips: [
      'تستمر الدورة عادة 28 يوماً، ولا تتوقف مبكراً إذا شعرت بتحسن؛ أكملها وفق تعليمات الطبيب.',
      'لا تنتظر نتيجة تحليل أو ظهور أعراض قبل طلب PEP.',
      'قد يشمل التقييم فحوصات أخرى أو لقاح التهاب الكبد B أو وسائل منع حمل طارئة حسب الحالة.',
    ],
    note: 'إذا مرت أكثر من 72 ساعة على التعرض، اسأل الطبيب؛ قد توجد خطوات أخرى مناسبة لحالتك. PEP متاح للجميع بغض النظر عن الجنس أو الهوية.',
  },
  {
    id: 'needles',
    icon: ShieldCheck,
    title: 'عدم مشاركة الإبر والأدوات الحادة',
    text: 'تجنّب مشاركة الإبر أو أدوات الحقن أو الأدوات الحادة، والتأكد من التعقيم وسلامة أدوات الوشم والثقب يقي من HIV والتهاب الكبد B وC.',
    para: 'مشاركة الإبر أو المحاقن أو أدوات الحقن تنقل الدم بين الأشخاص، ويمكن أن تنقل HIV والتهاب الكبد B وC؛ استخدم إبرة وأدوات جديدة أو معقمة لكل مرة.',
    tips: [
      'تأكد أن أدوات الوشم والثقب معقمة أو أحادية الاستخدام، وأن المكان يتبع إجراءات نظافة سليمة.',
      'لا تشارك أدوات الحقن أو شفرات الحلاقة أو فراشي الأسنان الخاصة مع آخرين.',
      'برامج الحد من الضرر توفر أدوات نظيفة ومعلومات ودعماً دون حكم أو وصم.',
    ],
    note: 'إذا تعرضت لطعنة إبرة أو مشاركة أداة حديثة، اطلب التقييم الطبي فوراً.',
  },
  {
    id: 'partner',
    icon: HeartHandshake,
    title: 'الفحص والحوار مع الشريك بلا وصم',
    text: 'إجراء الفحوصات المناسبة، ومناقشة الفحص مع الشريك دون لوم أو وصم. وعند تشخيص عدوى، يجب اتباع تعليمات الطبيب بشأن العلاج وإبلاغ الشركاء المعنيين بطريقة آمنة.',
    para: 'الفحص الدوري للصحة الجنسية يساعد على اكتشاف العدوى مبكراً حتى دون أعراض، ويحمي الشريك أيضاً؛ الحوار عن الفحص يكون بهدوء واحترام دون لوم.',
    tips: [
      'اختر وقتاً ومكاناً مناسبين، وتحدث بلغة واضحة عن الفحوصات والحماية.',
      'عند تشخيص عدوى، اتبع تعليمات الطبيب بشأن العلاج وإبلاغ الشركاء المعنيين بطريقة آمنة.',
      'يمكن الاستعانة بمقدم رعاية أو خدمة دعم للمساعدة في الحوار أو الإبلاغ إذا كان ذلك صعباً.',
    ],
    note: 'الوصم والخوف قد يؤخران الفحص والعلاج؛ المعلومات الصحيحة والدعم يسهلان الخطوة.',
  },
];

function ExpandableArticle({
  id,
  icon: Icon,
  title,
  summary,
  badge,
  open,
  onToggle,
  expandLabel,
  collapseLabel,
  children,
}: {
  id: string;
  icon: typeof ShieldCheck;
  title: string;
  summary: string;
  badge?: string;
  open: boolean;
  onToggle: () => void;
  expandLabel: string;
  collapseLabel: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="merit-card scroll-anchor border-s-4 p-5 sm:p-6 space-y-3"
      style={{ borderInlineStartColor: 'var(--primary)' }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-10 h-10 rounded-md border border-border bg-surface-muted flex items-center justify-center shrink-0 mt-0.5 text-primary">
            <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            {badge && (
              <span className="inline-flex mb-1.5 text-[11.5px] font-bold px-2 py-0.5 rounded bg-note-bg text-note-text">
                {badge}
              </span>
            )}
            <h2 className="text-xl sm:text-[21px] font-bold text-text m-0">{title}</h2>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-details`}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface hover:bg-accent-soft text-primary text-[12.5px] font-bold transition"
        >
          <span>{open ? collapseLabel : expandLabel}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>

      <p className="m-0 text-[14.5px] text-text-muted leading-relaxed max-w-[75ch]">{summary}</p>

      {open && (
        <div
          id={`${id}-details`}
          className="space-y-3 pt-3 border-t border-border text-[15px] leading-[1.9] text-text max-w-[75ch]"
        >
          {children}
        </div>
      )}
    </article>
  );
}

export default function PreventionPage() {
  const { t } = useI18n();
  const { hash } = useLocation();
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(['barriers']));

  usePageMeta({
    title: t('prevention.title', 'الوقاية واللقاحات وPrEP/PEP'),
    description: t(
      'prevention.metaDescription',
      'خطوات عملية للوقاية من العدوى المنقولة جنسياً: الواقي، اللقاحات، PrEP، PEP، ومبدأ U=U.',
    ),
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    if (PILLARS.some((pillar) => pillar.id === id) || id === 'adult-vaccines') {
      setOpenIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    }
    const el = document.getElementById(id);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }, [hash]);

  const expandLabel = t('prevention.expand', 'اقرأ المزيد');
  const collapseLabel = t('prevention.collapse', 'إخفاء التفاصيل');

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-5">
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
        )}{' '}
        <Link
          to="/guide/uu"
          className="font-bold underline underline-offset-4 hover:no-underline"
        >
          {t('prevention.uuLink', 'اقرأ المقال الكامل عن U=U')}
        </Link>
      </Callout>

      <div className="space-y-4">
        {PILLARS.map((pillar, i) => {
          const isOpen = openIds.has(pillar.id);
          const isVaccines = pillar.id === 'vaccines';
          return (
            <ExpandableArticle
              key={pillar.id}
              id={pillar.id}
              icon={pillar.icon}
              title={t(`prevention.pillar.${i}.title`, pillar.title)}
              summary={t(`prevention.pillar.${i}.text`, pillar.text)}
              badge={isVaccines ? t('prevention.wip', 'قيد الإعداد') : undefined}
              open={isOpen}
              onToggle={() => toggle(pillar.id)}
              expandLabel={expandLabel}
              collapseLabel={collapseLabel}
            >
              <p className="m-0">{t(`prevention.pillar.${i}.para`, pillar.para)}</p>
              {pillar.vaccines && (
                <ul className="list-disc ps-6 m-0 space-y-1.5">
                  {pillar.vaccines.map((vaccine, j) => (
                    <li key={j}>{t(`prevention.vaxInfo.${j}`, vaccine)}</li>
                  ))}
                </ul>
              )}
              <ul className="list-disc ps-6 m-0 space-y-1.5">
                {pillar.tips.map((tip, j) => (
                  <li key={j}>{t(`prevention.pillar.${i}.tip.${j}`, tip)}</li>
                ))}
              </ul>
              <Callout tone="note">{t(`prevention.pillar.${i}.note`, pillar.note)}</Callout>
            </ExpandableArticle>
          );
        })}
      </div>

      <ExpandableArticle
        id="adult-vaccines"
        icon={Syringe}
        title={t('prevention.vaxTitle', 'جدول سريع لتطعيمات البالغين')}
        summary={t(
          'prevention.adultVax.summary',
          'مواعيد مبسطة للقاحات التهاب الكبد A وB وHPV للبالغين؛ التوقيت الدقيق يحدده الطبيب.',
        )}
        badge={t('prevention.wip', 'قيد الإعداد')}
        open={openIds.has('adult-vaccines')}
        onToggle={() => toggle('adult-vaccines')}
        expandLabel={expandLabel}
        collapseLabel={collapseLabel}
      >
        <p className="m-0">
          {t(
            'prevention.adultVax.intro',
            'هذا الجدول إرشادي مبسط، وقد تختلف الجرعات حسب العمر واللقاح والحالة الصحية. من فاتته جرعة يكمل السلسلة، وأماكن التوفّر التفصيلية قيد الإعداد وستُضاف لاحقاً.',
          )}
        </p>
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
                '3 جرعات على مدى 6 شهور (0 و1–2 و6) للبالغين، ومن سن 9 وحتى 26 سنة، والأفضل قبل بداية النشاط الجنسي؛ وفوق 26 يُتخذ القرار مع الطبيب',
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
        <Callout tone="note">
          {t(
            'prevention.adultVax.note',
            'اسأل الطبيب أو الصيدلي عن اللقاح المناسب لعمرك، ولا تبدأ أو توقف لقاحاً دون مشورة.',
          )}
        </Callout>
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
