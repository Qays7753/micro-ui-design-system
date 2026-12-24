/**
 * SA3 — on-device persistence (owner decision 2): the key carries the data
 * version, saves round-trip, a foreign/older snapshot starts fresh (no
 * migration steps exist in part A), and «ابدأ من جديد» clears the storage.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { initialState, initialTasks, initialUi } from './initial';
import { reducer } from './reducer';
import { DATA_VERSION, loadState, resetStorage, saveState, storedVersions } from './storage';
import { movementEffectOnFund } from '../data';
import type { SimAction } from './types';

beforeEach(() => {
  window.localStorage.clear();
});
afterEach(() => {
  window.localStorage.clear();
});

describe('SA3 · storage: the key carries the data version', () => {
  it(`the current key is micro-sim:v${DATA_VERSION}`, () => {
    const state = initialState();
    saveState(state);
    expect(window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`)).toBeTruthy();
    expect(storedVersions()).toEqual([DATA_VERSION]);
  });
});

describe('SA3 · storage: what the experimenter records is saved on the device', () => {
  it('a full round-trip returns the recorded state', () => {
    const actions: SimAction[] = [
      { type: 'role/enter', role: 'owner' },
      { type: 'movement/save', input: { type: 'in', fund: 'cash', amount: 25_000, party: 'رنا العبادي', note: 'بيع' } },
      { type: 'amountsHidden/set', hidden: true },
      { type: 'toggles/set', patch: { offline: true } },
      { type: 'tabOrder/set', order: 'a' },
    ];
    const recorded = actions.reduce((s, a) => reducer(s, a), initialState());
    saveState(recorded);
    const loaded = loadState();
    expect(loaded).not.toBeNull();
    // The recorded data returns; the ROLE resets — the role screen opens at
    // every app open (§5.8). ui and tasks are ephemeral too — والحالة
    // المعلّقة للوصل (M7/ح26) تجريبية لا تُخزَّن.
    expect(loaded).toEqual({ ...recorded, role: null, buyer: false, ui: initialUi(), tasks: initialTasks() });
    expect(loaded!.amountsHidden).toBe(true);
    expect(loaded!.toggles.offline).toBe(true);
    expect(loaded!.tabOrder).toBe('a');
    expect(loaded!.movements).toHaveLength(66) // 63 + المضافة (تاريخ اللوحة);
  });

  it('the version rides the snapshot, not the state body', () => {
    saveState(initialState());
    const raw = JSON.parse(window.localStorage.getItem(`micro-sim:v${DATA_VERSION}`)!);
    expect(raw.version).toBe(DATA_VERSION);
    expect(raw.state.version).toBeUndefined();
  });
});

describe('SA3 · storage: migration when the data version changes', () => {
  it('a snapshot from an unknown older version starts fresh (part A has no steps)', () => {
    const older = { version: 0, state: { role: 'owner' } };
    window.localStorage.setItem('micro-sim:v0', JSON.stringify(older));
    const loaded = loadState();
    // Fresh trial data — never a crash, never half-hydrated fields.
    expect(loaded).toBeNull();
  });
  it('a snapshot from a future version is ignored, never misread', () => {
    window.localStorage.setItem(`micro-sim:v${DATA_VERSION + 5}`, JSON.stringify({ version: DATA_VERSION + 5, state: { role: 'owner' } }));
    const loaded = loadState();
    expect(loaded).toBeNull();
  });
  it('a broken payload is ignored', () => {
    window.localStorage.setItem(`micro-sim:v${DATA_VERSION}`, '{not json');
    expect(loadState()).toBeNull();
  });
  it('the current version wins over older leftovers', () => {
    saveState(initialState());
    window.localStorage.setItem('micro-sim:v0', JSON.stringify({ version: 0, state: {} }));
    expect(storedVersions()).toEqual([0, DATA_VERSION]);
    expect(loadState()).not.toBeNull();
  });
});

describe('SA3 · ترحيل v3→v4 (قرار المالك 24/12/2026 — حذف المحفظة): حركاتها تُقرأ حساباً ولا يضيع شيء', () => {
  /** لقطة v3 قديمة على هاتف المالك: حركات على المحفظة وتحويل منها. */
  function v3SnapshotWithWallet() {
    const base = initialState();
    const state = [
      { type: 'role/enter', role: 'owner' },
      // حركة داخل على المحفظة
      { type: 'movement/save', input: { type: 'in', fund: 'wallet' as never, amount: 20_000, party: 'خالد الزعبي', note: 'قميص' } },
      // حركة خارج على المحفظة
      { type: 'movement/save', input: { type: 'out', fund: 'wallet' as never, amount: 23_000, party: null, note: 'توصيل' } },
      // تحويل من الكاش إلى المحفظة
      { type: 'movement/save', input: { type: 'transfer', from: 'cash', to: 'wallet' as never, amount: 5_000, party: null, note: 'تعبئة محفظة' } },
      // تحويل من المحفظة إلى الحساب (يصير بعد الحذف من الحساب إلى نفسه)
      { type: 'movement/save', input: { type: 'transfer', from: 'wallet' as never, to: 'account', amount: 2_000, party: null, note: 'سحب من المحفظة للحساب' } },
    ].reduce((s, a) => reducer(s, a as SimAction), base);
    return state;
  }

  it('حركات المحفظة الثلاث تصير على الحساب عند الفتح ولا حركة تضيع', () => {
    const old = v3SnapshotWithWallet();
    // اكتبها بلقطة v3 كما كانت على الجهاز
    window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: old }));
    const loaded = loadState();
    expect(loaded).not.toBeNull();
    // كل حركات المحفظة الثلاث موجودة بعد الترحيل (لا يضيع منها شيء)
    const notes = loaded!.movements.map((m) => m.note);
    expect(notes).toContain('قميص');
    expect(notes).toContain('توصيل');
    expect(notes).toContain('تعبئة محفظة');
    expect(notes).toContain('سحب من المحفظة للحساب');
    // وكلها صارت على الحساب: fund أو from/to
    for (const m of loaded!.movements) {
      if (m.fund !== undefined) expect(m.fund).not.toBe('wallet');
      if (m.from !== undefined) expect(m.from).not.toBe('wallet');
      if (m.to !== undefined) expect(m.to).not.toBe('wallet');
    }
    // الحركتان العاديتان (قميص داخل وتوصيل خارج) صارتا على الحساب
    const shirt = loaded!.movements.find((m) => m.note === 'قميص')!;
    const delivery = loaded!.movements.find((m) => m.note === 'توصيل')!;
    expect(shirt).toMatchObject({ type: 'in', fund: 'account' });
    expect(delivery).toMatchObject({ type: 'out', fund: 'account' });
  });

  it('التحويل من الكاش إلى المحفظة صار من الكاش إلى الحساب، وتحويل المحفظة إلى الحساب صار من الحساب إلى نفسه وأثره صفر', () => {
    const old = v3SnapshotWithWallet();
    window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: old }));
    const loaded = loadState()!;
    // التعبئة كانت من الكاش إلى المحفظة — صارت من الكاش إلى الحساب
    const self = loaded.movements.find((m) => m.note === 'تعبئة محفظة')!;
    expect(self.from).toBe('cash');
    expect(self.to).toBe('account');
    // وسحب المحفظة إلى الحساب صار من الحساب إلى نفسه — يبقى في السجل وأثره صفر
    const toSelf = loaded.movements.find((m) => m.note === 'سحب من المحفظة للحساب')!;
    expect(toSelf.from).toBe('account');
    expect(toSelf.to).toBe('account');
    expect(movementEffectOnFund(toSelf, 'account')).toBe(0);
  });

  it('جلسة المطابقة عابرة لا تُحفظ أصلاً — لا شأن للترحيل بها', () => {
    // saveState تسقط ui (ومنها recon) — فاللقطات الحقيقية بلا جلسة
    // مطابقة، وإن وُجدت في لقطة يدوية فتبقى كما هي (ui لا تُقرأ).
    const snap = v3SnapshotWithWallet();
    window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: snap }));
    const loaded = loadState()!;
    expect(loaded.ui.recon).toBeNull(); // hydrate يبدأ الشريحة العابرة نظيفة
  });

  it('لقطة v2 القديمة (قبل المحفظة أصلاً) ما زالت تبدأ من البذرة — لا سلسلة لها', () => {
    window.localStorage.setItem('micro-sim:v2', JSON.stringify({ version: 2, state: { role: 'owner', movements: [] } }));
    expect(loadState()).toBeNull();
  });
});

describe('SA3 · «ابدأ من جديد» clears the device storage', () => {
  it('resetStorage wipes every micro-sim key and returns the original', () => {
    const recorded = reducer(initialState(), { type: 'role/enter', role: 'driver' });
    saveState(recorded);
    window.localStorage.setItem('micro-sim:v0', JSON.stringify({ version: 0, state: {} }));
    const fresh = resetStorage();
    expect(fresh).toEqual(initialState());
    expect(storedVersions()).toEqual([]);
    expect(loadState()).toBeNull();
  });
});
