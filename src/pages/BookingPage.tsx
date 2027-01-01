import { FormEvent, useState } from 'react';
import { CalendarCheck, Check, MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { TELEGRAM_CONFIRM_READY } from '../config/booking';
import TelegramConfirm from '../components/booking/TelegramConfirm';
import type { TelegramBookingPayload } from '../utils/bookingTelegram';

export type ContactMethod = 'whatsapp' | 'telegram' | 'signal';
export interface BookingValues {
  name: string; age: string; contactMethod: ContactMethod; countryCode: string; contact: string;
  services: number[]; date: string; time: string; date2: string; time2: string; comeTwice: boolean;
  // legacy aliases kept for assistant/tests
  phone?: string;
}
export const emptyBooking: BookingValues = { name:'', age:'', contactMethod:'whatsapp', countryCode:'+20', contact:'', services:[], date:'', time:'', date2:'', time2:'', comeTwice:false };
const DAYS_AHEAD = 60;
const WORKING = [0,1,2,3,4]; // Sunday-Thursday
export const WORKING_DAYS = WORKING;
/** Days each service runs (0=Sunday). Daily services = all working days. */
export const SERVICE_DAYS: Record<number, number[]> = {
  0: WORKING,        // PEP daily
  1: [3],            // PrEP Wednesday
  2: WORKING, 3: WORKING, 4: WORKING, 5: WORKING, 6: WORKING,
  7: [0],            // dermatology Sunday
  8: [1],            // internal Monday
  9: [2,4],          // psych Tue/Thu
  10: WORKING,       // lab discount
};
function isoDay(d: Date): string { return `${d.getFullYear()}-${`${d.getMonth()+1}`.padStart(2,'0')}-${`${d.getDate()}`.padStart(2,'0')}`; }
export function todayIso(today = new Date()): string { return isoDay(today); }
export function maxIso(today = new Date()): string { const d=new Date(today.getTime()); d.setDate(d.getDate()+DAYS_AHEAD); return isoDay(d); }
export function normalizePhone(raw: string): string {
  const c=(raw||'').replace(/[^\d+]/g,''); if(!c) return '';
  if(c.startsWith('+')) return c; if(c.startsWith('00')) return `+${c.slice(2)}`;
  if(c.startsWith('0')) return `+20${c.slice(1)}`; if(c.startsWith('20')) return `+${c}`; return c;
}
/** Dialling codes offered beside the contact number (Egypt first). */
export const COUNTRY_CODES: { code: string; label: string }[] = [
  { code:'+20', label:'مصر' }, { code:'+966', label:'السعودية' }, { code:'+971', label:'الإمارات' },
  { code:'+965', label:'الكويت' }, { code:'+974', label:'قطر' }, { code:'+973', label:'البحرين' },
  { code:'+968', label:'عُمان' }, { code:'+962', label:'الأردن' }, { code:'+970', label:'فلسطين' },
  { code:'+961', label:'لبنان' }, { code:'+963', label:'سوريا' }, { code:'+964', label:'العراق' },
  { code:'+967', label:'اليمن' }, { code:'+218', label:'ليبيا' }, { code:'+249', label:'السودان' },
  { code:'+212', label:'المغرب' }, { code:'+213', label:'الجزائر' }, { code:'+216', label:'تونس' },
  { code:'+90', label:'تركيا' }, { code:'+44', label:'بريطانيا' }, { code:'+1', label:'أمريكا / كندا' },
  { code:'+49', label:'ألمانيا' }, { code:'+33', label:'فرنسا' }, { code:'+39', label:'إيطاليا' },
  { code:'+34', label:'إسبانيا' }, { code:'+31', label:'هولندا' },
];
/**
 * '' when the number is fine, 'international' when it looks international but
 * does not match the chosen dialling code («دا لو رقم دولي اختار المفتاح»),
 * 'phone' when it is simply not a correct number.
 */
export function validatePhone(raw: string, countryCode = '+20', method: ContactMethod = 'whatsapp'): '' | 'international' | 'phone' {
  const contact = (raw || '').trim();
  if (method === 'telegram' && /^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(contact)) return '';
  const cleaned = contact.replace(/[\s()-]/g, '');
  const code = (countryCode || '+20').replace(/\D/g, '');
  if (!cleaned || !/^\+?\d+$/.test(cleaned)) return 'phone';
  if (cleaned.startsWith('+') || cleaned.startsWith('00')) {
    const intl = cleaned.replace(/^\+/, '').replace(/^00/, '');
    if (!intl.startsWith(code)) return 'international';
    const national = intl.slice(code.length).replace(/^0/, '');
    return national.length >= 6 && intl.length <= 15 && (code !== '20' || /^1[0125]\d{8}$/.test(national)) ? '' : 'phone';
  }
  const digits = cleaned;
  // Written with a country code but no + / 00: looks international.
  if (!digits.startsWith('0') && digits.length > 10 && COUNTRY_CODES.some((c) => digits.startsWith(c.code.slice(1)) && digits.length - c.code.length + 1 >= 9)) return 'international';
  if (code === '20') return /^01[0125]\d{8}$/.test(digits) ? '' : 'phone';
  const national = digits.replace(/^0/, '');
  return national.length >= 6 && national.length <= 12 ? '' : 'phone';
}
/** Contact as written in the WhatsApp message, with its dialling code. */
export function displayContact(v: Pick<BookingValues,'contact'|'countryCode'|'contactMethod'>): string {
  const contact = (v.contact || '').trim();
  if (v.contactMethod === 'telegram' && /^@?[A-Za-z]/.test(contact)) return contact.startsWith('@') ? contact : `@${contact}`;
  const cleaned = contact.replace(/[\s()-]/g, '');
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.startsWith('00')) return `+${cleaned.slice(2)}`;
  return `${v.countryCode || '+20'}${cleaned.replace(/^0/, '')}`;
}
export function weekdayOf(date: string): number { return new Date(`${date}T12:00:00`).getDay(); }
export function isWorkingDay(date: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && WORKING.includes(weekdayOf(date)); }
/** Services conflict when no single working day covers all of them. */
export function servicesConflict(services: number[]): boolean {
  if (services.length < 2) return false;
  return !WORKING.some((d) => services.every((s) => (SERVICE_DAYS[s] ?? WORKING).includes(d)));
}
/** Weekdays on which every selected service can be done in one visit. */
export function serviceWeekdays(services: number[]): number[] {
  if (!services.length) return [...WORKING];
  return WORKING.filter((d) => services.every((x) => (SERVICE_DAYS[x] ?? WORKING).includes(d)));
}
/** Weekdays selectable for a visit: all services together, or (two visits) any of them. */
export function visitWeekdays(services: number[], comeTwice = false): number[] {
  if (!services.length) return [...WORKING];
  return comeTwice
    ? WORKING.filter((d) => services.some((x) => (SERVICE_DAYS[x] ?? WORKING).includes(d)))
    : serviceWeekdays(services);
}
export function isBookingDateAvailable(date: string, services: number[], comeTwice = false, today = new Date()): boolean {
  return dateOk(date, today) && visitWeekdays(services, comeTwice).includes(weekdayOf(date));
}
/** Calendar cells from the Sunday of the current week, `count` days. */
export function calendarDates(today = new Date(), count = 35): string[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
  return Array.from({length: count}, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return isoDay(d); });
}
function dateOk(date:string, today:Date){ return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && date>=todayIso(today) && date<=maxIso(today) && isWorkingDay(date); }
function timeOk(time:string){ return /^([01]\d|2[0-3]):[0-5]\d$/.test(time||'') && time>='08:00' && time<='21:59'; }
export function validateBooking(v: Partial<BookingValues> & {phone?:string}, today = new Date()): Record<string,string> {
  const errors: Record<string,string> = {};
  if (v.name !== undefined && v.name.trim().length < 2) errors.name='name';
  if (v.age !== undefined) { const a=Number(v.age); if(!/^\d{1,3}$/.test(v.age||'') || a<10 || a>120) errors.age='age'; }
  const contact = (v.contact ?? v.phone ?? '').trim();
  const phoneError = validatePhone(contact, v.countryCode || '+20', v.contactMethod || 'whatsapp');
  if (phoneError) errors.contact = phoneError;
  if (v.services !== undefined && v.services.length===0) errors.services='services';
  if (!dateOk(v.date||'', today)) errors.date='date';
  else if (v.services?.length && !(v.comeTwice
      ? v.services.some((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date!)))
      : v.services.every((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date!))))) errors.date='closed';
  if (!timeOk(v.time||'')) errors.time='time';
  if (v.comeTwice) {
    if (!dateOk(v.date2||'', today)) errors.date2='date';
    else if (v.services?.length && (!v.services.some((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date2!)))
      || !v.services.every((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date||'')) || (SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date2!))))) errors.date2='closed';
    if (!timeOk(v.time2||'')) errors.time2='time';
  }
  return errors;
}


