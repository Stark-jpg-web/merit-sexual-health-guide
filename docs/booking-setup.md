# طلب خدمة / حجز معاد

فرونت إند بس، من غير أي باك إند: الفورم في `/booking` (والمساعد) بيجهز رسالة واتساب جاهزة بالبيانات، والمستخدم يدوس إرسال بنفسه في واتساب. مفيش Apps Script ولا سيرفر ولا تخزين على الموقع.


## Appointment request hours

Sunday–Thursday, 15:00–21:00 Cairo time, confirmed by the owner. Slot starts are every 15 minutes, with the last start at 20:45. The shared configuration is in `src/config/booking.ts`. The picker and validator use `src/utils/bookingTime.ts`. These are requested times requiring team confirmation, not live availability.
