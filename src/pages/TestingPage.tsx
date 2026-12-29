import { Link } from 'react-router-dom';
import { Clock, FlaskConical, RotateCcw, ShieldCheck, ShieldPlus, TestTube2 } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { PEP_URGENCY, PEP_DETAILS, PREP_DETAILS } from '../data/preventionDetails';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsappUrl } from '../utils/whatsapp';

export default function TestingPage() {
  const { t } = useI18n();
  const {
    windowPeriods: HIV_WINDOW_PERIODS,
    generationWindows: GENERATION_WINDOWS,
    testingMethods: TESTING_METHODS,
  } = useContent();
  usePageMeta({
    title: t('nav.testing', 'الفحص والوقاية'),
    description: t(
      'testing.metaDescription',
      'معلومات مبسطة عن فحوصات العدوى وفترات النافذة المختلفة واختلاف نتائج HIV حسب نوع الاختبار.',
    ),
  });

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('nav.testing', 'الفحص والوقاية') },
    ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <FlaskConical className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('nav.testing', 'الفحص والوقاية')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('testing.whenUseful', 'متى تُفيد النتيجة؟')}
        </h1>
        <p className="m-0 text-base text-text-muted">
          {t(
          'testing.whenUsefulBody',
          'يختلف توقيت ظهور العدوى في الفحص بحسب الفيروس ونوع الاختبار وموضع التعرض.',
        )}
        </p>
      </div>

      <section className="space-y-4" aria-labelledby="testing-prevention-heading">
        <div className="flex items-center gap-2">
          <ShieldPlus className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <h2 id="testing-prevention-heading" className="m-0 text-xl font-bold">{t('nav.preventionFull', 'الوقاية')}</h2>
        </div>
        <Callout tone="urgent" title={t('prevention.pepUrgencyTitle', '72 ساعة ممكن تغيّر حياتك')}>
          <p className="m-0">{t(...PEP_URGENCY)}</p>
          <p className="mt-2 mb-0">{t(...PEP_DETAILS[2])}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link to="/prevention#pep" className="inline-flex items-center gap-2 font-bold underline">
              {t('prevention.pillar.3.title', 'الوقاية الطارئة بعد التعرض (PEP)')} <ForwardArrow className="w-4 h-4 shrink-0" />
            </Link>
            <a href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              {t('testing.waCta', 'تواصل عبر واتساب')}
            </a>
          </div>
        </Callout>
        <div className="grid gap-3 md:grid-cols-2">
          <article className="merit-card p-4 space-y-2">
            <h3 className="m-0 flex items-center gap-2 text-base font-bold">
              <ShieldPlus className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
              {t('prevention.pillar.2.title', 'الوقاية قبل التعرض (PrEP)')}
            </h3>
            <p className="m-0 text-sm text-text-muted">{t(...PREP_DETAILS[0])}</p>
            <Link to="/prevention#prep" className="inline-flex items-center gap-2 text-primary font-bold underline text-sm">
              {t('prevention.pillar.2.title', 'الوقاية قبل التعرض (PrEP)')} <ForwardArrow className="w-4 h-4 shrink-0" />
            </Link>
          </article>
          <article className="merit-card p-4 space-y-2">
            <h3 className="m-0 flex items-center gap-2 text-base font-bold">
              <ShieldCheck className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
              {t('prevention.pillar.0.title', 'الواقي الذكري')}
            </h3>
            <p className="m-0 text-sm text-text-muted">{t('prevention.pillar.0.text', 'استخدام الواقي الذكري بصورة صحيحة في كل مرة يقلل كثيراً من انتقال العدوى، لكنه لا يمنع كل عدوى تنتقل من الجلد غير المغطى (مثل الهربس وHPV والزهري وMpox).')}</p>
            <Link to="/prevention#barriers" className="inline-flex items-center gap-2 text-primary font-bold underline text-sm">
              {t('prevention.condomChooseTitle', 'إزاي تختار الكاندوم المناسب')} <ForwardArrow className="w-4 h-4 shrink-0" />
            </Link>
          </article>
        </div>
        <div className="flex flex-wrap gap-4 text-primary font-bold text-sm">
          <Link to="/prevention" className="underline underline-offset-4">{t('nav.preventionFull', 'الوقاية')} <ForwardArrow className="inline w-4 h-4" /></Link>
          <Link to="/vaccines" className="underline underline-offset-4">{t('nav.vaccines', 'اللقاحات')} <ForwardArrow className="inline w-4 h-4" /></Link>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="hiv-window-heading">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" strokeWidth={2} aria-hidden="true" />
          <h2 id="hiv-window-heading" className="text-xl font-bold text-text m-0">
            {t('testing.hivWindowTitle', 'فترة نافذة فيروس')} <bdi dir="ltr">HIV</bdi>
          </h2>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-text m-0">{t('testing.byGeneration', 'حسب جيل الاختبار')}</h3>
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
                  <span className="font-latin text-xs text-primary">({item.englishName})</span>
                </span>
                <span className="text-sm font-bold text-primary">{item.daysLabel}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-text m-0">
          PCR (NAT) — {t('testing.differentTestType', 'نوع اختبار مختلف')}
        </h3>
          <p className="m-0 text-sm text-text-muted">
            {t(
          'testing.differentTestTypeBody',
          'ليس من تقسيم الأجيال أعلاه، ويُذكر هنا كنوع اختبار مستقل:',
        )}
          </p>
        <div className="grid gap-3">
          {HIV_WINDOW_PERIODS.map((item) => {
            const startWidth = Math.max(12, (item.minDays / 90) * 100);
            const endWidth = (item.maxDays / 90) * 100;
            return (
              <article key={item.id} className="merit-card p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="m-0 text-base font-bold text-text">{item.name}</h3>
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
                    style={{ width: `${endWidth}%`, marginInlineStart: `${startWidth - 12}%` }}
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

      <section className="space-y-4" aria-labelledby="testing-methods-heading">
        <h2 id="testing-methods-heading" className="text-xl font-bold text-text m-0">
          {t('testing.sampleTypes', 'أنواع العينات والفحوصات')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTING_METHODS.map((method) => (
            <article key={method.id} className="merit-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                {method.id === 'retest' ? (
                  <RotateCcw className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <TestTube2 className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                )}
                <h3 className="m-0 text-base font-bold text-text">{method.title}</h3>
              </div>
              <p className="m-0 text-sm leading-relaxed text-text-muted">
                {method.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="who-when-heading">
        <h2 id="who-when-heading" className="text-xl font-bold text-text m-0">
          {t('testing.whoWhenTitle', 'مين يعمل فحص وإمتى؟')}
        </h2>
        <p className="m-0 text-sm text-text-muted">
          {t(
            'testing.whoWhenBody',
            'الفحص المنتظم هو أسهل طريقة تعرف بها حالتك وتحمي بها شريكك، حتى لو مفيش أي أعراض.',
          )}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              key: 'routine',
              title: t('testing.whoRoutineTitle', 'فحص روتيني سنوي'),
              body: t(
                'testing.whoRoutineBody',
                'لكل شخص نشط جنسياً: HIV والزهري والكلاميديا والسيلان مرة على الأقل كل سنة، وأكثر من مرة لو غيّرت الشريك أو لم تستخدم واقياً.',
              ),
            },
            {
              key: 'msm',
              title: t('testing.whoMsmTitle', 'رجالة بيعملوا جنس مع رجالة'),
              body: t(
                'testing.whoMsmBody',
                'كل 3 إلى 6 شهور، مع فحص الحلق والمستقيم حسب موضع التعرض، لأن تحليل البول وحده لا يكفي.',
              ),
            },
            {
              key: 'pregnancy',
              title: t('testing.whoPregnancyTitle', 'الحمل'),
              body: t(
                'testing.whoPregnancyBody',
                'فحص HIV والزهري وHBsAg في أول الحمل، مع إعادة فحص HIV والزهري في الثلث الثالث (حوالي 28–32 أسبوعاً) للحالات الأكثر عرضة.',
              ),
            },
            {
              key: 'exposure',
              title: t('testing.whoExposureTitle', 'تعرض أو شريك مصاب'),
              body: t(
                'testing.whoExposureBody',
                'فحص فوراً، ثم إعادة الفحص بعد انتهاء فترة النافذة حسب نوع الاختبار، حتى لو النتيجة الأولى سالبة.',
              ),
            },
            {
              key: 'hcv',
              title: t('testing.whoHcvTitle', 'التهاب الكبد C'),
              body: t(
                'testing.whoHcvBody',
                'فحص الأجسام المضادة مرة على الأقل لكل شخص فوق 18 سنة، ومع كل حمل.',
              ),
            },
            {
              key: 'symptoms',
              title: t('testing.whoSymptomsTitle', 'ظهور أعراض'),
              body: t(
                'testing.whoSymptomsBody',
                'أي قرحة أو إفرازات أو حرقان أو ألم يستدعي فحصاً فورياً، من غير انتظار الفحص السنوي.',
              ),
            },
          ].map((card) => (
            <article key={card.key} className="merit-card p-5 space-y-2">
              <h3 className="m-0 text-base font-bold text-text">{card.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-text-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="non-hiv-window-heading">
        <h2 id="non-hiv-window-heading" className="text-xl font-bold text-text m-0">
          {t('testing.nonHivWindowTitle', 'فترات النافذة في عدوى أخرى')}
        </h2>
        <p className="m-0 text-sm text-text-muted">
          {t(
            'testing.nonHivWindowBody',
            'فترة النافذة تعني الوقت بين التعرض وظهور النتيجة في التحليل. هذه تقديرات عامة، ويحدد الطبيب موعد إعادة الفحص.',
          )}
        </p>
        <ul className="m-0 p-0 list-none grid gap-2">
          {[
            {
              key: 'hcv',
              label: t('testing.nonHivHcvLabel', 'التهاب الكبد C'),
              value: t(
                'testing.nonHivHcvValue',
                'HCV RNA بعد 1–2 أسبوع، والأجسام المضادة بعد 8–11 أسبوعاً',
              ),
            },
            {
              key: 'hbv',
              label: t('testing.nonHivHbvLabel', 'التهاب الكبد B'),
              value: t(
                'testing.nonHivHbvValue',
                'الحضانة في المتوسط 90 يوماً (60–150)، ويحدد الطبيب وقت الفحص وإعادته',
              ),
            },
            {
              key: 'syphilis',
              label: t('testing.nonHivSyphilisLabel', 'الزهري'),
              value: t(
                'testing.nonHivSyphilisValue',
                'قد يكون تحليل الدم سالباً في أول أيام القرحة، ويُعاد بعد 2–4 أسابيع',
              ),
            },
            {
              key: 'bacterial',
              label: t('testing.nonHivBacterialLabel', 'الكلاميديا والسيلان'),
              value: t('testing.nonHivBacterialValue', 'يُنصح بالفحص بعد حوالي أسبوعين من التعرض'),
            },
          ].map((row) => (
            <li
              key={row.key}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
            >
              <span className="text-sm font-bold text-text">{row.label}</span>
              <span className="text-sm text-text-muted">{row.value}</span>
            </li>
          ))}
        </ul>
        <Callout tone="note" title={t('testing.nonHivCalloutTitle', 'نتيجة سالبة مبكرة لا تعني السلامة')}>
          {t(
            'testing.nonHivCalloutBody',
            'لو كان التعرض حديثاً، فالتحليل المبكر قد لا يلتقط العدوى. اسأل مقدم الرعاية عن موعد الإعادة المناسب لحالتك.',
          )}
        </Callout>
      </section>

      <section className="merit-card p-5 sm:p-6 bg-band flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="m-0 text-lg font-bold text-text">
            {t('testing.freeTestTitle', 'هل تريد فحصاً مجانياً؟')}
          </h2>
          <p className="m-0 mt-1 text-sm text-text-muted">
            {t('testing.freeTestBody', 'تحليل HIV وتحليل الزهري مجاناً من مبادرة ميريت، وبسرية تامة.')}
          </p>
          <p className="m-0 mt-1 text-xs text-text-subtle leading-relaxed">
            {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
          </p>
        </div>
        <a
          href={buildWhatsappUrl(
        t('testing.waMessage', 'مرحباً، أريد الاستفسار عن تحليل مجاني وفحص مناسب لحالتي.'),
      )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold"
        >
          {t('testing.waCta', 'تواصل عبر واتساب')}
        </a>
      </section>
    </div>
  );
}
