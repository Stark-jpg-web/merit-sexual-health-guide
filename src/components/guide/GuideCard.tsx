import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Link2, Share2 } from 'lucide-react';
import { ForwardArrow } from '../ui/DirIcon';
import { GuideSection } from '../../data/types';
import { SITE_CONFIG } from '../../config/siteConfig';
import {
  type AnswerBlock,
  getCleanSiteAddress,
  renderAnswerCardBlob,
  shareOrDownloadImage,
} from '../../utils/shareAnswerImage';
import { ShareImageModal } from './ShareImageModal';
import { useContent, useFallbackSlugs } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { useToast } from '../../hooks/useToast';
import { GuideIcon } from '../ui/GuideIcon';
import { Callout } from './Callout';
import { TransmissionGrid } from './TransmissionGrid';

interface GuideCardProps {
  section: GuideSection;
  standalone?: boolean;
}

export function GuideCard({ section, standalone = false }: GuideCardProps) {
  const { showToast } = useToast();
  const { t, lang, dir } = useI18n();
  const { categoryMeta: CATEGORY_META, quickSummaries: QUICK_SUMMARIES } = useContent();
  const fallbackSlugs = useFallbackSlugs();
  const isFallback = fallbackSlugs.has(section.slug);
  const cat = CATEGORY_META[section.category];

  const FREE_BADGES: Record<string, { key: string; fallback: string }> = {
    hiv: { key: 'card.freeBadgeHiv', fallback: 'PEP وPrEP وتحليل HIV مجاناً من مبادرة ميريت' },
    syphilis: { key: 'card.freeBadgeSyphilis', fallback: 'تحليل الزهري مجاناً من مبادرة ميريت' },
  };
  const NO_SERVICE_SLUGS = new Set(['intro', 'sti-std', 'sexual-health', 'lookalikes', 'meta', 'other']);
  const freeBadge =
    FREE_BADGES[section.slug] ??
    (NO_SERVICE_SLUGS.has(section.slug)
      ? null
      : { key: 'card.freeBadgeTest', fallback: 'تحليل مجاني من مبادرة ميريت' });

  const [sharingKey, setSharingKey] = useState<string | null>(null);
  const [fallbackImage, setFallbackImage] = useState<{
    url: string;
    blob: Blob;
    filename: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const url = fallbackImage?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [fallbackImage]);

  const handleShareAnswer = async (opts: {
    key: string;
    question: string;
    answerBlocks: AnswerBlock[];
    sectionName: string;
  }) => {
    if (sharingKey) return;
    setSharingKey(opts.key);
    try {
      const blob = await renderAnswerCardBlob({
        question: opts.question,
        answerBlocks: opts.answerBlocks,
        sectionName: opts.sectionName,
        initiativeName: t('site.initiativeName', SITE_CONFIG.initiativeName),
        siteAddress: getCleanSiteAddress(),
        disclaimer: t('site.disclaimer', SITE_CONFIG.disclaimer),
        accentColor: cat.colorVar,
        lang,
        dir,
      });
      // Neutral name: the file must not reveal the topic in chats or the gallery.
      const outcome = await shareOrDownloadImage(blob, 'merit-info.png');
      if (outcome.method === 'fallback' && outcome.objectUrl) {
        setFallbackImage({
          url: outcome.objectUrl,
          blob,
          filename: 'merit-info.png',
          title: opts.question,
        });
      }
    } catch {
      showToast(t('shareImage.error', 'تعذر إنشاء الصورة. حاول مرة أخرى.'));
    } finally {
      setSharingKey(null);
    }
  };

  /** Section body as image blocks, keeping the callout as a callout. */
  const sectionBlocks: AnswerBlock[] = [
    { type: 'paragraph', text: section.summary },
    ...(section.paragraphs ?? []).map((text) => ({ type: 'paragraph' as const, text })),
    ...(section.callout
      ? [
          {
            type: 'callout' as const,
            text: section.callout.text,
            tone: section.callout.tone,
            title: section.callout.title,
          },
        ]
      : []),
  ];

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/guide/${section.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(t('card.copiedLink', 'تم نسخ رابط القسم'));
    } catch {
      showToast(`${t('card.linkLabel', 'رابط القسم')}: /guide/${section.slug}`);
    }
  };

  const handleCopyTestName = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${t('card.copiedTestName', 'تم نسخ اسم التحليل')}: ${value}`);
    } catch {
      showToast(`${t('card.testName', 'اسم التحليل')}: ${value}`);
    }
  };

  return (
    <article
      id={section.id}
      className="merit-card scroll-anchor p-5 sm:p-7 space-y-4 border-s-4"
      style={{ borderInlineStartColor: cat.colorVar }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className="w-11 h-11 rounded-2xl bg-surface-muted flex items-center justify-center shrink-0 mt-0.5"
            style={{ color: cat.colorVar }}
          >
            <GuideIcon name={section.icon} className="w-6 h-6" strokeWidth={2} />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="text-[12px] font-bold"
                style={{ color: cat.colorVar }}
              >
                {cat.label}
              </span>
              {section.kicker && section.kicker !== cat.label && (
                <>
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[12px] text-text-subtle font-medium">
                    {section.kicker}
                  </span>
                </>
              )}
              {isFallback && (
                <span
                  lang="ar"
                  dir="rtl"
                  className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-note-bg text-note-text border border-note-border/50"
                >
                  {t('guide.fallbackBadge', 'يُعرض بالعربية — الترجمة لم تكتمل')}
                </span>
              )}
            </div>

            {standalone ? (
              <h1 className="text-2xl sm:text-3xl font-bold text-text m-0 flex flex-wrap items-center gap-2.5">
                <span>{section.title}</span>
                {section.englishTag && (
                  <span
                    dir="ltr"
                    className="text-xs sm:text-sm font-bold font-latin px-3 py-0.5 rounded-full bg-accent-soft text-primary"
                  >
                    {section.englishTag}
                  </span>
                )}
              </h1>
            ) : (
              <h2 className="text-xl sm:text-[22px] font-bold text-text m-0 flex flex-wrap items-center gap-2.5">
                <span>{section.title}</span>
                {section.englishTag && (
                  <span
                    dir="ltr"
                    className="text-xs font-bold font-latin px-2.5 py-0.5 rounded-full bg-accent-soft text-primary"
                  >
                    {section.englishTag}
                  </span>
                )}
              </h2>
            )}

            {freeBadge && (
              <span className="inline-flex mt-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-accent-soft text-primary">
                {t(freeBadge.key, freeBadge.fallback)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            disabled={sharingKey === 'main'}
            onClick={() =>
              handleShareAnswer({
                key: 'main',
                question: section.title,
                answerBlocks: sectionBlocks,
                sectionName: cat.label,
              })
            }
            aria-label={`${t('card.shareImageAria', 'مشاركة كصورة:')} ${section.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12.5px] font-bold transition disabled:opacity-60"
          >
            <Share2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{t('card.shareImage', 'مشاركة كصورة')}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`${t('card.shareLink', 'مشاركة رابط')} ${section.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12.5px] font-bold transition"
          >
            <Link2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{t('card.copyLink', 'نسخ الرابط')}</span>
          </button>

          {!standalone && (
            <Link
              to={`/guide/${section.slug}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-surface hover:border-primary text-primary text-[12.5px] font-bold transition"
            >
              <span>{t('card.standalone', 'صفحة مستقلة')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>

      {/* Quick summary: الأعراض / الفحص / العلاج / اللقاح */}
      {QUICK_SUMMARIES[section.slug] && (
        <div className="rounded-2xl bg-surface-muted border border-border p-4 space-y-1.5 text-[14.5px] leading-relaxed max-w-[70ch]">
          {(
            [
              [t('quick.symptoms', 'الأعراض'), QUICK_SUMMARIES[section.slug].symptoms],
              [t('quick.testing', 'الفحص'), QUICK_SUMMARIES[section.slug].testing],
              [
                QUICK_SUMMARIES[section.slug].treatmentLabel ?? t('quick.treatment', 'العلاج'),
                QUICK_SUMMARIES[section.slug].treatment,
              ],
              [t('quick.vaccine', 'اللقاح'), QUICK_SUMMARIES[section.slug].vaccine],
            ] as [string, string | undefined][]
          )
            .filter(([, value]) => Boolean(value && value.trim()))
            .map(([label, value]) => (
            <p key={label} className="m-0">
              <strong className="text-primary font-bold">{label}: </strong>
              <span className="text-text">{value}</span>
            </p>
          ))}
        </div>
      )}

      {/* Main summary & paragraphs */}
      <div className="space-y-3 text-[15.5px] sm:text-[16px] leading-[1.95] text-text max-w-[70ch]">
        <p className="m-0">{section.summary}</p>
        {section.paragraphs?.map((p, i) => (
          <p key={i} className="m-0">
            {p}
          </p>
        ))}
      </div>

      {/* Transmission comparison (HIV, etc.) */}
      {section.transmitYes && section.transmitNo && (
        <TransmissionGrid
          transmitYes={section.transmitYes}
          transmitNo={section.transmitNo}
          accentColor={cat.colorVar}
        />
      )}

      {/* Subsections */}
      {section.subsections?.map((sub, i) => (
        <div key={i} className="space-y-2.5 max-w-[70ch] pt-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[17px] font-bold text-primary m-0 min-w-0">
              {sub.title}
            </h3>
            <button
              type="button"
              disabled={sharingKey === `sub-${i}`}
              onClick={() =>
                handleShareAnswer({
                  key: `sub-${i}`,
                  question: sub.title,
                  sectionName: section.title,
                  answerBlocks: [
                    ...(sub.paragraphs ?? []).map((text) => ({
                      type: 'paragraph' as const,
                      text,
                    })),
                    ...(sub.bullets ?? []).map((text) => ({
                      type: 'bullet' as const,
                      text,
                    })),
                    ...(sub.note
                      ? [
                          {
                            type: 'callout' as const,
                            text: sub.note.text,
                            tone: sub.note.tone,
                            title: sub.note.title,
                          },
                        ]
                      : []),
                  ],
                })
              }
              aria-label={`${t('card.shareImageAria', 'مشاركة كصورة:')} ${sub.title}`}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12px] font-bold transition disabled:opacity-60"
            >
              <Share2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{t('card.shareImage', 'مشاركة كصورة')}</span>
            </button>
          </div>
          {sub.paragraphs?.map((p, idx) => (
            <p key={idx} className="m-0 text-[15px] leading-[1.9] text-text">
              {p}
            </p>
          ))}
          {sub.bullets && (
            <ul className="list-disc ps-6 m-0 space-y-1.5 text-[15px] leading-[1.85] text-text">
              {sub.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}
          {sub.note && (
            <Callout tone={sub.note.tone} title={sub.note.title} className="mt-2">
              {sub.note.text}
            </Callout>
          )}
        </div>
      ))}

      {/* Main Callout */}
      {section.callout && (
        <Callout
          tone={section.callout.tone}
          title={section.callout.title}
          className="max-w-[70ch]"
        >
          {section.callout.text}
        </Callout>
      )}

      {/* Copy Test Name Buttons (brief §6) */}
      {section.testNameCopy && section.testNameCopy.length > 0 && (
        <div className="pt-2 flex flex-wrap items-center gap-2 max-w-[70ch]">
          <span className="text-[13px] font-bold text-text-muted">
            {t('card.copyTestNameLabel', 'نسخ اسم التحليل:')}
          </span>
          {section.testNameCopy.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => handleCopyTestName(t.value)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text hover:text-primary text-[12.5px] font-bold transition"
            >
              <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t.label}:</span>
              <bdi dir="ltr" className="font-latin">
                {t.value}
              </bdi>
            </button>
          ))}
        </div>
      )}

      <ShareImageModal
        imageUrl={fallbackImage?.url ?? null}
        blob={fallbackImage?.blob ?? null}
        filename={fallbackImage?.filename ?? 'merit-info.png'}
        title={fallbackImage?.title ?? ''}
        onClose={() => setFallbackImage(null)}
      />
    </article>
  );
}
