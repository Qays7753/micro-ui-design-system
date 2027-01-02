/**
 * isolate.tsx — the shared LTR isolation for dates, times and phones (R3).
 *
 * R3: every value compounded of digits and symbols sits inside
 * <bdi dir="ltr"> and never breaks (white-space: nowrap), and the Arabic
 * word (ص/م، يستحق، أمس…) stays OUTSIDE the isolation — exactly the Money
 * anatomy («1,472 د»: the digits isolated, the unit after them). One
 * helper owns the split so no component re-implements it (the big-merge
 * rule: a shared class, not copies).
 *
 * What counts as an isolated run — the same shapes the design standard's
 * check 21 walks (R3's letter):
 *   - a date: 23/11, 14/07/2026, 12/2026 (month/year)
 *   - a time: 10:24, 4:00
 *   - a phone: 0791234567 · 079 123 4567 · 079-123-4567 · 079.123.4567 · +962 79 123 4567
 *     (every common way of writing it — see PHONE_RE below)
 *   - a plate: 13-55021 (digits-hyphen-digits — a hyphen between digits is a
 *     neutral in the bidi algorithm, so without isolation an RTL paragraph
 *     renders the two halves in opposite order: «55021-13»; measured on
 *     chromium — components round item 5, the confirmed card's plate line)
 *
 * The Arabic words around a run are left as plain text: the bidi
 * algorithm orders the runs by the paragraph direction, so «10:24 ص»
 * keeps its reading order while the digits themselves can never flip
 * or scatter mid-value.
 */
import type { ReactNode } from 'react';
/** One piece of the split: an isolated digit run or plain text. */
export interface IsolatedRun {
    text: string;
    isolated: boolean;
}
export declare const glueSeparators: (text: string) => string;
/** Split a string into isolated digit runs and plain text runs (R3). */
export declare function splitIsolatedRuns(text: string): IsolatedRun[];
/**
 * Render a string with its date/time/phone runs LTR-isolated (R3).
 *
 * The isolated runs ride <bdi className="mds-isolated-value" dir="ltr">
 * (the Money anatomy); plain runs stay raw text so a host's own markup,
 * CSS and text nodes are untouched. A string with no digit run renders
 * as the plain string itself — no wrapper, no cost.
 */
export declare function IsolatedText({ text }: {
    text: string;
}): ReactNode;
