import { useId } from 'react';
import { useI18n } from '../../i18n/I18nProvider';

// Clean bottle photos provided by Ali, each in its own slot:
// PrEP = emtricitabine/tenofovir DF 200/300 mg,
// PEP = efavirenz/lamivudine/tenofovir DF 400/300/300 mg.
const photos = {
  prep: './images/prep-bottle.svg',
  pep: './images/pep-bottle.svg',
};

export function BottlePhoto({ kind }: { kind: keyof typeof photos }) {
  const { t } = useI18n();
  const clipId = useId();
  const alt = kind === 'prep'
    ? t('prevention.prepPhotoAlt', 'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)')
    : t('prevention.pepPhotoAlt', 'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)');

  // Trace the silhouette of each existing photograph. Keep all label pixels intact.
  const outline = kind === 'prep'
    ? 'M171 255 L172 153 Q172 129 222 130 Q319 120 420 131 Q466 134 468 155 L469 255 L444 258 L444 274 Q479 286 481 323 L478 677 Q478 710 449 720 Q394 739 312 731 Q226 731 186 715 Q161 705 160 676 L159 323 Q161 289 196 275 L196 259 Z'
    : 'M174 255 L175 155 Q175 135 217 133 Q320 124 421 134 Q465 136 465 153 L466 255 L440 258 L440 273 Q477 286 478 322 L477 679 Q477 712 449 723 Q392 741 312 735 Q224 735 187 719 Q164 708 163 681 L161 323 Q163 287 202 274 L202 258 Z';

  return (
    <svg viewBox="142 113 355 643" role="img" aria-label={alt} className="bottle-render block w-full h-auto">
      <defs><clipPath id={clipId}><path d={outline} /></clipPath></defs>
      <g clipPath={`url(#${clipId})`}>
        <image href={photos[kind]} width="640" height="853" />
      </g>
    </svg>
  );
}
