import type { GuideSection } from '../types';

export const trichSection: GuideSection = {
  id: 'trich',
  slug: 'trich',
  category: 'parasitic',
  kicker: 'عدوى طفيلية',
  title: 'التريكوموناس',
  englishTag: 'Trichomoniasis',
  shortLabel: 'التريكوموناس',
  icon: 'bug',
  isInfection: true,
  summary:
    'عدوى طفيلية يسببها كائن Trichomonas vaginalis، وتنتقل غالباً عبر الاتصال الجنسي. معظم المصابين لا تظهر عليهم أعراض.',
  subsections: [
    {
      title: 'الأعراض المحتملة',
      bullets: [
        'لدى النساء: إفرازات مهبلية قد تكون زائدة أو رقيقة أو صفراء/خضراء، وقد تكون ذات رائحة ملحوظة؛ حكة أو احمرار أو ألم بالأعضاء التناسلية؛ حرقان عند التبول أو ألم أثناء العلاقة.',
        'لدى الرجال: حكة أو تهيج داخل القضيب، حرقان بعد التبول أو القذف، أو إفرازات من القضيب.',
      ],
    },
    {
      title: 'الفحص',
      paragraphs: [
        'يُشخَّص التريكوموناس بتحليل معملي لعينة أو مسحة (مثل NAAT)، وقد يُفحص أيضاً في نفس الوقت عن عدوى أخرى منقولة جنسياً.',
      ],
    },
    {
      title: 'العلاج',
      paragraphs: [
        'قد تختفي الأعراض وتعود، وقد تستمر العدوى دون علاج. يمكن علاجها بدواء مضاد للطفيليات يصفه الطبيب، ويجب تقييم الشريك أو الشركاء لتجنب إعادة العدوى.',
      ],
    },
  ],
  sourceIds: ['cdc-trich'],
  symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
  readingMinutes: 2,
  searchKeywords:
    'التريكوموناس Trichomoniasis طفيلي إفرازات رغوية رائحة سمكية حكة احمرار حرقان البول ألم القذف',
};
