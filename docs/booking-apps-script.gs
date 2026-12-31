/**
 * Merit — Telegram booking confirmation (OTP) backend.
 *
 * Runs as a Google Apps Script web app on Merit's own Google account, so the
 * static GitHub Pages site needs no server of its own:
 *
 *   1. the booking page posts the request to doPost({action:'start'}),
 *   2. the person opens the bot and presses Start, the bot sends a 6-digit
 *      code inside Telegram,
 *   3. the booking page posts the code back to doPost({action:'verify'}).
 *
 * Setup, deployment and the bot itself: docs/booking-setup.md
 *
 * Privacy: one row per booking (preferred name, contact, chosen services, day
 * and time, Telegram chat id) is stored in a private Google Sheet in Merit's
 * account. Nothing is sent anywhere else; the Telegram Bot API only carries
 * the confirmation message to that person's own chat.
 */

var SHEET_TAB = 'bookings';
var HEADER = [
  'id', 'created_at', 'status', 'name', 'age', 'contact_method', 'contact',
  'services', 'date', 'time', 'date2', 'time2', 'code', 'code_expires',
  'attempts', 'tg_chat_id', 'tg_username', 'tg_name', 'confirmed_at', 'language',
];
var CODE_TTL_MINUTES = 15;
var MAX_ATTEMPTS = 5;
var MAX_STARTS_PER_HOUR = 40;

/* ------------------------------------------------------------------ HTTP -- */

function doPost(e) {
  var out;
  try {
    var body = readBody_(e);
    switch (String(body.action || '')) {
      case 'start':
        out = startBooking_(body);
        break;
      case 'verify':
        out = verifyBooking_(body);
        break;
      default:
        out = { ok: false, error: 'unknown_action' };
    }
  } catch (err) {
    out = { ok: false, error: 'server' };
  }
  return jsonOut_(out);
}

/** GET is only a health check, so a wrong URL never looks like a booking. */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (String(p.action || '') === 'health') {
    return jsonOut_({
      ok: true,
      bot_token: prop_('BOT_TOKEN') ? 'set' : 'missing',
      bot_username: prop_('BOT_USERNAME') || '',
      sheet: prop_('SHEET_ID') ? 'set' : 'missing',
      admin_chat: prop_('ADMIN_CHAT_ID') ? 'set' : 'missing',
    });
  }
  return jsonOut_({ ok: true, service: 'merit-booking', post: ['start', 'verify'] });
}

function readBody_(e) {
  var raw = (e && e.postData && e.postData.contents) || '';
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (err) {
      /* fall through to query parameters */
    }
  }
  return (e && e.parameter) || {};
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* -------------------------------------------------------------- bookings -- */

