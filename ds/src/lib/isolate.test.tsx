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

  // R1/1 · R2/1: «079 123 4567» rendered «4567 123 079» over the contact
  // buttons — the old pattern knew 3-3-3 only and stranded the last digit.
  // Every common way of writing a Jordanian number is ONE run, and the
  // string's digits outside that run are zero (nothing stranded).
  it.each([
    ['3-3-4 with spaces', '079 123 4567'],
    ['ten bare digits', '0791234567'],
    ['3-3-4 with hyphens', '079-123-4567'],
    ['1-4-4 with spaces', '07 9123 4567'],
    ['international, spaced', '+962 79 123 4567'],
    ['international, bare', '+962791234567'],
    ['international, hyphens', '+962-79-123-4567'],
    ['00 prefix, spaced', '00962 79 123 4567'],
    ['landline, spaced', '06 555 5555'],
    ['landline, bare', '065555555'],
    ['mobile without its zero', '79 123 4567'],
    ['mobile without its zero, bare', '791234567'],
    // ROUND-FIX §9 (owner 31/12/2026): «أرقام الهاتف بنقاط (079.123.4567)
    // معزولة أيضاً» — the dot is a separator like the space and the hyphen.
    ['3-3-4 with dots', '079.123.4567'],
    ['international, dotted', '+962.79.123.4567'],
    ['landline, dotted', '06.555.5555'],
    ['mobile without its zero, dotted', '79.123.4567'],
    ['mixed separators', '079-123.4567'],
  ])('isolates the whole number written as %s', (_name, number) => {
    const runs = splitIsolatedRuns(number);
    expect(runs).toEqual([{ text: number, isolated: true }]);
    const digitsOutside = runs.filter((r) => !r.isolated).join('').replace(/\D/g, '');
    expect(digitsOutside).toBe('');
  });

  // ROUND-FIX §9: a dot between digit groups is a phone separator — but a
  // decimal point inside an amount never makes a phone. The arms fix their
  // digit counts, so «1.250.000» and «4.500» stay plain (Money draws them).
  it('a dotted number is isolated inside a sentence, and amounts with a decimal point are not phones', () => {
    expect(splitIsolatedRuns('اتصل بعمر على 079.123.4567 اليوم')).toEqual([
      { text: 'اتصل بعمر على ', isolated: false },
      { text: '079.123.4567', isolated: true },
      { text: ' اليوم', isolated: false },
    ]);
    expect(splitIsolatedRuns('السعر 1.250.000 د والمجموع 4.500')).toEqual([
      { text: 'السعر 1.250.000 د والمجموع 4.500', isolated: false },
    ]);
    expect(splitIsolatedRuns('دفعة 0.500 د')).toEqual([
      { text: 'دفعة 0.500 د', isolated: false },
    ]);
  });

  it('isolates the number inside an Arabic sentence and keeps the words outside', () => {
    expect(splitIsolatedRuns('اتصل بعمر على 079 123 4567 اليوم')).toEqual([
      { text: 'اتصل بعمر على ', isolated: false },
      { text: '079 123 4567', isolated: true },
      { text: ' اليوم', isolated: false },
    ]);
  });

  it('still isolates dates, times and plates beside a number — the arms never bleed into each other', () => {
    expect(splitIsolatedRuns('اليوم 07 9123 4567 في 10:24 ص').map((r) => r.text)).toEqual([
      'اليوم ',
      '07 9123 4567',
      ' في ',
      '10:24',
      ' ص',
    ]);
    expect(splitIsolatedRuns('يستحق 06/12/2026').map((r) => r.text)).toEqual(['يستحق ', '06/12/2026']);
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
