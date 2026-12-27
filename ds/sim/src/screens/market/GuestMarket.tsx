/**
 * S-سوق — هيكل الزائر (مواصفة السوق 0.2 والقرار 40): GuestShell بلا
 * TabBar ولا مربع شريط، والسوق بأسعاره الظاهرة للزائر (0.3.4: إخفاء
 * المبالغ لا يسري على السوق)، وSearchField أول عنصر تحت الهيكل يبحث
 * في السوق كله (القرار 3: الضغط يفتح M-16 — المحاكاة: بحث حي في
 * المحتوى، بند 111)، وكل فعل يحتاج دخولاً يفتح M-12 (الحفظ، وإعلاناتي،
 * والمحفوظة، والتواصل في M-09). مبدّل «السوق / دليل السائقين» استثناء
 * مكتوب: شاشات دليل السائقين القديمة (V-01) خارج مواصفة السوق، وتبقى
 * كما هي حتى جولتها؛ لا أرقام هواتف في السوق للزائر (2.1.7 ق1).
 *
 * السوق 2.0 (عيب المالك في SIM-PENDING — «الزائر ما زال يرى السوق
 * القديم»): خلف MARKET_NEXT_READY جولة السوق الجديدة تركب للزائر
 * هنا — رئيسيتها في هيكل الزائر نفسه (h1 والمبدّل وبحث القرار 40)،
 * وشاشاتها الفرعية برأسها (بلا «اسأل» — البند 127). المفتاح مطفأ
 * فسلوك الزائر كما هو حرفياً.
 */
import { GuestShell, SegmentedControl } from '@micro/ds';
import { guestMarkRef } from '../../motion/logoRefs';
import type { SegmentOption } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { MARKET_NEXT_READY } from '../../state/featureFlags';
import { MarketHomeBody } from './MarketScreen';
import { MarketNextFlow } from './MarketNextFlow';
import { GuestDelivery } from './GuestDelivery';
import { MK } from './marketParts';

const SEGMENTS: readonly SegmentOption[] = [
  { value: 'market', label: MK.market },
  { value: 'directory', label: MK.guestDirectory },
];

export function GuestMarket() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const segment = state.delivery.guestSegment;

  /* السوق 2.0 خلف المفتاح: الجولة الجديدة بديلة guest (رئيسية بهيكل
   * الزائر وشاشات فرعية برأسها). المبدّل باقٍ على الرئيسية (استثناء
   * دليل السائقين) — واختيار الدليل يعيد هذا العرض القائم كما هو. */
  if (MARKET_NEXT_READY && segment === 'market') {
    return <MarketNextFlow guest />;
  }

  return (
    <GuestShell
      className="sim-screen sim-screen--guest"
      data-sim-screen-body="market"
      /* MICRO-R6 §4: مرساة فتح الزائر — شعار الشريط الساكن. */
      markRef={guestMarkRef}
    >
      {/* L7/Y3: هيكل الزائر بلا مربع شريط — العنوان h1 باسم الجزء المعروض. */}
      <h1 className="sim-entity-title sim-guest-h1">
        {segment === 'directory' ? MK.guestDirectory : MK.market}
      </h1>
      {/* القرار 73ز (R4-48): مدخل دخول واحد في الرأس — خانة Google في
          شريط الهيكل وحدها، وحُذف زر «دخول تجريبي» المكرر تحتها. دخول
          المحاكاة يبقى من أفعال السوق المسوّرة (M-12 «تابع») ومن ورقة
          بوابة دليل السائقين (V-03) حيث نيّة الدخول نفسها. */}
      {/* استثناء مكتوب (قرار المالك): المبدّل يبقى لشاشات دليل السائقين
          القديمة (V-01) التي لم تدخل مواصفة السوق بعد. */}
      <div className="sim-guest-seg" data-market-switch-exception="دليل السائقين — خارج مواصفة السوق، يبقى حتى جولته">
        <SegmentedControl
          leading={SEGMENTS}
          value={segment}
          onChange={(v) => dispatch({ type: 'delivery/guestSegment', segment: v as 'market' | 'directory' })}
          label={MK.guestSegmentsLabel}
        />
      </div>
      {segment === 'directory' ? <GuestDelivery /> : <MarketHomeBody />}
    </GuestShell>
  );
}
