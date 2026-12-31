/**
 * photoSheet.test.tsx — جولة المكوّنات (أمر المالك، البند 3): صفوف ورقة
 * «صورة المشروع» (K04) في اللوحة الحية تعمل: «اختر من الصور» و«التقط صورة»
 * تضعان صورة نموذجية وتغلقان الورقة، و«احذف الصورة» مع صورة فقط وبتأكيد،
 * فالحذف يعيد الرسم (الصورة null). قبل هذا البند كانت الصفوف الثلاثة
 * أزراراً بلا معالج.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { useEffect } from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { SimProvider, useSim, useSimDispatch } from '../../state/store';
import { PanelScreen } from './PanelScreens';

afterEach(cleanup);

/* صندوقان للقراءة من الاختبار (لا إعادة إسناد لمتغير خارج المكوّن). */
const live: { current: ReturnType<typeof useSim> | null } = { current: null };
const dispatchLive: { current: ReturnType<typeof useSimDispatch> | null } = { current: null };
function StateProbe() {
  const state = useSim();
  const dispatch = useSimDispatch();
  useEffect(() => {
    live.current = state;
    dispatchLive.current = dispatch;
  }, [state, dispatch]);
  return null;
}
/** يعيد فتح ورقة الصورة من صفها الحي: صفحة K08 ثم زر «غيّر الصورة». */
async function reopenFromK08() {
  await act(async () => {
    dispatchLive.current!({ type: 'ui/panelPage', id: 'k08' });
    await new Promise((r) => setTimeout(r, 100));
  });
  const btn = [...document.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === 'غيّر الصورة');
  await click(btn ?? null);
  expect(photoSheet()).not.toBeNull();
}

async function mount() {
  await act(async () => {
    render(
      <SimProvider>
        <StateProbe />
        <PanelScreen id="k04" />
      </SimProvider>,
    );
    await new Promise((r) => setTimeout(r, 150));
  });
}

async function click(el: Element | null) {
  if (!el) throw new Error('missing element');
  await act(async () => {
    fireEvent.click(el);
    await new Promise((r) => setTimeout(r, 60));
  });
}

/** الورقة وحدها دون لوحة القائمة (كلاهما role=dialog). */
const dialogs = () => [...document.querySelectorAll('[role="dialog"]')];
const photoSheet = () => dialogs().find((d) => d.querySelector('.sim-apanel-photo-card')) ?? null;
const confirmSheet = () => document.querySelector('.mds-confirm-sheet');
const row = (name: string) => [...(photoSheet()?.querySelectorAll('button') ?? [])].find((b) => (b.textContent ?? '').trim() === name) ?? null;
const confirmButton = () =>
  [...(confirmSheet()?.querySelectorAll('button') ?? [])].find((b) => (b.textContent ?? '').trim() === 'احذف الصورة') ?? null;

describe('ورقة «صورة المشروع» (K04) في اللوحة الحية — الصفوف تعمل', () => {
  it('بلا صورة: لا صف «احذف الصورة»؛ «اختر من الصور» يضع صورة نموذجية ويغلق الورقة', async () => {
    await mount();
    expect(live.current!.ui.settingsEdits.projectLogo ?? null).toBeNull();
    expect(row('اختر من الصور')).not.toBeNull();
    expect(row('التقط صورة')).not.toBeNull();
    expect(row('احذف الصورة')).toBeNull();
    await click(row('اختر من الصور'));
    expect(live.current!.ui.settingsEdits.projectLogo).toMatch(/^data:image\/svg\+xml/);
    expect(photoSheet()).toBeNull();
  });

  it('مع صورة: «احذف الصورة» يفتح التأكيد، والحذف يعيد الرسم ويغلق كل شيء', async () => {
    await mount();
    await click(row('التقط صورة'));
    expect(live.current!.ui.settingsEdits.projectLogo).not.toBeNull();
    // أعِد فتح الورقة (كانت أُغلقت بعد الاختيار) من صفّها الحي في K08
    await reopenFromK08();
    expect(row('احذف الصورة')).not.toBeNull();
    await click(row('احذف الصورة'));
    // ورقة التأكيد بكلمات ورقة الصورة القديمة نفسها
      expect(confirmSheet()).not.toBeNull();
    expect(live.current!.ui.settingsEdits.projectLogo).not.toBeNull();
    await click(confirmButton());
    expect(live.current!.ui.settingsEdits.projectLogo ?? null).toBeNull();
    expect(confirmSheet()).toBeNull();
    expect(photoSheet()).toBeNull();
  });

  it('إلغاء التأكيد يترك الصورة ويعيد ورقة الصورة', async () => {
    await mount();
    await click(row('اختر من الصور'));
    await reopenFromK08();
    await click(row('احذف الصورة'));
    const cancel = [...(confirmSheet()?.querySelectorAll('button') ?? [])].find((b) => !['احذف الصورة'].includes((b.textContent ?? '').trim()));
    await click(cancel ?? null);
    expect(live.current!.ui.settingsEdits.projectLogo).not.toBeNull();
    expect(row('اختر من الصور')).not.toBeNull();
  });
});
