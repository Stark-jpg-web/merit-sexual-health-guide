import { Link } from 'react-router-dom';
import { AlertCircle, Printer, TriangleAlert } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

const URGENT_ITEMS = [
  'تعرض محتمل لـ HIV خلال 72 ساعة لتقييم PEP، وكلما أبكر كان أفضل.',
  'ألم مفاجئ أو شديد في الخصية، أو ألم شديد أسفل البطن، أو حمى مع ألم بالحوض.',
  'اعتداء جنسي حديث: رعاية عاجلة تشمل PEP والوقاية من التهاب الكبد B ومنع الحمل الطارئ.',
];

const QUICK_SIGNS = [
  'ألم في الصدر.',
  'صعوبة في التنفس.',
  'ألم شديد في البطن.',
  'حمّى عالية.',
  'نزيف.',
  'تورم وألم في الخصية.',
];

const SOON_ITEMS = [
  'إفرازات غير معتادة.',
  'حرقان مستمر عند التبول.',
  'قرحة أو طفح تناسلي جديد.',
  'حكة أو تقرحات أو ألم حول الشرج.',
  'حمل مع احتمال التعرض.',
  'تعرض محتمل دون أعراض.',
];

export default function UrgentHelpPage() {
  const { t } = useI18n();

  usePageMeta({
    title: t('urgent.title', 'متى أطلب المساعدة الطبية؟'),
    description: t(
      'urgent.metaDescription',
      'الحالات العاجلة التي تستدعي التوجه الفوري للرعاية الطبية (بما فيها PEP خلال 72 ساعة)، والحالات التي تستدعي حجز تقييم قريب.',
    ),
  });

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('urgent.crumb', 'متى أطلب المساعدة؟') },
        ]}
      />

      <div className="page-intro urgent-intro flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-urgent-text">
            <TriangleAlert className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            <span>{t('urgent.kicker', 'إرشادات الطوارئ والتقييم الطبي')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
            {t('urgent.title', 'متى أطلب المساعدة الطبية؟')}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-text hover:border-primary hover:text-primary text-sm font-bold shadow-sm transition shrink-0"
        >
          <Printer className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('urgent.print', 'طباعة / حفظ كـ PDF')}</span>
        </button>
      </div>

     

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section
          aria-labelledby="urgent-now-heading"
          className="merit-card bg-urgent-soft border-urgent-border border-s-4 p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center gap-2.5 text-urgent-text">
            <TriangleAlert className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="urgent-now-heading" className="text-xl font-bold m-0">
              {t('urgent.nowHeading', 'علامات تستدعي الخطر ')}
            </h2>
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold m-0 text-urgent-text">
              
            </h3>
            <ul className="list-disc ps-6 m-0 space-y-2 text-sm leading-relaxed text-text">
              {URGENT_ITEMS.map((item, index) => (
                <li key={item}>{t(`urgent.item.${index}`, item)}</li>
              ))}
            </ul>
            <Link
              to="/urgent/consult"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-[#F0FDFA] text-[#06011a] text-base font-bold transition hover:opacity-95"
            >
              <span>{t('urgent.quick.cta', 'ابعتلنا فورًا')}</span>
            </Link>
          </div>
        </section>
  <section
        id="quick-consult"
        aria-labelledby="quick-consult-heading"
        className="merit-card border-s-4 border-urgent-border bg-urgent-soft p-5 sm:p-6 space-y-4 scroll-anchor"
      >
        <div className="flex items-start gap-2.5">
          <TriangleAlert className="w-6 h-6 shrink-0 mt-0.5 text-urgent-text" strokeWidth={2} aria-hidden="true" />
          <div className="min-w-0">
            <h2 id="quick-consult-heading" className="text-xl font-bold m-0 text-urgent-text">
              {t('urgent.quick.title', 'متى أطلب المساعدة الطبية')}
            </h2>
          <h3 className="text-sm font-bold m-0 text-urgent-text">
            {t('urgent.signsHeading', '(علامات تستدعي التوجه الفوري إلى الطوارئ)')}
            </h3>
          </div>
        </div>

        <ul className="list-disc ps-6 m-0 space-y-1.5 text-base font-bold leading-relaxed text-urgent-text">
          {QUICK_SIGNS.map((item, index) => (
            <li key={item}>{t(`urgent.quick.sign.${index}`, item)}</li>
          ))}
        </ul>

        
      </section>
        <section
          aria-labelledby="book-soon-heading"
          className="merit-card bg-note-bg border-s-4 border-s-note-border p-6 space-y-4 text-note-text"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="book-soon-heading" className="text-xl font-bold m-0">
              {t('urgent.bookSoon', 'احجز تقييماً قريباً')}
            </h2>
          </div>
          <ul className="list-disc ps-6 m-0 space-y-2.5 text-base leading-relaxed">
            {SOON_ITEMS.map((item, index) => (
              <li key={item}>{t(`urgent.soon.${index}`, item)}</li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="assault-heading"
          className="md:col-span-2 merit-card bg-surface border-border p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 text-primary">
            <AlertCircle className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="assault-heading" className="text-xl font-bold m-0 text-text">
              {t('urgent.assaultTitle', 'بعد اعتداء جنسي: الخطوات العاجلة')}
            </h2>
          </div>
          <p className="m-0 text-sm text-text-muted leading-relaxed">
            {t(
              'urgent.assaultIntro',
              'الاعتداء الجنسي ليس ذنبك، والرعاية العاجلة متاحة بسرية. كل ساعة تفرق، فحاول الوصول لرعاية طبية في أسرع وقت.',
            )}
          </p>
          <ul className="list-disc ps-6 m-0 space-y-2 text-sm leading-relaxed text-text">
            {[
              'اذهب لأقرب مستشفى أو مركز رعاية عاجلة فوراً، وكلما كان ذلك أسرع كان أفضل.',
              'الوقاية من HIV (PEP) تُبدأ خلال 72 ساعة من التعرض، والأفضل خلال أول 24 ساعة، وتُكمل لمدة 28 يوماً.',
              'الوقاية من التهاب الكبد B: تطعيم، وأحياناً غلوبيولين مناعي، حسب حالة التطعيم السابقة.',
              'منع الحمل الطارئ متاح حتى 5 أيام بعد التعرض، وكلما أبكر كان أكثر فعالية.',
              'تقييم وعلاج وقائي للزهري والكلاميديا والسيلان، ثم إعادة الفحص في الموعد المناسب.',
              'لو أمكن، حاول عدم تغيير الملابس أو الاستحمام قبل الفحص الطبي، لأن ذلك يساعد في جمع الأدلة.',
              'اطلب دعماً نفسياً أو إحالة لمختص، ولا تحتاج لاتخاذ قرار قانوني في نفس اللحظة.',
            ].map((item, index) => (
              <li key={item}>{t(`urgent.assault.${index}`, item)}</li>
            ))}
          </ul>
          <Callout tone="note" title={t('urgent.assaultCalloutTitle', 'حقك في الرعاية')}>
            {t(
              'urgent.assaultCalloutBody',
              'لك الحق في الرعاية الطبية والدعم النفسي دون إبلاغ الشرطة. الإبلاغ قرارك أنت، ويمكنك طلب المشورة قبل أي خطوة.',
            )}
          </Callout>
        </section>
      </div>

      <Callout tone="info">
        {t('urgent.noWait', 'لا تنتظر ظهور الأعراض لإجراء الفحص إذا كان هناك تعرض يستدعي ذلك؛ فكثير من العدوى قد تكون بلا أعراض.')}
      </Callout>

      <section className="merit-card bg-band p-6 space-y-4">
        <h2 className="text-lg font-bold text-text m-0">
          {t('urgent.contactTitle', 'قنوات التواصل السريع مع مبادرة ميريت')}
        </h2>
        <p className="text-sm text-text-muted m-0">
          {t('urgent.contactBody', 'في حالات الطوارئ الحرجة توجّه إلى أقرب مستشفى أو خدمة طوارئ فوراً. وللاستشارة أو التوجيه السري المجاني يمكنك التواصل معنا مباشرة:')}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsappUrl(
              t('urgent.contactMessage', 'مرحباً، أحتاج إلى توجيه طبي عاجل وسري بخصوص تعرض محتمل أو أعراض.'),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>{t('urgent.waNow', 'واتساب الآن')}</span>
          </a>
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F1419] border border-[#0F1419] text-white text-sm font-bold transition hover:bg-black"
          >
            <XLogoIcon className="w-4 h-4" />
            <span>
              <bdi dir="ltr">{SITE_CONFIG.xHandle}</bdi> {t('home.onX', 'على X')}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
