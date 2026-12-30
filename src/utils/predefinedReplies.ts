/**
 * Predefined assistant replies («ردود مسبقة»), generated at runtime from
 * the site content already bundled for the current language.
 *
 * Ali asked for more than 1,500 predefined replies PER LANGUAGE, all in
 * one request. Storing 15,000+ hand-written Q&A pairs would bloat the
 * bundle and drift from the guide, so instead compact per-language
 * question templates are crossed with every topic (doc) and every
 * passage heading already on the site:
 *
 *   templates (intents) × topics × passage headings  →  1,500+ replies
 *   in each of ar/en/fr/es/de/tr/sw/ur/zh/hi.
 *
 * Every answer is a verbatim excerpt (≤320 chars) of an existing site
 * passage — no new medical facts are invented here, and when the guide
 * text changes the replies change with it. Only the templates below
 * ship in the bundle (a few KB); the replies themselves are built once,
 * lazily, when the assistant first opens in a language.
 */
import type { AssistantDoc } from './siteAssistant';
import type { LangCode } from '../i18n/languages';
import { normalizeArabic } from './normalizeArabic';

export interface PredefinedReply {
  /** Stable id: `<docId>#<passageIndex>:<templateIndex>`. */
  id: string;
  lang: LangCode;
  /** The predefined question, in the reply's language. */
  question: string;
  /** Verbatim excerpt of a site passage (never generated text). */
  answer: string;
  docId: string;
  heading?: string;
  /** Normalized topic+heading tokens used for keyword matching. */
  matchTokens: string[];
  /** Normalized question tokens joined, for exact matching. */
  questionKey: string;
}

/** Ali: more than 1,500 predefined replies in every language. */
export const MIN_PREDEFINED_REPLIES_PER_LANGUAGE = 1500;
/** Cap so runtime memory stays modest on low-end phones. */
const MAX_PREDEFINED_REPLIES = 2200;
const ANSWER_MAX_CHARS = 320;

/**
 * Question templates per language. `{topic}` is the doc title and
 * `{heading}` the passage heading, both taken from the site content in
 * that language, so the questions read naturally in each language
 * (Egyptian dialect for Arabic, per Ali's standing rule).
 */
