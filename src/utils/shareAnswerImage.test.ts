import { afterEach, describe, expect, it, vi } from 'vitest';
import { LANGUAGES } from '../i18n/languages';
import {
  FONT_STACKS,
  getCleanSiteAddress,
  shareOrDownloadImage,
  wrapText,
  type TextMeasurer,
} from './shareAnswerImage';

const charWidthMeasurer: TextMeasurer = {
  measureText: (text: string) => ({ width: Array.from(text).length * 10 }),
};

describe('wrapText', () => {
  it('returns an empty array for empty or whitespace-only text', () => {
    expect(wrapText(charWidthMeasurer, '', 200)).toEqual([]);
    expect(wrapText(charWidthMeasurer, '   \n\t  ', 200)).toEqual([]);
  });

  it('wraps Arabic text on word boundaries within maxWidth', () => {
    const ar = 'فترة النافذة هي الوقت بين التعرض للفيروس ووقت اكتشاف العدوى';
    const lines = wrapText(charWidthMeasurer, ar, 220);
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) {
      expect(charWidthMeasurer.measureText(line).width).toBeLessThanOrEqual(220);
    }
    expect(lines.join(' ')).toBe(ar);
  });

  it('wraps Urdu text on word boundaries within maxWidth', () => {
    const ur = 'یہ گائیڈ صرف ابتدائی صحت کی تعلیم کے لیے ہے اور ڈاکٹر کا متبادل نہیں ہے';
    const lines = wrapText(charWidthMeasurer, ur, 240);
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) {
      expect(charWidthMeasurer.measureText(line).width).toBeLessThanOrEqual(240);
    }
    expect(lines.join(' ')).toBe(ur);
  });

  it('wraps unspaced CJK text character-by-character within maxWidth', () => {
    const zh = '窗口期是指从暴露于病毒到特定检测能够发现感染之间的时间段';
    const lines = wrapText(charWidthMeasurer, zh, 100);
    expect(lines.length).toBeGreaterThan(2);
    for (const line of lines) {
      expect(charWidthMeasurer.measureText(line).width).toBeLessThanOrEqual(100);
    }
    expect(lines.join('')).toBe(zh);
  });
});

describe('FONT_STACKS', () => {
  it('defines an explicit font stack for every UI language', () => {
    for (const lang of LANGUAGES) {
      expect(FONT_STACKS[lang.code]).toBeTruthy();
    }
  });
});

describe('getCleanSiteAddress', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('strips query strings, hash fragments, and protocol', () => {
    vi.stubGlobal('window', {
      location: {
        origin: 'https://merithealth-eg.github.io',
        pathname: '/merit-sexual-health-guide/',
        search: '?q=hiv+symptoms&user=123',
        hash: '#/guide/hiv?search=pep',
      },
    });
    const addr = getCleanSiteAddress();
    expect(addr).toBe('merithealth-eg.github.io/merit-sexual-health-guide');
    expect(addr).not.toContain('?');
    expect(addr).not.toContain('#');
    expect(addr).not.toContain('hiv+symptoms');
    expect(addr).not.toContain('user=123');
  });
});

describe('shareOrDownloadImage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('uses Web Share API with a File when supported', async () => {
    const shareMock = vi.fn().mockResolvedValue(undefined);
    const canShareMock = vi.fn().mockReturnValue(true);
    vi.stubGlobal('navigator', {
      share: shareMock,
      canShare: canShareMock,
    });
    vi.stubGlobal(
      'File',
      class MockFile {
        name: string;
        type: string;
        constructor(_parts: BlobPart[], name: string, opts: FilePropertyBag) {
          this.name = name;
          this.type = opts.type ?? '';
        }
      },
    );

    const blob = new Blob(['png'], { type: 'image/png' });
    const outcome = await shareOrDownloadImage(blob, 'merit-info.png');

    expect(outcome).toEqual({ method: 'share' });
    expect(canShareMock).toHaveBeenCalledTimes(1);
    expect(shareMock).toHaveBeenCalledTimes(1);
  });

  it('does not fall back to download when user cancels Web Share (AbortError)', async () => {
    const abortErr = new Error('Cancelled');
    abortErr.name = 'AbortError';
    vi.stubGlobal('navigator', {
      share: vi.fn().mockRejectedValue(abortErr),
      canShare: vi.fn().mockReturnValue(true),
    });
    vi.stubGlobal(
      'File',
      class MockFile {
        constructor() {}
      },
    );

    const blob = new Blob(['png'], { type: 'image/png' });
    const outcome = await shareOrDownloadImage(blob, 'merit-info.png');
    expect(outcome).toEqual({ method: 'share' });
  });

  it('falls back to image modal when Web Share is unavailable', async () => {
    vi.stubGlobal('navigator', {});
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn().mockReturnValue('blob:mock-url'),
      revokeObjectURL: vi.fn(),
    });

    const blob = new Blob(['png'], { type: 'image/png' });
    const outcome = await shareOrDownloadImage(blob, 'merit-info.png');

    expect(outcome).toEqual({ method: 'fallback', objectUrl: 'blob:mock-url' });
  });
});
