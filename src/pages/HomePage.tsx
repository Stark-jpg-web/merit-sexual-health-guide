import { FormEvent, useEffect, useMemo, useState } from 'react';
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
  // Dynamic quick access: show a guide article itself (never the
  // introduction) and rotate to another one every 4 seconds.
  const articlePool = useMemo(() => {
    const pool = guideSections.filter((section) => section.slug !== 'intro');
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [guideSections]);
  const [articleIndex, setArticleIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const randomArticle = articlePool[articleIndex % Math.max(articlePool.length, 1)];

  useEffect(() => {
    if (rotationPaused || articlePool.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setArticleIndex((index) => (index + 1) % articlePool.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [articlePool.length, rotationPaused]);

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
              title: randomArticle ? randomArticle.title : '',
              sub: randomArticle ? randomArticle.summary : '',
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
                <span
                  key={row.key === 'random' ? row.to : row.key}
                  className="min-w-0 flex-1 expand-transition"
                >
                  <strong className="block text-[15.5px] font-bold text-text leading-snug">
                    {row.title}
                  </strong>
                  <span className="block truncate text-[13.5px] text-text-muted leading-relaxed">
                    {row.sub}
                  </span>
                </span>
                <ForwardArrow className="w-4 h-4 shrink-0 text-text-subtle" strokeWidth={2} />
              </>
            );
            const rowClass =
              'flex items-center gap-3 px-4 sm:px-5 py-3 transition hover:bg-surface-muted';

            return (
              <Link
                key={row.key}
                to={row.to}
                className={rowClass}
                onMouseEnter={
                  row.key === 'random' ? () => setRotationPaused(true) : undefined
                }
                onMouseLeave={
                  row.key === 'random' ? () => setRotationPaused(false) : undefined
                }
                onFocus={
                  row.key === 'random' ? () => setRotationPaused(true) : undefined
                }
                onBlur={
                  row.key === 'random' ? () => setRotationPaused(false) : undefined
                }
              >
                {content}
              </Link>
            );
          })}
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

      {/* Services: what Merit actually offers, in plain rows */}
      <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="services-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h2 id="services-heading" className="text-xl font-bold m-0 text-text">
            {t('services.title', 'خدماتنا')}
          </h2>
          <Link
            to="/services"
            className="text-sm font-bold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.servicesLink', 'اعرف كل الخدمات')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
        <p className="m-0 mb-4 text-[15px] leading-[1.8] text-text-muted max-w-[70ch]">
          {t(
            'home.servicesBody',
            'ميريت موجودة في أسيوط، وكل خدماتها بسرية تامة. لطلب خدمة أو الاستفسار عنها، كلّمنا على واتساب.',
          )}
        </p>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="rounded-md border border-border bg-surface overflow-hidden divide-y divide-border">
            {[
              {
                key: 'prevention',
                label: t('home.servicesGroup.prevention', 'الوقاية'),
                items: [0, 1, 2, 3],
              },
              {
                key: 'tests',
                label: t('home.servicesGroup.tests', 'التحاليل'),
                items: [4, 5],
              },
              {
                key: 'care',
                label: t('home.servicesGroup.care', 'الاستشارة والمتابعة'),
                items: [6, 7, 8, 9],
              },
            ].map((group) => (
              <div
                key={group.key}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 sm:px-5 py-3"
              >
                <strong className="shrink-0 text-[15px] font-bold text-text">
                  {group.label}
                </strong>
                <span className="min-w-0 text-[14px] text-text-muted leading-relaxed">
                  {group.items
                    .map((i) => t(`site.free.${i}`, SITE_CONFIG.freeServices[i]))
                    .join(' · ')}
                </span>
              </div>
            ))}
          </div>

          <figure className="m-0 space-y-1.5">
            <div className="flex gap-2">
              <img
                src="./images/pep-bottle.svg"
                alt={t(
                  'prevention.pepPhotoAlt',
                  'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)',
                )}
                className="w-1/2 sm:w-[132px] rounded-md border border-border object-cover"
                loading="lazy"
              />
              <img
                src="./images/prep-bottle.svg"
                alt={t(
                  'prevention.prepPhotoAlt',
                  'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)',
                )}
                className="w-1/2 sm:w-[132px] rounded-md border border-border object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="text-[12.5px] text-text-subtle">
              {t('home.servicesPhotoCaption', 'أقراص PEP وPrEP المتاحة في ميريت.')}
            </figcaption>
          </figure>
        </div>

        <p className="m-0 mt-3 text-[13.5px] leading-relaxed text-text-muted">
          {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
        </p>

        <div className="mt-4">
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
          <div className="pt-1">
            <Link to="/about" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline underline-offset-4">
              <span>{t('home.aboutLink', 'اعرف أكثر عن ميريت')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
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
