/**
 * isolate.test.tsx — the shared LTR isolation of R3 (check 21).
 * What must hold for every position the check walks:
 *   1. dates, times and phones land INSIDE one <bdi dir="ltr">;
 *   2. the Arabic word around them (ص/م، يستحق، أمس، اليوم) stays
 *      OUTSIDE the isolation — the Money anatomy;
 *   3. a string without a digit run renders as the plain string.
 */
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IsolatedText, splitIsolatedRuns } from './isolate';

function isolatedTexts(container: HTMLElement): string[] {
  return [...container.querySelectorAll('bdi[dir="ltr"]')].map((b) => b.textContent ?? '');
}

describe('splitIsolatedRuns (R3)', () => {
  it('isolates the time digits and keeps ص outside (Money anatomy)', () => {
    expect(splitIsolatedRuns('10:24 ص')).toEqual([
      { text: '10:24', isolated: true },
      { text: ' ص', isolated: false },
    ]);
  });

  it('isolates a full date after an Arabic word', () => {
    expect(splitIsolatedRuns('يستحق 30/11/2026')).toEqual([
      { text: 'يستحق ', isolated: false },
      { text: '30/11/2026', isolated: true },
    ]);
  });

  it('isolates each side of a range separately — the dash stays outside', () => {
    expect(splitIsolatedRuns('06/12 – 12/12')).toEqual([
      { text: '06/12', isolated: true },
      { text: ' – ', isolated: false },
      { text: '12/12', isolated: true },
    ]);
  });

  it('isolates month/year (12/2026) and short dates (23/11)', () => {
    expect(splitIsolatedRuns('12/2026')).toEqual([{ text: '12/2026', isolated: true }]);
    expect(splitIsolatedRuns('23/11')).toEqual([{ text: '23/11', isolated: true }]);
  });

  it('isolates the whole phone number after +962', () => {
    expect(splitIsolatedRuns('+962 79 000 0000').filter((r) => r.isolated)).toEqual([
      { text: '+962 79 000 0000', isolated: true },
    ]);
    expect(splitIsolatedRuns('0779 123 456').filter((r) => r.isolated)).toEqual([
      { text: '0779 123 456', isolated: true },
    ]);
  });

  it('splits several runs in one string with plain text between them', () => {
    expect(splitIsolatedRuns('اليوم · التالي 4:00 م')).toEqual([
      { text: 'اليوم\u00A0·\u00A0التالي ', isolated: false }, // C2.4: the dot glued to both sides (13.9)
      { text: '4:00', isolated: true },
      { text: ' م', isolated: false },
    ]);
  });

  it('leaves plain text alone', () => {
    expect(splitIsolatedRuns('يستحق قريباً')).toEqual([{ text: 'يستحق قريباً', isolated: false }]);
    expect(splitIsolatedRuns('')).toEqual([]);
  });
});

describe('IsolatedText (R3)', () => {
  it('renders digit runs inside bdi dir=ltr and Arabic words outside', () => {
    const { container } = render(<span data-testid="t">{IsolatedText({ text: 'الجمعة 27/11/2026' })}</span>);
    const bdis = container.querySelectorAll('bdi.mds-isolated-value');
    expect(bdis).toHaveLength(1);
    expect(bdis[0].getAttribute('dir')).toBe('ltr');
    expect(bdis[0].textContent).toBe('27/11/2026');
    // the Arabic word is a plain text node OUTSIDE the bdi
    expect(container.querySelector('[data-testid="t"]')?.childNodes[0].textContent).toBe('الجمعة ');
  });

  it('keeps ص/م outside the isolation (10:24 ص)', () => {
    const { container } = render(<span>{IsolatedText({ text: '10:24 ص' })}</span>);
    expect(isolatedTexts(container)).toEqual(['10:24']);
    expect(container.querySelector('bdi')?.nextSibling?.textContent).toBe(' ص');
  });

  it('renders a run-free string as the plain string (no wrapper)', () => {
    const node = IsolatedText({ text: 'بلا أرقام هنا' });
    expect(typeof node).toBe('string');
    expect(node).toBe('بلا أرقام هنا');
  });

  it('isolates a plate number (digits-hyphen-digits) as ONE LTR run — the confirmed card line (components round item 5)', () => {
    const { container } = render(<span>{IsolatedText({ text: 'قبل تسليم الغرض، تأكد أن رقم اللوحة 13-55021.' })}</span>);
    const bdi = container.querySelector('bdi');
    expect(bdi?.textContent).toBe('13-55021');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    // and the two halves never split into two runs
    expect(container.querySelectorAll('bdi').length).toBe(1);
  });
  it('carries the nowrap class on the isolated run (R3: ولا تنكسر)', () => {
    const { container } = render(<span>{IsolatedText({ text: 'غداً · 07/12/2026' })}</span>);
    const bdi = container.querySelector('bdi');
    expect(bdi?.className).toBe('mds-isolated-value');
  });
});
