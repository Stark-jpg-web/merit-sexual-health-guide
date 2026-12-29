import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, MessageCircle, SendHorizonal, X } from 'lucide-react';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { useNewsArticles } from '../../pages/NewsPage';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { askSiteAssistant, type AssistantAnswer } from '../../utils/siteAssistant';
import { logAssistantQuestion } from '../../utils/assistantLog';
import { buildAssistantDocs } from './buildAssistantDocs';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ForwardArrow } from '../ui/DirIcon';

type Message =
  | { role: 'user'; text: string }
  | { role: 'loading' }
  | { role: 'assistant'; answer: AssistantAnswer };

const ANSWER_DELAY_MS = 900;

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
 * this site's own bundled content. No AI. Questions and answers are logged
 * anonymously (no personal data) so the assistant can improve; answered
 * questions are deleted from the log.
 */
export function SiteAssistant() {
  const { t, dir, lang } = useI18n();
  const content = useContent();
  const { articles } = useNewsArticles();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const answerTimerRef = useRef<number | null>(null);
  const pendingAnswerRef = useRef<AssistantAnswer | null>(null);
  const loading = messages.some((message) => message.role === 'loading');

  const finishLoading = () => {
    if (answerTimerRef.current !== null) {
      window.clearTimeout(answerTimerRef.current);
      answerTimerRef.current = null;
    }
    const answer = pendingAnswerRef.current;
    pendingAnswerRef.current = null;
    if (answer) {
      setMessages((prev) =>
        prev.map((message) =>
          message.role === 'loading' ? { role: 'assistant', answer } : message,
        ),
      );
    }
  };

  const closePanel = () => {
    finishLoading();
    setOpen(false);
  };

  useEffect(
    () => () => {
      if (answerTimerRef.current !== null) {
        window.clearTimeout(answerTimerRef.current);
      }
    },
    [],
  );

  const docs = useMemo(
    () => buildAssistantDocs(content, articles, t),
    [content, articles, t],
  );

  useBodyScrollLock(open);
  useFocusTrap({
    active: open,
    containerRef: panelRef,
    onEscape: closePanel,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (open && !loading && messages.length > 0) inputRef.current?.focus();
  }, [open, loading, messages.length]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question || loading) return;
    const answer = askSiteAssistant(docs, question);
    const best = answer.confident ? answer.hits[0] : undefined;
    logAssistantQuestion({
      question,
      answer: best ? best.excerpt : 'NO_MATCH',
      matchedDoc: best ? `${best.doc.id} — ${best.doc.title}` : '',
      confident: answer.confident,
      language: lang,
      page: window.location.pathname,
    });
    pendingAnswerRef.current = answer;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: question },
      { role: 'loading' },
    ]);
    setInput('');
    answerTimerRef.current = window.setTimeout(finishLoading, ANSWER_DELAY_MS);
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
            if (e.target === e.currentTarget) closePanel();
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
                <p className="m-0 text-[12.5px] font-semibold text-text-muted">
                  {t('assistant.subtitle', 'إجابات من محتوى الموقع فقط')}
                </p>
              </div>
              <button
                type="button"
                onClick={closePanel}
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
                <p className="m-0">
                  {t(
                    'assistant.greeting',
                    'أهلاً، أنا مساعد ميريت. اسألني عن الفحص أو الوقاية أو اللقاحات أو الخدمات أو أي حاجة في الدليل، وهجاوبك من محتوى الموقع فقط.',
                  )}
                </p>
                <p className="m-0 mt-2 text-[13px] font-medium leading-relaxed text-text-muted">
                  {t(
                    'assistant.detailHint',
                    'اكتب المزيد من التفاصيل للحصول على إجابة أدق، زي: حرقان في البول، إفرازات، حبوب حمرا في الضهر، حكة في العانة، قرحة مش بتوجع، الكاندوم اتقطع…',
                  )}
                </p>
              </div>

              {messages.map((message, i) =>
                message.role === 'loading' ? (
                  <div
                    key={i}
                    role="status"
                    aria-label={t(
                      'assistant.loading',
                      'جاري البحث في محتوى الموقع…',
                    )}
                    className="flex w-fit items-center gap-1.5 rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3.5"
                  >
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-primary motion-safe:animate-bounce"
                        style={{ animationDelay: `${dot * 150}ms` }}
                      />
                    ))}
                  </div>
                ) : message.role === 'user' ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[88%] rounded-2xl rounded-se-md bg-primary px-4 py-3 text-[14.5px] leading-relaxed text-primary-ink">
                      {message.text}
                    </div>
                  </div>
                ) : (
                  <AssistantAnswerBubble
                    key={i}
                    answer={message.answer}
                    onNavigate={closePanel}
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
                      disabled={loading}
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
                  disabled={loading}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  aria-label={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  className="h-12 min-w-0 flex-1 rounded-2xl border border-border bg-surface px-4 text-[15px] text-text outline-none font-medium placeholder:text-text-muted focus:border-primary disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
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
              <p className="m-0 mt-2.5 text-center text-[12px] font-medium leading-relaxed text-text-muted">
                {t(
                  'assistant.privacy',
                  'أسئلتك بتتسجل بشكل مجهول (السؤال والإجابة بس، من غير اسم أو بيانات شخصية) عشان نحسّن المساعد، والأسئلة اللي اتجاوب عليها بتتمسح من السجل.',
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
  const [best] = answer.hits;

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
        </div>
      ) : (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[14.5px] leading-relaxed text-text">
            {t(
              'assistant.noMatch',
              'مش لاقي إجابة في محتوى الموقع. جرّب كلمات مختلفة، أو ابعت لميريت على واتساب وهنساعدك.',
            )}
          </p>
          <p className="m-0 mt-2 text-[13px] font-medium leading-relaxed text-text-muted">
            {t(
              'assistant.noMatchHint',
              'اكتب المزيد من التفاصيل للحصول على إجابة أدق: العرض، ومكانه في الجسم، ومن إمتى — زي «حرقان في البول من يومين» أو «حبوب حمرا في الضهر» أو «حكة في العانة».',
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
