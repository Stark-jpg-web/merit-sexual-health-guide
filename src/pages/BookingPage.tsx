import { FormEvent, useState } from 'react';
import { CalendarCheck, Check, MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsappUrl } from '../utils/whatsapp';

export type ContactMethod = 'whatsapp' | 'telegram' | 'signal';
export interface BookingValues {
  name: string; age: string; contactMethod: ContactMethod; contact: string;
  services: number[]; date: string; time: string; date2: string; time2: string; comeTwice: boolean;
  // legacy aliases kept for assistant/tests
  phone?: string;
}
export const emptyBooking: BookingValues = { name:'', age:'', contactMethod:'whatsapp', contact:'', services:[], date:'', time:'', date2:'', time2:'', comeTwice:false };
const DAYS_AHEAD = 60;
const WORKING = [0,1,2,3,4]; // Sunday-Thursday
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
export function weekdayOf(date: string): number { return new Date(`${date}T12:00:00`).getDay(); }
export function isWorkingDay(date: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && WORKING.includes(weekdayOf(date)); }
/** Services conflict when no single working day covers all of them. */
export function servicesConflict(services: number[]): boolean {
  if (services.length < 2) return false;
  return !WORKING.some((d) => services.every((s) => (SERVICE_DAYS[s] ?? WORKING).includes(d)));
}
function dateOk(date:string, today:Date){ return /^\d{4}-\d{2}-\d{2}$/.test(date||'') && date>=todayIso(today) && date<=maxIso(today) && isWorkingDay(date); }
function timeOk(time:string){ return /^([01]\d|2[0-3]):[0-5]\d$/.test(time||'') && time>='08:00' && time<='21:59'; }
export function validateBooking(v: Partial<BookingValues> & {phone?:string}, today = new Date()): Record<string,string> {
  const errors: Record<string,string> = {};
  if (v.name !== undefined && v.name.trim().length < 2) errors.name='name';
  if (v.age !== undefined) { const a=Number(v.age); if(!/^\d{1,3}$/.test(v.age||'') || a<10 || a>120) errors.age='age'; }
  const contact = (v.contact ?? v.phone ?? '').trim();
  if (v.contactMethod === 'telegram' && !/^@?[A-Za-z0-9_]{4,}$/.test(contact) && normalizePhone(contact).replace(/\D/g,'').length < 10) errors.contact='contact';
  else if (v.contactMethod !== 'telegram') { const d=normalizePhone(contact).replace(/\D/g,''); if(d.length<10||d.length>15) errors.contact='contact'; }
  if (v.services !== undefined && v.services.length===0) errors.services='services';
  if (!dateOk(v.date||'', today)) errors.date='date';
  else if (v.services?.length && !v.comeTwice && !v.services.every((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date!)))) errors.date='closed';
  if (!timeOk(v.time||'')) errors.time='time';
  if (v.comeTwice) {
    if (!dateOk(v.date2||'', today)) errors.date2='date';
    else if (v.services?.length && !v.services.some((s)=>(SERVICE_DAYS[s]??WORKING).includes(weekdayOf(v.date2!)))) errors.date2='closed';
    if (!timeOk(v.time2||'')) errors.time2='time';
  }
  return errors;
}

