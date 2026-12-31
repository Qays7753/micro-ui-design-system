/**
 * Types for `no-jsx-comment-text.mjs` (the ESLint config files are type-checked
 * through tsconfig `include`; the rule itself stays plain JavaScript so it loads
 * on every Node the package supports).
 */
import type { ESLint } from 'eslint';

declare const microRules: ESLint.Plugin;

export default microRules;
