# تأكيد الحجز على تليجرام (بوت + كود من 6 أرقام)

لو المستخدم اختار تليجرام، إرسال الطلب بيفتح خطوة التأكيد جوه الصفحة، من غير فتح واتساب. المستخدم بيفتح بوت ميريت من الزرار، بيدوس Start، وبعدين بيرجع يكتب الكود المكوّن من 6 أرقام لتأكيد الحجز.
لو اختار واتساب، الفورم بيجهّز رسالة والمستخدم بيبعتها بنفسه، وبيفضل تأكيد تليجرام متاح كخطوة اختيارية.

الموقع ثابت على GitHub Pages، فالباك إند كله Google Apps Script على حساب ميريت على جوجل: ملف `docs/booking-apps-script.gs`.

## قبل ما تبدأ

- تليجرام على موبايلك (البوت بتاعك لازم يتعمل من حسابك انت).
- حساب جوجل بتاع ميريت (اللي هيتعمل عليه الشيت والـApps Script).

## 1) اعمل البوت في BotFather (دقيقتين)

1. افتح تليجرام، وابحث عن **@BotFather** (اللي جنبه علامة التوثيق الزرقاء).
2. ابعتله `/newbot`.
3. هيقولك اكتب اسم للبوت — اكتب مثلاً: `Merit Booking`.
4. هيقولك اكتب يوزر — لازم ينتهي بـ`bot`، مثلاً: `merit_booking_bot`.
5. هيبعتلك رسالة فيها **التوكن** (سطر طويل فيه نقطتين). ده السر — متبعتهوش لأي حد ولا في الشات.

## 2) حط التوكن في الـVault

هتوصلك رسالة فيها لينك حفظ آمن من Instinct. افتحه، الصق التوكن، واحفظ. متبعتوش في الشات خالص.

## 3) ارفع الباك إند (Apps Script)

1. افتح <https://script.google.com> بنفس حساب جوجل بتاع ميريت، واختار **New project**.
2. امسح الكود اللي موجود، والصق كل محتوى `docs/booking-apps-script.gs`.
3. من الشمال: **Project Settings** → تحت **Script properties** اضغط **Add script property**:

   | Property | Value |
   | --- | --- |
   | `BOT_TOKEN` | التوكن اللي BotFather بعته |
   | `ADMIN_CHAT_ID` | (اختياري) الشات اللي هيوصله تنبيه بكل حجز متأكد |

   `SHEET_ID` و`BOT_USERNAME` بيتحطوا أوتوماتيك لما تشغّل `setup`.
4. من قائمة الدوال فوق اختار **setup** واضغط **Run**. أول مرة جوجل هيطلب موافقات: **Review permissions** → اختار حسابك → **Advanced** → **Go to (unsafe)** → **Allow**. (كلمة unsafe دي بتظهر لأي سكربت انت اللي كتبته، مش معناه إن فيه مشكلة.)
5. `setup` بيعمل: يتأكد من التوكن، يحفظ يوزر البوت، يشيل أي webhook، ينشئ شيت اسمه **Merit bookings — Telegram confirmations** في درايفك، ويضيف مؤقت بيشتغل كل دقيقة (`pollBot`).
6. **Deploy** → **New deployment** → نوع **Web app**:
   - **Execute as**: Me
   - **Who has access**: Anyone
   - اضغط **Deploy** وانسخ لينك الـ**Web app URL** (بينتهي بـ`/exec`).

## 4) اربطه بالموقع

في `src/config/booking.ts` املا القيمتين:

```ts
export const BOOKING_ENDPOINT = 'https://script.google.com/macros/s/XXXX/exec';
export const TELEGRAM_BOT_USERNAME = 'merit_booking_bot'; // من غير @
```

لو أي واحدة منهم فاضية، بلوك التليجرام مش بيظهر في الصفحة خالص والموقع بيفضل زي ما هو.

## 5) اختبر

1. افتح `/booking` وكمّل الفورم.
2. اضغط «ابعت على واتساب» (زي العادي)، وبعده هيظهر بلوك «تأكيد الحجز على تليجرام».
3. اضغط لينك البوت → **Start** → هيوصلك الكود في تليجرام.
4. اكتب الكود في الصفحة → «تم تأكيد حجزك».
5. راجع الشيت: الصف بقى `confirmed` وفيه يوزر تليجرام بتاعه.

للتأكد إن البوت شغال: افتح `<الـexec URL>?action=health` في المتصفح — لازم يرجّع `"bot_token":"set"`.

## حاجات لازم تتقال

