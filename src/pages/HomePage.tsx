import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCarousel } from '../components/guide/GuideCarousel';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { Callout } from '../components/guide/Callout';


const QUICK_CHIPS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.syphilis', ar: 'الزّهري' },
];


export default function HomePage({
  onOpenSearch,
}: {
  onOpenSearch: (query?: string) => void;
}) {
  const { t } = useI18n();
  const { guideSections } = useContent();
  const [heroQuery, setHeroQuery] = useState('');
  // Keep the suggested article stable while the reader is on the page.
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
          <p className="m-0 mb-2 text-xs font-semibold text-text-muted">
            {t('home.trustLine', 'محتوى طبي مراجَع · سري 100%')}
          </p>

          <h1 className="font-brand font-bold text-[1.95rem] sm:text-[2.65rem] leading-[1.35] m-0 mb-2 text-text">
            {t('site.guideTitle', SITE_CONFIG.guideTitle)}
          </h1>

          <p className="text-base sm:text-lg leading-[1.7] m-0 mb-5 max-w-[60ch] text-text-muted">
            «{t('site.slogan', SITE_CONFIG.slogan)}»
          </p>

          <form
            onSubmit={handleHeroSearch}
            role="search"
            className="flex flex-wrap items-stretch max-w-xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 rounded-md overflow-hidden border-2 border-border-strong bg-surface"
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
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 shrink-0 bg-primary hover:bg-primary-hover text-primary-ink text-sm font-bold transition"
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
                className="inline-flex items-center min-h-7 text-sm font-semibold text-primary underline decoration-border-strong underline-offset-4 transition hover:decoration-primary"
              >
                {t(chip.key, chip.ar)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quick access: numbered rows to the pages people need first, plus a random article */}
      <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="quick-access-heading">
        <h2 id="quick-access-heading" className="text-base font-bold text-text-muted m-0 mb-2.5">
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
                  className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 text-xs font-bold font-latin"
                  style={{ backgroundColor: row.chipBg, color: row.chipText }}
                  aria-hidden="true"
                >
                  {row.num}
                </span>
                <span
                  key={row.key === 'random' ? row.to : row.key}
                  className="min-w-0 flex-1 expand-transition"
                >
                  <strong className="block text-base font-bold text-text leading-snug">
                    {row.title}
                  </strong>
                  <span className="block text-sm text-text-muted leading-relaxed">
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
              >
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <GuideCarousel />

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
        <p className="m-0 mb-4 text-base leading-[1.8] text-text-muted max-w-[70ch]">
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
                <strong className="shrink-0 text-base font-bold text-text">
                  {group.label}
                </strong>
                <span className="min-w-0 text-sm text-text-muted leading-relaxed">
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
                className="min-w-0 flex-1 sm:flex-none sm:w-[132px] rounded-md border border-border object-cover"
                loading="lazy"
              />
              <img
                src="./images/prep-bottle.svg"
                alt={t(
                  'prevention.prepPhotoAlt',
                  'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)',
                )}
                className="min-w-0 flex-1 sm:flex-none sm:w-[132px] rounded-md border border-border object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="text-xs text-text-subtle">
              {t('home.servicesPhotoCaption', 'أقراص PEP وPrEP المتاحة في ميريت.')}
            </figcaption>
          </figure>
        </div>

        <p className="m-0 mt-3 text-sm leading-relaxed text-text-muted">
          {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
        </p>

        <div className="mt-4">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{t('home.waCta', 'تواصل عبر واتساب')}</span>
          </a>
        </div>
      </section>

      {/* A small introduction to MERIT */}
      <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="about-merit-heading">
        <div className="rounded-md border border-border bg-surface p-5 sm:p-6 space-y-3">
          <h2 id="about-merit-heading" className="text-lg font-bold m-0 text-text">
            {t('home.aboutTitle', 'عن ميريت')}
          </h2>
          <p className="m-0 text-sm leading-[1.8] text-text-muted max-w-[70ch]">
            {t(
              'home.aboutBody',
              'مبادرة ميريت مبادرة مجتمعية في أسيوط للحد من وصم فيروس HIV وتسهيل الوصول للفحص والوقاية، بسرية تامة ودون تسجيل بيانات شخصية على الموقع.',
            )}
          </p>
          <div className="pt-1">
            <Link to="/about" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4">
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
