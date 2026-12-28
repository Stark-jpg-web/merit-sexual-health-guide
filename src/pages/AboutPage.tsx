import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';

const INTRO = [
  'ميريت للصحة والتنمية (Merit Health) مبادرة مجتمعية مقرها محافظة أسيوط في مصر، تهدف إلى تعزيز الصحة العامة وتحسين الوصول إلى المعلومات والخدمات الصحية، مع التركيز على الصحة الجنسية والإنجابية والوقاية من العدوى المنقولة جنسيًا، بما في ذلك فيروس نقص المناعة البشرية (HIV).',
  'نعمل على توفير محتوى صحي موثوق ومبسط، ونشر الوعي الصحي، وتسهيل الوصول إلى خدمات الفحص والإحالة الطبية والدعم الصحي، مع مراعاة خصوصية الأفراد وكرامتهم وحقهم في الحصول على الرعاية دون وصم أو تمييز.',
  'نؤمن بأن المعرفة الصحية حق للجميع، وأن المجتمعات الأكثر وعيًا وقدرة على الوصول إلى الخدمات الصحية هي مجتمعات أكثر صحة وأمانًا.',
];

const VISION =
  'أن نساهم في بناء مجتمع يتمتع بوعي صحي أفضل، وتتاح لجميع أفراده فرص عادلة للوصول إلى المعلومات والخدمات الصحية الموثوقة، في بيئة تحترم الخصوصية والكرامة الإنسانية، وتخلو من الوصم والتمييز.';

const MISSION_INTRO = 'نعمل على تعزيز الصحة العامة من خلال:';

const MISSION = [
  'التوعية الصحية: تقديم معلومات طبية دقيقة ومبسطة تستند إلى الأدلة العلمية.',
  'الوقاية والكشف المبكر: تعزيز الوعي بأهمية الفحوصات الدورية والكشف المبكر عن العدوى المنقولة جنسيًا.',
  'تسهيل الوصول للخدمات: ربط الأفراد بمراكز الفحص والخدمات الطبية المناسبة، وتقديم الإرشاد بشأن خيارات الوقاية والرعاية.',
  'حماية الخصوصية: التعامل مع المستفيدين باحترام وسرية، وتقليل جمع البيانات الشخصية إلى الحد الضروري.',
  'مناهضة الوصم والتمييز: تعزيز ثقافة صحية قائمة على حقوق الإنسان والمساواة وعدم إصدار الأحكام.',
  'تمكين المجتمع: دعم الأفراد بالمعرفة والأدوات اللازمة لاتخاذ قرارات صحية واعية.',
];

const VALUES = [
  'الخصوصية والسرية: حماية معلومات المستفيدين واحترام خصوصيتهم.',
  'المساواة وعدم التمييز: تقديم الدعم دون تمييز بسبب الخلفية الاجتماعية أو الاقتصادية أو أي اختلاف شخصي.',
  'المصداقية العلمية: الاعتماد على المعلومات الطبية الموثوقة والمراجع العلمية المعتمدة.',
  'الكرامة الإنسانية: احترام كل شخص وتقديم الدعم دون وصم أو أحكام مسبقة.',
  'المشاركة المجتمعية: إشراك المجتمع في نشر الوعي وتحسين الوصول إلى الرعاية الصحية.',
];

const MOTTO = 'المعرفة حق، والصحة حق، والكرامة حق للجميع.';

function LabeledItem({ text }: { text: string }) {
  const idx = text.indexOf(':');
  if (idx === -1) return <span>{text}</span>;
  return (
    <>
      <strong className="font-bold text-text">{text.slice(0, idx + 1)}</strong>{' '}
      <span className="text-text-muted">{text.slice(idx + 1).trimStart()}</span>
    </>
  );
}

export default function AboutPage() {
  const { t } = useI18n();
  usePageMeta({
    title: t('about.title', 'من نحن'),
    description: t(
      'about.metaDescription',
      'ميريت للصحة والتنمية (Merit Health) مبادرة مجتمعية مقرها أسيوط لتعزيز الصحة العامة والوصول إلى المعلومات والخدمات الصحية.',
    ),
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('about.title', 'من نحن') },
        ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Info className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('about.kicker', 'عن المبادرة')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          من نحن | About Us
        </h1>
      </div>

      <section className="space-y-4 text-[15.5px] leading-[1.95] text-text">
        {INTRO.map((paragraph) => (
          <p key={paragraph} className="m-0">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3 border-t border-border pt-6">
        <h2 className="text-xl font-bold text-text m-0">رؤيتنا | Our Vision</h2>
        <p className="m-0 text-[15.5px] leading-[1.95] text-text">{VISION}</p>
      </section>

      <section className="space-y-3 border-t border-border pt-6">
        <h2 className="text-xl font-bold text-text m-0">رسالتنا | Our Mission</h2>
        <p className="m-0 text-[15.5px] leading-[1.95] text-text">{MISSION_INTRO}</p>
        <ul className="list-disc ps-6 m-0 space-y-2 text-[15px] leading-[1.9]">
          {MISSION.map((item) => (
            <li key={item}>
              <LabeledItem text={item} />
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3 border-t border-border pt-6">
        <h2 className="text-xl font-bold text-text m-0">قيمنا | Our Values</h2>
        <ul className="list-disc ps-6 m-0 space-y-2 text-[15px] leading-[1.9]">
          {VALUES.map((item) => (
            <li key={item}>
              <LabeledItem text={item} />
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-md border border-border bg-surface p-5 sm:p-6 space-y-2">
        <h2 className="text-[13px] font-bold tracking-wide text-text-muted m-0 font-latin">
          OUR MOTTO
        </h2>
        <p className="m-0 text-[17px] font-bold leading-[1.8] text-text">{MOTTO}</p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-ink text-sm font-bold hover:bg-primary-hover transition"
        >
          <span>{t('about.contactCta', 'تواصل معنا بسرية')}</span>
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
        <Link
          to="/privacy"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border bg-surface text-text text-sm font-bold hover:border-primary transition"
        >
          <span>{t('about.privacyCta', 'سياسة الخصوصية')}</span>
        </Link>
      </div>
    </div>
  );
}
