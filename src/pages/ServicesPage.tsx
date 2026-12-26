import { Link } from 'react-router-dom';
import { Check, Percent, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ForwardArrow } from '../components/ui/DirIcon';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { buildWhatsappUrl } from '../utils/whatsapp';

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

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Sparkles className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('services.kicker', 'ما تقدمه مبادرة ميريت')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('services.title', 'خدماتنا')}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-text-muted m-0">
          {t(
            'services.intro',
            'كل ما تقدمه مبادرة ميريت في مكان واحد: خدمات مجانية بالكامل، وخصم على تحاليل المعامل التي تُجرى خارج المبادرة.',
          )}
        </p>
      </div>

      <section className="merit-card p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5 text-primary">
          <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h2 className="text-lg font-bold text-text m-0">
            {t('services.freeHeading', 'خدمات مجانية')}
          </h2>
        </div>
        <p className="m-0 text-sm text-text-muted leading-relaxed">
          {t('services.freeNote', 'بسرية تامة، ودون مشاركة بياناتك.')}
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
          {SITE_CONFIG.freeServices.map((srv, i) => (
            <li
              key={srv}
              className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[14px] font-bold text-text"
            >
              <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>{t(`site.free.${i}`, srv)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-note-border bg-note-bg p-6 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-note-text text-white px-3 py-1 text-[12.5px] font-bold">
            <Percent className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
            <span>{t('services.labBadge', 'حتى 60% خصم')}</span>
          </span>
          <h2 className="text-lg font-bold text-note-text m-0">
            {t('services.labHeading', 'خصم على تحاليل المعامل')}
          </h2>
        </div>
        <p className="m-0 text-[14.5px] leading-relaxed text-text">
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
          <span>{t('nav.contact', 'تواصل معنا')}</span>
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}
