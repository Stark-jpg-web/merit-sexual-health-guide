import { Clock, MapPin, RotateCcw, TestTube2 } from 'lucide-react';
import { Callout } from './Callout';
import { HivWindowPeriods } from './HivWindowPeriods';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { usePronouns } from '../../i18n/PronounProvider';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsappUrl } from '../../utils/whatsapp';

export function TestingInformation() {
  const { t } = useI18n();
  const { key: pronounKey, ar: pronounAr } = usePronouns();
  const { testingMethods: TESTING_METHODS, generationWindows, windowPeriods } = useContent();
  return (
    <div className="space-y-7">
      <section className="merit-card p-5 sm:p-6 bg-band space-y-4" aria-labelledby="clinic-info-heading">
        <h3 id="clinic-info-heading" className="m-0 text-xl font-bold text-text">
          {t('testing.clinicTitle', 'اعرف أقرب مكان للفحص')}
        </h3>
        <div className="space-y-2 text-sm leading-relaxed text-text-muted">
          <p className="m-0 flex items-start gap-2">
            <Clock className="w-5 h-5 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
            <span>{t('testing.clinicHours', 'مواعيدنا من الأحد للخميس.')}</span>
          </p>
          <p className="m-0 flex items-start gap-2">
            <MapPin className="w-5 h-5 shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
            <span>
              {t(
                'testing.clinicAddress',
                'مكاننا: فيصل، شارع العشرين، برج النور، الدور الأول علوي، بجوار مجوهرات آل تيم، أمام صيدلية الوكيل.',
              )}
            </span>
          </p>
          <p className="m-0">
            {t(
              'testing.clinicMapHint',
              'لو احتجت تشوف المكان على الخريطة هتكتب: صيدلية الوكيل نزلة بهجت.',
            )}
          </p>
        </div>
        <ul className="m-0 p-0 list-none grid gap-2">
          {[
            t('testing.clinicDailyTest', 'بنقدم فحص HIV والزهري كل يوم.'),
            t('testing.clinicPrep', 'البريب (PrEP) يوم الأربع فقط.'),
            t('testing.clinicPep', 'وPEP كل يوم.'),
            t('testing.clinicDerm', 'عيادة الجلدية يوم الأحد.'),
            t('testing.clinicInternal', 'عيادة الباطنة يوم الاتنين.'),
            t('testing.clinicPsych', 'عيادة النفسية يوم التلات والخميس بحجز مسبق.'),
          ].map((line) => (
            <li
              key={line}
              className="rounded-xl bg-surface-muted border border-border px-4 py-3 text-sm font-bold text-text"
            >
              {line}
            </li>
          ))}
        </ul>
        <p className="m-0 text-lg font-extrabold text-text">
          {t(
            pronounKey('testing.clinicAsk'),
            pronounAr({
              feminine: 'هتسألي على الدكتور علي هناك',
              masculine: 'هتسأل على الدكتور علي هناك',
              neutral: 'اسألوا على الدكتور علي هناك',
            }),
          )}
        </p>
        <a
          href="https://maps.app.goo.gl/EYFaXBKEUBCTf39k8?g_st=awb"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-primary-ink text-sm font-bold"
        >
          <MapPin className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          {t('testing.clinicMapCta', 'شوف المكان على الخريطة')}
        </a>
      </section>

      <section className="space-y-4" aria-labelledby="when-to-test-heading">
        <h3 id="when-to-test-heading" className="text-xl font-bold text-text m-0">
          {t('testing.whenTitle', 'إمتى لازم الفحص؟')}
        </h3>
        <p className="m-0 text-sm text-text-muted">
          {t('testing.whenIntro', 'بعد 14 يوم من وقت التعرض، وباقي الخيارات حسب نوع التحليل:')}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {generationWindows.map((item) => (
            <article key={item.id} className="merit-card p-5 space-y-1">
              <strong className="block text-2xl font-extrabold text-primary">{item.daysLabel}</strong>
              <span className="block text-sm font-bold text-text">{item.name}</span>
              <span className="block text-sm text-text-muted">{t('testing.fromExposure', 'من وقت التعرض')}</span>
            </article>
          ))}
          {windowPeriods.map((item) => (
            <article key={item.id} className="merit-card p-5 space-y-1">
              <strong className="block text-2xl font-extrabold text-primary">{item.rangeLabel}</strong>
              <span className="block text-sm font-bold text-text">{item.name}</span>
              <span className="block text-sm text-text-muted">{t('testing.fromExposure', 'من وقت التعرض')}</span>
            </article>
          ))}
        </div>
        <p className="m-0 text-sm text-text-muted">
          {t('testing.whenUsefulBody', 'يختلف توقيت ظهور العدوى في الفحص بحسب الفيروس ونوع الاختبار وموضع التعرض.')}
        </p>
      </section>
      <HivWindowPeriods />
      <section className="space-y-4" aria-labelledby="testing-methods-heading">
        <h3 id="testing-methods-heading" className="text-xl font-bold text-text m-0">
          {t('testing.sampleTypes', 'أنواع العينات والفحوصات')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTING_METHODS.map((method) => (
            <article key={method.id} className="merit-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                {method.id === 'retest' ? (
                  <RotateCcw className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <TestTube2 className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                )}
                <h4 className="m-0 text-base font-bold text-text">{method.title}</h4>
              </div>
              <p className="m-0 text-sm leading-relaxed text-text-muted">
                {method.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="who-when-heading">
        <h3 id="who-when-heading" className="text-xl font-bold text-text m-0">
          {t('testing.whoWhenTitle', 'مين يعمل فحص وإمتى؟')}
        </h3>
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
                'فحص فوراً، ثم إعادة الفحص في الموعد المناسب حسب نوع الاختبار، حتى لو النتيجة الأولى سالبة.',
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
              <h4 className="m-0 text-base font-bold text-text">{card.title}</h4>
              <p className="m-0 text-sm leading-relaxed text-text-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="non-hiv-window-heading">
        <h3 id="non-hiv-window-heading" className="text-xl font-bold text-text m-0">
          {t('testing.nonHivWindowTitle', 'متى يجب الفحص لعدوى أخرى؟')}
        </h3>
        <p className="m-0 text-sm text-text-muted">
          {t(
            'testing.nonHivWindowBody',
            'المواعيد دي تقديرات عامة من وقت التعرض، ويحدد الطبيب موعد إعادة الفحص المناسب لحالتك.',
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
          <h3 className="m-0 text-lg font-bold text-text">
            {t('testing.freeTestTitle', 'هل تريد فحصاً مجانياً؟')}
          </h3>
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