const TEMPLATES: Record<LangCode, string[]> = {
  ar: [
    'كلمني عن {topic}',
    'عايز أعرف عن {topic}',
    'إيه اللي الموقع بيقوله عن {topic}؟',
    'اشرحلي {heading} في {topic}',
    'عايز تفاصيل عن {heading} بخصوص {topic}',
    'لخصلي {heading} في {topic}',
    'معلومات أكتر عن {heading} و{topic}',
    'إيه أهم حاجة أعرفها عن {topic}؟',
  ],
  en: [
    'Tell me about {topic}',
    'I want to know about {topic}',
    'What does the site say about {topic}?',
    'Explain {heading} in {topic}',
    'I want details about {heading} regarding {topic}',
    'Summarize {heading} in {topic}',
    'More information about {heading} and {topic}',
    'What is the most important thing to know about {topic}?',
  ],
  fr: [
    'Parle-moi de {topic}',
    'Je veux en savoir plus sur {topic}',
    'Que dit le site sur {topic} ?',
    'Explique {heading} dans {topic}',
    'Je veux des détails sur {heading} concernant {topic}',
    'Résume {heading} dans {topic}',
    "Plus d'informations sur {heading} et {topic}",
    "Quelle est la chose la plus importante à savoir sur {topic} ?",
  ],
  es: [
    'Háblame de {topic}',
    'Quiero saber sobre {topic}',
    '¿Qué dice el sitio sobre {topic}?',
    'Explica {heading} en {topic}',
    'Quiero detalles sobre {heading} en relación con {topic}',
    'Resume {heading} en {topic}',
    'Más información sobre {heading} y {topic}',
    '¿Qué es lo más importante que debo saber sobre {topic}?',
  ],
  de: [
    'Erzähl mir von {topic}',
    'Ich möchte mehr über {topic} wissen',
    'Was sagt die Website über {topic}?',
    'Erkläre {heading} in {topic}',
    'Ich möchte Details zu {heading} im Zusammenhang mit {topic}',
    'Fasse {heading} in {topic} zusammen',
    'Mehr Informationen über {heading} und {topic}',
    'Was ist das Wichtigste, das ich über {topic} wissen sollte?',
  ],
  tr: [
    'Bana {topic} hakkında anlat',
    '{topic} hakkında bilgi almak istiyorum',
    'Site {topic} hakkında ne diyor?',
    '{topic} içinde {heading} konusunu açıkla',
    '{topic} ile ilgili {heading} hakkında ayrıntı istiyorum',
    '{topic} içinde {heading} konusunu özetle',
    '{heading} ve {topic} hakkında daha fazla bilgi',
    '{topic} hakkında bilmem gereken en önemli şey nedir?',
  ],
  sw: [
    'Niambie kuhusu {topic}',
    'Nataka kujua kuhusu {topic}',
    'Tovuti inasema nini kuhusu {topic}?',
    'Eleza {heading} katika {topic}',
    'Nataka maelezo kuhusu {heading} kuhusiana na {topic}',
    'Fupisha {heading} katika {topic}',
    'Taarifa zaidi kuhusu {heading} na {topic}',
    'Ni jambo gani muhimu zaidi kujua kuhusu {topic}?',
  ],
  ur: [
    'مجھے {topic} کے بارے میں بتائیں',
    'میں {topic} کے بارے میں جاننا چاہتا ہوں',
    'ویب سائٹ {topic} کے بارے میں کیا کہتی ہے؟',
    '{topic} میں {heading} کی وضاحت کریں',
    'مجھے {topic} کے حوالے سے {heading} کی تفصیلات چاہئیں',
    '{topic} میں {heading} کا خلاصہ بتائیں',
    '{heading} اور {topic} کے بارے میں مزید معلومات',
    '{topic} کے بارے میں سب سے اہم بات کیا ہے؟',
  ],
  zh: [
    '跟我讲讲{topic}',
    '我想了解{topic}',
    '网站上关于{topic}说了什么？',
    '解释一下{topic}中的{heading}',
    '我想知道{topic}里{heading}的细节',
    '总结一下{topic}中的{heading}',
    '关于{heading}和{topic}的更多信息',
    '关于{topic}最重要的是什么？',
  ],
  hi: [
    'मुझे {topic} के बारे में बताइए',
    'मैं {topic} के बारे में जानना चाहता हूँ',
    'वेबसाइट {topic} के बारे में क्या कहती है?',
    '{topic} में {heading} समझाइए',
    'मुझे {topic} के संबंध में {heading} का विवरण चाहिए',
    '{topic} में {heading} का सारांश बताइए',
    '{heading} और {topic} के बारे में अधिक जानकारी',
    '{topic} के बारे में सबसे महत्वपूर्ण बात क्या है?',
  ],
};


/**
 * Sentence-level templates: `{phrase}` is the opening words of a site
 * sentence and the answer is that sentence verbatim, so each reply is a
 * distinct question about a distinct piece of site content.
 */
const SENTENCE_TEMPLATES: Record<LangCode, string[]> = {
  ar: ['إيه المقصود بـ«{phrase}» في {topic}؟', 'اشرحلي جملة «{phrase}» من {topic}'],
  en: ['What does “{phrase}” mean in {topic}?', 'Explain the sentence “{phrase}” from {topic}'],
  fr: ['Que signifie « {phrase} » dans {topic} ?', 'Explique la phrase « {phrase} » de {topic}'],
  es: ['¿Qué significa «{phrase}» en {topic}?', 'Explica la frase «{phrase}» de {topic}'],
  de: ['Was bedeutet „{phrase}“ in {topic}?', 'Erkläre den Satz „{phrase}“ aus {topic}'],
  tr: ['{topic} içinde “{phrase}” ne anlama geliyor?', '{topic} içindeki “{phrase}” cümlesini açıkla'],
  sw: ['“{phrase}” inamaanisha nini katika {topic}?', 'Eleza sentensi “{phrase}” kutoka {topic}'],
  ur: ['{topic} میں «{phrase}» کا کیا مطلب ہے؟', '{topic} کے جملے «{phrase}» کی وضاحت کریں'],
  zh: ['{topic}中的“{phrase}”是什么意思？', '解释一下{topic}里的这句话：“{phrase}”'],
  hi: ['{topic} में “{phrase}” का क्या मतलब है?', '{topic} के वाक्य “{phrase}” को समझाइए'],
};

/**
 * Street/discourse openers per language (Ali: كلام شوارع), used only as
 * extra phrasing variants if a language's content ever produced fewer
 * than the minimum replies on its own.
 */
