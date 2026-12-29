/**
 * Merit pharaonic avatar — modern Eye of Horus with a sun disc and ankh,
 * drawn as inline SVG (no external assets).
 *
 * States:
 * - waiting: gentle blink + slow sun-disc glow (greeting / idle)
 * - typing:  eye glances side to side while the reply is prepared
 * - talking: soft bob + pulsing sun rays when an answer appears
 * All animation is disabled under prefers-reduced-motion (globals.css).
 */
export type MeritAvatarState = 'waiting' | 'typing' | 'talking';

export default function MeritAvatar({
  state = 'waiting',
  size = 36,
}: {
  state?: MeritAvatarState;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`merit-avatar merit-avatar--${state} inline-flex shrink-0 items-center justify-center rounded-full bg-accent-soft`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 48 48"
        width={size * 0.82}
        height={size * 0.82}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      >
        {/* Sun disc with rays */}
        <g className="merit-avatar__sun">
          <circle cx="24" cy="10" r="4.2" fill="#c9a227" stroke="#c9a227" />
          <path d="M24 2.5v2M15.5 4l1.4 1.8M32.5 4l-1.4 1.8" stroke="#c9a227" />
        </g>
        {/* Brow of Horus */}
        <path d="M7 21c5-4.5 11-6.5 17-6.5S36 16.5 41 21" />
        {/* Eye outline */}
        <path d="M8 25c4.5-4 10-6 16-6s11.5 2 16 6c-4.5 4.2-10 6.2-16 6.2S12.5 29.2 8 25Z" />
        {/* Iris / pupil */}
        <g className="merit-avatar__eye">
          <circle cx="24" cy="25" r="4.6" fill="#c9a227" stroke="none" />
          <circle cx="24" cy="25" r="2" fill="currentColor" stroke="none" />
        </g>
        {/* Tear line + curl of Horus */}
        <path d="M18 31.5V39" />
        <path d="M30 31.8c2.5 1 3.5 3 2.6 5-.8 1.8-3.2 2.2-4.6 1" />
        {/* Ankh */}
        <g stroke="#c9a227" strokeWidth="2">
          <circle cx="40.5" cy="36" r="2.2" />
          <path d="M40.5 38.2V44M37.8 40.2h5.4" />
        </g>
      </svg>
    </span>
  );
}
