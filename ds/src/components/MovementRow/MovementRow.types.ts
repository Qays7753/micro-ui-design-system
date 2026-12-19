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
import type { DataState } from '../../lib/types';
import type { RowMotionProps } from '../../motion/row-motion';

/** The movement direction drives the mark icon AND the Money sign. */
export type MovementDirection = 'in' | 'out';

export interface MovementRowProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress' | 'onLongPress' | 'value'>,
    RowMotionProps {
  /** The title: the party when there is one, else the description. */
  label: string;
  /** The second line: «درج الكاش · وصف الحركة» (the description only when
   *  the title is the party; the fund alone otherwise). */
  caption?: string;
  /** The amount; null renders «—» (BRIEF 8: a missing value is not a zero). */
  value: MoneyInput;
  /** القرار 79(ز) — compact · detailed (Money's mode): the finance
   * family's amounts render three decimals ALWAYS («450.000 د»); the
   * default keeps the brief's own compact. */
  mode?: 'compact' | 'detailed';
  /** in → «+» with the movement-in mark; out → «−» with movement-out. */
  direction: MovementDirection;
  /** A7 (`mark`† on the operational rows): when set, the row renders the
   *  party's EntityMark (its letter from this string) INSTEAD of the
   *  movement icon. The default stays the icon exactly — C5: the
   *  operational money rows carry no entity mark; the host opts in where
   *  the screen's context needs the party's face. */
  mark?: string;
  /** A draft movement: the «مسودة» waiting badge replaces the date. */
  draft?: boolean;
  /** The row's single tail line under the amount — القرار 78(د): the
   *  host passes the DATE alone («الخميس 24/12» — «صف الحركة يعرض
   *  التاريخ وحده، والوقت يظهر في تفاصيل الحركة عند فتحها»); the
   *  time itself lives in the movement's DETAILS (the host's sheet),
   *  never in the row. The digits ride LTR isolation (R3, check 21).
   *  Absent (with no `trailing` and no draft) the slot renders NOTHING —
   *  the end column closes at the amount, no empty span. */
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
