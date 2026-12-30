/**
 * env.d.ts — the ambient name for the ONE dev-only branch pattern.
 *
 * `tsc --noEmit` (types: ["node"]) knows `process`, but the BUILD tsconfig
 * ships with "types": [] so the dist d.ts files never leak dependency types
 * — and there the bare name failed the build (the MA3.4-era catch: build
 * red while typecheck was green). This declaration restores just the name,
 * with a minimal replaceable shape: bundlers (vite) statically replace
 * `process.env.NODE_ENV` before any runtime sees it, and a declaration
 * emits no runtime code. Nothing else of node is declared — the library
 * stays browser-only.
 */
declare const process: { env: { NODE_ENV?: string } };

/* conf97 ب2 (المختبر): رسومات SVG من art/ تُستورد كما هي بـ?raw
   — vite يحوّلها نصًا، والمختبر يحقنها بdangerouslySetInnerHTML
   (المحتوى من المستودع نفسه). */
declare module '*.svg?raw' {
  const content: string;
  export default content;
}

/* جولة المكوّنات: الرسوم نفسها كعنوان (img) — StartCard يقبل img
   في صندوق رسمه، والمختبر يعرضها كذلك. */
declare module '*.svg' {
  const url: string;
  export default url;
}
