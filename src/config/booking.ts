// Booking reaches Merit through WhatsApp: the site is static, so the visitor's
// own app sends the message. Telegram confirmation (a 6-digit code) is an
// optional extra that needs the Apps Script backend in
// docs/booking-apps-script.gs; see docs/booking-setup.md.
//
// Leave both values empty and the Telegram block never renders.
export const BOOKING_ENDPOINT: string =
  'https://script.google.com/macros/s/AKfycbxf72EfJrnkMkmXf_8UJ_ghgLpGfSjQVN_qnH_0BDY8-QKL4Bt0cxODYs3fKsVjhuF_Iw/exec';
export const TELEGRAM_BOT_USERNAME: string = 'Merithealthchatbot'; // without the leading @

export const TELEGRAM_CONFIRM_READY =
  BOOKING_ENDPOINT !== '' && TELEGRAM_BOT_USERNAME !== '';

// Cairo working hours confirmed by the owner. Closing time is exclusive.
export const APPOINTMENT_HOURS = { opensAt: '15:00', closesAt: '21:00', intervalMinutes: 15, workingDays: [0,1,2,3,4] } as const;
