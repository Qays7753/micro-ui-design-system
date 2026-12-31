# @micro/ds

Micro design system — React 19 + TypeScript, Arabic-first, RTL-first, phone and
tablet (iOS Safari 16.4+, Chrome 116+, Samsung Internet 23+). Batch 1
foundations: tokens, fonts, icons, Arabic copy and shared logic. Components
arrive in later stages (see `docs/plans/design-system-batch1/PLAN.md`).

Owner's lab link (updated every commit that touches `ds/`):
`https://raw.githack.com/Qays7753/micro-ui-design-system/main/previews/ds-lab/standalone.html`

## Install

Peer dependencies: `react` and `react-dom` (`^19`) — nothing else (the bottom
sheet is the library's own; `vaul` is not used).

`@micro/ds` lives in the `ds/` folder alone; the repository ROOT is a different
package (the legacy `@micro/ui`), so a git install of the repo installs the
wrong library. Until a tag is published, pack `ds` alone and install the
tarball — the path `tools/ds-gates/ds-install.py` proves on every push (an
empty React app, `npm install` of the tarball, `vite build`, the Button
renders from `node_modules`):

```bash
git clone https://github.com/Qays7753/micro-ui-design-system.git
cd micro-ui-design-system
npm pack ./ds                      # → micro-ds-<version>.tgz
npm install /absolute/path/to/micro-ds-<version>.tgz   # in your app
```

The tarball carries `dist/`, `README.md` and `CHANGELOG.md` only.

## Use

```tsx
import { formatMoney, getMoneyTexts, NavTodayIcon, t } from '@micro/ds';
import '@micro/ds/styles.css'; // or rely on the JS entry's CSS import

const money = formatMoney('12.500', { texts: getMoneyTexts() });
// money.display -> '12.500 د'     money.aria -> '12 دينار و500 فلس'
```

CSS import order (already handled inside `styles.css`): base defaults → token
variables (`--mds-*`) → fonts (which insert the metric-matched fallbacks into
the two font stacks) → icon rules.

**Tailwind 4:** the package ships its own theme — `@micro/ds/tailwind-theme.css`
(in `dist/`, generated from `tokens.json`, nothing but `var()` references into
`--mds-*`). Import it once in the app's CSS after Tailwind, so every Tailwind
colour / spacing / radius / font / text utility reads our tokens instead of
Tailwind's defaults (BRIEF 0.7):

```css
@import 'tailwindcss';
@import '@micro/ds/tailwind-theme.css';
```

`bg-canvas` then computes exactly `color.canvas`, `text-brand-text` exactly
`color.brand-text`, and so on. The `ds-install` gate builds an empty Tailwind
app with the installed package and measures both on Chromium and WebKit.

## Change the library's texts from your app (overrideTexts)

Every fixed word inside the components — button labels, sheet titles,
screen-reader names, status words, the money aria set — comes from one
dictionary. If your product wants a different word (Micro's own wording, or
a whole different register), pass an override ONCE at app startup:

```tsx
import { overrideTexts } from '@micro/ds';

// anywhere before the first render (main.tsx):
overrideTexts({
  'button.recordMovement': 'دبّر الحركة',
  'sheet.sampleTitle': 'حركة جديدة',
});
```

- Every component, current and future, reads its texts through `t()` (and
  `getMoneyTexts()` for the money aria words), so the override flows
  everywhere — `Button` labels, `Sheet` titles, `StatusBadge` tone words,
  the hidden-amounts aria, everything.
- The argument is typed with the dictionary's own keys: a key that does not
  exist fails `typecheck` in your build, never a silent miss.
- Any key you do not pass keeps the library's text.
- A second call REPLACES the whole override set (it is not additive).
- Word-length guidance (BRIEF 24.1: buttons ≤ 3 words, and the like) stays a
  documented recommendation for YOUR wording — nothing in the library blocks
  a longer or shorter override.
- Plural grammar (`pluralNouns`) and number formatting are library behavior,
  not fixed texts; they are not overridable.

A live demo of the same example rides the lab's catalog page (the
«تجاوز النصوص» section): pressing the toggle swaps «سجّل حركة» for an app
word and back.

## Preloading fonts (BRIEF 27.8 — the app's job)

Exactly three files: the variable Rubik, Plex 400 and Plex 600. Plex 500 loads
normally with `font-display: swap`. After `npm run build` the files live at
`dist/assets/*.woff2`:

```html
<link rel="preload" href="/assets/rubik-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/plex-arabic-600.woff2" as="font" type="font/woff2" crossorigin>
```

The `?no-inline` query in `src/fonts/fonts.css` is Vite's opt-out from
library-mode asset inlining, so the build emits real woff2 files. Single-file
lab builds should strip the query (a one-line Vite plugin) to let fonts inline
into `standalone.html`.

