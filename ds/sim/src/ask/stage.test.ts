/**
 * MICRO-R8 (البند 5 — القسم 4): «اسأل» في المشروع الفارغ وبلا مشروع.
 * لا رقم قبل أول حركة تصنعه: كل سؤال من الـ84 جوابه بيانات يعود بجملة
 * بلا رقم وزر يصنعها (K02)، وبلا مشروع: «أنشئ مشروعك» (N05). وأسئلة
 * البداية في المشروع الفارغ (K01)، و«كيف أضيف طلباً؟» جوابه كيف يُصنع الطلب.
 */
import { describe, expect, it } from 'vitest';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { answerQuestion } from './ask';
import { EMPTY_START, NO_PROJECT, ORDER_GUIDE, stageOf } from './stage';
import { QUESTIONS_84 } from './questions84';

// الدور: المالك (في الشاشة يدخله بالفعل نفسه)
const active: SimState = { ...initialState(), role: 'owner' };
const empty: SimState = {
  ...active,
  orders: [],
  movements: [],
  debts: [],
  deliveries: [],
  bookings: [],
  openingState: 'unasked',
  openingUnknown: [],
};
const none: SimState = { ...empty, noProject: true };

const ask = (s: SimState, q: string) => answerQuestion(s, q, 12 * 60);
const digits = /\d/;

describe('مرحلة المشروع من الحالة', () => {
  it('active / empty / none، والحالة الجزئية بلا مرحلة', () => {
    expect(stageOf(active)).toBe('active');
    expect(stageOf(empty)).toBe('empty');
    expect(stageOf(none)).toBe('none');
    expect(stageOf({ role: 'owner', buyer: false, movements: [], orders: [], debts: [] } as unknown as SimState)).toBeUndefined();
  });
});

describe('مشروع فارغ (K01–K02)', () => {
  it('كل سؤال من الـ84: جملة بلا رقم وزر — لا جواب محسوب من لا شيء', () => {
    for (const q of QUESTIONS_84) {
      const r = ask(empty, q.question);
      expect(r.status, q.question).toBe('stage');
      if (r.status !== 'stage') continue;
      expect(digits.test(r.text), q.question).toBe(false);
      expect(r.action.label.length, q.question).toBeGreaterThan(0);
      expect(r.action.primary, q.question).not.toBe(true);
    }
  });

  it('«كم ربحت هالشهر؟»: لم تسجّل أي بيع أو مصروف بعد، فلا ربح أحسبه — وزر «سجّل أول بيع» (K02)', () => {
    expect(ask(empty, 'كم ربحت هالشهر؟')).toEqual({ status: 'stage', text: 'لم تسجّل أي بيع أو مصروف بعد، فلا ربح أحسبه.', action: { label: 'سجّل أول بيع', target: 'journey:sale' } });
    expect(ask(empty, 'كم خرج هذا الأسبوع؟')).toMatchObject({ text: 'لم تسجّل أي مصروف بعد، فلا خرج أحسبه.', action: { label: 'سجّل أول مصروف' } });
    expect(ask(empty, 'كم دخل هذا الأسبوع؟')).toMatchObject({ text: 'لم تسجّل أي بيع بعد، فلا مبيعات أحسبها.', action: { label: 'سجّل أول بيع' } });
    expect(ask(empty, 'كم مبيعات اليوم؟')).toMatchObject({ text: 'لم تسجّل أي بيع بعد، فلا مبيعات أحسبها.' });
    expect(ask(empty, 'كم معي الآن؟')).toMatchObject({ text: 'لم تكتب رصيدك ولم تسجّل حركة بعد، فلا مبلغ أحسبه.', action: { label: 'اكتب كم معك', target: 'screen:finance' } });
    expect(ask(empty, 'مين عليه دين لي؟')).toMatchObject({ text: 'لم تسجّل أي طلب أو دين بعد، فلا ديون أحسبها.' });
  });

  it('أسئلة البداية (K01): سجّل بيع 25 دينار / سجّل مصروف 7 دنانير / كيف أضيف طلباً؟', () => {
    expect(EMPTY_START).toEqual(['سجّل بيع 25 دينار', 'سجّل مصروف 7 دنانير', 'كيف أضيف طلباً؟']);
    // «كيف أضيف طلباً؟» جوابه كيف يُصنع الطلب وزره يصنعه
    expect(ask(empty, 'كيف أضيف طلباً؟')).toEqual(ORDER_GUIDE);
    expect(ask(active, 'كيف أضيف طلباً؟').status).not.toBe('stage');
  });

  it('غير الأجوبة المحسوبة كما هو: غير المفهوم يبقى غير مفهوم، وأسئلة الدور الأخرى لا تُمس', () => {
    expect(ask(empty, 'كيف الطقس اليوم؟').status).toBe('unknown');
    expect(ask({ ...empty, role: 'driver' }, 'كم دخل هذا الأسبوع؟').status).toBe('limit');
    // والمشروع فيه حركة: الجواب المحسوب كما كان (لا يستبدل)
    expect(ask(active, 'كم ربحت هالشهر؟').status).toBe('answer');
  });
});

describe('بلا مشروع (N05)', () => {
  it('«اسأل» يفتح عادياً»: الجواب يحتاج مشروعاً والزر «أنشئ مشروعك»', () => {
    for (const q of [QUESTIONS_84[0]!.question, 'كم ربحت هالشهر؟', 'مين عليه دين لي؟', 'شو عندي اليوم؟']) {
      const r = ask(none, q);
      expect(r.status, q).toBe('stage');
      if (r.status !== 'stage') continue;
      expect(r.text, q).toBe(NO_PROJECT.text);
      expect(r.action, q).toEqual({ label: 'أنشئ مشروعك', target: 'screen:quickProject', primary: true });
      expect(digits.test(r.text)).toBe(false);
    }
    expect(ask(none, 'كيف الطقس اليوم؟').status).toBe('unknown');
  });
});
