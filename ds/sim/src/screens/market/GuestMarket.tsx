/**
 * GuestMarket — هيكل الزائر (§5.1 الزائر / م1 §5.8 / 10.2 (9)) مع
 * المجموعة 4: GuestShell الحقيقي (بلا TabBar ولا ContextBar ولا AskButton
 * قبل الدخول)، ومبدّل المحتوى «السوق / دليل السائقين» (V-01 ليس له شريط
 * تبويب — مبدّل داخل المحتوى بأسلوب O-01 نفسه)، والسوق بأسعاره مقفلة
 * للزائر (LockedDetails)، وبعد «دخول تجريبي» يسجّل مشتريًا مسجلًا بلا
 * مشروع فتنكشف الأسعار.
 */
import { Button, GuestShell, SegmentedControl } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { MarketHomeBody } from './MarketScreen';
import { GuestDelivery } from './GuestDelivery';

const SEGMENTS: readonly SegmentOption[] = [
  { value: 'market', label: 'السوق' },
  { value: 'directory', label: 'دليل السائقين' },
];

export function GuestMarket() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const buyer = state.buyer;
  const segment = state.delivery.guestSegment;

  return (
    <GuestShell className="sim-screen sim-screen--guest" data-sim-screen-body="market">
      {/* L7/Y3 (الفحص 2): هيكل الزائر بلا مربع شريط يحمل اسم الشاشة —
          فالعنوان نفسه h1 الشاشة الوحيد، باسم الجزء المعروض (السوق أو
          دليل السائقين)، بطباعة title-screen نفسها. */}
      <h1 className="sim-entity-title sim-guest-h1">
        {segment === 'directory' ? 'دليل السائقين' : 'السوق'}
      </h1>
      {!buyer ? (
        <div className="sim-guest-login">
          <Button variant="secondary" onPress={() => dispatch({ type: 'role/guestLogin' })}>
            دخول تجريبي
          </Button>
        </div>
      ) : null}
      {/* مبدّل الزائر: السوق أو دليل السائقين (V-01 داخل GuestShell). */}
      <div className="sim-guest-seg">
        <SegmentedControl
          leading={SEGMENTS}
          value={segment}
          onChange={(v) => dispatch({ type: 'delivery/guestSegment', segment: v as 'market' | 'directory' })}
          label="أجزاء الزائر"
        />
      </div>
      {segment === 'directory' ? (
        <GuestDelivery />
      ) : (
        <MarketHomeBody locked={!buyer} />
      )}
    </GuestShell>
  );
}
