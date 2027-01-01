
import {describe,it,expect} from 'vitest';
import {appointmentTimes,formatAppointmentTime} from './bookingTime';
const now=new Date('2027-01-03T14:00:00');
describe('appointment slots',()=>{
 it('offers only Sun–Thu 3–9 pm with fifteen-minute starts',()=>{
  const times=appointmentTimes('2027-01-03',now);
  expect(times).toHaveLength(24);expect(times[0]).toBe('15:00');expect(times[times.length-1]).toBe('20:45');
  expect(times).not.toContain('21:00');expect(times).not.toContain('14:45');
  expect(appointmentTimes('2027-01-08',now)).toEqual([]);
  expect(appointmentTimes('2027-01-09',now)).toEqual([]);
 });
 it('excludes elapsed starts today, but preserves future days',()=>{
  expect(appointmentTimes('2027-01-03',new Date('2027-01-03T15:16:00'))[0]).toBe('15:30');
  expect(appointmentTimes('2027-01-03',new Date('2027-01-03T20:45:00'))).toEqual([]);
  expect(appointmentTimes('2027-01-04',new Date('2027-01-03T23:59:00'))[0]).toBe('15:00');
 });
 it('rejects invalid and past dates',()=>{
  for(const date of ['','junk','2027-02-30','2027-01-02'])expect(appointmentTimes(date,now)).toEqual([]);
 });
 it('formats afternoon values without converting to morning',()=>{
  expect(formatAppointmentTime('15:15','en').toLowerCase()).toContain('3:15');
  expect(formatAppointmentTime('15:15','en').toLowerCase()).toContain('pm');
 });
});
