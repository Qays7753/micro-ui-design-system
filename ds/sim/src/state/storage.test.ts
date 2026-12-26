/**
 * SA3 — on-device persistence (owner decision 2): the key carries the data
 * version, saves round-trip, a foreign/older snapshot starts fresh (no
 * migration steps exist in part A), and «ابدأ من جديد» clears the storage.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { initialState, initialTasks, initialUi } from './initial';
import { reducer } from './reducer';
import { DATA_VERSION, loadState, resetStorage, saveState, storedVersions } from './storage';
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
    expect(loaded!.movements).toHaveLength(68) // 65 + المضافة (تاريخ اللوحة);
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

describe('SA3 · ترحيل v4→v5 (القرار 92، 26/12/2026 — عالم Zman Greens): لا سلسلة من v4 — أي لقطة قديمة تبدأ من البذرة الجديدة', () => {
  /** لقطة قديمة على هاتف المالك (عالم v3: حركات على المحفظة وتحويل منها). */
  function v3SnapshotWithWallet() {
    const base = initialState();
    const state = [
      { type: 'role/enter', role: 'owner' },
      { type: 'movement/save', input: { type: 'in', fund: 'wallet' as never, amount: 20_000, party: 'خالد الزعبي', note: 'قميص' } },
      { type: 'movement/save', input: { type: 'out', fund: 'wallet' as never, amount: 23_000, party: null, note: 'توصيل' } },
      { type: 'movement/save', input: { type: 'transfer', from: 'cash', to: 'wallet' as never, amount: 5_000, party: null, note: 'تعبئة محفظة' } },
      { type: 'movement/save', input: { type: 'transfer', from: 'wallet' as never, to: 'account', amount: 2_000, party: null, note: 'سحب من المحفظة للحساب' } },
    ].reduce((s, a) => reducer(s, a as SimAction), base);
    return state;
  }

  it('لقطة v3 القديمة (عالم المحفظة) تُفتح بلا كسر وتبدأ من البذرة الجديدة — عالم البيانات تغيّر كله', () => {
    const old = v3SnapshotWithWallet();
    window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: old }));
    // لا سلسلة من v4 (نمط v2 نفسه): null ← المتصل يفتح initialState()
    // (البذرة الجديدة) فلا كسر ولا نصف حالة، وتظهر بيانات Zman Greens.
    expect(loadState()).toBeNull();
    const fresh = initialState();
    expect(fresh.movements.length).toBeGreaterThan(0);
    expect(fresh.movements.some((m) => m.party === 'معمل النور للشمع الخام والفتائل والعطور')).toBe(true);
  });

  it('لقطة v4 (عالم الياسمين بعد حذف المحفظة) كذلك تبدأ من البذرة الجديدة — لا ترحيل من v4', () => {
    const v4State = reducer(initialState(), { type: 'role/enter', role: 'owner' });
    window.localStorage.setItem('micro-sim:v4', JSON.stringify({ version: 4, state: v4State }));
    expect(loadState()).toBeNull();
  });

  it('جلسة المطابقة عابرة لا تُحفظ أصلاً — والبذرة الجديدة تفتح نظيفة', () => {
    const snap = v3SnapshotWithWallet();
    window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: snap }));
    expect(loadState()).toBeNull();
    expect(initialState().ui.recon).toBeNull(); // الشريحة العابرة تبدأ نظيفة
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