/** Creates a pending booking and returns the deep link that issues the code. */
function startBooking_(body) {
  var name = clean_(body.name, 40);
  var contact = clean_(body.contact, 40);
  var method = clean_(body.contactMethod, 12) || 'whatsapp';
  var services = Array.isArray(body.services)
    ? body.services.slice(0, 12).map(function (s) { return clean_(s, 60); }).filter(String)
    : [];
  var date = clean_(body.date, 10);
  var time = clean_(body.time, 5);
  var date2 = clean_(body.date2, 10);
  var time2 = clean_(body.time2, 5);

  if (name.length < 2 || contact.length < 5 || !services.length) {
    return { ok: false, error: 'invalid' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return { ok: false, error: 'invalid' };
  }
  var username = prop_('BOT_USERNAME');
  if (!username || !prop_('BOT_TOKEN')) return { ok: false, error: 'not_configured' };

  var sh = sheet_();
  if (startsLastHour_(sh) >= MAX_STARTS_PER_HOUR) return { ok: false, error: 'busy' };

  var id = newId_();
  for (var attempt = 0; attempt < 5 && findRow_(sh, id); attempt++) id = newId_();
  sh.appendRow([
    id, new Date(), 'pending', name, clean_(body.age, 3), method, contact,
    services.join(' | '), date, time, date2, time2, '', '', 0, '', '', '', '',
    clean_(body.language, 5),
  ]);
  return {
    ok: true,
    id: id,
    deep_link: 'https://t.me/' + username + '?start=' + id,
    code_ttl_minutes: CODE_TTL_MINUTES,
  };
}

/** Checks the code the bot sent to the person's own Telegram chat. */
function verifyBooking_(body) {
  var id = clean_(body.id, 24);
  var code = clean_(body.code, 8);
  if (!id || !/^\d{6}$/.test(code)) return { ok: false, error: 'invalid' };

  var sh = sheet_();
  var found = findRow_(sh, id);
  if (!found) return { ok: false, error: 'not_found' };

  var status = cell_(found.values, 'status');
  if (status === 'confirmed') return { ok: true, already: true, reference: id };
  if (status !== 'pending') return { ok: false, error: 'not_found' };

  var stored = cell_(found.values, 'code');
  if (!stored) return { ok: false, error: 'no_code' };

  var attempts = Number(cell_(found.values, 'attempts') || 0);
  if (attempts >= MAX_ATTEMPTS) return { ok: false, error: 'locked' };

  var expires = found.values[HEADER.indexOf('code_expires')];
  if (!expires || new Date(expires).getTime() < Date.now()) {
    return { ok: false, error: 'expired' };
  }
  if (String(stored) !== code) {
    setCell_(sh, found.row, 'attempts', attempts + 1);
    return { ok: false, error: 'bad_code', attempts_left: Math.max(0, MAX_ATTEMPTS - attempts - 1) };
  }

  setCell_(sh, found.row, 'status', 'confirmed');
  setCell_(sh, found.row, 'confirmed_at', new Date());
  notifyAdmin_(found.values, id);
  return { ok: true, reference: id };
}

function startsLastHour_(sh) {
  var values = sh.getDataRange().getValues();
  var since = Date.now() - 60 * 60 * 1000;
  var count = 0;
  for (var i = 1; i < values.length; i++) {
    var created = values[i][1];
    if (created instanceof Date && created.getTime() > since) count++;
  }
  return count;
}

function notifyAdmin_(row, id) {
  var admin = prop_('ADMIN_CHAT_ID');
  if (!admin) return;
  sendTelegram_(admin, [
    'حجز متأكد ✅',
    'الاسم: ' + cell_(row, 'name'),
    'التواصل: ' + cell_(row, 'contact_method') + ' — ' + cell_(row, 'contact'),
    'الخدمة: ' + cell_(row, 'services'),
    'المعاد: ' + cell_(row, 'date') + ' ' + cell_(row, 'time'),
    'تليجرام: ' + (cell_(row, 'tg_username') ? '@' + cell_(row, 'tg_username') : cell_(row, 'tg_name') || '—'),
    'رقم الحجز: ' + id,
  ].join('\n'));
}

/* ------------------------------------------------------------------ bot -- */

/**
 * Polls Telegram for new messages. Runs from a 1-minute time trigger that
 * setup() installs. Polling is used instead of a webhook because a webhook
 * cannot point at an Apps Script deployment.
 */
function pollBot() {
  if (!prop_('BOT_TOKEN')) return;
  var offset = Number(prop_('TG_OFFSET') || 0);
  var res = tg_('getUpdates', { offset: offset, timeout: 0, allowed_updates: ['message'] });
  if (!res || !res.ok) return;
  var updates = res.result || [];
  for (var i = 0; i < updates.length; i++) {
    var update = updates[i];
    offset = Math.max(offset, Number(update.update_id) + 1);
    try {
      handleUpdate_(update);
    } catch (err) {
      /* one bad update must not stop the rest */
    }
  }
  if (updates.length) props_().setProperty('TG_OFFSET', String(offset));
}

function handleUpdate_(update) {
  var msg = update.message;
  if (!msg || !msg.chat) return;
  var chatId = msg.chat.id;
  var text = String(msg.text || '').trim();
  var from = msg.from || {};

  if (/^\/start(\s|$)/i.test(text)) {
    var parts = text.split(/\s+/);
    var payload = parts.length > 1 ? parts[1] : '';
    if (payload) return confirmStart_(payload, chatId, from);
    return sendTelegram_(chatId, [
      'أهلاً بيك في ميريت 👋',
      'عشان تأكد حجزك: افتح صفحة الحجز في موقع ميريت، كمّل الفورم، وبعدين دوس «تأكيد على تليجرام».',
      'هيوصلك هنا كود من 6 أرقام تكتبه في الموقع.',
    ].join('\n'));
  }
  if (/^\/(id|myid)(\s|$)/i.test(text)) {
    return sendTelegram_(chatId, 'Chat ID: ' + chatId);
  }
  return sendTelegram_(chatId, 'لو عايز تأكد حجز، ابدأ من صفحة الحجز في موقع ميريت.');
}

/** A person pressed Start on the deep link: send them the code in this chat. */
function confirmStart_(payload, chatId, from) {
  var sh = sheet_();
  var found = findRow_(sh, payload);
  if (!found) {
    return sendTelegram_(chatId, 'الكود ده مش معروف عندنا. ابدأ الحجز من الموقع تاني.');
  }
  if (cell_(found.values, 'status') === 'confirmed') {
    return sendTelegram_(chatId, 'حجزك متأكد خلاص ✅ لو محتاج تغيّره كلمنا على واتساب.');
  }

  var code = String(Math.floor(100000 + Math.random() * 900000));
  var expires = new Date(Date.now() + CODE_TTL_MINUTES * 60000);
  setCell_(sh, found.row, 'code', code);
  setCell_(sh, found.row, 'code_expires', expires);
  setCell_(sh, found.row, 'attempts', 0);
  setCell_(sh, found.row, 'tg_chat_id', chatId);
  setCell_(sh, found.row, 'tg_username', clean_(from.username, 40));
  setCell_(sh, found.row, 'tg_name',
    clean_([from.first_name, from.last_name].filter(String).join(' '), 60));

  var name = cell_(found.values, 'name');
  var services = cell_(found.values, 'services');
  var date = cell_(found.values, 'date');
  var time = cell_(found.values, 'time');

  sendTelegram_(chatId, [
    'أهلاً ' + name + ' 👋',
    'حجزك في ميريت:',
    '• ' + services,
    '• ' + date + ' الساعة ' + time,
    '',
    'كود التأكيد: ' + code,
    'اكتبه في صفحة الحجز عندنا. الكود صالح ' + CODE_TTL_MINUTES + ' دقيقة.',
  ].join('\n'));
}

function tg_(method, params) {
  var token = prop_('BOT_TOKEN');
  if (!token) return null;
  try {
    var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(params || {}),
      muteHttpExceptions: true,
    });
    return JSON.parse(res.getContentText());
  } catch (err) {
    return null;
  }
}

