// Merit booking endpoint — deploy as Apps Script web app (see booking-setup.md).
// LockService prevents double booking. Never store HIV status/diagnosis; no public identities.
var OWNER_EMAIL = 'PUT_ALI_EMAIL_HERE';
var SHEET_ID = 'PUT_BOOKING_SHEET_ID_HERE';
function sheet_(){var ss=SHEET_ID.indexOf('PUT_')===0?SpreadsheetApp.getActiveSpreadsheet():SpreadsheetApp.openById(SHEET_ID);
 var s=ss.getSheets()[0]; if(s.getLastRow()===0)s.appendRow(['reference','status','created','name','phone','date','time','service','language']); return s;}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function ref_(){var c='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r='';for(var i=0;i<8;i++)r+=c[Math.floor(Math.random()*c.length)];return 'MRT-'+r;}
function rows_(s){return s.getLastRow()>1?s.getRange(2,1,s.getLastRow()-1,9).getValues():[];}
function conflict_(s,date,time,exceptRef){return rows_(s).some(function(r){return r[1]==='booked'&&String(r[5])===date&&String(r[6])===time&&r[0]!==exceptRef;});}
function notify_(subject,body){MailApp.sendEmail(OWNER_EMAIL,subject,body);}
function calendar_(name,phone,date,time,service,reference){
 var start=new Date(date+'T'+time+':00'),end=new Date(start.getTime()+30*60000);
 CalendarApp.getDefaultCalendar().createEvent('حجز ميريت '+reference+': '+service,start,end,
  {description:'المرجع: '+reference+'\nالهاتف: '+phone}).addPopupReminder(60);}
function doPost(e){
 var lock=LockService.getScriptLock(); lock.waitLock(10000);
 try{
  var p=JSON.parse(e.postData.contents||'{}'),s=sheet_(),action=p.action||'book';
  if(action==='cancel'||action==='reschedule'){
   var rows=rows_(s),idx=-1;
   for(var i=0;i<rows.length;i++)if(rows[i][0]===p.reference&&String(rows[i][4])===String(p.phone)&&rows[i][1]==='booked')idx=i;
   if(idx<0)return out_({ok:false,error:'not_found'});
   if(action==='reschedule'){
     if(!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!/^\d{2}:\d{2}$/.test(p.time))return out_({ok:false,error:'invalid'});
     if(conflict_(s,p.date,p.time,p.reference))return out_({ok:false,error:'unavailable'});
     s.getRange(idx+2,6).setValue(p.date);s.getRange(idx+2,7).setValue(p.time);
     calendar_(rows[idx][3],p.phone,p.date,p.time,rows[idx][7],p.reference);
     notify_('تعديل حجز ميريت '+p.reference,'اتعدل المعاد إلى '+p.date+' '+p.time+'\nالهاتف: '+p.phone);
   }else{
     s.getRange(idx+2,2).setValue('cancelled');
     notify_('إلغاء حجز ميريت '+p.reference,'اتلغى الحجز.\nالهاتف: '+p.phone);
   }
   return out_({ok:true,reference:p.reference});
  }
  var name=String(p.name||'').slice(0,100),phone=String(p.phone||'').slice(0,30),
      date=String(p.date||''),time=String(p.time||''),service=String(p.service||'').slice(0,120);
  if(!name||!/^\+?[\d\s-]{8,16}$/.test(phone)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^\d{2}:\d{2}$/.test(time)||!service)
    return out_({ok:false,error:'invalid'});
  if(conflict_(s,date,time,''))return out_({ok:false,error:'unavailable'});
  var reference=ref_();
  s.appendRow([reference,'booked',new Date(),name,phone,date,time,service,p.language||'']);
  calendar_(name,phone,date,time,service,reference);
  notify_('حجز معاد جديد في ميريت '+reference,
    'شخص سجل حجز:\nالمرجع: '+reference+'\nالاسم المفضل: '+name+'\nالهاتف: '+phone+
    '\nالتاريخ: '+date+' '+time+'\nالخدمة: '+service);
  return out_({ok:true,reference:reference});
 }finally{lock.releaseLock();}
}
