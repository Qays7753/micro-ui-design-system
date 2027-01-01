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

/**
 * A Jordanian phone number in every common way of writing it — ONE run
 * whatever its separators (a space, a hyphen or a dot between two digit
 * groups: 079 123 4567 · 079-123-4567 · 079.123.4567 — ROUND-FIX §9,
 * owner 31/12/2026: dotted numbers are isolated too).
 * Each arm fixes the digit count, so a run can never bleed into a number
 * that follows it. The arms are tried in order, longest first.
 *   - international: +962 79 123 4567 · +962791234567 · +962-79-123-4567 ·
 *     00962 79 123 4567 (nine digits after the code, eight for a landline;
 *     the lookahead stops the run at the number's last digit)
 *   - national mobile: 079 123 4567 · 0791234567 · 079-123-4567 (ten digits)
 *   - national landline: 06 555 5555 · 065555555 (nine digits)
 *   - the mobile without its leading zero: 79 123 4567 · 791234567
 */
const PHONE_RE = [
  '(?:\\+|00)?962[\\s.-]?\\d(?:[\\s.-]?\\d){7}(?:[\\s.-]?\\d)?(?![\\s.-]?\\d)',
  '0[2-8][\\s.-]?\\d(?:[\\s.-]?\\d){7}',
  '0[2-8](?:[\\s.-]?\\d){7}',
  '7[789](?:\\d{7}|[\\s.-]?\\d{3}[\\s.-]?\\d{4})',
  '(?:\\+|00)962',
].join('|');

/**
 * Dates, times and phone numbers — the same three shapes of R3/check 21.
 * The month/year arm (12/2026) precedes the general date arm so the year
 * never splits off («12/20|26» would read broken); the general arm then
 * covers short dates (23/11) and full dates (14/07/2026).
 */
const ISOLATED_RE = new RegExp(
  `(${PHONE_RE}|\\d{1,2}:\\d{2}|\\d{1,2}\\/\\d{4}|\\d{1,2}\\/\\d{1,2}(?:\\/\\d{2,4})?|\\d{1,3}-\\d{4,6})`,
  'g',
);

/**
 * C2.4 (design standard, check 13.9): « · » never starts nor ends a drawn
 * line. A break is allowed at any regular space, so a separator between two
 * regular spaces can land on either edge. The two spaces around the dot
 * become non-breaking (U+00A0), which glues the dot to BOTH neighbours — the
 * only placement that keeps it off both edges (a break before it or after it
 * would put it on one). Components-round item 3: the fix lives in this one
 * shared helper, so every host string that rides it is protected.
 */
const SEP_DOT = / · /g;
export const glueSeparators = (text: string): string => text.replace(SEP_DOT, '\u00A0·\u00A0');

/** Split a string into isolated digit runs and plain text runs (R3). */
export function splitIsolatedRuns(text: string): IsolatedRun[] {
  const runs: IsolatedRun[] = [];
  let last = 0;
  for (const match of text.matchAll(ISOLATED_RE)) {
    const index = match.index ?? 0;
    if (index > last) runs.push({ text: glueSeparators(text.slice(last, index)), isolated: false });
    runs.push({ text: match[0], isolated: true });
    last = index + match[0].length;
  }
  if (last < text.length) runs.push({ text: glueSeparators(text.slice(last)), isolated: false });
  return runs;
}

/**
 * Render a string with its date/time/phone runs LTR-isolated (R3).
 *
 * The isolated runs ride <bdi className="mds-isolated-value" dir="ltr">
 * (the Money anatomy); plain runs stay raw text so a host's own markup,
 * CSS and text nodes are untouched. A string with no digit run renders
 * as the plain string itself — no wrapper, no cost.
 */
export function IsolatedText({ text }: { text: string }): ReactNode {
  const runs = splitIsolatedRuns(text);
  let hasIsolated = false;
  for (const run of runs) {
    if (run.isolated) {
      hasIsolated = true;
      break;
    }
  }
  if (!hasIsolated) return glueSeparators(text);
  return (
    <>
      {runs.map((run, i) =>
        run.isolated ? (
          <bdi key={i} className="mds-isolated-value" dir="ltr">
            {run.text}
          </bdi>
        ) : (
          run.text
        ),
      )}
    </>
  );
}
