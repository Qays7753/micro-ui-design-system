/// <reference types="vitest/config" />
/*
 * ds/sim — Vitest + Testing Library (PLAN-SIM tech table). The library rides
 * the same '@micro/ds' source alias as the app builds, so the tests exercise
 * the real component code. Environment: jsdom (React DOM testing).
 *
 * مشروعان (ONE-COPY، الملحق 9 — المفاتيح على main = النسخة المنشورة):
 * - normal: كل ملفات الاختبار عدا القديمة، بقيم المفاتيح المنشورة.
 * - legacy: الملفات الـ71 التي تفحص الشاشات القديمة (قائمتها في
 *   coordinator/ORDER-1-legacy-tests.txt وحده)، وVITE_SIM_LEGACY_SCREENS=1
 *   يعيد فيها القيم القديمة (state/featureFlags.ts). `npm test` يشغّل الاثنين.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

const simDir = fileURLToPath(new URL('.', import.meta.url));
const dsDir = resolve(simDir, '..');

const legacyList = resolve(dsDir, '..', 'coordinator', 'ORDER-1-legacy-tests.txt');
const legacyTests: string[] = existsSync(legacyList)
  ? readFileSync(legacyList, 'utf8').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'))
  : [];

const shared = {
  environment: 'jsdom',
  globals: false,
  setupFiles: ['src/test-setup.ts'],
  css: false,
};

export default defineConfig({
  plugins: [react()],
  // micro-r5: ملفات رسم StartArt (?raw) تعيش في المكتبة خارج
  // مجلد المحاكاة — اسمح لخادم vite بقراءة جذر ds كله.
  server: { fs: { allow: [dsDir] } },
  resolve: {
    // Exact-match aliases (object aliases prefix-match and would also
    // rewrite '@micro/ds/styles.css' into 'index.ts/styles.css').
    alias: [
      { find: /^@micro\/ds$/, replacement: resolve(dsDir, 'src/index.ts') },
      { find: /^@micro\/ds\/styles\.css$/, replacement: resolve(dsDir, 'src/styles.css') },
      // The library SOURCE lives outside this package, so its bare peer
      // imports (react / react-dom / vaul) cannot walk up to this package's
      // node_modules — map them explicitly (the host provides the peers).
      { find: /^react$/, replacement: resolve(simDir, 'node_modules/react') },
      { find: /^react\//, replacement: `${resolve(simDir, 'node_modules/react')}/` },
      { find: /^react-dom$/, replacement: resolve(simDir, 'node_modules/react-dom') },
      { find: /^react-dom\//, replacement: `${resolve(simDir, 'node_modules/react-dom')}/` },
      { find: /^vaul$/, replacement: resolve(simDir, 'node_modules/vaul') },
      { find: /^vaul\//, replacement: `${resolve(simDir, 'node_modules/vaul')}/` },
    ],
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          ...shared,
          name: 'normal',
          include: ['src/**/*.test.{ts,tsx}'],
          exclude: [...configDefaults.exclude, ...legacyTests],
        },
      },
      {
        extends: true,
        test: {
          ...shared,
          name: 'legacy',
          include: legacyTests,
          env: { VITE_SIM_LEGACY_SCREENS: '1' },
        },
      },
    ],
  },
});
