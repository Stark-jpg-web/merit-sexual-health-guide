import type { Direction, LangCode } from '../i18n/languages';
import { SITE_CONFIG } from '../config/siteConfig';

export type AnswerBlockTone = 'info' | 'note' | 'urgent' | 'safe';

export interface AnswerBlock {
  type: 'paragraph' | 'bullet' | 'callout';
  text: string;
  /** Callout blocks keep the tone they had on the page. */
  tone?: AnswerBlockTone;
  title?: string;
}

export interface ShareAnswerInput {
  question: string;
  answerBlocks: AnswerBlock[];
  sectionName: string;
  initiativeName: string;
  siteAddress: string;
  disclaimer: string;
  accentColor?: string;
  lang: LangCode;
  dir: Direction;
}

export interface ShareImageOutcome {
  method: 'share' | 'fallback';
  objectUrl?: string;
}

export const FONT_STACKS: Record<LangCode, string> = {
  ar: '"One UI Sans", "IBM Plex Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif',
  ur: '"One UI Sans", "Noto Naskh Arabic", "IBM Plex Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif',
  hi: '"One UI Sans", "Noto Sans Devanagari", "IBM Plex Sans", "Segoe UI", sans-serif',
  zh: '"One UI Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
  en: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  fr: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  es: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  de: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  tr: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  sw: '"One UI Sans", "Inter", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
};

const CALLOUT_PALETTE: Record<
  AnswerBlockTone,
  { bg: string; border: string; text: string }
> = {
  info: { bg: '#E0F2F1', border: '#147A7E', text: '#1E3F49' },
  note: { bg: '#FFF6E4', border: '#D4962A', text: '#5C4118' },
  urgent: { bg: '#FFF0F0', border: '#C84343', text: '#8E2323' },
  safe: { bg: '#E6F6EC', border: '#2F8A57', text: '#165B33' },
};

const LIGHT_CATEGORY_COLORS: Record<string, string> = {
  'var(--cat-basics)': '#147A7E',
  'var(--cat-viral)': '#2E6F95',
  'var(--cat-bacterial)': '#9A6922',
  'var(--cat-parasitic)': '#4D7244',
  'var(--cat-lookalikes)': '#6C5B8E',
};

/**
 * Returns the clean site address for image attribution without any query
 * strings, hash routes, search history, or personal data.
 */
export function getCleanSiteAddress(): string {
  // The address printed on the image is the site's own, never the path the
  // visitor happened to open (an /index.html entry point, a local preview, a
  // deep link). It has to read the same for everyone who sees the image.
  return SITE_CONFIG.siteUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');
}

/**
 * Resolves a CSS variable or color string into a concrete hex/rgb color for Canvas.
 */
export function resolveCardAccentColor(colorOrVar?: string): string {
  if (!colorOrVar) return '#147A7E';
  const mapped = LIGHT_CATEGORY_COLORS[colorOrVar.trim()];
  if (mapped) return mapped;
  if (colorOrVar.startsWith('var(') && typeof document !== 'undefined') {
    const match = colorOrVar.match(/var\((--[^,)]+)/);
    if (match) {
      const resolved = getComputedStyle(document.documentElement)
        .getPropertyValue(match[1])
        .trim();
      if (resolved) return resolved;
    }
  }
  return colorOrVar.startsWith('var(') ? '#147A7E' : colorOrVar;
}

/**
 * Explicitly waits for the language's primary web font to load before
 * measuring or drawing on the canvas, with a timeout fallback for offline use.
 */
export async function ensureFontsLoaded(lang: LangCode): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  const stack = FONT_STACKS[lang] ?? FONT_STACKS.en;
  const primary = stack.split(',')[0]?.trim() || 'sans-serif';
  try {
    await Promise.race([
      Promise.allSettled([
        document.fonts.load(`400 28px ${primary}`),
        document.fonts.load(`700 38px ${primary}`),
        document.fonts.ready,
      ]),
      new Promise<void>((resolve) => setTimeout(resolve, 1500)),
    ]);
  } catch {
    // Proceed with fallback fonts in the explicit stack
  }
}

export interface TextMeasurer {
  measureText(text: string): { width: number };
}