const OPENERS: Record<LangCode, string[]> = {
  ar: ['بص، ', 'يعني ', 'طيب، ', 'بصراحة، '],
  en: ['Hey, ', 'So, ', 'Well, ', 'Honestly, '],
  fr: ['Bon, ', 'Ben, ', 'Écoute, ', 'Franchement, '],
  es: ['Bueno, ', 'Oye, ', 'Mira, ', 'Sinceramente, '],
  de: ['Also, ', 'Na ja, ', 'Hör mal, ', 'Ehrlich gesagt, '],
  tr: ['Yani, ', 'Bak, ', 'Şey, ', 'Açıkçası, '],
  sw: ['Sasa, ', 'Basi, ', 'Sikiliza, ', 'Kwa kweli, '],
  ur: ['اچھا، ', 'سنو، ', 'دیکھو، ', 'سچ کہوں تو، '],
  zh: ['那个，', '其实，', '听我说，', '说实话，'],
  hi: ['अच्छा, ', 'सुनो, ', 'देखो, ', 'सच कहूँ तो, '],
};

const TOKEN_RE = /[\p{L}\p{M}\p{N}]+(?:[=\-][\p{L}\p{M}\p{N}]+)*/gu;
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

/** Normalized tokens for matching (Arabic folds + CJK bigrams). */
export function replyTokens(text: string): string[] {
  const normalized = normalizeArabic(text ?? '')
    .replace(/ی/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ہھ]/g, 'ه')
    .replace(/ے/g, 'ي');
  const raw = normalized.match(TOKEN_RE) ?? [];
  const tokens: string[] = [];
  for (const token of raw) {
    if (!CJK_RE.test(token)) {
      tokens.push(token);
      continue;
    }
    let run = '';
    let runIsCjk: boolean | null = null;
    const flush = () => {
      if (!run) return;
      if (!runIsCjk || run.length === 1) tokens.push(run);
      else for (let i = 0; i + 1 < run.length; i += 1) tokens.push(run.slice(i, i + 2));
      run = '';
    };
    for (const ch of token) {
      const isCjk = CJK_RE.test(ch);
      if (runIsCjk === null || isCjk === runIsCjk) {
        run += ch;
        runIsCjk = isCjk;
      } else {
        flush();
        run = ch;
        runIsCjk = isCjk;
      }
    }
    flush();
  }
  return tokens;
}

function excerptOf(text: string): string {
  const trimmed = (text ?? '').trim();
  if (trimmed.length <= ANSWER_MAX_CHARS) return trimmed;
  const cut = trimmed.lastIndexOf(' ', ANSWER_MAX_CHARS);
  return trimmed.slice(0, cut > ANSWER_MAX_CHARS / 2 ? cut : ANSWER_MAX_CHARS).trimEnd();
}

interface Candidate {
  reply: PredefinedReply;
  /** Generation phase; lower phases are kept first when capping. */
  phase: number;
  passageIndex: number;
  docIndex: number;
}


function sentencesOf(text: string): string[] {
  return (text.match(/[^.!؟?؛;…。！？\n]+[.!؟?؛;…。！？]?/g) ?? [])
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 15);
}

function phraseOf(sentence: string, lang: LangCode): string {
  if (lang === 'zh') return sentence.slice(0, 12);
  return sentence.split(/\s+/).slice(0, 7).join(' ').replace(/[.!؟?؛;…]+$/, '');
}

/**
 * Builds the predefined replies for one language from that language's
 * assistant docs. Deterministic; unique questions; every answer a
 * verbatim excerpt of a site passage.
 */
