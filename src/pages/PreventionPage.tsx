import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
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

const PILLARS = [
  {
    id: 'barriers',
    icon: ShieldCheck,
    title: 'الواقي الذكري والحواجز الفموية',
    text: 'استخدامها بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، مع العلم أنها لا تمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).',
  },
  {
    id: 'vaccines',
    icon: Syringe,
    title: 'اللقاحات والتطعيمات (HBV / HAV / HPV / Mpox)',
    text: 'التطعيم ضد التهاب الكبد B يُعد وسيلة الوقاية الأساسية منه، كما تتوفر لقاحات لـ HPV (مثل Gardasil — يقي ولا يعالج عدوى قائمة)، والتهاب الكبد A، وجدري القرود Mpox لبعض الفئات وفق التوصيات الطبية.',
  },
  {
    id: 'prep',
    icon: ShieldPlus,
    title: 'الوقاية قبل التعرض (PrEP)',
    text: 'أدوية وقائية تُستخدم قبل التعرض المحتمل لـ HIV لدى الأشخاص الذين قد يستفيدون منها. توجد نظم يومية ونظم محددة حسب الدواء والإرشادات. نظام 2-1-1 ليس مناسباً لكل الأشخاص أو كل أنواع التعرض، ولا ينبغي تطبيقه دون مشورة مختص.',
  },
  {
    id: 'pep',
    icon: Clock,
    title: 'الوقاية الطارئة بعد التعرض (PEP)',
    text: 'يجب طلب الرعاية فوراً وبدء العلاج بأسرع ما يمكن بعد تعرض محتمل لـ HIV، ولا يتجاوز البدء 72 ساعة وفق الإرشادات، وتستمر الدورة عادة 28 يوماً.',
  },
  {
    id: 'needles',
    icon: ShieldCheck,
    title: 'عدم مشاركة الإبر والأدوات الحادة',
    text: 'تجنّب مشاركة الإبر أو أدوات الحقن أو الأدوات الحادة، والتأكد من التعقيم وسلامة أدوات الوشم والثقب يقي من HIV والتهاب الكبد B وC.',
  },
  {
    id: 'partner',
    icon: HeartHandshake,
    title: 'الفحص والحوار مع الشريك بلا وصم',
    text: 'إجراء الفحوصات المناسبة، ومناقشة الفحص مع الشريك دون لوم أو وصم. وعند تشخيص عدوى، يجب اتباع تعليمات الطبيب بشأن العلاج وإبلاغ الشركاء المعنيين بطريقة آمنة.',
  },
];

export default function PreventionPage() {
  const { t } = useI18n();
  const { hash } = useLocation();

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
    const el = document.getElementById(hash.slice(1));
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PILLARS.map(({ id, icon: Icon, title, text }, i) => (
          <section
            key={id}
            id={id}
            className="merit-card scroll-anchor p-5 sm:p-6 space-y-2.5"
          >
            <div className="flex items-center gap-2.5 text-primary">
              <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <h2 className="text-[16.5px] font-bold text-text m-0">
                {t(`prevention.pillar.${i}.title`, title)}
              </h2>
            </div>
            <p className="m-0 text-[14.5px] text-text-muted leading-relaxed">
              {t(`prevention.pillar.${i}.text`, text)}
            </p>
          </section>
        ))}
      </div>

      <section id="doxy-pep" className="merit-card scroll-anchor p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2.5 text-primary">
          <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <h2 className="text-[16.5px] font-bold text-text m-0">
            {t('prevention.doxyTitle', 'Doxy-PEP: وقاية بعد التعرض لعدوى بكتيرية')}
          </h2>
        </div>
        <p className="m-0 text-[14.5px] text-text-muted leading-relaxed">
          {t(
            'prevention.doxyBody',
            'جرعة واحدة من الدوكسيسيكلين 200 مجم خلال 72 ساعة بعد جنس بدون واقي تقلل بشكل واضح من الزهري والكلاميديا. تُناقش مع الطبيب لمن لديه خطر متكرر (مثل الرجال الذين يمارسون الجنس مع رجال، أو من أُصيب بعدوى بكتيرية خلال آخر 12 شهراً)، وهي لا تحمي من HIV ولا من السيلان، ولا تُغني عن الواقي.',
          )}
        </p>
        <Callout tone="note" title={t('prevention.doxyCalloutTitle', 'قبل ما تستخدمها')}>
          {t(
            'prevention.doxyCalloutBody',
            'لا تُؤخذ بشكل متكرر بدون متابعة، ولا تُستخدم بديلاً عن الفحص الدوري. اسأل مقدم الرعاية هل هي مناسبة لحالتك.',
          )}
        </Callout>
      </section>

      <section id="adult-vaccines" className="merit-card scroll-anchor p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2.5 text-primary">
          <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
            <Syringe className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <h2 className="text-[16.5px] font-bold text-text m-0">
            {t('prevention.vaxTitle', 'جدول سريع لتطعيمات البالغين')}
          </h2>
        </div>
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
                'من سن 9 وحتى 26 سنة، والأفضل قبل بداية النشاط الجنسي؛ وفوق 26 يُتخذ القرار مع الطبيب',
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
      </section>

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
