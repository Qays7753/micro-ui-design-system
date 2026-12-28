/**
 * MovementRow.types.ts — props of the movement row (BATCH2-SPECS §2.1;
 * MICRO-R7 06-rows §1/§3; BRIEF 23.18 unified vocabulary).
 *
 * A money-in/money-out movement in a list: an ObjectRow with the circle
 * 40 filled in the direction's color (the white arrow 20 inside), the
 * party as the title — ONE line inside SlideName — the fund/description
 * as the second line, and at the end Money signed by the direction with
 * small fils (an amount below one dinar renders all one size). The
 * status is a WORD under the amount («لم يُحفظ» waiting, «ملغاة»
 * neutral, the badge slot's word with its tone); when a status word AND
 * a date both exist the status takes the tail and the date joins the
 * caption («الكاش، 27/11»). القرار 78(د): the row reads the DATE alone
 * (the time lives in the movement's details when opened), and a row
 * with no tail line renders no empty slot. The transfer between funds
 * is NOT this row (TransferRow).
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
     *  the FILLED petrol circle (money-out, role.money-out) with a petrol
     *  unsigned amount. «−» belongs to below zero alone — never a row's
     *  direction (§1 rule 5). */
    direction: MovementDirection;
    /** A7 (`mark`† on the operational rows): when set, the row renders the
     *  party's EntityMark (its letter from this string) INSTEAD of the
     *  movement icon. The default stays the icon exactly — C5: the
     *  operational money rows carry no entity mark; the host opts in where
     *  the screen's context needs the party's face. */
    mark?: string;
    /** A draft movement: the «لم يُحفظ» WAITING WORD under the amount
     *  (MICRO-R7 06-rows §1 — it was a badge on the second line); the
     *  amount keeps its direction color and the reader hears «لم
     *  يُحفظ، خرج 8 دنانير» (§6). */
    draft?: boolean;
    /** A CANCELLED movement (القرار 85 §2.1 + 06-rows §1): the circle
     *  rests gray (--muted), the amount strikes through in text-secondary
     *  with NO direction color, the «ملغاة» NEUTRAL WORD rides under the
     *  amount, and the reader hears «ملغاة، كان المبلغ 7 دنانير» (§6). */
    cancelled?: boolean;
    /** 06-rows §1: the row's ONE status WORD under the amount — its
     *  words join the reader line and its tone paints it. «صارت تحت
     *  الصفر» (problem) rides it from the screen on the movement that
     *  crossed the fund (§2.1). One word per row, and its order is the
     *  spec's: المشكلة ثم الانتظار ثم الباقي — `badge` (the problem)
     *  wins over the draft's waiting word, and a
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
     *  With a status word (draft/cancelled/badge) the DATE joins the
     *  caption instead («الكاش، 27/11») and the word takes this slot;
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
    /** Extra trailing content under the amount when no status word and
     *  no date exist — a node passes through untouched, a string rides
     *  the time slot (isolated LTR). */
    trailing?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
}