function sendTelegram_(chatId, text) {
  return tg_('sendMessage', { chat_id: chatId, text: text, disable_web_page_preview: true });
}

/* ----------------------------------------------------------------- sheet -- */

function sheet_() {
  var id = prop_('SHEET_ID');
  var ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Merit bookings — Telegram confirmations');
    props_().setProperty('SHEET_ID', ss.getId());
  }
  var sh = ss.getSheetByName(SHEET_TAB);
  if (!sh) {
    sh = ss.insertSheet(SHEET_TAB);
    sh.appendRow(HEADER);
    sh.setFrozenRows(1);
  }
  return sh;
}

function findRow_(sh, id) {
  var values = sh.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) return { row: i + 1, values: values[i] };
  }
  return null;
}

function cell_(row, name) {
  var index = HEADER.indexOf(name);
  return index < 0 ? '' : String(row[index] == null ? '' : row[index]);
}

function setCell_(sh, row, name, value) {
  var col = HEADER.indexOf(name) + 1;
  if (col > 0) sh.getRange(row, col).setValue(value);
}

/* ----------------------------------------------------------- one-off run -- */

/**
 * Run this once from the Apps Script editor after BOT_TOKEN is saved:
 * checks the token, remembers the bot username, removes any webhook, creates
 * the bookings sheet, and installs the 1-minute polling trigger.
 */
function setup() {
  if (!prop_('BOT_TOKEN')) {
    throw new Error('Add BOT_TOKEN first: Project Settings → Script properties.');
  }
  var me = tg_('getMe', {});
  if (!me || !me.ok) {
    throw new Error('Telegram rejected the token: ' + ((me && me.description) || 'unknown'));
  }
  props_().setProperty('BOT_USERNAME', me.result.username);
  tg_('deleteWebhook', { drop_pending_updates: false });
  sheet_();

  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'pollBot') ScriptApp.deleteTrigger(triggers[i]);
  }
  ScriptApp.newTrigger('pollBot').timeBased().everyMinutes(1).create();

  Logger.log('Bot @' + me.result.username + ' ready. Sheet id: ' + prop_('SHEET_ID'));
  return me.result.username;
}

/** Sends one message to ADMIN_CHAT_ID so the team can check the bot works. */
function sendTest() {
  var admin = prop_('ADMIN_CHAT_ID');
  if (!admin) throw new Error('Set ADMIN_CHAT_ID first (send /id to the bot).');
  sendTelegram_(admin, 'اختبار ✅ رسايل ميريت على تليجرام شغالة.');
}

/* --------------------------------------------------------------- helpers -- */

function props_() {
  return PropertiesService.getScriptProperties();
}

function prop_(key) {
  return props_().getProperty(key) || '';
}

function clean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max || 80);
}

function newId_() {
  var alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  var hex = Utilities.getUuid().replace(/-/g, '');
  var out = '';
  for (var i = 0; i < 10; i++) {
    out += alphabet.charAt(parseInt(hex.substr(i * 2, 2), 16) % alphabet.length);
  }
  return out;
}
