import { useState } from 'react';
import { Check, RotateCcw, Sparkles, TriangleAlert } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useI18n } from '../../i18n/I18nProvider';
import { usePronouns } from '../../i18n/PronounProvider';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { buildWhatsappUrl } from '../../utils/whatsapp';

/**
 * Service-selection quiz: the visitor taps the services they want
 * (the free services plus the lab-test discount as option 11)
 * (numbered chips), then presses «تواصل معانا» to open WhatsApp with a
 * prefilled message listing the selection, e.g.
 * «لو سمحت، كنت عايز: 1) تحليل HIV، 3) واقيات ذكرية (كوندوم)».
 * Nothing is stored or sent by the site; the message only goes out if the
 * visitor presses send inside WhatsApp.
 */
export default function ServicesQuiz() {
  const { t } = useI18n();
  const { key: pronounKey, ar: pronounAr } = usePronouns();
  const [selected, setSelected] = useState<ReadonlySet<number>>(new Set());

  const toggle = (i: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const chosen = [...selected].sort((a, b) => a - b);
  // Options 1-10 are the free services; option 11 is the lab-test discount.
  const optionCount = SITE_CONFIG.freeServices.length + 1;
  const serviceName = (i: number) =>
    i < SITE_CONFIG.freeServices.length
      ? t(`site.free.${i}`, SITE_CONFIG.freeServices[i])
      : t('services.labHeading', 'خصم على تحاليل المعامل');
  const list = chosen.map((i) => `${i + 1}) ${serviceName(i)}`).join('، ');
  const message = t(
    pronounKey('services.quiz.waMessage'),
    pronounAr({
      feminine: 'لو سمحت، كنت عايزة: {list}',
      masculine: 'لو سمحت، كنت عايز: {list}',
      neutral: 'لو سمحت، عايزين: {list}',
    }),
  ).replace(
    '{list}',
    list,
  );
  const pepSelected = selected.has(0);

  return (
    <section className="merit-card p-6 sm:p-7 space-y-4" aria-labelledby="services-quiz-heading">
      <div className="flex items-center gap-2.5 text-primary">
        <span className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <h2 id="services-quiz-heading" className="text-lg font-bold text-text m-0">
          {t(pronounKey('services.quiz.heading'), pronounAr({ feminine: 'اختاري الخدمات اللي عايزاها', masculine: 'اختار الخدمات اللي عايزها', neutral: 'اختاروا الخدمات اللي عايزينها' }))}
        </h2>
      </div>
      <p className="m-0 text-sm text-text-muted leading-relaxed">
        {t(
          'services.quiz.intro',
          'دوس على الخدمات اللي محتاجها، وبعدين دوس «تواصل معانا» وهنجهز لك رسالة واتساب باختياراتك.',
        )}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label={t(pronounKey('services.quiz.heading'), pronounAr({ feminine: 'اختاري الخدمات اللي عايزاها', masculine: 'اختار الخدمات اللي عايزها', neutral: 'اختاروا الخدمات اللي عايزينها' }))}>
        {Array.from({ length: optionCount }, (_, i) => {
          const active = selected.has(i);
          return (
            <button
              key={i}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(i)}
              className={`min-h-[3rem] flex items-center gap-2.5 text-start rounded-xl border px-3.5 py-2.5 text-sm font-bold transition motion-reduce:transition-none ${
                active
                  ? 'border-primary bg-accent-soft text-text'
                  : 'border-border bg-surface text-text hover:border-primary'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  active ? 'bg-primary text-primary-ink' : 'bg-surface-muted text-text-muted'
                }`}
              >
                {active ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : i + 1}
              </span>
              <span>
                <span className="sr-only">{i + 1}) </span>
                {serviceName(i)}
              </span>
            </button>
          );
        })}
      </div>

      {pepSelected ? (
        <p className="m-0 flex items-start gap-2 rounded-xl border border-note-border bg-note-bg px-4 py-3 text-sm font-bold leading-relaxed text-note-text">
          <TriangleAlert className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {t(
              'services.quiz.pepNote',
              'الوقاية بعد التعرض (PEP) عاجلة: لازم تبدأ خلال 72 ساعة من التعرض، وكل ساعة بتفرق. روح لأقرب منشأة طبية الأول وكلّمنا على واتساب في نفس الوقت.',
            )}
          </span>
        </p>
      ) : null}

      <div aria-live="polite" className="space-y-3">
        <p className="m-0 text-sm text-text-muted leading-relaxed">
          {chosen.length === 0
            ? t('services.quiz.noneHint', 'لسه ما اخترتش حاجة — دوس على خدمة أو أكتر من اللي فوق.')
            : t('services.quiz.selected', 'اخترت {n} خدمة: {list}')
                .replace('{n}', String(chosen.length))
                .replace('{list}', list)}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {chosen.length > 0 ? (
            <a
              href={buildWhatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold hover:opacity-95 transition motion-reduce:transition-none"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('services.quiz.contact', 'تواصل معانا')}</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-muted text-text-subtle text-sm font-bold cursor-not-allowed"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('services.quiz.contact', 'تواصل معانا')}</span>
            </span>
          )}
          {chosen.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="inline-flex items-center gap-1.5 min-h-[2.75rem] px-4 py-2 rounded-xl text-sm font-bold text-text-muted hover:text-text transition motion-reduce:transition-none"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t('services.quiz.clear', 'امسح الاختيار')}
            </button>
          ) : null}
        </div>
      </div>

      <p className="m-0 text-xs leading-relaxed text-text-subtle">
        {t(
          'services.quiz.privacy',
          'اختيارك بيبقى في متصفحك بس، ومش بيتبعت أي حاجة غير لما تدوس إرسال بنفسك في واتساب.',
        )}
      </p>
    </section>
  );
}
