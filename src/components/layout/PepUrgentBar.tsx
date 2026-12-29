import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nProvider';

export function PepUrgentBar() {
  const { t } = useI18n();

  return (
    <div
      role="region"
      aria-label={t('pep.regionLabel', 'تنبيه عاجل بشأن التعرض الصحي وطلب المساعدة')}
      className="print:hidden bg-urgent-bg text-white px-4 py-2"
    >
      <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-2.5 text-[13px]">
        <p className="m-0 flex-1 min-w-[200px] leading-relaxed">
          <strong className="font-bold">
            {t('pep.titleBefore', 'تعرض محتمل لـ')} <bdi dir="ltr">HIV</bdi>{' '}
            {t('pep.titleAfter', 'خلال آخر 72 ساعة؟')}
          </strong>{' '}
          {t('pep.bodyBefore', 'كل ساعة تفرق: تقييم')} <bdi dir="ltr">PEP</bdi>{' '}
          {t('pep.bodyAfter', 'يبدأ بأسرع ما يمكن.')}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/urgent"
            className="bg-[#fdf6f2] text-urgent-bg hover:bg-[#fae8e2] font-bold text-[12.5px] px-3 py-1.5 rounded-md whitespace-nowrap transition"
          >
            {t('pep.cta', 'ماذا أفعل الآن؟')}
          </Link>
        </div>
      </div>
    </div>
  );
}
