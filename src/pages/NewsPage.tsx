import { Link } from 'react-router-dom';
import { CalendarDays, ExternalLink, Newspaper } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/news';
import { NEWS_ARTICLES_EN } from '../i18n/content/en/news';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ForwardArrow } from '../components/ui/DirIcon';

export function useNewsArticles(): { articles: NewsArticle[]; isFallback: boolean } {
  const { lang } = useI18n();
  return newsForLanguage(lang);
}

export function newsForLanguage(lang: string) {
  return { articles: lang === 'ar' ? NEWS_ARTICLES : NEWS_ARTICLES_EN, isFallback: lang !== 'ar' && lang !== 'en' };
}

export function formatNewsDate(date: string, lang: string): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : lang, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return date;
  }
}

export default function NewsPage() {
  const { t, lang } = useI18n();
  const { articles, isFallback } = useNewsArticles();
  const story = isFallback ? { lang: 'en', dir: 'ltr' } : {};
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));

  usePageMeta({
    title: t('news.title', 'الأخبار'),
    description: t(
      'news.metaDescription',
      'أخبار ومستجدات HIV والصحة الجنسية من منصات عالمية، ملخصة بكلمات ميريت مع شرح معناها في مصر.',
    ),
  });

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('news.title', 'الأخبار') },
        ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Newspaper className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('news.kicker', 'مستجدات HIV والصحة الجنسية')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('news.title', 'الأخبار')}
        </h1>
        <p className="text-base text-text-muted m-0">
          {t(
            'news.intro',
            'ملخصات بكلمات ميريت لأهم المستجدات من منصات عالمية، مع تاريخ كل خبر ومصدره وشرح معناه لينا في مصر.',
          )}
        </p>
      </div>

      <figure className="m-0 space-y-1.5">
        <img
          src="./images/news-red-ribbon.svg"
          alt={t(
            'news.heroAlt',
            'شريط أحمر للتوعية بالإيدز مثبّت على قميص أبيض',
          )}
          className="w-full max-h-[320px] object-cover rounded-2xl border border-border"
          loading="lazy"
        />
        <figcaption className="text-xs text-text-subtle">
          {t('news.photoCredit', 'الصورة')}: Anna Shvets / Pexels
        </figcaption>
      </figure>

      {isFallback && (
        <p className="text-sm text-text-muted bg-surface-muted border border-border rounded-xl px-4 py-3 m-0">
          {t(
            'news.fallbackNotice',
            'المقالات الإخبارية متاحة حالياً بالعربية والإنجليزية، وتُعرض هنا بالإنجليزية.',
          )}
        </p>
      )}

      <div className="grid gap-4">
        {sorted.map((article) => (
          <article key={article.slug} className="merit-card p-5 sm:p-6 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-text-subtle">
              <span className="inline-flex items-center gap-1.5 font-bold text-primary">
                <CalendarDays className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <time dateTime={article.date}>{formatNewsDate(article.date, lang)}</time>
              </span>
              <span aria-hidden="true">·</span>
              <span {...story}>{article.tag}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t('news.source', 'المصدر')}: {article.source}
              </span>
              {article.notYetInEgypt && (
                <span className="rounded-full bg-urgent-soft text-urgent-text px-2.5 py-0.5 font-bold">
                  {t('news.notYetInEgypt', 'غير متاح في مصر بعد')}
                </span>
              )}
            </div>
            <h2 {...story} className="text-lg font-bold text-text m-0 leading-snug">
              <Link
                to={`/news/${article.slug}`}
                className="hover:text-primary hover:underline underline-offset-4 transition"
              >
                {article.title}
              </Link>
            </h2>
            <p {...story} className="text-base text-text-muted leading-relaxed m-0">{article.summary}</p>
            <Link
              to={`/news/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
            >
              {t('news.readMore', 'اقرأ الخبر كاملاً')}
              <ForwardArrow className="w-4 h-4" strokeWidth={2} />
            </Link>
          </article>
        ))}
      </div>

      <p className="text-xs text-text-subtle m-0 inline-flex items-start gap-1.5">
        <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
        {t(
          'news.disclaimer',
          'كل خبر ملخص بكلمات ميريت من مصدره المذكور، وتوفر الأدوية والخدمات في مصر ممكن يتغير — اسأل مقدم رعاية أو تواصل مع ميريت للتأكد.',
        )}
      </p>
    </div>
  );
}