const LOCALES: Record<string,string> = { ar:'ar-EG', en:'en-GB', fr:'fr-FR', es:'es-ES', de:'de-DE', tr:'tr-TR', sw:'sw-KE', ur:'ur-PK', zh:'zh-CN', hi:'hi-IN' };
export function weekdayName(day: number, lang: string, style: 'long'|'short' = 'long'): string {
  // 2027-01-03 is a Sunday.
  return new Intl.DateTimeFormat(LOCALES[lang] ?? 'en-GB', { weekday: style }).format(new Date(2027, 0, 3 + day));
}
function fullDate(date: string, lang: string): string {
  return new Intl.DateTimeFormat(LOCALES[lang] ?? 'en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date(`${date}T12:00:00`));
}

/** Merit's own week: working days, and which selected services run on each.
 *  A day is highlighted only when every selected service is available that
 *  day; days with only some of them, days off, and unavailable days are shaded. */
export function ServiceWeekCalendar({ services, serviceName }: { services: number[]; serviceName: (i:number)=>string }) {
  const { t, lang } = useI18n();
  return (
    <div className="space-y-2">
      <p className="m-0 text-sm font-bold">{t('booking.calendar','كالندر ميريت — أيام الشغل')} <span className="font-normal text-text-muted">({t('booking.workingDays','أيام الشغل: من الأحد للخميس.')})</span></p>
      <p className="m-0 text-xs leading-relaxed text-text-muted">{services.length
        ? t('booking.calendarHint','اليوم المظلّل بالأخضر هو اللي الخدمة اللي اخترتها متوفرة فيه. باقي الأيام مظلّلة ومش متاحة للخدمة دي.')
        : t('booking.chooseServiceDays','اختار خدمة وهنظلّل لك الأيام اللي هي متوفرة فيها بس.')}</p>
      <div className="grid grid-cols-7 gap-1.5" role="list" aria-label={t('booking.calendar','كالندر ميريت — أيام الشغل')}>
        {[0,1,2,3,4,5,6].map((d) => {
          const off = !WORKING.includes(d);
          const here = services.filter((x) => (SERVICE_DAYS[x] ?? WORKING).includes(d));
          const all = services.length > 0 && here.length === services.length;
          const some = services.length > 0 && here.length > 0 && !all;
          const state = off ? t('booking.dayOff','إجازة — مش شغالين')
            : !services.length ? t('booking.available','يوم شغل')
            : all ? t('booking.allServices','كل الخدمات المختارة متوفرة')
            : some ? `${t('booking.someServices','بعض الخدمات بس')}: ${here.map(serviceName).join('، ')}`
            : t('booking.serviceUnavailable','الخدمة مش متوفرة في اليوم ده');
          return (
            <div key={d} role="listitem" aria-label={`${weekdayName(d, lang)} — ${state}`} title={state}
              className={`rounded-lg border px-1 py-2 text-center text-xs font-bold ${all || (!services.length && !off)
                ? 'border-primary bg-accent-soft text-text'
                : some ? 'border-note-border bg-note-bg text-note-text'
                : 'border-border bg-surface-muted text-text-muted opacity-60'}`}>
              <span className="block truncate">{weekdayName(d, lang, 'short')}</span>
              <span className="block mt-1 text-[11px] font-normal leading-tight">{off ? t('booking.dayOffShort','إجازة') : services.length ? (here.length ? here.map((x)=>x+1).join('، ') : '—') : '✓'}</span>
            </div>);
        })}
      </div>
      {services.length > 0 && <ul className="m-0 p-0 list-none space-y-1 text-xs text-text-muted">
        {services.map((x) => <li key={x}>{x+1}. {serviceName(x)} — {(SERVICE_DAYS[x] ?? WORKING).map((d)=>weekdayName(d, lang)).join('، ')}</li>)}
      </ul>}
    </div>
  );
}

/** Why two visits: the chosen services do not run on a shared day. */
export function ConflictExplanation({ services, serviceName }: { services: number[]; serviceName: (i:number)=>string }) {
  const { t, lang } = useI18n();
  return (
    <div className="space-y-2">
      <p className="m-0 text-sm leading-relaxed text-note-text">{t('booking.conflictWhy','سبب «هتيجي مرتين»: الخدمات اللي اخترتها مش بتتقدم في نفس اليوم، فمش هينفع يتعملوا كلهم في زيارة واحدة. كل خدمة ليها أيامها:')}</p>
      <ul className="m-0 ps-5 space-y-1 text-sm text-note-text">
        {services.map((x) => <li key={x}><strong>{serviceName(x)}</strong> — {(SERVICE_DAYS[x] ?? WORKING).map((d)=>weekdayName(d, lang)).join('، ')}</li>)}
      </ul>
      <p className="m-0 font-bold text-note-text">{t('booking.conflict','في تعارض في المواعيد تحب تيجي مرتين؟')}</p>
    </div>
  );
}

/** Date calendar: only days the selected service(s) run are enabled;
 *  days off and unavailable days stay visible but shaded and disabled. */
export function BookingCalendar({ value, onChange, services, comeTwice = false, label, count = 35 }:
  { value: string; onChange: (date:string)=>void; services: number[]; comeTwice?: boolean; label: string; count?: number }) {
  const { t, lang } = useI18n();
  const today = new Date();
  return (
    <div className="space-y-2">
      <p className="m-0 text-sm font-bold">{label}</p>
      <p className="m-0 text-xs text-text-muted">{t('booking.calendarHint','اليوم المظلّل بالأخضر هو اللي الخدمة اللي اخترتها متوفرة فيه. باقي الأيام مظلّلة ومش متاحة للخدمة دي.')}</p>
      <div className="grid grid-cols-7 gap-1.5" role="group" aria-label={label}>
        {[0,1,2,3,4,5,6].map((d)=><span key={d} className="text-center text-xs font-bold text-text-muted truncate">{weekdayName(d, lang, 'short')}</span>)}
        {calendarDates(today, count).map((date) => {
          const available = isBookingDateAvailable(date, services, comeTwice, today);
          const off = !WORKING.includes(weekdayOf(date));
          const selected = value === date;
          const state = available ? t('booking.available','متاح') : off ? t('booking.dayOff','إجازة — مش شغالين') : t('booking.serviceUnavailable','الخدمة مش متوفرة في اليوم ده');
          return (
            <button key={date} type="button" disabled={!available} aria-pressed={selected}
              aria-label={`${fullDate(date, lang)} — ${state}`} title={state} onClick={()=>onChange(date)}
              className={`min-h-[2.75rem] rounded-lg border text-sm font-bold ${selected
                ? 'border-primary bg-primary text-primary-ink'
                : available ? 'border-primary bg-accent-soft text-text'
                : 'border-border bg-surface-muted text-text-muted opacity-50 cursor-not-allowed line-through'}`}>
              {Number(date.slice(8,10))}
            </button>);
        })}
      </div>
      <p className="m-0 text-xs text-text-muted" role="status">{value
        ? `${fullDate(value, lang)}`
        : t('booking.pickDay','اختار يوم من الأيام المتاحة المظلّلة.')}</p>
    </div>
  );
}

export default function BookingPage() {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [sent, setSent] = useState(false);
  // Built once, when the request goes out, so the Telegram step always posts
  // exactly what the visitor saw on the review screen.
  const [tgPayload, setTgPayload] = useState<TelegramBookingPayload | null>(null);
  usePageMeta({ title: t('booking.title','طلب خدمة / حجز معاد'), description: t('booking.intro','اكتب الاسم وطريقة التواصل واختار الخدمة والمعاد، وهنبعت الطلب على واتساب.') });
  const field='w-full rounded-xl border border-border bg-surface px-3.5 py-3.5 text-base text-text outline-none focus:border-primary';
  const label='block space-y-1.5'; const labelText='text-sm font-bold text-text'; const hint='text-xs leading-relaxed text-text-muted';
  const set=(k:keyof BookingValues)=>(e:{target:{value:string}})=>setForm(f=>({...f,[k]:e.target.value}));
  const serviceName=(i:number)=> i<SITE_CONFIG.freeServices.length ? t(`site.free.${i}`,SITE_CONFIG.freeServices[i]) : t('services.labHeading','خصم على تحاليل المعامل');
  const toggleService=(i:number)=>setForm(f=>({...f,comeTwice:false,date:'',date2:'',services:f.services.includes(i)?f.services.filter(s=>s!==i):[...f.services,i].sort((a,b)=>a-b)}));
  const conflict=servicesConflict(form.services);
  const err=(k:string)=>shownErrors[k]?<span role="alert" className="text-sm font-bold text-red-600 dark:text-red-400">{
    shownErrors[k]==='closed'?t('booking.closedDay','مش شغالين في اليوم ده، أو خدمة من اللي اخترتها مش متاحة فيه. اختار يوم تاني.')
    :shownErrors[k]==='international'?t('booking.internationalHint','دا لو رقم دولي اختار المفتاح — اختار مفتاح الدولة من القائمة اللي جنب الرقم، أو اكتب الرقم من غير مفتاح الدولة.')
    :shownErrors[k]==='phone'?t('booking.phoneError','رقم الهاتف مش مظبوط. اكتبه صح، زي 01xxxxxxxxx، أو اختار مفتاح الدولة لو الرقم دولي.')
    :t('booking.error','راجع الخانة دي من فضلك.')}</span>:null;
  // Live phone check so the hint appears while typing, not only on Next.
  const liveContactError = form.contact.trim() ? validatePhone(form.contact, form.countryCode, form.contactMethod) : '';
  const shownErrors: Record<string,string> = { ...errors, ...(liveContactError ? { contact: liveContactError } : {}) };
  const stepValid=(s:number)=>{ const e=validateBooking(form);
    if(s===0) return !e.name&&!e.age&&!e.contact;
    if(s===1) return !e.services && (!conflict || form.comeTwice);
    return Object.keys(e).length===0; };
  const next=()=>{ if(stepValid(step)){setErrors({});setStep(s=>Math.min(2,s+1));} else setErrors(validateBooking(form)); };
  const methodLabel={whatsapp:'WhatsApp',telegram:'Telegram',signal:'Signal'}[form.contactMethod];
  const message=[
    `${t('booking.title','طلب خدمة / حجز معاد')} — ميريت`,
    `${t('booking.name','الاسم')}: ${form.name}`,
    `${t('booking.age','السن')}: ${form.age}`,
    `${t('booking.contactMethod','طريقة التواصل')}: ${methodLabel} — ${displayContact(form)}`,
    `${t('booking.service','طلب الخدمة')}: ${form.services.map(serviceName).join('، ')}`,
    `${t('booking.date','اليوم')}: ${form.date} ${form.time}`,
    ...(form.comeTwice?[`${t('booking.secondVisit','الزيارة التانية')}: ${form.date2} ${form.time2}`]:[]),
  ].join('\n');
  const submit=(e:FormEvent)=>{ e.preventDefault(); const errs=validateBooking(form); setErrors(errs);
    if(Object.keys(errs).length||!stepValid(2)) return;
    window.open(buildWhatsappUrl(message),'_blank','noopener,noreferrer'); setSent(true);
    if (TELEGRAM_CONFIRM_READY) setTgPayload({
      name: form.name.trim(), age: form.age, contactMethod: form.contactMethod,
      contact: displayContact(form), services: form.services.map(serviceName),
      date: form.date, time: form.time,
      ...(form.comeTwice ? { date2: form.date2, time2: form.time2 } : {}),
      language: lang,
    }); };
  const steps=[t('booking.step1','الاسم والتواصل'),t('booking.step2','طلب الخدمة'),t('booking.step3','معاد الحجز')];
  return (
    <div className="max-w-[960px] mx-auto px-4 pt-6 pb-28 sm:py-10 space-y-6 min-h-[80vh]">
      <Breadcrumb items={[{label:t('crumb.home','الرئيسية'),to:'/'},{label:t('booking.title','طلب خدمة / حجز معاد')}]} />
      <div className="page-intro space-y-2">
        <h1 className="merit-heading text-3xl sm:text-4xl font-bold text-text m-0 flex items-center gap-2"><CalendarCheck className="w-8 h-8 text-primary" aria-hidden="true"/><span>{t('booking.title','طلب خدمة / حجز معاد')}</span></h1>
        <p className="text-base leading-relaxed text-text-muted m-0">{t('booking.intro','اكتب الاسم وطريقة التواصل، اختار الخدمة أو أكتر من خدمة، وبعدين المعاد اللي هتيجي فيه. الطلب بيتبعت على واتساب لما تدوس إرسال بنفسك.')}</p>
      </div>
      <ol className="flex flex-wrap gap-2 m-0 p-0 list-none" aria-label={t('booking.title','طلب خدمة')}>
        {steps.map((s,i)=>(<li key={s}><button type="button" disabled={i>step} onClick={()=>setStep(i)} aria-current={step===i?'step':undefined}
          className={`rounded-full border px-4 py-2.5 text-sm font-bold ${step===i?'border-primary bg-primary text-primary-ink':'border-border text-text-muted'}`}>{i+1}. {s}</button></li>))}
      </ol>
      {sent ? (
        <div role="status" className="rounded-2xl border border-safe-border bg-safe-soft p-6 space-y-3">
          <p className="flex items-center gap-2 font-bold m-0"><Check className="w-5 h-5" aria-hidden="true"/>{t('booking.confirmed','فتحنا واتساب برسالتك جاهزة — دوس إرسال هناك عشان طلبك يوصلنا.')}</p>
          <a href={buildWhatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 font-bold"><MessageCircle className="w-5 h-5" aria-hidden="true"/>WhatsApp</a>
          {TELEGRAM_CONFIRM_READY && tgPayload && <TelegramConfirm payload={tgPayload} />}
        </div>
      ) : (
      <form onSubmit={submit} noValidate className="space-y-6 rounded-2xl border border-border bg-surface p-5 sm:p-8">
        {step===0 && <fieldset className="space-y-5 border-0 p-0 m-0"><legend className="text-xl font-bold mb-4">{steps[0]}</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}><span className={labelText}>{t('booking.name','الاسم')}</span><input value={form.name} onChange={set('name')} autoComplete="name" className={field} aria-invalid={!!errors.name}/>{err('name')}</label>
            <label className={label}><span className={labelText}>{t('booking.age','السن')}</span><input type="number" inputMode="numeric" min={10} max={120} value={form.age} onChange={set('age')} className={field} aria-invalid={!!errors.age}/>{err('age')}</label>
            <label className={label}><span className={labelText}>{t('booking.contactMethod','طريقة التواصل')}</span>
              <select value={form.contactMethod} onChange={set('contactMethod')} className={field}>
                <option value="whatsapp">WhatsApp</option><option value="telegram">Telegram</option><option value="signal">Signal</option>
              </select></label>
            <label className={label}><span className={labelText}>{t('booking.contactHandle','اليوزر أو رقم التواصل')}</span>
              <span className="flex gap-2">
                <select value={form.countryCode} onChange={set('countryCode')} dir="ltr" aria-label={t('booking.countryCode','مفتاح الدولة')}
                  className="w-[7.5rem] shrink-0 rounded-xl border border-border bg-surface px-2 py-3.5 text-base text-text outline-none focus:border-primary">
                  {COUNTRY_CODES.map((c)=><option key={c.code} value={c.code}>{c.code} {c.label}</option>)}
                </select>
                <input value={form.contact} onChange={set('contact')} dir="ltr" autoComplete="off" inputMode={form.contactMethod==='telegram'?'text':'tel'} placeholder={form.contactMethod==='telegram'?'@username':'01xxxxxxxxx'} className={field} aria-invalid={!!shownErrors.contact}/>
              </span>
              <span className={hint}>{t('booking.contactHint','سيجنال أو تليجرام أو واتساب — اكتب اليوزر أو الرقم اللي نكلمك عليه.')}</span>{err('contact')}</label>
          </div></fieldset>}
        {step===1 && <fieldset className="space-y-5 border-0 p-0 m-0"><legend className="text-xl font-bold mb-4">{steps[1]}</legend>
          <p className={`${hint} m-0`}>{t('booking.servicesHint','ممكن تختار كذا خدمة مع بعض.')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label={steps[1]}>
            {Array.from({length:SITE_CONFIG.freeServices.length+1},(_,i)=>{const active=form.services.includes(i);return (
              <button key={i} type="button" aria-pressed={active} onClick={()=>toggleService(i)}
                className={`min-h-[3rem] flex items-center gap-2.5 text-start rounded-xl border px-3.5 py-2.5 text-sm font-bold ${active?'border-primary bg-accent-soft text-text':'border-border bg-surface text-text'}`}>
                <span aria-hidden="true" className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${active?'bg-primary text-primary-ink':'bg-surface-muted text-text-muted'}`}>{active?<Check className="w-3.5 h-3.5"/>:i+1}</span>{serviceName(i)}
              </button>);})}
          </div>{err('services')}
          <ServiceWeekCalendar services={form.services} serviceName={serviceName} />
          {form.services.includes(0)&&<p role="alert" className="m-0 rounded-xl border border-note-border bg-note-bg p-3 text-sm font-bold text-note-text">{t('services.quiz.pepNote','الوقاية بعد التعرض (PEP) عاجلة: لازم تبدأ خلال 72 ساعة من التعرض، وكل ساعة بتفرق. روح لأقرب منشأة طبية الأول وكلّمنا على واتساب في نفس الوقت.')}</p>}
          {conflict && <div role="alert" className="rounded-xl border border-note-border bg-note-bg p-4 space-y-3">
            <ConflictExplanation services={form.services} serviceName={serviceName} />
            <div className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={form.comeTwice} onClick={()=>setForm(f=>({...f,comeTwice:true}))} className={`rounded-full border px-4 py-2.5 text-sm font-bold ${form.comeTwice?'border-primary bg-primary text-primary-ink':'border-border'}`}>{t('booking.comeTwice','أيوه، آجي مرتين')}</button>
              <button type="button" onClick={()=>setForm(f=>({...f,comeTwice:false,services:[]}))} className="rounded-full border border-border px-4 py-2.5 text-sm font-bold">{t('booking.adjustServices','لا، أغيّر الخدمات')}</button>
            </div></div>}
        </fieldset>}
        {step===2 && <fieldset className="space-y-5 border-0 p-0 m-0"><legend className="text-xl font-bold mb-4">{steps[2]}</legend>
          <p className="m-0 text-sm leading-relaxed text-text-muted">{t('booking.noPersonal','مفيش أي بيانات شخصية تانية مطلوبة. الحجز باليوم والساعة، وأي يوم مش شغالين فيه بيترفض تلقائياً.')} {t('booking.workingDays','أيام الشغل: من الأحد للخميس.')}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><BookingCalendar label={t('booking.date','اليوم')} value={form.date} services={form.services} comeTwice={form.comeTwice} onChange={(date)=>setForm(f=>({...f,date}))} />{err('date')}</div>
            <label className={label}><span className={labelText}>{t('booking.time','الساعة')}</span><input type="time" value={form.time} min="08:00" max="21:59" step={900} onChange={set('time')} className={field} aria-invalid={!!errors.time}/>{err('time')}</label>
            {form.comeTwice && <>
              <div className="sm:col-span-2"><BookingCalendar label={`${t('booking.secondVisit','الزيارة التانية')} — ${t('booking.date','اليوم')}`} value={form.date2} services={form.services} comeTwice onChange={(date2)=>setForm(f=>({...f,date2}))} />{err('date2')}</div>
              <label className={label}><span className={labelText}>{t('booking.secondVisit','الزيارة التانية')} — {t('booking.time','الساعة')}</span><input type="time" value={form.time2} min="08:00" max="21:59" step={900} onChange={set('time2')} className={field} aria-invalid={!!errors.time2}/>{err('time2')}</label>
            </>}
          </div>
          <dl className="space-y-1.5 text-sm m-0">
            {[[t('booking.name','الاسم'),form.name],[t('booking.age','السن'),form.age],[methodLabel,displayContact(form)],[t('booking.service','طلب الخدمة'),form.services.map(serviceName).join('، ')],[t('booking.date','اليوم'),`${form.date} ${form.time}`],...(form.comeTwice?[[t('booking.secondVisit','الزيارة التانية'),`${form.date2} ${form.time2}`]]:[])]
              .map(([k,v])=>(<div key={k} className="flex justify-between gap-3 border-b border-border pb-1.5"><dt className="text-text-muted">{k}</dt><dd className="font-bold m-0 text-end">{v}</dd></div>))}
          </dl>
        </fieldset>}
        <p className="m-0 text-xs leading-relaxed text-text-muted">{t('booking.privacy','اللي بتكتبه بيتبعت على واتساب لما تدوس إرسال بنفسك، ومفيش حاجة بتتحفظ على الموقع. مش بنسأل عن حالتك الصحية.')}</p>
        {!stepValid(step) && <p className="m-0 text-sm font-bold text-text-muted" role="status">{t('booking.completeStep','كمّل الخانات دي صح الأول، وبعدين زرار التالي هيتفعّل.')}</p>}
        <div className="flex flex-wrap gap-3">
          {step>0&&<button type="button" onClick={()=>setStep(s=>s-1)} className="rounded-xl border border-border px-5 py-3.5 font-bold">{t('booking.back','رجوع')}</button>}
          {step<2
            ?<button type="button" onClick={next} disabled={!stepValid(step)} aria-disabled={!stepValid(step)}
                className="flex-1 min-w-[180px] rounded-xl bg-primary px-5 py-3.5 font-bold text-primary-ink disabled:opacity-40 disabled:cursor-not-allowed">{t('booking.next','التالي')}</button>
            :<button type="submit" disabled={!stepValid(2)} aria-disabled={!stepValid(2)}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-primary-ink disabled:opacity-40 disabled:cursor-not-allowed"><MessageCircle className="w-5 h-5" aria-hidden="true"/>{t('booking.confirm','ابعت طلب الخدمة على واتساب')}</button>}
        </div>
      </form>)}
    </div>
  );
}
