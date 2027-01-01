import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import {
  CODE_LENGTH,
  isValidCode,
  startTelegramConfirmation,
  verifyTelegramCode,
  type TelegramBookingPayload,
} from '../../utils/bookingTelegram';

type Phase = 'starting' | 'ready' | 'failed' | 'verifying' | 'done';

/**
 * The Merit bot sends a code to the visitor's Telegram account after Start.
 * This is the primary confirmation for Telegram bookings and remains an
 * optional confirmation after a WhatsApp handoff.
 */
export default function TelegramConfirm({ payload }: { payload: TelegramBookingPayload }) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>('starting');
  const [bookingId, setBookingId] = useState('');
  const [deepLink, setDeepLink] = useState('');
  const [code, setCode] = useState('');
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const request = useRef<{payload:TelegramBookingPayload;promise:ReturnType<typeof startTelegramConfirmation>} | null>(null);
  const [attempt,setAttempt]=useState(0);

  useEffect(() => {
    // StrictMode replays effects. Reuse the request, but subscribe again so
    // the replayed effect can update the UI after the first cleanup.
    if(!request.current || request.current.payload!==payload){
      request.current={payload,promise:startTelegramConfirmation(payload)};
    }
    let alive = true;
    request.current.promise
      .then((result) => {
        if (!alive) return;
        if (result.ok) {
          setBookingId(result.id);
          setDeepLink(result.deepLink);
          setPhase('ready');
        } else {
          setPhase('failed');
        }
      })
      .catch(() => {
        if (alive) setPhase('failed');
      });
    return () => {
      alive = false;
    };
  }, [payload,attempt]);

  const verify = async () => {
    if (!isValidCode(code) || phase === 'verifying') return;
    setPhase('verifying');
    setError('');
    try {
      const result = await verifyTelegramCode(bookingId, code);
      if (result.ok) {
        setReference(result.reference);
        setPhase('done');
        return;
      }
      setError(t('booking.tgCodeError', 'الكود مش صح أو انتهت صلاحيته. راجع رسالة تليجرام وجرب تاني.'));
      setPhase('ready');
    } catch {
      setError(t('booking.tgStartFail', 'مش قادرين نبدأ التأكيد دلوقتي. جرّب تاني، أو كمّل على واتساب زي العادي.'));
      setPhase('ready');
    }
  };

  const field =
    'w-full rounded-xl border border-border bg-surface px-3.5 py-3.5 text-base text-text outline-none focus:border-primary';

  return (
    <div className="rounded-2xl border border-border bg-surface-muted p-5 space-y-4">
      <p className="m-0 flex items-center gap-2 font-bold text-text">
        <Send className="w-5 h-5 text-primary" aria-hidden="true" />
        <span>{t('booking.tgTitle', 'تأكيد الحجز على تليجرام')}</span>
      </p>

      {phase === 'starting' && (
        <p role="status" className="m-0 flex items-center gap-2 text-sm text-text-muted">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>{t('booking.tgPreparing', 'بنجهز التأكيد…')}</span>
        </p>
      )}

      {phase === 'failed' && (
        <div className="space-y-2">
          <p role="alert" className="m-0 text-sm font-bold text-note-text">
            {t('booking.tgStartFail', 'مش قادرين نبدأ التأكيد دلوقتي. جرّب تاني، أو كمّل على واتساب زي العادي.')}
          </p>
          <button type="button" onClick={()=>{request.current=null;setPhase('starting');setAttempt(n=>n+1);}} className="min-h-11 rounded-xl border border-primary px-4 py-2 font-bold text-text">{t('booking.tgRetry','حاول تاني')}</button>
          <p className="m-0 text-xs leading-relaxed text-text-muted">
            {t('booking.tgSkip', 'لو مش عارف تفتح تليجرام، مش مشكلة — ابعتلنا على واتساب زي العادي.')}
          </p>
        </div>
      )}

      {(phase === 'ready' || phase === 'verifying') && (
        <>
          <p className="m-0 text-sm leading-relaxed text-text-muted">
            {t('booking.tgIntro', 'افتح بوت ميريت ودوس Start. هيبعت لك كود من 6 أرقام في حسابك على تليجرام. ارجع اكتبه هنا لتأكيد الحجز.')}
          </p>
          <a
            href={deepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-primary-ink"
          >
            <Send className="w-5 h-5" aria-hidden="true" />
            {t('booking.tgOpen', '1. افتح تليجرام ودوس Start')}
          </a>
          <div className="space-y-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-text">
                {t('booking.tgCodeLabel', '2. اكتب الكود اللي وصلك')}
              </span>
              <input
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, CODE_LENGTH))}
                dir="ltr"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder={'123456'}
                maxLength={CODE_LENGTH}
                className={`${field} tracking-[0.4em] text-center`}
                aria-invalid={!!error}
              />
            </label>
            {error && (
              <p role="alert" className="m-0 text-sm font-bold text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={verify}
              disabled={!isValidCode(code) || phase === 'verifying'}
              aria-disabled={!isValidCode(code) || phase === 'verifying'}
              className="inline-flex items-center gap-2 rounded-xl border border-primary bg-surface px-4 py-3 font-bold text-text disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {phase === 'verifying' && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              {phase === 'verifying'
                ? t('booking.tgVerifying', 'بنأكد…')
                : t('booking.tgVerify', 'أكد الحجز')}
            </button>
          </div>
          <p className="m-0 text-xs leading-relaxed text-text-muted">
            {t('booking.tgSkip', 'لو مش عارف تفتح تليجرام، مش مشكلة — ابعتلنا على واتساب زي العادي.')}
          </p>
        </>
      )}

      {phase === 'done' && (
        <div role="status" className="space-y-2">
          <p className="m-0 flex items-center gap-2 font-bold text-safe-text">
            <Check className="w-5 h-5" aria-hidden="true" />
            <span>{t('booking.tgDone', 'تم تأكيد حجزك على تليجرام ✅')}</span>
          </p>
          {reference && (
            <p className="m-0 text-sm text-text-muted">
              {t('booking.tgRef', 'رقم الحجز')}: <bdi dir="ltr" className="font-bold text-text">{reference}</bdi>
            </p>
          )}
        </div>
      )}

      {phase !== 'done' && (
        <p className="m-0 text-xs leading-relaxed text-text-muted">
          {t('booking.tgPrivacy', 'بيانات الحجز بتتخزن في حساب ميريت على جوجل عشان الفريق يتابع، ومش بتظهر لحد تاني.')}
        </p>
      )}
    </div>
  );
}
