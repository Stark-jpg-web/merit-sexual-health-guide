import { FormEvent, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { BookingCalendar, BookingValues, COUNTRY_CODES, ConflictExplanation, ServiceWeekCalendar, displayContact, emptyBooking, servicesConflict, validateBooking, validatePhone } from '../../pages/BookingPage';

/** In-chat service request, same 3 steps as /booking. Frontend only:
 *  opens WhatsApp prefilled; nothing is sent or logged by the site. */
export default function AssistantBooking() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const field='w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-base text-text outline-none focus:border-primary';
  const set=(k:keyof BookingValues)=>(e:{target:{value:string}})=>setForm(f=>({...f,[k]:e.target.value}));
  const serviceName=(i:number)=> i<SITE_CONFIG.freeServices.length ? t(`site.free.${i}`,SITE_CONFIG.freeServices[i]) : t('services.labHeading','خصم على تحاليل المعامل');
  const conflict=servicesConflict(form.services);
  const liveContactError = form.contact.trim() ? validatePhone(form.contact, form.countryCode, form.contactMethod) : '';
  const shownErrors: Record<string,string> = { ...errors, ...(liveContactError ? { contact: liveContactError } : {}) };
  const err=(k:string)=>shownErrors[k]?<span role="alert" className="text-sm text-red-600 dark:text-red-400">{
    shownErrors[k]==='closed'?t('booking.closedDay','مش شغالين في اليوم ده. اختار يوم تاني.')
    :shownErrors[k]==='international'?t('booking.internationalHint','دا لو رقم دولي اختار المفتاح — اختار مفتاح الدولة من القائمة اللي جنب الرقم، أو اكتب الرقم من غير مفتاح الدولة.')
    :shownErrors[k]==='phone'?t('booking.phoneError','رقم الهاتف مش مظبوط. اكتبه صح، زي 01xxxxxxxxx، أو اختار مفتاح الدولة لو الرقم دولي.')
    :t('booking.error','راجع الخانة دي من فضلك.')}</span>:null;
  const stepValid=(s:number)=>{const e=validateBooking(form);return s===0?!e.name&&!e.age&&!e.contact:s===1?!e.services&&(!conflict||form.comeTwice):Object.keys(e).length===0;};
  const next=()=>stepValid(step)?(setErrors({}),setStep(s=>Math.min(2,s+1))):setErrors(validateBooking(form));
  const message=[`${t('booking.title','طلب خدمة / حجز معاد')} — ميريت`,`${t('booking.name','الاسم')}: ${form.name}`,`${t('booking.age','السن')}: ${form.age}`,
    `${t('booking.contactMethod','طريقة التواصل')}: ${form.contactMethod} — ${displayContact(form)}`,
    `${t('booking.service','طلب الخدمة')}: ${form.services.map(serviceName).join('، ')}`,`${t('booking.date','اليوم')}: ${form.date} ${form.time}`,
    ...(form.comeTwice?[`${t('booking.secondVisit','الزيارة التانية')}: ${form.date2} ${form.time2}`]:[])].join('\n');
  const submit=(e:FormEvent)=>{e.preventDefault();const errs=validateBooking(form);setErrors(errs);
    if(Object.keys(errs).length) return; window.open(buildWhatsappUrl(message),'_blank','noopener,noreferrer');};
  const L=({children}:{children:React.ReactNode})=><label className="block space-y-1">{children}</label>;
  const T=({children}:{children:React.ReactNode})=><span className="text-sm font-bold">{children}</span>;
  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-border bg-surface p-4 space-y-3" aria-label={t('booking.title','طلب خدمة / حجز معاد')}>
      <p className="font-bold m-0">{t('booking.title','طلب خدمة / حجز معاد')} — {step+1}/3</p>
      {step===0 && <>
        <L><T>{t('booking.name','الاسم')}</T><input value={form.name} onChange={set('name')} className={field}/>{err('name')}</L>
        <L><T>{t('booking.age','السن')}</T><input type="number" inputMode="numeric" value={form.age} onChange={set('age')} className={field}/>{err('age')}</L>
        <L><T>{t('booking.contactMethod','طريقة التواصل')}</T>
          <select value={form.contactMethod} onChange={set('contactMethod')} className={field}>
            <option value="whatsapp">WhatsApp</option><option value="telegram">Telegram</option><option value="signal">Signal</option></select></L>
        <L><T>{t('booking.contactHandle','اليوزر أو رقم التواصل')}</T>
          <span className="flex gap-2">
            <select value={form.countryCode} onChange={set('countryCode')} dir="ltr" aria-label={t('booking.countryCode','مفتاح الدولة')} className="w-[7rem] shrink-0 rounded-xl border border-border bg-surface px-2 py-2.5 text-base text-text outline-none focus:border-primary">
              {COUNTRY_CODES.map((c)=><option key={c.code} value={c.code}>{c.code} {c.label}</option>)}
            </select>
            <input value={form.contact} onChange={set('contact')} dir="ltr" inputMode={form.contactMethod==='telegram'?'text':'tel'} className={field}/>
          </span>{err('contact')}</L>
      </>}
      {step===1 && <>
        <p className="text-sm font-bold m-0">{t('booking.step2','طلب الخدمة')}</p>
        <div className="grid grid-cols-1 gap-2" role="group" aria-label={t('booking.step2','طلب الخدمة')}>
          {Array.from({length:SITE_CONFIG.freeServices.length+1},(_,i)=>{const a=form.services.includes(i);return (
            <button key={i} type="button" aria-pressed={a} onClick={()=>setForm(f=>({...f,comeTwice:false,date:'',date2:'',services:a?f.services.filter(s=>s!==i):[...f.services,i]}))}
              className={`text-start rounded-xl border px-3 py-2.5 text-sm font-bold ${a?'border-primary bg-accent-soft':'border-border'}`}>{i+1}. {serviceName(i)}</button>);})}
        </div>{err('services')}
        <ServiceWeekCalendar services={form.services} serviceName={serviceName} />
        {conflict && <div role="alert" className="rounded-xl border border-note-border bg-note-bg p-3 space-y-2">
          <ConflictExplanation services={form.services} serviceName={serviceName} />
          {!stepValid(step) && <p className="m-0 text-sm font-bold text-text-muted" role="status">{t('booking.completeStep','كمّل الخانات دي صح الأول، وبعدين زرار التالي هيتفعّل.')}</p>}
      <div className="flex gap-2">
            <button type="button" aria-pressed={form.comeTwice} onClick={()=>setForm(f=>({...f,comeTwice:true}))} className="rounded-full border border-border px-3 py-2 text-sm font-bold">{t('booking.comeTwice','أيوه، آجي مرتين')}</button>
            <button type="button" onClick={()=>setForm(f=>({...f,comeTwice:false,services:[]}))} className="rounded-full border border-border px-3 py-2 text-sm font-bold">{t('booking.adjustServices','لا، أغيّر الخدمات')}</button>
          </div></div>}
      </>}
      {step===2 && <>
        <p className="text-xs text-text-muted m-0">{t('booking.noPersonal','مفيش أي بيانات شخصية تانية مطلوبة. الحجز باليوم والساعة، وأي يوم مش شغالين فيه بيترفض تلقائياً.')}</p>
        <BookingCalendar label={t('booking.date','اليوم')} value={form.date} services={form.services} comeTwice={form.comeTwice} count={28} onChange={(date)=>setForm(f=>({...f,date}))} />{err('date')}
        <L><T>{t('booking.time','الساعة')}</T><input type="time" min="08:00" max="21:59" value={form.time} onChange={set('time')} className={field}/>{err('time')}</L>
        {form.comeTwice && <>
          <BookingCalendar label={`${t('booking.secondVisit','الزيارة التانية')} — ${t('booking.date','اليوم')}`} value={form.date2} services={form.services} comeTwice count={28} onChange={(date2)=>setForm(f=>({...f,date2}))} />{err('date2')}
          <L><T>{t('booking.secondVisit','الزيارة التانية')} — {t('booking.time','الساعة')}</T><input type="time" min="08:00" max="21:59" value={form.time2} onChange={set('time2')} className={field}/>{err('time2')}</L>
        </>}
      </>}
      <div className="flex gap-2">
        {step>0 && <button type="button" onClick={()=>setStep(s=>s-1)} className="rounded-xl border border-border px-4 py-2.5 font-bold">{t('booking.back','رجوع')}</button>}
        {step<2
          ? <button type="button" onClick={next} disabled={!stepValid(step)} aria-disabled={!stepValid(step)} className="flex-1 rounded-xl bg-primary text-primary-ink px-4 py-2.5 font-bold disabled:opacity-40 disabled:cursor-not-allowed">{t('booking.next','التالي')}</button>
          : <button type="submit" disabled={!stepValid(2)} aria-disabled={!stepValid(2)} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-ink px-4 py-2.5 font-bold disabled:opacity-40 disabled:cursor-not-allowed"><MessageCircle className="w-4 h-4" aria-hidden="true"/>{t('booking.confirm','ابعت على واتساب')}</button>}
      </div>
    </form>);
}