/**
 * Wraps text into lines that fit within `maxWidth`, handling space-delimited
 * scripts (Arabic, Urdu, Latin, Devanagari) as well as unspaced CJK text.
 */
export function wrapText(
  measurer: TextMeasurer,
  text: string,
  maxWidth: number,
): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  const pushLongWord = (word: string) => {
    const chars = Array.from(word);
    let chunk = '';
    for (const ch of chars) {
      const next = chunk + ch;
      if (chunk && measurer.measureText(next).width > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = next;
      }
    }
    if (chunk) current = chunk;
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measurer.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = '';
    }

    if (measurer.measureText(word).width <= maxWidth) {
      current = word;
    } else {
      pushLongWord(word);
    }
  }

  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export async function renderAnswerCardBlob(
  input: ShareAnswerInput,
): Promise<Blob> {
  await ensureFontsLoaded(input.lang);

  const fontStack = FONT_STACKS[input.lang] ?? FONT_STACKS.en;
  const accent = resolveCardAccentColor(input.accentColor);
  const isRtl = input.dir === 'rtl';

  const WIDTH = 1080;
  const OUTER_PAD = 48;
  const CARD_X = OUTER_PAD;
  const CARD_Y = OUTER_PAD;
  const CARD_W = WIDTH - OUTER_PAD * 2; // 984
  const ACCENT_W = 10;
  const PAD_X = 56;
  const PAD_TOP = 54;
  const PAD_BOTTOM = 46;
  const CONTENT_W = CARD_W - PAD_X * 2 - ACCENT_W; // 862
  const BULLET_INDENT = 30;

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const font = (weight: number, size: number) => `${weight} ${size}px ${fontStack}`;

  // --- Measure pass ---
  ctx.font = font(700, 22);
  const badgeText = input.sectionName.trim();
  const badgeTextW = Math.min(ctx.measureText(badgeText).width, CONTENT_W - 36);
  const badgeW = badgeTextW + 36;
  const badgeH = 42;

  ctx.font = font(700, 38);
  const questionLines = wrapText(ctx, input.question, CONTENT_W);
  const questionLineH = 54;

  const CALLOUT_PAD = 22;
  const CALLOUT_LINE_H = 38;
  const CALLOUT_TITLE_H = 34;

  const wrappedBlocks: {
    type: 'paragraph' | 'bullet' | 'callout';
    lines: string[];
    tone?: AnswerBlockTone;
    title?: string;
  }[] = [];
  for (const block of input.answerBlocks) {
    const isBullet = block.type === 'bullet';
    const isCallout = block.type === 'callout';
    const size = isCallout ? 25 : isBullet ? 26 : 28;
    ctx.font = font(500, size);
    const maxW = isCallout
      ? CONTENT_W - CALLOUT_PAD * 2 - 6
      : isBullet
        ? CONTENT_W - BULLET_INDENT
        : CONTENT_W;
    const lines = wrapText(ctx, block.text, maxW);
    if (lines.length > 0) {
      wrappedBlocks.push({
        type: block.type,
        lines,
        tone: block.tone ?? 'note',
        title: block.title,
      });
    }
  }

  ctx.font = font(700, 24);
  const initW = ctx.measureText(input.initiativeName).width;
  ctx.font = font(500, 20);
  const siteW = ctx.measureText(input.siteAddress).width;
  const footerStacked = initW + siteW + 32 > CONTENT_W;
  const footerH = footerStacked ? 74 : 38;

  let bodyH = 0;
  bodyH += badgeH + 24;
  bodyH += questionLines.length * questionLineH + 24;
  bodyH += 24; // divider + gap

  wrappedBlocks.forEach((b, idx) => {
    if (b.type === 'callout') {
      bodyH += CALLOUT_PAD * 2 + (b.title ? CALLOUT_TITLE_H : 0) + b.lines.length * CALLOUT_LINE_H;
    } else {
      const lineH = b.type === 'bullet' ? 42 : 46;
      bodyH += b.lines.length * lineH;
    }
    if (idx < wrappedBlocks.length - 1) {
      const next = wrappedBlocks[idx + 1];
      bodyH += b.type === 'bullet' && next.type === 'bullet' ? 12 : 18;
    }
  });

  bodyH += 34; // gap before footer divider
  bodyH += 26; // divider + gap
  bodyH += footerH;

  ctx.font = font(500, 20);
  const noteLines = wrapText(ctx, input.disclaimer, CONTENT_W);
  const noteH = noteLines.length * 32 + 16;
  bodyH += noteH;

  const cardH = Math.max(540, PAD_TOP + bodyH + PAD_BOTTOM);
  const totalH = cardH + OUTER_PAD * 2;
  canvas.height = totalH;

  // --- Draw pass ---
  ctx.fillStyle = '#F4F8F7';
  ctx.fillRect(0, 0, WIDTH, totalH);

  // Subtle card shadow
  ctx.save();
  ctx.shadowColor = 'rgba(20, 90, 94, 0.10)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, CARD_X, CARD_Y, CARD_W, cardH, 28);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Card border
  drawRoundedRect(ctx, CARD_X, CARD_Y, CARD_W, cardH, 28);
  ctx.strokeStyle = '#D8E6E6';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Clip inside card for inline-start accent stripe
  ctx.save();
  drawRoundedRect(ctx, CARD_X, CARD_Y, CARD_W, cardH, 28);
  ctx.clip();
  ctx.fillStyle = accent;
  const stripeX = isRtl ? CARD_X + CARD_W - ACCENT_W : CARD_X;
  ctx.fillRect(stripeX, CARD_Y, ACCENT_W, cardH);
  ctx.restore();

  const startX = isRtl
    ? CARD_X + CARD_W - ACCENT_W - PAD_X
    : CARD_X + ACCENT_W + PAD_X;
  const endX = isRtl
    ? CARD_X + PAD_X
    : CARD_X + CARD_W - PAD_X;

  ctx.direction = input.dir;
  ctx.textBaseline = 'top';

  let cursorY = CARD_Y + PAD_TOP;

  // 1. Section badge
  const badgeX = isRtl ? startX - badgeW : startX;
  drawRoundedRect(ctx, badgeX, cursorY, badgeW, badgeH, 21);
  ctx.fillStyle = '#E6F4F3';
  ctx.fill();

  ctx.font = font(700, 22);
  ctx.fillStyle = accent;
  ctx.textAlign = isRtl ? 'right' : 'left';
  const badgeTextX = isRtl ? startX - 18 : startX + 18;
  ctx.fillText(badgeText, badgeTextX, cursorY + 9, CONTENT_W - 36);
  cursorY += badgeH + 24;

  // 2. Question / heading
  ctx.font = font(700, 38);
  ctx.fillStyle = '#15333C';
  ctx.textAlign = isRtl ? 'right' : 'left';
  for (const line of questionLines) {
    ctx.fillText(line, startX, cursorY);
    cursorY += questionLineH;
  }
  cursorY += 20;

  // 3. Divider under question
  ctx.fillStyle = '#E2EEEE';
  ctx.fillRect(
    isRtl ? endX : startX,
    cursorY,
    CONTENT_W,
    2,
  );
  cursorY += 26;

  // 4. Answer blocks
  wrappedBlocks.forEach((b, idx) => {
    const isBullet = b.type === 'bullet';
    const isCallout = b.type === 'callout';
    const size = isCallout ? 25 : isBullet ? 26 : 28;
    const lineH = isCallout ? CALLOUT_LINE_H : isBullet ? 42 : 46;

    if (isCallout) {
      const palette = CALLOUT_PALETTE[b.tone ?? 'note'] ?? CALLOUT_PALETTE.note;
      const boxH =
        CALLOUT_PAD * 2 + (b.title ? CALLOUT_TITLE_H : 0) + b.lines.length * lineH;
      const boxX = isRtl ? CARD_X + CARD_W - ACCENT_W - PAD_X - CONTENT_W : startX;

      drawRoundedRect(ctx, boxX, cursorY, CONTENT_W, boxH, 14);
      ctx.fillStyle = palette.bg;
      ctx.fill();

      // Inline-start border, same side as the card accent stripe.
      ctx.save();
      drawRoundedRect(ctx, boxX, cursorY, CONTENT_W, boxH, 14);
      ctx.clip();
      ctx.fillStyle = palette.border;
      ctx.fillRect(isRtl ? boxX + CONTENT_W - 6 : boxX, cursorY, 6, boxH);
      ctx.restore();

      const textX = isRtl
        ? boxX + CONTENT_W - CALLOUT_PAD
        : boxX + CALLOUT_PAD + 6;
      let innerY = cursorY + CALLOUT_PAD;

      if (b.title) {
        ctx.font = font(700, 24);
        ctx.fillStyle = palette.text;
        ctx.textAlign = isRtl ? 'right' : 'left';
        ctx.direction = input.dir;
        ctx.fillText(b.title, textX, innerY, CONTENT_W - CALLOUT_PAD * 2 - 6);
        innerY += CALLOUT_TITLE_H;
      }

      ctx.font = font(500, 25);
      ctx.fillStyle = palette.text;
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.direction = input.dir;
      for (const line of b.lines) {
        ctx.fillText(line, textX, innerY);
        innerY += lineH;
      }

      cursorY += boxH;
      if (idx < wrappedBlocks.length - 1) {
        const next = wrappedBlocks[idx + 1];
        cursorY += b.type === 'bullet' && next.type === 'bullet' ? 12 : 18;
      }
      return;
    }

    ctx.font = font(500, size);
    ctx.fillStyle = '#1E3F49';
    ctx.textAlign = isRtl ? 'right' : 'left';

    if (isBullet) {
      const dotX = isRtl ? startX - 8 : startX + 8;
      const dotY = cursorY + 18;
      ctx.save();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const textX = isBullet
      ? isRtl
        ? startX - BULLET_INDENT
        : startX + BULLET_INDENT
      : startX;

    for (const line of b.lines) {
      ctx.fillText(line, textX, cursorY);
      cursorY += lineH;
    }

    if (idx < wrappedBlocks.length - 1) {
      const next = wrappedBlocks[idx + 1];
      cursorY += isBullet && next.type === 'bullet' ? 12 : 18;
    }
  });

  // 5. Footer divider
  const footerDividerY = CARD_Y + cardH - PAD_BOTTOM - noteH - footerH - 22;
  ctx.fillStyle = '#D8E6E6';
  ctx.fillRect(isRtl ? endX : startX, footerDividerY, CONTENT_W, 2);

  // 6. Attribution footer
  const footerY = footerDividerY + 22;
  ctx.font = font(700, 24);
  ctx.fillStyle = '#147A7E';
  ctx.direction = input.dir;
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(input.initiativeName, startX, footerY);

  // Site address is always LTR
  ctx.font = font(500, 20);
  ctx.fillStyle = '#4C6B73';
  ctx.direction = 'ltr';
  if (footerStacked) {
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.fillText(input.siteAddress, startX, footerY + 38, CONTENT_W);
  } else {
    ctx.textAlign = isRtl ? 'left' : 'right';
    ctx.fillText(input.siteAddress, endX, footerY + 3, CONTENT_W - initW - 24);
  }

  // Medical disclaimer travels with the image
  ctx.font = font(500, 20);
  ctx.fillStyle = '#4C6B73';
  ctx.direction = input.dir;
  ctx.textAlign = isRtl ? 'right' : 'left';
  noteLines.forEach((line, i) => {
    ctx.fillText(line, startX, footerY + footerH + 16 + i * 32);
  });

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to encode PNG'));
    }, 'image/png');
  });
}

/**
 * Opens the system share sheet with the PNG. When that is unsupported or
 * refused (including an expired tap gesture or an in-app browser), returns an
 * object URL so the UI can show the image with share / save options.
 */
export async function shareOrDownloadImage(
  blob: Blob,
  filename: string,
): Promise<ShareImageOutcome> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    typeof File === 'function'
  ) {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        // No title or text: the image alone is sent, so the topic is not repeated.
        await navigator.share({ files: [file] });
        return { method: 'share' };
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { method: 'share' };
      }
    }
  }
  return { method: 'fallback', objectUrl: URL.createObjectURL(blob) };
}
