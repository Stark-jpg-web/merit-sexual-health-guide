/**
 * Telegram booking confirmation (OTP).
 *
 * The site is static, so the request goes to the Google Apps Script web app in
 * docs/booking-apps-script.gs: it stores the booking, and the Merit bot sends
 * a 6-digit code inside the person's own Telegram chat. Typing that code here
 * confirms the booking.
 *
 * A bot cannot open a conversation, so the person must press Start on the
 * bot first; the deep link below carries the booking id in its `start`
 * payload, which is how the bot knows which booking the code belongs to.
 */
import { BOOKING_ENDPOINT, TELEGRAM_BOT_USERNAME } from '../config/booking';

export interface TelegramBookingPayload {
  name: string;
  age: string;
  contactMethod: string;
  contact: string;
  services: string[];
  date: string;
  time: string;
  date2?: string;
  time2?: string;
  language: string;
}

export type StartResult =
  | { ok: true; id: string; deepLink: string }
  | { ok: false; error: string };

export type VerifyResult =
  | { ok: true; reference: string; already: boolean }
  | { ok: false; error: string };

export const CODE_LENGTH = 6;

export function isValidCode(code: string): boolean {
  return new RegExp(`^\\d{${CODE_LENGTH}}$`).test((code || '').trim());
}

export function telegramDeepLink(username: string, id: string): string {
  const handle = (username || '').trim().replace(/^@/, '');
  return `https://t.me/${handle}?start=${encodeURIComponent(id)}`;
}

/** Reads the `start` reply, falling back to a locally built deep link. */
export function parseStart(data: unknown): StartResult {
  const body = (data ?? {}) as { ok?: boolean; id?: unknown; deep_link?: unknown; error?: unknown };
  const id = typeof body.id === 'string' ? body.id : '';
  if (body.ok !== true || !id) {
    return { ok: false, error: typeof body.error === 'string' ? body.error : 'failed' };
  }
  const link = typeof body.deep_link === 'string' && body.deep_link.startsWith('https://t.me/')
    ? body.deep_link
    : telegramDeepLink(TELEGRAM_BOT_USERNAME, id);
  return { ok: true, id, deepLink: link };
}

export function parseVerify(data: unknown): VerifyResult {
  const body = (data ?? {}) as { ok?: boolean; reference?: unknown; already?: unknown; error?: unknown };
  if (body.ok !== true) {
    return { ok: false, error: typeof body.error === 'string' ? body.error : 'failed' };
  }
  return {
    ok: true,
    reference: typeof body.reference === 'string' ? body.reference : '',
    already: body.already === true,
  };
}

/**
 * Posts JSON as text/plain: Apps Script answers a cross-origin POST only for a
 * simple request, so a JSON content type would be blocked by the preflight.
 */
async function post(endpoint: string, body: unknown): Promise<unknown> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    redirect: 'follow',
  });
  if (!response.ok) throw new Error(`http_${response.status}`);
  return response.json();
}

export async function startTelegramConfirmation(
  payload: TelegramBookingPayload,
  endpoint: string = BOOKING_ENDPOINT,
): Promise<StartResult> {
  if (!endpoint) return { ok: false, error: 'not_configured' };
  return parseStart(await post(endpoint, { action: 'start', ...payload }));
}

export async function verifyTelegramCode(
  id: string,
  code: string,
  endpoint: string = BOOKING_ENDPOINT,
): Promise<VerifyResult> {
  if (!endpoint) return { ok: false, error: 'not_configured' };
  if (!id || !isValidCode(code)) return { ok: false, error: 'invalid' };
  return parseVerify(await post(endpoint, { action: 'verify', id, code: code.trim() }));
}
