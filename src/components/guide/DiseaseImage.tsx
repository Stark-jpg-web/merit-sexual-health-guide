import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { DISEASE_IMAGES } from '../../data/diseaseImages';
import { useI18n } from '../../i18n/I18nProvider';

/**
 * Disease image, always present in the article.
 *
 * Mild images (virus illustrations, microscopy, diagrams) are shown
 * directly. Photos of a person with visible lesions ('moderate') are
 * shown blurred, and the reader chooses whether to tap to reveal them;
 * tapping again re-blurs. One choice per article.
 */
export function DiseaseImage({ slug }: { slug: string }) {
  const { t, lang } = useI18n();
  const [revealed, setRevealed] = useState(false);
  const panelId = useId();
  const image = DISEASE_IMAGES[slug];
  if (!image) return null;

  const caption = lang === 'ar' ? image.captionAr : image.captionEn;
  const alt = lang === 'ar' ? image.altAr : image.altEn;
  const needsBlur = image.sensitivity === 'moderate';
  const blurred = needsBlur && !revealed;

  return (
    <figure id={panelId} className="m-0 max-w-[70ch] space-y-1.5">
      <div
        className="relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-border bg-surface-muted"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      >
        <img
          src={image.file}
          alt={blurred ? '' : alt}
          aria-hidden={blurred || undefined}
          width={image.width}
          height={image.height}
          loading="lazy"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-300 motion-reduce:transition-none ${
            blurred ? 'scale-110 blur-[18px] select-none' : ''
          }`}
        />
        {blurred && (
          <button
            type="button"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={() => setRevealed(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/25 p-4 text-center text-white transition hover:bg-black/35"
          >
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-surface px-3.5 py-1.5 text-[13px] font-bold text-primary shadow">
              <Eye className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{t('guide.images.show', 'إظهار الصورة')}</span>
            </span>
            <span className="max-w-[42ch] text-[13px] leading-relaxed [text-shadow:0_1px_3px_rgba(0,0,0,0.8)]">
              {t(
                'guide.images.note',
                'صورة طبية لشخص ظاهر عليه أعراض، ومشوّشة عمداً. إنت اللي تختار تدوس وتشوفها ولا لا.',
              )}
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-[13px] leading-relaxed text-text-muted max-w-[560px]">
        {caption}
      </figcaption>
      <p className="m-0 text-[12px] text-text-subtle max-w-[560px]">
        {t('guide.images.credit', 'المصدر:')}{' '}
        <a
          href={image.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary hover:underline underline-offset-4 transition"
        >
          <bdi dir="ltr">{image.credit}</bdi>
        </a>{' '}
        · <bdi dir="ltr">{image.licence}</bdi>
      </p>
      {needsBlur && revealed && (
        <button
          type="button"
          aria-expanded={true}
          aria-controls={panelId}
          onClick={() => setRevealed(false)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-surface hover:border-primary text-primary text-[13px] font-bold transition"
        >
          <EyeOff className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('guide.images.hide', 'إخفاء الصورة')}</span>
        </button>
      )}
    </figure>
  );
}
