import { describe, expect, it } from 'vitest';
import { MAX_BOOKING_REQUESTS_PER_DAY, bookingSlotStatus, calendarDates, countBookingRequests, fullBookingDates, loadBookingRequests, recordBookingRequests, emptyBooking, isBookingDateAvailable, maxIso, normalizePhone, displayContact, serviceWeekdays, servicesConflict, todayIso, validateBooking, validatePhone, visitWeekdays, weekdayName } from './BookingPage';
const today = new Date('2026-12-31T10:00:00'); // Thursday
const ok = { ...emptyBooking, name:'علي', age:'25', contact:'01155890128', services:[4], date:'2027-01-03', time:'15:00' }; // Sunday
describe('booking', () => {
  it('normalises phone', () => { expect(normalizePhone('01155890128')).toBe('+201155890128'); expect(normalizePhone('')).toBe(''); });
  it('accepts complete request', () => expect(validateBooking(ok, today)).toEqual({}));
  it('requires name, age, contact, services', () => {
    const e=validateBooking({...ok,name:'',age:'',contact:'12',services:[]},today);
    expect(Object.keys(e).sort()).toEqual(['age','contact','name','services']); });
  it('accepts telegram username', () => expect(validateBooking({...ok,contactMethod:'telegram',contact:'@merit_user'},today)).toEqual({}));
  it('rejects Fri/Sat automatically', () => {
    expect(validateBooking({...ok,date:'2027-01-01'},today).date).toBe('date'); // Friday
    expect(validateBooking({...ok,date:'2027-01-02'},today).date).toBe('date'); }); // Saturday
  it('rejects service on wrong day (PrEP not Wednesday)', () =>
    expect(validateBooking({...ok,services:[1]},today).date).toBe('closed'));
  it('detects day conflict derm(Sun)+internal(Mon), not derm+HIV', () => {
    expect(servicesConflict([7,8])).toBe(true); expect(servicesConflict([7,4])).toBe(false); });
  it('two visits validate both days', () => {
    expect(validateBooking({...ok,services:[7,8],comeTwice:true,date2:'2027-01-04',time2:'16:00'},today)).toEqual({});
    expect(validateBooking({...ok,services:[7,8],comeTwice:true,date2:'2027-01-01',time2:'16:00'},today).date2).toBe('date'); });
  it('calendar highlights only the chosen service days (PrEP Wednesday only)', () => {
    expect(serviceWeekdays([1])).toEqual([3]);
    expect(serviceWeekdays([7,4])).toEqual([0]); // derm Sun + daily service
    expect(serviceWeekdays([7,8])).toEqual([]); // conflict: no shared day
    expect(visitWeekdays([7,8], true)).toEqual([0,1]); // two visits: Sun or Mon
    expect(isBookingDateAvailable('2027-01-06', [1], false, today)).toBe(true); // Wednesday
    expect(isBookingDateAvailable('2027-01-03', [1], false, today)).toBe(false); // Sunday, PrEP off
    expect(isBookingDateAvailable('2027-01-01', [4], false, today)).toBe(false); // Friday off
    expect(isBookingDateAvailable('2027-01-02', [4], false, today)).toBe(false); // Saturday off
    expect(calendarDates(today, 7)[0]).toBe('2026-12-27'); // Sunday of that week
    expect(weekdayName(3, 'ar')).toContain('الأربعاء'); });
  it('two visits must together cover both services', () => {
    expect(validateBooking({...ok,services:[7,8],comeTwice:true,date:'2027-01-03',date2:'2027-01-10',time2:'16:00'},today).date2).toBe('closed'); });
  it('validates phone numbers and international codes', () => {
    expect(validatePhone('01155890128', '+20')).toBe('');
    expect(validatePhone('01012345678', '+20')).toBe('');
    expect(validatePhone('01312345678', '+20')).toBe('phone'); // 013 is not an Egyptian mobile prefix
    expect(validatePhone('0115589012', '+20')).toBe('phone'); // too short
    expect(validatePhone('+966501234567', '+20')).toBe('international'); // دا لو رقم دولي اختار المفتاح
    expect(validatePhone('+966501234567', '+966')).toBe('');
    expect(validatePhone('00966501234567', '+966')).toBe('');
    expect(validatePhone('966501234567', '+20')).toBe('international'); // code without +
    expect(validatePhone('0501234567', '+966')).toBe('');
    expect(validatePhone('@merit_user', '+20', 'telegram')).toBe('');
    expect(validateBooking({...ok, contact:'+966501234567'}, today).contact).toBe('international');
    expect(validateBooking({...ok, contact:'+966501234567', countryCode:'+966'}, today)).toEqual({});
    expect(displayContact({...ok, contact:'01155890128'})).toBe('+201155890128'); });
  it('window/time bounds', () => {
    expect(validateBooking({...ok,date:maxIso(today)},today).date).toBeUndefined();
    expect(validateBooking({...ok,time:'03:00'},today).time).toBe('time');
    expect(todayIso(today)).toBe('2026-12-31'); });
});

