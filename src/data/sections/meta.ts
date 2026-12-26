import type { GuideCategory } from '../types';

export const CATEGORY_META: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'مفاهيم أساسية',
    shortLabel: 'أساسيات',
    colorVar: 'var(--cat-basics)',
    description:
      'المقدمة، تعريف الصحة الجنسية، والفرق بين العدوى والمرض (STI / STD).',
  },
  viral: {
    label: 'عدوى فيروسية',
    shortLabel: 'فيروسية',
    colorVar: 'var(--cat-viral)',
    description:
      'HIV، التهاب الكبد A وB وC، جدري القرود Mpox، HPV، والهربس البسيط.',
  },
  bacterial: {
    label: 'عدوى بكتيرية',
    shortLabel: 'بكتيرية',
    colorVar: 'var(--cat-bacterial)',
    description:
      'الزهري، الكلاميديا، السيلان، الميكوبلازما التناسلية، القرحة اللينة وLGV.',
  },
  parasitic: {
    label: 'عدوى طفيلية وجلدية',
    shortLabel: 'طفيلية وجلدية',
    colorVar: 'var(--cat-parasitic)',
    description:
      'التريكوموناس، قمل العانة، الجرب، والمليساء المعدية.',
  },
  lookalikes: {
    label: 'حالات تشبه العدوى',
    shortLabel: 'حالات مشابهة',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'الالتهاب البكتيري المهبلي، داء المبيضات، والتهاب المسالك البولية (ليست بالضرورة منقولة جنسياً).',
  },
};

export const SYMPTOM_FILTER_CHIPS = [
  { id: 'burning-urine', label: 'حرقان التبول' },
  { id: 'discharge', label: 'إفرازات' },
  { id: 'ulcers-blisters', label: 'قرح / بثور' },
  { id: 'rash', label: 'طفح جلدي' },
  { id: 'pain', label: 'ألم' },
  { id: 'asymptomatic', label: 'بلا أعراض' },
] as const;
