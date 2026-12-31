import { describe, expect, it } from 'vitest';
import { validateBooking } from './BookingPage';

describe('booking validation', () => {
  const ok = { name: 'علي', phone: '01155890128', date: '2099-01-01', service: 'فحص HIV', time: '15:00' };
  it('accepts a complete booking', () => expect(validateBooking(ok)).toEqual({}));
  it('rejects missing/past/invalid fields', () => {
    const e = validateBooking({ name: '', phone: '12', date: '2020-01-01', service: '', time: '' });
    expect(Object.keys(e).sort()).toEqual(['date', 'name', 'phone', 'service', 'time']);
  });
});
