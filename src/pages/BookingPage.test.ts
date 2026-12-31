import { describe, expect, it } from 'vitest';
import { emptyBooking, maxIso, normalizePhone, servicesConflict, todayIso, validateBooking } from './BookingPage';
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
    expect(validateBooking({...ok,services:[7,8],comeTwice:true,date2:'2027-01-04',time2:'12:00'},today)).toEqual({});
    expect(validateBooking({...ok,services:[7,8],comeTwice:true,date2:'2027-01-01',time2:'12:00'},today).date2).toBe('date'); });
  it('window/time bounds', () => {
    expect(validateBooking({...ok,date:maxIso(today)},today).date).toBeUndefined();
    expect(validateBooking({...ok,time:'03:00'},today).time).toBe('time');
    expect(todayIso(today)).toBe('2026-12-31'); });
});
