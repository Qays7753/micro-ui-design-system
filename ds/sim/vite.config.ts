/*
 * ds/sim — the PWA build (the deployable simulation, PLAN-SIM SA1/§9.ب).
 *
 * Same toolchain as the Micro app itself (PLAN-SIM tech table):
 * Vite 7 + @vitejs/plugin-react + Tailwind 4 vite plugin + vite-plugin-pwa
 * (registerType: 'autoUpdate', workbox for offline). The library is imported
 * from its source by the '@micro/ds' alias exactly like the lab, so every
 * component change reaches the simulation automatically.
 *
 * base is the GitHub Pages subpath so the service worker scope, start_url and
 * every asset resolve under /micro-ui-design-system/.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

import { SIM_VERSION } from './src/version';

const simDir = fileURLToPath(new URL('.', import.meta.url));
const dsDir = resolve(simDir, '..');

/** The published GitHub Pages base (owner decision 1, PLAN-SIM). */
const PAGES_BASE = '/micro-ui-design-system/';

/* جولة الأساس (البند 5): لون المتصفح وشاشة البداية يُقرأ من الرموز وقت
 * البناء — لا قيمة مرمّزة هنا بعد اليوم: theme-color في index.html
 * (الوسم %CANVAS_COLOR% يستبدله المُحوِّل أدناه) وخلفية البداية ولون
 * الواجهة في manifest كلاهما من color.canvas في
 * docs/design-system/tokens.json — فتغيير الرمز وحده يغيّرها معه. */
const TOKENS_JSON = JSON.parse(
  readFileSync(resolve(simDir, '../../docs/design-system/tokens.json'), 'utf8'),
) as { color: { canvas: string } };
const CANVAS_COLOR = TOKENS_JSON.color.canvas;

export default defineConfig({
  base: PAGES_BASE,
  plugins: [
    react(),
    tailwindcss(),
    {
      // البند 5: يستبدل وسم لون المتصفح في index.html بقيمة الرمز وقت البناء.
      name: 'sim-theme-color-from-tokens',
      transformIndexHtml(html: string) {
        return html.replaceAll('%CANVAS_COLOR%', CANVAS_COLOR);
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        // ملحق الحركة 1.1 §1.2 (أندرويد): name = «مايكرو» — عربي دائمًا
        // لا حسب لغة الجهاز، والرمز وحده أيقونة بالقناع، والألوان canvas —
        // والقيمة من الرموز وقت البناء (البند 5)، لا مرمّزة هنا.
        name: 'مايكرو',
        short_name: 'مايكرو',
        // 5.9: the sim version is non-standard, so it rides the description —
        // imported from src/version.ts so the badge and the manifest can
        // never disagree about which build is on the phone.
        description: `المحاكاة التجريبية ${SIM_VERSION}`,
        lang: 'ar',
        dir: 'rtl',
        display: 'standalone',
        orientation: 'portrait',
        background_color: CANVAS_COLOR,
        theme_color: CANVAS_COLOR,
        start_url: `${PAGES_BASE}?source=pwa`,
        scope: PAGES_BASE,
        icons: [
          {
            src: `${PAGES_BASE}icons/icon-192.png`,
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: `${PAGES_BASE}icons/icon-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: `${PAGES_BASE}icons/maskable-icon-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Precache the built app shell AND the emitted font subsets, so the
        // installed app opens with no network (§9.ب item 6).
        globPatterns: ['**/*.{js,css,html,woff2,png,svg,ico}'],
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/micro-ui-design-system\/sw\.js$/],
      },
    }),
  ],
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
  build: {
    target: 'es2022',
    cssTarget: 'safari16',
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        /* جولة الأساس (البند 1): بناء المحاكاة بالمفاتيح كلها مفتوحة
         * يولّد ملف JS واحداً فوق حد workbox ‏2 MiB فتفشل توليدة
         * generateSW ويُمنع النشر — الشرخة ثلاث فتقع كلها تحت الحد:
         * «library» مصدر @micro/ds كله (المكتبة)، و«react» مضيف
         * React/react-dom/scheduler، و«app» الباقي (المحاكاة). لا رفع
         * للحد ولا سلوك يتغير: تقسيم طبقة البناء وحده، وكل الأجزاء
         * الثلاثة في precache (globPatterns يلتقط كل js) فالتطبيق
         * يفتح بلا إنترنت كما كان. */
        manualChunks(id) {
          if (id.startsWith(resolve(dsDir, 'src'))) return 'library';
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          return 'app';
        },
      },
    },
  },
});
