import { IdentityArt } from '../ui/IdentityArt';
export type MeritAvatarState = 'waiting' | 'typing' | 'talking';

export default function MeritAvatar({
  state = 'waiting',
  size = 36,
}: {
  state?: MeritAvatarState;
  size?: number;
}) {
  const portrait = { waiting: 'smile', typing: 'thinking', talking: 'explaining' }[state];

  return (
    <IdentityArt pose={portrait as "smile" | "thinking" | "explaining"} size={size} className="shrink-0 rounded-full bg-accent-soft" />
  );
}
