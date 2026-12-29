import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Forward, MessageCircle, SendHorizonal, X } from 'lucide-react';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { useNewsArticles } from '../../pages/NewsPage';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { askSiteAssistant, type AssistantAnswer } from '../../utils/siteAssistant';
import { buildAssistantDocs } from './buildAssistantDocs';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ForwardArrow } from '../ui/DirIcon';

type Message =
  | { role: 'user'; text: string }
  | { role: 'assistant'; answer: AssistantAnswer };

const SUGGESTION_FALLBACKS = [
  'مارست جنس بدون واقي امبارح، أعمل إيه بخصوص PEP؟',
  'امتى تحليل HIV يدي نتيجة موثوقة؟',
  'إيه هو PrEP ولمين؟',
  'إيه اللقاحات اللي المفروض آخدها وفين؟',
  'إزاي بيتم إعفاء المتعايشين من التجنيد؟',
  'إيه خدمات ميريت وإزاي أطلب خدمة؟',
];

/**
 * «اسأل ميريت» — a personal-assistant style panel that answers only from
 * this site's own bundled content. No AI, no network calls, and questions
 * are kept only in memory for the open panel: never stored or sent.
 */
export function SiteAssistant() {
  const { t, dir } = useI18n();
  const content = useContent();
  const { articles } = useNewsArticles();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const docs = useMemo(
    () => buildAssistantDocs(content, articles, t),
    [content, articles, t],
  );

  useBodyScrollLock(open);
  useFocusTrap({
    active: open,
    containerRef: panelRef,
    onEscape: () => setOpen(false),
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question) return;
    const answer = askSiteAssistant(docs, question);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: question },
      { role: 'assistant', answer },
    ]);
    setInput('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const suggestions = SUGGESTION_FALLBACKS.map((fallback, i) =>
    t(`assistant.suggestion.${i}`, fallback),
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="print:hidden fixed end-5 z-30 inline-flex items-center gap-2 rounded-full bg-primary text-primary-ink ps-4 pe-5 h-[52px] sm:h-[56px] text-[15px] font-bold shadow-[0_4px_12px_rgba(14,58,66,0.18)] transition hover:opacity-95"
        style={{
          bottom:
            'calc(env(safe-area-inset-bottom, 0px) + 5.75rem)',
        }}
      >
        <MessageCircle className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
        <span>{t('assistant.button', 'اسأل ميريت')}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end bg-black/50 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={t('assistant.title', 'اسأل ميريت')}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            ref={panelRef}
            tabIndex={-1}
            className="expand-transition flex w-full flex-col overflow-hidden border border-border bg-surface shadow-modal outline-none h-[92dvh] rounded-t-3xl sm:h-[min(660px,92dvh)] sm:w-[430px] sm:rounded-3xl"
          >
            <div className="flex items-start gap-3 border-b border-border px-5 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-primary">
                <MessageCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="m-0 text-[17px] font-bold text-text">
                  {t('assistant.title', 'اسأل ميريت')}
                </h2>
                <p className="m-0 text-[12.5px] text-text-muted">
                  {t('assistant.subtitle', 'إجابات من محتوى الموقع فقط')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('assistant.close', 'إغلاق')}
                className="rounded-lg p-1.5 text-text-muted transition hover:bg-surface-muted hover:text-text"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="thin-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4"
              aria-live="polite"
            >
              <div className="max-w-[92%] rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3 text-[14.5px] leading-relaxed text-text">
                {t(
                  'assistant.greeting',
                  'أهلاً، أنا مساعد ميريت. اسألني عن الفحص أو الوقاية أو اللقاحات أو الخدمات أو أي حاجة في الدليل، وهجاوبك من محتوى الموقع فقط.',
                )}
              </div>

              {messages.map((message, i) =>
                message.role === 'user' ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[88%] rounded-2xl rounded-se-md bg-primary px-4 py-3 text-[14.5px] leading-relaxed text-primary-ink">
                      {message.text}
                    </div>
                  </div>
                ) : (
                  <AssistantAnswerBubble
                    key={i}
                    answer={message.answer}
                    onNavigate={() => setOpen(false)}
                  />
                ),
              )}

              {messages.length === 0 && (
              <div className="space-y-2 pt-1">
                <p className="m-0 text-[12.5px] font-bold text-text-muted">
                  {t('assistant.suggestedLabel', 'أسئلة مقترحة')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => ask(suggestion)}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-start text-[13px] font-bold text-primary transition hover:bg-accent-soft"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
              )}
            </div>

            <div className="border-t border-border px-4 pb-4 pt-3" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}>
              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  aria-label={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  className="h-12 min-w-0 flex-1 rounded-2xl border border-border bg-surface px-4 text-[15px] text-text outline-none placeholder:text-text-subtle focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label={t('assistant.send', 'إرسال')}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-ink transition hover:opacity-95 disabled:opacity-40"
                >
                  <SendHorizonal
                    className={`h-5 w-5 ${dir === 'rtl' ? '-scale-x-100' : ''}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              </form>
              <p className="m-0 mt-2.5 text-center text-[11.5px] leading-relaxed text-text-subtle">
                {t(
                  'assistant.privacy',
                  'أسئلتك لا تُحفظ ولا تُرسل لأي مكان — البحث بيتم داخل متصفحك من محتوى الموقع فقط.',
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AssistantAnswerBubble({
  answer,
  onNavigate,
}: {
  answer: AssistantAnswer;
  onNavigate: () => void;
}) {
  const { t } = useI18n();
  const [best, ...related] = answer.hits;

  return (
    <div className="max-w-[94%] space-y-3">
      {answer.urgent && (
        <div className="rounded-2xl border border-urgent-text/30 bg-urgent-soft px-4 py-3 text-urgent-text">
          <p className="m-0 flex items-center gap-2 text-[14.5px] font-bold">
            <AlertTriangle className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
            {t('assistant.urgentTitle', 'ده ممكن يكون عاجل')}
          </p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            {t(
              'assistant.urgentBody',
              'لو التعرض كان خلال آخر 72 ساعة، ما تستناش — PEP بيشتغل أفضل كل ما بدأ بدري. افتح صفحة الطوارئ دلوقتي.',
            )}
          </p>
          <Link
            to="/urgent"
            onClick={onNavigate}
            className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4"
          >
            {t('assistant.urgentCta', 'افتح صفحة الطوارئ')}
            <ForwardArrow className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      )}

      {answer.confident && best ? (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[12px] font-bold text-primary">
            {t('assistant.fromSite', 'حسب محتوى الموقع:')}
          </p>
          {best.heading && (
            <p className="m-0 mt-1.5 text-[13px] font-bold text-text">
              {best.heading}
            </p>
          )}
          <p className="m-0 mt-1 text-[14.5px] leading-relaxed text-text">
            {best.excerpt}
          </p>
          <Link
            to={best.doc.route}
            onClick={onNavigate}
            className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline underline-offset-4"
          >
            {t('assistant.readMore', 'اقرأ الصفحة كاملة')}: {best.doc.title}
            <ForwardArrow className="h-4 w-4" strokeWidth={2} />
          </Link>
          {related.length > 0 && (
            <div className="mt-3 border-t border-border pt-2.5">
              <p className="m-0 text-[12px] font-bold text-text-muted">
                {t('assistant.related', 'ممكن يهمك كمان:')}
              </p>
              <ul className="m-0 mt-1.5 list-none space-y-1 p-0">
                {related.map((hit) => (
                  <li key={hit.doc.id}>
                    <Link
                      to={hit.doc.route}
                      onClick={onNavigate}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline underline-offset-4"
                    >
                      <Forward className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />
                      {hit.doc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[14.5px] leading-relaxed text-text">
            {t(
              'assistant.noMatch',
              'مش لاقي إجابة في محتوى الموقع. جرّب كلمات مختلفة، أو ابعت لميريت على واتساب وهنساعدك.',
            )}
          </p>
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-wa-green px-4 py-2.5 text-[14px] font-bold text-[#052E16] transition hover:opacity-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t('assistant.whatsapp', 'ابعت لميريت على واتساب')}
          </a>
        </div>
      )}
    </div>
  );
}
