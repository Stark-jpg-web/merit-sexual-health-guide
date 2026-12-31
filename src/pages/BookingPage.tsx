import { FormEvent, useRef, useState } from 'react';
import { CalendarCheck, Copy } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { BOOKING_ENDPOINT } from '../config/booking';
import { buildWhatsappUrl } from '../utils/whatsapp';

const SERVICE_KEYS = Array.from({ length: 10 }, (_, i) => `site.free.${i}`);
const SERVICE_AR = ['PEP — الوقاية بعد التعرض','PrEP — الوقاية قبل التعرض','واقي ذكري','مزلق','فحص HIV','فحص الزهري','استشارة سرية','طبيب جلدية وتناسلية','طبيب باطنة','معالج نفسي'];

export function validateBooking(v:{name:string;phone:string;date:string;service:string;time:string}, today=new Date()){
  const errors:Record<string,string>={};
  if(v.name.trim().length<2)errors.name='name';
  if(!/^\+?[\d\s-]{8,16}$/.test(v.phone.trim()))errors.phone='phone';
  if(!v.date||new Date(v.date+'T23:59:59')<today)errors.date='date';
  if(!v.service)errors.service='service';
  if(!/^\d{2}:\d{2}$/.test(v.time))errors.time='time';
  return errors;
}

