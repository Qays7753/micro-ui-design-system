/**
 * RoleScreenStages.test.tsx — MICRO-R8 (الوكيل الأول، البند 4): سيناريوها
 * مرحلة المشروع على صفحة الاختيار — «مشروع جديد فارغ» و«مالك بلا مشروع» —
 * الدخول بـproject/enter-stage (state/projectStage.ts، الوكيل الثاني):
 * الصفّان باقيان بعد الخروج، والدخول يجعل المالك في مرحلته، والعودة إلى
 * السيناريو العادي (Zman Greens) تستعيد بياناته كاملة إن كان آخر دخول
 * من سيناريو مرحلة، والصفوف الخمسة القديمة كما هي.
 *
 * الحاملة: `App` يلفّ SimProvider خاصته، فالمزوّد الخارجي مخزن آخر — هنا
 * يُغلاف SimProvider ليركّب مسباراً داخل مخزن التطبيق نفسه.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type * as Store from '../state/store';
import { App } from '../App';
import type { SimAction, SimState } from '../state/types';
import { initialState } from '../state/initial';
import { projectIsEmpty, projectStage } from '../state/projectStage';

const spies = vi.hoisted(() => ({
  dispatch: null as null | ((a: SimAction) => void),
  state: null as null | SimState,
}));

vi.mock('../state/store', async (importOriginal) => {
  const orig = await importOriginal<typeof Store>();
  const Real = orig.SimProvider;
  const { createElement, useEffect } = await import('react');
  function Inner() {
    const dispatch = orig.useSimDispatch();
    const state = orig.useSim();
    useEffect(() => {
      spies.dispatch = dispatch;
      spies.state = state;
    });
    return null;
  }
  return {
    ...orig,
    SimProvider: (props: React.ComponentProps<typeof Real>) =>
      createElement(Real, props, props.children, createElement(Inner)),
  };
});

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 120));
  });
}

const exit = () =>
  act(async () => {
    spies.dispatch!({ type: 'role/exit' });
    await new Promise((r) => setTimeout(r, 80));
  });

beforeEach(() => {
  window.localStorage.clear();
  spies.dispatch = null;
  spies.state = null;
});
afterEach(cleanup);

describe('صفحة الاختيار: سيناريوهان لمرحلة المشروع (project/enter-stage)', () => {
  test('الصفان بعد الصفوف الخمسة، والدخول فيهما يدخل المالك في مرحلته على شاشة البداية', async () => {
    render(<App />);
    const labels = Array.from(document.querySelectorAll('.sim-role button')).map((b) => b.textContent ?? '');
    expect(labels[0]).toContain('Zman Greens');
    expect(labels[4]).toContain('بلا حساب');
    expect(labels[5]).toContain('مشروع جديد فارغ');
    expect(labels[6]).toContain('مالك بلا مشروع');
    await press(screen.getByText('مشروع جديد فارغ'));
    expect(spies.state!.role).toBe('owner');
    expect(spies.state!.ui.screen).toBe('today');
    expect(projectStage(spies.state!)).toBe('empty');
    expect(projectIsEmpty(spies.state!)).toBe(true);
    expect(spies.state!.noProject).toBeFalsy();
    await exit();
    expect(spies.state!.role).toBeNull();
    await press(screen.getByText('مالك بلا مشروع'));
    expect(spies.state!.role).toBe('owner');
    expect(projectStage(spies.state!)).toBe('none');
    expect(spies.state!.noProject).toBe(true);
    /* الزائر أو السائق من الصفوف الخمسة يدخل كما كان — لا يمس مرحلة المشروع. */
    await exit();
    await press(screen.getByText('عمر الزعبي'));
    expect(spies.state!.role).toBe('driver');
    expect(spies.state!.noProject).toBe(true);
  });

  test('العودة إلى Zman Greens تستعيد بياناته كاملة بعد سيناريو مرحلة، وبلا نسخة لا تغيّر شيئاً', async () => {
    render(<App />);
    const seed = initialState();
    await press(screen.getByText('مالك بلا مشروع'));
    expect(projectIsEmpty(spies.state!)).toBe(true);
    expect(spies.state!.stageBackup).toBeTruthy();
    await exit();
    await press(screen.getByText('Zman Greens'));
    expect(spies.state!.role).toBe('owner');
    expect(projectStage(spies.state!)).toBe('active');
    expect(spies.state!.stageBackup).toBeUndefined();
    expect(spies.state!.noProject).toBe(false);
    expect(spies.state!.orders.length).toBe(seed.orders.length);
    expect(spies.state!.movements.length).toBe(seed.movements.length);
  });

  test('من الداخل: مسح بيانات المشروع ثم الخروج والدخول إلى Zman Greens يبقيه فارغاً من بياناته (بلا نسخة محفوظة)', async () => {
    render(<App />);
    await press(screen.getByText('Zman Greens'));
    expect(projectStage(spies.state!)).toBe('active');
    await act(async () => {
      spies.dispatch!({ type: 'project/wipe' });
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(projectStage(spies.state!)).toBe('empty');
    expect(spies.state!.stageBackup).toBeUndefined();
    await exit();
    await press(screen.getByText('Zman Greens'));
    /* enter-stage active بلا نسخة: لا يغيّر شيئاً — المشروع الممسوح فارغ. */
    expect(projectStage(spies.state!)).toBe('empty');
  });
});