export function buildPredefinedReplies(
  docs: AssistantDoc[],
  lang: LangCode,
): PredefinedReply[] {
  const templates = TEMPLATES[lang] ?? TEMPLATES.ar;
  const candidates: Candidate[] = [];
  const seenQuestions = new Set<string>();

  const add = (
    phase: number,
    docIndex: number,
    passageIndex: number,
    templateIndex: number,
    doc: AssistantDoc,
    heading: string | undefined,
    answerText: string,
    questionOverride?: string,
  ) => {
    const answer = excerptOf(answerText);
    if (!answer) return;
    const question =
      questionOverride ??
      templates[templateIndex % templates.length]
        .replace('{topic}', doc.title)
        .replace('{heading}', heading ?? doc.title);
    const key = replyTokens(question).join(' ');
    if (!key || seenQuestions.has(key)) return;
    seenQuestions.add(key);
    const matchTokens = [
      ...new Set(
        replyTokens(`${doc.title} ${heading ?? ''}`).filter(
          (token) => token.length >= 2,
        ),
      ),
    ];
    candidates.push({
      phase,
      passageIndex,
      docIndex,
      reply: {
        id: `${doc.id}#${passageIndex}:${templateIndex}`,
        lang,
        question,
        answer,
        docId: doc.id,
        heading,
        matchTokens,
        questionKey: key,
      },
    });
  };

  docs.forEach((doc, docIndex) => {
    const passages = (doc.passages ?? []).filter((p) => p.text?.trim());
    if (passages.length === 0) return;
    // Phase 0: every intent template × every topic (answer: first passage).
    templates.forEach((_, templateIndex) => {
      add(0, docIndex, 0, templateIndex, doc, passages[0].heading, passages[0].text);
    });
    // Phase 1: sentence-level replies (distinct question + answer each).
    const sentenceTemplates = SENTENCE_TEMPLATES[lang] ?? SENTENCE_TEMPLATES.ar;
    passages.forEach((passage, passageIndex) => {
      sentencesOf(passage.text).forEach((sentence, sentenceIndex) => {
        const template =
          sentenceTemplates[sentenceIndex % sentenceTemplates.length];
        add(
          1,
          docIndex,
          passageIndex,
          100 + sentenceIndex,
          doc,
          passage.heading,
          sentence,
          template
            .replace('{phrase}', phraseOf(sentence, lang))
            .replace('{topic}', doc.title),
        );
      });
    });
    // Phases 2..9: every intent phrasing × every passage/heading.
    passages.forEach((passage, passageIndex) => {
      for (let k = 0; k < templates.length; k += 1) {
        add(
          2 + k,
          docIndex,
          passageIndex,
          k,
          doc,
          passage.heading,
          passage.text,
        );
      }
    });
  });

  // Keep a spread across docs/passages before near-duplicate phrasings:
  // sort by phase, then passage position, then doc order, and cap.
  candidates.sort(
    (a, b) =>
      a.phase - b.phase ||
      a.passageIndex - b.passageIndex ||
      a.docIndex - b.docIndex,
  );
  const replies = candidates
    .slice(0, MAX_PREDEFINED_REPLIES)
    .map((candidate) => candidate.reply);

  // Guarantee the per-language minimum even if content shrinks: add
  // street-opener phrasing variants of existing replies.
  if (replies.length <= MIN_PREDEFINED_REPLIES_PER_LANGUAGE) {
    const openers = OPENERS[lang] ?? OPENERS.ar;
    const base = [...replies];
    outer: for (const opener of openers) {
      for (const reply of base) {
        if (replies.length > MIN_PREDEFINED_REPLIES_PER_LANGUAGE) break outer;
        const question = `${opener}${reply.question}`;
        const key = replyTokens(question).join(' ');
        if (seenQuestions.has(key)) continue;
        seenQuestions.add(key);
        replies.push({ ...reply, id: `${reply.id}+opener`, question, questionKey: key });
      }
    }
  }
  return replies;
}

export interface PredefinedMatch {
  reply: PredefinedReply;
  /** 0..1 share of the reply's match tokens present in the query. */
  coverage: number;
  /** True when the query is (normalized) exactly a predefined question. */
  exact: boolean;
}

/**
 * Keyword-matches a visitor's question against the predefined replies.
 * Returns the best reply when its topic/heading tokens are substantially
 * present in the query; otherwise null (the normal ranking decides).
 */
export function matchPredefinedReply(
  replies: PredefinedReply[],
  query: string,
  excludeDocIds?: Iterable<string>,
): PredefinedMatch | null {
  if (!replies.length || !query.trim()) return null;
  const excluded = new Set(excludeDocIds ?? []);
  const queryTokens = replyTokens(query);
  if (queryTokens.length === 0) return null;
  const queryKey = queryTokens.join(' ');
  const querySet = new Set(queryTokens);

  let best: PredefinedMatch | null = null;
  for (const reply of replies) {
    if (excluded.has(reply.docId)) continue;
    if (reply.questionKey === queryKey) {
      return { reply, coverage: 1, exact: true };
    }
    if (reply.matchTokens.length === 0) continue;
    let matched = 0;
    for (const token of reply.matchTokens) {
      if (
        querySet.has(token) ||
        (token.length >= 4 &&
          queryTokens.some(
            (q) => q.length >= 4 && (q.startsWith(token) || token.startsWith(q)),
          ))
      ) {
        matched += 1;
      }
    }
    if (matched === 0) continue;
    const coverage = matched / reply.matchTokens.length;
    if (
      coverage >= 0.34 &&
      (matched >= 2 || coverage >= 0.5) &&
      (!best || coverage > best.coverage)
    ) {
      best = { reply, coverage, exact: false };
    }
  }
  return best;
}
