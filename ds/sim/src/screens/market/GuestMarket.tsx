/**
 * GuestMarket — the visitor's market (§5.1 الزائر / م1 §5.8 / 10.2 (9)): the
 * GuestShell's place carries its marker (its own top bar — the Arabic lockup
 * and the GoogleSignInSlot's place — with NO TabBar, NO ContextBar and NO
 * AskButton before the login), the shared market body with the prices
 * LOCKED (LockedDetails's place), and after «دخول تجريبي» (the secondary
 * button that rides the slot in part B) the registered buyer's market shows
 * the prices and the bar's end becomes the bell (+ ask).
 */
import { Button, GuestShell } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { MarketBody } from './MarketScreen';

export function GuestMarket() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const buyer = state.buyer;
  return (
    /* GuestShell الحقيقي: الشعار في الشريط العلوي + خانة دخول Google
        (بلا سكربت Google في المحاكاة فتبقى سكيلتون — زر الدخول التجريبي
        من المحاكاة يركب تحتها حتى يجيء الدخول الحقيقي)، والمحتوى يتمرر
        داخله — بلا TabBar ولا AskButton قبل الدخول. */
    <GuestShell className="sim-screen sim-screen--guest" data-sim-screen-body="market">
      {!buyer ? (
        <div className="sim-guest-login">
          <Button variant="secondary" onPress={() => dispatch({ type: 'role/guestLogin' })}>
            دخول تجريبي
          </Button>
        </div>
      ) : null}
      <MarketBody locked={!buyer} />
    </GuestShell>
  );
}
