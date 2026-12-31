/**
 * projectSwitch.test.tsx — جولة المكوّنات (أمر المالك، البند 5): مبدّل
 * المشروع في لوحة «حسابي» — الرأس ProjectSwitcher من المكتبة (بلا رسم
 * يدوي)، وقائمة K03 صفوف ObjectRow: المشروع الحالي بعلامة ✓ وكل مشروع
 * آخر صف يبدّل إليه فعلاً (كان «المشروع الآخر» ثابتاً بالفهرس فلا عودة
 * إلى الأول)، والتبديل يغيّر الرأس. المفتاح PROJECT_SWITCH_READY يبقى
 * false على main، فالقائمة تُقاس وحدها (‎?panel=k03).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { SimProvider, useSim } from '../../state/store';
import { PanelScreen } from './PanelScreens';

afterEach(cleanup);

const live: { current: ReturnType<typeof useSim> | null } = { current: null };
function StateProbe() {
  const state = useSim();
  useEffect(() => {
    live.current = state;
  }, [state]);
  return null;
}

async function mountK03() {
  await act(async () => {
    render(
      <SimProvider>
        <StateProbe />
        <PanelScreen id="k03" />
      </SimProvider>,
    );
    await new Promise((r) => setTimeout(r, 150));
  });
}

/** ضغطة لمس على صف ObjectRow (‏usePress): يلتقط الضغط في pointerdown،
 *  ويعمل في pointerup بعد أن يُعاد الرسم بالإمساك — فصلٌ قصير بينهما. */
async function click(el: Element | null) {
  if (!el) throw new Error('missing element');
  await act(async () => {
    fireEvent.pointerDown(el, { pointerId: 1, pointerType: 'touch' });
    await new Promise((r) => setTimeout(r, 30));
  });
  await act(async () => {
    fireEvent.pointerUp(el, { pointerId: 1, pointerType: 'touch' });
    await new Promise((r) => setTimeout(r, 60));
  });
}

describe('مبدّل المشروع في اللوحة (K01/K03) — ProjectSwitcher وObjectRow', () => {
  it('رأس البطاقة من المكتبة: ProjectSwitcher بلا علامة (الصورة من الشاشة) واسم المشروع الحالي', async () => {
    await mountK03();
    const card = document.querySelector('.sim-apanel-card--first') as HTMLElement;
    const sw = card.querySelector('.mds-project-switcher') as HTMLElement | null;
    expect(sw).not.toBeNull();
    expect(card.querySelector('.mds-project-switcher-mark')).toBeNull();
    expect(sw!.textContent).toContain('Zman Greens');
    expect(card.querySelector('.sim-apanel-photo .sim-apanel-avatar')).not.toBeNull();
    expect(card.querySelector('button.sim-apanel-account')).toBeNull();
  });

  it('قائمة K03: الحالي بعلامة ✓ وكل مشروع آخر صف يبدّل إليه، والرأس يتبعه وتُغلق القائمة', async () => {
    await mountK03();
    const picker = () => document.querySelector('.sim-apanel-picker') as HTMLElement;
    expect(picker()).not.toBeNull();
    expect(picker().querySelectorAll('.mds-object-row').length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText('Zman Greens').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('حلويات بيت الريف').length).toBeGreaterThanOrEqual(1);
    expect(live!.current!.project).toBe('yasmine');
    const reef = [...picker().querySelectorAll('button.mds-object-row')].find((b) => (b.textContent ?? '').includes('حلويات بيت الريف')) ?? null;
    await click(reef);
    expect(live!.current!.project).toBe('reef');
    // الرأس يتبع المشروع الحالي
    await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    expect((document.querySelector('.sim-apanel-card--first .mds-project-switcher') as HTMLElement).textContent).toContain('حلويات بيت الريف');
    // القائمة تُغلق بعد التبديل (K03: الاختيار يغلق اللوحة)؛ والعودة إلى
    // الأول بلمس حقيقي مع المفتاح مفتوحاً محلياً يثبتها المسبار
    // tools/ds-gates/probe-c3-project-switch.py (back == project1).
    expect(document.querySelector('.sim-apanel-picker')).toBeNull();
  });
});
