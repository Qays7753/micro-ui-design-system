/**
 * S-سوق — هيكل الزائر (مواصفة السوق 0.2 والقرار 40): GuestShell بلا
 * TabBar ولا مربع شريط، والسوق بأسعاره الظاهرة للزائر (0.3.4: إخفاء
 * المبالغ لا يسري على السوق)، وSearchField أول عنصر تحت الهيكل يبحث
 * في السوق كله (القرار 3: الضغط يفتح M-16 — المحاكاة: بحث حي في
 * المحتوى، بند 111)، وكل فعل يحتاج دخولاً يفتح M-12 (الحفظ، وإعلاناتي،
 * والمحفوظة، والتواصل في M-09). مبدّل «السوق / دليل السائقين» استثناء
 * مكتوب: شاشات دليل السائقين القديمة (V-01) خارج مواصفة السوق، وتبقى
 * كما هي حتى جولتها؛ لا أرقام هواتف في السوق للزائر (2.1.7 ق1).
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
      {/* L7/Y3: هيكل الزائر بلا مربع شريط — العنوان h1 باسم الجزء المعروض. */}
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
      {/* استثناء مكتوب (قرار المالك): المبدّل يبقى لشاشات دليل السائقين
          القديمة (V-01) التي لم تدخل مواصفة السوق بعد. */}
      <div className="sim-guest-seg" data-market-switch-exception="دليل السائقين — خارج مواصفة السوق، يبقى حتى جولته">
        <SegmentedControl
          leading={SEGMENTS}
          value={segment}
          onChange={(v) => dispatch({ type: 'delivery/guestSegment', segment: v as 'market' | 'directory' })}
          label="أجزاء الزائر"
        />
      </div>
      {segment === 'directory' ? <GuestDelivery /> : <MarketHomeBody />}
    </GuestShell>
  );
}
