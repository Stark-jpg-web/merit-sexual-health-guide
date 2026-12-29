import { ReactNode } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { CalloutTone } from '../../data/types';

interface CalloutProps {
  tone: CalloutTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

const TONE_STYLES: Record<
  CalloutTone,
  { bg: string; border: string; text: string; icon: typeof Info }
> = {
  info: {
    bg: 'bg-accent-soft',
    border: 'border-s-primary',
    text: 'text-text',
    icon: Info,
  },
  note: {
    bg: 'bg-note-bg',
    border: 'border-s-note-border',
    text: 'text-note-text',
    icon: AlertCircle,
  },
  urgent: {
    bg: 'bg-urgent-soft',
    border: 'border-s-urgent-border',
    text: 'text-urgent-text',
    icon: AlertTriangle,
  },
  safe: {
    bg: 'bg-safe-soft',
    border: 'border-s-safe-border',
    text: 'text-safe-text',
    icon: CheckCircle2,
  },
};

export function Callout({
  tone,
  title,
  children,
  className = '',
}: CalloutProps) {
  const s = TONE_STYLES[tone];
  const Icon = s.icon;

  return (
    <div
      className={`rounded-md border-s-[3px] p-4 text-sm leading-[1.7] ${s.bg} ${s.border} ${s.text} ${className}`}
      role={tone === 'urgent' ? 'alert' : undefined}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
        <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
          {title && <strong className="block font-bold mb-1">{title}</strong>}
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
