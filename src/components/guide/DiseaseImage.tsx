import { useId, useState } from 'react';
import { Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { DISEASE_IMAGES } from '../../data/diseaseImages';
import { useI18n } from '../../i18n/I18nProvider';

/**
 * Opt-in disease image: hidden by default behind a plain placeholder.
 * The <img> is only rendered after the user chooses to show it, so the
 * image file is not downloaded before that choice. One reveal per article.
 */
export function DiseaseImage({ slug }: { slug: string }) {
  const { t, lang } = useI18n();
  const [shown, setShown] = useState(false);
  const panelId = useId();
  const image = DISEASE_IMAGES[slug];
  if (!image) return null;

  const caption = lang === 'ar' ? image.captionAr : image.captionEn;
  const alt = lang === 'ar' ? image.altAr : image.altEn;

  return (
    <div id={panelId} className="max-w-[70ch]">
      {!shown ? (
        <div className="rounded-md border border-border bg-surface-muted p-4 flex flex-col items-start gap-2.5">
          <p className="m-0 flex items-start gap-2 text-[14px] leading-relaxed text-text-muted">
            <ImageIcon
              className="w-5 h-5 shrink-0 mt-0.5 text-primary"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              {t(
                'guide.images.note',
                'توجد صورة طبية لهذا الموضوع، وقد تكون حساسة لبعض الناس. إنت اللي تختار تشوفها ولا لا.',
              )}
            </span>
          </p>
          <button
            type="button"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={() => setShown(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-surface hover:border-primary text-primary text-[13px] font-bold transition"
          >
            <Eye className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('guide.images.show', 'إظهار الصورة')}</span>
          </button>
        </div>
      ) : (
        <figure className="m-0 space-y-1.5">
          <img
            src={image.file}
            alt={alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="w-full max-w-[560px] h-auto rounded-2xl border border-border object-cover"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          />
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
          <button
            type="button"
            aria-expanded={true}
            aria-controls={panelId}
            onClick={() => setShown(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-surface hover:border-primary text-primary text-[13px] font-bold transition"
          >
            <EyeOff className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('guide.images.hide', 'إخفاء الصورة')}</span>
          </button>
        </figure>
      )}
    </div>
  );
}