## Equal-valued color pairs (جولة الأساس البند 3)

أزواجٌ من أسماء الألوان تتساوى قيمتها اليوم وهي تحمل معنيين مختلفين —
لكل زوج قرارٌ مكتوب من سطر واحد، ولا يُحذف اسمٌ مستعمل (القيم كلها كما
هي في `docs/design-system/tokens.json`):

| الأسماء المتساوية اليوم | القيمة | القرار |
| --- | --- | --- |
| `canvas` / `surface-well` | `#E8ECEF` | مستقلان — خلفية الصفحة والبئرُ الغائرة داخل السطح: تساويهما إيقاعٌ اليوم ولكلٍّ معناه، يجوز أن يفترقا. |
| `surface` / `on-anchor` / `entity-bg-canvas` / `on-dark` | `#FFFFFF` | مستقلةٌ أربعًا — سطحُ البطاقة، والحبرُ فوق المرساة، وخلفيةُ الأفاتار، والحبرُ فوق الداكن: علاقات تباينٍ مختلفة التقت في الأبيض اليوم. |
| `surface-pressed` / `status-neutral-bg` | `#EEF1F3` | مستقلان — ضغطةُ السطح ردُّ فعلٍ تفاعلي، وخلفيةُ رقاقة الحياد إخبارٌ هادئ. |
| `track` / `disabled-bg` | `#DDE2E6` | مستقلان — قضيبُ المفتاح حالةُ جهاز، وخلفيةُ المعطَّل حالةُ إتاحة. |
| `text-primary` / `toast-bg` | `#101719` | مستقلان — الحبرُ الأساسي للنص، وسطحُ الإشعار العابر الداكن. |
| `text-secondary` / `status-neutral-fg` | `#5B666C` | مستقلان — الحبرُ الثانوي، وحبرُ الحياد الإخباري. |
| `border-field` / `disabled-fg` | `#8A959B` | مستقلان — حدُّ الحقل، وحبرُ المعطَّل. |
| `brand-text` / `status-info-fg` | `#0B6A75` | مستقلان — حبرُ العلامة النصي، وحبرُ الإخبار المعلوماتي. |

القرار في الأزواج الثمانية كلها «معنيان مستقلان»: هذه الجولة تؤسس استقلال
الاسم بالمعنى — التساوي في القيمة مصادفةٌ يومية، فأي تغيير لاحق في أحد
الطرفين لا يجرّ الطرف الآخر معه.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run build` | Vite library build (`dist/index.js`, `dist/styles.css`, `dist/assets/*.woff2`) + `tsc` declaration emit |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (src) + Stylelint (src CSS, browserslist-aware) |
| `npm test` | Vitest (jsdom + React Testing Library) |
| `npm run tokens` / `tokens:check` | Regenerate / byte-verify the token outputs from `docs/design-system/tokens.json` |
| `npm run icons` / `icons:check` | Regenerate / byte-verify the icon components from `@phosphor-icons/core` |
| `npm run fonts` | Subset fonts, compute fallback metrics, emit `fonts.css`, check cmap coverage |
| `npm run fonts:measure` | Playwright measurement (Chromium + WebKit) → `reports/ds-batch1/s1-font-measure.json` |

## Layout of the package (batch 1)

```
src/
  index.ts        # public entry: tokens, i18n, lib, icons (components join in S3+)
  styles.css      # base.css + tokens.css + fonts.css + icons.css
  base.css        # global defaults (BRIEF 23.24, 27) — tokens only
  tokens/         # GENERATED: tokens.css, tokens.ts, tailwind-theme.css
  fonts/          # GENERATED: 4 woff2 subsets + OFL licenses + fonts.css
  icons/          # GENERATED: 44 icon components + icons.css + assets/ask-symbol.svg
  i18n/           # ar.ts (all Arabic copy), plural.ts, time.ts
  lib/            # format-money, amount-visibility, use-press, use-visual-viewport, layers, types
lab/src/data/     # BRIEF section 25 lab data (Jordanian, verbatim)
tools/            # generators (tokens, fonts, icons) + font measurement
```

Generated files carry a `GENERATED FILE — DO NOT EDIT` header; edit the
generator (or `tokens.json`) and re-run. No component file may contain raw hex,
px or ms values — everything flows from `tokens.css` / `tokens.ts`
(BRIEF 0.2), and no lib or icon file contains Arabic text — all copy lives in
`src/i18n/ar.ts` (BRIEF 16.20, 24.4).

## Licenses

Fonts are under the SIL Open Font License: `src/fonts/OFL-rubik.txt`,
`src/fonts/OFL-ibmplex.txt`.
