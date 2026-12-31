import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ASSISTANT_LOG_FIELDS,
  buildAssistantLogParams,
  logAssistantQuestion,
} from './assistantLog';

const ENTRY = {
  question: 'حبوب حمرا في الضهر؟',
  answer: 'حسب محتوى الموقع…',
  matchedDoc: 'syphilis',
  confident: true,
  language: 'ar',
  page: '/guide/hiv',
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('buildAssistantLogParams', () => {
  it('maps entry values to the configured form fields', () => {
    const params = buildAssistantLogParams(ENTRY);
    expect(params.get(ASSISTANT_LOG_FIELDS.question)).toBe(ENTRY.question);
    expect(params.get(ASSISTANT_LOG_FIELDS.answer)).toBe(ENTRY.answer);
    expect(params.get(ASSISTANT_LOG_FIELDS.matchedDoc)).toBe('syphilis');
    expect(params.get(ASSISTANT_LOG_FIELDS.confident)).toBe('yes');
    expect(params.get(ASSISTANT_LOG_FIELDS.language)).toBe('ar');
    expect(params.get(ASSISTANT_LOG_FIELDS.page)).toBe('/guide/hiv');
  });

  it('records no-match confidence as no', () => {
    const params = buildAssistantLogParams({
      ...ENTRY,
      answer: 'NO_MATCH',
      matchedDoc: '',
      confident: false,
    });
    expect(params.get(ASSISTANT_LOG_FIELDS.answer)).toBe('NO_MATCH');
    expect(params.get(ASSISTANT_LOG_FIELDS.confident)).toBe('no');
  });

  it('truncates long questions and answers', () => {
    const params = buildAssistantLogParams({
      ...ENTRY,
      question: 'ق'.repeat(600),
      answer: 'ج'.repeat(1200),
    });
    expect(params.get(ASSISTANT_LOG_FIELDS.question)).toHaveLength(500);
    expect(params.get(ASSISTANT_LOG_FIELDS.answer)).toHaveLength(1000);
  });
});

describe('logAssistantQuestion', () => {
  it('sends a beacon to the form endpoint', async () => {
    const sendBeacon = vi.fn(() => true);
    vi.stubGlobal('navigator', { onLine: true, sendBeacon });

    logAssistantQuestion(ENTRY, 'https://example.test/log');

    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [url, blob] = sendBeacon.mock.calls[0] as unknown as [string, Blob];
    expect(url).toBe('https://example.test/log');
    const body = await blob.text();
    const params = new URLSearchParams(body);
    expect(params.get(ASSISTANT_LOG_FIELDS.question)).toBe(ENTRY.question);
  });

  it('falls back to fetch when beacon is unavailable', () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null)));
    vi.stubGlobal('navigator', { onLine: true });
    vi.stubGlobal('fetch', fetchMock);

    logAssistantQuestion(ENTRY, 'https://example.test/log');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(url).toBe('https://example.test/log');
    expect(init.method).toBe('POST');
    expect(init.mode).toBe('no-cors');
    expect(init.keepalive).toBe(true);
  });

  it('skips logging while offline', () => {
    const sendBeacon = vi.fn(() => true);
    vi.stubGlobal('navigator', { onLine: false, sendBeacon });

    logAssistantQuestion(ENTRY, 'https://example.test/log');

    expect(sendBeacon).not.toHaveBeenCalled();
  });

  it('swallows beacon errors', () => {
    vi.stubGlobal('navigator', {
      onLine: true,
      sendBeacon: () => {
        throw new Error('blocked');
      },
    });

    expect(() => logAssistantQuestion(ENTRY)).not.toThrow();
  });

  it('swallows fetch rejections', async () => {
    vi.stubGlobal('navigator', { onLine: true });
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('network'))),
    );

    expect(() => logAssistantQuestion(ENTRY)).not.toThrow();
    await Promise.resolve();
  });
});

describe('booking privacy',()=>{
 it('does not send contact details or booking questions to logging',()=>{
   const sendBeacon=vi.fn(()=>true);
   vi.stubGlobal('navigator',{onLine:true,sendBeacon});
   for(const question of ['احجزلي تحليل','my phone is 01012345678','contact me at test@example.com']){
     logAssistantQuestion({...ENTRY,question},'https://example.test/log');
   }
   expect(sendBeacon).not.toHaveBeenCalled();
 });
});
