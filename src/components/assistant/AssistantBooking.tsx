import { FormEvent, useState } from 'react';
import { Copy } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { BOOKING_ENDPOINT } from '../../config/booking';
import { validateBooking, normalizePhone, todayIso, maxIso } from '../../pages/BookingPage';
import { buildWhatsappUrl } from '../../utils/whatsapp';

/** In-chat booking, same simple shape/backend as /booking: WhatsApp number + day + time only.
 *  No name/service/health detail, no simulated success, PII never logged to assistant sheet. */
export default function AssistantBooking() {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ phone: '', date: '', time: '' });
  const [state, setState] = useState<'idle'|'sending'|'done'|'fallback'|'unavailable'|'error'>('idle');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<Record<string,string>>({});
  const field = 'w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-base text-text outline-none focus:border-primary';
  const set = (k: string) => (e: any) => setForm(f => ({ ...f, [k]: e.target.value }));
  const valid = () => { const e = validateBooking(form); return step === 0 ? !e.date && !e.time : !e.phone; };
  const next = () => valid() ? (setErrors({}), setStep(s => Math.min(2, s + 1))) : setErrors(validateBooking(form));
  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validateBooking(form); setErrors(errs);
    if (Object.keys(errs).length) return;
    if (!BOOKING_ENDPOINT.startsWith('https://')) { setState('fallback'); return; }
    setState('sending');
    try {
      const res = await fetch(BOOKING_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ action: 'book', ...form, phone: normalizePhone(form.phone), language: lang }) });
      const data = await res.json().catch(() => null);
      if (data?.ok) { setReference(typeof data.reference === 'string' ? data.reference : ''); setState('done'); }
      else setState(data?.error === 'unavailable' ? 'unavailable' : 'error');
    } catch { setState('error'); }
  }
  if (state === 'done') return (
    <div role="status" className="rounded-2xl border border-note-border bg-note-bg p-4 text-center space-y-3">
      <p className="font-bold m-0">{t('booking.confirmed','اتأكد الحجز. خلي المرجع خاص بيك.')}</p>
      {reference && <>
        <p className="text-xl font-black tracking-widest m-0" dir="ltr">{reference}</p>
        <button type="button" onClick={() => navigator.clipboard?.writeText(reference)} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 font-bold text-sm">
          <Copy className="w-4 h-4" aria-hidden="true" />{t('booking.copy','انسخ المرجع')}</button>
      </>}
    </div>);
  const err = (k: string) => errors[k] ? <span role="alert" className="text-sm text-red-600 dark:text-red-400">{t('booking.error','راجع الخانة دي من فضلك.')}</span> : null;
  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-border bg-surface p-4 space-y-3" aria-label={t('booking.title','حجز معاد')}>
      <p className="font-bold m-0">{t('booking.title','حجز معاد')}</p>
      <p className="text-sm text-text-muted m-0">{t('booking.intro','اختار يوم ووقت يناسبك وسيب رقم واتساب. فريق ميريت هيكمل معاك على واتساب لتأكيد المعاد. مش محتاج تكتب اسمك.')}</p>
      {step === 0 && <>
        <label className="block space-y-1"><span className="text-sm font-bold">{t('booking.date','اليوم')}</span>
          <input type="date" min={todayIso()} max={maxIso()} value={form.date} onChange={set('date')} className={field} />{err('date')}</label>
        <label className="block space-y-1"><span className="text-sm font-bold">{t('booking.time','المعاد')}</span>
          <input type="time" min="08:00" max="21:59" value={form.time} onChange={set('time')} className={field} />{err('time')}</label>
      </>}
      {step === 1 && <label className="block space-y-1"><span className="text-sm font-bold">{t('booking.phone','رقم واتساب')}</span>
        <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={field} />{err('phone')}</label>}
      {step === 2 && <dl className="space-y-1.5 text-sm m-0">
        {[[t('booking.date','اليوم'),form.date],[t('booking.time','المعاد'),form.time],[t('booking.phone','رقم واتساب'),form.phone]]
          .map(([k,v]) => <div key={k} className="flex justify-between gap-3 border-b border-border pb-1.5"><dt className="text-text-muted">{k}</dt><dd className="font-bold m-0">{v}</dd></div>)}
      </dl>}
      <p className="text-xs text-text-muted m-0">{t('booking.privacy','طلبك بيروح لجدول حجز ميريت الخاص، ومفيش حاجة بتتخزن على الموقع.')}</p>
      {state==='unavailable' && <p role="alert" className="font-bold text-red-600 dark:text-red-400 m-0">{t('booking.unavailable','المعاد ده محجوز. اختار وقت تاني.')}</p>}
      {state==='error' && <p role="alert" className="font-bold text-red-600 dark:text-red-400 m-0">{t('booking.error','راجع الخانة دي من فضلك.')}</p>}
      {state==='fallback' && <p role="alert" className="text-sm font-bold m-0">{t('booking.fallback','الحجز الإلكتروني لسه مش متفعل، ابعتلنا على واتساب وهنسجلك.')}{' '}
        <a className="underline text-primary" target="_blank" rel="noopener noreferrer" href={buildWhatsappUrl(`${t('booking.title','حجز معاد')} — ${form.date} ${form.time}`)}>WhatsApp</a></p>}
      <div className="flex gap-2">
        {step > 0 && <button type="button" onClick={() => setStep(s=>s-1)} className="rounded-xl border border-border px-4 py-2.5 font-bold">{t('booking.back','رجوع')}</button>}
        {step < 2
          ? <button type="button" onClick={next} className="flex-1 rounded-xl bg-primary text-primary-ink px-4 py-2.5 font-bold">{t('booking.next','التالي')}</button>
          : <button type="submit" disabled={state==='sending'} aria-busy={state==='sending'} className="flex-1 rounded-xl bg-primary text-primary-ink px-4 py-2.5 font-bold disabled:opacity-70">
              {state==='sending' ? t('booking.sending','بيتسجل…') : t('booking.confirm','تأكيد الحجز')}</button>}
      </div>
    </form>);
}
