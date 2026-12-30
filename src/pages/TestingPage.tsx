import { FlaskConical } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { TestingInformation } from '../components/guide/TestingInformation';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../i18n/I18nProvider';

export default function TestingPage() {
  const { t } = useI18n();
  usePageMeta({
    title: t('testing.title', 'اعرف أقرب مكان للفحص وإمتى لازم الفحص؟'),
    description: t(
      'testing.metaDescription',
      'اعرف أقرب مكان للفحص ومتى يجب الفحص بعد التعرض، حسب نوع التحليل.',
    ),
  });
  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('testing.title', 'اعرف أقرب مكان للفحص وإمتى لازم الفحص؟') },
        ]}
      />
      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <FlaskConical className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('testing.clinicTitle', 'اعرف أقرب مكان للفحص')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('testing.title', 'اعرف أقرب مكان للفحص وإمتى لازم الفحص؟')}
        </h1>
      </div>
      <TestingInformation />
    </div>
  );
}
