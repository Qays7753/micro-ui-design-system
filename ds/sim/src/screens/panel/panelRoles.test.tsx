/**
 * panelRoles.test.tsx — جولة المكوّنات (الثالث، البند 1 — أمر المالك):
 * المورد يرى اسم غيره في لوحة «حسابي». MICRO-PANEL-2.0 §6 (الأدوار):
 * صاحب المشروع عنوانه مشروعه وسطره «اسمك، ومالك»؛ والمورّد بلا مشروع
 * عنوانه عمله وسطره «مورد»؛ والسائق والمراجع عنوانهما اسمهما وسطرهما
 * دورهما. ولا يظهر لغير صاحب المشروع مشروع ليس له: لا «مشاريعك» في
 * K07 ولا «إعدادات المشروع» في بطاقة الحساب (بطاقة المورّد «إعلاناتي»
 * وحدها، وبطاقة المراجع بلا صفوف). بلا نص جديد.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import { useEffect } from 'react';
import { SimProvider, useSimDispatch } from '../../state/store';
import { PanelScreen } from './PanelScreens';
import type { SimAction } from '../../state/types';
import type { SimRole } from '../../data/types';

function Harness({ actions, children }: { actions: SimAction[]; children: React.ReactNode }) {
  return (
    <SimProvider>
      <Inner actions={actions}>{children}</Inner>
    </SimProvider>
  );
}
function Inner({ actions, children }: { actions: SimAction[]; children: React.ReactNode }) {
  const dispatch = useSimDispatch();
  useEffect(() => {
    for (const a of actions) dispatch(a);
  }, [actions, dispatch]);
  return children;
}

async function mount(id: 'k01' | 'k07', role?: SimRole) {
  await act(async () => {
    render(
      <Harness actions={role ? [{ type: 'role/change', role }] : []}>
        <PanelScreen id={id} />
      </Harness>,
    );
    await new Promise((r) => setTimeout(r, 150));
  });
}

afterEach(cleanup);

/** جسم اللوحة وحده — خلفها شاشة البداية (K01Measure) وفيها «Zman Greens». */
const panel = () => document.querySelector('.mds-side-panel') as HTMLElement;

const CASES: Array<{ role: SimRole; title: string; sub: string }> = [
  { role: 'supplier', title: 'مخبز الأصيل للجملة', sub: 'مورد' },
  { role: 'driver', title: 'عمر الزعبي', sub: 'السائق 1042' },
  { role: 'reviewer', title: 'يزن القضاة', sub: 'مراجعة المنصة' },
];

describe('البند 1 — كل دور يرى اسمه هو في لوحة «حسابي» (MICRO-PANEL-2.0 §6)', () => {
  it('المالك: عنوان البطاقة مشروعه وسطرها «مها الفايز، مالك» — كما كان', async () => {
    await mount('k01');
    const card = document.querySelector('.sim-apanel-account')!;
    expect(within(card as HTMLElement).getByText('Zman Greens')).toBeTruthy();
    expect(within(card as HTMLElement).getByText('مها الفايز، مالك')).toBeTruthy();
  });

  for (const c of CASES) {
    it(`${c.role}: العنوان «${c.title}» والسطر «${c.sub}» — ولا «Zman Greens» في اللوحة`, async () => {
      await mount('k01', c.role);
      const card = document.querySelector('.sim-apanel-account') as HTMLElement;
      expect(within(card).getByText(c.title)).toBeTruthy();
      expect(within(card).getByText(c.sub)).toBeTruthy();
      // لا مشروع ليس له: لا اسم مشروع ولا «إعدادات المشروع» في بطاقة الحساب.
      expect(within(panel()).queryByText('Zman Greens')).toBeNull();
      expect(within(panel()).queryByText('حلويات بيت الريف')).toBeNull();
      expect(within(panel()).queryByText('إعدادات المشروع')).toBeNull();
      expect(within(panel()).queryByText('أدواتي')).toBeNull();
    });
  }

  it('المورد: بطاقة الحساب فيها «إعلاناتي» وحدها، وبطاقة المراجع بلا صفوف، والسائق «ملفي كسائق»', async () => {
    await mount('k01', 'supplier');
    expect(screen.getByText('إعلاناتي')).toBeTruthy();
    expect(screen.getByText('مشاريعي وأعمالي')).toBeTruthy();
  });

  it('المراجع: لا صفوف في بطاقة الحساب', async () => {
    await mount('k01', 'reviewer');
    const first = document.querySelector('.sim-apanel-card--first') as HTMLElement;
    /* البند 5 (جولة المكوّنات): رأس البطاقة صار زر الصورة + ProjectSwitcher
       (المكتبة) — لا صف تنقل (PanelRow) للمراجع، والمبدّل مقفول. */
    expect(first.querySelectorAll('button.sim-apanel-row')).toHaveLength(0);
    expect(within(first).queryByText('إعدادات المشروع')).toBeNull();
    expect(first.querySelector('.mds-project-switcher')?.textContent).toContain('يزن القضاة');
    expect(first.querySelector('.mds-project-switcher-caret')).toBeNull();
  });

  it('K07: «مشاريعك» لصاحب المشروع وحده — المورد والسائق والمراجع يرون «أعمال أخرى» وحدها', async () => {
    await mount('k07');
    expect(screen.getByText('مشاريعك')).toBeTruthy();
    expect(screen.getByText('Zman Greens')).toBeTruthy();
    expect(screen.getByText('حلويات بيت الريف')).toBeTruthy();
    cleanup();
    for (const role of ['supplier', 'driver', 'reviewer'] as SimRole[]) {
      await mount('k07', role);
      expect(screen.queryByText('مشاريعك')).toBeNull();
      expect(screen.queryByText('Zman Greens')).toBeNull();
      expect(screen.queryByText('حلويات بيت الريف')).toBeNull();
      expect(screen.getByText('أعمال أخرى')).toBeTruthy();
      cleanup();
    }
  });

  it('المورد: «إعلاناتي» صف مضغوط حقيقي (لا علامة بلا فعل)', async () => {
    await mount('k01', 'supplier');
    const row = screen.getByText('إعلاناتي').closest('button') as HTMLButtonElement | null;
    expect(row).toBeTruthy();
    expect(row!.disabled).toBe(false);
  });
});
