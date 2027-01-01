
import { APPOINTMENT_HOURS } from '../config/booking';

export function clinicNow(): Date {
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
 const get=(key:string)=>Number(parts.find(p=>p.type===key)?.value);
 return new Date(get('year'),get('month')-1,get('day'),get('hour'),get('minute'),get('second'));
}
function iso(date:Date){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
const minutes=(time:string)=>Number(time.slice(0,2))*60+Number(time.slice(3,5));
export function appointmentTimes(date:string,now=clinicNow()):string[]{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||iso(new Date(date+'T12:00:00'))!==date||date<iso(now))return [];
 if(!(APPOINTMENT_HOURS.workingDays as readonly number[]).includes(new Date(date+'T12:00:00').getDay()))return [];
 const slots:string[]=[];
 for(let minute=minutes(APPOINTMENT_HOURS.opensAt);minute<minutes(APPOINTMENT_HOURS.closesAt);minute+=APPOINTMENT_HOURS.intervalMinutes){
  const value=String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
  if(date!==iso(now)||minute>now.getHours()*60+now.getMinutes())slots.push(value);
 }
 return slots;
}
export function formatAppointmentTime(value:string,lang:string):string{
 if(!/^\d{2}:\d{2}$/.test(value))return value;
 return new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-GB',{hour:'numeric',minute:'2-digit',hour12:true}).format(new Date('2027-01-01T'+value+':00'));
}
