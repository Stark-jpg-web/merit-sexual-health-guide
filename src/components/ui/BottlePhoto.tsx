import { useI18n } from '../../i18n/I18nProvider';

// Pixel bounds in the original 1200 × 1600 photo. The gap between the
// bottles is only a few pixels wide. Anchor the crop to the photo, never RTL.
const crops = {
  prep: { x: 103, y: 147, width: 444, height: 888 },
  pep: { x: 549, y: 176, width: 412, height: 824 },
};

export function BottlePhoto({ kind }: { kind: keyof typeof crops }) {
  const { t } = useI18n();
  const { x, y, width, height } = crops[kind];
  const alt = kind === 'prep'
    ? t('prevention.prepPhotoAlt', 'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)')
    : t('prevention.pepPhotoAlt', 'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)');

  return (
    <div className="rounded-xl border border-border bg-surface p-2">
      <div className="relative overflow-hidden rounded-md aspect-[1/2]">
        <img
          src="./images/merit-bottles.webp"
          alt={alt}
          width={1200}
          height={1600}
          loading="lazy"
          decoding="async"
          className="absolute max-w-none"
          style={{
            width: `${1200 / width * 100}%`,
            height: `${1600 / height * 100}%`,
            left: `${-x / width * 100}%`,
            top: `${-y / height * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
