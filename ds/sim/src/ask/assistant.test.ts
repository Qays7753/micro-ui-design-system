/**
 * MICRO-R8 (البند 4) — المساعد الذكي حين لا يفهم مايكرو: تصنيف السؤال
 * بعد الإرسال بأمثلة ثابتة، وحالات الإرسال، وما يقوله مايكرو عمّا فهمه.
 * لا شبكة: لا يُرسل شيء، ولا رقم من المساعد يظهر رقماً كبيراً.
 */
import { describe, expect, it, beforeEach } from 'vitest';
import { initialState } from '../state/initial';
import {
  ASSISTANT_DAILY_LIMIT,
  ASSISTANT_TEXTS,
  adviceFor,
  assistantReply,
  classifyQuestion,
  countSent,
  periodOf,
  resetAssistantDay,
  sendOutcome,
  sentToday,
  understoodOf,
} from './assistant';
import { displayTextOf } from './questionsCatalog';
import { QUESTIONS_84 } from './questions84';

const state = initialState();
const OK = { offline: false, fail: false, sentToday: 0 };

beforeEach(() => resetAssistantDay());

describe('بعد الإرسال: المساعد الذكي يصنّف السؤال أولاً', () => {
  it('واحد من الـ84 — يُحسب جوابه من البيانات (C07)', () => {
    expect(classifyQuestion('كم ربحت هالشهر؟', state)).toEqual({ kind: 'answer84', n: 11 });
    // كلمتان مشتركتان: «الشهر الماضي» = مقارنة ربح الشهرين
    expect(classifyQuestion('أرباحي أحسن من الشهر الماضي؟', state)).toEqual({ kind: 'answer84', n: 12 });
    // كلمة دالة واحدة: أرباحي → الربح
    expect(classifyQuestion('شو صار على أرباحي؟', state)).toEqual({ kind: 'answer84', n: 11 });
    // كلمتان مشتركتان: «مين عليه فلوس لي» = «مين عليه فلوس لي؟»
    expect(classifyQuestion('مين عليه فلوس لي ومين وقف؟', state)).toEqual({ kind: 'answer84', n: 39 });
  });

  it('سؤال عام — نصيحة عامة (C08): الطقس والتصوير والتسويق والسعر وغيرها', () => {
    expect(classifyQuestion('كيف الطقس اليوم؟', state)).toEqual({ kind: 'advice', text: adviceFor('طقس') });
    expect(adviceFor('كيف أصوّر المنتج؟')).toContain('خلفية فاتحة');
    expect(adviceFor('شو أحسن طريقة إعلان؟')).toContain('إعلان صغير');
    expect(adviceFor('كيف أظبط سعر البيع؟')).toContain('التكلفة');
    expect(adviceFor('وين أرخص محل قهوة؟')).toContain('كل مصروف');
  });

  it('عن المشروع ولا نعرف جوابه (C09) — مع أقرب سؤالين من أسئلة الدور', () => {
    const reply = classifyQuestion('شو صار بمصاري الشغل هاد الشهر؟', state);
    expect(reply.kind).toBe('project');
    expect(reply.kind === 'project' ? reply.nearest.length : 0).toBeLessThanOrEqual(2);
  });

  it('لم يفهمه أحد (C10): حروف قليلة أو كلمة بلا معنى', () => {
    expect(classifyQuestion('ا', state).kind).toBe('unclear');
    expect(classifyQuestion('x', state).kind).toBe('unclear');
  });

  it('رقم من المساعد لا يظهر رقماً كبيراً: غير الـ84 بلا أي رقم', () => {
    for (const q of ['كيف الطقس اليوم؟', 'شو صار بمصاري الشغل هاد الشهر؟', 'x', 'كيف أظبط سعر البيع؟']) {
      const reply = classifyQuestion(q, state);
      if (reply.kind === 'answer84') continue;
      expect('n' in reply, q).toBe(false);
      if (reply.kind === 'advice') expect(/\d/.test(reply.text), q).toBe(false);
    }
  });
});

describe('حالات الإرسال من مفاتيح المحاكاة', () => {
  it('بلا إنترنت أولاً، ثم حد اليوم، ثم الفشل', () => {
    expect(sendOutcome({ offline: true, fail: true, sentToday: 999 })).toBe('offline');
    expect(sendOutcome({ offline: false, fail: true, sentToday: ASSISTANT_DAILY_LIMIT })).toBe('limit');
    expect(sendOutcome({ offline: false, fail: true, sentToday: 0 })).toBe('failed');
    expect(sendOutcome(OK)).toBe('ok');
  });

  it('حد اليوم: 20 سؤالاً، ثم اليوم انتهى — والعدّاد يوميّ', () => {
    expect(sentToday()).toBe(0);
    for (let i = 0; i < ASSISTANT_DAILY_LIMIT; i += 1) countSent();
    expect(assistantReply('كيف الطقس اليوم؟', state, { ...OK, sentToday: sentToday() })).toEqual({ kind: 'limit' });
    resetAssistantDay();
    expect(assistantReply('كيف الطقس اليوم؟', state, OK).kind).toBe('advice');
  });

  it('الفشل لا يلغي الإذن ولا يصنّف: «لم يكتمل الجواب» — والبلا إنترنت كذلك', () => {
    expect(assistantReply('كم ربحت هالشهر؟', state, { ...OK, fail: true })).toEqual({ kind: 'failed' });
    expect(assistantReply('كم ربحت هالشهر؟', state, { ...OK, offline: true })).toEqual({ kind: 'offline' });
    resetAssistantDay();
    expect(ASSISTANT_TEXTS.failed).toBe('لم يكتمل الجواب.');
    expect(ASSISTANT_TEXTS.offline).toContain('أسئلة مشروعك تعمل الآن');
  });
});

describe('ما يقوله مايكرو عمّا فهمه (C07)', () => {
  it('الفترة من نص السؤال: شهر، أسبوع، يوم، منذ البداية', () => {
    expect(periodOf('كم ربحت هالشهر؟')).toEqual({ label: 'تشرين الثاني حتى اليوم', phrase: 'هذا الشهر' });
    expect(periodOf('كم بعت اليوم؟')).toEqual({ label: 'اليوم', phrase: 'اليوم' });
    expect(periodOf('كم بعت هذا الأسبوع؟')).toEqual({ label: 'هذا الأسبوع', phrase: 'هذا الأسبوع' });
    expect(periodOf('كم ربحت من يوم ما بلشت؟')).toEqual({ label: 'منذ أول حركة', phrase: '' });
  });

  it('أول جملة تقول ما فهمه، والمصدر «من بياناتك، الفترة» — لكل سؤال من الـ84', () => {
    expect(understoodOf(11)).toEqual({ sentence: 'تسأل عن ربح مشروعك هذا الشهر.', source: 'من بياناتك، تشرين الثاني حتى اليوم' });
    for (const q of QUESTIONS_84) {
      const u = understoodOf(q.n);
      expect(u, displayTextOf(q)).not.toBeUndefined();
      if (u === undefined) continue;
      expect(u.sentence).toMatch(/^تسأل عن .+\.$/);
      expect(u.source).toMatch(/^من بياناتك، .+/);
    }
  });
});
