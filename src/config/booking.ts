// Booking reaches Merit through WhatsApp: the site is static, so the visitor's
// own app sends the message. Telegram confirmation (a 6-digit code) is an
// optional extra that needs the Apps Script backend in
// docs/booking-apps-script.gs; see docs/booking-setup.md.
//
// Leave both values empty and the Telegram block never renders.
export const BOOKING_ENDPOINT = '';
export const TELEGRAM_BOT_USERNAME = ''; // without the leading @

export const TELEGRAM_CONFIRM_READY =
  BOOKING_ENDPOINT !== '' && TELEGRAM_BOT_USERNAME !== '';
