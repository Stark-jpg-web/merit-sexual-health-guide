import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookCheck,
  BookOpen,
  Bug,
  ChevronDown,
  Clock3,
  HeartPulse,
  MessageCircle,
  Microscope,
  Search,
  ShieldPlus,
  Syringe,
  TriangleAlert,  ExternalLink,
} from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCategory } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';
import { Callout } from '../components/guide/Callout';

const ICON_GRID_ITEMS: { to: string; label: string; icon: typeof BookOpen; urgent: boolean; key: string }[] = [
  { to: '/guide/intro', label: 'المقدمة', icon: BookOpen, urgent: false, key: 'home.icon.intro' },
  { to: '/prevention', label: 'الوقاية', icon: ShieldPlus, urgent: false, key: 'home.icon.prevention' },
  { to: '/testing', label: 'الفحوصات', icon: Microscope, urgent: false, key: 'home.icon.testing' },
  { to: '/guide', label: 'العدوى', icon: Bug, urgent: false, key: 'home.icon.infections' },
  { to: '/prevention#vaccines', label: 'التطعيم', icon: Syringe, urgent: false, key: 'home.icon.vaccines' },
  { to: '/guide/sexual-health', label: 'الصحة الجنسية', icon: HeartPulse, urgent: false, key: 'home.icon.sexualHealth' },
  { to: '/urgent', label: 'الطوارئ', icon: TriangleAlert, urgent: true, key: 'home.icon.urgent' },
  { to: '/contact', label: 'التواصل', icon: MessageCircle, urgent: false, key: 'home.icon.contact' },
  { to: '/sources', label: 'المراجع', icon: BookCheck, urgent: false, key: 'home.icon.sources' },
];

const QUICK_CHIPS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.syphilis', ar: 'الزّهري' },
];

const INTENT_CARDS = [
  {
    to: '/urgent',
    key: 'urgent',
    kicker: 'عاجل',
    title: 'تعرض محتمل خلال 72 ساعة؟',
    sub: 'تقييم PEP بأسرع ما يمكن — كل ساعة تفرق.',
    urgent: true,
  },
  {
    to: '/guide',
    key: 'guide',
    kicker: 'ابدأ من هنا',
    title: 'أبحث عن معلومة عن عدوى أو عرض',
    sub: 'تصفّح دليل العدوى بلغة مبسطة وبلا وصم.',
    urgent: false,
  },
  {
    to: '/testing',
    key: 'testing',
    kicker: 'الفحوصات',
    title: 'أريد فهم الفحوصات وفترة النافذة',
    sub: 'NAT · مخبري Ag/Ab · سريع · منزلي.',
    urgent: false,
  },
  {
    to: '/prevention',
    key: 'prevention',
    kicker: 'الوقاية',
    title: 'الوقاية واللقاحات وPrEP/PEP',
    sub: 'خطوات عملية واضحة ومبدأ U=U.',
    urgent: false,
  },
];

const CATEGORY_ORDER: GuideCategory[] = [
  'basics',
  'viral',
  'bacterial',
  'parasitic',
  'lookalikes',
];

