import type { GuideCategory, GuideSection, SourceItem, TocGroup } from '../../data/types';
import {
  CATEGORY_META,
  GUIDE_MAP,
  GUIDE_SECTIONS,
  SYMPTOM_FILTER_CHIPS,
} from '../../data/guideSections';
import { QUICK_SUMMARIES, type QuickSummary } from '../../data/quickSummaries';
import {
  GENERATION_WINDOWS,
  HIV_WINDOW_PERIODS,
  TESTING_METHODS,
} from '../../data/testingData';
import { SOURCES, SOURCE_MAP } from '../../data/sources';
import { MOBILE_GUIDE_CHIPS, TOC_GROUPS } from '../../config/navigation';
import type { LangCode } from '../languages';

export interface ContentBundle {
  guideSections: GuideSection[];
  guideMap: Record<string, GuideSection>;
  categoryMeta: Record<
    GuideCategory,
    { label: string; shortLabel: string; colorVar: string; description: string }
  >;
  symptomChips: readonly { id: string; label: string }[];
  quickSummaries: Record<string, QuickSummary>;
  windowPeriods: typeof HIV_WINDOW_PERIODS;
  generationWindows: typeof GENERATION_WINDOWS;
  testingMethods: typeof TESTING_METHODS;
  sources: SourceItem[];
  sourceMap: Record<string, SourceItem>;
  tocGroups: TocGroup[];
  mobileChips: { id: string; label: string }[];
}

function build(
  guideSections: GuideSection[],
  categoryMeta: ContentBundle['categoryMeta'],
  symptomChips: ContentBundle['symptomChips'],
  quickSummaries: ContentBundle['quickSummaries'],
  windowPeriods: ContentBundle['windowPeriods'],
  generationWindows: ContentBundle['generationWindows'],
  testingMethods: ContentBundle['testingMethods'],
  sources: SourceItem[],
  tocGroups: TocGroup[],
  mobileChips: ContentBundle['mobileChips'],
): ContentBundle {
  return {
    guideSections,
    guideMap: Object.fromEntries(guideSections.map((section) => [section.slug, section])),
    categoryMeta,
    symptomChips,
    quickSummaries,
    windowPeriods,
    generationWindows,
    testingMethods,
    sources,
    sourceMap: Object.fromEntries(sources.map((source) => [source.id, source])),
    tocGroups,
    mobileChips,
  };
}

type TranslatedContentData = Omit<ContentBundle, 'guideMap' | 'sourceMap'>;

function buildTranslated(data: TranslatedContentData): ContentBundle {
  return build(
    data.guideSections,
    data.categoryMeta,
    data.symptomChips,
    data.quickSummaries,
    data.windowPeriods,
    data.generationWindows,
    data.testingMethods,
    data.sources,
    data.tocGroups,
    data.mobileChips,
  );
}

export const CONTENT_AR: ContentBundle = build(
  GUIDE_SECTIONS,
  CATEGORY_META,
  SYMPTOM_FILTER_CHIPS,
  QUICK_SUMMARIES,
  HIV_WINDOW_PERIODS,
  GENERATION_WINDOWS,
  TESTING_METHODS,
  SOURCES,
  TOC_GROUPS,
  MOBILE_GUIDE_CHIPS,
);

async function loadEnglishContent(): Promise<ContentBundle> {
  const [guide, summaries, testing, sources, navigation] = await Promise.all([
    import('./en/guideSections'),
    import('./en/quickSummaries'),
    import('./en/testingData'),
    import('./en/sources'),
    import('./en/navigation'),
  ]);

  return build(
    guide.GUIDE_SECTIONS_EN,
    guide.CATEGORY_META_EN,
    guide.SYMPTOM_FILTER_CHIPS_EN,
    summaries.QUICK_SUMMARIES_EN,
    testing.HIV_WINDOW_PERIODS_EN,
    testing.GENERATION_WINDOWS_EN,
    testing.TESTING_METHODS_EN,
    sources.SOURCES_EN,
    navigation.TOC_GROUPS_EN,
    navigation.MOBILE_GUIDE_CHIPS_EN,
  );
}

const TRANSLATED_CONTENT_LOADERS: Partial<Record<LangCode, () => Promise<TranslatedContentData>>> = {
  fr: async () => (await import('./fr')).CONTENT_FR_DATA as TranslatedContentData,
  ur: async () => (await import('./ur')).CONTENT_UR_DATA as TranslatedContentData,
  es: async () => (await import('./es')).CONTENT_ES_DATA as TranslatedContentData,
  zh: async () => (await import('./zh')).CONTENT_ZH_DATA as TranslatedContentData,
  hi: async () => (await import('./hi')).CONTENT_HI_DATA as TranslatedContentData,
};

const contentPromises: Partial<Record<LangCode, Promise<ContentBundle>>> = {};

/** Load non-Arabic medical bundles only when selected to keep the initial app chunk small. */
export function loadContent(lang: LangCode): Promise<ContentBundle> {
  if (lang === 'ar') return Promise.resolve(CONTENT_AR);
  if (contentPromises[lang]) return contentPromises[lang]!;
  if (lang === 'en') {
    contentPromises.en = loadEnglishContent();
    return contentPromises.en;
  }

  const loader = TRANSLATED_CONTENT_LOADERS[lang];
  if (!loader) return Promise.resolve(CONTENT_AR);

  const promise = loader().then(buildTranslated);
  contentPromises[lang] = promise;
  return promise;
}

// Keep the Arabic maps referenced so tree-shaking never drops them.
export const ARABIC_MAPS = { GUIDE_MAP, SOURCE_MAP };
