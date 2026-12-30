/**
 * action-row.tsx — the B1 lab page of the action row (DESIGN-STANDARD
 * ROLLOUT-1 §2.3 B1, P6.1): two `Button` size="sm" in one host-composed
 * wrapping row — the P6.1 pattern that replaces the deprecated
 * `QuickActions` `pair`.
 *
 * What the page proves, per P6.1:
 * - The FIRST button is the action (primary, `mode="canvas"`, leading
 *   plus 20); the SECOND is the destination (secondary, no icon, at the
 *   row's end via margin-inline-start:auto).
 * - One button alone (the destination absent) — O-09 hides the second
 *   when there is no COD balance.
 * - When the screen carries a `HeroSurface` the first button is
 *   `tone="anchor"`† (القرار 37) — the O-09 «حجوزاتي» specimen with a
 *   real hero above the row.
 * - The long label «أضف طلباً ليوم الخميس» fits one line on 320 at 100%
 *   (197 + 83 ≤ 288); at 200% the row WRAPS (first on the first line,
 *   second under it at the start) — never clipped, never scrolled.
 * - Every interactive specimen owns real state (presses counted live).
 *
 * The row itself is the HOST's own composition (P6.1: «لا مكوّن جديد،
 * ولا تعديل على مكوّن»): a plain flex-wrap div with the touch-gap-min
 * gap — the page demonstrates it exactly as a screen would build it.
 */
import { useState } from 'react';
import {
  AmountVisibilityProvider, Button, HeroSurface, NavDeliveryIcon, PlusIcon,
  ar, t,
} from '@micro/ds';
import type { DomainSection } from './index';

/** P6.1's host composition: role="group" with the hidden screen-action
 *  label, flex-wrap, the touch-gap-min gap. The FIRST button opens the
 *  row (start side), the SECOND rides the row's END
 *  (margin-inline-start: auto) — one line when they fit, wrapped when
 *  they do not. The class lives in the lab's own css (lab-action-row). */
function ActionRow({
  groupLabel,
  children,
}: {
  groupLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="lab-action-row" role="group" aria-label={groupLabel}>
      {children}
    </div>
  );
}

function ActionRowGarden() {
  const [heroHidden, setHeroHidden] = useState(false);
  const [presses, setPresses] = useState<string[]>([]);
  return (
    <div>
      {/* «الطلبات» (K3.3): the action row as the screen composes it —
          primary first with the plus 20, secondary at the end. The long
          label is the row's own measure case (197px with icon+padding
          at 100% on 320: fits with the 83px «المنتجات»). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.twoButtons')}</span>
        <ActionRow groupLabel={ar['actionRow.ordersGroup'].text}>
          <Button variant="primary" size="sm" mode="canvas" aria-label={ar['actionRow.addFull'].text}
            leading={<PlusIcon size={20} />}
            onPress={() => setPresses((p) => [...p, 'add'])}>
            {ar['actionRow.ordersPrimaryThursday'].text}
          </Button>
          <Button variant="secondary" size="sm" mode="canvas" className="lab-action-row__second"
            onPress={() => setPresses((p) => [...p, 'products'])}>
            {ar['actionRow.ordersSecondary'].text}
          </Button>
        </ActionRow>
      </div>

      {/* One button alone — O-09 when there is no COD balance (the
          second hides; the primary keeps its content width). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.oneButton')}</span>
        <ActionRow groupLabel={ar['actionRow.ordersGroup'].text}>
          <Button variant="primary" size="sm" mode="canvas" aria-label={ar['actionRow.addFull'].text}
            leading={<PlusIcon size={20} />}
            onPress={() => setPresses((p) => [...p, 'add-today'])}>
            {ar['actionRow.ordersPrimary'].text}
          </Button>
        </ActionRow>
      </div>

      {/* O-09 «حجوزاتي»: the screen carries a HeroSurface, so the FIRST
          button is tone="anchor"† (القرار 37) — petroleum draft border and
          ink over the surface fill, the Fill-weight icon; the second is
          the plain secondary destination. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.withHero')}</span>
        <div className="lab-action-row-stage">
          {/* البند 256: عين «إخفاء المبالغ» في البطل كانت بلا معالج فلا فعل لها؛
              صارت تحت مزوّد حقيقي فتخفي المبلغ وتنقلب العين. */}
          <AmountVisibilityProvider hidden={heroHidden}>
            <HeroSurface label={ar['actionRow.heroPendingYou'].text} value="3" onChange={(visible) => setHeroHidden(!visible)} />
          </AmountVisibilityProvider>
          <ActionRow groupLabel={ar['actionRow.deliveryGroup'].text}>
            <Button variant="secondary" size="sm" mode="canvas" tone="anchor"
              aria-label={ar['actionRow.bookDelivery'].text}
              leading={<NavDeliveryIcon weight="fill" size={20} />}
              onPress={() => setPresses((p) => [...p, 'book'])}>
              {ar['actionRow.bookDelivery'].text}
            </Button>
            <Button variant="secondary" size="sm" mode="canvas" className="lab-action-row__second"
              onPress={() => setPresses((p) => [...p, 'balances'])}>
              {ar['actionRow.driverBalances'].text}
            </Button>
          </ActionRow>
        </div>
      </div>

      {/* The disabled first button: the row keeps its place, the second
          stays enabled (a disabled action never disables the
          destination beside it). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.rowDisabled')}</span>
        <ActionRow groupLabel={ar['actionRow.ordersGroup'].text}>
          <Button variant="primary" size="sm" mode="canvas" disabled
            leading={<PlusIcon size={20} />}
            onPress={() => setPresses((p) => [...p, 'never'])}>
            {ar['actionRow.ordersPrimary'].text}
          </Button>
          <Button variant="secondary" size="sm" mode="canvas" className="lab-action-row__second"
            onPress={() => setPresses((p) => [...p, 'products-disabled-row'])}>
            {ar['actionRow.ordersSecondary'].text}
          </Button>
        </ActionRow>
      </div>

      {/* The counts row: the presses prove both buttons fire and the
          disabled one fires nothing. */}
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">
          {t('state.pressed')} <bdi dir="ltr">{presses.length}</bdi>
          {presses.length > 0 ? ` · آخرها: ${presses[presses.length - 1]}` : ''}
        </span>
      </div>
    </div>
  );
}

export const actionRowSections: DomainSection[] = [
  { id: 'action-row', name: t('lab.h.actionRow'), content: <ActionRowGarden /> },
];
