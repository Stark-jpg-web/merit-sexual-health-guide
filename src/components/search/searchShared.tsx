import { useMemo } from 'react';

/**
 * The most searched terms are a fixed, hand-picked list of what people look
 * for on this guide. Nothing here is measured or stored: the site has no
 * analytics, and the visitor's own searches are never written to the device.
 */
export const POPULAR_TERMS: { key: string; ar: string }[] = [
  { key: 'home.chip.syphilis', ar: 'الزهري' },
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.discharge', ar: 'إفرازات' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.hpv', ar: 'HPV' },
  { key: 'home.chip.mpox', ar: 'Mpox' },
  { key: 'search.chip.pep', ar: 'PEP' },
  { key: 'search.chip.bv', ar: 'BV' },
];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function Highlight({ text, query }: { text: string; query: string }) {
  const parts = useMemo(() => {
    const terms = query
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(escapeRegExp);
    if (!terms.length) return [text];
    const re = new RegExp(`(${terms.join('|')})`, 'gi');
    return text.split(re);
  }, [text, query]);

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-accent-soft text-primary rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
