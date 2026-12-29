import { Clock } from 'lucide-react';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { Callout } from './Callout';

/** Shared window-period presentation for the HIV article and prevention. */
export function HivWindowPeriods({ standalone = false }: { standalone?: boolean }) {
  const { t } = useI18n();
  const { windowPeriods: HIV_WINDOW_PERIODS, generationWindows: GENERATION_WINDOWS } = useContent();
  const Heading = standalone ? 'h2' : 'h3';
  const Subheading = standalone ? 'h3' : 'h4';
  return (
    <section id="hiv-window" className="space-y-4 scroll-anchor" aria-labelledby="hiv-window-heading">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
          <Heading id="hiv-window-heading" className="text-xl font-bold text-text m-0">
            {t('testing.hivWindowTitle', 'فترة نافذة فيروس')} <bdi dir="ltr">HIV</bdi>
          </Heading>
        </div>

        <div className="space-y-3">
          <Subheading className="text-base font-bold text-text m-0">{t('testing.byGeneration', 'حسب جيل الاختبار')}</Subheading>
          <p className="m-0 text-sm text-text-muted">
            {t(
          'testing.byGenerationBody',
          'تختلف المدة التي تُفيد بعدها النتيجة بحسب جيل الاختبار:',
        )}
          </p>
          <ul className="m-0 p-0 list-none grid gap-2">
            {GENERATION_WINDOWS.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
              >
                <span className="text-sm font-bold text-text">
                  {item.name}{' '}
                  <bdi dir="ltr" className="font-latin text-xs text-primary">({item.englishName})</bdi>
                </span>
                <span className="text-sm font-bold text-primary">{item.daysLabel}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <Subheading className="text-base font-bold text-text m-0">
          PCR (NAT) — {t('testing.differentTestType', 'نوع اختبار مختلف')}
        </Subheading>
          <p className="m-0 text-sm text-text-muted">
            {t(
          'testing.differentTestTypeBody',
          'ليس من تقسيم الأجيال أعلاه، ويُذكر هنا كنوع اختبار مستقل:',
        )}
          </p>
        <div className="grid gap-3">
          {HIV_WINDOW_PERIODS.map((item) => {
            const startWidth = (item.minDays / 90) * 100;
            const endWidth = (item.maxDays / 90) * 100;
            return (
              <article key={item.id} className="merit-card p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <Subheading className="m-0 text-base font-bold text-text">{item.name}</Subheading>
                    <p className="m-0 mt-1 text-xs font-latin text-primary">{item.englishName}</p>
                  </div>
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-accent-soft text-primary text-sm font-bold">
                    {item.rangeLabel}
                  </span>
                </div>
                <div
                  className="h-3 rounded-full bg-surface-muted overflow-hidden"
                  role="img"
                  aria-label={`${item.name}: ${item.rangeLabel}`}
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${endWidth - startWidth}%`, marginInlineStart: `${startWidth}%` }}
                  />
                </div>
                <p className="m-0 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        </div>

        <Callout
          tone="note"
          title={t('testing.earlyNegativeTitle', 'نتيجة سلبية مبكرة ليست دائماً استبعاداً نهائياً')}
        >
          {t(
            'testing.earlyNegativeBody',
            'اتبع برنامج إعادة الفحص الذي يحدده مقدم الرعاية حسب نوع الاختبار وتاريخ التعرض.',
          )}
        </Callout>
      </section>
  );
}
