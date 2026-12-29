import { useId } from 'react';
import { useI18n } from '../../i18n/I18nProvider';

// The two package labels are transcribed from Merit's supplied photo.
// Keep typography separate from the raster lighting so it scales cleanly.
const labels = {
  prep: {
    name: 'PrEP', ink: '#214584', accent: '#6752a6',
    lines: ['Emtricitabine and', 'Tenofovir Disoproxil', 'Fumarate Tablets'],
    strength: '200 mg / 300 mg',
  },
  pep: {
    name: 'PEP', ink: '#005e60', accent: '#00a599',
    lines: ['Efavirenz, Lamivudine', 'and Tenofovir Disoproxil', 'Fumarate Tablets'],
    strength: '400 mg / 300 mg / 300 mg',
  },
};

export function BottlePhoto({ kind }: { kind: keyof typeof labels }) {
  const { t } = useI18n();
  const id = useId();
  const label = labels[kind];
  const alt = kind === 'prep'
    ? t('prevention.prepPhotoAlt', 'علبة أقراص PrEP (إمتريسيتابين وتينوفوفير)')
    : t('prevention.pepPhotoAlt', 'علبة أقراص PEP (إيفافيرينز ولاميفودين وتينوفوفير)');

  return (
    <div className="medicine" role="img" aria-label={alt} dir="ltr">
      <svg viewBox="0 0 480 800" aria-hidden="true" className="block w-full" lang="en">
        <image href="./images/bottle.webp" width="480" height="800" />
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="69" x2="411">
            <stop stopColor="#183048" stopOpacity=".18" />
            <stop offset=".16" stopColor="white" stopOpacity=".09" />
            <stop offset=".53" stopColor="white" stopOpacity="0" />
            <stop offset=".89" stopColor="#1f2331" stopOpacity=".12" />
            <stop offset="1" stopColor="#141725" stopOpacity=".33" />
          </linearGradient>
          <clipPath id={id + '-label'}>
            <path d="M69 312 Q240 325 411 312 L410 693 Q243 733 70 693Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}-label)`} fontFamily="Arial, sans-serif" fill={label.ink}>
          <rect x="68" y="310" width="344" height="406" fill="#fafcfc" />
          <path fill={label.ink} d="M68 310H412V354Q243 374 68 354Z" />
          <text x="240" y="349" fill="white" textAnchor="middle" fontSize="21" fontWeight="700">Rx Only</text>
          <text x="240" y="444" textAnchor="middle" fontSize="82" fontWeight="700">{label.name}</text>
          <g fill="#162c40" textAnchor="middle" fontSize="24" fontWeight="600">
            {label.lines.map((line, i) => <text key={line} x="240" y={484 + i * 29}>{line}</text>)}
          </g>
          <text x="240" y="591" textAnchor="middle" fontSize={kind === 'pep' ? 22 : 28} fontWeight="700">{label.strength}</text>
          <path d="M68 644Q230 714 412 610V720H68Z" fill={label.accent} />
          <path d="M68 621Q225 721 412 647V720H68Z" fill={label.ink} />
          <text x="240" y="694" textAnchor="middle" fontSize="22" fontWeight="700" fill="white">30 Tablets</text>
          <rect width="480" height="800" fill={`url(#${id})`} x="0" />
        </g>
      </svg>
    </div>
  );
}
