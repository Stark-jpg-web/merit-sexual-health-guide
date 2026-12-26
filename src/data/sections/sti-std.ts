import type { GuideSection } from '../types';

export const stiStdSection: GuideSection = {
  id: 'sti-std',
  slug: 'sti-std',
  category: 'basics',
  kicker: 'المصطلحات الطبية',
  title: 'عدوى أم مرض؟',
  englishTag: 'STI / STD',
  shortLabel: 'عدوى أم مرض؟',
  icon: 'scale',
  summary:
    'العدوى المنقولة جنسياً (STI): وجود كائن مسبب للعدوى في الجسم، وقد لا تظهر أي أعراض.',
  paragraphs: [
    'المرض المنقول جنسياً (STD): يُستخدم غالباً عندما تسبب العدوى أعراضاً أو مضاعفات مرضية. وفي الاستخدام الطبي الحديث يُفضّل مصطلح STI لأنه يشمل الحالات التي لا تظهر فيها أعراض.',
  ],
  callout: {
    tone: 'info',
    text: 'سنستخدم في هذا الدليل مصطلح «العدوى المنقولة جنسياً» لتجنب الوصم، ولأنه أدق في وصف الحالات التي لا تظهر فيها أعراض.',
  },
  sourceIds: ['who-sti'],
  readingMinutes: 1,
  searchKeywords: 'عدوى مرض STI STD الفرق المصطلحات وصم',
};
