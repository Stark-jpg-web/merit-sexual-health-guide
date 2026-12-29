import type { IllustrativeImage } from '../../data/illustrativeImages';
import { useI18n } from '../../i18n/I18nProvider';

/**
 * Illustrative form photo (vaccine / treatment), shown directly —
 * not sensitive, no blur. Caption states it is illustrative and that
 * packaging varies, so it is never mistaken for a specific product.
 */
export function IllustrativeFigure({
  image,
  alt,
  caption,
  maxWidthClass = 'max-w-[420px]',
}: {
  image: IllustrativeImage;
  alt: string;
  caption: string;
  maxWidthClass?: string;
}) {
  const { t } = useI18n();
  return (
    <figure className="m-0 space-y-1.5">
      <img
        src={image.file}
        alt={alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className={`w-full ${maxWidthClass} h-auto rounded-2xl border border-border object-cover`}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      />
      <figcaption className={`text-[12.5px] font-semibold leading-relaxed text-text-muted ${maxWidthClass}`}>
        {caption}{' '}
        <span>
          {t('guide.images.credit', 'الصورة:')}{' '}
          {image.sourceUrl ? (
            <a
              href={image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:underline underline-offset-4 transition"
            >
              <bdi>{image.credit}</bdi>
            </a>
          ) : (
            <bdi>{image.credit}</bdi>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
