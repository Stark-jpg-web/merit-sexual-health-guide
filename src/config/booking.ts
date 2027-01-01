// Booking is frontend-only: WhatsApp prefilled link, no backend endpoint.
export const BOOKING_ENDPOINT = '';


// Appointment request slots, in Cairo local time. Closing time is exclusive.
export const APPOINTMENT_HOURS = { opensAt: '15:00', closesAt: '21:00', intervalMinutes: 15, workingDays: [0,1,2,3,4] } as const;
