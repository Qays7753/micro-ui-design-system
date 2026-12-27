/**
 * MovementRow.types.ts — props of the movement row (BATCH2-SPECS §2.1;
 * BRIEF 23.18 unified vocabulary).
 *
 * A money-in/money-out movement in a list: an ObjectRow (row-with-mark 72)
 * with the movement's EntityMark (movement-in / movement-out icon), the
 * party as the title (or the description when no party), the second line
 * «<الصندوق> · <الوصف>», and at the end Money signed by the direction —
 * the amount is ALWAYS text-primary, in or out (BRIEF 8). A draft shows
 * the «مسودة» badge in place of the date. القرار 78(د): the row reads
 * the DATE ALONE (the time lives in the movement's details when opened),
 * and a row with no tail line renders no empty slot. The transfer
 * between funds is NOT this row (TransferRow).
 */
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
import type { Tone } from '../../tokens/tokens';
import type { DataState } from '../../lib/types';
import type { RowMotionProps } from '../../motion/row-motion';
/** The movement direction drives the mark icon AND the Money sign. */
export type MovementDirection = 'in' | 'out';
export interface MovementRowProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress' | 'onLongPress' | 'value'>, RowMotionProps {
    /** The title: the party when there is one, else the description. */
    label: string;
    /** The second line: «درج الكاش · وصف الحركة» (the description only when
     *  the title is the party; the fund alone otherwise). */
    caption?: string;
    /** The amount; null renders «—» (BRIEF 8: a missing value is not a zero). */
    value: MoneyInput;
    /** The unified meaning (القرار 85 توضيح 2): in → the FILLED green
     *  circle (money-in, role.money-in) with a green unsigned amount; out →
     *  the HOLLOW petrol circle (money-out, role.money-out) with a petrol
     *  unsigned amount. «−» belongs to below zero alone — never a row's
     *  direction (§1 rule 5). */
    direction: MovementDirection;
    /** A7 (`mark`† on the operational rows): when set, the row renders the
     *  party's EntityMark (its letter from this string) INSTEAD of the
     *  movement icon. The default stays the icon exactly — C5: the
     *  operational money rows carry no entity mark; the host opts in where
     *  the screen's context needs the party's face. */
    mark?: string;
    /** A draft movement: the «لم يُحفظ» waiting badge at the END of the
     *  second line (القرار 85 §2.1/§5 — it was «مسودة» under the amount);
     *  the amount keeps its direction color and the reader hears «لم
     *  يُحفظ، خرج 8 دنانير» (§6). */
    draft?: boolean;
    /** A CANCELLED movement (القرار 85 §2.1): the circle turns
     *  text-secondary, the amount strikes through in text-secondary with
     *  NO direction color, the «ملغاة» neutral badge ends the second line,
     *  and the reader hears «ملغاة، كان المبلغ 7 دنانير» (§6). */
    cancelled?: boolean;
    /** §8/§5: the row's ONE badge — its words join the reader line and
     *  its tone paints it. «صارت تحت الصفر» (problem) rides it from the
     *  screen on the movement that crossed the fund (§2.1). One badge per
     *  row, and its order is the spec's: المشكلة ثم الانتظار ثم الباقي —
     *  `badge` (the problem) wins over the draft's waiting badge, and a
     *  cancelled row keeps «ملغاة» alone. */
    badge?: {
        label: string;
        tone?: Tone;
    };
    /** The row's single tail line under the amount — القرار 78(د): the
     *  host passes the DATE alone («الخميس 24/12» — «صف الحركة يعرض
     *  التاريخ وحده، والوقت يظهر في تفاصيل الحركة عند فتحها»); the
     *  time itself lives in the movement's DETAILS (the host's sheet),
     *  never in the row. The digits ride LTR isolation (R3, check 21).
     *  The badges live on the SECOND LINE's end (القرار 85 §5), not here;
     *  absent (with no `trailing`) the slot renders NOTHING — the end
     *  column closes at the amount, no empty span. */
    time?: string;
    /** Fires when the row is pressed (opens the movement's sheet). */
    onPress?: () => void;
    /** Long-press opens the action menu (edit / delete the movement). */
    onLongPress?: () => void;
    /** Loading renders the Skeleton row shapes (BATCH2 §0.2 item 1). */
    state?: DataState;
    /** Disables the row (23.24(15)). */
    disabled?: boolean;
    /** Extra trailing content (a StatusBadge) — reserved for the lab. */
    trailing?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
}
