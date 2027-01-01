// node --test ds/tools/eslint-rules/no-jsx-comment-text.test.mjs
// Proof of the local rule: the three shapes that showed to users fail, every
// legitimate comment or text passes.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Linter } from 'eslint';
import microRules from './no-jsx-comment-text.mjs';

const linter = new Linter();
// Espree parses JSX only when asked; the real configs use the TypeScript parser,
// which produces the same JSXText nodes.
const config = [
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'micro-rules': microRules },
    rules: { 'micro-rules/no-jsx-comment-text': 'error' },
  },
];

/** Number of `no-jsx-comment-text` messages ESLint reports for `code`. */
function problems(code) {
  const messages = linter.verify(code, config, { filename: 'Sample.tsx' });
  assert.deepEqual(
    messages.filter((message) => message.fatal),
    [],
    'every sample must parse',
  );
  return messages.filter((message) => message.ruleId === 'micro-rules/no-jsx-comment-text');
}

test('a block comment between JSX children is text and is rejected', () => {
  assert.equal(
    problems(`
      export function Card() {
        return (
          <section>
            {items.length ? <div /> : null}
            /* D3 + D8 (owner, 31/12/2026; R1/9): the irreversible action */
            <div className="actions" />
          </section>
        );
      }
    `).length,
    1,
  );
});

test('a block comment after a self-closing child is rejected (the lab back arrow)', () => {
  assert.equal(
    problems(`
      export const Back = () => (
        <IconButton label="رجوع"><ArrowNextIcon /> /* D9: سهم الرجوع بذيل */</IconButton>
      );
    `).length,
    1,
  );
});

test('a multi-line block comment between children is reported once (the driver file screen)', () => {
  assert.equal(
    problems(`
      export const Row = () => (
        <>
          <SaveIcon />
          /* أمر الجولة 3 البند 6: الشاشة مشتركة (المالك من الدليل
             والسائق من «اعرض ملفي») — المالك في كل صفحاته كما هو */
          {role !== 'owner' ? <BarLogo /> : null}
        </>
      );
    `).length,
    1,
  );
});

test('a line comment in JSX text is rejected', () => {
  assert.equal(problems('export const A = () => <p>مرحبا\n// TODO\n</p>;').length, 1);
});

test('a comment inside braces is a comment and passes', () => {
  assert.equal(
    problems(`
      export const A = () => (
        <section>
          {/* D3 + D8: the irreversible action is the solid red button */}
          <div className="actions" />
        </section>
      );
    `).length,
    0,
  );
});

test('a comment inside a child expression is a real comment and passes', () => {
  assert.equal(
    problems('export const A = ({ n }) => <section>{n ? <div /> : null /* note */}</section>;').length,
    0,
  );
});

test('ordinary text passes, including an address and slashes inside a line', () => {
  assert.equal(
    problems(`
      export const A = () => (
        <p>
          https://example.com/a//b
          × 3 ÷ 4 — 2/3
        </p>
      );
    `).length,
    0,
  );
});

test('a comment string written on purpose passes', () => {
  assert.equal(problems('export const A = () => <code>{\'/* not a comment */\'}</code>;').length, 0);
});
