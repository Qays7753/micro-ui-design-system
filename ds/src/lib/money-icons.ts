/**
 * money-icons.ts — the ONE source of the money icons (ROUND-FIX D2,
 * amending decision 85; MICRO-MONEY-3.0 §3–§4).
 *
 * - ARROW = money that actually MOVED: `in` ↙ (arrows-down-left), `out` ↗
 *   (arrows-up-right), `transfer` (the transfer pair). Never flipped in RTL.
 * - HAND = money still OWED or DUE: `forYou` («لك», money coming to the
 *   hand) ← hand-arrow-down; `againstYou` («عليك», money leaving the
 *   hand) ← hand-arrow-up. Colours are unchanged (decision 85 §7).
 *
 * Every component that draws a money icon reads it from here, so a row of
 * one owner and a card of another never disagree on what a hand means.
 */
import { ArrowDownLeftIcon, ArrowUpRightIcon, HandArrowDownIcon, HandArrowUpIcon, TransferIcon } from '../icons';

/** What the icon says about the money. */
export type MoneyIconMeaning = 'in' | 'out' | 'transfer' | 'forYou' | 'againstYou';

/** The icon of each meaning (D2). */
export const MONEY_ICONS = {
  in: ArrowDownLeftIcon,
  out: ArrowUpRightIcon,
  transfer: TransferIcon,
  forYou: HandArrowDownIcon,
  againstYou: HandArrowUpIcon,
} as const;

/** The icon component for a meaning. */
export function moneyIconFor(meaning: MoneyIconMeaning) {
  return MONEY_ICONS[meaning];
}

/** The hand meaning of a debt direction: `in` is «لك», `out` is «عليك». */
export function debtHandMeaning(direction: 'in' | 'out'): 'forYou' | 'againstYou' {
  return direction === 'in' ? 'forYou' : 'againstYou';
}