export default function BookingPage(){
  const {t,lang}=useI18n(); const {showToast}=useToast();
  const [mode,setMode]=useState<'book'|'manage'>('book');
  const [step,setStep]=useState(0);
  const [form,setForm]=useState({name:'',phone:'',date:'',service:'',time:''});
  const [manage,setManage]=useState({reference:'',phone:'',action:'cancel',date:'',time:''});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [state,setState]=useState<'idle'|'sending'|'done'|'fallback'|'unavailable'|'error'>('idle');
  const [reference,setReference]=useState('');
  const [hold,setHold]=useState(0); const holdRef=useRef<number>();
  const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  usePageMeta({title:t('booking.title','حجز معاد'),description:t('booking.intro','احجز معادك مع ميريت بسرية تامة.')});
  const set=(k:string)=>(e:any)=>setForm(f=>({...f,[k]:e.target.value}));
  const setM=(k:string)=>(e:any)=>setManage(f=>({...f,[k]:e.target.value}));
  const field="w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-base text-text focus:border-primary outline-none";
  const steps=[t('booking.service','الخدمة المطلوبة'),t('booking.date','التاريخ'),t('booking.name','الاسم المفضل'),t('booking.review','راجع حجزك')];
  const stepValid=()=>{const e=validateBooking(form);
    return step===0?!e.service:step===1?!e.date&&!e.time:step===2?!e.name&&!e.phone:true;};
  const next=()=>{ if(stepValid()){setErrors({});setStep(s=>Math.min(3,s+1));} else setErrors(validateBooking(form)); };

  async function post(payload:Record<string,string>){
    if(!BOOKING_ENDPOINT.startsWith('https://')){setState('fallback');return null;}
    setState('sending');
    try{
      const res=await fetch(BOOKING_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},
        body:JSON.stringify({...payload,language:lang})});
      const data=await res.json().catch(()=>null);
      if(data?.ok){setReference(data.reference||'');setState('done');showToast(t('booking.confirmed','اتأكد الحجز. خلي المرجع خاص بيك.'));return data;}
      setState(data?.error==='unavailable'?'unavailable':'error');return null;
    }catch{setState('error');return null;}
  }
  const submit=(e:FormEvent)=>{e.preventDefault();
    if(mode==='manage'){if(manage.action==='cancel'&&!reduced&&hold<100)return;void post({action:manage.action,reference:manage.reference.trim(),phone:manage.phone.trim(),date:manage.date,time:manage.time});return;}
    const errs=validateBooking(form);setErrors(errs);if(Object.keys(errs).length)return;
    void post({action:'book',...form});};
  const copyRef=async()=>{try{await navigator.clipboard.writeText(reference);showToast(t('booking.copied','اتنسخ'));}catch{}};
  const holdStart=()=>{if(reduced)return;const start=performance.now();
    const tick=()=>{const p=Math.min(100,(performance.now()-start)/7);setHold(p);
      if(p<100)holdRef.current=requestAnimationFrame(tick);};holdRef.current=requestAnimationFrame(tick);};
  const holdEnd=()=>{cancelAnimationFrame(holdRef.current!);if(hold<100)setHold(0);};
  const waText=`${t('booking.title','حجز معاد')}: ${form.name} / ${form.phone} / ${form.date} ${form.time} / ${form.service}`;
  const err=(k:string)=>errors[k]?<span role="alert" className="text-sm text-red-600 dark:text-red-400">{t('booking.error','راجع الخانة دي من فضلك.')}</span>:null;
  const input=(k:'name'|'phone'|'date'|'time',key:string,ar:string,type:string)=>(
    <label className="block space-y-1.5"><span className="text-sm font-bold text-text">{t(key,ar)}</span>
    <input type={type} value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} className={field}/>{err(k)}</label>);

  return(<div className="max-w-[720px] mx-auto px-4 py-6 sm:py-8 space-y-6">
    <Breadcrumb items={[{label:t('crumb.home','الرئيسية'),to:'/'},{label:t('booking.title','حجز معاد')}]}/>
    <div className="page-intro space-y-2">
      <h1 className="merit-heading text-2xl sm:text-3xl font-bold text-text m-0 flex items-center gap-2">
        <CalendarCheck className="w-7 h-7 text-primary" aria-hidden="true"/><span>{t('booking.title','حجز معاد')}</span></h1>
      <p className="text-base leading-relaxed text-text-muted m-0">{t('booking.intro','احجز معادك مع ميريت بسرية تامة، وهنكلمك للتأكيد.')}</p>
    </div>
    <div role="tablist" className="relative inline-flex rounded-full border border-border bg-surface-muted p-1">
      {(['book','manage'] as const).map(m=>(
        <button key={m} role="tab" aria-selected={mode===m} type="button" onClick={()=>{setMode(m);setState('idle');}}
          className={`motion-tab-pill rounded-full px-4 py-2 text-sm font-bold ${mode===m?'bg-primary text-primary-ink shadow':'text-text-muted'}`}>
          {m==='book'?t('booking.bookTab','حجز'):t('booking.manage','إلغاء / تعديل')}</button>))}
    </div>
    {state==='done'?(
      <div role="status" className="rounded-2xl border border-note-border bg-note-bg p-6 space-y-4 text-center">
        <p className="font-bold text-note-text m-0">{mode==='book'?t('booking.confirmed','اتأكد الحجز. خلي المرجع خاص بيك.'):t('booking.doneManage','تم. هنكلمك للتأكيد.')}</p>
        {reference&&<><p className="text-2xl font-black tracking-widest" dir="ltr">{reference}</p>
        <img width="160" height="160" className="mx-auto bg-white p-2 rounded-xl" alt={t('booking.qrAlt','QR فيه مرجع الحجز للحضور')}
          src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent('MERIT:'+reference)}`}/>
        <button type="button" onClick={copyRef} className="motion-toggle inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-bold">
          <Copy className="w-4 h-4" aria-hidden="true"/>{t('booking.copy','انسخ المرجع')}</button></>}
      </div>):(
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {mode==='manage'?<>
        <p className="text-sm text-text-muted m-0">{t('booking.manageHint','دخل المرجع ورقم الهاتف. مش بيظهر اسم ولا أي تفاصيل صحية.')}</p>
        <label className="block space-y-1.5"><span className="text-sm font-bold">{t('booking.reference','مرجع الحجز')}</span>
          <input value={manage.reference} onChange={setM('reference')} required className={field} dir="ltr"/></label>
        <label className="block space-y-1.5"><span className="text-sm font-bold">{t('booking.phone','رقم الهاتف')}</span>
          <input type="tel" value={manage.phone} onChange={setM('phone')} required className={field}/></label>
        <div className="flex gap-2">{(['cancel','reschedule'] as const).map(a=>(
          <button key={a} type="button" aria-pressed={manage.action===a} onClick={()=>setManage(f=>({...f,action:a}))}
            className={`motion-tab-pill rounded-full px-4 py-2 text-sm font-bold border ${manage.action===a?'bg-primary text-primary-ink':'border-border text-text-muted'}`}>
            {a==='cancel'?t('booking.cancel','إلغاء الحجز'):t('booking.reschedule','تعديل المعاد')}</button>))}</div>
        {manage.action==='reschedule'&&<div className="grid sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5"><span className="text-sm font-bold">{t('booking.newDate','التاريخ الجديد')}</span>
            <input type="date" value={manage.date} onChange={setM('date')} required className={field}/></label>
          <label className="block space-y-1.5"><span className="text-sm font-bold">{t('booking.newTime','الوقت الجديد')}</span>
            <input type="time" value={manage.time} onChange={setM('time')} required className={field}/></label></div>}
      </>:<>
        <ol className="flex flex-wrap gap-1.5 m-0 p-0 list-none" aria-label={t('booking.title','حجز معاد')}>
          {steps.map((s,i)=><li key={s}><button type="button" aria-current={step===i?'step':undefined} onClick={()=>i<step&&setStep(i)}
            className={`motion-tab-pill rounded-full px-3 py-1.5 text-xs font-bold ${step===i?'bg-primary text-primary-ink':'bg-surface-muted text-text-muted'}`}>{i+1}. {s}</button></li>)}
        </ol>
        {step===0&&<label className="block space-y-1.5"><span className="text-sm font-bold">{t('booking.service','الخدمة المطلوبة')}</span>
          <select value={form.service} onChange={set('service')} aria-invalid={!!errors.service} className={field}>
            <option value="">{t('booking.servicePlaceholder','اختار الخدمة')}</option>
            {SERVICE_KEYS.map((key,i)=><option key={key} value={t(key,SERVICE_AR[i])}>{t(key,SERVICE_AR[i])}</option>)}
            <option value={t('services.labHeading','خصم على تحاليل المعامل')}>{t('services.labHeading','خصم على تحاليل المعامل')}</option>
          </select>{err('service')}</label>}
        {step===1&&<div className="grid sm:grid-cols-2 gap-4">{input('date','booking.date','التاريخ','date')}{input('time','booking.time','المعاد المحدد','time')}</div>}
        {step===2&&<>{input('name','booking.name','الاسم المفضل','text')}{input('phone','booking.phone','رقم الهاتف','tel')}</>}
        {step===3&&<dl className="space-y-2 text-base">
          {[[t('booking.service','الخدمة'),form.service],[t('booking.date','التاريخ'),form.date],[t('booking.time','الوقت'),form.time],
            [t('booking.name','الاسم المفضل'),form.name],[t('booking.phone','رقم الهاتف'),form.phone]].map(([k,v])=>(
            <div key={k} className="flex justify-between gap-4 border-b border-border pb-2"><dt className="text-text-muted">{k}</dt><dd className="font-bold m-0">{v}</dd></div>))}
        </dl>}
      </>}
      <p className="text-xs leading-relaxed text-text-muted m-0">{t('booking.privacy','بياناتك بتستخدم بس عشان نكلمك ونأكد المعاد، ومش بتتشارك مع حد.')}</p>
      {state==='unavailable'&&<p role="alert" className="font-bold text-red-600 dark:text-red-400">{t('booking.unavailable','المعاد ده محجوز. اختار وقت تاني.')}</p>}
      {state==='error'&&<p role="alert" className="font-bold text-red-600 dark:text-red-400">{t('booking.error','راجع الخانة دي من فضلك.')}</p>}
      {state==='fallback'&&<p role="alert" className="text-sm font-bold">{t('booking.fallback','الحجز الإلكتروني لسه مش متفعل، ابعتلنا على واتساب وهنسجلك.')}{' '}
        <a className="underline text-primary" target="_blank" rel="noopener noreferrer" href={buildWhatsappUrl(waText)}>WhatsApp</a></p>}
      <div className="flex gap-3">
        {mode==='book'&&step>0&&<button type="button" onClick={()=>setStep(s=>s-1)} className="rounded-xl border border-border px-5 py-3 font-bold">{t('booking.back','رجوع')}</button>}
        {mode==='book'&&step<3
          ?<button type="button" onClick={next} className="motion-toggle flex-1 rounded-xl bg-primary text-primary-ink px-5 py-3.5 font-bold">{t('booking.next','التالي')}</button>
          :<button type="submit" onPointerDown={mode==='manage'&&manage.action==='cancel'?holdStart:undefined} onPointerUp={holdEnd} onPointerLeave={holdEnd} disabled={state==='sending'} aria-busy={state==='sending'}
             className="motion-toggle relative overflow-hidden flex-1 rounded-xl bg-primary text-primary-ink px-5 py-3.5 font-bold disabled:opacity-70">
             <span aria-hidden="true" className={`absolute inset-y-0 start-0 bg-black/20 transition-[width] duration-500 motion-reduce:transition-none ${state==='sending'?'w-2/3':''}` } style={{width:state==='sending'?undefined:`${hold}%`}}/>
             <span className="relative">{state==='sending'?t('booking.sending','بيتسجل…'):mode==='manage'?t('booking.manage','إلغاء / تعديل'):t('booking.confirm','تأكيد الحجز')}</span>
           </button>}
      </div>
    </form>)}
  </div>);
}