export default function BookingPage() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [sent, setSent] = useState(false);
  usePageMeta({ title: t('booking.title','طلب خدمة / حجز معاد'), description: t('booking.intro','املأ البيانات واختار الخدمة والمعاد، وهنبعت الطلب على واتساب.') });
  const field='w-full rounded-xl border border-border bg-surface px-3.5 py-3.5 text-base text-text outline-none focus:border-primary';
  const label='block space-y-1.5'; const labelText='text-sm font-bold text-text'; const hint='text-xs leading-relaxed text-text-muted';
  const set=(k:keyof BookingValues)=>(e:{target:{value:string}})=>setForm(f=>({...f,[k]:e.target.value}));
  const serviceName=(i:number)=> i<SITE_CONFIG.freeServices.length ? t(`site.free.${i}`,SITE_CONFIG.freeServices[i]) : t('services.labHeading','خصم على تحاليل المعامل');
  const toggleService=(i:number)=>setForm(f=>({...f,comeTwice:false,services:f.services.includes(i)?f.services.filter(s=>s!==i):[...f.services,i].sort((a,b)=>a-b)}));
  const conflict=servicesConflict(form.services);
  const err=(k:string)=>errors[k]?<span role="alert" className="text-sm font-bold text-red-600 dark:text-red-400">{errors[k]==='closed'?t('booking.closedDay','مش شغالين في اليوم ده، أو خدمة من اللي اخترتها مش متاحة فيه. اختار يوم تاني.'):t('booking.error','راجع الخانة دي من فضلك.')}</span>:null;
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
    `${t('booking.contactMethod','طريقة التواصل')}: ${methodLabel} — ${form.contact}`,
    `${t('booking.service','طلب الخدمة')}: ${form.services.map(serviceName).join('، ')}`,
    `${t('booking.date','اليوم')}: ${form.date} ${form.time}`,
    ...(form.comeTwice?[`${t('booking.secondVisit','الزيارة التانية')}: ${form.date2} ${form.time2}`]:[]),
  ].join('\n');
  const submit=(e:FormEvent)=>{ e.preventDefault(); const errs=validateBooking(form); setErrors(errs);
    if(Object.keys(errs).length||!stepValid(2)) return;
    window.open(buildWhatsappUrl(message),'_blank','noopener,noreferrer'); setSent(true); };
  const steps=[t('booking.step1','بياناتك'),t('booking.step2','طلب الخدمة'),t('booking.step3','معاد الحجز')];
  return (
    <div className="max-w-[960px] mx-auto px-4 pt-6 pb-28 sm:py-10 space-y-6 min-h-[80vh]">
      <Breadcrumb items={[{label:t('crumb.home','الرئيسية'),to:'/'},{label:t('booking.title','طلب خدمة / حجز معاد')}]} />
      <div className="page-intro space-y-2">
        <h1 className="merit-heading text-3xl sm:text-4xl font-bold text-text m-0 flex items-center gap-2"><CalendarCheck className="w-8 h-8 text-primary" aria-hidden="true"/><span>{t('booking.title','طلب خدمة / حجز معاد')}</span></h1>
        <p className="text-base leading-relaxed text-text-muted m-0">{t('booking.intro','املأ البيانات، اختار الخدمة أو أكتر من خدمة، وبعدين المعاد اللي هتيجي فيه. الطلب بيتبعت على واتساب لما تدوس إرسال بنفسك.')}</p>
      </div>
      <ol className="flex flex-wrap gap-2 m-0 p-0 list-none" aria-label={t('booking.title','طلب خدمة')}>
        {steps.map((s,i)=>(<li key={s}><button type="button" disabled={i>step} onClick={()=>setStep(i)} aria-current={step===i?'step':undefined}
          className={`rounded-full border px-4 py-2.5 text-sm font-bold ${step===i?'border-primary bg-primary text-primary-ink':'border-border text-text-muted'}`}>{i+1}. {s}</button></li>))}
      </ol>
      {sent ? (
        <div role="status" className="rounded-2xl border border-safe-border bg-safe-soft p-6 space-y-3">
          <p className="flex items-center gap-2 font-bold m-0"><Check className="w-5 h-5" aria-hidden="true"/>{t('booking.confirmed','فتحنا واتساب برسالتك جاهزة — دوس إرسال هناك عشان طلبك يوصلنا.')}</p>
          <a href={buildWhatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 font-bold"><MessageCircle className="w-5 h-5" aria-hidden="true"/>WhatsApp</a>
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
              <input value={form.contact} onChange={set('contact')} dir="ltr" autoComplete="off" placeholder={form.contactMethod==='telegram'?'@username':'01xxxxxxxxx'} className={field} aria-invalid={!!errors.contact}/>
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
          {form.services.includes(0)&&<p role="alert" className="m-0 rounded-xl border border-note-border bg-note-bg p-3 text-sm font-bold text-note-text">{t('services.quiz.pepNote','الوقاية بعد التعرض (PEP) عاجلة: لازم تبدأ خلال 72 ساعة من التعرض، وكل ساعة بتفرق. روح لأقرب منشأة طبية الأول وكلّمنا على واتساب في نفس الوقت.')}</p>}
          {conflict && <div role="alert" className="rounded-xl border border-note-border bg-note-bg p-4 space-y-3">
            <p className="m-0 font-bold text-note-text">{t('booking.conflict','في تعارض في المواعيد تحب تيجي مرتين؟')}</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={form.comeTwice} onClick={()=>setForm(f=>({...f,comeTwice:true}))} className={`rounded-full border px-4 py-2.5 text-sm font-bold ${form.comeTwice?'border-primary bg-primary text-primary-ink':'border-border'}`}>{t('booking.comeTwice','أيوه، آجي مرتين')}</button>
              <button type="button" onClick={()=>setForm(f=>({...f,comeTwice:false,services:[]}))} className="rounded-full border border-border px-4 py-2.5 text-sm font-bold">{t('booking.adjustServices','لا، أغيّر الخدمات')}</button>
            </div></div>}
        </fieldset>}
        {step===2 && <fieldset className="space-y-5 border-0 p-0 m-0"><legend className="text-xl font-bold mb-4">{steps[2]}</legend>
          <p className="m-0 text-sm leading-relaxed text-text-muted">{t('booking.noPersonal','مفيش أي بيانات شخصية تانية مطلوبة. الحجز باليوم والساعة، وأي يوم مش شغالين فيه بيترفض تلقائياً.')} {t('booking.workingDays','أيام الشغل: من الأحد للخميس.')}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}><span className={labelText}>{t('booking.date','اليوم')}</span><input type="date" value={form.date} min={todayIso()} max={maxIso()} onChange={set('date')} className={field} aria-invalid={!!errors.date}/>{err('date')}</label>
            <label className={label}><span className={labelText}>{t('booking.time','الساعة')}</span><input type="time" value={form.time} min="08:00" max="21:59" step={900} onChange={set('time')} className={field} aria-invalid={!!errors.time}/>{err('time')}</label>
            {form.comeTwice && <>
              <label className={label}><span className={labelText}>{t('booking.secondVisit','الزيارة التانية')} — {t('booking.date','اليوم')}</span><input type="date" value={form.date2} min={todayIso()} max={maxIso()} onChange={set('date2')} className={field} aria-invalid={!!errors.date2}/>{err('date2')}</label>
              <label className={label}><span className={labelText}>{t('booking.secondVisit','الزيارة التانية')} — {t('booking.time','الساعة')}</span><input type="time" value={form.time2} min="08:00" max="21:59" step={900} onChange={set('time2')} className={field} aria-invalid={!!errors.time2}/>{err('time2')}</label>
            </>}
          </div>
          <dl className="space-y-1.5 text-sm m-0">
            {[[t('booking.name','الاسم'),form.name],[t('booking.age','السن'),form.age],[methodLabel,form.contact],[t('booking.service','طلب الخدمة'),form.services.map(serviceName).join('، ')],[t('booking.date','اليوم'),`${form.date} ${form.time}`],...(form.comeTwice?[[t('booking.secondVisit','الزيارة التانية'),`${form.date2} ${form.time2}`]]:[])]
              .map(([k,v])=>(<div key={k} className="flex justify-between gap-3 border-b border-border pb-1.5"><dt className="text-text-muted">{k}</dt><dd className="font-bold m-0 text-end">{v}</dd></div>))}
          </dl>
        </fieldset>}
        <p className="m-0 text-xs leading-relaxed text-text-muted">{t('booking.privacy','اللي بتكتبه بيتبعت على واتساب لما تدوس إرسال بنفسك، ومفيش حاجة بتتحفظ على الموقع. مش بنسأل عن حالتك الصحية.')}</p>
        <div className="flex flex-wrap gap-3">
          {step>0&&<button type="button" onClick={()=>setStep(s=>s-1)} className="rounded-xl border border-border px-5 py-3.5 font-bold">{t('booking.back','رجوع')}</button>}
          {step<2
            ?<button type="button" onClick={next} className="flex-1 min-w-[180px] rounded-xl bg-primary px-5 py-3.5 font-bold text-primary-ink">{t('booking.next','التالي')}</button>
            :<button type="submit" className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-primary-ink"><MessageCircle className="w-5 h-5" aria-hidden="true"/>{t('booking.confirm','ابعت طلب الخدمة على واتساب')}</button>}
        </div>
      </form>)}
    </div>
  );
}
