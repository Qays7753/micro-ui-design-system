/**
 * SellerLine.types.ts — props of the market's seller line (MICRO-MARKET-2.0
 * §1.6, S03; design-kit/13-market `.sl`).
 *
 * The one line for a supplier who has not posted a listing yet:
 * «تبيع بالجملة؟» over «أضف إعلانك، ويصلك أصحاب المشاريع». It leaves after
 * the first listing, or when the user closes it — the app decides whether
 * to render it. Free design-value props banned (23.18).
 */
import type { ButtonHTMLAttributes, Ref } from 'react';
export interface SellerLineProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress'> {
    /** Fired on release unless the press was cancelled (moved > 8px) — the
     *  app opens its add-a-listing flow (the guest: the sign-in sheet). */
    onPress: () => void;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
}
