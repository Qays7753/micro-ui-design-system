import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ar } from './ar';

/**
 * MICRO-UI-TEXTS-2026-12-31.md is the owner-approved wording of 177 texts
 * (ROUND-FIX D11: texts come from that file verbatim; when a text does not
 * fit, the component changes, never the text). This test reads the file's
 * tables and holds every listed key to its approved column, so the dictionary
 * cannot drift from the approval by a later edit.
 */
const DOC = join(
  import.meta.dirname,
  '..', '..', '..', 'docs', 'design-system', 'ui-texts', 'MICRO-UI-TEXTS-2026-12-31.md',
);

interface Row {
  readonly keys: readonly string[];
  readonly approved: string;
}

function approvedRows(): Row[] {
  const rows: Row[] = [];
  for (const line of readFileSync(DOC, 'utf8').split('\n')) {
    const cells = line.split('|').map((cell) => cell.trim());
    // | `key` / `key`، `key` | current | approved |
    if (cells.length < 5 || !cells[1].startsWith('`')) continue;
    if (cells[1] === '`المفتاح`') continue;
    const keys = cells[1].split('،').map((cell) => cell.replaceAll('`', '').trim());
    rows.push({ keys, approved: cells[3] });
  }
  return rows;
}

describe('MICRO-UI-TEXTS-2026-12-31 (owner-approved wording)', () => {
  it('the file carries the 177 approved rows', () => {
    expect(approvedRows()).toHaveLength(177);
  });

  it('every listed key exists in the dictionary', () => {
    const rows = approvedRows();
    const missing = rows.flatMap((row) => row.keys).filter((key) => !(key in ar));
    expect(missing).toEqual([]);
  });

  it('every listed key renders its approved text verbatim', () => {
    const rows = approvedRows();
    const drifted = rows.flatMap((row) =>
      row.keys
        .filter((key) => key in ar && ar[key as keyof typeof ar].text !== row.approved)
        .map((key) => `${key}: «${ar[key as keyof typeof ar].text}» ≠ «${row.approved}»`),
    );
    expect(drifted).toEqual([]);
  });
});