- **البوت مش بيقدر يبعت لحد ما الشخص نفسه يدوس Start.** ده قيد في تليجرام نفسه مش في الكود: البوتات مبتفتحش محادثة. عشان كده الخطوة الأولى في البلوك هي «افتح تليجرام ودوس Start»، والكود مش بيتبعت غير بعدها.
- **التأكيد اختياري.** اللي مش عارف يفتح تليجرام بيكمّل على واتساب زي العادي، والحجز بيوصلكم برضه.
- **الكود صالح 15 دقيقة** وبعد 5 محاولات غلط بيتقفل، ولازم يبدأ الحجز من الأول عشان يوصله كود جديد.
- **الشيت فيه بيانات حساسة** (اسم، رقم، الخدمة اللي طلبها). سيبه خاص على حساب ميريت، ومتشاركوش غير مع فريق ميريت.
- **حدود Apps Script المجانية**: المؤقت كل دقيقة بيستهلك حصة صغيرة، والحد اليومي للاستدعاءات في الحساب الشخصي 20,000 — أكتر من كفاية لحجز ميريت.
- **اللينك في الموقع العام**: الـ`/exec` URL عام بطبيعته (زي أي endpoint)، بيقبل `start` و`verify` بس. مفيش فيه أي بيانات بتترجع لحد.

## الحالة الحالية (تم النشر)

- المشروع: **Merit booking bot** على حساب `alibarakathammam@gmail.com` (Apps Script).
- البوت: **@Merithealthchatbot**.
- رابط تطبيق الويب (اللي في `src/config/booking.ts`):
  `https://script.google.com/macros/s/AKfycbxf72EfJrnkMkmXf_8UJ_ghgLpGfSjQVN_qnH_0BDY8-QKL4Bt0cxODYs3fKsVjhuF_Iw/exec`
- الشيت: "Merit bookings — Telegram confirmations" في درايف نفس الحساب (الـID محفوظ في Script Properties).
- المؤقت: `pollBot` كل دقيقة.
- للفحص السريع: افتح `<رابط التطبيق>?action=health` — لازم يرجّع `"bot_token":"set"` واسم البوت.
- تنبيهات الفريق: لسه مش مفعّلة (`ADMIN_CHAT_ID` فاضي). لتفعيلها: ابعت `/id` للبوت من حساب الفريق، وحط الرقم في Script Properties باسم `ADMIN_CHAT_ID`.

## الإصدار التاني (فبراير 2027): حماية وإدارة

النسخة اللي في الريبو بقت فيها حاجات زيادة فوق التأكيد الأساسي، وكلها **مقفولة افتراضيًا** إلا لو ظبطت الخاصية بتاعتها في Script Properties:

| الخاصية | بتعمل إيه |
| --- | --- |
| `TURNSTILE_SECRET` | كابتشا Cloudflare Turnstile. الصفحة لازم تبعت `turnstileToken` وإلا الحجز بيترفض بـ`captcha` |
| `SLOT_CAPACITY` | أقصى عدد حجوزات متأكدة لنفس اليوم والساعة |
| `MIN_AGE` | أقل سن مقبول |
| `REQUIRE_CONSENT` | `yes` يعني الصفحة لازم تبعت `consent: true` |
| `ALLOWED_SERVICES` | أسماء الخدمات المسموحة مفصولة بـ`\|` (فاضي = كل الخدمات) |
| `RETENTION_DAYS` | مسح الصفوف الأقدم من كذا يوم (بعد الزيارة) |

- في البوت: `/cancel` بيعرض حجوزات الشخص الجاية ويلغيها، والتذكير التلقائي بيتبعت الساعة 10 الصبح للي معاده بكرة.
- رسالة الكود فيها الوقت والكود بس — **مفيش اسم ولا اسم خدمة**.
- كل الطلبات بتمشي تحت قفل (LockService) عشان طلبين في نفس اللحظة ميبوظوش الشيت.
- `setup()` بيركّب 3 مؤقتات: `pollBot` كل دقيقة، `sendReminders` كل ساعة، `purgeOld` كل يوم 3 الصبح.
- طريقة التواصل المقبولة: whatsapp / phone / telegram / signal / email.
- بعد أي تعديل: شغّل `setup()` مرة، وبعدين **Deploy → Manage deployments → تعديل → إصدار جديد** على نفس الـdeployment، عشان لينك الـ/exec يفضل زي ما هو والموقع ميقفش.
- فحص سريع: `<رابط التطبيق>?action=health`.


## Appointment request hours

Sunday–Thursday, 15:00–21:00 Cairo time, confirmed by the owner. Slot starts are every 15 minutes, with the last start at 20:45. The shared configuration is in `src/config/booking.ts`. The picker and validator use `src/utils/bookingTime.ts`. Appointment dates may be entered in either order.


## Local development verification

Telegram startup reuses the pending request during React StrictMode effect replay and attaches a fresh response handler after cleanup. A failed start has an explicit retry button. Choosing Telegram does not open WhatsApp automatically.

The endpoint health check reported the configured bot and sheet present. Browser tests mock start and verify responses; they do not send production reservations or real OTP messages. A successful mocked verification does not establish live bot delivery.
