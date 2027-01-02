import { useTheme } from '../../hooks/useTheme';

export type IdentityPose = 'welcome' | 'smile' | 'thinking' | 'explaining' | 'guide' | 'prevention' | 'support' | 'privacy';

export function IdentityArt({ pose, size = 102, className = '' }: {
  pose: IdentityPose; size?: number; className?: string;
}) {
  const { resolvedTheme } = useTheme();
  const welcome = pose === 'welcome';
  const folder = welcome && resolvedTheme === 'dark' ? 'nuit' : 'merit';
  const file = welcome ? 'identity-welcome' : pose;
  return <img key={welcome ? resolvedTheme : pose} src={`./images/${folder}/${file}.webp`}
    width={welcome ? 600 : size} height={welcome ? 420 : size}
    loading={welcome ? 'eager' : 'lazy'} decoding="async" alt=""
    className={`identity-art ${className}`} />;
}
