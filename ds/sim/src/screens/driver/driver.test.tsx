/**
 * SA7ب — the driver's screens (§5.1 السائق): no TabBar, the SegmentedControl
 * «الطلبات» / «مهامي» switches the two parts, and every job rides the REAL
 * DriverJobCard (§4.8) — ت4 the card's own quote form (AmountField + its
 * one primary), ت1 the awaiting-owner area, ت3 the EvidenceSlot +
 * SlideToConfirm, and «السجل» the real Disclosure with the done rows.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../../App';
import { SimProvider } from '../../state/store';

afterEach(cleanup);

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 60));
  });
}

function renderApp() {
  return render(
    <SimProvider>
      <App />
    </SimProvider>,
  );
}

/** Renders and enters the driver role → «الطلبات». */
async function enterDriver() {
  renderApp();
  await press(screen.getByText('عمر الزعبي'));
}

describe('SA7ب — the driver screens (§5.1)', () => {
  test('الطلبات: ت4 awaits HIS quote and ت1 awaits the owner decision — real DriverJobCards', async () => {
    await enterDriver();
    // MAIN-SCREENS 1.2/2.3 (D-05): لا PageHeader — h1 مخفي باسم الشاشة،
    // والبطل «طلبات جديدة»، والمبدّل عنصرا التبويب.
    expect(screen.getAllByText('التوصيل — الطلبات').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('طلبات جديدة')).toBeTruthy();
    expect(screen.getByText('الطلبات')).toBeTruthy();
    expect(screen.getByText('مهامي')).toBeTruthy();
    // No TabBar for the driver (9.1: عنصران فقط).
    expect(screen.queryByRole('tablist')).toBeNull();
    // ت4: the real card — the spec's title «إلى <المنطقة>", both
    // LocationSlots, the ContactBar, and the card's own quote form (ر4.1)
    // with its ONE primary.
    expect(screen.getByText('إلى إربد، شارع الجامعة')).toBeTruthy();
    // JobTrack: both cards carry the stages row (ق1: exactly one current).
    expect(screen.getAllByText('بانتظار عرض السعر').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('اتصل').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('سعرك')).toBeTruthy();
    expect(screen.getByText('أرسل العرض')).toBeTruthy();
    // ت1: his quote awaits the owner — the awaiting-owner area with the
    // real StatusBadge, and the JobTrack at «عرض سعر وصل».
    expect(screen.getByText('إلى مرج الحمام')).toBeTruthy();
    expect(screen.getByText('عرضك 3 د بانتظار قرار المالك')).toBeTruthy();
    expect(screen.getAllByText('بانتظار قرار المالك').length).toBeGreaterThanOrEqual(1);
    // Both jobs are the real component (§4.8) — no marker anywhere.
    expect(document.querySelectorAll('.mds-driver-job').length).toBe(2);
    expect(document.querySelector('[data-sim-later]')).toBeNull();
  });

  test('مهامي: ت3 in progress with the EvidenceSlot + slide, and السجل the real Disclosure (ت2)', async () => {
    await enterDriver();
    await press(screen.getByText('مهامي'));
    // ت3: the real card with the EvidenceSlot (the photo proof) and the
    // slide-to-confirm (disabled until the photo is captured).
    expect(screen.getByText('إلى الزرقاء، حي معصوم')).toBeTruthy();
    expect(screen.getByText('إثبات التسليم')).toBeTruthy();
    expect(document.querySelector('.mds-evidence-slot')).toBeTruthy();
    expect(document.querySelector('.mds-slide-confirm')).toBeTruthy();
    // The slide stays disabled until the photo is captured (ر4.3) — the
    // capture tile is a plain onClick button (not the pointer press path).
    expect(document.querySelector('.mds-slide-confirm--disabled')).toBeTruthy();
    fireEvent.click(screen.getByText('التقط صورة'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 60));
    });
    expect(document.querySelector('.mds-slide-confirm--disabled')).toBeNull();
    // «السجل» is the REAL Disclosure with the done row (ت2).
    expect(document.querySelector('.mds-disclosure')).toBeTruthy();
    expect(screen.getByText('السجل')).toBeTruthy();
    expect(screen.getByText(/ت2 · إلى الزرقاء، حي معصوم · تمّ/)).toBeTruthy();
  });

  test('the driver ContextBar: مربع الحساب الشخصي (سائق) ولا ورقة مشاريع', async () => {
    await enterDriver();
    // MAIN-SCREENS 1.2 (9.0): مربع الحساب في الدور الشخصي يعرض صورة السائق
    // واسمه و«سائق» — لا شعار المشروع (الشاشات الرئيسية للسائق).
    expect(screen.getByText('عمر الزعبي')).toBeTruthy();
    expect(screen.getByText('سائق')).toBeTruthy();
    expect(screen.queryByText('ورشة الياسمين للخياطة')).toBeNull();
    // المجموعة 3 (§5.1/§5.7): مربع الحساب يفتح لوحة الحساب للسائق أيضًا —
    // بلا قسم «مشاريعي» (واجهة واحدة) وبلا «إعدادات المشروع»، وبها
    // الإعدادات والخروج والإصدار.
    await press(screen.getByText('عمر الزعبي'));
    await screen.findByText('سجّل الخروج');
    expect(screen.queryByText('مشاريعي')).toBeNull();
    expect(screen.queryByText('حلويات بيت الريف')).toBeNull();
    expect(screen.queryByText('إعدادات المشروع')).toBeNull();
    expect(screen.getByText('إعدادات التطبيق')).toBeTruthy();
    expect(screen.getByText('إعدادات الحساب')).toBeTruthy();
  });

  test('the segments switch the two screens through the store', async () => {
    await enterDriver();
    await press(screen.getByText('مهامي'));
    // Back to الطلبات through the segment.
    await press(screen.getByText('الطلبات'));
    expect(screen.getByText('إلى إربد، شارع الجامعة')).toBeTruthy();
  });
});
