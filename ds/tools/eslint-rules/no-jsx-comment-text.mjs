/**
 * @fileoverview
 * Local ESLint rule `no-jsx-comment-text`.
 *
 * A `/* … *\/` or `// …` written directly between JSX children is not a comment
 * for the compiler: it is literal text, and the user reads it on the screen
 * (31/12/2026: an English code comment showed in every recording card, and
 * «D9: سهم الرجوع بذيل» next to every back arrow in the lab). A comment inside
 * JSX must sit in an expression container: `{/* … *\/}`.
 *
 * Shared by `ds/eslint.config.mjs` and `ds/sim/eslint.config.mjs`. No
 * dependency: the repo does not ship `eslint-plugin-react`.
 */

/** @typedef {import('eslint').Rule.RuleModule} ESLintRuleModule */

/**
 * Report a JSX text node when one of its lines starts a comment.
 * @type {ESLintRuleModule}
 */
const noJsxCommentText = {
  meta: {
    type: 'problem',
    docs: {
      description: 'disallow comments written as JSX text (they render as text the user reads)',
    },
    schema: [],
    messages: {
      bare: 'This comment is literal text inside JSX and the user reads it. Put it in braces: {/* … */}',
    },
  },
  create(context) {
    return {
      JSXText(node) {
        for (const line of node.value.split('\n')) {
          const trimmed = line.trimStart();
          if (trimmed.startsWith('/*') || trimmed.startsWith('//')) {
            context.report({ node, messageId: 'bare' });
            return;
          }
        }
      },
    };
  },
};

export default {
  rules: {
    'no-jsx-comment-text': noJsxCommentText,
  },
};
