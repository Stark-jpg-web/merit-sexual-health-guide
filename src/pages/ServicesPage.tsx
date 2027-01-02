import { IdentityArt } from '../components/ui/IdentityArt';
import { Link } from 'react-router-dom';
import { Percent } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ForwardArrow } from '../components/ui/DirIcon';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { buildWhatsappUrl } from '../utils/whatsapp';
import ServicesQuiz from '../components/services/ServicesQuiz';

export default function ServicesPage() {
  const { t } = useI18n();

  usePageMeta({
    title: t('services.title', 'خدماتنا'),
    description: t(
      'services.metaDescription',
      'كل خدمات مبادرة ميريت في مكان واحد: خدمات مجانية وخصم على تحاليل المعامل.',
    ),
  });

  return (
    <div className="max-w-[900px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('services.title', 'خدماتنا') },
        ]}
      />

      <div className="page-intro space-y-2">
        <h1 className="merit-heading text-2xl sm:text-3xl font-bold text-text m-0">
          <span>{t('services.title', 'خدماتنا')}</span>
          <IdentityArt pose="support" />
        </h1>
        <p className="text-base leading-relaxed text-text-muted m-0">
          {t(
            'services.intro',
            'تقدّم ميريت خدماتها بسرية تامة، ميريت معاكم في كل مكان، ويُطلب أيٌّ منها عبر واتساب. ويوجد أيضاً خصم على تحاليل المعامل الخارجية.',
          )}
        </p>
      </div>

      <ServicesQuiz />

      <section className="rounded-2xl border border-note-border bg-note-bg p-6 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-note-text text-note-bg px-3 py-1 text-xs font-bold">
            <Percent className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
            <span>{t('services.labBadge', 'حتى 60% خصم')}</span>
          </span>
          <h2 className="text-lg font-bold text-note-text m-0">
            {t('services.labHeading', 'خصم على تحاليل المعامل')}
          </h2>
        </div>
        <p className="m-0 text-sm leading-relaxed text-text">
          {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <a
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold hover:opacity-95 transition"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>{t('services.cta', 'اطلب الخدمة على واتساب')}</span>
        </a>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface text-text text-sm font-bold hover:border-primary transition"
        >
          <span>{t('nav.contact', 'تواصل معانا')}</span>
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}
