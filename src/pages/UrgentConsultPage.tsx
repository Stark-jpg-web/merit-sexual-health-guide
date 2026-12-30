import { FormEvent, useMemo, useState } from 'react';
import { Send, TriangleAlert } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

export default function UrgentConsultPage() {
  const { t } = useI18n();
  const opt = (value: string) => t(`opt.${value}`, value);
  const [exposureTime, setExposureTime] = useState('');
  const [customExposureTime, setCustomExposureTime] = useState('');
  const [protectedSex, setProtectedSex] = useState('');
  const [wounds, setWounds] = useState('');
  const [exposureType, setExposureType] = useState('');

  usePageMeta({
    title: t('urgent.form.title', 'استشارة طبية سريعة (عن طريق واتس اب)'),
    description: t(
      'urgent.form.subtitle',
      'أجب عن الأسئلة التالية لنرسل لك إجاباتك على واتساب مع توجيه سريع.',
    ),
  });

  const whatsappMessage = useMemo(() => {
    const notChosen = t('urgent.form.notChosen', 'لم يتم الاختيار');
    const questions = [
      `${t('urgent.form.when', 'متى تم التعرض')}: ${
        exposureTime === 'أكتب منذ متى حصل التعرض'
          ? customExposureTime
            ? `${t('urgent.form.since', 'منذ')} ${customExposureTime}`
            : t('urgent.form.noDuration', 'لم يذكر المدة')
          : exposureTime
            ? opt(exposureTime)
            : notChosen
      }`,
      `${t('urgent.form.protected', 'هل كانت العلاقة محمية')}: ${protectedSex ? opt(protectedSex) : notChosen}`,
      `${t('urgent.form.wounds', 'هل حدثت جروح أو كانت هناك جروح سابقة')}: ${wounds ? opt(wounds) : notChosen}`,
      `${t('urgent.form.type', 'نوع التعرض')}: ${exposureType ? opt(exposureType) : notChosen}`,
    ];

    return `${t('urgent.form.intro', 'مرحباً، أريد استبياناً عاجلاً بخصوص تعرض محتمل لـ HIV')}\n\n${questions.join('\n')}`;
  }, [exposureTime, customExposureTime, protectedSex, wounds, exposureType, t]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(buildWhatsappUrl(whatsappMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('urgent.crumb', 'إمتى أطلب مساعدة؟'), to: '/urgent' },
          { label: t('urgent.form.title', 'استشارة طبية سريعة (عن طريق واتس اب)') },
        ]}
      />

      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-urgent-text">
          <TriangleAlert className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('urgent.kicker', 'إرشادات الطوارئ والتقييم الطبي')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('urgent.form.title', 'استشارة طبية سريعة (عن طريق واتس اب)')}
        </h1>
      </div>

      <Callout tone="safe" title={t('urgent.consult.privacyTitle', 'خصوصيتك أول حاجة')}>
        {t(
          'urgent.consult.privacyBody',
          'إجاباتك وبياناتك سرية تماماً، ولا تُحفظ على الموقع أو تُشارك مع أي طرف دون موافقتك.',
        )}
      </Callout>

      <section
        aria-labelledby="urgent-form-heading"
        id="urgent-form"
        className="merit-card bg-surface border-border p-5 sm:p-6 space-y-5"
      >
        <div className="space-y-1.5">
          <h2 id="urgent-form-heading" className="text-xl font-bold m-0 text-text">
            {t('urgent.form.title', 'استشارة طبية سريعة (عن طريق واتس اب)')}
          </h2>
          <p className="text-sm text-text-muted m-0">
            {t(
              'urgent.form.subtitle',
              'أجب عن الأسئلة التالية لنرسل لك إجاباتك على واتساب مع توجيه سريع.',
            )}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 text-text">
          <fieldset className="space-y-2">
            <legend className="text-sm font-bold mb-1">{t('urgent.form.when', 'متى تم التعرض؟')}</legend>
            <div className="grid grid-cols-2 gap-2">
              {['خلال 24 ساعة', '24–48 ساعة', '48–72 ساعة', 'أكثر من 72 ساعة', 'أكتب منذ متى حصل التعرض'].map((option) => (
                <label key={option} className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3.5 text-sm cursor-pointer transition shadow-sm ${exposureTime === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                  <input
                    type="radio"
                    name="exposureTime"
                    value={option}
                    checked={exposureTime === option}
                    onChange={(event) => setExposureTime(event.target.value)}
                    className="mt-1 accent-primary"
                  />
                  <span>{opt(option)}</span>
                </label>
              ))}
            </div>
            {exposureTime === 'أكتب منذ متى حصل التعرض' && (
              <input
                type="text"
                value={customExposureTime}
                onChange={(event) => setCustomExposureTime(event.target.value)}
                placeholder={t('urgent.form.customPlaceholder', 'مثلاً: منذ 3 أيام')}
                className="w-full mt-3 rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            )}
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-bold mb-1">{t('urgent.form.protected', 'هل كانت العلاقة محمية؟')}</legend>
            <div className="grid grid-cols-2 gap-2">
              {['نعم', 'لا', 'غير متأكد'].map((option) => (
                <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-sm cursor-pointer transition shadow-sm ${protectedSex === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                  <input type="radio" name="protectedSex" value={option} checked={protectedSex === option} onChange={(event) => setProtectedSex(event.target.value)} className="accent-primary" />
                  <span>{opt(option)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-bold mb-1">
              {t('urgent.form.wounds', 'هل حدثت جروح أو كانت هناك جروح سابقة؟')}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {['نعم - جروح حديثة', 'نعم - جروح سابقة', 'لا', 'غير متأكد'].map((option) => (
                <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-sm cursor-pointer transition shadow-sm ${wounds === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                  <input type="radio" name="wounds" value={option} checked={wounds === option} onChange={(event) => setWounds(event.target.value)} className="accent-primary" />
                  <span>{opt(option)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-bold mb-1">{t('urgent.form.type', 'كيف تم التعرض؟')}</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {['علاقة جنسية', 'وخز بإبرة أو مشاركة إبرة', 'جرح دموي أو تلامس دم', 'اعتداء جنسي / تعرض غير متفق عليه', 'غير متأكد'].map((option) => (
                <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-sm cursor-pointer transition shadow-sm ${exposureType === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                  <input type="radio" name="exposureType" value={option} checked={exposureType === option} onChange={(event) => setExposureType(event.target.value)} className="accent-primary" />
                  <span>{opt(option)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {['خلال 24 ساعة', '24–48 ساعة', '48–72 ساعة'].includes(exposureTime) && (
            <p className="m-0 rounded-xl border border-urgent-border bg-urgent-soft px-4 py-3 text-sm font-bold text-urgent-text">
              {t(
                'urgent.form.within72',
                'مبادرة ميريت تصرف PEP: كلمنا على واتساب 01155890128، وكل ساعة تفرق.',
              )}
            </p>
          )}
          {exposureTime === 'أكثر من 72 ساعة' && (
            <p className="m-0 rounded-xl border border-note-border bg-note-bg px-4 py-3 text-sm font-bold text-note-text">
              {t('urgent.form.over72', 'فات وقت PEP، لكن راجع طبيباً لتحديد مواعيد الفحص.')}
            </p>
          )}

          <p className="m-0 text-xs text-text-subtle leading-relaxed">
            {t(
              'urgent.form.privacy',
              'إجاباتك لا تُحفظ على الموقع؛ تُرسل عبر واتساب، الذي يُظهر رقم هاتفك للمبادرة.',
            )}
          </p>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
          >
            <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('urgent.form.submit', 'إرسال الإجابات عبر واتساب')}</span>
          </button>
        </form>
      </section>

      <Callout tone="info">
        {t('urgent.noWait', 'لا تنتظر ظهور الأعراض لإجراء الفحص إذا كان هناك تعرض يستدعي ذلك؛ فكثير من العدوى قد تكون بلا أعراض.')}
      </Callout>

      <section className="merit-card bg-band p-6 space-y-4">
        <h2 className="text-lg font-bold text-text m-0">
          {t('urgent.contactTitle', 'قنوات التواصل السريع مع مبادرة ميريت')}
        </h2>
        <p className="text-sm text-text-muted m-0">
          {t('urgent.contactBody', 'في حالات الطوارئ الحرجة توجّه إلى أقرب مستشفى أو خدمة طوارئ فوراً. وللاستشارة أو التوجيه السري المجاني يمكنك التواصل معانا مباشرة:')}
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
