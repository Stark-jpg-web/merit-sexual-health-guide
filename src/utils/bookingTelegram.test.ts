import { describe, expect, it } from 'vitest';
import {
  isValidCode,
  parseStart,
  parseVerify,
  telegramDeepLink,
} from './bookingTelegram';

describe('telegram booking confirmation', () => {
  it('builds a start deep link without a duplicate @', () => {
    expect(telegramDeepLink('merit_booking_bot', 'abc123')).toBe(
      'https://t.me/merit_booking_bot?start=abc123',
    );
    expect(telegramDeepLink('@merit_booking_bot', 'abc123')).toBe(
      'https://t.me/merit_booking_bot?start=abc123',
    );
  });

  it('encodes ids that are not url safe', () => {
    expect(telegramDeepLink('bot', 'a b/c')).toBe('https://t.me/bot?start=a%20b%2Fc');
  });

  it('accepts only six digits as a code', () => {
    expect(isValidCode('123456')).toBe(true);
    expect(isValidCode(' 123456 ')).toBe(true);
    expect(isValidCode('12345')).toBe(false);
    expect(isValidCode('1234567')).toBe(false);
    expect(isValidCode('12a456')).toBe(false);
    expect(isValidCode('')).toBe(false);
  });

  it('reads a successful start reply', () => {
    expect(parseStart({ ok: true, id: 'abc123', deep_link: 'https://t.me/bot?start=abc123' }))
      .toEqual({ ok: true, id: 'abc123', deepLink: 'https://t.me/bot?start=abc123' });
  });

  it('keeps the booking id when the server omits the link', () => {
    const result = parseStart({ ok: true, id: 'abc123' });
    expect(result.ok && result.id).toBe('abc123');
    expect(result.ok && result.deepLink.endsWith('?start=abc123')).toBe(true);
  });

  it('reports a failed start without inventing an id', () => {
    expect(parseStart({ ok: false, error: 'not_configured' }))
      .toEqual({ ok: false, error: 'not_configured' });
    expect(parseStart(null)).toEqual({ ok: false, error: 'failed' });
    expect(parseStart({ ok: true })).toEqual({ ok: false, error: 'failed' });
  });

  it('reads a verified booking and an already confirmed one', () => {
    expect(parseVerify({ ok: true, reference: 'abc123' }))
      .toEqual({ ok: true, reference: 'abc123', already: false });
    expect(parseVerify({ ok: true, reference: 'abc123', already: true }))
      .toEqual({ ok: true, reference: 'abc123', already: true });
  });

  it('passes the server error through so the page can explain it', () => {
    expect(parseVerify({ ok: false, error: 'expired' })).toEqual({ ok: false, error: 'expired' });
    expect(parseVerify(undefined)).toEqual({ ok: false, error: 'failed' });
  });
});