export default function HomePage({
  onOpenSearch,
}: {
  onOpenSearch: (query?: string) => void;
}) {
  const { t } = useI18n();
  const { categoryMeta: CATEGORY_META } = useContent();
  const [heroQuery, setHeroQuery] = useState('');

  usePageMeta({
    title: t('site.guideTitle', SITE_CONFIG.guideTitle),
    description: t(
      'home.metaDescription',
      'دليل مبسط وموثوق عن العدوى المنقولة جنسياً، الفحوصات، الوقاية، ومتى تطلب المساعدة الطبية — مبادرة ميريت.',
    ),
  });

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onOpenSearch(heroQuery);
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-12">
      {/* Calm editorial hero: flat surface, one search, three ways in */}
      <section className="max-w-[1120px] mx-auto px-4 pt-6 sm:pt-8">
        <div className="px-1 sm:px-2 py-3 lg:py-5">
          <p className="m-0 mb-2 text-[12.5px] font-medium text-text-subtle">
            {t('home.trustLine', 'محتوى طبي مراجَع · سري 100%')}
          </p>

          <h1 className="font-brand font-extrabold text-[32px] sm:text-[44px] leading-[1.35] m-0 mb-2 text-text">
            {t('site.guideTitle', SITE_CONFIG.guideTitle)}
          </h1>

          <p className="text-[16px] sm:text-[17px] leading-[1.7] m-0 mb-5 max-w-[60ch] text-text-muted">
            «{t('site.slogan', SITE_CONFIG.slogan)}»
          </p>

          <form
            onSubmit={handleHeroSearch}
            role="search"
            className="flex items-stretch max-w-xl rounded-md overflow-hidden border-2 border-border-strong bg-surface"
          >
            <div className="flex items-center flex-1 min-w-0 px-3">
              <Search
                className="w-5 h-5 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t('home.searchPlaceholder', 'ابحث عن عدوى أو عرض...')}
                aria-label={t('home.searchAria', 'ابحث في دليل الصحة الجنسية')}
                className="flex-1 min-w-0 px-2.5 py-3 text-base outline-none bg-transparent text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 shrink-0 bg-primary hover:bg-primary-hover text-on-primary text-[13.5px] font-bold transition"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
              {t('home.searchNow', 'بحث الآن')}
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => onOpenSearch(t(chip.key, chip.ar))}
                className="inline-flex items-center min-h-7 text-[13px] font-medium text-primary underline decoration-border-strong underline-offset-4 transition hover:decoration-primary"
              >
                {t(chip.key, chip.ar)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Three decisions: what brought the visitor here */}
      <section className="max-w-[1120px] mx-auto px-4">
        <div className="rounded-md border border-border bg-surface overflow-hidden divide-y divide-border">
          <Link
            to="/urgent"
            className="border-s-4 border-urgent-border bg-urgent-soft px-4 sm:px-5 py-4 flex flex-col gap-1.5 transition"
          >
            <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-urgent-text">
              <Clock3 className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              {t('home.intent.urgent.kicker', 'عاجل')}
            </span>
            <strong className="text-[19px] leading-snug text-urgent-text">
              {t('home.intent.urgent.title', 'تعرض محتمل خلال 72 ساعة؟')}
            </strong>
            <span className="text-[15px] leading-relaxed text-urgent-text/90">
              {t('home.intent.urgent.sub', 'تقييم PEP بأسرع ما يمكن — كل ساعة تفرق.')}
            </span>
          </Link>

          <div className="px-4 sm:px-5 py-4 flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-primary">
              <Microscope className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              {t('home.intent.testing.kicker', 'الفحوصات')}
            </span>
            <strong className="text-[19px] leading-snug text-text">
              {t('home.intent.testing.title', 'أريد فهم الفحوصات وفترة النافذة')}
            </strong>
            <span className="text-[15px] leading-relaxed text-text-muted">
              {t('home.intent.testing.sub', 'NAT · مخبري Ag/Ab · سريع · منزلي.')}
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/testing"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-[12.5px] font-bold text-primary hover:bg-accent-soft transition"
              >
                <Microscope className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                {t('nav.testing', 'الفحوصات')}
              </Link>
              <Link
                to="/prevention"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-[12.5px] font-bold text-primary hover:bg-accent-soft transition"
              >
                <ShieldPlus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                {t('nav.prevention', 'الوقاية')}
              </Link>
            </div>
          </div>

          <Link
            to="/guide"
            className="px-4 sm:px-5 py-4 flex flex-col gap-1.5 transition"
          >
            <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-primary">
              <BookOpen className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              {t('home.intent.guide.kicker', 'ابدأ من هنا')}
            </span>
            <strong className="text-[19px] leading-snug text-text">
              {t('home.intent.guide.title', 'أبحث عن معلومة عن عدوى أو عرض')}
            </strong>
            <span className="text-[15px] leading-relaxed text-text-muted">
              {t('home.intent.guide.sub', 'تصفّح دليل العدوى بلغة مبسطة وبلا وصم.')}
            </span>
          </Link>
        </div>
      </section>

      {/* Quick access: three numbered rows to the pages people need first */}
      <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="quick-access-heading">
        <h2 id="quick-access-heading" className="text-[15px] font-bold text-text-muted m-0 mb-2.5">
          {t('home.quickAccess.title', 'وصول سريع')}
        </h2>
        <div className="rounded-md border border-border bg-surface overflow-hidden divide-y divide-border">
          {[
            {
              key: 'testing',
              to: '/testing',
              num: '01',
              chipBg: '#F6DDE1',
              chipText: '#A8434F',
              title: t('home.qa.testing.title', 'فحص HIV مجاني'),
              sub: t('home.qa.testing.sub', 'اعرف أقرب مكان للفحص'),
            },
            {
              key: 'prevention',
              to: '/prevention',
              num: '02',
              chipBg: '#DDE7F6',
              chipText: '#3C5A8A',
              title: t('home.qa.prevention.title', 'PrEP وPEP'),
              sub: t('home.qa.prevention.sub', 'احمِ نفسك بثقة'),
            },
            {
              key: 'uu',
              anchor: 'uu-card',
              num: '03',
              chipBg: '#E6F0D4',
              chipText: '#5A7A38',
              title: t('home.qa.uu.title', 'U=U'),
              sub: t('home.qa.uu.sub', 'غير قابل للكشف = لا ينتقل جنسياً'),
            },
          ].map((row) => {
            const content = (
              <>
                <span
                  className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 text-[12.5px] font-bold font-latin"
                  style={{ backgroundColor: row.chipBg, color: row.chipText }}
                  aria-hidden="true"
                >
                  {row.num}
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[15.5px] font-bold text-text leading-snug">
                    {row.title}
                  </strong>
                  <span className="block text-[13.5px] text-text-muted leading-relaxed">
                    {row.sub}
                  </span>
                </span>
                <ForwardArrow className="w-4 h-4 shrink-0 text-text-subtle" strokeWidth={2} />
              </>
            );
            const rowClass =
              'flex items-center gap-3 px-4 sm:px-5 py-3 transition hover:bg-surface-muted';

            if (row.anchor) {
              return (
                <button
                  key={row.key}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(row.anchor as string)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className={`${rowClass} w-full text-start`}
                >
                  {content}
                </button>
              );
            }

            return (
              <Link key={row.key} to={row.to as string} className={rowClass}>
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      {/* What U=U means, next to quick access */}
      <section
        id="uu-card"
        className="max-w-[1120px] mx-auto px-4 scroll-anchor"
        aria-labelledby="uu-card-heading"
      >
        <div className="rounded-md border border-border bg-surface p-4 sm:p-5 space-y-2.5">
          <h2 id="uu-card-heading" className="text-[16px] font-bold text-text m-0">
            {t('home.uu.title', 'إيه هو U=U؟')}
          </h2>
          <p className="m-0 text-[14px] leading-[1.75] text-text-muted max-w-[75ch]">
            {t(
              'home.uu.body',
              'U=U اختصار Undetectable = Untransmittable: «غير قابل للكشف = لا ينتقل جنسياً». الشخص المتعايش مع HIV اللي بيواظب على العلاج ويحافظ على حمل فيروسي غير قابل للكشف مش بينقل الفيروس لشركائه جنسياً. الحمل الفيروسي بيتقاس بتحليل دم، والطبيب هو اللي بيحدد إنه وصل للمستوى غير القابل للكشف.',
            )}
          </p>
          <a
            href="https://www.cdc.gov/global-hiv-tb/php/our-approach/undetectable-untransmittable.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-primary hover:underline underline-offset-4"
          >
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{t('home.uu.source', 'المصدر: CDC — Undetectable = Untransmittable')}</span>
          </a>
        </div>
      </section>

      {/* Everything else, folded away so the first screen stays calm */}
      <section className="max-w-[1120px] mx-auto px-4">
        <details className="merit-card overflow-hidden group">
          <summary className="cursor-pointer list-none px-5 sm:px-7 py-4 flex items-center justify-between gap-3">
            <span className="text-[15px] font-bold text-text">
              {t('home.showAll', 'عرض كل الأقسام والاختصارات')}
            </span>
            <ChevronDown
              className="w-5 h-5 text-text-muted shrink-0 transition-transform group-open:rotate-180"
              strokeWidth={2}
              aria-hidden="true"
            />
          </summary>
          <div className="px-3 sm:px-5 pb-6 pt-2 space-y-6 border-t border-border">
            <p className="px-2 sm:px-2 mt-4 mb-0 text-[14.5px] leading-relaxed text-text-muted">
              {t(
                'home.heroBody',
                'معلومات مبسطة عن العدوى وطرق انتقالها وأعراضها والفحوصات والوقاية. المعرفة الصحية تساعد على اتخاذ قرار واعٍ، ولا تغني عن التشخيص الطبي.',
              )}
            </p>
          {/* Quick shortcuts to every area of the guide */}
          <div className="px-2 sm:px-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold m-0 mb-4 text-center text-text">
                {t('home.whereToStart', 'من أين تبدأ؟')}
              </h2>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {ICON_GRID_ITEMS.map(({ to, label, icon: Icon, urgent, key }) => (
                  <Link
                    key={key}
                    to={to}
                    className={`rounded-2xl py-4 sm:py-5 px-2 flex flex-col items-center justify-center gap-2.5 text-center transition ${
                      urgent
                        ? 'bg-urgent-soft text-urgent-text hover:bg-urgent-soft/80 border border-urgent-border/30'
                        : 'bg-surface-muted text-text hover:bg-accent-soft border border-transparent hover:border-border-strong'
                    }`}
                  >
                    <Icon
                      className="w-6 h-6"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] sm:text-[15px] font-bold leading-snug">
                      {t(key, label)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Intent Quick-Cards */}
          <div className="px-2 sm:px-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTENT_CARDS.map((card) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className={`merit-card p-5 flex flex-col justify-between gap-4 transition ${
                    card.urgent ? 'bg-urgent-soft border-urgent-border' : ''
                  }`}
                >
                  <div>
                    <div
                      className={`text-[12.5px] font-bold mb-1.5 ${
                        card.urgent ? 'text-urgent-text' : 'text-primary'
                      }`}
                    >
                      {t(`home.intent.${card.key}.kicker`, card.kicker)}
                    </div>
                    <strong
                      className={`block text-[16px] leading-snug mb-1.5 ${
                        card.urgent ? 'text-urgent-text' : 'text-text'
                      }`}
                    >
                      {t(`home.intent.${card.key}.title`, card.title)}
                    </strong>
                    <span className="block text-[13.5px] text-text-muted leading-relaxed">
                      {t(`home.intent.${card.key}.sub`, card.sub)}
                    </span>
                  </div>
                  <span
                    className={`text-sm font-bold inline-flex items-center gap-1.5 ${
                      card.urgent ? 'text-urgent-text' : 'text-primary'
                    }`}
                  >
                    {t('home.learnMore', 'اعرف أكثر')}
                    <ForwardArrow className="w-4 h-4" strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
          </div>
        </details>
      </section>

      {/* Browse by Category */}
      <section className="max-w-[1120px] mx-auto px-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl font-bold m-0 text-text">
            {t('home.browseByCategory', 'تصفّح الدليل حسب التصنيف')}
          </h2>
          <Link
            to="/guide"
            className="text-sm font-bold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.openFullGuide', 'فتح الدليل الكامل')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="rounded-md border border-border bg-surface overflow-hidden divide-y divide-border">
          {CATEGORY_ORDER.map((catKey) => {
            const meta = CATEGORY_META[catKey];
            return (
              <Link
                key={catKey}
                to={`/guide?category=${catKey}`}
                className="flex items-baseline gap-3 px-4 sm:px-5 py-3 transition hover:bg-surface-muted border-s-4"
                style={{ borderInlineStartColor: meta.colorVar }}
              >
                <strong
                  className="block shrink-0 text-[15px] font-bold"
                  style={{ color: meta.colorVar }}
                >
                  {meta.label}
                </strong>
                <span className="block min-w-0 text-[13.5px] text-text-muted leading-relaxed">
                  {meta.description}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Free Services Strip */}
      <section className="max-w-[1120px] mx-auto px-4">
        <div className="merit-card bg-band p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold m-0 text-text">
              {t('home.contactTitle', 'تواصل معنا مجاناً وبسرية تامة')}
            </h2>
            <p className="text-[15px] m-0 leading-relaxed text-text-muted">
              {t('home.contactBody', 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة.')}{' '}
              {t('site.privacySummary', SITE_CONFIG.privacySummary)}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.freeServices.map((srv, i) => (
                <span
                  key={`${i}-${srv}`}
                  className="px-3.5 py-1 rounded-full bg-surface border border-border text-[13px] font-bold text-primary"
                >
                  {t(`site.free.${i}`, srv)}
                </span>
              ))}
            </div>
            <p className="m-0 text-[12.5px] text-text-subtle leading-relaxed">
              {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline"
            >
              <span>{t('home.servicesLink', 'اعرف كل الخدمات')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-wa-green hover:opacity-95 text-[#052E16] text-[15px] font-bold shadow-soft transition"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('home.waCta', 'تواصل عبر واتساب')}</span>
            </a>
            <a
              href={SITE_CONFIG.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F1419] border border-[#0F1419] hover:bg-black text-white text-[15px] font-bold shadow-soft transition"
            >
              <XLogoIcon className="w-4 h-4" />
              <span>
                <bdi dir="ltr">{SITE_CONFIG.xHandle}</bdi> {t('home.onX', 'على X')}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Gentle Disclaimer & Founder Note */}
      <section className="max-w-[1120px] mx-auto px-4 space-y-4">
        <Callout tone="note" title={t('home.disclaimerTitle', 'تنبيه طبي لطيف')}>
          {t('site.disclaimer', SITE_CONFIG.disclaimer)}
        </Callout>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-text-muted">
          <span>
            {t('home.preparedBy', 'أُعدَّ هذا الدليل بواسطة')}{' '}
            <strong className="text-text">{t('site.initiativeName', SITE_CONFIG.initiativeName)}</strong>.
          </span>
          <Link
            to="/about"
            className="text-primary font-bold hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.readAbout', 'اقرأ عن المبادرة')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
