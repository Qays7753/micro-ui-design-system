import { jsx as t, jsxs as h, Fragment as te } from "react/jsx-runtime";
import { useMemo as Se, useContext as ot, createContext as It, useState as P, useRef as _, useCallback as ae, useEffect as D, useReducer as gn, useId as Oe, useLayoutEffect as tt, isValidElement as Ft, Fragment as Lt, Children as bn } from "react";
const le = {
  color: {
    canvas: "#E8ECEF",
    surface: "#FFFFFF",
    "surface-edge": "#D5DCE0",
    "surface-well": "#E8ECEF",
    "surface-pressed": "#EEF1F3",
    track: "#DDE2E6",
    "text-primary": "#101719",
    "text-secondary": "#5B666C",
    "border-field": "#8A959B",
    "line-table": "#E3E7EA",
    scrim: "rgb(16 23 25 / 40%)",
    "brand-anchor": "#0E3E46",
    "brand-anchor-pressed": "#0A2F35",
    "brand-logo": "#164D59",
    "brand-text": "#0B6A75",
    "brand-data": "#507F8B",
    "brand-selected-bg": "#E6EFF1",
    "brand-selected-pressed": "#D5E4E7",
    "brand-signal": "#D97757",
    "on-anchor": "#FFFFFF",
    "on-anchor-secondary": "#A8C4C9",
    "status-done-fg": "#166B3A",
    "status-done-bg": "#E7F4EA",
    "status-waiting-fg": "#8A5200",
    "status-waiting-bg": "#FFF3D6",
    "status-problem-fg": "#B3261E",
    "status-problem-bg": "#FDECEA",
    "status-info-fg": "#0B6A75",
    "status-info-bg": "#ECFBFB",
    "status-neutral-fg": "#5B666C",
    "status-neutral-bg": "#EEF1F3",
    "disabled-bg": "#DDE2E6",
    "disabled-fg": "#8A959B",
    skeleton: "#E9EDEF",
    "entity-bg": "#EAEEF1",
    "entity-bg-canvas": "#FFFFFF",
    "entity-fg": "#3A464C",
    "entity-image-edge": "rgb(16 23 25 / 6%)",
    handle: "#C9D0D4",
    "toast-bg": "#101719",
    "on-dark": "#FFFFFF",
    "on-dark-action": "#8CCFD6"
  },
  role: {
    "focus-ring": "brand-text",
    caret: "brand-text",
    "selection-bg": "brand-selected-bg",
    "field-focus-halo": "brand-selected-bg",
    "dot-unread": "brand-anchor",
    "dot-attention": "status-waiting-fg",
    "chart-zero-line": "border-field",
    "chart-series": "brand-data",
    "chart-highlight": "brand-signal",
    "chart-highlight-negative": "brand-anchor",
    "chart-scrub": "brand-anchor",
    "draft-edge": "brand-signal",
    "today-ring": "brand-signal",
    "now-line": "brand-signal",
    "sparkline-endpoint": "brand-signal",
    "hero-sparkline": "brand-signal",
    "voice-wave": "brand-signal",
    placeholder: "text-secondary",
    "theme-color": "canvas",
    "money-in": "status-done-fg"
  },
  font: {
    display: "'Rubik', 'IBM Plex Sans Arabic', sans-serif",
    text: "'IBM Plex Sans Arabic', sans-serif",
    "display-file": "Rubik[wght].ttf",
    "display-axis": [
      300,
      900
    ],
    "display-weights": [
      500,
      600
    ],
    "display-banned-from-weight": 700,
    "text-weights": [
      400,
      500,
      600
    ],
    "display-min-size": 20,
    numeric: "tabular-nums",
    "digit-tracking": "-0.01em",
    "digit-tracking-min-size": 28,
    "arabic-title-min-line-ratio": 1.25,
    "welcome-title-max-ratio-to-wordmark": 0.6
  },
  type: {
    "display-hero": {
      font: "display",
      size: 40,
      line: 48,
      weight: 500
    },
    "amount-input": {
      font: "display",
      size: 32,
      line: 40,
      weight: 500
    },
    "number-lg": {
      font: "display",
      size: 28,
      line: 36,
      weight: 500
    },
    "title-screen": {
      font: "display",
      size: 28,
      line: 36,
      weight: 600
    },
    "title-section": {
      font: "display",
      size: 22,
      line: 30,
      weight: 600
    },
    "title-card": {
      font: "text",
      size: 18,
      line: 26,
      weight: 600
    },
    body: {
      font: "text",
      size: 16,
      line: 26,
      weight: 400
    },
    "body-strong": {
      font: "text",
      size: 16,
      line: 24,
      weight: 500
    },
    "amount-row": {
      font: "text",
      size: 16,
      line: 24,
      weight: 600
    },
    button: {
      font: "text",
      size: 16,
      line: 24,
      weight: 600
    },
    label: {
      font: "text",
      size: 14,
      line: 20,
      weight: 500
    },
    "label-strong": {
      font: "text",
      size: 14,
      line: 20,
      weight: 600
    },
    caption: {
      font: "text",
      size: 13,
      line: 20,
      weight: 400
    },
    "caption-strong": {
      font: "text",
      size: 13,
      line: 20,
      weight: 600
    },
    micro: {
      font: "text",
      size: 12,
      line: 16,
      weight: 600
    },
    "entity-initial": {
      font: "text",
      weight: 600,
      "size-by-mark": {
        32: 14,
        44: 18,
        64: 26
      }
    }
  },
  space: [
    4,
    8,
    12,
    16,
    20,
    24,
    32,
    40,
    56
  ],
  layout: {
    "screen-margin-phone": 16,
    "screen-margin-tablet": 24,
    "surface-padding-phone": 16,
    "surface-padding-tablet": 20,
    "list-surface-padding-block": 8,
    "row-padding-inline": 16,
    "row-padding-block": 12,
    "row-gap": 12,
    "row-line-gap": 4,
    "hero-padding-phone": 20,
    "hero-padding-tablet": 24,
    "well-padding": 12,
    "tile-padding": 16,
    "sheet-padding": 20,
    "section-title-to-surface": 12,
    "surface-to-surface": 12,
    "section-to-section": 32,
    "label-to-field": 8,
    "field-to-help": 4,
    "field-to-field": 20,
    "group-to-group": 32,
    "tile-gap": 12,
    "toast-offset": 12,
    "toast-padding-block": 12,
    "toast-padding-inline": 16,
    "button-padding": 20,
    "button-compact-padding": 16,
    "button-icon-gap": 8,
    "badge-padding": 8,
    "badge-icon-gap": 4,
    "amount-unit-gap": 4,
    "chip-padding": 16,
    "chip-gap": 8,
    "touch-gap-min": 8,
    "month-grid-margin": 0,
    "action-bar-padding-inline": 16,
    "action-bar-padding-block": 12,
    "action-bar-gap": 8,
    "segmented-padding": 4,
    "empty-state-gap": 16,
    "empty-state-content-max": 280,
    "pressed-row-inset": 8,
    "scroll-peek-min": 24,
    "scroll-end-padding": 16,
    "photo-columns": 3,
    "timeline-hours": 48
  },
  radius: {
    "2xs": 4,
    xs: 6,
    sm: 8,
    inset: 12,
    md: 12,
    lg: 16,
    "signature-outer": 28,
    xl: 24,
    full: 9999,
    "entity-32": 8,
    "entity-44": 10,
    "entity-64": 14,
    "nested-min": 4
  },
  border: {
    hairline: 1,
    field: 1,
    "field-focus": 2,
    draft: 2,
    "focus-ring-width": 2,
    "focus-ring-offset": 2,
    "field-focus-halo": 4,
    underline: 1,
    "underline-offset": 3,
    "signal-line": 2,
    "track-line": 2
  },
  elevation: {
    surface: "none",
    float: "0 12px 32px rgb(16 23 25 / 12%)"
  },
  layer: {
    content: 0,
    sticky: 10,
    bars: 20,
    scrim: 30,
    sheet: 40,
    "scrim-2": 50,
    "sheet-2": 60,
    toast: 70,
    "max-stacked-sheets": 2
  },
  size: {
    "touch-min": 48,
    "touch-driver": 56,
    button: 52,
    "button-compact": 44,
    "button-min-width": 96,
    "icon-button": 48,
    field: 56,
    "amount-field": 72,
    search: 52,
    chip: 40,
    "chip-max-width": 200,
    segmented: 48,
    "segment-min-width": 72,
    "context-bar": 56,
    "tab-bar": 64,
    "row-with-mark": 72,
    "row-plain": 56,
    "dot-signal": 6,
    "row-text-min-width": 96,
    badge: 24,
    "badge-max-width": 160,
    icon: [
      14,
      16,
      20,
      24
    ],
    entity: [
      32,
      44,
      64
    ],
    "ask-symbol": 28,
    "ask-symbol-inline": 16,
    "dot-ask": 6,
    "dot-unread": 8,
    "dot-unread-ring": 2,
    "dot-attention": 8,
    "dot-gallery": 6,
    "tile-height": 152,
    "hero-min-height": 152,
    "horizontal-card-width": 280,
    "handle-width": 36,
    "handle-height": 5,
    "handle-offset": 8,
    "sheet-height": [
      "50%",
      "92%"
    ],
    "sheet-tablet-width": 560,
    "toast-tablet-max-width": 480,
    "chart-height": 160,
    "chart-label-height": 20,
    "bar-max-width": 24,
    "bar-width-ratio": 0.6,
    "sparkline-height": 24,
    "hero-sparkline-height": 32,
    "chart-area-opacity": 0.08,
    "keypad-key": [
      64,
      56
    ],
    "weekstrip-cell": [
      44,
      56
    ],
    "timeline-hour": 64,
    spinner: 20,
    "spinner-stroke": 2,
    "spinner-arc": 0.75,
    "skeleton-line-body": 12,
    "skeleton-line-caption": 10,
    "skeleton-widths": [
      "72%",
      "48%"
    ],
    "skeleton-hero": [
      160,
      32
    ],
    "amount-hidden-glyphs": 4,
    "min-content-width-phone": 328,
    "content-width-phone": [
      328,
      398
    ],
    "lab-viewport": [
      360,
      780
    ],
    "surface-min-width": 320,
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
    "title-max-lines": 2,
    "toast-max-lines": 2,
    "max-segments": 4,
    "max-wells-per-surface": 2,
    "toggle-track": [
      52,
      32
    ],
    "toggle-thumb": 24,
    "voice-bar": {
      width: 4,
      min: 8,
      max: 24
    },
    "track-dot": 12,
    "logo-lockup": 28,
    "google-button": 40,
    progress: 8,
    "timeline-block-min": 32,
    "day-mark": 36,
    "dot-event": 6,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
    checkbox: 20,
    "google-button-max": 400
  },
  motion: {
    "press-in": {
      ms: 80,
      ease: "ease-out",
      "scale-surface": 0.98,
      "scale-button": 0.96
    },
    "press-out": {
      ms: 160,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    quick: {
      ms: 160,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    standard: {
      ms: 240,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    emphasized: {
      ms: 360,
      ease: "cubic-bezier(.32,.72,0,1)"
    },
    exit: {
      ms: 200,
      ease: "cubic-bezier(.4,0,1,1)"
    },
    fade: {
      ms: 150,
      "tab-shift": 8
    },
    count: {
      ms: 400,
      ease: "ease-out",
      "on-first-load": !1
    },
    "check-draw": {
      ms: 300,
      ease: "ease-out"
    },
    "reveal-delay": {
      ms: 80
    },
    growth: {
      ms: 400,
      ease: "ease-out",
      once: !0
    },
    stagger: {
      ms: 20,
      "max-items": 6,
      "only-first-entry": !0
    },
    "ask-think-step": {
      ms: 240,
      pause: 120
    },
    splash: {
      ms: 600
    },
    spinner: {
      ms: 800,
      ease: "linear"
    },
    "skeleton-pulse": {
      ms: 1400,
      ease: "ease-in-out",
      from: 1,
      to: 0.55,
      "show-after": 300,
      "min-visible": 500
    },
    toast: {
      ms: 3e3,
      "with-action-ms": 5e3,
      "enter-shift": 16
    },
    "sheet-dismiss": {
      "drag-ratio": 0.3,
      "velocity-px-per-ms": 0.6
    },
    "sheet-open-settle": {
      ms: 350
    },
    "press-cancel-px": 8,
    "response-max-ms": 100,
    "pending-delay": 300,
    landed: {
      ms: 1200,
      ease: "ease-out",
      from: "brand-selected-bg",
      to: "transparent",
      once: !0
    },
    "drag-lift": {
      scale: 1.04,
      elevation: "float"
    },
    "hold-confirm": {
      ms: 600
    },
    "save-hold": {
      ms: 200
    },
    "save-hold-reduced": {
      ms: 500
    }
  },
  breakpoint: {
    "phone-min": 360,
    "phone-max": 430,
    "tablet-min": 744,
    "content-max": 720
  },
  quality: {
    "font-layout-shift-max-px": 2,
    "fps-min": 60,
    "text-scale-max": 2,
    "max-badges-per-screen": 6,
    "max-overview-items": 5,
    "max-tile-facts": 2,
    "max-signal-per-screen": 3,
    "max-signal-per-component": 1,
    "max-hub-sections": 6,
    "max-text-lines": 2,
    "max-inline-table-rows": 5,
    "slide-confirm-ratio": 0.8,
    "viewer-zoom-min": 1,
    "viewer-zoom-max": 4,
    "viewer-zoom-step": 1.5,
    "timeline-default-range": [
      8,
      20
    ],
    "voice-max-seconds": 60,
    "voice-warning-seconds": 50
  }
};
function He(e) {
  let n = le;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const kn = {
  // --- Buttons and links (BRIEF 24.1: verb + object, ≤ 3 words) ---
  "button.saveMovement": { kind: "button", text: "احفظ الحركة" },
  "button.acceptQuote": { kind: "button", text: "اقبل العرض" },
  "button.recordPayment": { kind: "button", text: "سجّل دفعة" },
  "button.deleteMovement": { kind: "button", text: "احذف الحركة" },
  "button.back": { kind: "button", text: "رجوع" },
  "button.retry": { kind: "button", text: "أعد المحاولة" },
  "button.recordMovement": { kind: "button", text: "سجّل حركة" },
  "button.reviewAndSave": { kind: "button", text: "راجع واحفظ" },
  "button.all": { kind: "button", text: "الكل" },
  "button.undo": { kind: "button", text: "تراجع" },
  "button.howCalculated": { kind: "button", text: "كيف حُسبت؟" },
  "button.hideAmounts": { kind: "button", text: "إخفاء المبالغ" },
  "button.showAmounts": { kind: "button", text: "إظهار المبالغ" },
  "metric.sourceFrom": { kind: "button", text: "من {counted}" },
  // --- Titles (BRIEF 24: ≤ 3 words) ---
  "title.today": { kind: "title", text: "اليوم" },
  "title.needsYou": { kind: "title", text: "يحتاجك" },
  "title.now": { kind: "title", text: "الآن" },
  "confirm.deleteTitle": { kind: "title", text: "تحذف حركة {amount}؟" },
  // --- Badges: status words, nav labels, roles, movement types (≤ 2 words) ---
  "badge.done": { kind: "badge", text: "تمّ" },
  "badge.waiting": { kind: "badge", text: "ينتظر" },
  "badge.problem": { kind: "badge", text: "مشكلة" },
  "badge.info": { kind: "badge", text: "معلومة" },
  "badge.neutral": { kind: "badge", text: "محايد" },
  "badge.cancelled": { kind: "badge", text: "ملغى" },
  "nav.today": { kind: "badge", text: "اليوم" },
  "nav.todayLong": { kind: "badge", text: "مشروع اليوم" },
  "nav.agenda": { kind: "badge", text: "الأجندة" },
  "nav.finance": { kind: "badge", text: "المالية" },
  "nav.orders": { kind: "badge", text: "الطلبات" },
  "nav.delivery": { kind: "badge", text: "التوصيل" },
  "nav.market": { kind: "badge", text: "السوق" },
  "role.owner": { kind: "badge", text: "مالك" },
  "role.supplier": { kind: "badge", text: "مورد" },
  "role.driver": { kind: "badge", text: "سائق" },
  "role.reviewer": { kind: "badge", text: "مراجع" },
  "role.admin": { kind: "badge", text: "مسؤول" },
  "movement.in": { kind: "badge", text: "داخل" },
  "movement.counted": { kind: "badge", text: "32 حركة" },
  "row.sampleTitle": { kind: "title", text: "سلمى الحوراني" },
  "sheet.sampleTitle": { kind: "title", text: "تفاصيل الحركة" },
  // Lab demo sheets (2.1): every pressable opens its real sample sheet
  "sheet.projectTitle": { kind: "title", text: "تبديل المشروع" },
  "sheet.notificationsTitle": { kind: "title", text: "الإشعارات" },
  "sheet.askTitle": { kind: "title", text: "Ask Micro" },
  "sheet.sourceTitle": { kind: "title", text: "مصدر الرقم" },
  "sheet.allTitle": { kind: "title", text: "كل ما يحتاجك" },
  "sheet.objectTitle": { kind: "title", text: "طلب 1175" },
  "notif.quoteArrived": { kind: "help", text: "وصل عرض سعر من عمر الزعبي" },
  "notif.orderToday": { kind: "help", text: "طلب 1203 موعده اليوم 4:00 م" },
  "notif.paymentIn": { kind: "help", text: "دفعة 30 د من رنا العبادي" },
  "notif.timeAgo": { kind: "help", text: "قبل 5 دقائق" },
  "notif.timeToday": { kind: "badge", text: "9:15 ص" },
  "notif.timeYesterday": { kind: "help", text: "أمس 5:10 م" },
  // NotificationCenter (BATCH2-SPECS §1.23): the «سابقاً» group title
  // and the empty sheet's one sentence (§1.23-8: اليوم، سابقاً).
  "notify.earlier": { kind: "title", text: "سابقاً" },
  "notify.empty": { kind: "empty", text: "الإشعارات تظهر هنا." },
  "ask.placeholder": { kind: "placeholder", text: "اسأل Micro" },
  "ask.amountLabel": { kind: "badge", text: "السؤال" },
  "button.askSend": { kind: "button", text: "أرسل" },
  "kv.orderTitle": { kind: "badge", text: "الطلب" },
  "kv.customer": { kind: "badge", text: "العميل" },
  "kv.delivery": { kind: "badge", text: "التسليم" },
  "kv.phone": { kind: "badge", text: "الهاتف" },
  "title.sheet": { kind: "title", text: "الورقة" },
  "confirm.sampleTitle": { kind: "title", text: "حذف الحركة؟" },
  "confirm.sampleSentence": { kind: "help", text: "ستُحذف الحركة نهائياً ولا يمكن التراجع عنها." },
  "title.confirmSheet": { kind: "title", text: "ورقة التأكيد" },
  "row.sampleCaption": { kind: "help", text: "فستان سهرة · درج الكاش" },
  "row.sampleTime": { kind: "help", text: "10:24 ص" },
  "title.objectRow": { kind: "title", text: "الصف" },
  "state.oneLine": { kind: "badge", text: "سطر واحد" },
  "state.withBadge": { kind: "badge", text: "مع شارة" },
  "title.objectCard": { kind: "title", text: "بطاقة الكائن" },
  "state.withButton": { kind: "badge", text: "مع زر" },
  "title.metric": { kind: "title", text: "المقياس" },
  "title.metricSmall": { kind: "title", text: "المقياس الصغير" },
  "movement.out": { kind: "badge", text: "خارج" },
  "movement.transfer": { kind: "badge", text: "تحويل" },
  // --- SaveState (BRIEF 9.5, 11.1 — the four states, verbatim) ---
  "saveState.draft": { kind: "badge", text: "مسودة · لم تُحفظ" },
  "saveState.sending": { kind: "badge", text: "يُرسل…" },
  "saveState.saved": { kind: "badge", text: "حُفظ" },
  "saveState.failed": { kind: "error", text: "لم يُحفظ — أعد المحاولة" },
  // --- Success toasts (BRIEF 24.4: passive past + object, ≤ 5 words) ---
  "toast.movementSaved": { kind: "success", text: "حُفظت الحركة" },
  "toast.movementDeleted": { kind: "success", text: "حُذفت الحركة" },
  "toast.quoteAccepted": { kind: "success", text: "قُبل العرض" },
  "toast.questionSent": { kind: "success", text: "أُرسل السؤال" },
  // Lab-only press responses for samples whose real destination is a full
  // screen the lab page cannot host (tiles → domain tabs, back → previous
  // screen): the Toast IS the documented press response (23.12).
  "toast.opens": { kind: "help", text: "تفتح {area}" },
  // --- InlineBanner / ErrorState (BRIEF 9.5, 11.3, 24.5) ---
  "banner.offline": { kind: "error", text: "الاتصال انقطع" },
  "banner.backOnline": { kind: "help", text: "عاد الاتصال، لديك مسودة" },
  "banner.permission": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع" },
  "errorState.loadFailed": { kind: "error", text: "تعذّر تحميل البيانات. أعد المحاولة." },
  "errorState.updatedAt": { kind: "help", text: "آخر تحديث {time}" },
  // --- EmptyState (BRIEF 23.7, 24.6; و-1 item 14: one button max, and
  // none when the header carries the creation button) ---
  "empty.movements": { kind: "empty", text: "حركات اليوم تظهر هنا." },
  "empty.oneButtonMax": { kind: "help", text: "زر واحد كحد أقصى، حين يغيب زر الإنشاء" },
  // --- ConfirmSheet result sentence (BRIEF 24.3) ---
  "confirm.deleteResult": { kind: "help", text: "لن تظهر في رصيد {fund}." },
  // --- Metric delta lines (BRIEF 23.8 + 23.22 hidden form) ---
  "metric.deltaHigher": { kind: "help", text: "{percent} أعلى من أمس" },
  "metric.deltaLower": { kind: "help", text: "{percent} أقل من أمس" },
  "metric.deltaHigherHidden": { kind: "help", text: "أعلى من أمس" },
  "metric.deltaLowerHidden": { kind: "help", text: "أقل من أمس" },
  // --- Money fragments (BRIEF 8; display fragments -> badge) ---
  "money.unit": { kind: "badge", text: "د" },
  "money.forYou": { kind: "badge", text: "لك" },
  "money.againstYou": { kind: "badge", text: "عليك" },
  "money.missing": { kind: "badge", text: "—" },
  "money.hiddenGlyph": { kind: "badge", text: "••••" },
  // --- Lab chrome and state names (plan K27/K32: the lab shows component and
  //     state names only; every word lives here, not in lab source) ---
  "lab.stamp": { kind: "title", text: "مختبر الدفعة الأولى" },
  // 2.2 (owner note §3): section headings in the product owner's language —
  // what it is and when it is used, two or three words; the technical name
  // renders small beside it (lab-title's .lab-tech).
  "lab.h.amountToggle": { kind: "title", text: "زر إخفاء الأرقام" },
  // 3ج.1 — the live override demo (the plan's own example: «سجّل حركة»).
  "title.textOverride": { kind: "title", text: "تجاوز النصوص" },
  "lab.h.textOverride": { kind: "title", text: "نصوص من التطبيق" },
  "lab.overrideHint": { kind: "help", text: "اضغط ليستبدل نص الزر، واضغط ثانية ليعود." },
  "lab.overrideOn": { kind: "button", text: "فعّل التجاوز" },
  "lab.overrideOff": { kind: "button", text: "أعد نص المكتبة" },
  "lab.overrideTarget": { kind: "help", text: "الهدف الحي" },
  "lab.overrideReplacement": { kind: "button", text: "دبّر الحركة" },
  // AmountKeypad (§1.4-7): the SPOKEN names — the visible glyph stays a digit.
  "keypad.srGroup": { kind: "screen-reader", text: "لوحة المبالغ" },
  "keypad.sr0": { kind: "screen-reader", text: "صفر" },
  "keypad.sr1": { kind: "screen-reader", text: "واحد" },
  "keypad.sr2": { kind: "screen-reader", text: "اثنان" },
  "keypad.sr3": { kind: "screen-reader", text: "ثلاثة" },
  "keypad.sr4": { kind: "screen-reader", text: "أربعة" },
  "keypad.sr5": { kind: "screen-reader", text: "خمسة" },
  "keypad.sr6": { kind: "screen-reader", text: "ستة" },
  "keypad.sr7": { kind: "screen-reader", text: "سبعة" },
  "keypad.sr8": { kind: "screen-reader", text: "ثمانية" },
  "keypad.sr9": { kind: "screen-reader", text: "تسعة" },
  "keypad.sr000": { kind: "screen-reader", text: "ثلاثة أصفار" },
  "keypad.srDecimal": { kind: "screen-reader", text: "فاصلة" },
  "keypad.srBackspace": { kind: "screen-reader", text: "احذف" },
  // the keypad lab page (§1.4-10: typing 145.750 through the keys).
  "title.keypad": { kind: "title", text: "لوحة المبالغ" },
  "lab.h.keypad": { kind: "title", text: "لوحة أرقام المبالغ" },
  "lab.keypadHint": { kind: "help", text: "اضغط المفاتيح يدخل المبلغ في الحقل أعلاه." },
  // MovementTypeControl (§1.5): the in/out/transfer switch of the movement
  // form. The group's name is a screen-reader word; the save-time error
  // under the control is a help sentence.
  "movementType.srGroup": { kind: "screen-reader", text: "نوع الحركة" },
  "movementType.choose": { kind: "help", text: "اختر نوع الحركة" },
  "title.movementTypeControl": { kind: "title", text: "نوع الحركة" },
  "lab.h.movementTypeControl": { kind: "title", text: "مبدّل نوع الحركة" },
  "lab.movementTypeHint": { kind: "help", text: "حاول الحفظ بلا اختيار يظهر خطأ الصياغة تحته." },
  // QuantityStepper (§1.6): the stepper's screen-reader words (its only
  // own texts — everything else is the app's label).
  "quantity.increase": { kind: "screen-reader", text: "زيادة" },
  "quantity.decrease": { kind: "screen-reader", text: "إنقاص" },
  "field.quantity": { kind: "badge", text: "الكمية" },
  "title.quantityStepper": { kind: "title", text: "عداد الكمية" },
  "lab.h.quantityStepper": { kind: "title", text: "عداد كمية صحيحة" },
  "lab.quantityHint": { kind: "help", text: "اضغط مطولًا يتسارع العد، واكتب ما تشاء." },
  // DateQuickChips (§1.8): the trailing chip's fixed word and the
  // save-time error line. The quick words (اليوم/أمس/غداً) are the app's
  // item labels; the date format is the component's own contract.
  "dateQuick.other": { kind: "button", text: "تاريخ آخر" },
  "dateQuick.choose": { kind: "help", text: "اختر التاريخ" },
  "dateQuick.chipName": { kind: "screen-reader", text: "{label}، {value}" },
  "field.saleDate": { kind: "badge", text: "تاريخ البيع" },
  "field.dueDate": { kind: "badge", text: "تاريخ الاستحقاق" },
  "field.party": { kind: "badge", text: "اختر العميل" },
  "field.supplierParty": { kind: "badge", text: "المورد" },
  "title.dateQuickChips": { kind: "title", text: "التواريخ السريعة" },
  "lab.h.dateQuickChips": { kind: "title", text: "رقائق تاريخ سريعة" },
  "lab.dateQuickHint": { kind: "help", text: "«تاريخ آخر» يفتح منتقي التطبيق حتى ورقة الشهر." },
  "dateWord.today": { kind: "badge", text: "اليوم" },
  "dateWord.yesterday": { kind: "badge", text: "أمس" },
  "dateWord.tomorrow": { kind: "badge", text: "غداً" },
  "state.customRow": { kind: "badge", text: "تاريخ مخصص" },
  // TimePicker (§1.9 + addendum §2.4): the period words (chip + spoken),
  // the grid titles, the apply action, the save-time error, and the field's
  // spoken name pattern.
  "time.am": { kind: "badge", text: "ص" },
  "time.pm": { kind: "badge", text: "م" },
  "time.amSpoken": { kind: "screen-reader", text: "صباحاً" },
  "time.pmSpoken": { kind: "screen-reader", text: "مساءً" },
  "time.periodGroup": { kind: "screen-reader", text: "الفترة" },
  "time.hour": { kind: "title", text: "الساعة" },
  "time.minutes": { kind: "title", text: "الدقائق" },
  "timePicker.apply": { kind: "button", text: "اعتمد الوقت" },
  "timePicker.choose": { kind: "help", text: "اختر الوقت" },
  "timePicker.srName": { kind: "screen-reader", text: "{label}، {time}" },
  "field.deliveryTime": { kind: "badge", text: "وقت التسليم" },
  "title.timePicker": { kind: "title", text: "منتقي الوقت" },
  "lab.h.timePicker": { kind: "title", text: "حقل موعد بلحظة" },
  "lab.timePickerHint": { kind: "help", text: "اضغط الحقل تفتح الورقة، واعتمد منها." },
  // DurationPicker (addendum §3.3): the duration words per the plural rules
  // of 24.1(8) — one/two bare, 3-10 counted plural, 11+ counted singular,
  // and «ونصف» for the half hour after an hour.
  "duration.hourOne": { kind: "badge", text: "ساعة" },
  "duration.hourTwo": { kind: "badge", text: "ساعتان" },
  "duration.hourFew": { kind: "badge", text: "ساعات" },
  "duration.hourMany": { kind: "badge", text: "ساعة" },
  "duration.minuteOne": { kind: "badge", text: "دقيقة" },
  "duration.minuteTwo": { kind: "badge", text: "دقيقتان" },
  "duration.minuteFew": { kind: "badge", text: "دقائق" },
  "duration.minuteMany": { kind: "badge", text: "دقيقة" },
  "duration.half": { kind: "badge", text: "ونصف" },
  "duration.and": { kind: "badge", text: "و" },
  "duration.common": { kind: "title", text: "مدد شائعة" },
  "duration.other": { kind: "badge", text: "مدة أخرى" },
  "durationPicker.apply": { kind: "button", text: "اعتمد المدة" },
  "durationPicker.srName": { kind: "screen-reader", text: "{label}، {duration}" },
  "field.duration": { kind: "badge", text: "المدة" },
  "title.durationPicker": { kind: "title", text: "منتقي المدة" },
  "lab.h.durationPicker": { kind: "title", text: "حقل مدة الموعد" },
  "lab.durationPickerHint": { kind: "help", text: "المدة تظهر بعد اختيار الوقت، وتُعتمد من الورقة." },
  // PeriodSwitcher (§1.27): the period sizes, the jump words, the size
  // sheet, and the screen-reader names. The spoken forms name the months
  // Levantine through month.1..12 (§0.2-6); the visible month stays
  // MM/YYYY with Western tabular digits.
  "period.day": { kind: "badge", text: "يوم" },
  "period.week": { kind: "badge", text: "أسبوع" },
  "period.month": { kind: "badge", text: "شهر" },
  "period.custom": { kind: "button", text: "فترة مخصصة" },
  "period.apply": { kind: "button", text: "اعرض الفترة" },
  "period.today": { kind: "button", text: "اليوم" },
  "period.thisWeek": { kind: "button", text: "هذا الأسبوع" },
  "period.thisMonth": { kind: "button", text: "هذا الشهر" },
  "period.sheetTitle": { kind: "title", text: "حجم الفترة" },
  "period.sizeGroup": { kind: "screen-reader", text: "حجم الفترة" },
  "period.srName": { kind: "screen-reader", text: "الفترة: {spoken}، غيّر الفترة" },
  "period.spokenTo": { kind: "screen-reader", text: "إلى" },
  "period.srDayPrev": { kind: "screen-reader", text: "اليوم السابق" },
  "period.srDayNext": { kind: "screen-reader", text: "اليوم التالي" },
  "period.srWeekPrev": { kind: "screen-reader", text: "الأسبوع السابق" },
  "period.srWeekNext": { kind: "screen-reader", text: "الأسبوع التالي" },
  "period.srMonthPrev": { kind: "screen-reader", text: "الشهر السابق" },
  "period.srMonthNext": { kind: "screen-reader", text: "الشهر التالي" },
  "period.srCustomPrev": { kind: "screen-reader", text: "الفترة السابقة" },
  "period.srCustomNext": { kind: "screen-reader", text: "الفترة التالية" },
  "title.periodSwitcher": { kind: "title", text: "مبدّل الفترة" },
  "lab.h.periodSwitcher": { kind: "title", text: "تنقّل الفترات" },
  "lab.periodSwitcherHint": { kind: "help", text: "السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم." },
  // MonthGrid (§3.5): the grid's spoken month, the cell names, the lab.
  "month.srGrid": { kind: "screen-reader", text: "{month} {year}" },
  "month.srCell": { kind: "screen-reader", text: "{day} {month}، {weekday}" },
  "month.srCellToday": { kind: "screen-reader", text: "{name}، {today}" },
  "month.srCellCount": { kind: "screen-reader", text: "{name}، {counted}" },
  "datePicker.srName": { kind: "screen-reader", text: "{label}، {date}" },
  // PartyPicker (§1.10): the role words, the add row, the empty line.
  "party.roleClient": { kind: "badge", text: "عميلاً" },
  "party.roleSupplier": { kind: "badge", text: "مورداً" },
  "party.roleParty": { kind: "badge", text: "طرفاً" },
  "party.add": { kind: "badge", text: "أضف «{name}» {role} جديداً" },
  "party.srAdd": { kind: "screen-reader", text: "أضف {name} {role} جديداً" },
  "party.srName": { kind: "screen-reader", text: "{label}، {name}" },
  "party.srNone": { kind: "screen-reader", text: "{label}، لم يُختر" },
  "party.empty": { kind: "empty", text: "العملاء يظهرون هنا. اكتب اسماً لإضافته." },
  "party.choose": { kind: "help", text: "اختر الطرف." },
  // FundPicker (addendum §3.5): the words of the forms.
  "fund.from": { kind: "badge", text: "من:" },
  "fund.to": { kind: "badge", text: "إلى:" },
  "fund.srChip": { kind: "screen-reader", text: "{name}، الرصيد {balance}" },
  "fund.srChipDisabled": { kind: "screen-reader", text: "{name}، هذا صندوق المصدر" },
  "fund.choose": { kind: "help", text: "اختر الصندوق." },
  "title.fundPicker": { kind: "title", text: "منتقي الصندوق" },
  "lab.h.fundPicker": { kind: "title", text: "اختيار الصندوق" },
  "lab.fundPickerHint": { kind: "help", text: "الشكل يتبع عدد الصناديق." },
  "fundLab.oneFund": { kind: "badge", text: "صندوق واحد" },
  "fundLab.chipsFund": { kind: "badge", text: "ثلاثة صناديق" },
  "fundLab.manyFunds": { kind: "badge", text: "خمسة صناديق" },
  "fundLab.transferPair": { kind: "badge", text: "زوج تحويل" },
  // PhotoUploader (§1.11 + addendum §2.3).
  "photo.add": { kind: "button", text: "أضف صورة" },
  "photo.cover": { kind: "badge", text: "الغلاف" },
  "photo.makeCover": { kind: "button", text: "اجعلها الغلاف" },
  "photo.moveEarlier": { kind: "button", text: "قدّمها" },
  "photo.moveLater": { kind: "button", text: "أخّرها" },
  "photo.delete": { kind: "button", text: "احذف الصورة" },
  "photo.more": { kind: "button", text: "خيارات الصورة" },
  "photo.retry": { kind: "button", text: "أعد المحاولة" },
  "photo.needOne": { kind: "error", text: "أضف صورة واحدة على الأقل." },
  "photo.tooBig": { kind: "error", text: "صورة أكبر من 5 ميغابايت لم تُضف." },
  "photo.badType": { kind: "error", text: "صيغة غير مدعومة. اختر JPEG أو PNG أو WebP." },
  "photo.tooMany": { kind: "error", text: "الحد 6 صور." },
  "photo.srTile": { kind: "screen-reader", text: "صورة {index} من {total}" },
  "photo.srTileCover": { kind: "screen-reader", text: "صورة {index} من {total}، {cover}" },
  "photo.srUploading": { kind: "screen-reader", text: "تُرفع الصورة" },
  "photo.srFailed": { kind: "screen-reader", text: "لم تُرفع الصورة" },
  "photo.srTileFailed": { kind: "screen-reader", text: "{name}، لم تُرفع الصورة" },
  "photo.confirmTitle": { kind: "title", text: "حذف الصورة" },
  "photo.confirmCaption": { kind: "help", text: "لا يمكن التراجع عن الحذف." },
  "title.photoUploader": { kind: "title", text: "رفع الصور" },
  "lab.h.photoUploader": { kind: "title", text: "صور العرض" },
  "lab.photoUploaderHint": { kind: "help", text: "أضف بلاطة، والقائمة من زر الخيارات." },
  // VoiceInput (§1.12 + addendum §2.13).
  "voice.start": { kind: "button", text: "ابدأ التسجيل" },
  "voice.stop": { kind: "button", text: "أنهِ التسجيل" },
  "voice.send": { kind: "button", text: "أرسل" },
  "voice.review": { kind: "badge", text: "راجع النص" },
  "voice.recording": { kind: "badge", text: "يسجّل" },
  "voice.recordingWord": { kind: "badge", text: "يسجّل" },
  "voice.tenLeft": { kind: "help", text: "بقي 10 ثوانٍ" },
  "voice.endedAtMinute": { kind: "help", text: "انتهى التسجيل بعد دقيقة." },
  "voice.heardNothing": { kind: "error", text: "لم يُسمع كلام. حاول مرة أخرى." },
  "voice.permission": { kind: "error", text: "الميكروفون غير مسموح لـMicro. فعّله من إعدادات المتصفح." },
  "voice.started": { kind: "screen-reader", text: "بدأ التسجيل" },
  "voice.ended": { kind: "screen-reader", text: "انتهى التسجيل. راجع النص قبل الإرسال." },
  "title.voiceInput": { kind: "title", text: "الإدخال الصوتي" },
  "lab.h.voiceInput": { kind: "title", text: "تسجيل صوتي" },
  "lab.voiceInputHint": { kind: "help", text: "اضغط الميكروفون للتسجيل، ثم راجع النص." },
  // SlideToConfirm (§1.13).
  "slide.srName": { kind: "screen-reader", text: "{label}، اسحب أو اضغط مطولاً للتأكيد" },
  "slide.confirmCaption": { kind: "help", text: "الخطوة نفسها التي يكملها السحب." },
  "slide.confirmValue": { kind: "button", text: "أنجز الخطوة" },
  "slide.delivered": { kind: "button", text: "اسحب: تمّ التسليم" },
  "title.slideToConfirm": { kind: "title", text: "شريط السحب للتأكيد" },
  "lab.h.slideToConfirm": { kind: "title", text: "تأكيد بالسحب للسائق" },
  "lab.slideToConfirmHint": { kind: "help", text: "خطوة السائق التي تغيّر حالة المهمة." },
  // PriceTierBuilder (§1.14).
  "tier.addRow": { kind: "button", text: "أضف شريحة" },
  "tier.addFirst": { kind: "button", text: "أضف أول شريحة" },
  "tier.saveRow": { kind: "button", text: "احفظ الشريحة" },
  "tier.deleteRow": { kind: "button", text: "احذف الشريحة" },
  "tier.editRow": { kind: "title", text: "عدّل الشريحة" },
  "tier.from": { kind: "badge", text: "من كمية" },
  "tier.to": { kind: "badge", text: "إلى كمية" },
  "tier.price": { kind: "title", text: "السعر للعبوة" },
  "tier.upTo": { kind: "badge", text: "فما فوق" },
  "tier.range": { kind: "title", text: "{from} إلى {to}" },
  "tier.rangeUp": { kind: "title", text: "{from} فما فوق" },
  "tier.srRange": { kind: "screen-reader", text: "من {from} إلى {to}" },
  "tier.srRangeUp": { kind: "screen-reader", text: "من {from} فما فوق" },
  "tier.srRow": { kind: "screen-reader", text: "{range}، {price}" },
  "tier.errorBelow": { kind: "error", text: "اكتب كمية أكبر من {min}" },
  "tier.errorNeedEnd": { kind: "error", text: "اكتب نهاية هذه الشريحة" },
  "tier.confirmTitle": { kind: "title", text: "حذف الشريحة" },
  "tier.confirmCaption": { kind: "help", text: "لا يمكن التراجع عن الحذف." },
  "title.priceTierBuilder": { kind: "title", text: "شرائح السعر" },
  "lab.h.priceTierBuilder": { kind: "title", text: "شرائح سعر المنتج" },
  "lab.priceTierBuilderHint": { kind: "help", text: "أسعار تتغير مع الكمية المطلوبة." },
  // KeyValueList (§1.15).
  "title.keyValueList": { kind: "title", text: "قائمة المفتاح والقيمة" },
  "lab.h.keyValueList": { kind: "title", text: "تفاصيل داخل بئر" },
  "lab.keyValueListHint": { kind: "help", text: "تفاصيل ثابتة: هاتف وعنوان ومبلغ." },
  // DataTable (§1.16).
  "title.dataTable": { kind: "title", text: "جدول البيانات" },
  "lab.h.dataTable": { kind: "title", text: "شرائح بجدول" },
  "lab.dataTableHint": { kind: "help", text: "جدول ثابت: شرائح السعر، والعمود الأول يثبت." },
  // Disclosure (§1.26).
  "title.disclosure": { kind: "title", text: "الموسّع" },
  "lab.h.disclosure": { kind: "title", text: "تفاصيل مخفية بزر" },
  "lab.disclosureHint": { kind: "help", text: "عنوان يوسّع محتوى ثانويًا ويطويه." },
  // ActivityLog (§1.18).
  "activity.fullLog": { kind: "title", text: "السجل كاملاً" },
  "title.activityLog": { kind: "title", text: "سجل الأحداث" },
  "lab.h.activityLog": { kind: "title", text: "سجل الكائن" },
  "lab.activityLogHint": { kind: "help", text: "أحدث خمسة أحداث، والباقي بالموسّع." },
  // LinkedObjects (ADDENDUM §3.6).
  "linked.section": { kind: "title", text: "مرتبط بـ" },
  "linked.add": { kind: "button", text: "اربط كائناً" },
  "linked.unlink": { kind: "button", text: "افصل الربط" },
  "linked.types": { kind: "title", text: "النوع" },
  "linked.nothing": { kind: "empty", text: "لا كائنات مطابقة." },
  "linked.linked": { kind: "badge", text: "مرتبط" },
  "title.linkedObjects": { kind: "title", text: "الكائنات المرتبطة" },
  "lab.h.linkedObjects": { kind: "title", text: "ربط الكائنات" },
  "lab.linkedObjectsHint": { kind: "help", text: "رقائق داخل البطاقة، وصفوف وزر ربط بالورقة." },
  "lab.linkedDetail": { kind: "title", text: "تفاصيل الكائن" },
  // ErrorState (§1.21).
  "errorState.offline": { kind: "error", text: "لم تُحمَّل الصفحة. الاتصال انقطع." },
  "errorState.later": { kind: "error", text: "لم تُحمَّل الصفحة. حاول بعد قليل." },
  "errorState.retry": { kind: "button", text: "أعد المحاولة" },
  "errorState.updateFailed": { kind: "error", text: "تعذّر التحديث" },
  "title.errorState": { kind: "title", text: "حالة الفشل" },
  "lab.h.errorState": { kind: "title", text: "فشل تحميل المحتوى" },
  "lab.errorStateHint": { kind: "help", text: "جملة وزر إعادة، أو شريط فوق بيانات سابقة." },
  // PermissionNotice (§1.22) — the spec's own sentence verbatim (with the
  // full stop), distinct from banner.permission (InlineBanner's shorter
  // form without it).
  "permissionNotice.sentence": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع." },
  "title.permissionNotice": { kind: "title", text: "إشعار الصلاحيات" },
  "lab.h.permissionNotice": { kind: "title", text: "محتوى خارج الصلاحية" },
  "lab.permissionNoticeHint": { kind: "help", text: "بئر بأيقونة مقفلة وجملة، بلا زر." },
  "lab.permissionDriver": { kind: "help", text: "المالية خارج صلاحيات دورك." },
  // ObjectSheet (§1.19).
  "title.objectSheet": { kind: "title", text: "تفاصيل الكائن" },
  "lab.h.objectSheet": { kind: "title", text: "ورقة الكائن" },
  "lab.objectSheetHint": { kind: "help", text: "الرأس والأجزاء والخطوة التالية بحالاتها." },
  "lab.objectSheetMore": { kind: "button", text: "خيارات الكائن" },
  "lab.objectSheetNext": { kind: "button", text: "أكمل الطلب" },
  "lab.objectSheetEdit": { kind: "button", text: "تعديل الطلب" },
  "lab.objectSheetDelete": { kind: "button", text: "حذف الطلب" },
  "confirm.deleteOrderTitle": { kind: "title", text: "تحذف الطلب؟" },
  "toast.orderCompleted": { kind: "success", text: "اكتمل الطلب" },
  "toast.orderDeleted": { kind: "success", text: "حُذف الطلب" },
  "state.error": { kind: "badge", text: "خطأ" },
  "state.locked": { kind: "badge", text: "مقفل" },
  // GoogleSignInSlot (§1.25).
  "googleSlot.error": { kind: "error", text: "لم يتم الدخول. حاول مرة أخرى." },
  "title.googleSlot": { kind: "title", text: "خانة دخول Google" },
  "lab.h.googleSlot": { kind: "title", text: "دخول Google" },
  "lab.googleSlotHint": { kind: "help", text: "حاوية زر Google وحدها، وهيكل ثم سطر خطأ." },
  "lab.googleSlotBar": { kind: "badge", text: "وضع الشريط" },
  // LockedDetails (§1.20).
  "lockedDetails.sentence": { kind: "help", text: "سجّل الدخول لرؤية السعر وطرق التواصل." },
  "lockedDetails.srFull": { kind: "screen-reader", text: "السعر وطرق التواصل تظهر بعد تسجيل الدخول" },
  "lockedDetails.srCompact": { kind: "screen-reader", text: "السعر يظهر بعد تسجيل الدخول" },
  "title.lockedDetails": { kind: "title", text: "التفاصيل المقفلة" },
  "lab.h.lockedDetails": { kind: "title", text: "محتوى الزائر المقفل" },
  "lab.lockedDetailsHint": { kind: "help", text: "أشكال ثابتة وجملة وزر دخول، أو سطر وأيقونة." },
  // MANAGE (PLAN-MANAGE MA1): R-19's age words (§1.1 — formatManageAge
  // returns the key, t() renders it; texts verbatim from
  // MANAGE-TEXT-REFERENCE C-11).
  "a.today": { kind: "title", text: "اليوم" },
  "l.age_day1": { kind: "help", text: "منذ يوم" },
  "l.age_day2": { kind: "help", text: "منذ يومين" },
  "l.age_days": { kind: "help", text: "منذ {n} أيام" },
  "l.age_days_many": { kind: "help", text: "منذ {n} يوماً" },
  "l.age_week2": { kind: "help", text: "منذ أسبوعين" },
  "l.age_weeks": { kind: "help", text: "منذ {n} أسابيع" },
  "l.age_month1": { kind: "help", text: "منذ شهر" },
  "l.age_month2": { kind: "help", text: "منذ شهرين" },
  "l.age_months": { kind: "help", text: "منذ {n} أشهر" },
  "l.age_months_many": { kind: "help", text: "منذ {n} شهراً" },
  // MA3 lab labels (the manage options' garden).
  "lab.modeDetailed": { kind: "badge", text: "تفصيلي" },
  "lab.modeCompact": { kind: "badge", text: "مختصر" },
  "lab.muted": { kind: "badge", text: "مكتوم" },
  "lab.balance": { kind: "badge", text: "الرصيد" },
  "lab.fractionalQty": { kind: "badge", text: "كمية كسرية" },
  "lab.saveCycle": { kind: "badge", text: "دورة الحفظ" },
  "lab.kgUnit": { kind: "badge", text: "كغ" },
  // MANAGE (PLAN-MANAGE MA2): the full text catalog — every key of
  // MANAGE-TEXT-REFERENCE (§1-5) plus the spec §5 new keys, verbatim,
  // through the ONE mechanism (rule 3: this dictionary + t() +
  // overrideTexts() — no TextProvider). s.overdue_receivable carries
  // the §5.3 template fix ({age} — the age keys already say منذ).
  "a.add_box": { kind: "badge", text: "إضافة صندوق" },
  "a.add_component": { kind: "badge", text: "إضافة مكوّن" },
  "a.add_prior": { kind: "title", text: "إضافة مستحق سابق" },
  "a.add_prior_payable": { kind: "title", text: "إضافة التزام سابق" },
  "a.add_product": { kind: "badge", text: "إضافة منتج" },
  "a.add_to_tracker": { kind: "help", text: "إضافة إلى متتبّع الطلبات" },
  "a.archive": { kind: "badge", text: "أرشفة" },
  "a.back": { kind: "badge", text: "رجوع" },
  "a.cancel": { kind: "badge", text: "إلغاء" },
  "a.collect_now": { kind: "badge", text: "تحصيل" },
  "a.confirm": { kind: "badge", text: "تأكيد" },
  "a.delete_line": { kind: "badge", text: "حذف البند" },
  "a.deliver": { kind: "badge", text: "تم التسليم" },
  "a.deliver_now": { kind: "title", text: "حفظ وتم التسليم" },
  "a.edit": { kind: "badge", text: "تعديل" },
  "a.hide_tracker": { kind: "title", text: "حذف من المتتبّع" },
  "a.later": { kind: "badge", text: "لاحقاً" },
  "a.merge": { kind: "badge", text: "دمج الصندوقين" },
  "a.new_operation": { kind: "button", text: "عملية جديدة" },
  "a.next": { kind: "badge", text: "التالي" },
  "a.ok": { kind: "badge", text: "حسناً" },
  "a.open_sale": { kind: "badge", text: "فتح الطلب" },
  "a.prepayment": { kind: "badge", text: "دفعة مقدمة" },
  "a.price_correction": { kind: "badge", text: "تصحيح السعر" },
  "a.return": { kind: "badge", text: "مرتجع" },
  "a.save": { kind: "badge", text: "حفظ" },
  "a.save_only": { kind: "badge", text: "حفظ فقط" },
  "a.show_more": { kind: "badge", text: "إظهار المزيد" },
  "a.split": { kind: "badge", text: "فصل الصندوقين" },
  "a.start": { kind: "badge", text: "ابدأ" },
  "a.start_recon": { kind: "badge", text: "ابدأ المطابقة" },
  "a.tomorrow": { kind: "badge", text: "غداً" },
  "a.unarchive": { kind: "badge", text: "إلغاء الأرشفة" },
  "a.undo_delivery": { kind: "badge", text: "إلغاء التسليم" },
  "a.view_all": { kind: "badge", text: "عرض الكل" },
  ads: { kind: "badge", text: "إعلانات" },
  "c.biggest_expense": { kind: "help", text: "{category}: {amount} من أصل {total}" },
  "c.empty": { kind: "help", text: "سجّل أول عملية بيع، وستظهر مؤشراتك هنا" },
  "c.equipment": { kind: "help", text: "منها معدات بقيمة {amount}" },
  "c.materials_alert": { kind: "error", text: "مشتريات المواد في هذه الفترة {amount}، وقد تكفي لفترات قادمة" },
  "c.networth": { kind: "help", text: "إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك {amount}" },
  "c.networth_unknown": { kind: "help", text: "صافي قيمة المشروع: غير معروف حتى المطابقة" },
  "c.profit": { kind: "title", text: "صافي ربحك {amount}" },
  "c.ratio": { kind: "error", text: "من كل 10 دنانير مبيعات يتبقى لك {x} ربحاً. سحوباتك الشخصية {w}" },
  "c.title_biggest_expense": { kind: "title", text: "أكبر بند مصروف" },
  "c.title_ratio": { kind: "badge", text: "الربح والسحوبات" },
  "c.title_top_profit": { kind: "badge", text: "الأعلى ربحاً" },
  "c.title_top_sales": { kind: "badge", text: "الأعلى مبيعاً" },
  "c.top_profit": { kind: "error", text: "{product}: {amount} ربح متوقع ({per_unit} للوحدة) — حسب تكلفة منتجاتك" },
  "c.top_sales": { kind: "help", text: "{product}: {amount} ({qty} {unit})" },
  "c.withdrawals_only": { kind: "title", text: "سحوباتك الشخصية {w}" },
  "cal.weekday.0": { kind: "badge", text: "أحد" },
  "cal.weekday.1": { kind: "badge", text: "اثنين" },
  "cal.weekday.2": { kind: "badge", text: "ثلاثاء" },
  "cal.weekday.3": { kind: "badge", text: "أربعاء" },
  "cal.weekday.4": { kind: "badge", text: "خميس" },
  "cal.weekday.5": { kind: "badge", text: "جمعة" },
  "cal.weekday.6": { kind: "badge", text: "سبت" },
  "d.archive_product": { kind: "help", text: "سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر." },
  "d.cancel_op": { kind: "sentence", text: "سيتم إلغاء هذه الحركة بحركة عكسية، وتبقى ظاهرة في السجل." },
  "d.cancel_sale": { kind: "badge", text: "سيُلغى الطلب." },
  "d.hide_tracker": { kind: "sentence", text: "سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي." },
  "d.merge": { kind: "help", text: "سيصبح رصيد النقد {amount}." },
  "d.price_hint": { kind: "help", text: "لتسجيل خصم، استخدم «لن يُحصَّل» أو «مرتجع»" },
  "d.recon_done": { kind: "badge", text: "اكتملت المطابقة" },
  "d.recon_later": { kind: "badge", text: "لاحقاً" },
  "d.short_remaining": { kind: "badge", text: "بقي {amount}" },
  "d.undo_delivery": { kind: "sentence", text: "سيُلغى الإيراد ويعود الطلب «مجدولاً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق." },
  "d.writeoff_loan": { kind: "help", text: "سيُحتسب {amount} سحباً شخصياً." },
  "d.writeoff_prior": { kind: "help", text: "سيُخصم {amount} من الرصيد الافتتاحي." },
  "d.writeoff_sale": { kind: "help", text: "سيُخصم {amount} من إيراد الطلب." },
  "e.empty_activity": { kind: "error", text: "لا توجد حركات في هذه الفترة" },
  "e.empty_orders_day": { kind: "error", text: "لا توجد طلبات في هذا اليوم" },
  "e.empty_payables": { kind: "error", text: "لا توجد التزامات عليك" },
  "e.empty_period": { kind: "error", text: "لا توجد بيانات لهذه الفترة" },
  "e.empty_products": { kind: "error", text: "لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع" },
  "e.empty_receivables": { kind: "error", text: "لا توجد مستحقات لك" },
  "e.empty_search": { kind: "error", text: "لا توجد نتائج" },
  "e.empty_tracker": { kind: "error", text: "لا توجد طلبات في المتتبّع" },
  equipment: { kind: "badge", text: "معدات" },
  "f.account": { kind: "badge", text: "حساب" },
  "f.actual_date": { kind: "title", text: "تاريخ التسليم الفعلي" },
  "f.add_line": { kind: "badge", text: "إضافة منتج" },
  "f.amount": { kind: "badge", text: "المبلغ" },
  "f.box": { kind: "badge", text: "الصندوق" },
  "f.cash": { kind: "badge", text: "نقد" },
  "f.category": { kind: "badge", text: "التصنيف" },
  "f.component_cost": { kind: "badge", text: "التكلفة" },
  "f.component_name": { kind: "badge", text: "المكوّن" },
  "f.customer": { kind: "badge", text: "اسم العميل" },
  "f.delivery_cost": { kind: "badge", text: "تكلفة التوصيل" },
  "f.final_price": { kind: "badge", text: "السعر النهائي" },
  "f.keep_amount": { kind: "help", text: "كم المبلغ الذي ستحتفظ به؟" },
  "f.lines": { kind: "badge", text: "البنود" },
  "f.name": { kind: "badge", text: "الاسم" },
  "f.no": { kind: "badge", text: "لا" },
  "f.note": { kind: "badge", text: "ملاحظة" },
  "f.paid_amount": { kind: "badge", text: "المبلغ المدفوع" },
  "f.pay_credit": { kind: "badge", text: "آجل" },
  "f.pay_full": { kind: "badge", text: "مدفوع بالكامل" },
  "f.pay_partial": { kind: "badge", text: "مدفوع جزئياً" },
  "f.personal_money": { kind: "title", text: "من مالي الشخصي" },
  "f.planned_date": { kind: "title", text: "تاريخ التسليم المخطط" },
  "f.prepayment_full": { kind: "badge", text: "المبلغ كاملاً" },
  "f.prepayment_part": { kind: "badge", text: "جزء" },
  "f.prepayment_q": { kind: "title", text: "هل استلمت دفعة؟" },
  "f.prior_payable": { kind: "badge", text: "التزام سابق" },
  "f.prior_receivable": { kind: "badge", text: "مستحق سابق" },
  "f.quantity": { kind: "badge", text: "الكمية" },
  "f.refund_later": { kind: "badge", text: "لاحقاً" },
  "f.refund_now": { kind: "badge", text: "رددته الآن" },
  "f.registered": { kind: "badge", text: "تاريخ التسجيل" },
  "f.sale_delivery": { kind: "help", text: "تكلفة التوصيل التي دفعتها" },
  "f.short_remain": { kind: "badge", text: "يبقى مستحقاً" },
  "f.short_writeoff": { kind: "badge", text: "لن يُحصَّل" },
  "f.source_borrowed": { kind: "help", text: "مبلغ مستدان من شخص" },
  "f.source_personal": { kind: "title", text: "من مالي الشخصي" },
  "f.supplier": { kind: "badge", text: "اسم المورد" },
  "f.track": { kind: "help", text: "إضافة إلى متتبّع الطلبات" },
  "f.unit_cost": { kind: "badge", text: "تكلفة الوحدة" },
  "f.unit_label": { kind: "badge", text: "الوحدة" },
  "f.unit_price": { kind: "title", text: "سعر البيع للوحدة" },
  "f.withdraw_loan": { kind: "badge", text: "سلفة لشخص" },
  "f.withdraw_personal": { kind: "badge", text: "سحب شخصي" },
  gas: { kind: "badge", text: "غاز" },
  "l.archived": { kind: "badge", text: "مؤرشفة" },
  "l.cancelled_on": { kind: "badge", text: "أُلغيت {date}" },
  "l.cancelled_op": { kind: "badge", text: "ملغاة" },
  "l.currency": { kind: "badge", text: "د" },
  "l.delivery_part": { kind: "title", text: "منها توصيل {amount}" },
  "l.edited": { kind: "badge", text: "معدَّلة" },
  "l.expected_profit": { kind: "badge", text: "ربح متوقع" },
  "l.incomplete": { kind: "title", text: "بيانات غير مكتملة" },
  "l.kind_customer_refund": { kind: "badge", text: "رد لعميل" },
  "l.kind_sale_remainder": { kind: "title", text: "متبقٍ على طلب" },
  "l.kind_supplier": { kind: "badge", text: "مورد" },
  "l.last_edit": { kind: "title", text: "آخر تعديل {date}" },
  "l.line_only_this": { kind: "help", text: "التعديل لهذا الطلب فقط" },
  "l.no_name": { kind: "badge", text: "بدون اسم" },
  "l.paid_of": { kind: "help", text: "المدفوع {X} من {Y}" },
  "l.paid_only": { kind: "badge", text: "المدفوع {X}" },
  "l.previous_versions": { kind: "badge", text: "النسخ السابقة" },
  "l.prior_no_profit": { kind: "help", text: "لا يؤثر على ربح الفترة" },
  "l.reversal_of": { kind: "title", text: "تلغي حركة {date}" },
  "l.unit_cost_unknown": { kind: "badge", text: "غير معروفة" },
  "l.unknown_balance": { kind: "help", text: "غير معروف حتى المطابقة" },
  materials_packaging: { kind: "badge", text: "مواد وتغليف" },
  "op.cancel_sale": { kind: "badge", text: "إلغاء طلب" },
  "op.collect": { kind: "badge", text: "تحصيل" },
  "op.collect_pay": { kind: "title", text: "تحصيل أو سداد" },
  "op.deliver": { kind: "badge", text: "تسليم" },
  "op.deposit": { kind: "badge", text: "إيداع" },
  "op.expense": { kind: "title", text: "مصروف أو شراء" },
  "op.owner": { kind: "help", text: "إيداع أو سحب شخصي" },
  "op.pay": { kind: "badge", text: "سداد" },
  "op.reconcile": { kind: "badge", text: "المطابقة" },
  "op.sale": { kind: "title", text: "بيع أو طلب" },
  "op.transfer": { kind: "badge", text: "تحويل" },
  "op.withdraw": { kind: "badge", text: "سحب" },
  other: { kind: "badge", text: "أخرى" },
  "qa.collect_pay": { kind: "button", text: "تحصيل وسداد" },
  "qa.expense": { kind: "button", text: "مصروف" },
  "qa.owner": { kind: "button", text: "إيداع وسحب" },
  "qa.sale": { kind: "button", text: "بيع" },
  "r.absence_intro": { kind: "error", text: "مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي." },
  "r.all_places": { kind: "help", text: "هل راجعت كل أماكن المال؟" },
  "r.cancelled": { kind: "badge", text: "أُلغي" },
  "r.diff_less": { kind: "title", text: "يوجد نقص {amount}" },
  "r.diff_more": { kind: "title", text: "توجد زيادة {amount}" },
  "r.finish": { kind: "badge", text: "إنهاء" },
  "r.found": { kind: "badge", text: "الموجود" },
  "r.less.expense": { kind: "help", text: "هل دفعت مصروفاً لم تسجّله؟" },
  "r.less.lend": { kind: "help", text: "هل أعطيت سلفة لأحد؟" },
  "r.less.pay": { kind: "title", text: "هل سددت التزاماً؟" },
  "r.less.withdraw": { kind: "help", text: "هل سحبت مبلغاً لنفسك؟" },
  "r.match": { kind: "badge", text: "مطابق" },
  "r.mismatch": { kind: "help", text: "غير مطابق: الموجود ___" },
  "r.mismatch_short": { kind: "badge", text: "غير مطابق" },
  "r.more.borrow": { kind: "help", text: "هل استدنت مبلغاً من أحد؟" },
  "r.more.collect": { kind: "help", text: "هل حصّلت مبلغاً من أحد؟" },
  "r.more.deposit": { kind: "help", text: "هل أودعت من مالك الشخصي؟" },
  "r.more.sale": { kind: "help", text: "هل بعت شيئاً لم تسجّله؟" },
  "r.prompt": { kind: "help", text: "رصيدك المسجَّل {total} ({breakdown}). هل يطابق الموجود فعلاً؟" },
  "r.prompt_single": { kind: "help", text: "رصيدك المسجَّل {total}. هل يطابق الموجود فعلاً؟" },
  "r.recorded": { kind: "badge", text: "المسجَّل" },
  "r.settled": { kind: "title", text: "حُصِّل أو سُدِّد" },
  "r.still_open": { kind: "title", text: "ما زال قائماً" },
  "r.unexplained_less": { kind: "help", text: "يوجد نقص {amount} غير مفسَّر" },
  "r.unexplained_more": { kind: "help", text: "توجد زيادة {amount} غير مفسَّرة" },
  rent: { kind: "badge", text: "إيجار" },
  "rep.deposits": { kind: "badge", text: "الإيداعات الشخصية" },
  "rep.expenses": { kind: "badge", text: "المصاريف" },
  "rep.expenses_by_category": { kind: "title", text: "المصاريف حسب التصنيف" },
  "rep.have": { kind: "badge", text: "ما لديك" },
  "rep.income": { kind: "badge", text: "قائمة الدخل" },
  "rep.income_open": { kind: "badge", text: "قائمة الدخل" },
  "rep.net_profit": { kind: "badge", text: "صافي الربح" },
  "rep.net_sales": { kind: "badge", text: "صافي المبيعات" },
  "rep.networth": { kind: "title", text: "صافي قيمة المشروع" },
  "rep.opening": { kind: "badge", text: "الرصيد الافتتاحي" },
  "rep.owe": { kind: "badge", text: "ما عليك" },
  "rep.position": { kind: "badge", text: "المركز المالي" },
  "rep.profit_since": { kind: "help", text: "صافي الربح منذ البداية" },
  "rep.returns": { kind: "badge", text: "المرتجعات والخصومات" },
  "rep.sales": { kind: "badge", text: "المبيعات" },
  "rep.sources": { kind: "title", text: "مصادر صافي القيمة" },
  "rep.unexplained": { kind: "title", text: "الفرق غير المفسَّر" },
  "rep.withdrawals": { kind: "badge", text: "السحوبات الشخصية" },
  "s.activity": { kind: "badge", text: "الحركات" },
  "s.balance": { kind: "badge", text: "رصيدك {amount}" },
  "s.balance_unknown": { kind: "help", text: "رصيدك غير معروف حتى المطابقة" },
  "s.balances": { kind: "badge", text: "المستحقات والالتزامات" },
  "s.boxes": { kind: "badge", text: "الصناديق" },
  "s.dashboard": { kind: "badge", text: "لوحة المؤشرات" },
  "s.now": { kind: "badge", text: "مشروعي الآن" },
  "s.overdue_orders": { kind: "badge", text: "الطلبات المتأخرة" },
  "s.overdue_receivable": { kind: "help", text: "{name}: {amount} منذ {age}" },
  "s.overdue_receivables": { kind: "badge", text: "المستحقات المتأخرة" },
  "s.payables": { kind: "error", text: "الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)" },
  "s.payables_no_pre": { kind: "title", text: "الالتزامات عليك {amount}" },
  "s.products": { kind: "badge", text: "منتجاتي" },
  "s.quick_actions": { kind: "badge", text: "عمليات سريعة" },
  "s.receivables": { kind: "title", text: "المستحقات لك {amount}" },
  "s.sale_history": { kind: "badge", text: "السجل المالي" },
  "s.today_orders": { kind: "title", text: "طلبات اليوم والغد" },
  "s.tracker": { kind: "badge", text: "متتبّع الطلبات" },
  sale_delivery: { kind: "badge", text: "توصيل طلب" },
  "sr.and": { kind: "screen-reader", text: "و" },
  "sr.collapse": { kind: "screen-reader", text: "طي" },
  "sr.dinar": { kind: "screen-reader", text: "دينار" },
  "sr.dinars": { kind: "screen-reader", text: "دنانير (للأعداد 3–10)" },
  "sr.expand": { kind: "screen-reader", text: "توسيع" },
  "sr.fils": { kind: "screen-reader", text: "فلس" },
  "sr.has_orders": { kind: "screen-reader", text: "فيه طلبات" },
  "sr.hidden_amount": { kind: "screen-reader", text: "المبلغ مخفي" },
  "sr.in": { kind: "screen-reader", text: "داخل" },
  "sr.minus": { kind: "screen-reader", text: "سالب" },
  "sr.month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "sr.month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "sr.month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "sr.month.12": { kind: "screen-reader", text: "كانون الأول" },
  "sr.month.2": { kind: "screen-reader", text: "شباط" },
  "sr.month.3": { kind: "screen-reader", text: "آذار" },
  "sr.month.4": { kind: "screen-reader", text: "نيسان" },
  "sr.month.5": { kind: "screen-reader", text: "أيار" },
  "sr.month.6": { kind: "screen-reader", text: "حزيران" },
  "sr.month.7": { kind: "screen-reader", text: "تموز" },
  "sr.month.8": { kind: "screen-reader", text: "آب" },
  "sr.month.9": { kind: "screen-reader", text: "أيلول" },
  "sr.next_month": { kind: "screen-reader", text: "الشهر التالي" },
  "sr.next_week": { kind: "screen-reader", text: "الأسبوع التالي" },
  "sr.out": { kind: "screen-reader", text: "خارج" },
  "sr.prev_month": { kind: "screen-reader", text: "الشهر السابق" },
  "sr.prev_week": { kind: "screen-reader", text: "الأسبوع السابق" },
  "sr.read_only": { kind: "screen-reader", text: "للقراءة فقط" },
  "sr.saved": { kind: "screen-reader", text: "حُفظ" },
  "sr.suggestions": { kind: "screen-reader", text: "{n} اقتراحات" },
  "sr.total": { kind: "screen-reader", text: "المجموع" },
  "sr.weekday.0": { kind: "screen-reader", text: "الأحد" },
  "sr.weekday.1": { kind: "screen-reader", text: "الاثنين" },
  "sr.weekday.2": { kind: "screen-reader", text: "الثلاثاء" },
  "sr.weekday.3": { kind: "screen-reader", text: "الأربعاء" },
  "sr.weekday.4": { kind: "screen-reader", text: "الخميس" },
  "sr.weekday.5": { kind: "screen-reader", text: "الجمعة" },
  "sr.weekday.6": { kind: "screen-reader", text: "السبت" },
  "st.cancelled": { kind: "badge", text: "ملغى" },
  "st.completed": { kind: "badge", text: "مكتمل" },
  "st.delivered_unpaid": { kind: "help", text: "مُسلَّم – بانتظار الدفع" },
  "st.overdue": { kind: "badge", text: "متأخر" },
  "st.scheduled": { kind: "badge", text: "مجدول" },
  "t.all": { kind: "badge", text: "الكل" },
  "t.archived_section": { kind: "badge", text: "المنتجات المؤرشفة" },
  "t.boxes_q": { kind: "title", text: "كم صندوقاً تستخدم؟" },
  "t.calendar": { kind: "badge", text: "تقويم" },
  "t.cash_account": { kind: "title", text: "نقد + حساب" },
  "t.cash_only": { kind: "badge", text: "نقد فقط" },
  "t.collected_now": { kind: "help", text: "هل حصّلت مبلغاً الآن؟" },
  "t.date_today": { kind: "badge", text: "التاريخ: اليوم" },
  "t.date_value": { kind: "badge", text: "التاريخ: {date}" },
  "t.description": { kind: "badge", text: "وصف نصي" },
  "t.filter_period": { kind: "badge", text: "الفترة" },
  "t.filter_type": { kind: "badge", text: "النوع" },
  "t.from_to": { kind: "help", text: "من {from} إلى {to}" },
  "t.line_search": { kind: "help", text: "اسم المنتج أو الوصف" },
  "t.list": { kind: "badge", text: "قائمة" },
  "t.new_order": { kind: "badge", text: "طلب جديد" },
  "t.prepayments_group": { kind: "help", text: "الدفعات المقدمة لطلبات قادمة" },
  "t.project_name": { kind: "badge", text: "اسم المشروع" },
  "t.search": { kind: "badge", text: "بحث بالاسم" },
  "t.settings": { kind: "badge", text: "الإعدادات" },
  "t.since_unit": { kind: "badge", text: "للوحدة" },
  "t.split_amount": { kind: "badge", text: "مبلغ الحساب" },
  "t.unknown_hint": { kind: "help", text: "يمكنك تحديده لاحقاً من المطابقة" },
  "t.unknown_now": { kind: "title", text: "لا أعرف الآن" },
  "tab.finance": { kind: "badge", text: "المالية" },
  "tab.orders": { kind: "badge", text: "الطلبات" },
  tools: { kind: "badge", text: "أدوات" },
  transport: { kind: "badge", text: "تنقّل" },
  utilities: { kind: "badge", text: "كهرباء ومياه" },
  "w.negative_box": { kind: "error", text: "أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة" },
  // NotificationCenter (§1.23) — the lab garden.
  "title.notificationCenter": { kind: "title", text: "مركز الإشعارات" },
  "lab.h.notificationCenter": { kind: "title", text: "ورقة الإشعارات" },
  "lab.notificationCenterHint": { kind: "help", text: "الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة." },
  // MANAGE §3.7 (MA3.7) — the order-row badges' lab garden.
  "lab.orderRows": { kind: "badge", text: "صفوف الطلبات" },
  // MANAGE §3.6 (MA3.6) — the alert cards' lab garden: the reminder line's
  // fixed words (the template r.prompt carries Money nodes inside, so the
  // lab composes the prefix/suffix around them — the words themselves are
  // r.prompt's own, verbatim).
  "lab.alertCards": { kind: "badge", text: "بطاقات مانج" },
  "r.prompt_prefix": { kind: "sentence", text: "رصيدك المسجَّل" },
  "r.prompt_suffix": { kind: "sentence", text: "هل يطابق الموجود فعلاً؟" },
  // MANAGE §3.5 (MA3.5) — the fullscreen form sheet's lab garden.
  "lab.fullSheetOverlay": { kind: "badge", text: "بملء الشاشة" },
  "lab.fullSheetAnatomy": { kind: "badge", text: "تشريح الرأس" },
  "lab.fullSheetHint": { kind: "help", text: "«رجوع» أول زر في الرأس، والشاشة كلها للورقة." },
  // GuestShell (§1.24) — the lab garden.
  "lab.sheetNarrow": { kind: "badge", text: "ورقة ضيقة" },
  "title.guestShell": { kind: "title", text: "هيكل الزائر" },
  "lab.h.guestShell": { kind: "title", text: "شاشة الزائر" },
  "lab.guestShellHint": { kind: "help", text: "شريط الزائر: الرمز وحده، وحد مع التمرير." },
  "lab.marketSearch": { kind: "placeholder", text: "ابحث في السوق" },
  "lab.marketCategories": { kind: "badge", text: "فئات السوق" },
  "toast.signInToSee": { kind: "help", text: "سجّل الدخول لرؤية السعر وطرق التواصل." },
  "state.compact": { kind: "badge", text: "مختصر" },
  "lockedDetails.sheetTitle": { kind: "title", text: "تفاصيل العرض" },
  "fundLab.fromFund": { kind: "badge", text: "من الصندوق" },
  "fundLab.toFund": { kind: "badge", text: "إلى الصندوق" },
  "title.partyPicker": { kind: "title", text: "منتقي الطرف" },
  "lab.h.partyPicker": { kind: "title", text: "حقل اختيار الطرف" },
  "lab.partyPickerHint": { kind: "help", text: "الحقل يفتح ورقة البحث، والاختيار يغلقها." },
  "title.datePicker": { kind: "title", text: "منتقي التاريخ" },
  "lab.h.datePicker": { kind: "title", text: "حقل تاريخ النموذج" },
  "lab.datePickerHint": { kind: "help", text: "التسمية تفتح ورقة الشهر، واختيار اليوم يغلقها." },
  "title.monthGrid": { kind: "title", text: "شبكة الشهر" },
  "lab.h.monthGrid": { kind: "title", text: "تقويم الشهر" },
  "lab.monthGridHint": { kind: "help", text: "اختر يومًا، أو مدى في وضع المدى." },
  "monthGrid.modeSingle": { kind: "badge", text: "اختيار يوم" },
  "monthGrid.modeRange": { kind: "badge", text: "اختيار مدى" },
  "monthGrid.modeView": { kind: "badge", text: "عرض فقط" },
  "state.monthTitle": { kind: "badge", text: "عنوان الشهر" },
  "lab.periodDayRow": { kind: "badge", text: "تنقّل يومي" },
  "lab.periodMonthOnlyRow": { kind: "badge", text: "شهر فقط" },
  "lab.h.money": { kind: "title", text: "شكل المبلغ ووحدته" },
  "lab.h.statusBadge": { kind: "title", text: "شارة الحالة" },
  "lab.h.entityMark": { kind: "title", text: "حرف الطرف" },
  "lab.h.button": { kind: "title", text: "الأزرار" },
  "lab.h.iconButton": { kind: "title", text: "زر أيقونة دائري" },
  "lab.h.textField": { kind: "title", text: "حقل سطر واحد" },
  "lab.h.segmentedControl": { kind: "title", text: "مبدّل خيارات قليلة" },
  "lab.h.filterChips": { kind: "title", text: "رقائق تصفية القائمة" },
  "lab.h.surface": { kind: "title", text: "بطاقة محتوى بيضاء" },
  "lab.h.well": { kind: "title", text: "معلومات داخل بطاقة" },
  "lab.h.section": { kind: "title", text: "عنوان قسم وقائمته" },
  "lab.h.hero": { kind: "title", text: "البطاقة الرئيسية" },
  "lab.h.sheet": { kind: "title", text: "الورقة المنبثقة" },
  "lab.h.actionBar": { kind: "title", text: "شريط الحفظ السفلي" },
  "lab.h.skeleton": { kind: "title", text: "هيكل التحميل" },
  "lab.h.emptyState": { kind: "title", text: "شكل القائمة الفارغة" },
  "lab.h.inlineBanner": { kind: "title", text: "شريط معلومة علوي" },
  "lab.h.toast": { kind: "title", text: "رسالة نجاح سريعة" },
  "lab.h.saveState": { kind: "title", text: "حالة الحفظ" },
  "lab.h.pageHeader": { kind: "title", text: "العنوان وزر الإنشاء" },
  "lab.h.tabBar": { kind: "title", text: "تبويبات أسفل الشاشة" },
  "lab.h.contextBar": { kind: "title", text: "الشريط العلوي الثابت" },
  "lab.h.projectSwitcher": { kind: "title", text: "مبدّل المشروع والدور" },
  "lab.h.notificationsButton": { kind: "title", text: "جرس الإشعارات" },
  "lab.h.askButton": { kind: "title", text: "زر المساعد Micro" },
  "lab.h.confirmSheet": { kind: "title", text: "ورقة تأكيد الحذف" },
  "lab.h.objectRow": { kind: "title", text: "صف في قائمة" },
  "lab.h.objectCard": { kind: "title", text: "بطاقة كائن موسّعة" },
  "lab.h.metric": { kind: "title", text: "الرقم البطل" },
  "lab.h.metricSmall": { kind: "title", text: "رقم مصغّر بعنوانه" },
  "lab.h.tile": { kind: "title", text: "بلاطات اليوم الأربع" },
  "lab.fontScale": { kind: "badge", text: "حجم الخط" },
  "lab.scale100": { kind: "button", text: "100%" },
  "lab.scale200": { kind: "button", text: "200%" },
  "title.money": { kind: "title", text: "المبلغ" },
  "title.amountToggle": { kind: "title", text: "إخفاء المبالغ وإظهارها" },
  "title.statusBadge": { kind: "title", text: "شارة الحالة" },
  "state.tones": { kind: "badge", text: "النغمات" },
  "title.entityMark": { kind: "title", text: "علامة الكيان" },
  "title.iconButton": { kind: "title", text: "زر الأيقونة" },
  "title.textField": { kind: "title", text: "حقل النص" },
  "field.supplier": { kind: "badge", text: "اسم المورد" },
  "field.amount": { kind: "badge", text: "المبلغ" },
  "amount.biggerThanZero": { kind: "error", text: "اكتب مبلغاً أكبر من صفر" },
  "field.optional": { kind: "badge", text: "اختياري" },
  "placeholder.amount": { kind: "placeholder", text: "0.000" },
  "help.supplierName": { kind: "help", text: "اكتب الاسم كما في السجل الرسمي" },
  "error.phoneFormat": { kind: "error", text: "اكتب الرقم كاملاً بالأرقام الغربية" },
  "state.initial": { kind: "badge", text: "الحرف الأول" },
  "state.fundTypes": { kind: "badge", text: "أنواع الصناديق" },
  "state.badged": { kind: "badge", text: "بشارة تحقق" },
  "title.button": { kind: "title", text: "الزر" },
  "variant.primary": { kind: "badge", text: "أساسي" },
  "variant.secondary": { kind: "badge", text: "ثانوي" },
  "variant.text": { kind: "badge", text: "نصي" },
  "variant.danger": { kind: "badge", text: "خطر" },
  "state.withIcon": { kind: "badge", text: "بأيقونة" },
  "title.segmentedControl": { kind: "title", text: "المبدّل المقسّم" },
  "state.twoSegments": { kind: "badge", text: "جزآن" },
  "state.threeSegments": { kind: "badge", text: "ثلاثة أجزاء" },
  "state.fourSegments": { kind: "badge", text: "أربعة أجزاء" },
  "title.filterChips": { kind: "title", text: "رقائق التصفية" },
  "title.surface": { kind: "title", text: "السطح" },
  "state.withHeader": { kind: "badge", text: "برأس" },
  "state.list": { kind: "badge", text: "قائمة" },
  "title.well": { kind: "title", text: "الحاوي الغائر" },
  "title.section": { kind: "title", text: "القسم" },
  "state.withCount": { kind: "badge", text: "مع عدد" },
  "state.emptySection": { kind: "badge", text: "فارغ" },
  "title.tile": { kind: "title", text: "البلاطات" },
  "title.manageCompose": { kind: "title", text: "تركيب مانج" },
  "state.grid4": { kind: "badge", text: "شبكة 2×2" },
  "title.hero": { kind: "title", text: "السطح البطل" },
  "title.actionBar": { kind: "title", text: "شريط الإجراءات" },
  "state.withSecondary": { kind: "badge", text: "مع ثانوي" },
  "state.primaryOnly": { kind: "badge", text: "أساسي وحده" },
  "state.contentMore": { kind: "badge", text: "بقي محتوى" },
  "state.scrolledToEnd": { kind: "badge", text: "انتهى التمرير" },
  "title.askButton": { kind: "title", text: "زر Ask" },
  "state.unread": { kind: "badge", text: "غير مقروء" },
  "title.notificationsButton": { kind: "title", text: "زر الإشعارات" },
  "state.noUnread": { kind: "badge", text: "بلا نقطة" },
  "title.projectSwitcher": { kind: "title", text: "مبدّل المشروع" },
  "state.singleRole": { kind: "badge", text: "دور واحد" },
  "title.contextBar": { kind: "title", text: "شريط السياق" },
  "state.mainScreens": { kind: "badge", text: "الشاشات الرئيسية" },
  "state.subScreens": { kind: "badge", text: "الشاشات الفرعية" },
  "sr.switchProject": { kind: "screen-reader", text: "تبديل المشروع" },
  "title.tabBar": { kind: "title", text: "شريط التبويبات" },
  "title.pageHeader": { kind: "title", text: "رأس الصفحة" },
  "title.movements": { kind: "title", text: "الحركات" },
  "button.new": { kind: "button", text: "جديد" },
  "state.scrolled": { kind: "badge", text: "عند التمرير" },
  "title.saveState": { kind: "title", text: "حالة الحفظ" },
  "title.toast": { kind: "title", text: "الإشعار العابر" },
  "title.inlineBanner": { kind: "title", text: "الشريط المثبت" },
  "title.emptyState": { kind: "title", text: "حالة الفراغ" },
  "title.skeleton": { kind: "title", text: "هيكل التحميل" },
  "lab.index": { kind: "help", text: "فهرس المكوّنات" },
  "state.defaultToast": { kind: "badge", text: "ثلاث ثوانٍ" },
  "state.draft": { kind: "badge", text: "مسودة" },
  "state.sending": { kind: "badge", text: "يُرسل" },
  "state.fiveTabs": { kind: "badge", text: "خمسة تبويبات" },
  "state.withCents": { kind: "badge", text: "مع فلوس" },
  "state.withSparkline": { kind: "badge", text: "بخط صغير" },
  "state.longNumber": { kind: "badge", text: "رقم طويل" },
  "state.multiSelect": { kind: "badge", text: "تحديد متعدد" },
  "state.scrollRow": { kind: "badge", text: "قابل للتمرير" },
  "state.driver": { kind: "badge", text: "وضع السائق" },
  "state.default": { kind: "badge", text: "افتراضي" },
  "state.landed": { kind: "badge", text: "وصل محفوظ" },
  "state.todayProject": { kind: "badge", text: "مشروع اليوم" },
  "today.date": { kind: "badge", text: "الجمعة 27/11/2026" },
  "section.now": { kind: "title", text: "الآن" },
  "now.in40": { kind: "help", text: "بعد 40 دقيقة" },
  "tile.fundsNow": { kind: "help", text: "في الصناديق الآن" },
  "tile.todayNext": { kind: "help", text: "اليوم · التالي 4:00 م" },
  "tile.running": { kind: "badge", text: "جارية" },
  "tile.offers": { kind: "badge", text: "عروض" },
  "state.debt": { kind: "badge", text: "دين" },
  "state.hidden": { kind: "badge", text: "مخفي" },
  "state.missing": { kind: "badge", text: "مفقود" },
  "state.loading": { kind: "badge", text: "تحميل" },
  "state.empty": { kind: "badge", text: "فراغ" },
  "state.normal": { kind: "badge", text: "عادي" },
  "state.disabled": { kind: "badge", text: "معطّل" },
  "state.longest": { kind: "badge", text: "أطول قيمة" },
  "state.sizes": { kind: "badge", text: "المقاسات" },
  "state.tabular": { kind: "badge", text: "أرقام جدولية" },
  // --- Money aria words (BRIEF 23.17; assembled in lib/format-money.ts) ---
  "money.ariaMinus": { kind: "screen-reader", text: "سالب" },
  "money.ariaDinar": { kind: "screen-reader", text: "دينار" },
  "money.ariaFils": { kind: "screen-reader", text: "فلس" },
  "money.ariaAnd": { kind: "screen-reader", text: "و" },
  "money.ariaHidden": { kind: "screen-reader", text: "المبلغ مخفي" },
  "money.ariaMissing": { kind: "screen-reader", text: "القيمة غير متوفرة" },
  // --- Screen-reader announcements (BRIEF 23.17, verbatim where quoted) ---
  "sr.notifications": { kind: "screen-reader", text: "الإشعارات" },
  "sr.notificationsCount": { kind: "screen-reader", text: "الإشعارات، {counted}" },
  "sr.askUnread": { kind: "screen-reader", text: "Ask Micro، جواب غير مقروء" },
  "sr.financeNeedsYou": { kind: "screen-reader", text: "المالية، يحتاجك" },
  "sr.askThinking": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.askAnswered": { kind: "screen-reader", text: "وصل الجواب" },
  "sr.quoteArrived": { kind: "screen-reader", text: "وصل عرض سعر من {name}" },
  "sr.searchResults": { kind: "screen-reader", text: "{counted}" },
  "sr.ask": { kind: "screen-reader", text: "Ask Micro" },
  "sr.unread": { kind: "screen-reader", text: "غير مقروء" },
  "sr.close": { kind: "screen-reader", text: "إغلاق" },
  "sr.back": { kind: "screen-reader", text: "رجوع" },
  "sr.more": { kind: "screen-reader", text: "المزيد" },
  "sr.search": { kind: "screen-reader", text: "بحث" },
  "sr.clear": { kind: "screen-reader", text: "مسح" },
  "sr.saveSaved": { kind: "screen-reader", text: "حُفظت الحركة" },
  "sr.saveFailed": { kind: "error", text: "لم تُحفظ الحركة. الاتصال انقطع." },
  // --- Field placeholder, format only (BRIEF 23.24(10)) ---
  "placeholder.phone": { kind: "placeholder", text: "07X XXX XXXX" },
  // --- BATCH2 3.4: calendar, order states and marketplace vocabularies ---
  // Days WITHOUT «ال» (owner decision د5/1.1), in weekStart=0 order.
  "day.0": { kind: "badge", text: "أحد" },
  "day.1": { kind: "badge", text: "اثنين" },
  "day.2": { kind: "badge", text: "ثلاثاء" },
  "day.3": { kind: "badge", text: "أربعاء" },
  "day.4": { kind: "badge", text: "خميس" },
  "day.5": { kind: "badge", text: "جمعة" },
  "day.6": { kind: "badge", text: "سبت" },
  // The Levantine month names for the SCREEN-READER only (و-1: the screen
  // shows «07/2026»; the reader says «تموز 2026»).
  "month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "month.2": { kind: "screen-reader", text: "شباط" },
  "month.3": { kind: "screen-reader", text: "آذار" },
  "month.4": { kind: "screen-reader", text: "نيسان" },
  "month.5": { kind: "screen-reader", text: "أيار" },
  "month.6": { kind: "screen-reader", text: "حزيران" },
  "month.7": { kind: "screen-reader", text: "تموز" },
  "month.8": { kind: "screen-reader", text: "آب" },
  "month.9": { kind: "screen-reader", text: "أيلول" },
  "month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "month.12": { kind: "screen-reader", text: "كانون الأول" },
  // The TEN order states + their «next step» texts (ADDENDUM 2.2.1 — the
  // badge text and the next-step label ride the SAME table).
  "order.draft": { kind: "badge", text: "مسودة" },
  "order.tentative": { kind: "badge", text: "اتفاق مبدئي" },
  "order.confirmed": { kind: "badge", text: "مؤكد" },
  "order.inProgress": { kind: "badge", text: "قيد التنفيذ" },
  "order.ready": { kind: "badge", text: "جاهز" },
  "order.delivered": { kind: "badge", text: "تم التسليم" },
  "order.settled": { kind: "badge", text: "تمت التسوية" },
  "order.deferred": { kind: "badge", text: "مؤجل" },
  "order.cancelled": { kind: "badge", text: "ملغى" },
  "order.needsReview": { kind: "badge", text: "يحتاج مراجعة" },
  "next.draft": { kind: "button", text: "أضف السعر والموعد" },
  "next.tentative": { kind: "button", text: "ابدأ التنفيذ" },
  "next.confirmed": { kind: "button", text: "ابدأ التنفيذ" },
  "next.inProgress": { kind: "button", text: "أكمل التنفيذ" },
  "next.ready": { kind: "button", text: "سجّل التسليم" },
  "next.delivered": { kind: "button", text: "راجع التحصيل والنتيجة" },
  "next.settled": { kind: "button", text: "راجع نتيجة الطلب" },
  "next.deferred": { kind: "button", text: "راجع سبب التأجيل" },
  "next.cancelled": { kind: "button", text: "راجع تسوية الطلب" },
  "next.needsReview": { kind: "button", text: "راجع الطلب" },
  // Availability (ADDENDUM 2.5) and report reasons (ADDENDUM 2.8).
  "avail.available": { kind: "badge", text: "متوفر" },
  "avail.onRequest": { kind: "badge", text: "بالطلب" },
  "avail.unavailable": { kind: "badge", text: "غير متوفر مؤقتاً" },
  "report.misleading": { kind: "badge", text: "معلومات مضللة" },
  "report.offTopic": { kind: "badge", text: "خارج النطاق المسموح" },
  "report.spam": { kind: "badge", text: "إعلان مزعج" },
  "report.contact": { kind: "badge", text: "مشكلة في التواصل" },
  "report.other": { kind: "badge", text: "سبب آخر" },
  "report.writeReason": { kind: "badge", text: "اكتب السبب" },
  "checkbox.tickThis": { kind: "help", text: "أشّر على هذا البند." },
  "radio.choose": { kind: "help", text: "اختر {label}." },
  "lab.h.radio": { kind: "title", text: "اختيار من قائمة" },
  "lab.tools": { kind: "screen-reader", text: "أدوات المختبر" },
  "lab.toolsTitle": { kind: "title", text: "أدوات المختبر" },
  "lab.h.toggle": { kind: "title", text: "إعداد يعمل فوراً" },
  "title.toggle": { kind: "title", text: "المفتاح" },
  "title.radio": { kind: "title", text: "مجموعة الراديو" },
  "sr.clearSearch": { kind: "screen-reader", text: "امسح البحث" },
  "search.in": { kind: "placeholder", text: "ابحث في {area}" },
  "lab.h.searchField": { kind: "title", text: "بحث داخل قسم" },
  "lab.h.textArea": { kind: "title", text: "نص متعدد الأسطر" },
  "lab.h.amountField": { kind: "title", text: "حقل المبالغ" },
  "title.amountField": { kind: "title", text: "حقل المبلغ" },
  "title.textArea": { kind: "title", text: "حقل الملاحظة" },
  "title.searchField": { kind: "title", text: "حقل البحث" },
  "lab.h.checkbox": { kind: "title", text: "بنود تُشَرّ مستقلة" },
  "state.errorRow": { kind: "badge", text: "حالة الخطأ" },
  "state.fieldReveal": { kind: "badge", text: "كشف الحقل" },
  "state.manageForm": { kind: "badge", text: "نموذج مانج" },
  "state.fractionFull": { kind: "badge", text: "خانات كاملة" },
  "title.checkbox": { kind: "title", text: "مربع الاختيار" }
  // ---------------------------------------------------------------------------
};
let ze = {};
function bs(e) {
  ze = { ...e };
}
function ks() {
  ze = {};
}
function xs(e) {
  return ze[e];
}
function m(e, n) {
  let a = ze[e] ?? kn[e].text;
  if (n)
    for (const [i, r] of Object.entries(n))
      a = a.replaceAll(`{${i}}`, String(r));
  return a;
}
const Dt = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function ee() {
  return {
    unit: m("money.unit"),
    minus: m("money.ariaMinus"),
    dinar: m("money.ariaDinar"),
    fils: m("money.ariaFils"),
    and: m("money.ariaAnd"),
    forYou: m("money.forYou"),
    againstYou: m("money.againstYou"),
    hidden: m("money.ariaHidden"),
    missing: m("money.ariaMissing"),
    inWord: m("sr.in"),
    outWord: m("sr.out"),
    hiddenGlyph: m("money.hiddenGlyph"),
    missingGlyph: m("money.missing")
  };
}
const xn = new Intl.PluralRules("ar");
function Et(e, n) {
  switch (xn.select(e)) {
    case "zero":
      return n.zero;
    case "one":
      return n.one;
    case "two":
      return n.two;
    case "few":
      return `${e} ${n.few}`;
    case "many":
      return `${e} ${n.many}`;
    default:
      return `${e} ${n.many}`;
  }
}
const vn = "ص", yn = "م";
function xt(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function wn(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function vs(e) {
  const { h: n, m: a } = wn(e), i = n < 12 ? vn : yn, r = n % 12 === 0 ? 12 : n % 12;
  return `${xt(r)}:${xt(a)} ${i}`;
}
const Ke = "−", Nn = "+", Ae = 3;
function Sn(e) {
  const n = String(e).trim(), a = n.startsWith("-"), i = a ? n.slice(1) : n, [r = "0", s = ""] = i.split("."), o = r.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, Ae), l = BigInt(o) * 10n ** BigInt(Ae) + BigInt(d || "0");
  return { negative: a, fils: l };
}
function An(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Pn(e, n = "compact") {
  const a = 10n ** BigInt(Ae), i = e / a, r = e % a;
  return {
    int: An(i.toString()),
    // detailed: 3 decimals ALWAYS («1,250.000» — spec §3.1 ن-خ12);
    // compact (default): only when non-zero (the brief's own rule).
    frac: n === "detailed" || r !== 0n ? `.${r.toString().padStart(Ae, "0")}` : ""
  };
}
function we(e, n) {
  const a = 10n ** BigInt(Ae), i = e / a, r = e % a;
  let s = `${i.toString()} ${n.dinar}`;
  return r !== 0n && (s += ` ${n.and}${r.toString()} ${n.fils}`), s;
}
function Pe(e, n) {
  const a = n.texts;
  if (e == null)
    return {
      missing: !0,
      hidden: !1,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: "",
      debtWord: n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "",
      display: a.missingGlyph,
      aria: a.missing
    };
  if (n.hidden) {
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", p = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: p,
      aria: a.hidden
    };
  }
  const { negative: r, fils: s } = Sn(e), o = Pn(s, n.mode), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", l = d ? "" : n.flow === "in" ? Nn : n.flow === "out" ? Ke : n.flow === "transfer" ? "" : r ? Ke : "", u = `${l}${o.int}${o.frac}`, f = d ? `${d} ${u} ${a.unit}` : `${u} ${a.unit}`;
  let c;
  return d ? c = `${d} ${we(s, a)}` : n.flow === "in" ? c = `${a.inWord} ${we(s, a)}` : n.flow === "out" ? c = `${a.outWord} ${we(s, a)}` : l === Ke ? c = `${a.minus} ${we(s, a)}` : c = we(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: l,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: f,
    aria: c
  };
}
const Rt = It({ hidden: !1 });
function Bn({ children: e, hidden: n = !1 }) {
  const a = Se(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(Rt.Provider, { value: a, children: e });
}
function ge() {
  const { hidden: e } = ot(Rt);
  return { hidden: e, visible: !e };
}
const Hn = 500, Mn = He("motion.press-cancel-px");
function j(e = {}) {
  const { onPress: n, onLongPress: a, disabled: i } = e, [r, s] = P(!1), o = _(null), d = _(null), l = _(!1), u = ae(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), f = ae(() => {
    u(), o.current = null, l.current = !1, s(!1);
  }, [u]), c = ae(
    (b) => {
      if (!i && !(b.pointerType === "mouse" && b.button !== 0)) {
        if (typeof b.currentTarget.setPointerCapture == "function")
          try {
            b.currentTarget.setPointerCapture(b.pointerId);
          } catch {
          }
        o.current = { x: b.clientX, y: b.clientY }, l.current = !1, s(!0), a && (d.current = setTimeout(() => {
          l.current = !0, a();
        }, Hn));
      }
    },
    [i, a]
  ), g = ae(
    (b) => {
      if (!r || o.current === null) return;
      const x = b.clientX - o.current.x, v = b.clientY - o.current.y;
      Math.hypot(x, v) > Mn && f();
    },
    [r, f]
  ), p = ae(
    (b) => {
      if (!r) return;
      const x = l.current;
      f(), !x && !i && n?.();
    },
    [r, i, n, f]
  );
  return {
    isPressed: r,
    pressProps: {
      onPointerDown: c,
      onPointerMove: g,
      onPointerUp: p,
      onPointerCancel: f
    }
  };
}
const Tn = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Ot(window.visualViewport);
function Ot(e) {
  const n = e.height, a = e.offsetTop, i = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: e.scale, keyboardHeight: i };
}
function Cn() {
  const [e, n] = P(Tn);
  return D(() => {
    const a = window.visualViewport;
    if (!a) return;
    const i = () => n(Ot(a));
    return i(), a.addEventListener("resize", i), a.addEventListener("scroll", i), window.addEventListener("resize", i), window.addEventListener("orientationchange", i), () => {
      a.removeEventListener("resize", i), a.removeEventListener("scroll", i), window.removeEventListener("resize", i), window.removeEventListener("orientationchange", i);
    };
  }, []), e;
}
function zt(e) {
  const [n, a] = P(!1);
  return D(() => {
    if (!e) return;
    const i = window.setTimeout(() => a(!0), le.motion["pending-delay"]);
    return () => {
      window.clearTimeout(i), a(!1);
    };
  }, [e]), e && n;
}
function jn(e) {
  return 1 - Math.pow(1 - e, 3);
}
function _n() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ys(e, n, a) {
  const [i, r] = P(() => a ? e : n), s = _(0), o = _n();
  return D(() => {
    if (o || !a || e === n) {
      const c = requestAnimationFrame(() => r(n));
      return () => cancelAnimationFrame(c);
    }
    const l = performance.now(), u = le.motion.count.ms, f = (c) => {
      const g = Math.min(1, (c - l) / u);
      r(e + (n - e) * jn(g)), g < 1 && (s.current = requestAnimationFrame(f));
    };
    return s.current = requestAnimationFrame(f), () => cancelAnimationFrame(s.current);
  }, [a, e, n, o]), D(() => () => cancelAnimationFrame(s.current), []), a && !o && e !== n && i !== n ? i : n;
}
const dt = It({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Zn(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function ws({ children: e }) {
  const [n, a] = gn(Zn, []), i = ae((o) => a({ type: "register", id: o }), []), r = ae((o) => a({ type: "unregister", id: o }), []), s = Se(
    () => ({ sheetIds: n, registerSheet: i, unregisterSheet: r }),
    [n, i, r]
  );
  return /* @__PURE__ */ t(dt.Provider, { value: s, children: e });
}
function Ns() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = ot(dt), i = Oe();
  tt(() => (n(i), () => a(i)), [i, n, a]);
  const r = e.indexOf(i) + 1 || e.length + 1, s = Math.min(r, 2), o = r === e.length;
  return {
    level: s,
    overLimit: r > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function Ss() {
  const { sheetIds: e } = ot(dt);
  return e.length;
}
function As(e) {
  return m(e.key, e.vars);
}
const qt = "−", $n = "–";
function Vn(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(qt), i = a ? n.slice(1) : n, [r = "0", s = ""] = i.split("."), o = r.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, 3), l = BigInt(o) * 10n ** 3n + BigInt(d || "0");
  return { negative: a, thousandths: l };
}
function In(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Ps(e, n = "compact") {
  const { negative: a, thousandths: i } = Vn(e), r = i / 1000n, s = i % 1000n, o = In(r.toString());
  let d;
  return n === "detailed" ? d = `.${s.toString().padStart(3, "0")}` : d = s === 0n ? "" : `.${s.toString().padStart(3, "0")}`, `${a ? qt : ""}${o}${d}`;
}
function nt(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), i = Number(n[2]), r = Number(n[3]);
  if (!(i < 1 || i > 12 || r < 1 || r > 31))
    return { year: a, month: i, day: r };
}
const at = (e) => e < 10 ? `0${e}` : String(e);
function vt(e) {
  const n = nt(e);
  return n ? `${at(n.day)}/${at(n.month)}/${n.year}` : e;
}
function Bs(e) {
  const n = vt(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${$n} ${vt(e.end ?? e.start)}`;
    case "month": {
      const a = nt(e.start);
      return a ? `${at(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = nt(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function Hs(e) {
  const n = Math.max(0, Math.floor(e));
  if (n === 0) return { key: "a.today" };
  if (n === 1) return { key: "l.age_day1" };
  if (n === 2) return { key: "l.age_day2" };
  if (n <= 10) return { key: "l.age_days", vars: { n } };
  if (n <= 13) return { key: "l.age_days_many", vars: { n } };
  if (n <= 55) {
    const i = Math.floor(n / 7);
    return i === 2 ? { key: "l.age_week2" } : { key: "l.age_weeks", vars: { n: i } };
  }
  const a = Math.floor(n / 30);
  return a === 1 ? { key: "l.age_month1" } : a === 2 ? { key: "l.age_month2" } : a <= 10 ? { key: "l.age_months", vars: { n: a } } : { key: "l.age_months_many", vars: { n: a } };
}
const Fn = /* @__PURE__ */ h("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Ln({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Fn
    }
  );
}
const Dn = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function Ms({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Dn[n]
    }
  );
}
const En = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function Ts({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: En[n]
    }
  );
}
const Rn = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Cs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Rn[n]
    }
  );
}
const On = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function js({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: On[n]
    }
  );
}
const zn = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function _s({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: zn[n]
    }
  );
}
const qn = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Gn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: qn[n]
    }
  );
}
const Yn = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Un({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Yn[n]
    }
  );
}
const Wn = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Kn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Wn[n]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Gt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: Qn[n]
    }
  );
}
const Xn = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function lt({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: Xn[n]
    }
  );
}
const Jn = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function ct({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Jn[n]
    }
  );
}
const ea = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function ta({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ea[n]
    }
  );
}
const na = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ye({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: na[n]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function ia({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: aa[n]
    }
  );
}
const ra = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Me({
  size: e = 20,
  weight: n = "fill",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ra[n]
    }
  );
}
const sa = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function it({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: sa[n]
    }
  );
}
const oa = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Zs({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: oa[n]
    }
  );
}
const da = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function $s({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: da[n]
    }
  );
}
const la = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Yt({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: la[n]
    }
  );
}
const ca = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ma({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ca[n]
    }
  );
}
const ua = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function mt({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ua[n]
    }
  );
}
const ha = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function pa({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ha[n]
    }
  );
}
const fa = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function ga({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: fa[n]
    }
  );
}
const ba = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Ut({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ba[n]
    }
  );
}
const ka = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Wt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ka[n]
    }
  );
}
const xa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Ie({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: xa[n]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function ya({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: va[n]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Na({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: wa[n]
    }
  );
}
const Sa = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Aa({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Sa[n]
    }
  );
}
const Pa = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Ba({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Pa[n]
    }
  );
}
const Ha = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Ma({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ha[n]
    }
  );
}
const Ta = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Vs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ta[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Is({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ca[n]
    }
  );
}
const ja = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Fs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ja[n]
    }
  );
}
const _a = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Ls({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: _a[n]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Ds({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Za[n]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Es({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: $a[n]
    }
  );
}
const Va = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Rs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Va[n]
    }
  );
}
const Ia = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Os({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ia[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function zs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Fa[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function qs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: La[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Gs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Da[n]
    }
  );
}
const Ea = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Ys({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ea[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Oa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ra[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Fe({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: za[n]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Ga({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: qa[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Kt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ya[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Qt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ua[n]
    }
  );
}
const Wa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Ka({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Wa[n]
    }
  );
}
const Qa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Xa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Qa[n]
    }
  );
}
const Ja = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function ei({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: Ja[n]
    }
  );
}
const ti = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function ni({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ti[n]
    }
  );
}
const ai = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Us({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: ai[n]
    }
  );
}
const ii = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Ws({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: ii[n]
    }
  );
}
const ri = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Ks({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ri[n]
    }
  );
}
const si = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Qs({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: si[n]
    }
  );
}
const oi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Xs({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: oi[n]
    }
  );
}
const di = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function Js({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...i,
      children: di[n]
    }
  );
}
const li = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function eo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: li[n]
    }
  );
}
const ci = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function to({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ci[n]
    }
  );
}
const mi = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function no({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: mi[n]
    }
  );
}
const ui = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ao({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ui[n]
    }
  );
}
const hi = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function io({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: hi[n]
    }
  );
}
const pi = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function fi({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: pi[n]
    }
  );
}
const gi = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function ro({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: gi[n]
    }
  );
}
const bi = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function so({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: bi[n]
    }
  );
}
const ki = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function oo({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...i,
      children: ki[n]
    }
  );
}
const lo = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function Te({
  value: e,
  flow: n,
  debt: a,
  mode: i,
  direction: r = "none",
  muted: s = !1,
  unknown: o = !1,
  size: d = "md",
  state: l = "idle",
  disabled: u = !1,
  className: f,
  id: c,
  style: g,
  ref: p,
  ...b
}) {
  const { hidden: x } = ge(), v = x && e !== null && e !== void 0, w = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let k = r;
  r !== "none" && (w || v) && (w && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), k = "none");
  const N = Pe(e, { flow: k === "in" ? "in" : k === "out" ? "out" : n, debt: a, hidden: v, mode: i, texts: ee() }), A = [
    "mds-money",
    `mds-money--${d}`,
    d === "lg" ? "mds-number-lg" : "",
    k === "in" ? "mds-money--in" : "",
    s ? "mds-money--muted" : "",
    o ? "mds-money--unknown" : "",
    u ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return D(() => {
    if (k !== "in" || !p || typeof p == "function") return;
    p.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [k, p]), l === "loading" ? /* @__PURE__ */ t("span", { ref: p, id: c, style: g, className: A, "aria-busy": "true", ...b, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ h("span", { ref: p, id: c, style: g, className: A, ...b, children: [
    /* @__PURE__ */ h("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      N.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: N.debtWord }) : null,
      !v && o ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: m("l.unknown_balance") }) : N.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: ee().missingGlyph }) : /* @__PURE__ */ h(te, { children: [
        /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: N.hidden ? ee().hiddenGlyph : /* @__PURE__ */ h(te, { children: [
          /* @__PURE__ */ h("span", { className: "mds-money-integer", children: [
            N.sign,
            N.int
          ] }),
          N.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: N.frac }) : null
        ] }) }),
        /* @__PURE__ */ t("span", { className: "mds-money-unit", children: N.unit })
      ] })
    ] }, v ? "hidden" : "shown"),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: v || !o ? N.aria : m("l.unknown_balance") })
  ] });
}
const co = [
  "default",
  "signedIn",
  "signedOut",
  "transfer",
  "debtForYou",
  "debtAgainstYou",
  "hidden",
  "missing",
  "loading",
  "disabled",
  "longest",
  "sizes"
];
function xi({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: l, visible: u } = ge(), f = l ? Kn : Un, c = m(l ? "button.showAmounts" : "button.hideAmounts"), g = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      ...d,
      type: "button",
      className: g,
      "aria-label": c,
      disabled: n,
      onClick: () => e?.(!u),
      children: /* @__PURE__ */ t(f, { size: 24 })
    }
  );
}
const mo = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function uo({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: u,
  "aria-label": f,
  ...c
}) {
  const g = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    r ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("label", { ref: u, id: d, style: l, className: g, ...c, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: r,
        onChange: (p) => i?.(p.target.checked),
        "aria-label": f,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(ye, { size: 14 }) }),
    /* @__PURE__ */ h("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const ho = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function po({
  label: e,
  items: n,
  value: a,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: u,
  ...f
}) {
  const c = Oe(), g = [
    "mds-radio",
    r ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: u, id: d, style: l, className: g, ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: n.map((p) => {
      const b = p.value === a;
      return /* @__PURE__ */ h("div", { className: "mds-radio-item", children: [
        /* @__PURE__ */ h("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: c,
              checked: b,
              disabled: r || p.disabled,
              onChange: () => i?.(p.value)
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ h("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: p.label }),
            p.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: p.caption }) : null
          ] })
        ] }),
        b && p.reveal !== void 0 ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", children: p.reveal }) }) : null
      ] }, p.value);
    }) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const fo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function go({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  disabled: r = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    r ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("label", { ref: l, id: o, style: d, className: f, ...u, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: r,
        onChange: (c) => i?.(c.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ h("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(ye, { size: 14 }) }) }) })
  ] });
}
const bo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Xt({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: i,
  disabled: r = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = a.length > 0, c = [
    "mds-search-field",
    r ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: c, ...u, children: [
    /* @__PURE__ */ t(ia, { size: 20 }),
    /* @__PURE__ */ t(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: n,
        value: a,
        disabled: r,
        enterKeyHint: "search",
        onChange: (g) => i?.(g.target.value)
      }
    ),
    f ? /* @__PURE__ */ t(
      vi,
      {
        onClear: () => {
          i?.("");
        }
      }
    ) : null
  ] });
}
function vi({ onClear: e }) {
  const { isPressed: n, pressProps: a } = j({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Me, { size: 20 })
    }
  );
}
const ko = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function yi({
  label: e,
  caption: n,
  value: a = "",
  onChange: i,
  placeholder: r,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const p = Oe(), b = Se(() => `${p}-error`, [p]), x = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { id: u, style: f, className: x, ...g, children: [
    /* @__PURE__ */ h("label", { className: "mds-text-area-label mds-type-label", htmlFor: u ?? p, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: c,
        id: u ?? p,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: r,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? b : void 0,
        enterKeyHint: "enter",
        onChange: (v) => i?.(v.target.value),
        onInput: (v) => {
          const w = v.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ h("span", { id: b, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(it, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: n }) }) : null
  ] });
}
const xo = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], yt = 1632, wi = 1641, Ni = 1643;
function Si(e) {
  let n = "", a = !1;
  for (const r of e) {
    const s = r.codePointAt(0);
    if (s >= yt && s <= wi) {
      const o = String(s - yt);
      n = i(n, o);
      continue;
    }
    if (r >= "0" && r <= "9") {
      n = i(n, r);
      continue;
    }
    if ((s === Ni || r === "." || r === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function i(r, s) {
    return r.includes(".") && r.length - r.indexOf(".") - 1 >= 3 || r === "0" && s === "0" ? r : r === "0" ? s : r + s;
  }
}
function Ai({
  label: e,
  caption: n,
  value: a = "",
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: l,
  style: u,
  ref: f,
  useSystemKeyboard: c = !0,
  allowZero: g = !1,
  ...p
}) {
  const [b, x] = P(!1), v = [
    "mds-amount-field",
    r ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), w = b || a === "" ? a : Pe(a, { mode: "detailed", texts: ee() }).int + Pe(a, { mode: "detailed", texts: ee() }).frac, k = (N) => N === "" || !/^[0.]+$/.test(N) ? !1 : !g, y = (N) => {
    if (N.includes("-") || N.includes("−")) return;
    const A = Si(N);
    k(A) || i?.(A);
  };
  return /* @__PURE__ */ h("div", { id: l, style: u, className: v, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ h("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
        "input",
        {
          ref: f,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            w.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: c ? "decimal" : "none",
          enterKeyHint: "next",
          value: w,
          disabled: r,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => x(!0),
          onBlur: () => x(!1),
          "data-long": w.length > 13 ? "true" : void 0,
          onChange: (N) => y(N.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: ee().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const vo = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], ie = {
  0: "keypad.sr0",
  1: "keypad.sr1",
  2: "keypad.sr2",
  3: "keypad.sr3",
  4: "keypad.sr4",
  5: "keypad.sr5",
  6: "keypad.sr6",
  7: "keypad.sr7",
  8: "keypad.sr8",
  9: "keypad.sr9",
  "000": "keypad.sr000",
  ".": "keypad.srDecimal"
};
function re({ value: e, label: n, style: a, disabled: i, onPress: r }) {
  const { isPressed: s, pressProps: o } = j({ onPress: r, disabled: i }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    i ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      style: a,
      "aria-label": m(n),
      "aria-disabled": i || void 0,
      disabled: i,
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function Pi({ style: e, disabled: n, onPress: a, onLongPress: i }) {
  const { isPressed: r, pressProps: s } = j({ onPress: a, onLongPress: i, disabled: n }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    r ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      style: e,
      "aria-label": m("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t(Oa, { size: 24 })
    }
  );
}
function Bi({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: i = !1,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = e.includes("."), f = u ? (e.split(".")[1] ?? "").length : 0, c = u && f >= 3, g = ["mds-keypad", i ? "mds-keypad--disabled" : "", r].filter(Boolean).join(" "), p = (b) => i || b === "." && u || b !== "." && c;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: g,
      dir: "ltr",
      role: "group",
      "aria-label": m("keypad.srGroup"),
      "data-value": e,
      ...l,
      children: [
        /* @__PURE__ */ t(re, { value: "1", label: ie[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: p("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(re, { value: "2", label: ie[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: p("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(re, { value: "3", label: ie[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: p("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          Pi,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: i,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(re, { value: "4", label: ie[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: p("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(re, { value: "5", label: ie[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: p("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(re, { value: "6", label: ie[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: p("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(re, { value: "7", label: ie[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: p("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(re, { value: "8", label: ie[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: p("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(re, { value: "9", label: ie[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: p("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(re, { value: ".", label: ie["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: p("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(re, { value: "0", label: ie[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: p("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(re, { value: "000", label: ie["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: p("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const yo = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], ke = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function wo({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: i = "idle",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = [
    "mds-movement-type",
    i === "error" ? "mds-movement-type--error" : "",
    r
  ].filter(Boolean).join(" "), f = (c, g) => {
    const p = c === void 0 ? -1 : ke.findIndex((b) => b.value === c);
    return ke[(p + g + ke.length) % ke.length] ?? ke[0];
  };
  return /* @__PURE__ */ h(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: u,
      role: "radiogroup",
      "aria-label": m("movementType.srGroup"),
      "data-value": e ?? "",
      ...l,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: ke.map((c) => /* @__PURE__ */ t(
          Hi,
          {
            segment: c,
            selected: c.value === e,
            disabled: a,
            onChange: n,
            walk: f
          },
          c.value
        )) }),
        i === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function Hi({
  segment: e,
  selected: n,
  disabled: a,
  onChange: i,
  walk: r
}) {
  const { isPressed: s, pressProps: o } = j({ onPress: () => i?.(e.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": m(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (l) => {
        const u = l.key === "ArrowLeft" || l.key === "ArrowDown" ? 1 : l.key === "ArrowRight" || l.key === "ArrowUp" ? -1 : 0;
        if (u === 0) return;
        l.preventDefault();
        const f = r(e.value, u);
        i?.(f.value);
        const c = l.currentTarget.parentElement;
        (c ? Array.from(c.querySelectorAll('[role="radio"]')) : [])[ke.findIndex((p) => p.value === f.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const No = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function oe({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: i = !1,
  density: r = "regular",
  className: s,
  id: o,
  style: d,
  ref: l,
  children: u,
  ...f
}) {
  const { isPressed: c, pressProps: g } = j({ onPress: n, onLongPress: a, disabled: i }), p = [
    "mds-icon-button",
    r === "large" ? "mds-icon-button--large" : "",
    c ? "mds-icon-button--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: o,
      style: d,
      ...f,
      ...g,
      type: "button",
      className: p,
      "aria-label": e,
      disabled: i,
      children: u
    }
  );
}
const So = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function de({
  variant: e = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: i = !1,
  saveState: r = "idle",
  onSaveShown: s,
  leading: o,
  trailing: d,
  onPress: l,
  onLongPress: u,
  disabled: f = !1,
  className: c,
  id: g,
  style: p,
  ref: b,
  children: x,
  ...v
}) {
  const w = r === "sending", k = i || w, { isPressed: y, pressProps: N } = j({
    onPress: l,
    onLongPress: u,
    disabled: f || k
  }), A = zt(k), S = r === "saved", M = _(s);
  D(() => {
    M.current = s;
  }, [s]);
  const B = _({ timer: null, fired: !0 });
  D(() => {
    if (!S || B.current.timer !== null && !B.current.fired) return;
    const Z = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, H = Z ? le.motion["save-hold-reduced"].ms : le.motion["save-hold"].ms, $ = Z ? H : le.motion["check-draw"].ms + H, V = { timer: null, fired: !1 };
    V.timer = window.setTimeout(() => {
      V.fired = !0, B.current = { timer: null, fired: !0 }, M.current?.();
    }, $), B.current = V;
  }, [S]), D(() => {
    r === "failed" && B.current.timer !== null && !B.current.fired && (window.clearTimeout(B.current.timer), B.current = { timer: null, fired: !0 });
  }, [r]);
  const F = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    y ? "mds-button--pressed" : "",
    w ? "mds-button--saving" : "",
    S ? "mds-button--saved" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: b,
      id: g,
      style: p,
      ...v,
      ...N,
      type: "button",
      className: F,
      disabled: f,
      "aria-busy": k || void 0,
      children: [
        A && !w ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : o ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: o }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: x }),
        d ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: d }) : null,
        w && A ? (
          /* ح24: the spinner replaces the LABEL — the label keeps its box
              (hidden) so the width never moves (criterion 1). */
          /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
        ) : null,
        S ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ h(te, { children: [
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(ye, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: m("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const Ao = [
  "default",
  "primary",
  "secondary",
  "text",
  "danger",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "sm",
  "withIcon"
], Ze = /* @__PURE__ */ new Set(), Jt = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Jt.seen = !0;
  },
  !0
);
function X({
  label: e,
  variant: n = "detail",
  size: a = "auto",
  children: i,
  header: r,
  headerActions: s,
  onDismiss: o,
  onClosed: d,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const p = a === "full", b = _(null), x = _(null), [v, w] = P(0), [k, y] = P(!1), [N, A] = P(!1), [S, M] = P(!1), B = _(0), F = _(0), Z = _(0), H = _(null), $ = _(o);
  D(() => {
    $.current = o;
  }, [o]);
  const V = _(d);
  D(() => {
    V.current = d;
  }, [d]);
  const I = ae(() => {
    H.current?.focus?.(), $.current(), V.current?.();
  }, []), U = ae(() => {
    p && (H.current = document.activeElement ?? null);
  }, [p]), [O] = P(() => /* @__PURE__ */ Symbol("sheet")), [pe] = P(() => (Ze.add(O), Ze.size >= 2 ? 2 : 1));
  D(
    () => () => {
      Ze.delete(O);
    },
    [O]
  );
  const W = () => {
    const C = b.current?.querySelector(".mds-sheet-panel");
    return C ? C.getBoundingClientRect().height * 0.3 : 0;
  }, z = ae(() => {
    if (N) return;
    p || (H.current = document.activeElement ?? null), A(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (E) => setTimeout(() => E(performance.now()), 0))(() => {
      const E = b.current?.querySelector(".mds-sheet-panel");
      if (!E) {
        I();
        return;
      }
      const Y = getComputedStyle(E).transitionDuration, K = Y && Y !== "0s" && Y !== "";
      if (E.style.transform = "translateY(100%)", !K) {
        I();
        return;
      }
      const je = String(Y).split(",");
      let Ue = 0;
      for (const _e of je) {
        const We = parseFloat(_e);
        Number.isNaN(We) || (Ue = Math.max(Ue, _e.includes("ms") ? We : We * 1e3));
      }
      let gt = !1;
      const bt = () => {
        gt || (gt = !0, E.removeEventListener("transitionend", kt), clearTimeout(fn), I());
      }, kt = (_e) => {
        _e.target === E && bt();
      }, fn = setTimeout(bt, Math.ceil(Ue * 1.25) + 40);
      E.addEventListener("transitionend", kt);
    });
  }, [N, I, p]), R = _(() => {
  });
  D(() => {
    R.current = z;
  }, [z]);
  const T = (C) => {
    if (!k) return;
    const E = performance.now(), Y = E - Z.current;
    Y > 0 && (B.current = (C.clientY - F.current) / Y), F.current = C.clientY, Z.current = E, w(Math.max(0, C.clientY - q.current));
  }, q = _(0), ce = (C) => {
    const E = C.target, Y = b.current?.querySelector(".mds-sheet-body");
    if (!(Y?.contains(E) && Y && Y.scrollTop > 0)) {
      if (N) {
        const je = b.current?.querySelector(".mds-sheet-panel");
        je && (je.style.transform = v ? `translateY(${v}px)` : ""), A(!1);
      }
      B.current = 0, F.current = C.clientY, Z.current = performance.now(), y(!0), C.currentTarget.setPointerCapture?.(C.pointerId);
    }
  }, be = () => {
    if (!k) return;
    y(!1);
    const C = v > W(), E = B.current > 0.6;
    C || E ? z() : w(0);
  };
  D(() => {
    const C = (E) => {
      if (E.key !== "Escape") return;
      let Y = null;
      for (const K of Ze) Y = K;
      Y === O && z();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [z, O]), D(() => {
    if (!p) return;
    const C = b.current?.querySelector(".mds-sheet-body");
    if (!C) return;
    const E = () => M(C.scrollTop > 0);
    return C.addEventListener("scroll", E, { passive: !0 }), () => C.removeEventListener("scroll", E);
  }, [p]), D(() => {
    if (!p) return;
    U();
    const C = typeof requestAnimationFrame == "function" ? (K) => requestAnimationFrame(() => K()) : (K) => setTimeout(K, 0), E = typeof cancelAnimationFrame == "function" ? (K) => cancelAnimationFrame(K) : (K) => clearTimeout(K), Y = C(() => x.current?.focus());
    return () => E(Y);
  }, []), D(() => {
    if (!p) return;
    const C = b.current;
    if (!C || typeof window > "u" || typeof document > "u" || getComputedStyle(C).position !== "fixed") return;
    const E = [];
    let Y = C.parentElement;
    for (; Y; ) {
      for (const K of Array.from(Y.parentElement?.children ?? []))
        K !== Y && K instanceof HTMLElement && !K.contains(C) && (K.setAttribute("inert", ""), E.push(K));
      Y = Y.parentElement;
    }
    return () => {
      for (const K of E) K.removeAttribute("inert");
    };
  }, []);
  const he = _(null), L = _(0), ne = _(0);
  D(() => {
    if (L.current = performance.now(), typeof document > "u") return;
    const C = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", E = parseFloat(C);
    ne.current = Number.isNaN(E) ? 0 : C.includes("ms") ? E : E * 1e3;
  }, []);
  const me = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    p ? "mds-sheet--size-full" : "",
    pe === 2 ? "mds-sheet--stacked" : "",
    k ? "mds-sheet--dragging" : "",
    N ? "mds-sheet--closing" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: (C) => {
        b.current = C, C && (C.close = () => R.current()), typeof c == "function" ? c(C) : c && (c.current = C);
      },
      id: u,
      style: f,
      className: me,
      "data-ds-sheet-level": String(pe),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...g,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (C) => {
              he.current = C.pointerId;
            },
            onPointerUp: (C) => {
              he.current === C.pointerId && (he.current = null, !(performance.now() - L.current < ne.current) && z());
            },
            onPointerCancel: () => {
              he.current = null;
            },
            onClick: () => {
              Jt.seen || performance.now() - L.current < ne.current || z();
            }
          }
        ),
        /* @__PURE__ */ h(
          "div",
          {
            className: "mds-sheet-panel",
            style: v ? { transform: `translateY(${v}px)` } : void 0,
            children: [
              p ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ h("header", { className: S ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ h(de, { variant: "text", className: "mds-sheet-back", onPress: z, children: [
                    /* @__PURE__ */ t(Gt, {}),
                    m("a.back")
                  ] }),
                  /* @__PURE__ */ t(
                    "h2",
                    {
                      ref: x,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      tabIndex: -1,
                      children: e
                    }
                  )
                ] })
              ) : /* @__PURE__ */ h(te, { children: [
                /* @__PURE__ */ h(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (C) => {
                      q.current = C.clientY - v, ce(C);
                    },
                    onPointerMove: T,
                    onPointerUp: be,
                    onPointerCancel: be,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ t("header", { className: "mds-sheet-header", children: r !== void 0 ? r : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                    ]
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(oe, { label: e, onPress: z, children: /* @__PURE__ */ t(ta, {}) }) }),
                s ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: s }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: i })
            ]
          }
        )
      ]
    }
  );
}
const Po = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Mi = He("motion.response-max-ms");
function Ti({
  label: e,
  value: n,
  onChange: a,
  min: i,
  max: r,
  step: s = 1,
  fractional: o = !1,
  unit: d,
  disabled: l = !1,
  className: u,
  id: f,
  style: c,
  ref: g,
  ...p
}) {
  const b = i ?? (o ? 1 : 0), x = n ?? b, v = l || (o ? x - 1 < b : x <= b), w = l || r !== void 0 && x >= r, k = () => String(o ? parseFloat(x.toFixed(3)) : x), [y, N] = P(!1), [A, S] = P(null), M = (W) => {
    const z = A ?? String(parseFloat(x.toFixed(3)));
    let R;
    if (W === "backspace")
      R = z.slice(0, -1);
    else {
      R = z + W;
      const q = R.split(".");
      if (q.length > 2 || q[1] !== void 0 && q[1].length > 3) return;
    }
    S(R);
    const T = Number.parseFloat(R);
    Number.isFinite(T) && (T < b || r !== void 0 && T > r || a?.(parseFloat(T.toFixed(3))));
  }, [B, F] = P(null), Z = B ?? String(x), H = _(null), $ = _(() => {
  }), V = _(n), I = ae(() => {
    H.current !== null && (clearInterval(H.current), H.current = null);
  }, []), U = ae(
    (W) => {
      F(null);
      const z = V.current ?? b, R = o ? z + W : z + W * s;
      R < b || r !== void 0 && R > r || a?.(Number.isInteger(R) ? R : Number(R.toFixed(3)));
    },
    [b, r, s, a, o]
  );
  D(() => {
    $.current = U, V.current = n;
  });
  const O = ae((W) => {
    I(), $.current(W), H.current = setInterval(() => $.current(W), Mi);
  }, [I]);
  D(() => I, [I]);
  const pe = ["mds-quantity-stepper", l ? "mds-quantity-stepper--disabled" : "", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: g,
      id: f,
      style: c,
      className: pe,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": x,
      ...p,
      children: [
        /* @__PURE__ */ t(
          wt,
          {
            icon: /* @__PURE__ */ t(Ga, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: v,
            step: () => U(-1),
            startRepeat: () => O(-1),
            stopRepeat: I
          }
        ),
        o ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ h("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: l,
                "aria-label": d ? `${e} ${k()} ${d}` : `${e} ${k()}`,
                "data-ds-check": "quantity-value",
                onClick: () => N(!0),
                children: k()
              }
            ),
            d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
          ] })
        ) : /* @__PURE__ */ h(te, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: Z,
              disabled: l,
              onFocus: () => F(String(x)),
              onChange: (W) => {
                const z = W.currentTarget.value;
                F(z);
                const R = Number.parseInt(z, 10);
                Number.isFinite(R) && R >= b && (r === void 0 || R <= r) && a?.(R);
              },
              onBlur: () => {
                const W = Number.parseInt(B ?? "", 10), z = Number.isFinite(W) ? Math.min(Math.max(W, b), r ?? Number.MAX_SAFE_INTEGER) : x, R = Math.round(z / s) * s, T = Math.min(Math.max(R, b), r ?? Number.MAX_SAFE_INTEGER);
                T !== x && a?.(T), F(null);
              }
            }
          ),
          d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
        ] }),
        /* @__PURE__ */ t(
          wt,
          {
            icon: /* @__PURE__ */ t(Fe, { size: 20 }),
            name: m("quantity.increase"),
            disabled: w,
            step: () => U(1),
            startRepeat: () => O(1),
            stopRepeat: I
          }
        ),
        o && y ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            X,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                N(!1), S(null);
              },
              children: /* @__PURE__ */ t(
                Bi,
                {
                  value: A ?? String(parseFloat(x.toFixed(3))),
                  onChange: M,
                  onLongPress: () => {
                    S(null), a?.(b);
                  }
                }
              )
            }
          )
        ) : null
      ]
    }
  );
}
function wt({
  icon: e,
  name: n,
  disabled: a,
  step: i,
  startRepeat: r,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = j({
    onPress: i,
    onLongPress: r,
    disabled: a
  }), l = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (u) => {
        (u.key === " " || u.key === "Enter") && !u.repeat && (u.preventDefault(), r());
      },
      onKeyUp: (u) => {
        (u.key === " " || u.key === "Enter") && s();
      },
      ...d,
      onPointerUp: (u) => {
        s(), d.onPointerUp(u);
      },
      onPointerCancel: (u) => {
        s(), d.onPointerCancel(u);
      },
      children: e
    }
  );
}
const Bo = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Ci = {
  1: "month.1",
  2: "month.2",
  3: "month.3",
  4: "month.4",
  5: "month.5",
  6: "month.6",
  7: "month.7",
  8: "month.8",
  9: "month.9",
  10: "month.10",
  11: "month.11",
  12: "month.12"
};
function ue(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r)) && !(i < 1 || i > 12 || a < 1 || a > ut(r, i)))
    return { year: r, month: i, day: a };
}
function ut(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Q(e) {
  return `${Be(e.day)}/${Be(e.month)}/${e.year}`;
}
function J(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function xe(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function se(e) {
  const n = ue(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Be(e) {
  return e < 10 ? `0${e}` : String(e);
}
function ji(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function en(e, n) {
  const a = (ji(e) - n + 7) % 7;
  return xe(J(e) - a);
}
function tn(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function _i(e) {
  return { year: e.year, month: e.month, day: ut(e.year, e.month) };
}
function qe(e, n) {
  const a = ue(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Q(en(a, n)) };
  if (e.size === "month")
    return { ...e, start: Q(tn(a)) };
  if (e.size === "custom") {
    const i = ue(e.end ?? e.start) ?? a, [r, s] = J(a) <= J(i) ? [a, i] : [i, a];
    return { size: "custom", start: Q(r), end: Q(s) };
  }
  return { ...e, start: Q(a) };
}
function Le(e) {
  const n = ue(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? xe(J(n) + 6) : e.size === "month" ? _i(n) : ue(e.end ?? e.start) ?? n : Ce();
}
function Nt(e, n, a) {
  const i = qe(e, n), r = ue(i.start);
  if (!r) return i;
  if (i.size === "month") {
    const s = r.month + a, o = s < 1 ? { year: r.year - 1, month: 12, day: 1 } : s > 12 ? { year: r.year + 1, month: 1, day: 1 } : { year: r.year, month: s, day: 1 };
    return { size: "month", start: Q(o) };
  }
  if (i.size === "week")
    return { size: "week", start: Q(xe(J(r) + a * 7)) };
  if (i.size === "custom") {
    const s = J(Le(i)) - J(r) + 1, o = a * s;
    return {
      size: "custom",
      start: Q(xe(J(r) + o)),
      end: Q(xe(J(Le(i)) + o))
    };
  }
  return { size: "day", start: Q(xe(J(r) + a)) };
}
function Zi(e, n, a) {
  return e === "month" ? { size: "month", start: Q(tn(a)) } : e === "week" ? { size: "week", start: Q(en(a, n)) } : { size: "day", start: Q(a) };
}
function $i(e, n) {
  return se(e.start) === se(n.start) && e.size === n.size;
}
function Ce() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function De(e) {
  return m(Ci[e]);
}
function Ee(e) {
  return `${e.day} ${De(e.month)}`;
}
function nn(e, n, a = Ce()) {
  const i = qe(e, n), r = ue(i.start);
  if (!r) return { text: "", spoken: "" };
  const s = Le(i);
  return i.size === "month" ? {
    text: `${Be(r.month)}/${r.year}`,
    spoken: `${De(r.month)} ${r.year}`
  } : i.size === "week" ? {
    text: `${St(r)} – ${St(s)}`,
    spoken: `${Ee(r)} ${m("period.spokenTo")} ${At(s, r)}`
  } : i.size === "custom" ? {
    text: `${Q(r)} – ${Q(s)}`,
    spoken: `${Ee(r)} ${m("period.spokenTo")} ${At(s, r)}`
  } : {
    text: J(r) === J(a) ? m("dateWord.today") : Q(r),
    spoken: `${r.day} ${De(r.month)} ${r.year}`
  };
}
function St(e) {
  return `${Be(e.day)}/${Be(e.month)}`;
}
function At(e, n) {
  return e.year !== n.year ? `${Ee(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${Ee(e)} ${e.year}` : `${e.day} ${De(e.month)} ${e.year}`;
}
const rt = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], an = {
  1: "month.1",
  2: "month.2",
  3: "month.3",
  4: "month.4",
  5: "month.5",
  6: "month.6",
  7: "month.7",
  8: "month.8",
  9: "month.9",
  10: "month.10",
  11: "month.11",
  12: "month.12"
};
function Vi({
  month: e,
  value: n,
  items: a,
  min: i,
  max: r,
  weekStart: s = 0,
  mode: o = "single",
  onChange: d,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const p = Ce(), b = Se(() => {
    const S = e.split("/");
    if (S.length === 2) {
      const M = Number.parseInt(S[1], 10), B = Number.parseInt(S[0], 10);
      if (Number.isFinite(M) && Number.isFinite(B) && B >= 1 && B <= 12)
        return { year: M, month: B };
    }
    return { year: p.year, month: p.month };
  }, [e, p.year, p.month]), x = Se(
    () => Fi(b.year, b.month, s),
    [b.year, b.month, s]
  ), v = o === "single" && typeof n == "string" ? n : void 0, w = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, k = x.flat().find((S) => S !== null)?.date, y = ["mds-month-grid", `mds-month-grid--${o}`, l].filter(Boolean).join(" "), N = m("month.srGrid", { month: m(an[b.month]), year: b.year }), A = (S) => {
    if (o === "single") {
      d?.(S.date);
      return;
    }
    if (o === "range") {
      if (w === void 0 || w.start === void 0 || w.end !== void 0) {
        d?.({ start: S.date });
        return;
      }
      if (se(S.date) <= se(w.start)) {
        d?.({ start: S.date });
        return;
      }
      d?.({ start: w.start, end: S.date });
    }
  };
  return /* @__PURE__ */ h(
    "div",
    {
      ref: c,
      id: u,
      style: f,
      className: y,
      role: "grid",
      "aria-label": N,
      "data-month": `${String(b.month).padStart(2, "0")}/${b.year}`,
      onKeyDown: o === "view" ? void 0 : (S) => Ei(S),
      ...g,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: rt.map((S, M) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m(rt[(M + s) % 7]) }, M)) }),
        x.map((S, M) => /* @__PURE__ */ t("div", { className: "mds-month-week", role: "row", children: S.map((B, F) => {
          if (!B)
            return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, F);
          const Z = B.date === k;
          return /* @__PURE__ */ t(
            Ii,
            {
              day: B,
              selected: v === B.date,
              rangeStart: w?.start === B.date,
              rangeEnd: w?.end === B.date,
              inRange: w?.start !== void 0 && w?.end !== void 0 && se(w.start) <= se(B.date) && se(B.date) <= se(w.end),
              count: a?.[B.date] ?? 0,
              disabled: i !== void 0 && se(B.date) < se(i) || r !== void 0 && se(B.date) > se(r),
              focusable: Z,
              mode: o,
              isToday: J(B) === J(p),
              onPick: A
            },
            B.date
          );
        }) }, M))
      ]
    }
  );
}
function Ii({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: i,
  inRange: r,
  count: s,
  disabled: o,
  focusable: d,
  mode: l,
  isToday: u,
  onPick: f
}) {
  const c = l !== "view" && !o, { isPressed: g, pressProps: p } = j({
    onPress: () => f(e),
    disabled: !c
  }), b = Li(e, u, s), x = [
    "mds-month-cell-button",
    n || a || i ? "mds-month-cell-button--selected" : "",
    r ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    i ? "mds-month-cell-button--range-end" : "",
    u ? "mds-month-cell-button--today" : "",
    g ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), v = /* @__PURE__ */ h("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
  ] }), w = /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || i || r ? !0 : void 0, children: l === "view" ? /* @__PURE__ */ h("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    w,
    v
  ] }) : /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: x,
      "aria-label": b,
      disabled: o,
      tabIndex: d ? 0 : -1,
      "data-day": e.date,
      ...c ? p : {},
      children: [
        w,
        v
      ]
    }
  ) });
}
function Fi(e, n, a) {
  const i = ut(e, n), r = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < r; d += 1) s.push(null);
  for (let d = 1; d <= i; d += 1)
    s.push({ year: e, month: n, day: d, date: Q({ year: e, month: n, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const o = [];
  for (let d = 0; d < s.length; d += 7) o.push(s.slice(d, d + 7));
  return o;
}
function Li(e, n, a) {
  let i = m("month.srCell", {
    day: e.day,
    month: m(an[e.month]),
    weekday: m(rt[Di(e)])
  });
  return n && (i = m("month.srCellToday", { name: i, today: m("dateWord.today") })), a > 0 && (i = m("month.srCellCount", { name: i, counted: Et(a, Dt.dayItems) })), i;
}
function Di(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Ei(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Ri(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const i = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, r = Q(xe(J(a) + i)), s = e.currentTarget.querySelector(`button[data-day="${r}"]`);
  s && !s.disabled && s.focus();
}
function Ri(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r)))
    return { year: r, month: i, day: a };
}
const Ho = [
  "default",
  "month-data",
  "today-ring",
  "items-dots",
  "day-disabled",
  "range-start",
  "range-growing",
  "range-complete",
  "view-mode",
  "month-swap"
];
function Ge({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: i,
  onSaveShown: r,
  disabled: s = !1,
  caption: o,
  onRetry: d,
  leading: l = !0,
  trailing: u,
  className: f,
  id: c,
  style: g,
  ref: p,
  ...b
}) {
  const x = Cn(), v = x.keyboardHeight > 0 ? {
    bottom: `calc(${x.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, w = ["mds-action-bar", l ? "mds-action-bar--more" : "", f].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: p,
      id: c,
      style: { ...v, ...g },
      className: w,
      role: "group",
      "aria-label": e,
      ...b,
      children: [
        o ? /* @__PURE__ */ t(de, { variant: "text", onPress: d, className: "mds-action-bar-secondary", children: o }) : null,
        /* @__PURE__ */ t(
          de,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: i,
            onSaveShown: r,
            disabled: s,
            leading: u,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Mo = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function ht({
  leading: e,
  value: n,
  onChange: a,
  disabled: i = !1,
  label: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  let f = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), f = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      ...u,
      children: f.map((c) => /* @__PURE__ */ t(
        Oi,
        {
          segment: c,
          selected: c.value === n,
          disabled: i || c.disabled === !0,
          onChange: a
        },
        c.value
      ))
    }
  );
}
function Oi({
  segment: e,
  selected: n,
  disabled: a,
  onChange: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: () => i(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    r ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const To = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], rn = ["day", "week", "month"];
function zi({
  value: e,
  items: n = rn,
  max: a,
  weekStart: i = 0,
  onChange: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const [f, c] = P(!1), g = qe(e, i), p = Ce(), b = nn(g, i, p), x = Nt(g, i, 1), v = ue(a), w = v !== void 0 && J(Le(x)) > J(v), k = g.size === "day" || g.size === "week" || g.size === "month" ? Zi(g.size, i, p) : void 0, y = k !== void 0 && !$i(g, k), N = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: N, "data-size": g.size, ...u, children: [
    /* @__PURE__ */ t(
      oe,
      {
        label: m(Pt(g.size, -1)),
        onPress: () => r?.(Nt(g, i, -1)),
        children: /* @__PURE__ */ t(Gt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(Gi, { text: b.text }) : /* @__PURE__ */ t(
      qi,
      {
        name: m("period.srName", { spoken: b.spoken }),
        text: b.text,
        onOpen: () => c(!0)
      }
    ),
    /* @__PURE__ */ t(
      oe,
      {
        label: m(Pt(g.size, 1)),
        onPress: () => r?.(x),
        disabled: w,
        children: /* @__PURE__ */ t(lt, { size: 24 })
      }
    ),
    y && k ? /* @__PURE__ */ t(
      de,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => r?.(k),
        children: m(Ki(g.size))
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: b.spoken }),
    f && n.length > 1 ? /* @__PURE__ */ t(
      Yi,
      {
        value: g,
        items: n,
        weekStart: i,
        onResize: (A) => {
          r?.(A), c(!1);
        },
        onDismiss: () => c(!1)
      }
    ) : null
  ] });
}
function qi({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    i ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("button", { type: "button", className: s, "aria-label": e, ...r, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ t(ct, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Gi({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Yi({
  value: e,
  items: n,
  weekStart: a,
  onResize: i,
  onDismiss: r
}) {
  const [s, o] = P(!1), d = rn.filter((l) => n.includes(l)).map((l) => ({
    value: l,
    label: m(Wi(l))
  }));
  return /* @__PURE__ */ h(X, { label: m("period.sheetTitle"), onDismiss: r, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      ht,
      {
        label: m("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (l) => {
          i(qe({ size: l, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(Ui, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ t(Ge, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Ui({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: i } = j({ onPress: n }), r = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: r, "aria-pressed": e, ...i, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function Wi(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function Pt(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Ki(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Co = [
  "default",
  "month-current",
  "stepped-back",
  "week-past",
  "day-today",
  "sheet-open",
  "custom-armed",
  "next-disabled",
  "month-only"
];
function sn({ label: e, value: n, min: a, max: i, onChange: r, onDismiss: s }) {
  const [o, d] = P(() => {
    const u = ue(n) ?? Ce();
    return { size: "month", start: `01/${String(u.month).padStart(2, "0")}/${u.year}` };
  }), l = o.start.slice(3);
  return /* @__PURE__ */ h(X, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(zi, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ t(
      Vi,
      {
        className: "mds-date-sheet-grid",
        month: l,
        mode: "single",
        weekStart: 0,
        value: Qi(n, l) ? n : void 0,
        min: a,
        max: i,
        onChange: (u) => typeof u == "string" && r?.(u)
      },
      l
    )
  ] });
}
function Qi(e, n) {
  const a = ue(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function jo({
  label: e,
  value: n,
  min: a,
  max: i,
  onChange: r,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const [p, b] = P(!1), x = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), v = n !== void 0 ? nn({ size: "day", start: n }, 0).spoken : void 0, w = v !== void 0 ? m("datePicker.srName", { label: e, date: v }) : e;
  return /* @__PURE__ */ h("span", { ref: c, id: u, style: f, className: x, ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Xi,
      {
        name: w,
        text: n,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => r?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: m("dateQuick.choose") }) : null,
    p ? /* @__PURE__ */ t(
      sn,
      {
        label: e,
        value: n,
        min: a,
        max: i,
        onChange: (k) => {
          r?.(k), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Xi({
  name: e,
  text: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: u } = j({ onPress: r, disabled: a }), f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    i ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": e,
        disabled: a,
        ...u,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(Kt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ t(oe, { label: m("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
const _o = [
  "default",
  "empty",
  "chosen",
  "optional-clear",
  "sheet-open",
  "month-stepped",
  "day-disabled",
  "error",
  "disabled"
];
function Qe(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r) ? Number.NaN : r * 1e4 + i * 100 + a;
}
function Zo({
  label: e,
  value: n,
  items: a,
  min: i,
  max: r,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const [p, b] = P(!1), x = a.some((y) => y.value === n), v = n !== void 0 && !x ? n : void 0, w = (y) => {
    const N = Qe(y), A = Qe(i), S = Qe(r);
    return !!(Number.isFinite(N) && Number.isFinite(A) && N < A || Number.isFinite(N) && Number.isFinite(S) && N > S);
  }, k = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: c,
      id: u,
      style: f,
      className: k,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      ...g,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-date-quick-row", children: [
          a.map((y) => /* @__PURE__ */ t(
            Ji,
            {
              item: y,
              selected: y.value === n,
              disabled: o || w(y.value),
              onChange: s
            },
            y.value
          )),
          /* @__PURE__ */ t(
            er,
            {
              customDate: v,
              disabled: o,
              onChange: s,
              onOpenSheet: () => b(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        p ? /* @__PURE__ */ t(
          sn,
          {
            label: m("dateQuick.other"),
            value: v,
            min: i,
            max: r,
            onChange: (y) => {
              s?.(y), b(!1);
            },
            onDismiss: () => b(!1)
          }
        ) : null
      ]
    }
  );
}
function Ji({
  item: e,
  selected: n,
  disabled: a,
  onChange: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: () => i?.(e.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": m("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function er({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: i
}) {
  const r = e !== void 0, { isPressed: s, pressProps: o } = j({
    onPress: () => r ? a?.(e) : i(),
    disabled: n
  }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    r ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": r,
      "aria-label": r ? e : m("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: r ? /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ h(te, { children: [
        /* @__PURE__ */ t(Kt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const $o = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function tr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function on(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), i = n % 60, r = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${tr(i)}`;
  return {
    text: `${o} ${m(r ? "time.am" : "time.pm")}`,
    spoken: `${o} ${m(r ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Bt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Vo({
  label: e,
  value: n,
  step: a = 15,
  min: i,
  max: r,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const [p, b] = P(!1), x = n !== void 0 ? on(n) : void 0, v = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: c, id: u, style: f, className: v, ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      nr,
      {
        label: e,
        formatted: x,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: m("timePicker.choose") }) : null,
    p ? /* @__PURE__ */ t(
      ar,
      {
        label: e,
        value: n,
        step: a,
        min: i,
        max: r,
        onApply: (w) => {
          s?.(w), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function nr({
  label: e,
  formatted: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = j({ onPress: r, disabled: a }), u = n ? m("timePicker.srName", { label: e, time: n.spoken }) : e, f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    i ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(Qt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(oe, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function ar({
  label: e,
  value: n,
  step: a,
  min: i,
  max: r,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = P(n), [u, f] = P(n !== void 0 && n >= 720 ? "pm" : "am"), c = d !== void 0 ? on(d) : void 0, g = u === "am", p = ir(a), b = (k) => (i === void 0 || k >= i) && (r === void 0 || k <= r), x = (k) => p.some((y) => b(Xe(k, y, g))), v = (k) => Bt.some((y) => b(Xe(y, k, g))), w = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ h(X, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: c ? c.text : m("money.missing") }) }),
    /* @__PURE__ */ t(
      ht,
      {
        label: m("time.periodGroup"),
        leading: [
          { value: "am", label: m("time.am") },
          { value: "pm", label: m("time.pm") }
        ],
        value: u,
        onChange: (k) => {
          if (f(k === "pm" ? "pm" : "am"), d === void 0) return;
          const y = Math.floor(d / 60), N = y % 12 === 0 ? 12 : y % 12, A = k === "pm" ? 12 : 0, S = N % 12 + A;
          l(S * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      Ht,
      {
        title: m("time.hour"),
        options: Bt.map((k) => ({
          value: String(k),
          label: String(k),
          disabled: !x(k)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (k) => {
          const y = Number.parseInt(k, 10), N = d === void 0 ? 0 : d % 60;
          l(Xe(y, N, g));
        }
      }
    ),
    /* @__PURE__ */ t(
      Ht,
      {
        title: m("time.minutes"),
        options: p.map((k) => ({
          value: String(k),
          label: k < 10 ? `0${k}` : String(k),
          disabled: !v(k)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (k) => {
          const y = Number.parseInt(k, 10), N = d === void 0 ? 12 : Math.floor(d / 60);
          l(N * 60 + y);
        }
      }
    ),
    /* @__PURE__ */ t(Ge, { label: m("timePicker.apply"), onPress: w, disabled: d === void 0, leading: !0 })
  ] });
}
function Xe(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function ir(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, i) => i * n);
}
function Ht({
  title: e,
  options: n,
  selected: a,
  onChange: i
}) {
  return /* @__PURE__ */ h("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((r) => /* @__PURE__ */ t(
      rr,
      {
        option: r,
        selected: r.value === a,
        onChange: i
      },
      r.value
    )) })
  ] });
}
function rr({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: () => a(e.value), disabled: e.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const Io = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function sr(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function or(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function st(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), i = n % 60, r = [];
  return a > 0 && r.push(sr(a)), i === 30 && a > 0 ? r.push(m("duration.half")) : i > 0 && r.push(`${a > 0 ? m("duration.and") : ""}${or(i)}`), r.join(" ");
}
const dr = [15, 30, 45, 60, 90, 120, 180, 240];
function Fo({
  label: e,
  value: n,
  min: a = 15,
  max: i = 720,
  step: r = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: l,
  style: u,
  ref: f,
  ...c
}) {
  const [g, p] = P(!1), b = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: f, id: l, style: u, className: b, ...c, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      lr,
      {
        label: e,
        text: n !== void 0 ? st(n) : void 0,
        disabled: o,
        onOpen: () => p(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ t(
      cr,
      {
        label: e,
        value: n,
        min: a,
        max: i,
        step: r,
        onApply: (x) => {
          s?.(x), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function lr({
  label: e,
  text: n,
  disabled: a,
  onOpen: i,
  hasValue: r,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = j({ onPress: i, disabled: a }), l = n ? m("durationPicker.srName", { label: e, duration: n }) : e, u = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: u,
        "aria-label": l,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    r ? /* @__PURE__ */ t(oe, { label: m("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function cr({
  label: e,
  value: n,
  min: a,
  max: i,
  step: r,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = P(n), u = d !== void 0 ? st(d) : void 0;
  return /* @__PURE__ */ h(X, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: u ?? m("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: dr.map((f) => /* @__PURE__ */ t(
      mr,
      {
        label: st(f),
        selected: d === f,
        onChange: () => l(f)
      },
      f
    )) }),
    /* @__PURE__ */ h("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ t(
        Ti,
        {
          label: m("duration.other"),
          value: d,
          min: a,
          max: i,
          step: r,
          onChange: (f) => l(Math.min(Math.max(f, a), i))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: u ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: u ?? "" })
    ] }),
    /* @__PURE__ */ t(
      Ge,
      {
        label: m("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function mr({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": n,
      "aria-label": e,
      "data-ds-exempt": "",
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const Lo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function dn({
  label: e,
  trailing: n,
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ h(
    "div",
    {
      ref: s,
      id: i,
      style: r,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...o,
      children: [
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        n ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const Do = ["default", "withAction"], ur = {
  done: Aa,
  waiting: Ba
};
function hr(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Ye({
  size: e = "md",
  variant: n = "surface",
  value: a,
  tone: i,
  children: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = i === "done" || i === "waiting" ? ur[i] : null, c = r ? void 0 : a ? hr(a) : void 0, g = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: l, id: o, style: d, className: g, "aria-hidden": "true", ...u, children: [
    r ?? (c ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: c }) : null),
    f ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(f, { size: 14 }) }) : null
  ] });
}
const Eo = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function Mt(e) {
  return e != null && typeof e != "string";
}
function pt({
  leading: e,
  tone: n,
  label: a,
  caption: i,
  value: r,
  trailing: s,
  onPress: o,
  landed: d = !1,
  disabled: l = !1,
  className: u,
  id: f,
  style: c,
  ref: g,
  ...p
}) {
  const { isPressed: b, pressProps: x } = j({ onPress: () => o?.(), disabled: l }), v = o !== void 0, w = [
    "mds-object-row",
    Mt(e) ? "mds-object-row--icon" : "",
    b ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    l ? "mds-object-row--disabled" : "",
    v ? "" : "mds-object-row--passive",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    v ? "button" : "div",
    {
      ref: g,
      id: f,
      style: c,
      type: v ? "button" : void 0,
      className: w,
      disabled: v ? l : void 0,
      ...v ? x : {},
      ...p,
      children: [
        Mt(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ t(
          Ye,
          {
            size: "md",
            tone: n,
            value: typeof e == "string" ? e : typeof a == "string" ? a : void 0
          }
        ),
        /* @__PURE__ */ h("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          i ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: i }) : null
        ] }),
        r !== void 0 || s ? /* @__PURE__ */ h("span", { className: "mds-object-row-end", children: [
          r !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof r == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: r }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            r
          ) }) : null,
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] }) : null
      ]
    }
  );
}
const Ro = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function G({
  variant: e,
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: r,
      id: a,
      style: i,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      ...s
    }
  );
}
const Oo = ["body", "caption", "hero", "mark"], pr = [0, 1, 2];
function zo({
  label: e,
  value: n,
  items: a = [],
  mode: i = "client",
  loading: r = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const [p, b] = P(!1), x = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), v = n !== void 0 ? m("party.srName", { label: e, name: n.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ h("span", { ref: c, id: u, style: f, className: x, ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      fr,
      {
        name: v,
        party: n,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: m("party.choose") }) : null,
    p ? /* @__PURE__ */ t(
      gr,
      {
        label: e,
        value: n,
        items: a,
        mode: i,
        loading: r,
        onPick: (w) => {
          s?.(w), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function fr({
  name: e,
  party: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = j({ onPress: r, disabled: a }), u = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    i ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: u,
        "aria-label": e,
        disabled: a,
        ...l,
        children: n ? /* @__PURE__ */ h(te, { children: [
          /* @__PURE__ */ t(Ye, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(oe, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function gr({
  label: e,
  value: n,
  items: a,
  mode: i,
  loading: r,
  onPick: s,
  onDismiss: o
}) {
  const [d, l] = P(""), u = _(null);
  D(() => {
    u.current?.querySelector("input")?.focus();
  }, []);
  const f = d.trim().toLowerCase(), c = f ? a.filter((x) => x.label.toLowerCase().includes(f)) : a, g = f && a.some((x) => x.label.trim().toLowerCase() === f), p = d.trim(), b = p !== "" && !g;
  return /* @__PURE__ */ t(X, { label: e, onDismiss: o, children: /* @__PURE__ */ h("div", { ref: u, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Xt,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: d,
        onChange: l
      }
    ),
    r ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: pr.map((x) => /* @__PURE__ */ h("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(G, { variant: "mark" }),
      /* @__PURE__ */ h("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(G, { variant: "body" }),
        /* @__PURE__ */ t(G, { variant: "caption" })
      ] })
    ] }, x)) }) : c.length === 0 && !b ? a.length === 0 ? /* @__PURE__ */ t(dn, { label: m("party.empty") }) : null : /* @__PURE__ */ h("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      b ? /* @__PURE__ */ t(
        kr,
        {
          name: p,
          role: i,
          onPick: () => s({ value: p, label: p })
        }
      ) : null,
      c.map((x) => /* @__PURE__ */ t(
        br,
        {
          party: x,
          selected: n?.value === x.value,
          onPick: () => s(x)
        },
        x.value
      ))
    ] })
  ] }) });
}
function br({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-party-row",
    i ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    pt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(Te, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(ye, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...r
    }
  ) });
}
function kr({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-party-add",
    i ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = m("party.add", { name: e, role: m(o) }), l = m("party.srAdd", { name: e, role: m(o) });
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l,
      ...r,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const qo = [
  "default",
  "empty",
  "chosen",
  "sheet-open",
  "search-filtering",
  "add-row",
  "row-selected",
  "list-empty",
  "loading",
  "error",
  "disabled"
];
function Go({
  label: e,
  items: n,
  value: a,
  direction: i = "out",
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: l,
  style: u,
  ref: f,
  ...c
}) {
  const [g, p] = P(!1), b = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: f, id: l, style: u, className: b, "data-count": n.length, ...c, children: [
    n.length === 1 ? /* @__PURE__ */ t(xr, { fund: n[0], direction: i, disabled: s, onOpen: () => p(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      vr,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: r
      }
    ) : /* @__PURE__ */ t(te, { children: /* @__PURE__ */ t(
      wr,
      {
        label: e,
        fund: n.find((x) => x.value === a),
        disabled: s,
        onOpen: () => p(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Nr,
      {
        label: e,
        items: n,
        value: a,
        onPick: (x) => {
          r?.(x), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function xr({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: i, disabled: a }), o = [
    "mds-fund-single",
    r ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: m(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function vr({
  label: e,
  items: n,
  value: a,
  disabled: i,
  onChange: r
}) {
  const { hidden: s } = ge();
  return /* @__PURE__ */ h("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((o) => /* @__PURE__ */ t(
      yr,
      {
        fund: o,
        selected: o.value === a,
        hidden: s,
        disabled: i,
        onChange: () => r?.(o.value)
      },
      o.value
    )) })
  ] });
}
function yr({
  fund: e,
  selected: n,
  hidden: a,
  disabled: i,
  onChange: r
}) {
  const { isPressed: s, pressProps: o } = j({ onPress: r, disabled: i || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let l = e.label;
  if (e.balance !== void 0) {
    const u = Pe(e.balance, { hidden: a, texts: ee() });
    l = m("fund.srChip", { name: l, balance: u.aria });
  }
  return e.disabled && (l = m("fund.srChipDisabled", { name: l })), /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": l,
      disabled: i || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(Te, { value: e.balance }) }) : null
      ]
    }
  );
}
function wr({
  label: e,
  fund: n,
  disabled: a,
  onOpen: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: i, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    r ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ h(te, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Nr({
  label: e,
  items: n,
  value: a,
  onPick: i,
  onDismiss: r
}) {
  return /* @__PURE__ */ t(X, { label: e, onDismiss: r, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ t(
      pt,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(Te, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(ye, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => i(s.value)
      },
      s.value
    );
  }) }) });
}
const Yo = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function ft({
  label: e,
  caption: n,
  value: a,
  onPress: i,
  onDismiss: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = _(null);
  return D(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...u,
      children: /* @__PURE__ */ h(
        X,
        {
          label: e,
          onDismiss: r,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ h("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(Ma, {}) }),
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ h("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                de,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: r,
                  children: m("button.back")
                }
              ),
              /* @__PURE__ */ t(de, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: i, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const Uo = [
  "default",
  "focused",
  "pressed"
], Sr = {
  done: Yt,
  waiting: ma,
  problem: mt,
  info: pa
}, Ar = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Pr({
  tone: e,
  label: n,
  icon: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = e === "neutral" ? null : Sr[e], u = a !== void 0 ? a : l ? /* @__PURE__ */ t(l, { size: 14 }) : null, f = ["mds-status-badge", `mds-status-badge--${e}`, i].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: o, id: r, style: s, className: f, ...d, children: /* @__PURE__ */ h("span", { className: "mds-status-badge-content", children: [
    u,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? m(Ar[e]) })
  ] }, e) });
}
const Wo = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Br = 5 * 1024 * 1024, Hr = "image/jpeg,image/png,image/webp", Mr = ["image/jpeg", "image/png", "image/webp"], Tr = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Ko({
  label: e,
  items: n,
  max: a = 6,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: u,
  ...f
}) {
  const [c, g] = P([]), [p, b] = P(void 0), [x, v] = P(void 0), [w, k] = P(void 0), y = _(null), N = ["mds-photo-uploader", r ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), A = _(""), [S, M] = P(""), B = (H) => {
    if (!H || H.length === 0) return;
    const $ = [], V = [];
    for (const I of Array.from(H)) {
      if (I.size > Br) {
        $.includes("photo.tooBig") || $.push("photo.tooBig");
        continue;
      }
      if (!Mr.includes(I.type)) {
        $.includes("photo.badType") || $.push("photo.badType");
        continue;
      }
      if (n.length + V.length >= a) {
        $.includes("photo.tooMany") || $.push("photo.tooMany");
        continue;
      }
      V.push({ value: `${I.name}-${I.size}`, url: URL.createObjectURL(I), state: "uploading" });
    }
    V.length > 0 ? (g($.filter((I) => I !== "photo.tooMany" || V.length === 0)), A.current = m("photo.srUploading"), M(A.current), i?.([...n, ...V]), $.length > 0 && g($)) : g($);
  }, F = (H, $) => {
    const V = n.findIndex((O) => O.value === H), I = V + $;
    if (V < 0 || I < 0 || I >= n.length) return n;
    const U = [...n];
    return [U[V], U[I]] = [U[I], U[V]], U;
  }, Z = n.find((H) => H.value === p);
  return /* @__PURE__ */ h("div", { ref: u, id: d, style: l, className: N, ...f, children: [
    /* @__PURE__ */ h("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Cr,
        {
          disabled: r,
          onOpen: () => y.current?.click()
        }
      ) : null,
      n.map((H, $) => /* @__PURE__ */ t(
        jr,
        {
          item: H,
          index: $,
          total: n.length,
          disabled: r,
          dragging: w === H.value,
          onMenu: () => b(H.value),
          onRetry: () => i?.(
            n.map((V) => V.value === H.value ? { ...V, state: "uploading" } : V)
          ),
          onDragStart: () => k(H.value),
          onDragOver: (V) => {
            if (V !== H.value) {
              const I = n.findIndex((O) => O.value === H.value), U = n.findIndex((O) => O.value === V);
              if (I >= 0 && U >= 0) {
                const O = [...n];
                [O[I], O[U]] = [O[U], O[I]], i?.(O);
              }
            }
          },
          onDragEnd: () => k(void 0)
        },
        H.value
      ))
    ] }),
    c.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: c.map((H) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: m(Tr[H]) }, H)) }) : null,
    s === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: y,
        type: "file",
        accept: Hr,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: r,
        onChange: (H) => {
          B(H.target.files), H.target.value = "";
        }
      }
    ),
    Z ? /* @__PURE__ */ t(X, { label: e, onDismiss: () => b(void 0), children: /* @__PURE__ */ h("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Je(Z, n) > 0 ? /* @__PURE__ */ t($e, { label: m("photo.makeCover"), onPress: () => {
        i?.([Z, ...n.filter((H) => H.value !== Z.value)]), b(void 0);
      } }) : null,
      Je(Z, n) > 0 ? /* @__PURE__ */ t($e, { label: m("photo.moveEarlier"), onPress: () => {
        i?.(F(Z.value, -1)), b(void 0);
      } }) : null,
      Je(Z, n) < n.length - 1 ? /* @__PURE__ */ t($e, { label: m("photo.moveLater"), onPress: () => {
        i?.(F(Z.value, 1)), b(void 0);
      } }) : null,
      /* @__PURE__ */ t($e, { label: m("photo.delete"), danger: !0, onPress: () => {
        v(Z.value), b(void 0);
      } })
    ] }) }) : null,
    x ? /* @__PURE__ */ t(
      ft,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          i?.(n.filter((H) => H.value !== x)), v(void 0);
        },
        onDismiss: () => v(void 0)
      }
    ) : null
  ] });
}
function Je(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Cr({ disabled: e, onOpen: n }) {
  const { isPressed: a, pressProps: i } = j({ onPress: n, disabled: e }), r = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: r,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ t(Ka, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function jr({
  item: e,
  index: n,
  total: a,
  disabled: i,
  dragging: r,
  onMenu: s,
  onRetry: o,
  onDragStart: d,
  onDragOver: l,
  onDragEnd: u
}) {
  const f = n === 0, c = e.state === "uploading", g = e.state === "failed", p = f ? m("photo.srTileCover", { index: n + 1, total: a, cover: m("photo.cover") }) : m("photo.srTile", { index: n + 1, total: a }), { pressProps: b } = j({
    onPress: () => {
    },
    onLongPress: d,
    disabled: i || c
  }), x = [
    "mds-photo-tile",
    "mds-photo-photo",
    c ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    r ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return D(() => {
    if (g) {
      const v = document.createElement("span");
      v.className = "mds-visually-hidden", v.setAttribute("role", "alert"), v.textContent = m("photo.srFailed"), document.body.appendChild(v);
      const w = window.setTimeout(() => v.remove(), 100);
      return () => {
        window.clearTimeout(w), v.remove();
      };
    }
  }, [g]), /* @__PURE__ */ h(
    "div",
    {
      className: x,
      role: "listitem",
      "aria-label": g ? m("photo.srTileFailed", { name: p }) : p,
      onPointerOver: r ? (v) => {
        const w = v.currentTarget.dataset.photo;
        w && l(w);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...r ? {} : b, onPointerUp: r ? u : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        f ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Pr, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !c && !g ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(oe, { label: m("photo.more"), onPress: s, disabled: i, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Na, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(oe, { label: m("photo.retry"), onPress: o, disabled: i, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ut, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function $e({ label: e, danger: n, onPress: a }) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    i ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...r, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const Qo = [
  "default",
  "empty",
  "cover-first",
  "uploading",
  "failed",
  "at-max",
  "rejection-line",
  "menu-open",
  "confirm-open",
  "error",
  "disabled"
], Tt = 60, _r = 50, Zr = [0.4, 0.7, 1, 0.6, 0.35];
function Xo({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: i = !1,
  permissionDenied: r = !1,
  supported: s = !0,
  className: o,
  id: d,
  style: l,
  ref: u,
  ...f
}) {
  const [c, g] = P(!1), [p, b] = P(0), [x, v] = P(!0), [w, k] = P(void 0), y = _(null), N = ["mds-voice-input", i ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [A, S] = P("");
  D(() => {
    if (!c) return;
    const H = window.setInterval(() => {
      b(($) => $ + 1 >= Tt ? (g(!1), k(m("voice.endedAtMinute")), S(m("voice.endedAtMinute")), Tt) : $ + 1);
    }, 1e3);
    return () => window.clearInterval(H);
  }, [c]), D(() => {
    !c && p > 0 && y.current?.focus();
  }, [c, p]);
  const M = () => {
    b(0), v(!0), k(void 0), g(!0), S(m("voice.started"));
  }, B = () => {
    g(!1), (e === void 0 || e === "") && v(!1), S(m("voice.ended"));
  }, F = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`, Z = p >= _r;
  return /* @__PURE__ */ h("div", { ref: u, id: d, style: l, className: N, ...f, children: [
    c ? /* @__PURE__ */ h("div", { className: "mds-voice-bar", role: "status", "aria-label": m("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Zr.map((H, $) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": H }, $)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: m("voice.recordingWord") }),
      /* @__PURE__ */ h("span", { className: Z ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        F,
        Z ? ` ${m("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(oe, { label: m("voice.stop"), onPress: B, children: /* @__PURE__ */ t(ei, { size: 24 }) })
    ] }) : /* @__PURE__ */ h("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(oe, { label: m("voice.start"), onPress: M, disabled: i || n === "loading", children: /* @__PURE__ */ t(Xa, { size: 24 }) }) : null,
      e !== void 0 || !x || p > 0 ? /* @__PURE__ */ h("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          yi,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: i,
            ref: y
          }
        ),
        /* @__PURE__ */ t(de, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    x ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    w ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    r ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A })
  ] });
}
const Jo = [
  "default",
  "idle",
  "recording",
  "warning-ten-left",
  "self-stopped-at-minute",
  "review",
  "heard-nothing",
  "permission-denied",
  "unsupported",
  "disabled"
], Ct = He("quality.slide-confirm-ratio"), $r = He("motion.hold-confirm.ms"), Vr = He("motion.press-cancel-px");
function Ir() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Fr = { max: 0, direction: "rtl" };
function ed({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: i = "idle",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = _(null), f = _(null), [c, g] = P(0), [p, b] = P(!1), [x, v] = P(!1), [w, k] = P(!1), [y, N] = P(Fr), [A, S] = P(!1), M = _({ x: 0, moved: !1 }), B = _(void 0), F = ae(() => {
    const L = u.current?.getBoundingClientRect(), ne = f.current?.getBoundingClientRect();
    if (!L || !ne || L.width <= ne.width) return y;
    const me = {
      max: L.width - ne.width,
      direction: window.getComputedStyle(u.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (me.max !== y.max || me.direction !== y.direction) && N(me), me;
  }, [y]);
  tt(() => {
    F();
  }), tt(() => {
    if (typeof ResizeObserver > "u") return;
    const L = new ResizeObserver(() => F());
    return u.current && L.observe(u.current), () => L.disconnect();
  }, [F]);
  const Z = i !== "idle", [H, $] = P(Z);
  H !== Z && ($(Z), Z || (g(0), S(!1))), D(
    () => () => window.clearTimeout(B.current),
    []
  );
  const V = () => {
    window.clearTimeout(B.current), v(!1), k(!1), S(!0), M.current.moved = !0;
    const L = F();
    g(L.max), n?.();
  }, I = () => {
    v(!0), B.current = window.setTimeout(() => {
      V();
    }, $r);
  }, U = () => {
    window.clearTimeout(B.current), v(!1);
  }, O = (L) => {
    a || i !== "idle" || (F(), M.current = { x: L.clientX, moved: !1 }, S(!1), b(!0), L.currentTarget.setPointerCapture?.(L.pointerId), I());
  }, pe = (L) => {
    if (!p) return;
    const ne = L.clientX - M.current.x;
    Math.abs(ne) > Vr && (M.current.moved = !0, U());
    const me = y.direction === "rtl" ? -ne : ne, C = Math.min(Math.max(me, 0), y.max);
    g(C);
  }, W = (L, ne) => {
    if (!p || (L.currentTarget.releasePointerCapture?.(L.pointerId), b(!1), U(), A)) return;
    const me = y.max > 0 ? c / y.max : 0;
    ne && me >= Ct ? (g(y.max), V()) : (ne || (M.current.moved = !1), g(0));
  }, z = () => {
    if (M.current.moved) {
      M.current.moved = !1;
      return;
    }
    a || i !== "idle" || p || A || (U(), k(!0));
  }, R = (L) => {
    u.current = L, typeof d == "function" ? d(L) : d && (d.current = L);
  }, T = Z || A ? y.max : c, q = y.max > 0 ? T / y.max : 0, ce = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    i !== "idle" ? `mds-slide-confirm--${i}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    p ? "mds-slide-confirm--dragging" : "",
    x ? "mds-slide-confirm--holding" : "",
    !Z && !A && q >= Ct && y.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    r
  ].filter(Boolean).join(" "), he = {
    transform: `translateX(${(y.direction === "rtl" ? -1 : 1) * T}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: p || Ir() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ h(te, { children: [
    /* @__PURE__ */ h(
      "button",
      {
        ref: R,
        type: "button",
        id: s,
        style: o,
        className: ce,
        disabled: a,
        "aria-disabled": Z || void 0,
        "aria-busy": i === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: z,
        ...l,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - q, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ h(
            "span",
            {
              ref: f,
              className: "mds-slide-confirm-handle",
              style: he,
              onPointerDown: O,
              onPointerMove: pe,
              onPointerUp: (L) => W(L, !0),
              onPointerCancel: (L) => W(L, !1),
              children: [
                x ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                i === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : i === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(ye, { size: 24 }) }) : /* @__PURE__ */ t(lt, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ t(
      ft,
      {
        label: e,
        caption: m("slide.confirmCaption"),
        value: m("slide.confirmValue"),
        onPress: V,
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
const td = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function fe({
  children: e,
  label: n,
  trailing: a,
  density: i = "regular",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = [
    "mds-surface",
    i === "list" ? "mds-surface--list" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: d, id: s, style: o, className: u, ...l, children: [
    n || a ? /* @__PURE__ */ h("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const nd = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function jt({
  label: e,
  caption: n,
  value: a,
  onChange: i,
  placeholder: r,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const p = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), b = u ? `${u}-input` : void 0;
  return /* @__PURE__ */ h("span", { ref: c, id: u, style: f, className: p, ...g, children: [
    /* @__PURE__ */ h("label", { className: "mds-text-field-label mds-type-label", htmlFor: b, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: b,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: r,
        "aria-label": u ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (x) => i?.(x.target.value)
      }
    ),
    n ? /* @__PURE__ */ h("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(mt, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const ad = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function et(e) {
  let n = 0;
  return e.map((a) => {
    const i = Math.max(1, n + 1);
    return n = a.to ?? i, { ...a, from: i };
  });
}
const Lr = /\D+/g;
function Dr(e) {
  const n = e.replace(Lr, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function id({
  label: e,
  unit: n,
  items: a,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: u,
  ...f
}) {
  const c = et(a), [g, p] = P(null), [b, x] = P(!1), [v, w] = P(""), [k, y] = P(""), [N, A] = P(void 0), [S, M] = P(!1), B = _(0), F = g === "new" || typeof g == "number" && g === c.length - 1, Z = g === "new" ? c.length > 0 && c[c.length - 1]?.to !== void 0 ? c[c.length - 1]?.to + 1 : 1 : typeof g == "number" ? c[g]?.from ?? 1 : 1, H = (T) => {
    const q = typeof T == "number" ? c[T] : void 0;
    w(q?.to !== void 0 ? String(q.to) : ""), y(q && q.price !== null && q.price !== void 0 ? String(q.price) : ""), A(void 0), M(!1), x(!1), p(T);
  }, $ = () => {
    p(null), x(!1);
  }, V = m(g === "new" ? "tier.addRow" : "tier.editRow"), I = () => {
    const T = Dr(v);
    return T === void 0 ? (A(F ? void 0 : m("tier.errorNeedEnd")), M(k === "" || Number(k) <= 0), { ok: !1 }) : T <= Z ? (A(m("tier.errorBelow", { min: Z })), M(k === "" || Number(k) <= 0), { ok: !1 }) : k === "" || Number(k) <= 0 ? (A(void 0), M(!0), { ok: !1 }) : (A(void 0), M(!1), { to: T, ok: !0 });
  }, U = () => {
    const { to: T, ok: q } = I();
    if (!q || g === null) return;
    const ce = Number(k);
    let be;
    g === "new" ? (B.current += 1, be = [
      ...c,
      { value: `tier-${B.current}`, from: 1, to: T, price: ce }
    ]) : be = c.map((he, L) => L === g ? { ...he, to: T, price: ce } : he), i?.(et(be)), $();
  }, O = () => {
    if (g === null || g === "new") return;
    const T = c.filter((q, ce) => ce !== g);
    i?.(et(T)), $();
  }, pe = (T) => T.to === void 0 ? m("tier.rangeUp", { from: T.from }) : `${m("tier.range", { from: T.from, to: T.to })} ${n}`, W = (T) => {
    const q = T.to === void 0 ? m("tier.srRangeUp", { from: T.from }) : `${m("tier.srRange", { from: T.from, to: T.to })} ${n}`, ce = Pe(T.price, { texts: ee() }).aria;
    return m("tier.srRow", { range: q, price: ce });
  }, z = c.length > 0 && c[c.length - 1]?.to === void 0, R = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    r ? "mds-price-tier--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: u,
      id: d,
      style: l,
      className: R,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...f,
      children: [
        /* @__PURE__ */ t(Bn, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((T) => /* @__PURE__ */ h("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(G, { variant: "body" }),
          /* @__PURE__ */ t(G, { variant: "caption" })
        ] }, T)) }) : c.length === 0 ? /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: r,
            "aria-label": m("tier.addFirst"),
            onClick: () => H("new"),
            children: [
              /* @__PURE__ */ t(Fe, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: m("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(fe, { children: c.map((T, q) => /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: r,
            "aria-label": W(T),
            "data-ds-check": q === 0 ? "price-tier-row" : void 0,
            onClick: () => H(q),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: pe(T) }),
              /* @__PURE__ */ t(Te, { value: T.price })
            ]
          },
          T.value
        )) }) }),
        s === "idle" && c.length > 0 && !z ? /* @__PURE__ */ t(
          de,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: r,
            leading: /* @__PURE__ */ t(Fe, { size: 20 }),
            onPress: () => H("new"),
            children: m("tier.addRow")
          }
        ) : null,
        g !== null ? /* @__PURE__ */ t(
          X,
          {
            variant: "form",
            label: V,
            headerActions: g !== "new" ? /* @__PURE__ */ t(
              oe,
              {
                label: m("tier.deleteRow"),
                onPress: () => x(!0),
                children: /* @__PURE__ */ t(ni, { size: 24 })
              }
            ) : void 0,
            onDismiss: $,
            children: /* @__PURE__ */ h("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                Ai,
                {
                  label: m("tier.price"),
                  value: k,
                  state: S ? "error" : "idle",
                  onChange: (T) => {
                    y(T), M(!1);
                  }
                }
              ),
              /* @__PURE__ */ t(
                jt,
                {
                  label: m("tier.from"),
                  value: String(Z),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ t(
                jt,
                {
                  label: m("tier.to"),
                  value: v,
                  state: N ? "error" : "idle",
                  caption: N ?? (F ? m("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (T) => {
                    w(T), A(void 0);
                  }
                }
              ),
              /* @__PURE__ */ t(Ge, { label: m("tier.saveRow"), onPress: U })
            ] })
          }
        ) : null,
        b ? /* @__PURE__ */ t(
          ft,
          {
            label: m("tier.confirmTitle"),
            caption: m("tier.confirmCaption"),
            value: m("tier.deleteRow"),
            onPress: O,
            onDismiss: () => x(!1)
          }
        ) : null
      ]
    }
  );
}
const rd = [
  "default",
  "idle",
  "empty",
  "filled",
  "open-tail",
  "add-sheet",
  "edit-sheet",
  "error-below",
  "error-needs-end",
  "error-price",
  "delete-confirm",
  "loading",
  "disabled"
], Er = "—", Rr = 3;
function Or({ item: e }) {
  return e.value === void 0 || e.value === null || e.value === "" ? /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: Er }) : typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: e.value }) }) : /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", children: e.value });
}
function sd({
  items: e,
  state: n = "idle",
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  const d = [
    "mds-key-value",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    n !== "idle" ? `mds-key-value--${n}` : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: s,
      id: i,
      style: r,
      className: d,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...o,
      children: n === "loading" ? Array.from({ length: Rr }, (l, u) => /* @__PURE__ */ h("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(G, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(G, { variant: "body" }) })
      ] }, u)) : e.map((l, u) => /* @__PURE__ */ h(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": u === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: l.label }),
            /* @__PURE__ */ t(Or, { item: l })
          ]
        },
        l.label
      ))
    }
  );
}
const od = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], ln = "—", zr = 3;
function cn(e) {
  return typeof e == "number" ? !0 : Ft(e) && e.type === Te;
}
function qr(e) {
  const n = e.reduce((i, r) => Math.max(i, r.length), 0), a = [];
  for (let i = 0; i < n; i += 1) {
    let r = !0;
    for (const s of e) {
      const o = s[i];
      if (!(o == null || o === "") && !cn(o)) {
        r = !1;
        break;
      }
    }
    a.push(r);
  }
  return a;
}
function Gr({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: ln }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function dd({
  label: e,
  items: n,
  state: a = "idle",
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const [l, u] = P(!1), f = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    l ? "mds-data-table--scrolled" : "",
    i
  ].filter(Boolean).join(" "), c = n.length > 0, g = c ? n[0] : [], p = a === "loading" || a === "empty" ? [] : n.slice(1), b = qr(p), x = a === "empty" || a === "idle" && n.length <= 1, v = Math.max(g.length, 3), w = g.length > 0 ? g.length : 1, k = p.length > 0 && p[0].every((y) => cn(y));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: f,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ t(fe, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (y) => u(y.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ h("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            c ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: g.map((y) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(y) }) }, String(y))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: zr }, (y, N) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: v }, (A, S) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(G, { variant: "body" }) }, S)) }, N)) : x ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: ln
              }
            ) }) : p.map((y, N) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": N === 0 && k ? "data-table-row" : void 0,
                children: y.map((A, S) => /* @__PURE__ */ t(Gr, { cell: A, numeric: b[S] ?? !1 }, S))
              },
              `${N}-${y.map((A) => typeof A == "object" ? "" : String(A)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const ld = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function Yr({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  children: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = Oe(), c = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: c, "data-ds-check": "disclosure", ...u, children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": f,
        onClick: () => i?.(!a),
        children: [
          /* @__PURE__ */ t("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ct, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: f, children: r }) : null
  ] });
}
const cd = [
  "default",
  "closed",
  "open",
  "open-with-count"
], _t = 5, Ur = 3;
function mn() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Zt({ events: e, keyPrefix: n }) {
  const a = [];
  let i;
  for (const r of e)
    a.push(r.day !== void 0 && r.day !== i), i = r.day;
  return /* @__PURE__ */ t(te, { children: e.map((r, s) => /* @__PURE__ */ h(Lt, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: r.day }) : null,
    /* @__PURE__ */ h(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(mn, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: r.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: r.time })
        ]
      }
    )
  ] }, `${n}-${s}-${r.day ?? ""}`)) });
}
function md({
  items: e,
  state: n = "idle",
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  const [d, l] = P(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const u = ["mds-activity-log", a].filter(Boolean).join(" "), f = n === "loading" ? [] : e.slice(0, _t), c = n === "loading" ? [] : e.slice(_t);
  return /* @__PURE__ */ h(
    "ol",
    {
      ref: s,
      id: i,
      style: r,
      className: u,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: Ur }, (g, p) => /* @__PURE__ */ h("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(mn, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(G, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(G, { variant: "caption" }) })
        ] }, p)) : /* @__PURE__ */ t(Zt, { events: f, keyPrefix: "top" }),
        c.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          Yr,
          {
            label: m("activity.fullLog"),
            caption: String(c.length),
            selected: d,
            onChange: l,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(Zt, { events: c, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const ud = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Wr({
  label: e,
  caption: n,
  onPress: a,
  children: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = i == null, { isPressed: f, pressProps: c } = j({ onPress: () => a?.(), disabled: u }), g = !u && a !== void 0, p = ["mds-section", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("section", { ref: d, id: s, style: o, className: p, ...l, children: [
    /* @__PURE__ */ h("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-section-count", children: n }) : null,
      g ? /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", f ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...c,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: m("button.all") }),
            /* @__PURE__ */ t(lt, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const hd = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
];
function ve(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(ve).join(" ") : Ft(e) ? ve(e.props.children) : "";
}
function Kr({
  item: e,
  disabled: n,
  onPress: a,
  probe: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: () => a?.(e), disabled: n }), o = ["mds-linked-chip", r ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      role: "link",
      className: o,
      "aria-label": ve(e.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": i ? "linked-chip" : void 0,
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function Qr({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: i
}) {
  const { isPressed: r, pressProps: s } = j({
    onPress: () => a?.(e),
    onLongPress: () => i?.(e),
    disabled: n
  }), o = ["mds-linked-row", r ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: o,
      "aria-label": ve(e.label),
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        e.trailing ? /* @__PURE__ */ t("span", { className: "mds-linked-row-status", children: e.trailing }) : null
      ]
    }
  );
}
function Xr({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: i,
  onLink: r
}) {
  const [s, o] = P(e[0]?.value ?? ""), [d, l] = P(""), u = d.trim().toLowerCase(), f = n.filter((c) => e.length > 0 && s !== "" && c.mode !== void 0 && c.mode !== s ? !1 : u === "" || ve(c.label).toLowerCase().includes(u));
  return /* @__PURE__ */ t(X, { label: m("linked.add"), onDismiss: i, children: /* @__PURE__ */ h("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      ht,
      {
        leading: e.map((c) => ({ value: c.value, label: c.label })),
        value: s,
        onChange: o,
        label: m("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Xt,
      {
        label: m("linked.add"),
        placeholder: m("search.in", { area: m("linked.section") }),
        value: d,
        onChange: l
      }
    ) : null,
    f.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: m("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": m("linked.add"), children: f.map((c) => /* @__PURE__ */ t(Lt, { children: /* @__PURE__ */ t(
      Jr,
      {
        item: c,
        linked: a.some((g) => g.value === c.value),
        onPick: () => r(c)
      }
    ) }, c.value)) })
  ] }) });
}
function Jr({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = j({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    i ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": ve(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...r,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: m("linked.linked") }) : null
      ]
    }
  );
}
function es({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(X, { label: ve(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": m("linked.unlink"), children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: m("linked.unlink")
    }
  ) }) });
}
function pd({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: i = [],
  onPress: r,
  onChange: s,
  disabled: o,
  className: d,
  id: l,
  style: u,
  ref: f,
  ...c
}) {
  const [g, p] = P(!1), [b, x] = P(null);
  if (n === "sm" && e.length === 0)
    return null;
  const v = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: l,
      style: u,
      className: v,
      "data-ds-check": "linked-objects",
      ...c,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": m("linked.section"), children: e.map((w, k) => /* @__PURE__ */ t(
        Kr,
        {
          item: w,
          disabled: o,
          onPress: r,
          probe: k === 0
        },
        w.value
      )) })
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: f,
      id: l,
      style: u,
      className: v,
      "data-ds-check": "linked-objects",
      ...c,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Wr, { label: m("linked.section"), caption: e.length, children: /* @__PURE__ */ t(fe, { children: e.map((w) => /* @__PURE__ */ t(
          Qr,
          {
            item: w,
            disabled: o,
            onPress: r,
            onLongPress: x
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          de,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(fi, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => p(!0),
            children: m("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ t(
          Xr,
          {
            types: a,
            linkable: i,
            linked: e,
            onDismiss: () => p(!1),
            onLink: (w) => {
              p(!1), s?.([...e, w]);
            }
          }
        ) : null,
        b ? /* @__PURE__ */ t(
          es,
          {
            item: b,
            onDismiss: () => x(null),
            onUnlink: () => {
              x(null), s?.(e.filter((w) => w.value !== b.value));
            }
          }
        ) : null
      ]
    }
  );
}
const fd = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], ts = {
  offline: Wt,
  locked: Ie,
  info: ya,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Qt
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function ns({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: i,
  trailing: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = ts[e];
  let c = i;
  i && i.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), c = i.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    c && c.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), p = f ? /* @__PURE__ */ t(f, {}) : null, b = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: n });
  return !c || c.length === 0 ? /* @__PURE__ */ h(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: g,
      role: "status",
      ...u,
      children: [
        p,
        b,
        r ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: r }) : null
      ]
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: g,
      role: "status",
      ...u,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-inline-banner-row", children: [
          p,
          b,
          r ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: r }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: c.map((x, v) => /* @__PURE__ */ t(
          de,
          {
            variant: v === 0 ? "secondary" : "text",
            size: "sm",
            onPress: x.onPress,
            "data-ds-exempt": "",
            children: x.label
          },
          x.label
        )) })
      ]
    }
  );
}
const gd = [
  "offline",
  "locked",
  "info",
  "withAction",
  "waiting",
  "neutral",
  "inline",
  "withActions"
];
function as({
  label: e,
  caption: n,
  leading: a,
  onRetry: i,
  state: r = "idle",
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: f,
      "data-ds-check": "error-state",
      ...u,
      children: /* @__PURE__ */ t(
        ns,
        {
          tone: "locked",
          label: `${m("errorState.updateFailed")} · ${n}`,
          trailing: i ? /* @__PURE__ */ t(
            de,
            {
              variant: "text",
              size: "sm",
              loading: r === "loading",
              "data-ds-exempt": r === "loading" ? void 0 : "",
              onPress: i,
              children: m("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: f,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...u,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(Wt, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? m("errorState.offline") }),
        i ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          de,
          {
            variant: "secondary",
            leading: /* @__PURE__ */ t(Ut, { size: 20 }),
            loading: r === "loading",
            onPress: i,
            children: m("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const bd = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function is({
  label: e,
  leading: n,
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ h(
    "div",
    {
      ref: s,
      id: i,
      style: r,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(Ie, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? m("permissionNotice.sentence") })
      ]
    }
  );
}
const kd = [
  "default",
  "inSurface"
];
function xd({
  label: e,
  leading: n,
  value: a,
  trailing: i,
  state: r = "idle",
  onRetry: s,
  headerActions: o,
  onDismiss: d,
  onClosed: l,
  children: u,
  className: f,
  id: c,
  style: g,
  ref: p,
  ...b
}) {
  const x = _(null);
  D(() => {
    if (r !== "idle") return;
    const k = x.current;
    if (!k || typeof document > "u" || typeof k.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const A = document.activeElement?.querySelector(".mds-entity-mark");
    if (!A || A === k) return;
    const S = A.getBoundingClientRect(), M = k.getBoundingClientRect();
    if (S.width < 1 || S.height < 1 || M.width < 1 || M.height < 1) return;
    const B = S.left + S.width / 2 - (M.left + M.width / 2), F = S.top + S.height / 2 - (M.top + M.height / 2), Z = S.width / M.width, H = S.height / M.height;
    if (Math.abs(B) < 1 && Math.abs(F) < 1 && Math.abs(Z - 1) < 0.02) return;
    const $ = getComputedStyle(document.documentElement), V = parseFloat($.getPropertyValue("--mds-motion-emphasized-ms")) || 360, I = $.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    k.animate(
      [
        { transform: `translate(${B}px, ${F}px) scale(${Z}, ${H})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: V, easing: I, fill: "backwards" }
    );
  }, [r]);
  const v = ["mds-object-sheet", f].filter(Boolean).join(" ");
  return r === "error" ? /* @__PURE__ */ t(
    X,
    {
      label: e,
      onDismiss: d,
      onClosed: l,
      className: v,
      id: c,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ t(as, { onRetry: s })
    }
  ) : r === "loading" ? /* @__PURE__ */ h(
    X,
    {
      label: e,
      onDismiss: d,
      onClosed: l,
      className: v,
      id: c,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(G, { variant: "mark" }),
          /* @__PURE__ */ h("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(G, { variant: "body" }),
            /* @__PURE__ */ t(G, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(fe, { "aria-busy": "true", children: /* @__PURE__ */ h("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(G, { variant: "body" }),
          /* @__PURE__ */ t(G, { variant: "body" }),
          /* @__PURE__ */ t(G, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(fe, { "aria-busy": "true", children: /* @__PURE__ */ h("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(G, { variant: "body" }),
          /* @__PURE__ */ t(G, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    X,
    {
      label: e,
      header: /* @__PURE__ */ h("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: x, children: n }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ h("div", { className: "mds-object-header-meta", children: [
          a,
          i
        ] })
      ] }),
      headerActions: o,
      onDismiss: d,
      onClosed: l,
      className: v,
      id: c,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: r === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(fe, { children: /* @__PURE__ */ t(is, {}) })
      ) : u
    }
  );
}
const vd = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function un({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: l,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...d,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-google-slot-box", children: [
          /* @__PURE__ */ t("div", { className: "mds-google-slot-container", children: n === "loading" ? /* @__PURE__ */ t(
            "span",
            {
              className: "mds-google-slot-skeleton",
              "aria-hidden": "true",
              "data-ds-check": "google-slot-skeleton"
            }
          ) : null }),
          n === "busy" ? (
            /* §1.25-4: the transparent layer over the button that blocks
               the second press while the request runs (criterion 3). */
            /* @__PURE__ */ t("span", { className: "mds-google-slot-guard", "aria-hidden": "true" })
          ) : null
        ] }),
        n === "error" ? (
          /* §1.25-4/7: the failure line — announced immediately. With
             onRetry the line itself carries the retry (the press rides
             the plain click — Google's own button owns the gesture
             contract above). */
          a ? /* @__PURE__ */ h("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ t(it, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
          ] }) : /* @__PURE__ */ h("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(it, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const yd = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function wd({
  size: e = "md",
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  const o = [
    "mds-locked",
    e === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return e === "sm" ? /* @__PURE__ */ h(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: o,
      role: "img",
      "aria-label": m("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(Ie, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: o,
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ h("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ h("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ t(Ie, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: m("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(un, {}) })
        ] })
      ]
    }
  );
}
const Nd = [
  "default",
  "compact"
], $t = ["today", "earlier"];
function Vt() {
  return /* @__PURE__ */ h("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(G, { variant: "mark" }),
    /* @__PURE__ */ h("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(G, { variant: "body" }),
      /* @__PURE__ */ t(G, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(G, { variant: "caption" }) })
  ] });
}
function Sd({
  items: e,
  state: n = "idle",
  onPress: a,
  onDismiss: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const [u, f] = P(() => /* @__PURE__ */ new Set()), [c, g] = P(() => /* @__PURE__ */ new Set()), p = _(/* @__PURE__ */ new Set());
  D(
    () => () => {
      for (const k of p.current) clearTimeout(k);
    },
    []
  );
  const b = (k) => {
    if (k.unread === !0 && !u.has(k.value)) {
      const y = new Set(u);
      if (y.add(k.value), f(y), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const A = new Set(c);
        A.add(k.value), g(A);
        const S = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, M = setTimeout(() => {
          p.current.delete(M), g((B) => {
            const F = new Set(B);
            return F.delete(k.value), F;
          });
        }, S);
        p.current.add(M);
      }
    }
    a?.(k);
  }, x = _(null);
  D(() => {
    if (n === "loading") return;
    const k = x.current;
    if (!k) return;
    const y = k.closest(".mds-sheet-body");
    if (!y) return;
    const N = () => {
      const A = y.getBoundingClientRect().top;
      for (const S of k.querySelectorAll(".mds-notification-head")) {
        const M = y.scrollTop > 0 && S.getBoundingClientRect().top <= A + 1;
        S.classList.toggle("mds-notification-head--stuck", M);
      }
    };
    return N(), y.addEventListener("scroll", N, { passive: !0 }), window.addEventListener("resize", N), () => {
      y.removeEventListener("scroll", N), window.removeEventListener("resize", N);
    };
  }, [n, e]);
  const v = ["mds-notification-center", r].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ t(
      X,
      {
        label: m("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: i,
        className: v,
        id: s,
        style: o,
        ref: d,
        "data-ds-check": "notification-center",
        ...l,
        children: /* @__PURE__ */ t(dn, { label: m("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ t(
      X,
      {
        label: m("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: i,
        className: v,
        id: s,
        style: o,
        ref: d,
        "data-ds-check": "notification-center",
        ...l,
        children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: $t.map((k) => /* @__PURE__ */ h("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(G, { variant: "caption" }) }),
          /* @__PURE__ */ h(fe, { "aria-hidden": "true", children: [
            /* @__PURE__ */ t(Vt, {}),
            /* @__PURE__ */ t(Vt, {})
          ] })
        ] }, k)) })
      }
    );
  const w = $t.map((k) => ({
    key: k,
    items: e.filter((y) => (y.mode ?? "today") === k)
  })).filter((k) => k.items.length > 0);
  return /* @__PURE__ */ t(
    X,
    {
      label: m("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: i,
      className: v,
      id: s,
      style: o,
      ref: d,
      "data-ds-check": "notification-center",
      ...l,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: x, children: w.map((k) => /* @__PURE__ */ h("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ h("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: m(k.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: k.items.length })
        ] }),
        /* @__PURE__ */ t(fe, { children: k.items.map((y) => {
          const N = y.unread === !0 && !u.has(y.value), A = c.has(y.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              pt,
              {
                leading: y.leading,
                label: N ? /* @__PURE__ */ h(te, { children: [
                  /* @__PURE__ */ h("span", { className: "mds-visually-hidden", children: [
                    m("sr.unread"),
                    "، "
                  ] }),
                  y.label
                ] }) : y.label,
                value: N || A ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (A ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: y.time,
                className: "mds-notification-row" + (N ? "" : " mds-notification-row--read"),
                onPress: () => b(y)
              },
              y.value
            )
          );
        }) })
      ] }, k.key)) })
    }
  );
}
const Ad = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], Ve = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function rs() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ h("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: Ve, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: Ve, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: Ve, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: Ve, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Pd({
  children: e,
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  const o = _(null), [d, l] = P(!1);
  D(() => {
    const f = o.current;
    if (!f) return;
    const c = () => l(f.scrollTop > 0);
    return c(), f.addEventListener("scroll", c, { passive: !0 }), () => f.removeEventListener("scroll", c);
  }, []);
  const u = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: u,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ h(
          "header",
          {
            className: "mds-guest-bar" + (d ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(rs, {}),
              /* @__PURE__ */ t(un, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: o, children: e })
      ]
    }
  );
}
const Bd = [
  "default",
  "scrolled"
];
function Hd({
  leading: e,
  value: n,
  onChange: a,
  disabled: i = !1,
  label: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...u
}) {
  const f = (c) => {
    const g = n.includes(c) ? n.filter((p) => p !== c) : [...n, c];
    a(g);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      ...u,
      children: e.map((c) => /* @__PURE__ */ t(
        ss,
        {
          chip: c,
          selected: n.includes(c.value),
          disabled: i || c.disabled === !0,
          onToggle: f
        },
        c.value
      ))
    }
  );
}
function ss({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: i
}) {
  const { isPressed: r, pressProps: s } = j({ onPress: () => i(e.value), disabled: a }), o = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(ye, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const Md = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Td({ children: e, className: n, id: a, style: i, ref: r, ...s }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...s,
      children: e
    }
  );
}
const Cd = [
  "default",
  "inSurface"
], Re = 80, hn = le.size["dot-signal"] / 2, os = le.border["signal-line"], Ne = hn + os / 2;
function ds(e, n) {
  const a = e.length, i = Math.min(...e), s = Math.max(...e) - i, o = (u) => a === 1 ? Re - Ne : Ne + u / (a - 1) * (Re - 2 * Ne), d = (u) => s === 0 ? n / 2 : Ne + (1 - (u - i) / s) * (n - 2 * Ne);
  return { points: e.map((u, f) => `${o(f).toFixed(2)},${d(u).toFixed(2)}`).join(" "), endX: o(a - 1), endY: d(e[a - 1]) };
}
function pn({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: i = !1,
  height: r,
  fullWidth: s = !1
}) {
  const o = r ?? le.size["sparkline-height"], d = !i && e.length >= 1 ? ds(e, o) : null;
  return /* @__PURE__ */ h(
    "svg",
    {
      viewBox: `0 0 ${Re} ${o}`,
      width: s ? "100%" : Re,
      height: o,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        d && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: d.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        d ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${d.endX.toFixed(2)} ${d.endY.toFixed(2)} L ${d.endX.toFixed(2)} ${d.endY.toFixed(2)}`,
              strokeWidth: le.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: d.endX, cy: d.endY, r: hn }) : null
      ]
    }
  );
}
function jd({
  leading: e,
  label: n,
  state: a = !1,
  caption: i,
  value: r,
  trailing: s,
  draft: o,
  tone: d = "start",
  onPress: l,
  disabled: u = !1,
  className: f,
  id: c,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: x, pressProps: v } = j({ onPress: () => l?.(), disabled: u }), { hidden: w } = ge(), k = o !== void 0, y = r != null && typeof r != "string", N = r === void 0 ? ee().missingGlyph : y ? r : w && k ? ee().hiddenGlyph : r, A = [
    "mds-tile",
    `mds-tile--${d}`,
    x ? "mds-tile--pressed" : "",
    u ? "mds-tile--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: p,
      id: c,
      style: g,
      type: "button",
      className: A,
      disabled: u,
      "data-ds-exempt": u ? void 0 : "",
      ...v,
      ...b,
      children: [
        /* @__PURE__ */ h("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": i ?? "" }) : null
        ] }),
        /* @__PURE__ */ h("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            pn,
            {
              values: o,
              hidden: w,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-value", children: y ? N : /* @__PURE__ */ t("bdi", { dir: "ltr", children: N }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const _d = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function ls(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function cs({ value: e }) {
  const { hidden: n } = ge(), i = e === void 0 ? ee().missingGlyph : n ? ee().hiddenGlyph : null, { whole: r, cents: s } = ls(e ?? ee().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ t("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: i !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: i }) : /* @__PURE__ */ h(te, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: r }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function ms({ values: e }) {
  const { hidden: n } = ge();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    pn,
    {
      values: e,
      hidden: n,
      height: le.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function Zd({
  label: e,
  value: n,
  trailing: a,
  direction: i,
  debt: r,
  draft: s,
  onDismiss: o,
  onChange: d,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const { isPressed: p, pressProps: b } = j({ onPress: () => o?.() }), { hidden: x } = ge(), v = x && n !== void 0, w = ["mds-hero-surface", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("section", { ref: c, id: u, style: f, className: w, ...g, children: [
    /* @__PURE__ */ h("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ t(xi, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ h("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ h("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
        /* @__PURE__ */ t(cs, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: a }) : null
      ] }, v ? "hidden" : "shown"),
      v ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: ee().hidden }) : null
    ] }),
    i || r ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ h("p", { className: "mds-hero-line", children: [
        i ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: i }) : null,
        i && r ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        r ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", p ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...b,
            children: r
          }
        ) : null
      ] })
    ) : null,
    s ? /* @__PURE__ */ t(ms, { values: s }) : null
  ] });
}
const $d = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function Vd({
  leading: e,
  tone: n,
  label: a,
  caption: i,
  value: r,
  state: s,
  href: o,
  children: d,
  onPress: l,
  disabled: u = !1,
  className: f,
  id: c,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: x, pressProps: v } = j({ onPress: () => l?.(), disabled: u }), w = l !== void 0 || o !== void 0, k = d != null, y = o ? "a" : w ? "button" : "div", N = [
    "mds-object-card",
    x ? "mds-object-card--pressed" : "",
    u ? "mds-object-card--disabled" : "",
    k ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: p, id: c, style: g, className: ["mds-object-card-wrap", u ? "mds-object-card-wrap--disabled" : "", f].filter(Boolean).join(" "), ...b, children: [
    /* @__PURE__ */ h(
      y,
      {
        className: N,
        href: o,
        type: y === "button" ? "button" : void 0,
        disabled: y === "button" ? u : void 0,
        ...w ? v : {},
        children: [
          /* @__PURE__ */ h("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Ye, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ h("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            i ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: i }) : null,
            r !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof r == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: r }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              r
            ) }) : null
          ] })
        ]
      }
    ),
    k ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const Id = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function us(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function hs({
  label: e,
  size: n = "lg",
  value: a,
  trailing: i,
  direction: r,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: l,
  id: u,
  style: f,
  ref: c,
  ...g
}) {
  const { isPressed: p, pressProps: b } = j({ onPress: () => o?.() }), { hidden: x } = ge(), v = x && a !== void 0 && a !== null && !d, { whole: w, cents: k } = us(v ? "—" : a ?? "—"), y = ["mds-metric", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: c, id: u, style: f, className: y, ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : v ? /* @__PURE__ */ h(te, { children: [
      /* @__PURE__ */ h(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: ee().hiddenGlyph }) }),
            i ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: i }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: ee().hidden })
    ] }) : /* @__PURE__ */ h(te, { children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ h("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: w }),
            k ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: k }) : null
          ] })
        }
      ),
      i ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: i }) : null
    ] }) }),
    r && !d ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: r }) : null,
    s && !d ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", p ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...b,
        children: s
      }
    ) : null
  ] });
}
const Fd = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Ld({ size: e, ...n }) {
  return /* @__PURE__ */ t(hs, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const Dd = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Ed({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: u } = j({ onPress: n, onLongPress: a }), f = m(e ? "sr.askUnread" : "sr.ask"), c = ["mds-ask-button", l ? "mds-ask-button--pressed" : "", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      type: "button",
      className: c,
      "aria-label": f,
      ...d,
      ...u,
      children: [
        /* @__PURE__ */ t(Ln, { size: 28 }),
        e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Rd = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Od({
  value: e = 0,
  label: n,
  onPress: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: u } = j({ onPress: a }), f = Et(e, Dt.unread), c = n ?? (e > 0 ? m("sr.notificationsCount", { counted: f }) : m("sr.notifications")), g = [
    "mds-notifications-button",
    l ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      type: "button",
      className: g,
      "aria-label": c,
      ...d,
      ...u,
      children: [
        /* @__PURE__ */ t(Gn, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const zd = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function qd({
  label: e,
  caption: n,
  locked: a = !1,
  onPress: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const { isPressed: u, pressProps: f } = j({ onPress: i }), c = [
    "mds-project-switcher",
    u ? "mds-project-switcher--pressed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: d,
      id: s,
      style: o,
      type: "button",
      className: c,
      ...l,
      ...f,
      children: [
        /* @__PURE__ */ t(Ye, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ h("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ t(ct, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const Gd = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function Yd({
  leading: e,
  trailing: n,
  caption: a = !1,
  label: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  children: l,
  ...u
}) {
  const f = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: f,
      role: "banner",
      "aria-label": i,
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", children: e ?? l }),
        /* @__PURE__ */ t("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const Ud = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function Wd({
  label: e,
  selected: n = !1,
  leading: a,
  onPress: i,
  className: r,
  ref: s,
  ...o
}) {
  const { isPressed: d, pressProps: l } = j({ onPress: i }), u = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: s,
      type: "button",
      role: "tab",
      className: u,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...o,
      ...l,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function Kd({
  children: e,
  value: n,
  onChange: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = bn.toArray(e), u = l.some(
    (c) => c && typeof c == "object" && "props" in c && c.props.selected !== void 0
  ), f = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-tab-bar", i].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: l.map((c, g) => {
        if (c && typeof c == "object" && "props" in c) {
          const p = c.props, b = u ? p.selected === !0 : g === f;
          return {
            ...c,
            props: { ...p, selected: b, onPress: () => {
              p.onPress?.(), a?.(g);
            } }
          };
        }
        return c;
      })
    }
  );
}
const Qd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Xd({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const u = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("header", { ref: d, id: s, style: o, className: u, ...l, children: [
    n,
    /* @__PURE__ */ t("h1", { className: "mds-page-header-title", children: e }),
    i ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: i }) : null
  ] });
}
const Jd = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], ps = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function el({
  saveState: e,
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  const o = zt(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "span",
    {
      ref: r,
      id: a,
      style: i,
      className: d,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ t(ga, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Yt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(mt, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: ps[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const tl = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function nl({
  label: e,
  trailing: n,
  onDismiss: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = _(null), u = _(0), f = _(0), c = n ? 5e3 : 3e3;
  D(() => (u.current = c, f.current = Date.now(), l.current = window.setTimeout(() => a?.(), c), () => {
    l.current && window.clearTimeout(l.current), l.current = null;
  }), [e, c]);
  const g = () => {
    l.current && (window.clearTimeout(l.current), l.current = null, u.current -= Date.now() - f.current);
  }, p = () => {
    l.current || (f.current = Date.now(), l.current = window.setTimeout(() => a?.(), Math.max(0, u.current)));
  };
  return /* @__PURE__ */ h(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-toast", i].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: p,
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const al = ["default", "withAction", "focusedPaused"];
export {
  Ge as ActionBar,
  Mo as ActionBarStates,
  md as ActivityLog,
  ud as ActivityLogStates,
  Ai as AmountField,
  vo as AmountFieldStates,
  Bi as AmountKeypad,
  yo as AmountKeypadStates,
  Bn as AmountVisibilityProvider,
  xi as AmountVisibilityToggle,
  mo as AmountVisibilityToggleStates,
  Kn as AmountsHiddenIcon,
  Un as AmountsShownIcon,
  zs as AppointmentIcon,
  Ed as AskButton,
  Rd as AskButtonStates,
  Ln as AskSymbolIcon,
  Gt as BackIcon,
  Oa as BackspaceIcon,
  de as Button,
  Ao as ButtonStates,
  Kt as CalendarIcon,
  Ka as CameraIcon,
  to as ChartIcon,
  uo as Checkbox,
  ho as CheckboxStates,
  Me as ClearIcon,
  Qt as ClockIcon,
  ta as CloseIcon,
  ft as ConfirmSheet,
  Uo as ConfirmSheetStates,
  Yd as ContextBar,
  Ud as ContextBarStates,
  Ma as DangerIcon,
  dd as DataTable,
  ld as DataTableStates,
  jo as DatePicker,
  _o as DatePickerStates,
  Zo as DateQuickChips,
  $o as DateQuickChipsStates,
  Ds as DebtIcon,
  $s as DeltaDownIcon,
  Zs as DeltaUpIcon,
  Yr as Disclosure,
  cd as DisclosureStates,
  ga as DraftIcon,
  Fo as DurationPicker,
  Lo as DurationPickerStates,
  dn as EmptyState,
  Do as EmptyStateStates,
  Aa as EntityApprovedIcon,
  Ye as EntityMark,
  Eo as EntityMarkStates,
  Ba as EntityPendingIcon,
  as as ErrorState,
  bd as ErrorStatesStates,
  ct as ExpandIcon,
  it as FieldErrorIcon,
  io as FileIcon,
  Hd as FilterChips,
  Md as FilterChipsStates,
  lt as ForwardIcon,
  Is as FundBankIcon,
  Vs as FundCashIcon,
  Go as FundPicker,
  Yo as FundPickerStates,
  Fs as FundWalletIcon,
  un as GoogleSignInSlot,
  yd as GoogleSignInSlotStates,
  Pd as GuestShell,
  Bd as GuestShellStates,
  Zd as HeroSurface,
  $d as HeroSurfaceStates,
  oe as IconButton,
  So as IconButtonStates,
  ya as InfoIcon,
  ns as InlineBanner,
  gd as InlineBannerStates,
  Rs as JobFailedIcon,
  sd as KeyValueList,
  od as KeyValueListStates,
  Hn as LONG_PRESS_MS,
  ws as LayersProvider,
  fi as LinkIcon,
  pd as LinkedObjects,
  fd as LinkedObjectsStates,
  wd as LockedDetails,
  Nd as LockedDetailsStates,
  Ie as LockedIcon,
  Xs as MapPinIcon,
  hs as Metric,
  Ld as MetricSmall,
  Dd as MetricSmallStates,
  Fd as MetricStates,
  Xa as MicIcon,
  Ga as MinusIcon,
  Te as Money,
  co as MoneyStates,
  Vi as MonthGrid,
  Ho as MonthGridStates,
  sn as MonthSheet,
  Na as MoreIcon,
  Us as MovementInIcon,
  Ws as MovementOutIcon,
  wo as MovementTypeControl,
  No as MovementTypeControlStates,
  js as NavDeliveryIcon,
  Ts as NavFinanceIcon,
  _s as NavMarketIcon,
  Cs as NavOrdersIcon,
  Ms as NavTodayIcon,
  ro as NoteIcon,
  Sd as NotificationCenter,
  Ad as NotificationCenterStates,
  Od as NotificationsButton,
  zd as NotificationsButtonStates,
  Gn as NotificationsIcon,
  Vd as ObjectCard,
  Id as ObjectCardStates,
  pt as ObjectRow,
  Ro as ObjectRowStates,
  xd as ObjectSheet,
  vd as ObjectSheetStates,
  Wt as OfflineIcon,
  Os as OrderIcon,
  Xd as PageHeader,
  Jd as PageHeaderStates,
  zo as PartyPicker,
  qo as PartyPickerStates,
  oo as PauseIcon,
  zi as PeriodSwitcher,
  Co as PeriodSwitcherStates,
  is as PermissionNotice,
  kd as PermissionNoticeStates,
  Ks as PhoneIcon,
  Ko as PhotoUploader,
  Qo as PhotoUploaderStates,
  Fe as PlusIcon,
  id as PriceTierBuilder,
  rd as PriceTierBuilderStates,
  qs as PriceTierIcon,
  qd as ProjectSwitcher,
  Gd as ProjectSwitcherStates,
  Ti as QuantityStepper,
  Bo as QuantityStepperStates,
  Es as QuoteIcon,
  lo as RTL_FLIP_ICONS,
  po as Radio,
  fo as RadioStates,
  Ys as ReportIcon,
  Ut as RetryIcon,
  Gs as ReviewIcon,
  el as SaveState,
  tl as SaveStateStates,
  Xt as SearchField,
  ko as SearchFieldStates,
  ia as SearchIcon,
  Wr as Section,
  hd as SectionStates,
  ht as SegmentedControl,
  To as SegmentedControlStates,
  ye as SelectedIcon,
  Js as SendIcon,
  X as Sheet,
  Po as SheetStates,
  G as Skeleton,
  Oo as SkeletonStates,
  ed as SlideToConfirm,
  td as SlideToConfirmStates,
  so as SlidersIcon,
  Pr as StatusBadge,
  Wo as StatusBadgeStates,
  ei as StopIcon,
  fe as Surface,
  nd as SurfaceStates,
  Kd as TabBar,
  Qd as TabBarStates,
  Wd as TabBarTab,
  eo as TableIcon,
  yi as TextArea,
  xo as TextAreaStates,
  jt as TextField,
  ad as TextFieldStates,
  jd as Tile,
  _d as TileStates,
  Vo as TimePicker,
  Io as TimePickerStates,
  nl as Toast,
  al as ToastStates,
  go as Toggle,
  bo as ToggleStates,
  Yt as ToneDoneIcon,
  pa as ToneInfoIcon,
  mt as ToneProblemIcon,
  ma as ToneWaitingIcon,
  Ls as TransferIcon,
  ni as TrashIcon,
  Xo as VoiceInput,
  Jo as VoiceInputStates,
  Td as Well,
  Cd as WellStates,
  Qs as WhatsappIcon,
  no as ZoomInIcon,
  ao as ZoomOutIcon,
  kn as ar,
  Zi as currentPeriod,
  se as dateKey,
  ut as daysInMonth,
  J as epochDays,
  Q as formatDateParts,
  st as formatDuration,
  Hs as formatManageAge,
  vt as formatManageDate,
  Ps as formatManageMoney,
  Bs as formatManagePeriod,
  Pe as formatMoney,
  nn as formatPeriod,
  vs as formatTime12,
  on as formatTimeValue,
  xe as fromEpochDays,
  ee as getMoneyTexts,
  He as getToken,
  $i as isSamePeriod,
  As as manageAgeText,
  _i as monthEndOf,
  tn as monthStartOf,
  Si as normalizeAmount,
  qe as normalizePeriod,
  xs as overriddenText,
  bs as overrideTexts,
  ue as parseDateParts,
  Le as periodEnd,
  Et as pluralAr,
  Dt as pluralNouns,
  ks as resetTextOverrides,
  Ce as startOfToday,
  Nt as stepPeriod,
  m as t,
  le as tokens,
  ge as useAmountVisibility,
  ys as useCountUp,
  Ss as useOpenSheetCount,
  zt as usePendingDelay,
  j as usePress,
  Ns as useSheetLayer,
  Cn as useVisualViewport,
  en as weekStartOf
};
