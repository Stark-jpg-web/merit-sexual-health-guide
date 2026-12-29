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
  const alt = kind === 'prep'
    ? t('prevention.prepPhotoAlt', 'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)')
    : t('prevention.pepPhotoAlt', 'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)');

  return (
    <img
      src={photos[kind]}
      alt={alt}
      width={640}
      height={853}
      loading="lazy"
      className="block w-full h-auto rounded-md"
    />
  );
}
