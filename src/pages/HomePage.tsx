import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCategory } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { Callout } from '../components/guide/Callout';


const QUICK_CHIPS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.syphilis', ar: 'الزّهري' },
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
  const { categoryMeta: CATEGORY_META, guideSections } = useContent();
  const [heroQuery, setHeroQuery] = useState('');
  // Dynamic quick access: a different guide article on each visit,
  // never the introduction.
  const randomArticle = useMemo(() => {
    const pool = guideSections.filter((section) => section.slug !== 'intro');
    return pool[Math.floor(Math.random() * pool.length)];
  }, [guideSections]);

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

      {/* Quick access: numbered rows to the pages people need first, plus a random article */}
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
              key: 'random',
              to: randomArticle ? `/guide/${randomArticle.slug}` : '/guide',
              num: '03',
              chipBg: '#E4E0F6',
              chipText: '#5B4B8A',
              title: t('home.qa.random.title', 'مقال عشوائي'),
              sub: randomArticle ? randomArticle.title : '',
            },
            {
              key: 'uu',
              anchor: 'uu-card',
              num: '04',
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
        </div>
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

      {/* A small introduction to MERIT */}
      <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="about-merit-heading">
        <div className="rounded-md border border-border bg-surface p-5 sm:p-6 space-y-3">
          <h2 id="about-merit-heading" className="text-[17px] font-bold m-0 text-text">
            {t('home.aboutTitle', 'عن ميريت')}
          </h2>
          <p className="m-0 text-[14.5px] leading-[1.8] text-text-muted max-w-[70ch]">
            {t(
              'home.aboutBody',
              'مبادرة ميريت مبادرة مجتمعية في أسيوط للحد من وصم فيروس HIV وتسهيل الوصول للفحص والوقاية، بسرية تامة ودون تسجيل بيانات شخصية على الموقع.',
            )}
          </p>
          <p className="m-0 text-[13.5px] leading-relaxed text-text-subtle">
            {SITE_CONFIG.freeServices.map((srv, i) => t(`site.free.${i}`, srv)).join(' · ')}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
            <Link to="/about" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline underline-offset-4">
              <span>{t('home.aboutLink', 'اعرف أكثر عن ميريت')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
            <Link to="/services" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline underline-offset-4">
              <span>{t('home.servicesLink', 'اعرف كل الخدمات')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-wa-green text-[#052E16] text-[14px] font-bold transition hover:opacity-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t('home.waCta', 'تواصل عبر واتساب')}</span>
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
