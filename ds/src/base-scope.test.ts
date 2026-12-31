/**
 * base-scope.test.ts — base.css styles the library's scope and nothing else
 * (lib-review R1/4: «base.css يغيّر التطبيق كله»).
 *
 * The browser proof lives in tools/ds-gates/ds-install.py (a host button and
 * paragraph compute the same with and without the library); this file pins
 * the source contract so the global element rules cannot come back unnoticed.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const base = readFileSync(join(__dirname, 'base.css'), 'utf8');
// every selector line of the file: a line that opens a rule block
const selectors = base.match(/^[^@\s/][^{};]*\{/gm) ?? [];

describe('base.css is scoped to the library (lib-review R1/4)', () => {
  it('writes no rule on html, body, :root, a bare element or a bare pseudo-class', () => {
    const global = selectors.filter((s) =>
      /^(html|body|:root|button|input|a|p|\*|:focus-visible|\[role)/.test(s),
    );
    expect(global).toEqual([]);
  });

  it('the scope class carries the reading type, the text colour and the light scheme', () => {
    const rule = base.match(/\n\.mds-root\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('font-family: var(--mds-font-text)');
    expect(rule).toContain('font-size: var(--mds-type-body-size)');
    expect(rule).toContain('line-height: var(--mds-type-body-line)');
    expect(rule).toContain('color: var(--mds-color-text-primary)');
    expect(rule).toContain('color-scheme: light');
    expect(rule).not.toContain('background-color');
  });

  it('the control and focus defaults live under the scope with zero specificity', () => {
    expect(base).toMatch(
      /:where\(\.mds-root\) :where\(button, \[role='button'\]\) \{[^}]*touch-action: manipulation/s,
    );
    expect(base).toMatch(/:where\(\.mds-root\) :focus-visible \{[^}]*--mds-role-focus-ring/s);
  });
});
