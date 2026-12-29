/**
 * S-سوق — هيكل الزائر (مواصفة السوق 0.2 والقرار 40): GuestShell بلا
 * TabBar ولا مربع شريط. الجولة 4 (4/04-guest): الشريط فيه الشعار
 * والبحث و«ادخل»، والمحتوى صفحة الزائر الجديدة من MarketNextFlow
 * guest (بطاقة الدعوة والمربعان والأقسام وأحدث الإعلانات؛ والمربعان
 * يفتحان السوق الكاملة وصفحة الدليل برأسها ورجوعها). العنوان الظاهر
 * والمبدّل حُذفا والعنوان «السوق» مخفي لقارئ الشاشة في الحاوية.
 *
 * السوق 2.0: جولة السوق الجديدة للزائر هنا — وشاشاتها الفرعية برأسها
 * (بلا «اسأل» — البند 127). لا أرقام هواتف في السوق للزائر (2.1.7 ق1).
 */
import { GuestShell } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { guestMarkRef } from '../../motion/logoRefs';
import { MarketNextFlow } from './MarketNextFlow';
import { MK } from './marketParts';

export function GuestMarket() {
  const dispatch = useSimDispatch();
  const stack = useSim().market.nextFlow;
  const push = (name: 'market' | 'directory') => {
    dispatch({ type: 'market/nextFlow', views: [...stack.views, { name }], forward: true });
  };
  return (
    <GuestShell
      className="sim-screen sim-screen--guest"
      data-sim-screen-body="market"
      /* MICRO-R6 §4: مرساة فتح الزائر — شعار الشريط الساكن. */
      markRef={guestMarkRef}
      /* الجولة 4: البحث في الشريط يفتح «بحث السوق الموجود» — صفحة
          السوق كاملة وحقلها، و«ادخل» يفتح الشاشة الأولى بلا حركة
          الشعار (ui/startFlow — البند 3). */
      search={{ label: MK.searchInMarket, onPress: () => push('market') }}
      signIn={{ label: MK.signIn, onPress: () => dispatch({ type: 'ui/startFlow', open: true }) }}
    >
      <MarketNextFlow guest />
    </GuestShell>
  );
}
