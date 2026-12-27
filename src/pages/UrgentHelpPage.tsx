import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, Printer, Send, TriangleAlert } from 'lucide-react';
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
  'تغير مفاجئ في الرؤية أو السمع، أو صداع شديد مع أعراض عصبية.',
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
  const opt = (value: string) => t(`opt.${value}`, value);
  const [exposureTime, setExposureTime] = useState('');
  const [customExposureTime, setCustomExposureTime] = useState('');
  const [protectedSex, setProtectedSex] = useState('');
  const [wounds, setWounds] = useState('');
  const [exposureType, setExposureType] = useState('');

  usePageMeta({
    title: t('urgent.title', 'متى أطلب المساعدة الطبية؟'),
    description: t(
      'urgent.metaDescription',
      'الحالات العاجلة التي تستدعي التوجه الفوري للرعاية الطبية (بما فيها PEP خلال 72 ساعة)، والحالات التي تستدعي حجز تقييم قريب.',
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
          { label: t('urgent.crumb', 'متى أطلب المساعدة؟') },
        ]}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-border">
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
          className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-text hover:border-primary hover:text-primary text-[13.5px] font-bold shadow-sm transition shrink-0"
        >
          <Printer className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('urgent.print', 'طباعة / حفظ كـ PDF')}</span>
        </button>
      </div>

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
            <p className="m-0 mt-0.5 text-[13px] font-bold text-urgent-text/80">
              {t('urgent.quick.kicker', 'استشارة طبية سريعة')}
            </p>
          </div>
        </div>

        <p className="m-0 text-[14.5px] leading-[1.7] text-urgent-text">
          {t(
            'urgent.quick.intro',
            'العلامات دي مش بتستنى. لو عندك أي واحدة منها، الطوارئ الأول — مش واتساب.',
          )}
        </p>

        <ul className="list-disc ps-6 m-0 space-y-1.5 text-[15px] font-bold leading-relaxed text-urgent-text">
          {QUICK_SIGNS.map((item, index) => (
            <li key={item}>{t(`urgent.quick.sign.${index}`, item)}</li>
          ))}
        </ul>

        <a
          href="tel:123"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-urgent-bg text-white text-[14.5px] font-bold transition hover:opacity-95"
        >
          <TriangleAlert className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('urgent.quick.emergencyCta', 'روح الطوارئ أو اتصل ١٢٣ دلوقتي')}</span>
        </a>

        <div className="border-t border-urgent-border/40 pt-4 space-y-2.5">
          <p className="m-0 text-[14px] font-bold text-text">
            {t('urgent.quick.questions', 'للأسئلة: التوقيت، PEP، الخصوصية، التحليل')}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={buildWhatsappUrl(
                t('urgent.quick.waMessage', 'مرحباً، محتاج استشارة طبية سريعة بخصوص حالة عاجلة.'),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-wa-green text-[#052E16] text-[15px] font-bold transition hover:opacity-95"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('urgent.quick.cta', 'ابعتلنا فورًا')}</span>
            </a>
            <span className="text-[12.5px] text-text-subtle">
              {t('urgent.quick.note', 'الرسالة توصل على واتساب مبادرة ميريت مباشرة.')}
            </span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section
          aria-labelledby="urgent-now-heading"
          className="merit-card bg-urgent-soft border-urgent-border border-s-4 p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center gap-2.5 text-urgent-text">
            <TriangleAlert className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="urgent-now-heading" className="text-xl font-bold m-0">
              {t('urgent.nowHeading', 'عاجل (اذهب فوراً)')}
            </h2>
          </div>
          <div className="space-y-2">
            <h3 className="text-[15px] font-bold m-0 text-urgent-text">
              {t('urgent.signsHeading', 'علامات تستدعي التوجه الفوري إلى الطوارئ')}
            </h3>
            <ul className="list-disc ps-6 m-0 space-y-2 text-[14.5px] leading-relaxed text-text">
              {URGENT_ITEMS.map((item, index) => (
                <li key={item}>{t(`urgent.item.${index}`, item)}</li>
              ))}
            </ul>
          </div>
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
          <ul className="list-disc ps-6 m-0 space-y-2.5 text-[15px] leading-relaxed">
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
          <p className="m-0 text-[14px] text-text-muted leading-relaxed">
            {t(
              'urgent.assaultIntro',
              'الاعتداء الجنسي ليس ذنبك، والرعاية العاجلة متاحة بسرية. كل ساعة تفرق، فحاول الوصول لرعاية طبية في أسرع وقت.',
            )}
          </p>
          <ul className="list-disc ps-6 m-0 space-y-2 text-[14.5px] leading-relaxed text-text">
            {[
              'اذهب لأقرب مستشفى أو مركز رعاية عاجلة فوراً، وكلما كان ذلك أسرع كان أفضل.',
              'الوقاية من HIV (PEP) تُبدأ خلال 72 ساعة من التعرض، والأفضل خلال أول 24 ساعة، وتُكمل لمدة 28 يوماً.',
              'الوقاية من التهاب الكبد B: تطعيم، وأحياناً غلوبيولين مناعي، حسب حالة التطعيم السابقة.',
              'منع الحمل الطارئ متاح حتى 5 أيام بعد التعرض، وكلما أبكر كان أكثر فعالية.',
              'تقييم وعلاج وقائي للزهري والكلاميديا والسيلان، ثم إعادة الفحص بعد فترة النافذة.',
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

        <section
          aria-labelledby="urgent-form-heading"
          className="md:col-span-2 merit-card bg-surface border-border p-5 sm:p-6 space-y-5"
        >
          <div className="space-y-1.5">
            <h2 id="urgent-form-heading" className="text-xl font-bold m-0 text-text">
              {t('urgent.form.title', 'استشارة طبية سريعة (عن طريق واتس اب)')}
            </h2>
            <p className="text-[13px] text-text-muted m-0">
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
                  <label key={option} className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${exposureTime === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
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
                  className="w-full mt-3 rounded-xl border border-border-strong bg-surface px-4 py-3 text-[14.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              )}
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold mb-1">{t('urgent.form.protected', 'هل كانت العلاقة محمية؟')}</legend>
              <div className="grid grid-cols-2 gap-2">
                {['نعم', 'لا', 'غير متأكد'].map((option) => (
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${protectedSex === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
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
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${wounds === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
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
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${exposureType === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                    <input type="radio" name="exposureType" value={option} checked={exposureType === option} onChange={(event) => setExposureType(event.target.value)} className="accent-primary" />
                    <span>{opt(option)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {['خلال 24 ساعة', '24–48 ساعة', '48–72 ساعة'].includes(exposureTime) && (
              <p className="m-0 rounded-xl border border-urgent-border bg-urgent-soft px-4 py-3 text-[14px] font-bold text-urgent-text">
                {t(
                  'urgent.form.within72',
                  'توجّه فوراً لأقرب خدمة طبية لتقييم PEP. ومبادرة ميريت تصرف PEP: كلمنا على واتساب 01155890128، وكل ساعة تفرق.',
                )}
              </p>
            )}
            {exposureTime === 'أكثر من 72 ساعة' && (
              <p className="m-0 rounded-xl border border-note-border bg-note-bg px-4 py-3 text-[14px] font-bold text-note-text">
                {t('urgent.form.over72', 'فات وقت PEP، لكن راجع طبيباً لتحديد مواعيد الفحص.')}
              </p>
            )}

            <p className="m-0 text-[12.5px] text-text-subtle leading-relaxed">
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