describe('booking validation regressions',()=>{
 it('rejects missing fields, numeric names and invalid services',()=>{
   expect(validateBooking({},today)).toHaveProperty('name');
   expect(validateBooking({...ok,name:'123'},today)).toHaveProperty('name');
   expect(validateBooking({...ok,services:[999]},today)).toHaveProperty('services');
   expect(validateBooking({...ok,services:[4,4]},today)).toHaveProperty('services');
 });
 it('accepts Arabic and Persian digits',()=>{
   expect(validatePhone('٠١١٥٥٨٩٠١٢٨')).toBe('');
   expect(validateBooking({...ok,age:'۲۵'},today)).toEqual({});
 });
 it('rejects impossible dates, off-grid times and same-day duplicate visits',()=>{
   expect(validateBooking({...ok,date:'2027-02-30'},today)).toHaveProperty('date');
   expect(validateBooking({...ok,time:'15:07'},today)).toHaveProperty('time');
   expect(validateBooking({...ok,comeTwice:true,date2:ok.date,time2:'16:00'},today)).toHaveProperty('date2');
 });
 it('rejects combinations which cannot be covered by two visits',()=>{
   expect(validateBooking({...ok,services:[7,8,1],comeTwice:true,date2:'2027-01-04',time2:'16:00'},today)).toHaveProperty('services');
 });
});

describe('minimum age and specific name messages',()=>{
 it.each(['15','16','١٦','۱۶'])('rejects underage %s',age=>{
   expect(validateBooking({...ok,age},today).age).toBe('ageMinimum');
 });
 it.each(['17','١٧','۱۷'])('accepts minimum age %s',age=>{
   expect(validateBooking({...ok,age},today)).toEqual({});
 });
 it.each(['6','123','٦','۶','Ali6'])('reports numbers in name %s',name=>{
   expect(validateBooking({...ok,name},today).name).toBe('nameNumber');
 });
 it.each(['ع','A','عَ','A-'])('requires two actual letters %s',name=>{
   expect(validateBooking({...ok,name},today).name).toBe('nameShort');
 });
 it.each(['علي','Al','Li Wei','أحمد علي'])('accepts valid name %s',name=>{
   expect(validateBooking({...ok,name},today)).toEqual({});
 });
});

describe('working-time submission',()=>{
 it('accepts each offered quarter-hour and rejects out-of-hours and malformed values',()=>{
   for(let minute=15*60;minute<21*60;minute+=15){
    const time=String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
    expect(validateBooking({...ok,time},today).time).toBeUndefined();
   }
   for(const time of ['02:15','14:45','21:00','15:16','15:15:00','']){
    expect(validateBooking({...ok,time},today).time).toBe('time');
   }
 });
});

describe('visits can be entered in either order',()=>{
 it('accepts January 13 followed by January 3 when both selected services are covered',()=>{
   expect(validateBooking({...ok,services:[1,7],comeTwice:true,date:'2027-01-13',date2:'2027-01-03',time2:'16:00'},today)).toEqual({});
 });
 it('still rejects an earlier date which does not cover the missing service',()=>{
   expect(validateBooking({...ok,services:[1,7],comeTwice:true,date:'2027-01-13',date2:'2027-01-06',time2:'16:00'},today).date2).toBe('closed');
 });
 it('still rejects dates before today',()=>{
   expect(validateBooking({...ok,services:[1,7],comeTwice:true,date:'2027-01-13',date2:'2026-12-27',time2:'16:00'},today).date2).toBe('date');
 });

  it('caps requests per device: one per slot, max per day, full dates listed', () => {
    const slot={date:'2027-01-03',time:'15:00'};
    expect(bookingSlotStatus([],slot.date,slot.time)).toBe('ok');
    const one=recordBookingRequests([],[slot]);
    expect(countBookingRequests(one,slot.date)).toBe(1);
    expect(bookingSlotStatus(one,slot.date,slot.time)).toBe('slotFull');
    expect(bookingSlotStatus(one,slot.date,'16:00')).toBe('ok');
    expect(recordBookingRequests(one,[slot])).toEqual(one);
    const full=recordBookingRequests(one,[{date:slot.date,time:'16:00'},{date:slot.date,time:'17:00'}]);
    expect(countBookingRequests(full,slot.date)).toBe(MAX_BOOKING_REQUESTS_PER_DAY);
    expect(bookingSlotStatus(full,slot.date,'18:00')).toBe('dayFull');
    expect(fullBookingDates(full)).toEqual([slot.date]);
    expect(bookingSlotStatus(full,'2027-01-04','15:00')).toBe('ok');
    expect(loadBookingRequests({getItem:()=>'not json'})).toEqual([]);
    expect(loadBookingRequests({getItem:()=>JSON.stringify([slot,{date:'x',time:'y'}])})).toEqual([slot]);
  });
});
