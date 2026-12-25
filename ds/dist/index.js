import { useMemo as Oe, useContext as un, createContext as zn, useState as T, useRef as B, useCallback as pe, useEffect as X, useReducer as Ir, useId as ut, useLayoutEffect as Ce, useImperativeHandle as Rr, Children as Qa, isValidElement as mn, Fragment as Wn } from "react";
import { jsx as t, Fragment as ne, jsxs as c } from "react/jsx-runtime";
import { flushSync as Dr } from "react-dom";
const Ze = {
  color: {
    canvas: "#E8ECEF",
    surface: "#FFFFFF",
    "surface-edge": "#D5DCE0",
    "surface-focus-edge": "#B5CFD4",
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
    "brand-signal-text": "#AF4928",
    "brand-signal-tint": "#F6DDD5",
    "on-anchor": "#FFFFFF",
    "on-anchor-secondary": "#A8C4C9",
    "money-out": "#1A5A66",
    "money-transfer": "#B85B19",
    "status-done-fg": "#0E7550",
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
    "on-dark-action": "#8CCFD6",
    "value-flash-on-anchor": "rgb(255 255 255 / 14%)"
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
    "money-in": "status-done-fg",
    "money-out": "money-out",
    "money-transfer": "money-transfer",
    "money-below": "status-problem-fg",
    "surface-focus": "brand-selected-bg",
    "surface-focus-pressed": "brand-selected-pressed",
    "chart-now-point": "brand-signal",
    "pressed-on-surface": "surface-pressed",
    "pressed-on-canvas": "surface-edge",
    "pressed-on-anchor": "brand-anchor-pressed",
    "selected-bg": "brand-selected-bg",
    "selected-pressed": "brand-selected-pressed",
    "selected-ink": "brand-anchor",
    error: "status-problem-fg",
    "hero-action-bg": "value-flash-on-anchor",
    "hero-divider": "value-flash-on-anchor"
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
        64: 26,
        photo: 40
      }
    },
    "tab-label": {
      font: "text",
      size: 12,
      line: 16,
      weight: 500
    },
    "tab-badge": {
      font: "text",
      size: 11,
      line: 16,
      weight: 600
    }
  },
  space: [
    2,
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
    "row-divider-inset": [
      44,
      28,
      20
    ],
    "hero-padding-phone": 20,
    "hero-padding-tablet": 24,
    "well-padding": 12,
    "tile-padding": 16,
    "card-media-padding": 12,
    "sheet-padding": 20,
    "section-title-to-surface": 8,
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
    "filter-cell-padding": 8,
    "touch-gap-min": 8,
    "touch-gap-driver": 12,
    "month-grid-margin": 0,
    "action-bar-padding-inline": 16,
    "action-bar-padding-block": 12,
    "action-bar-gap": 8,
    "segmented-padding": 4,
    "empty-state-gap": 16,
    "pressed-row-inset": 8,
    "overlay-inset": 4,
    "scroll-peek-min": 24,
    "route-stop-gap": 20,
    "scroll-end-padding": 16,
    "statement-indent": 16,
    "tab-padding-top": 6,
    "tab-label-gap": 2,
    "tab-padding-bottom": 8,
    "tab-badge-padding": 4,
    "ask-turn-gap": 24,
    "ask-measure": 328,
    "ask-scroll-jump-after": 160,
    "ask-bubble-padding-block": 10
  },
  radius: {
    "2xs": 4,
    xs: 6,
    sm: 8,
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
    "max-stacked-sheets": 2,
    brand: 80
  },
  size: {
    "touch-min": 48,
    "touch-driver": 56,
    "control-xs": 40,
    "control-sm": 48,
    "control-md": 52,
    "control-lg": 56,
    "empty-mark": 48,
    button: 52,
    "button-min-width": 96,
    "icon-button": 48,
    "overlay-button": 32,
    "quick-action": 80,
    "quick-action-min": "4.5em",
    "quick-drawer": 64,
    field: 56,
    "amount-field": 72,
    search: 52,
    chip: 40,
    "menu-min-width": 200,
    "chip-max-width": 200,
    "choice-cell": 72,
    "choice-grid-2col-max": 279,
    "filter-cell": 56,
    segmented: 48,
    "segment-min-width": 72,
    "context-bar": 56,
    "bar-button": 40,
    "tab-bar": 64,
    "row-with-mark": 72,
    "receipt-mark": 32,
    "row-plain": 56,
    "dot-signal": 6,
    "chart-now-point": 6,
    "row-text-min-width": 96,
    badge: 24,
    "badge-max-width": 160,
    "icon-movement": 28,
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
    "dot-gallery": 8,
    "tile-height": 152,
    "hero-min-height": 152,
    "horizontal-card-width": 260,
    "handle-width": 36,
    "handle-height": 5,
    "handle-offset": 8,
    "sheet-tablet-width": 560,
    "side-panel-max-width": 360,
    "side-panel-gap": 56,
    "toast-tablet-max-width": 480,
    "chart-height": 160,
    "chart-label-height": 20,
    "bar-max-width": 24,
    "sparkline-height": 24,
    "hero-sparkline-height": 32,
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
    "skeleton-line-body": 12,
    "skeleton-line-caption": 10,
    "skeleton-hero": [
      160,
      32
    ],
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
    "profile-photo-max": 320,
    "driver-photo-tile": 160,
    "photo-tile": 96,
    "row-min-width": 288,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "tile-grid-stack-max": "13rem",
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "tab-indicator": [
      56,
      32
    ],
    "toggle-thumb-off": 16,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
    "line-item-stepper": 160,
    "review-card-1col-max": 239,
    "rating-star": 32,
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
    "day-square": 44,
    "dot-event": 6,
    checkbox: 20,
    "incomplete-stroke": 1.5,
    swatch: 12,
    "row-action-max": 120,
    "swipe-action": 96,
    "statement-row": 40,
    "google-button-max": 400,
    "reputation-line": 20,
    "skeleton-badge": 24,
    "dot-attention-inset": 6,
    "route-column": 20,
    "category-tile": 96,
    "category-icon": 32,
    "listing-card-text-min": "6em",
    "listing-mini-width": 120,
    "empty-state-content-max": 280,
    "splash-lockup": 240,
    "ask-button": 40,
    "ask-button-symbol": 24,
    "micro-symbol": {
      sm: 28,
      lg: 96
    },
    "hero-headline-min-height": 192,
    "ask-landing-symbol": 64
  },
  motion: {
    duration: {
      press: 80,
      "press-out": 160,
      xs: 120,
      sm: 200,
      md: 280,
      lg: 360
    },
    exit: {
      xs: 80,
      sm: 120,
      md: 200,
      lg: 250
    },
    ease: {
      micro: "cubic-bezier(.22,1,.36,1)",
      exit: "cubic-bezier(.4,0,1,1)",
      move: "cubic-bezier(.65,0,.35,1)",
      linear: "linear"
    },
    "press-scale": {
      surface: 0.98,
      button: 0.96
    },
    "press-cancel-px": 8,
    "response-max-ms": 100,
    gesture: {
      "release-slope": 4.55,
      "release-min": 160,
      "release-max": 420,
      "velocity-floor": 0.3,
      "sheet-dismiss-ratio": 0.3,
      "sheet-dismiss-velocity": 0.6,
      "overdrag-factor": 0.25,
      "overdrag-max": 24,
      "back-edge": 24,
      "back-commit-ratio": 0.35,
      "back-commit-velocity": 0.5
    },
    screen: {
      forward: 280,
      back: 200,
      "underlay-shift": 0.3,
      "underlay-opacity": 0.6
    },
    tab: {
      out: 120,
      in: 200,
      shift: 8
    },
    stagger: {
      step: 30,
      "max-index": 5,
      shift: 8,
      duration: 200
    },
    presence: {
      enter: 200,
      "enter-delay": 80,
      leave: 120,
      reflow: 200
    },
    value: {
      shift: 6,
      out: 120,
      in: 200,
      overlap: 60,
      flash: 800
    },
    chart: {
      appear: 200,
      morph: 280,
      "labels-in": 120
    },
    track: {
      fill: 280,
      dot: 160,
      "dot-delay": 200,
      "dot-from-scale": 0.6,
      text: 160,
      "text-delay": 280
    },
    "pending-delay": 300,
    "check-draw": 300,
    landed: {
      color: "brand-signal-tint",
      frequent: {
        hold: 200,
        fade: 600
      },
      rare: {
        hold: 400,
        fade: 800
      },
      reduced: {
        hold: 1e3,
        fade: 150
      }
    },
    toast: {
      in: 200,
      out: 120,
      shift: 16,
      ms: 3e3,
      "with-action-ms": 5e3
    },
    skeleton: {
      "show-after": 300,
      "min-visible": 500,
      pulse: 1400,
      from: 1,
      to: 0.55,
      "to-content": 200
    },
    spinner: 800,
    dot: 120,
    "opened-fade": 600,
    time: {
      tick: 6e4
    },
    keyboard: 280,
    ask: {
      "receipt-hold": 420
    },
    brand: {
      "offset-max": 32,
      welcome: {
        ms: 900,
        ease: "cubic-bezier(.65,0,.35,1)"
      },
      "first-launch": {
        "enter-android": 120,
        split: {
          ms: 240,
          offset: 16,
          ease: "move"
        },
        join: {
          ms: 240,
          delay: {
            left: 0,
            top: 40,
            bottom: 80,
            right: 160
          }
        },
        "wordmark-out": 120,
        flight: 360,
        "layer-fade": 200,
        "tile-in": 120,
        "tile-in-at": 880,
        "label-in-at": 1e3,
        total: 1e3
      },
      handoff: {
        flight: 360,
        "layer-fade": 200,
        total: 360
      },
      invite: {
        idle: 3e3,
        "max-wait": 2e4,
        turn: -360,
        ms: 1200,
        "signal-extra": 80,
        offset: 24,
        "open-at": 0.35,
        "close-at": 0.65,
        "tip-ms": 5e3
      },
      assemble: {
        ms: 440,
        offset: 32,
        "opacity-end": 0.4,
        delay: {
          left: 0,
          top: 60,
          bottom: 120,
          right: 200
        },
        total: 640
      },
      think: {
        step: 240,
        pause: 120,
        "finish-step": 160,
        angle: -90,
        "caption-after": 6e3
      },
      listen: {
        attack: 50,
        release: 200,
        update: 80,
        "reduced-offset": 8
      }
    },
    tier: {
      "slow-frame": 34,
      "slow-max": 3,
      "min-frames": 15
    },
    "driver-factor": 0.75,
    "max-concurrent": 12,
    "event-wait-max": 400,
    scale: 1,
    "save-hold": 200,
    "save-hold-reduced": 500,
    swipe: {
      slop: 8,
      "axis-ratio": 1.5,
      "open-ratio": 0.5,
      velocity: 0.5
    },
    "hold-confirm": {
      ms: 600
    },
    "drag-lift": {
      scale: 1.04,
      elevation: "float"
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
    "max-signal-per-screen": 4,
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
    "voice-warning-seconds": 50,
    "search-debounce-ms": 250,
    "live-result-ms": 250,
    "recent-searches-max": 5,
    "invite-tip-per-week": 2,
    "invite-tip-dismiss-limit": 2,
    "invite-tip-pause-days": 14,
    "invite-tip-max-total": 6,
    "invite-tip-tap-guard-ms": 500,
    "row-trailing-max-ratio": 0.5,
    "title-max-lines": 2,
    "toast-max-lines": 2,
    "menu-visible-rows": 8,
    "menu-max-options": 15,
    "max-segments": 4,
    "max-wells-per-surface": 2,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
    "amount-hidden-glyphs": 4,
    "sheet-height": [
      "50%",
      "92%"
    ],
    "spinner-arc": 0.75,
    "skeleton-widths": [
      "72%",
      "48%"
    ],
    "chart-area-opacity": 0.08,
    "bar-width-ratio": 0.6,
    "photo-columns": 3,
    "timeline-hours": 48
  }
};
function Le(e) {
  let n = Ze;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const _r = {
  // ---------------------------------------------------------------- B1 finance
  "fund.lastMovement": { kind: "badge", text: "آخر حركة:" },
  "fund.cashDrawer": { kind: "badge", text: "درج الكاش" },
  "fund.bankAccount": { kind: "badge", text: "الحساب البنكي" },
  "fund.walletName": { kind: "badge", text: "المحفظة" },
  "fund.balanceWord": { kind: "screen-reader", text: "الرصيد" },
  "fund.negativeBalance": { kind: "badge", text: "رصيد سالب" },
  "debt.forYou": { kind: "badge", text: "لك" },
  "debt.againstYou": { kind: "badge", text: "عليك" },
  "debt.dueOn": { kind: "help", text: "يستحق {date}" },
  "debt.overdue": { kind: "badge", text: "متأخر" },
  "debt.settled": { kind: "badge", text: "سُدّد" },
  "metric.weekIn": { kind: "title", text: "الداخل هذا الأسبوع" },
  "payment.paid": { kind: "badge", text: "دُفع" },
  "payment.remaining": { kind: "badge", text: "بقي" },
  "sr.listSeparator": { kind: "screen-reader", text: "، " },
  "transfer.arrow": { kind: "badge", text: "←" },
  // القرار 85 §6/ف19: المبلغ نفسه يقرأ «تحويل 20 ديناراً» (من Money)،
  // فالصف يقرأ الطريق بلا تكرار الكلمة: «من درج الكاش إلى الحساب».
  "sr.transferRoute": { kind: "screen-reader", text: "من {from} إلى {to}" },
  "sr.fundHasDraft": { kind: "screen-reader", text: "فيه مسودة" },
  "sr.debtProgress": { kind: "screen-reader", text: "دُفع {paid} من {total}" },
  "title.funds": { kind: "title", text: "الصناديق" },
  "title.debts": { kind: "title", text: "الديون" },
  "state.negativeBalance": { kind: "badge", text: "رصيد سالب" },
  "state.opened": { kind: "badge", text: "فُتح:" },
  "state.pressed": { kind: "badge", text: "مرات الضغط:" },
  "lab.h.movementRow": { kind: "title", text: "صف حركة مالية" },
  // القرار 85 §2.1: شارات صف الحركة — «لم يُحفظ» للمسودة (كانت
  // «مسودة»)، و«ملغاة» للملغاة، و«صارت تحت الصفر» للحركة التي
  // عبّرت الصندوق (تعرضها الشاشة عبر خانة الشارة وحدها).
  "movement.badgeUnsaved": { kind: "badge", text: "لم يُحفظ" },
  "movement.badgeCancelled": { kind: "badge", text: "ملغاة" },
  "movement.badgeBelowZero": { kind: "badge", text: "صارت تحت الصفر" },
  // §6: القارئ يسمع «ملغاة، كان المبلغ 7 دنانير».
  "movement.wasAmount": { kind: "screen-reader", text: "كان المبلغ" },
  "lab.h.transferRow": { kind: "title", text: "صف تحويل صندوقين" },
  "lab.h.fundCard": { kind: "title", text: "بطاقة صندوق ورصيده" },
  "lab.h.debtCard": { kind: "title", text: "بطاقة دين ودفعاته" },
  "lab.h.debtSummary": { kind: "title", text: "ملخص الديون" },
  "lab.h.paymentProgress": { kind: "title", text: "شريط تقدم السداد" },
  "lab.h.financeCompose": { kind: "title", text: "تركيب شاشة المالية" },
  // ------------------------------------- B1 (ROLLOUT-1 2.3): the action row P6.1
  "lab.h.actionRow": { kind: "title", text: "صف الأفعال (P6.1)" },
  "actionRow.ordersPrimary": { kind: "button", text: "أضف طلباً لليوم" },
  "actionRow.ordersPrimaryThursday": { kind: "help", text: "أضف طلباً ليوم الخميس" },
  "actionRow.ordersSecondary": { kind: "button", text: "المنتجات" },
  "actionRow.bookDelivery": { kind: "button", text: "احجز توصيلاً" },
  "actionRow.driverBalances": { kind: "button", text: "مبالغ لدى السائقين" },
  "actionRow.ordersGroup": { kind: "screen-reader", text: "إجراءات الطلبات" },
  "actionRow.deliveryGroup": { kind: "screen-reader", text: "إجراءات التوصيل" },
  "actionRow.addFull": { kind: "screen-reader", text: "أضف طلباً ليوم الخميس 24/12/2026" },
  "actionRow.heroPendingYou": { kind: "badge", text: "بانتظار قرارك" },
  "state.oneButton": { kind: "badge", text: "زر واحد" },
  "state.twoButtons": { kind: "badge", text: "زران" },
  "state.withHero": { kind: "help", text: "مع بطل — الأول tone=anchor" },
  "state.noHero": { kind: "help", text: "بلا بطل — الأول primary" },
  "state.rowDisabled": { kind: "badge", text: "الأول معطّل" },
  // -------------------------------------------------- B2 orders & appointments
  "order.delivery": { kind: "badge", text: "التسليم" },
  "order.deliver": { kind: "button", text: "سلّم الطلب" },
  "order.duration": { kind: "badge", text: "موعد بمدة" },
  "order.today": { kind: "badge", text: "اليوم" },
  "order.tomorrow": { kind: "badge", text: "غداً" },
  "order.yesterday": { kind: "badge", text: "أمس" },
  "agenda.noTime": { kind: "title", text: "بلا وقت" },
  "agenda.emptyDay": { kind: "empty", text: "مواعيد هذا اليوم تظهر هنا." },
  "agenda.emptyAll": { kind: "empty", text: "لا عناصر في هذه الفترة." },
  "slot.morning": { kind: "title", text: "صباحاً" },
  "slot.evening": { kind: "title", text: "مساءً" },
  "slot.empty": { kind: "empty", text: "لا أوقات متاحة في هذا اليوم." },
  "minute.one": { kind: "badge", text: "دقيقة" },
  "minute.few": { kind: "badge", text: "دقائق" },
  "hour.one": { kind: "badge", text: "ساعة" },
  "hour.two": { kind: "badge", text: "ساعتان" },
  "hour.few": { kind: "badge", text: "ساعات" },
  "sr.weekStripToday": { kind: "screen-reader", text: "اليوم" },
  "sr.weekStripItems": { kind: "screen-reader", text: "{counted}" },
  "sr.slotUnavailable": { kind: "screen-reader", text: "غير متاح" },
  "sr.statusTrackStages": { kind: "screen-reader", text: "المراحل" },
  "sr.statusTrackStep": { kind: "screen-reader", text: "المرحلة {n} من {m}" },
  "sr.statusTrackOf": { kind: "screen-reader", text: "من {m}" },
  "sr.timelineItems": { kind: "screen-reader", text: "عناصر اليوم بالترتيب" },
  "sr.timelineNow": { kind: "screen-reader", text: "الآن" },
  "orders.listView": { kind: "badge", text: "القائمة" },
  "orders.calendarView": { kind: "badge", text: "التقويم" },
  "orders.all": { kind: "badge", text: "الكل" },
  "orders.active": { kind: "badge", text: "الجارية" },
  "orders.log": { kind: "badge", text: "السجل" },
  "state.selected": { kind: "badge", text: "المحدد:" },
  "lab.h.orderCard": { kind: "title", text: "بطاقة طلب" },
  "lab.h.weekStrip": { kind: "title", text: "شريط أيام الأسبوع" },
  "lab.h.dayTimeline": { kind: "title", text: "جدول اليوم بالساعات" },
  "lab.h.agendaList": { kind: "title", text: "قائمة عناصر بالأيام" },
  "lab.h.slotPicker": { kind: "title", text: "أوقات متاحة للاختيار" },
  "lab.h.ordersCompose": { kind: "title", text: "تركيب شاشة الطلبات" },
  // ---------------------------------------------------------------- B3 delivery
  "delivery.to": { kind: "badge", text: "إلى" },
  "delivery.fromWord": { kind: "badge", text: "من" },
  "delivery.from": { kind: "help", text: "من {area} · {desc}" },
  "delivery.reviewQuotes": { kind: "button", text: "راجع العروض" },
  "quote.offerFrom": { kind: "screen-reader", text: "عرض من {label}" },
  "quote.approved": { kind: "screen-reader", text: "معتمد" },
  "quote.resultSentence": { kind: "help", text: "بالقبول يبدأ السائق المهمة." },
  "quote.accept": { kind: "button", text: "اقبل العرض" },
  "quote.reject": { kind: "button", text: "ارفض" },
  "quote.expiry": { kind: "help", text: "ينتهي {time}" },
  "quote.expiringSoon": { kind: "badge", text: "ينتهي قريباً" },
  "quote.acceptOutcome": { kind: "help", text: "بالقبول يبدأ السائق المهمة." },
  "quote.rejected": { kind: "badge", text: "مرفوض" },
  "quote.superseded": { kind: "badge", text: "مستبدل" },
  "quote.expired": { kind: "badge", text: "انتهى" },
  "issue.title": { kind: "title", text: "تعذّر التسليم" },
  "issue.reason": { kind: "badge", text: "السبب" },
  "issue.proposed": { kind: "badge", text: "الإجراء المقترح" },
  "issue.awaitingOwner": { kind: "help", text: "بانتظار موافقة المالك" },
  "issue.agreedAt": { kind: "help", text: "وافقت · {time}" },
  "issue.rejectedAt": { kind: "help", text: "رفضت · {time}" },
  "contact.call": { kind: "button", text: "اتصل" },
  "contact.whatsapp": { kind: "button", text: "واتساب" },
  "contact.marketNote": { kind: "help", text: "الشراء والتواصل خارج Micro." },
  "contact.copyNumber": { kind: "button", text: "انسخ رقم {name}" },
  "contact.copied": { kind: "help", text: "انتهى النسخ" },
  "contact.callSheetTitle": { kind: "title", text: "اتصل بـ{name}" },
  "contact.cannotCallHere": { kind: "help", text: "لا يمكن الاتصال من هذا الجهاز." },
  "contact.copyNumberAction": { kind: "button", text: "انسخ الرقم" },
  "contact.callFromDevice": { kind: "help", text: "اتصل من هاتفك بعد النسخ" },
  "contact.closeSheet": { kind: "button", text: "أغلق" },
  "contact.a5Number": { kind: "help", text: "أ5: سطر الرقم مع النسخ" },
  "contact.a5NumberDriver": { kind: "help", text: "أ5: الرقم عند السائق (56)" },
  "contact.a5Message": { kind: "help", text: "أ5: رسالة واتساب جاهزة" },
  "contact.a5WaLabel": { kind: "help", text: "أ5: تسمية واتساب مخصصة" },
  "contact.a5WaLabelValue": { kind: "button", text: "ذكّره عبر واتساب" },
  "contact.a5CallOnly": { kind: "help", text: "أ5: الاتصال وحده (قنوات)" },
  "contact.a5NoCall": { kind: "help", text: "أ5: جهاز لا يتصل — ورقة" },
  // ---------------- B3 (ROLLOUT-1 2.3): ContactBar options, market 2.1.7
  "contact.outOfHours": { kind: "help", text: "خارج ساعات التواصل ({hours})، قد يتأخر الرد." },
  "contact.dailyLimit": { kind: "help", text: "تجاوزت حد التواصل اليومي. حاول غداً." },
  "contact.numberError": { kind: "error", text: "تعذّر الوصول للرقم. حاول مرة أخرى." },
  "contact.copiedSr": { kind: "screen-reader", text: "نُسخ الرقم" },
  "contact.m09Sticky": { kind: "help", text: "M-09: ثابت أسفل الشاشة الفرعية" },
  "contact.a9Primary": { kind: "help", text: "A9: القناة الممتلئة أولاً" },
  "contact.a9Status": { kind: "help", text: "A9: سطر حالة فوق الزرين" },
  "contact.a9NumberBottom": { kind: "help", text: "A9: سطر الرقم تحت الزرين" },
  "contact.a9Disabled": { kind: "help", text: "A9: الحد اليومي معطّل" },
  "order.attentionSr": { kind: "screen-reader", text: "مطلوب منك" },
  "order.routeArrow": { kind: "screen-reader", text: "إلى" },
  "order.a6Route": { kind: "help", text: "أ6: صف بمسار" },
  "order.a6Attention": { kind: "help", text: "أ6: مسار + مطلوب منك" },
  "order.a6Full": { kind: "help", text: "أ6: الصف الكامل (2.2.12)" },
  "rating.groupName": { kind: "screen-reader", text: "التقييم" },
  "rating.starOf": { kind: "screen-reader", text: "{value} من 5، {label}" },
  "rating.displayOf": { kind: "screen-reader", text: "{value} من 5" },
  "rating.w1": { kind: "help", text: "سيئ جداً" },
  "rating.w2": { kind: "help", text: "سيئ" },
  "rating.w3": { kind: "help", text: "مقبول" },
  "rating.w4": { kind: "help", text: "جيد" },
  "rating.w5": { kind: "help", text: "ممتاز" },
  "common.comma": { kind: "screen-reader", text: "،" },
  "rating.a7Title": { kind: "title", text: "النجوم — التقييم (أ7)" },
  "rating.a7Input": { kind: "help", text: "أ7: إدخال بلا قيمة" },
  "rating.a7Input2": { kind: "help", text: "أ7: إدخال قيمة 4" },
  "rating.a7Display": { kind: "help", text: "أ7: عرض 4" },
  "rating.a7DisplayZero": { kind: "help", text: "أ7: عرض بلا قيمة" },
  "route.fullDay": { kind: "help", text: "يوم كامل" },
  "route.srFrom": { kind: "screen-reader", text: "من:" },
  "route.srTo": { kind: "screen-reader", text: "إلى:" },
  "route.srBefore": { kind: "screen-reader", text: "لم يُستلم بعد" },
  "route.srCarrying": { kind: "screen-reader", text: "مع السائق" },
  "route.srDelivered": { kind: "screen-reader", text: "سُلِّم" },
  "route.openMaps": { kind: "help", text: "افتح عنوان {area} في الخرائط" },
  "route.a8Title": { kind: "title", text: "مسار التوصيل (أ8)" },
  "route.a8Before": { kind: "help", text: "أ8: قبل الجلب" },
  "route.a8Carrying": { kind: "help", text: "أ8: مع السائق" },
  "route.a8Problem": { kind: "help", text: "أ8: تعذّر" },
  "route.a8Delivered": { kind: "help", text: "أ8: سُلِّم" },
  "route.a8Compact": { kind: "help", text: "أ8: السطر المضغوط" },
  "route.a8Provinces": { kind: "help", text: "أ8: المحافظات" },
  "route.a8FullDay": { kind: "help", text: "أ8: يوم كامل" },
  "route.a8MapsQuery": { kind: "help", text: "أ8: روابط الخرائط (د1)" },
  "driver.self": { kind: "badge", text: "أنت" },
  "driver.newDriver": { kind: "badge", text: "سائق جديد" },
  "driver.fixedRoute": { kind: "badge", text: "خط ثابت" },
  "driver.favoriteOf": { kind: "screen-reader", text: "أضف {name} إلى المفضلين" },
  "driver.a9Title": { kind: "title", text: "بطاقة السائق (أ9)" },
  "driver.a9Normal": { kind: "help", text: "أ9: سكون (مع مفضل)" },
  "driver.a9New": { kind: "help", text: "أ9: سائق جديد" },
  "driver.a9Self": { kind: "help", text: "أ9: أنت" },
  "driver.a9Route": { kind: "help", text: "أ9: مع إشارة الخط" },
  "driver.a9Preview": { kind: "help", text: "أ9: معاينة" },
  "driver.a9Fallback": { kind: "help", text: "أ9: بلا صورة (الحرف)" },
  "driver.a9PhotoFailed": { kind: "help", text: "أ9: فشل الصورة (الحرف)" },
  "driver.a9Fav": { kind: "help", text: "أ9: مفضّل محبوب" },
  "driver.a9Guest": { kind: "help", text: "أ9: زائر (بلا قلب)" },
  "nextAction.region": { kind: "screen-reader", text: "الخطوة التالية" },
  /* B3 (ت8، القرار 23): the card's label line specimen label. */
  "nextAction.a10Label": { kind: "help", text: "أ10: تسمية ت8 — بانتظار قرارك" },
  "nextAction.a10Title": { kind: "title", text: "الخطوة التالية (أ10)" },
  "nextAction.a10Confirm": { kind: "help", text: "أ10: قرار (مؤكد)" },
  "nextAction.a10Suggest": { kind: "help", text: "أ10: مع اقتراح مفتوح" },
  "nextAction.a10Own": { kind: "help", text: "أ10: الطرف المقترِح" },
  "nextAction.a10Saving": { kind: "help", text: "أ10: إرسال وحفظ" },
  "nextAction.a10Skeleton": { kind: "help", text: "أ10: تحميل" },
  "nextAction.a10NoAsk": { kind: "help", text: "أ10: بلا مطلوب من هذا الطرف" },
  "nextAction.suggestionRows": { kind: "help", text: "الحالي · المقترح" },
  /* جولة التصليح، عيب 40 (مواصفة التوصيل 3.3 — O-05 §الترتيب العام 5):
     سطر السعر في بداية شريط نموذج الحجز — «السعر المتوقع» وتحته
     Money compact، خانة معلومات غير تفاعلية. */
  "booking.expectedPrice": { kind: "badge", text: "السعر المتوقع" },
  "booking.driverSetsPrice": { kind: "help", text: "يحدد السائق السعر" },
  "evidence.title": { kind: "title", text: "إثبات التسليم" },
  "evidence.takePhoto": { kind: "button", text: "التقط صورة" },
  "evidence.codeLabel": { kind: "help", text: "الرمز من المستلم" },
  "evidence.ownerSentence": { kind: "help", text: "المالك يؤكد التسليم." },
  "evidence.confirm": { kind: "button", text: "أكّد التسليم" },
  "evidence.codeError": { kind: "error", text: "الرمز غير صحيح. اسأل المستلم مرة أخرى." },
  "evidence.entered": { kind: "help", text: "أُدخل الرمز ✓" },
  "evidence.retake": { kind: "help", text: "أعد الالتقاط" },
  "evidence.photoMissing": { kind: "help", text: "لم تُلتقط بعد" },
  "evidence.photoTaken": { kind: "help", text: "صورة مُلتقطة" },
  "location.openMaps": { kind: "button", text: "افتح في الخرائط" },
  "job.priceLabel": { kind: "badge", text: "سعرك" },
  "job.sendQuote": { kind: "button", text: "أرسل العرض" },
  "job.cannotDeliver": { kind: "button", text: "لم أستطع التسليم" },
  "job.sendToOwner": { kind: "button", text: "أرسل للمالك" },
  "job.slideDelivered": { kind: "button", text: "اسحب: تمّ التسليم" },
  "driver.pending": { kind: "badge", text: "بانتظار الاعتماد" },
  "driver.approved": { kind: "badge", text: "معتمد" },
  "driver.rejected": { kind: "badge", text: "مرفوض" },
  "driver.pendingSentence": { kind: "help", text: "طلبك قيد المراجعة. ستصلك الطلبات بعد الاعتماد." },
  "sr.contactCall": { kind: "screen-reader", text: "اتصل بـ{name}" },
  "sr.contactWhatsapp": { kind: "screen-reader", text: "واتساب {name}، يفتح تطبيقاً آخر" },
  "sr.openMaps": { kind: "screen-reader", text: "افتح العنوان في الخرائط، يفتح تطبيقاً آخر" },
  "sr.jobTrack": { kind: "screen-reader", text: "مراحل التوصيل: المرحلة {current} من {total}" },
  "sr.evidenceNotTaken": { kind: "screen-reader", text: "لم تُلتقط بعد" },
  "sr.evidencePhoto": { kind: "screen-reader", text: "صورة" },
  "state.assigned": { kind: "badge", text: "سائق معيّن" },
  "state.decided": { kind: "badge", text: "بعد القرار" },
  "state.awaitingOwner": { kind: "badge", text: "بانتظار المالك" },
  "state.driverBlocked": { kind: "badge", text: "تعذّر" },
  "state.driverActive": { kind: "badge", text: "قيد التنفيذ" },
  "state.driver": { kind: "badge", text: "السائق" },
  "state.stage": { kind: "badge", text: "المرحلة" },
  "visitor.locked": { kind: "badge", text: "زائر" },
  "delivery.requests": { kind: "badge", text: "الطلبات" },
  "delivery.drivers": { kind: "badge", text: "السائقون" },
  "delivery.myBookings": { kind: "badge", text: "حجوزاتي" },
  "delivery.bookingDetail": { kind: "badge", text: "تفاصيل الحجز" },
  "delivery.fFrom": { kind: "button", text: "من: أي محافظة" },
  "delivery.fTo": { kind: "button", text: "إلى: أي محافظة" },
  "delivery.fToday": { kind: "button", text: "اليوم: أي يوم" },
  "delivery.fCar": { kind: "button", text: "السيارة: أي نوع" },
  "delivery.fFavorites": { kind: "badge", text: "المفضلون" },
  "delivery.resultCount": { kind: "help", text: "12 سائقاً" },
  "delivery.priceChange": { kind: "badge", text: "سعر جديد" },
  "delivery.arrived": { kind: "badge", text: "وصل" },
  "delivery.approve": { kind: "button", text: "وافق" },
  "delivery.allFine": { kind: "button", text: "كل شيء سليم" },
  "delivery.upcoming": { kind: "title", text: "القادمة" },
  "delivery.stConfirmed": { kind: "badge", text: "مؤكد" },
  "delivery.stAwaiting": { kind: "badge", text: "بانتظار السائق" },
  "delivery.deadlineLine": { kind: "help", text: "ينتهي الرد بعد ساعتين" },
  "delivery.waMessage": { kind: "help", text: "مرحباً عمر، سؤال عن الطلب 20931" },
  "delivery.plateLabel": { kind: "badge", text: "اللوحة 23-4567" },
  "delivery.plateHint": { kind: "help", text: "تأكد منها قبل تسليم الغرض." },
  "delivery.orderType": { kind: "badge", text: "توصيل" },
  "delivery.pickupAt": { kind: "help", text: "الجلب" },
  "delivery.arriveBy": { kind: "help", text: "الوصول" },
  "delivery.loadLabel": { kind: "help", text: "الحمولة" },
  "delivery.driverView": { kind: "badge", text: "وضع السائق" },
  "lab.h.statusTrack": { kind: "title", text: "مسار الحالة" },
  "lab.h.contactBar": { kind: "title", text: "اتصال وواتساب" },
  "lab.h.driverApprovalStatus": { kind: "title", text: "حالة اعتماد السائق" },
  "lab.h.deliveryCompose": { kind: "title", text: "تركيب شاشة التوصيل" },
  // ------------------------------------------------------------------ B4 market
  "listing.perUnit": { kind: "badge", text: "/ {unit}" },
  "listing.from": { kind: "badge", text: "من" },
  "listing.unavailable": { kind: "badge", text: "غير متوفر" },
  "listing.byRequest": { kind: "badge", text: "بالطلب" },
  "tier.from": { kind: "badge", text: "من" },
  "tier.to": { kind: "badge", text: "إلى" },
  "tier.pricePerUnit": { kind: "badge", text: "السعر للعبوة" },
  "tier.andAbove": { kind: "badge", text: "فما فوق" },
  "tier.tableName": { kind: "title", text: "شرائح السعر" },
  // A9 (السوق 2.1.4): عمودا from والصف المبرز (ت10 — القرار 23)
  "tier.quantity": { kind: "badge", text: "الكمية" },
  "tier.unitPrice": { kind: "badge", text: "سعر الوحدة" },
  // The quantity cell's reading «من {n} {unit}» — same phrase pattern
  // and kind as the Builder's tier.fromRow (title): the counted quantity
  // line, not a pill label (badge's two words cannot carry unit + count).
  "tier.fromQty": { kind: "title", text: "من {n} {unit}" },
  "tier.yours": { kind: "badge", text: "كميتك" },
  "tier.highlightSr": { kind: "screen-reader", text: "الشريحة المطابقة لكميتك" },
  "supplier.oneOffer": { kind: "badge", text: "عرض واحد" },
  "supplier.twoOffers": { kind: "badge", text: "عرضان" },
  "supplier.offers": { kind: "badge", text: "{n} عروض" },
  "supplier.offersMany": { kind: "badge", text: "{n} عرضاً" },
  // A9 (السوق 2.1.6): سطر المورد داخل التفاصيل
  "supplier.verified": { kind: "badge", text: "موثّق" },
  "gallery.imageOf": { kind: "screen-reader", text: "صورة {current} من {total}" },
  "gallery.prev": { kind: "screen-reader", text: "السابق" },
  "gallery.next": { kind: "screen-reader", text: "التالي" },
  "gallery.close": { kind: "screen-reader", text: "أغلق الصور" },
  "gallery.zoomIn": { kind: "screen-reader", text: "كبّر" },
  "gallery.zoomOut": { kind: "screen-reader", text: "صغّر" },
  "gallery.loadFailed": { kind: "error", text: "لم تُحمَّل الصورة." },
  "report.title": { kind: "title", text: "أبلغ عن العرض" },
  "report.details": { kind: "badge", text: "تفاصيل" },
  "report.detailsOptional": { kind: "help", text: "اختياري" },
  // A9 (السوق 2.1.8): التفاصيل الإلزامية لسبب واحد («سبب آخر»)
  "report.detailsRequired": { kind: "error", text: "اكتب تفاصيل السبب." },
  "report.send": { kind: "button", text: "أرسل البلاغ" },
  "report.chooseReason": { kind: "error", text: "اختر سبب البلاغ" },
  "report.sent": { kind: "success", text: "أُرسل البلاغ" },
  "editor.photos": { kind: "badge", text: "الصور" },
  "editor.listingName": { kind: "badge", text: "اسم العرض" },
  "editor.unit": { kind: "badge", text: "العبوة" },
  "editor.singlePrice": { kind: "badge", text: "سعر واحد" },
  "editor.tiers": { kind: "badge", text: "شرائح" },
  "editor.pricePerUnit": { kind: "badge", text: "السعر للعبوة" },
  "editor.sendReview": { kind: "button", text: "أرسل للمراجعة" },
  "editor.sendEdit": { kind: "button", text: "أرسل التعديل" },
  "editor.editTitle": { kind: "title", text: "عدّل العرض" },
  "editor.newTitle": { kind: "title", text: "عرض جديد" },
  "editor.unitHint": { kind: "placeholder", text: "كرتونة 12 قطعة" },
  "editor.priceMode": { kind: "badge", text: "السعر" },
  "editor.available": { kind: "badge", text: "متوفر" },
  "editor.description": { kind: "badge", text: "الوصف" },
  "editor.nameRequired": { kind: "error", text: "اكتب اسم العرض." },
  "editor.unitRequired": { kind: "error", text: "اكتب العبوة." },
  "editor.priceRequired": { kind: "error", text: "اكتب السعر." },
  "editor.photoRequired": { kind: "error", text: "أضف صورة واحدة على الأقل." },
  "listing.reviewPending": { kind: "badge", text: "قيد المراجعة" },
  "listing.approved": { kind: "badge", text: "معتمد" },
  "listing.rejected": { kind: "badge", text: "مرفوض" },
  "listing.editPending": { kind: "help", text: "تعديل قيد المراجعة" },
  "listing.editRejected": { kind: "badge", text: "رُفض التعديل" },
  // A9 (السوق 2.1.1): بطاقة الإعلان — السطر الأفقي وعلاماته
  "listing.priceOnRequest": { kind: "help", text: "السعر عند التواصل" },
  "listing.staleHint": { kind: "help", text: "قد لا يكون محدّثاً" },
  "listing.noLonger": { kind: "help", text: "لم يعد متاحاً" },
  /* R2 §2 («غير متاح»): كلمة السعر في البطاقة غير المتاحة — بلون ثانوي
   * بلا خط السعر العريض، مثل «السعر عند التواصل» لا «—». */
  "listing.unavailablePrice": { kind: "help", text: "غير متاح" },
  "listing.remove": { kind: "button", text: "أزل" },
  "listing.saveOf": { kind: "screen-reader", text: "احفظ الإعلان، {name}" },
  "listing.verifiedWord": { kind: "screen-reader", text: "موثّق" },
  "listing.deliversWord": { kind: "screen-reader", text: "يوصّل" },
  "sr.galleryRegion": { kind: "screen-reader", text: "معرض" },
  "sr.tierTable": { kind: "screen-reader", text: "شرائح السعر" },
  "lab.h.listingCard": { kind: "title", text: "بطاقة عرض" },
  "lab.h.gallery": { kind: "title", text: "صور العرض والعارض" },
  "lab.h.priceTierTable": { kind: "title", text: "جدول شرائح السعر" },
  "lab.h.supplierHeader": { kind: "title", text: "رأس صفحة المورد" },
  "lab.h.reportSheet": { kind: "title", text: "ورقة الإبلاغ" },
  "lab.h.listingStatusBadge": { kind: "title", text: "شارة حالة العرض" },
  "lab.h.marketCompose": { kind: "title", text: "تركيب شاشة السوق" },
  // ------------------------------- B3 (السوق 2.1.2): شبكة الأقسام M-01
  "lab.h.categoriesGrid": { kind: "title", text: "شبكة الأقسام (M-01)" },
  "market.categoriesGrid": { kind: "help", text: "صفّان من 4، و«المزيد» رابط" },
  "market.categoriesGridRow1": { kind: "help", text: "الافتراضي صف واحد (العمليات)" },
  "market.categoriesGroup": { kind: "screen-reader", text: "الأقسام" },
  // A9 (السوق 2.1.1): حديقة بطاقة السوق
  "lab.h.marketCard": { kind: "title", text: "بطاقة السوق (2.1.1)" },
  "market.marketCard": { kind: "help", text: "المربعة بخياراتها وزر الحفظ الحي" },
  "market.miniRail": { kind: "help", text: "البطاقة المصغرة (شاهدتها مؤخراً)" },
  // A9 (السوق 2.1.11): حديقة باني الشرائح
  "lab.h.marketTierBuilder": { kind: "title", text: "باني الشرائح (2.1.11)" },
  "market.tierFromModel": { kind: "help", text: "نموذج «من كمية» بحدود السوق (2 و6)" },
  "market.tierMinOrder": { kind: "badge", text: "أقل طلب" },
  "market.tierCount": { kind: "badge", text: "الشرائح:" },
  // القسم 6 (السوق M-09): عينة تفاصيل الإعلان — أفعال الشاشة وورقة more†
  "lab.h.m09": { kind: "title", text: "تفاصيل الإعلان (M-09)" },
  // بند 103 (نمط إصلاح #73 — «جُمل المواصفة الحرفية تتقدم على التخمين»،
  // ملاحظة تصنيف رأس ar.ts): الثلاثة جُمل وصفية تامة لا تلميحات تشغيل ≤8،
  // فجنسها الصحيح sentence (≤16، كسوابق d.cancel_op وd.undo_delivery):
  // m09Hint وصف عينة المختبر، وnonBinding وbridgeNote «السطر الثابت»
  // حرفياً من مواصفة السوق §2.2.7 (سطرا 1299 و1321) فلا يُقصّان — النص
  // كما هو والجنس يتبع طبيعته.
  "market.m09Hint": { kind: "sentence", text: "الشريط الفرعي بـmore†، والمعرض تحت الشريط، والحفظ وحده فوق الصورة، واللاصق بلا TabBar" },
  "market.detailTitle": { kind: "title", text: "تفاصيل الإعلان" },
  "market.moreOptions": { kind: "title", text: "خيارات الإعلان" },
  "market.share": { kind: "button", text: "شارك" },
  "market.reportListing": { kind: "button", text: "أبلغ عن الإعلان" },
  "market.shared": { kind: "success", text: "نُسخ الرابط" },
  "market.reported": { kind: "success", text: "أبلغت عن هذا الإعلان." },
  "market.dealInfo": { kind: "title", text: "معلومات التعامل" },
  "market.quantityLabel": { kind: "title", text: "الكمية ({unit})" },
  "market.estimate": { kind: "help", text: "القيمة التقديرية:" },
  "market.nonBinding": { kind: "sentence", text: "تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد." },
  "market.similar": { kind: "title", text: "إعلانات مشابهة" },
  "market.bridgeNote": { kind: "sentence", text: "Micro يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع." },
  "market.showMore": { kind: "button", text: "عرض المزيد" },
  "market.showLess": { kind: "button", text: "اعرض أقل" },
  "market.saveToggled": { kind: "screen-reader", text: "محفوظ" },
  // -------------------------------------------------------- B5 review & admin
  "review.newListing": { kind: "badge", text: "عرض جديد" },
  "review.editListing": { kind: "badge", text: "تعديل عرض" },
  "review.newDriver": { kind: "badge", text: "سائق جديد" },
  "review.report": { kind: "badge", text: "بلاغ" },
  "review.sinceAgo": { kind: "help", text: "منذ {duration}" },
  "review.emptyQueue": { kind: "empty", text: "لا شيء ينتظر المراجعة." },
  "review.emptyReports": { kind: "empty", text: "لا بلاغات." },
  "review.beforeApprove": { kind: "title", text: "بنود التحقق" },
  "review.firstListing": { kind: "badge", text: "أول عرض" },
  "review.verificationCall": { kind: "help", text: "أجريت اتصال التحقق مع المورد" },
  "review.tickAllFirst": { kind: "help", text: "أشّر على كل البنود أولاً." },
  "review.decisionReason": { kind: "badge", text: "سبب القرار" },
  "review.approve": { kind: "button", text: "اعتمد العرض" },
  "review.reject": { kind: "button", text: "ارفض العرض" },
  "review.sendRejection": { kind: "button", text: "أرسل الرفض" },
  "review.approvedToast": { kind: "success", text: "اعتُمد العرض" },
  "review.rejectedToast": { kind: "success", text: "رُفض العرض" },
  "review.writeReason": { kind: "error", text: "اكتب سبب القرار." },
  "reportItem.one": { kind: "badge", text: "بلاغ" },
  "reportItem.two": { kind: "badge", text: "بلاغان" },
  "reportItem.few": { kind: "badge", text: "{count} بلاغات" },
  "driverReview.approve": { kind: "button", text: "اعتمد السائق" },
  "driverReview.reject": { kind: "button", text: "ارفض" },
  "driverReview.approvedToast": { kind: "success", text: "اعتُمد السائق" },
  "driverReview.attachments": { kind: "title", text: "المرفقات" },
  "sr.unread": { kind: "screen-reader", text: "غير مقروء" },
  "sr.reviewItems": { kind: "screen-reader", text: "{count} بنود، أُشّر على {ticked}" },
  "lab.h.reviewQueueItem": { kind: "title", text: "صف طابور المراجعة" },
  "lab.h.decisionCard": { kind: "title", text: "ورقة قرار الاعتماد" },
  "lab.h.driverApprovalCard": { kind: "title", text: "ورقة اعتماد سائق" },
  "lab.h.reportItem": { kind: "title", text: "صف عرض مبلَّغاً" },
  "lab.h.reviewCompose": { kind: "title", text: "تركيب شاشة المراجعة" },
  // ------------------------------------------------------------------ B6 Ask
  "ask.title": { kind: "title", text: "اسأل مايكرو" },
  // screen-reader لا badge: مدخل القارئ هو aria-label لمربع الكتابة (AskPanel.tsx)،
  // قناة القارئ الحقيقية كجيرانه ask.you وask.microPrefix — بلا سقف كلمات
  // لأنه ليس شارة مرسومة أصلاً (بقي التصنيف القديم من عهد «اسأل Micro»).
  "ask.askMicro": { kind: "screen-reader", text: "اكتب سؤالك لمايكرو" },
  "ask.contextPrefix": { kind: "help", text: "تسأل عن: {context}" },
  "ask.you": { kind: "screen-reader", text: "أنت:" },
  "ask.notSent": { kind: "error", text: "لم يُرسل" },
  "ask.resend": { kind: "button", text: "أعد الإرسال" },
  "ask.microPrefix": { kind: "screen-reader", text: "Micro:" },
  "ask.incomplete": { kind: "error", text: "لم يكتمل الجواب." },
  "ask.retry": { kind: "button", text: "أعد المحاولة" },
  "ask.howCalculated": { kind: "button", text: "كيف حُسبت؟" },
  "ask.numberSource": { kind: "title", text: "مصدر الرقم" },
  "ask.fullTable": { kind: "button", text: "الجدول كاملاً" },
  "ask.gone": { kind: "help", text: "لم يعد موجوداً" },
  "ask.limitPermission": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع." },
  "ask.limitData": { kind: "help", text: "لا أملك بيانات كافية لهذا السؤال." },
  "ask.recordVoice": { kind: "screen-reader", text: "سجّل صوتاً" },
  "ask.send": { kind: "screen-reader", text: "أرسل" },
  "ask.close": { kind: "button", text: "أغلق اسأل مايكرو" },
  "ask.historyTitle": { kind: "button", text: "المحادثات السابقة" },
  "ask.button_name": { kind: "button", text: "اسأل مايكرو" },
  "ask.fieldPlaceholder": { kind: "placeholder", text: "اكتب سؤالك…" },
  // MICRO-ASK-CHAT-1.0 §2.4 (0.20.0): after caption-after the thinking
  // line «ما زلت أبحث…» beside the symbol.
  "ask.thinkingStill": { kind: "help", text: "ما زلت أبحث…" },
  // §2.3 (التمرير): the scroll-to-latest arrow above the box — the
  // reader hears where it goes.
  "ask.jumpLatest": { kind: "screen-reader", text: "اذهب إلى آخر المحادثة" },
  // §3.3 (decision 9): the field's hint by situation — the app owns WHICH
  // holds (the normal text only while the actions truly work).
  "ask.hintNormal": { kind: "placeholder", text: "اسأل أو اطلب…" },
  "ask.hintQuestion": { kind: "placeholder", text: "أو اكتب جوابك…" },
  "ask.hintCard": { kind: "placeholder", text: "أو اكتب ما تريد تغييره…" },
  // §4.2 (القرار 84) — وضع المبلغ في مربع الكتابة نفسه: الرقم number-lg
  // والوحدة في النهاية، ولوحة الأرقام تحت المربع. الصفر لا يُرسل أبداً.
  "ask.amountEntry": { kind: "screen-reader", text: "اكتب المبلغ" },
  "ask.amountPlaceholder": { kind: "placeholder", text: "0.000" },
  // زر keyboard والمبلغ فارغ: «يرجع إلى الكتابة العادية، لمن يريد «مش
  // متذكر»» — الوضع ملك التطبيق فيبلّغه onModeChange.
  "ask.backToWriting": { kind: "button", text: "رجوع إلى الكتابة" },
  // AskDraftCard (MICRO-ASK-CHAT-1.0 §5، القرار 84): الشارات كلمتان
  // (خطة 8-و) والأزرار ثلاث والأزرار ذات العدد بنمط {count}.
  // AskReplies (MICRO-ASK-CHAT-1.0 §4.1، القرار 84): اسم المجموعة للقارئ.
  "askReplies.group": { kind: "screen-reader", text: "اختر جوابك" },
  "lab.h.askReplies": { kind: "title", text: "أزرار جواب مايكرو" },
  "askDraft.badgeUnsaved": { kind: "badge", text: "لم يُحفظ" },
  "askDraft.badgeSaved": { kind: "badge", text: "خُفظ" },
  "askDraft.badgeMissing": { kind: "badge", text: "ناقص" },
  "askDraft.badgeEditing": { kind: "badge", text: "تعديل" },
  "askDraft.badgeUnknown": { kind: "badge", text: "لم نتأكد" },
  "askDraft.badgeNotDone": { kind: "badge", text: "لم يُنفَّذ" },
  "askDraft.confirm": { kind: "button", text: "تأكيد" },
  "askDraft.confirmAll": { kind: "button", text: "تأكيد الكل ({count})" },
  "askDraft.completeMissing": { kind: "button", text: "أكمل الناقص" },
  "askDraft.done": { kind: "button", text: "تم" },
  "askDraft.saving": { kind: "button", text: "يحفظ…" },
  "askDraft.retryRest": { kind: "button", text: "أعد محاولة الباقي" },
  "askDraft.verify": { kind: "button", text: "تحقّق" },
  "askDraft.prepare": { kind: "button", text: "جهّزها" },
  "askDraft.open": { kind: "button", text: "افتحها" },
  "askDraft.undo": { kind: "button", text: "تراجع" },
  "askDraft.edit": { kind: "button", text: "تعديل" },
  "askDraft.cancel": { kind: "button", text: "إلغاء" },
  "askDraft.back": { kind: "button", text: "لا، ارجع" },
  "askDraft.undoEdit": { kind: "button", text: "تراجع عن التعديل" },
  "askDraft.choose": { kind: "button", text: "اختر" },
  "askDraft.allDetails": { kind: "button", text: "كل التفاصيل ({count})" },
  "askDraft.allThings": { kind: "button", text: "كل الأشياء ({count})" },
  // §5.2: الكلمة مع اللون دائماً — «تأكّد منه» تحت قيمة غير مؤكدة.
  "askDraft.confirmIt": { kind: "help", text: "تأكّد منه" },
  // §5.5: سطر التحذير للفعل الذي لا تراجع عنه (القرار 6).
  "askDraft.warningIrreversible": { kind: "help", text: "لا يمكن التراجع بعد التنفيذ." },
  // §5.3: «نتيجة غير معروفة» — لا تُعرض «لم يُحفظ» قبل التحقق أبداً.
  "askDraft.unknownLine": { kind: "help", text: "انقطع الاتصال. نتحقق هل حُفظت." },
  "askDraft.offlineLine": { kind: "help", text: "لا يوجد اتصال. البطاقة تنتظرك، وتؤكّدها حين يرجع." },
  "askDraft.failedLine": { kind: "error", text: "لم يكتمل الحفظ. لم يتغير شيء في أرقامك." },
  // §5.4: أسطر الإيصال الخمسة (note من التطبيق يغطيها عند الحاجة).
  "askDraft.receiptSaved": { kind: "help", text: "حُفظ" },
  "askDraft.receiptCancelled": { kind: "help", text: "أُلغي. لم يُحفظ شيء" },
  "askDraft.receiptUndone": { kind: "help", text: "تراجعت عنه" },
  "askDraft.receiptHeld": { kind: "help", text: "لم يُحفظ. ينتظر تأكيدك" },
  "askDraft.receiptExpired": { kind: "help", text: "لم يُؤكَّد في وقته" },
  "ask.stopAnswer": { kind: "button", text: "أوقف الإجابة" },
  "ask.stateBusy": { kind: "badge", text: "مايكرو يعمل" },
  "ask.stateScreen": { kind: "badge", text: "الشاشة الكاملة" },
  "state.offline": { kind: "badge", text: "بلا اتصال" },
  "ask.offline": { kind: "error", text: "الاتصال انقطع." },
  "ask.thinkingSr": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.howCalculated": { kind: "screen-reader", text: "كيف حُسبت {label}" },
  "sr.askAbout": { kind: "screen-reader", text: "اسأل مايكرو عن {label}" },
  "lab.h.askPanel": { kind: "title", text: "لوحة المساعد Ask" },
  "lab.h.askContextChip": { kind: "title", text: "رقاقة سياق السؤال" },
  // MICRO-ASK-CHAT-1.0 §2.1 — the caption sample's row label (the
  //  two-line header mode).
  "lab.h.askContextChipCaption": { kind: "title", text: "سطران: المشروع والتعليق" },
  "lab.h.askUserMessage": { kind: "title", text: "رسالة المستخدم" },
  "lab.h.askAnswer": { kind: "title", text: "جواب Micro النصي" },
  "lab.h.askComputedResult": { kind: "title", text: "رقم محسوب ومصدره" },
  "lab.h.askInlineTable": { kind: "title", text: "جدول داخل الجواب" },
  "lab.h.askNavResult": { kind: "title", text: "كائن من الجواب" },
  "lab.h.askDraftCard": { kind: "title", text: "مسودة من الجواب" },
  "lab.h.askLimit": { kind: "title", text: "جواب خارج الصلاحيات" },
  "lab.h.askThinking": { kind: "title", text: "انتظار الجواب" },
  "lab.h.askAboutThis": { kind: "title", text: "زر اسأل عنه" },
  "lab.h.askCompose": { kind: "title", text: "تركيب محادثة Ask" },
  // ----------------------------------------------------------------- B7 charts
  "chart.table": { kind: "screen-reader", text: "جدول" },
  "chart.chart": { kind: "screen-reader", text: "رسم" },
  "chart.empty": { kind: "empty", text: "لا بيانات لهذه الفترة." },
  "chart.thisWeek": { kind: "badge", text: "هذا الأسبوع" },
  "chart.lastWeek": { kind: "badge", text: "الأسبوع الماضي" },
  "chart.other": { kind: "badge", text: "غير ذلك" },
  "chart.all": { kind: "button", text: "الكل" },
  "chart.incomplete": { kind: "help", text: "بيانات غير مكتملة" },
  "chart.incompleteSr": { kind: "screen-reader", text: "بيانات غير مكتملة" },
  "lab.h.chartCard": { kind: "title", text: "غلاف الرسم المشترك" },
  "lab.h.chartBars": { kind: "title", text: "أعمدة مبيعات الأيام" },
  "lab.h.chartNegative": { kind: "title", text: "أعمدة فيها خسارة" },
  "lab.h.chartRanked": { kind: "title", text: "أعلى العملاء بالقيمة" },
  "lab.h.chartLine": { kind: "title", text: "خط تغير سنة" },
  "lab.h.chartStacked": { kind: "title", text: "توزيع الخارج بالنسب" },
  "lab.h.chartCompare": { kind: "title", text: "مقارنة أسبوعين" },
  "lab.h.chartsCompose": { kind: "title", text: "تركيب الرسوم" },
  // ---- MANAGE (plan-B section ب): the §5 catalog literals + MB1's reads ----
  "manage.unknownBalance": { kind: "badge", text: "غير معروف" },
  "manage.emptyPeriod": { kind: "empty", text: "لا بيانات لهذه الفترة." },
  "manage.srTotal": { kind: "screen-reader", text: "المجموع" },
  "manage.srExpand": { kind: "screen-reader", text: "توسيع" },
  "manage.srCollapse": { kind: "screen-reader", text: "طي" },
  "manage.srHasOrders": { kind: "screen-reader", text: "فيه طلبات" },
  "manage.srPrevWeek": { kind: "screen-reader", text: "الأسبوع السابق" },
  "manage.srNextWeek": { kind: "screen-reader", text: "الأسبوع التالي" },
  "manage.srMonth": { kind: "screen-reader", text: "الشهر" },
  "manage.today": { kind: "button", text: "اليوم" },
  "manage.reversalOf": { kind: "help", text: "تلغي حركة {date}" },
  "manage.cancelledOn": { kind: "badge", text: "أُلغيت {date}" },
  "manage.aDeliver": { kind: "button", text: "تم التسليم" },
  "manage.aCollectNow": { kind: "button", text: "تحصيل" },
  "manage.aHideTracker": { kind: "button", text: "حذف من المتتبّع" },
  "manage.stCancelled": { kind: "badge", text: "ملغى" },
  "manage.stScheduled": { kind: "badge", text: "مجدول" },
  "manage.stLate": { kind: "badge", text: "متأخر" },
  "manage.ageToday": { kind: "badge", text: "اليوم" },
  "manage.ageYesterday": { kind: "badge", text: "أمس" },
  "manage.ageTwoDays": { kind: "badge", text: "منذ يومين" },
  "manage.ageDays": { kind: "help", text: "منذ {days} أيام" },
  "manage.ageDaysAcc": { kind: "help", text: "منذ {days} يوماً" },
  "manage.ageBeforeTwoDays": { kind: "badge", text: "قبل يومين" },
  "manage.ageBeforeDays": { kind: "help", text: "قبل {days} أيام" },
  "manage.ageBeforeDaysAcc": { kind: "help", text: "قبل {days} يوماً" },
  "manage.gonePair": { kind: "screen-reader", text: "{label}، {gone}" },
  "manage.actionPair": { kind: "screen-reader", text: "{action}، {name}" },
  /* B3 (السوق 2.1.9): «⋯» the options button's accessible name — the
     spec reads «خيارات أخرى، {العنوان}». */
  "manage.morePair": { kind: "screen-reader", text: "خيارات أخرى، {name}" },
  "order.srAdLabel": { kind: "screen-reader", text: "الإعلان {number}" },
  "manage.compareSlot": { kind: "screen-reader", text: "{label}: {current} {value}، {previous} {prev}" },
  "manage.arrowSr": { kind: "screen-reader", text: "،" },
  // ---- B5: the review & administration domain (BATCH2-SPECS §6) ----
  "decision.title": { kind: "title", text: "مراجعة العرض" },
  "decision.before": { kind: "title", text: "قبل الاعتماد" },
  "decision.reason": { kind: "badge", text: "سبب الرفض" },
  "decision.reasonOptional": { kind: "help", text: "اختياري مع سبب جاهز" },
  "driver.title": { kind: "title", text: "مراجعة السائق" },
  "report.reasonPrefix": { kind: "screen-reader", text: "السبب: " },
  // ---- MB5 (agent-2): the six manage components' texts. The library
  // components call the CANONICAL §5 keys so the real manage catalog
  // hits them when it flows in; every key here is recorded in REPORT-B
  // under «مفاتيح مانج المضافة في ar-domains» for the merge dedupe.
  "s.quick_actions": { kind: "screen-reader", text: "عمليات سريعة" },
  "sr.suggestions": { kind: "screen-reader", text: "{n} اقتراحات" },
  "sr.expand": { kind: "screen-reader", text: "توسيع" },
  "sr.collapse": { kind: "screen-reader", text: "طي" },
  "sr.read_only": { kind: "screen-reader", text: "للقراءة فقط" },
  "sr.prev_month": { kind: "screen-reader", text: "الشهر السابق" },
  "sr.next_month": { kind: "screen-reader", text: "الشهر التالي" },
  "t.date_today": { kind: "help", text: "التاريخ: اليوم" },
  "t.date_value": { kind: "help", text: "التاريخ: {date}" },
  "sr.month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "sr.month.2": { kind: "screen-reader", text: "شباط" },
  "sr.month.3": { kind: "screen-reader", text: "آذار" },
  "sr.month.4": { kind: "screen-reader", text: "نيسان" },
  "sr.month.5": { kind: "screen-reader", text: "أيار" },
  "sr.month.6": { kind: "screen-reader", text: "حزيران" },
  "sr.month.7": { kind: "screen-reader", text: "تموز" },
  "sr.month.8": { kind: "screen-reader", text: "آب" },
  "sr.month.9": { kind: "screen-reader", text: "أيلول" },
  "sr.month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "sr.month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "sr.month.12": { kind: "screen-reader", text: "كانون الأول" },
  // Lab-side labels for the MB5 gardens (the §5.1 quick-action literals
  // and the §2.x specimen words).
  "manage.qaSale": { kind: "button", text: "بيع" },
  "manage.qaCollectPay": { kind: "button", text: "تحصيل أو سداد" },
  "manage.qaExpense": { kind: "button", text: "مصروف" },
  "manage.qaOwner": { kind: "button", text: "إيداع وسحب" },
  "manage.opSale": { kind: "help", text: "بيع أو طلب" },
  "manage.opCollectPay": { kind: "help", text: "تحصيل أو سداد" },
  "manage.opExpense": { kind: "help", text: "مصروف أو شراء" },
  "manage.opOwner": { kind: "help", text: "إيداع وسحب" },
  "manage.aNewOperation": { kind: "button", text: "عملية جديدة" },
  "lab.h.quickActions": { kind: "title", text: "الأزرار السريعة" },
  "lab.h.qaList": { kind: "title", text: "قائمة الورقة" },
  "lab.h.choiceGrid": { kind: "title", text: "شبكة التصنيف" },
  "lab.h.nameField": { kind: "title", text: "اسم بحفر اقتراحات" },
  "lab.h.dateLine": { kind: "title", text: "سطر التاريخ" },
  "lab.h.lineItemRow": { kind: "title", text: "بند في النموذج" },
  "lab.h.reviewCard": { kind: "title", text: "بطاقة مراجعة" },
  "manage.fCategory": { kind: "help", text: "التصنيف" },
  "manage.catMaterials": { kind: "help", text: "مواد وتغليف" },
  "manage.catUtilities": { kind: "help", text: "كهرباء ومياه" },
  "manage.catGas": { kind: "help", text: "غاز" },
  "manage.catRent": { kind: "help", text: "إيجار" },
  "manage.catTransport": { kind: "help", text: "تنقّل" },
  "manage.catAds": { kind: "help", text: "إعلانات" },
  "manage.catTools": { kind: "help", text: "أدوات" },
  "manage.catEquipment": { kind: "help", text: "معدات" },
  "manage.catOther": { kind: "help", text: "أخرى" },
  "manage.fCustomer": { kind: "help", text: "العميل" },
  "manage.fSupplier": { kind: "help", text: "المورد" },
  "manage.fName": { kind: "help", text: "الاسم" },
  "manage.errNameRequired": { kind: "error", text: "الاسم مطلوب." },
  "manage.shortRemaining": { kind: "help", text: "بقي {amount}" },
  "manage.fDate": { kind: "help", text: "التاريخ" },
  "manage.errFutureDate": { kind: "error", text: "لا يمكن اختيار تاريخ في المستقبل." },
  "manage.linesTitle": { kind: "title", text: "البنود" },
  "manage.qtyUnitPiece": { kind: "help", text: "قطعة" },
  "manage.qtyUnitMeter": { kind: "help", text: "م" },
  "manage.qtyUnitKg": { kind: "help", text: "كغ" },
  "manage.aEdit": { kind: "button", text: "تعديل" },
  "lineItem.quantity": { kind: "screen-reader", text: "الكمية" },
  "manage.errQty": { kind: "error", text: "الكمية غير صالحة." },
  "manage.rCancelled": { kind: "button", text: "أُلغي" },
  "manage.rStillOpen": { kind: "button", text: "ما زال قائماً" },
  "manage.rSettled": { kind: "button", text: "سُدّد" },
  "manage.sending": { kind: "help", text: "جارٍ الحفظ…" },
  "manage.failedSave": { kind: "error", text: "تعذّر الحفظ. حاول مرة أخرى." }
}, Fr = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Or = {
  // --- Buttons and links (BRIEF 24.1: verb + object, ≤ 3 words) ---
  "button.saveMovement": { kind: "button", text: "احفظ الحركة" },
  "button.acceptQuote": { kind: "button", text: "اقبل العرض" },
  "button.recordPayment": { kind: "button", text: "سجّل دفعة" },
  "button.deleteMovement": { kind: "button", text: "احذف الحركة" },
  "button.back": { kind: "button", text: "رجوع" },
  /* 79ج (MICRO-POLISH-R2 §7): نص زر الإلغاء في بحث الشريط — يحل محل
     سهم الرجوع داخل المربع. */
  "button.cancel": { kind: "button", text: "إلغاء" },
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
  // القرار 83 (المنتج أولاً): عنوان الطلب ما يبيعه المشروع — للعينات
  // التي كان عنوانها اسم العميل.
  "row.sampleProduct": { kind: "title", text: "فستان سهرة" },
  "sheet.sampleTitle": { kind: "title", text: "تفاصيل الحركة" },
  // Lab demo sheets (2.1): every pressable opens its real sample sheet
  "sheet.projectTitle": { kind: "title", text: "تبديل المشروع" },
  "sheet.notificationsTitle": { kind: "title", text: "الإشعارات" },
  "sheet.askTitle": { kind: "title", text: "Ask Micro" },
  "sheet.close": { kind: "button", text: "أغلق" },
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
  // A7 (`mark`† على الصفوف التشغيلية) — تسميات حدائق المختبر.
  "state.markOn": { kind: "badge", text: "بعلامة الطرف" },
  "state.markOff": { kind: "badge", text: "بلا علامة" },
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
  "month.srCellAttention": { kind: "screen-reader", text: "{name}، فيه طلبات متأخرة" },
  // MICRO-ORDERS-CALENDAR ج5 (tile): the selected word rides the tile's
  // own cell name — «{name}، مختار».
  "month.srCellSelected": { kind: "screen-reader", text: "{name}، مختار" },
  // K3.2 (the collapse handle): the button's own names, exactly the
  // standard's words — «اطوِ إلى أسبوع» / «اعرض الشهر كاملاً».
  "month.collapseToWeek": { kind: "button", text: "اطوِ إلى أسبوع" },
  "month.expandToMonth": { kind: "button", text: "اعرض الشهر كاملاً" },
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
  "photo.shootNow": { kind: "button", text: "صوّر الآن" },
  "photo.pickFromPhone": { kind: "button", text: "اختر من الهاتف" },
  "photo.changePhoto": { kind: "button", text: "غيّر الصورة" },
  "photo.srSingle": { kind: "screen-reader", text: "صورة السائق" },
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
  // §6 (البند 7 كما عُدّل بحسب القرار 86): بعد ✓ يُعن النص نفسه ثم هذه
  // الجملة، والتركيز على زر الإرسال لا في الحقل. {text} يحمل النص
  // المؤلّف — نمط الاستبدال المعتمد نفسه (ask.contextPrefix).
  "voice.reviewAnnouncement": { kind: "screen-reader", text: "{text}، راجع النص قبل الإرسال." },
  "voice.tenLeft": { kind: "help", text: "بقي 10 ثوانٍ" },
  "voice.endedAtMinute": { kind: "help", text: "انتهى التسجيل بعد دقيقة." },
  "voice.heardNothing": { kind: "error", text: "لم يُسمع كلام. حاول مرة أخرى." },
  "voice.permission": { kind: "error", text: "الميكروفون غير مسموح لـMicro. فعّله من إعدادات المتصفح." },
  "voice.started": { kind: "screen-reader", text: "بدأ التسجيل" },
  "voice.ended": { kind: "screen-reader", text: "انتهى التسجيل. راجع النص قبل الإرسال." },
  // MICRO-ASK-VOICE-1.0 (القرار 86، §3 الخطوة 3): حالة «لحظة…» قبل أن
  // يلتقط الميكروفون فعلاً — بلا موجة ولا وقت ولا ✓ (القاعدة 4: لا موجة
  // قبل الالتقاط فلا يضيع أول الكلام). مسالمة كسلتها «يسجّل».
  "voice.moment": { kind: "badge", text: "لحظة…" },
  // «ألغِ» داخل المربع (3.2): يحذف التسجيل وحده — لا محادثة ولا بطاقة
  // ولا نصاً كان مكتوباً — ويُعالَج كإلغاء في تقارير بدأ/انتهى/أُلغي.
  "voice.cancel": { kind: "button", text: "ألغِ التسجيل" },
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
  // A9 (السوق 2.1.11): نموذج «من كمية» وحدوده
  "tier.fromRow": { kind: "title", text: "من {from} {unit}" },
  "tier.priceOfUnit": { kind: "badge", text: "سعر {unit}" },
  "tier.firstFromCaption": { kind: "help", text: "تبدأ من أقل طلب." },
  "tier.errorNeedStart": { kind: "error", text: "اكتب كمية البداية" },
  "tier.errorAbovePrev": { kind: "error", text: "اكتب كمية أكبر من {n}." },
  "tier.errorBelowNext": { kind: "error", text: "اكتب كمية أقل من {n}." },
  "tier.errorPriceAbove": { kind: "error", text: "سعر الوحدة هنا يجب ألا يزيد عن {price}." },
  "tier.minItemsHint": { kind: "help", text: "أضف {count} على الأقل." },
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
  "lab.money79zTitle": { kind: "title", text: "79ز: الشكل الواحد" },
  // القرار 85 (MICRO-MONEY-3.0): عينات ألوان المال في صفحة المال.
  "lab.money85Title": { kind: "title", text: "ألوان المال" },
  "lab.money85Loss": { kind: "badge", text: "خسارة" },
  "lab.money85Below": { kind: "badge", text: "تحت الصفر" },
  "lab.money85Zero": { kind: "badge", text: "صفر باتجاه" },
  "lab.money85Hero": { kind: "badge", text: "مقاس 40" },
  "lab.money85Long": { kind: "badge", text: "رقم طويل" },
  "lab.money85Circles": { kind: "badge", text: "الدوائر الثلاث" },
  "lab.moneyUnitNone": { kind: "help", text: "بلا «د» — رأس اليوم" },
  "lab.metricMoneyNode": { kind: "title", text: "قيمة عقدة Money" },
  "lab.metricMoneyNodeLabel": { kind: "caption", text: "المجموع لديه" },
  "lab.reviewDirection": { kind: "badge", text: "مبلغ بمعنى" },
  "lab.money79zSep": { kind: "badge", text: "—" },
  "lab.tileContentHeight": { kind: "title", text: "ارتفاع المحتوى 79أ" },
  "lab.chipsKinds": { kind: "title", text: "الأنواع الثلاثة ف12" },
  "lab.filtersCounter": { kind: "button", text: "الفلاتر" },
  "lab.chipsOneLine": { kind: "title", text: "سطر واحد ف20" },
  "lab.tileAtCustomers": { kind: "caption", text: "عند 3 عملاء" },
  "lab.tileAtSuppliers": { kind: "caption", text: "عند 4 موردين" },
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
  "qa.collect_pay": { kind: "button", text: "تحصيل أو سداد" },
  "qa.expense": { kind: "button", text: "مصروف" },
  "qa.owner": { kind: "button", text: "إيداع وسحب" },
  "qa.sale": { kind: "button", text: "بيع" },
  "qa.more": { kind: "button", text: "المزيد" },
  "qa.all_operations": { kind: "title", text: "كل العمليات" },
  "qa.all_operations_count": { kind: "screen-reader", text: "{label}، {count}" },
  /* B3 (السوق 2.1.2): the categories grid's «المزيد» link — M-01 reads
     «كل الأقسام، 20» (a navigation link, never the operations sheet). */
  "qa.all_categories": { kind: "title", text: "كل الأقسام" },
  "qa.all_categories_count": { kind: "screen-reader", text: "كل الأقسام، {count}" },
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
  // القرار 85 §6: «تحويل 20 ديناراً، من درج الكاش إلى الحساب» — كلمة
  // التحويل من المبلغ نفسه، والذيل من الصف.
  "sr.transfer": { kind: "screen-reader", text: "تحويل" },
  "sr.in": { kind: "screen-reader", text: "دخل" },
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
  "sr.out": { kind: "screen-reader", text: "خرج" },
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
  "monthGrid.squareOrders": { kind: "badge", text: "الطلبات بالمربعات" },
  "monthGrid.squareOrdersAway": { kind: "badge", text: "خارج الشهر" },
  // K3.1/K3.2 (A5): the plain-shape gardens and the collapse garden.
  "monthGrid.plainOrders": { kind: "badge", text: "طلبات سادة" },
  "monthGrid.plainView": { kind: "badge", text: "عرض سادة" },
  "monthGrid.collapsible": { kind: "badge", text: "قابل للطيّ" },
  // البند 157 (القرار 73أ): الطي المتتبع بالإصبع — درجات السلم المثبتة
  // والاكتساح الحي (المضيف يمرر التقدّم والمكتبة ترسمه فقط).
  "monthGrid.collapseP0": { kind: "badge", text: "تقدّم 0" },
  "monthGrid.collapsePHalf": { kind: "badge", text: "تقدّم ½" },
  "monthGrid.collapseP1": { kind: "badge", text: "تقدّم 1" },
  "monthGrid.collapseSweep": { kind: "badge", text: "اكتساح حي" },
  // MICRO-ORDERS-CALENDAR-1.0 (أ2/أ3): the tile gardens — the approved
  // orders calendar's own anatomy, its ten states, and the live fold.
  // (بند 180: سقف كلمات النوع — badge كلمتان وhelp ثمان — فاختُزلت
  // النصوص إلى سقفها وتفاصيل الحديقة في تعليقها بApp.tsx، وغابت كلمة
  // محظورة في مانج «قبض» من تلميح الطي.)
  "monthGrid.tileStates": { kind: "badge", text: "مربعات الطلبات" },
  "monthGrid.tileTodaySelected": { kind: "badge", text: "اليوم والمختار" },
  "monthGrid.tileFold": { kind: "badge", text: "الشهر ينطوي" },
  "monthGrid.tileFoldHint": { kind: "help", text: "مرّر داخل الصندوق فينطوي الشهر لأسبوع اليوم المختار" },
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
  // --- SidePanel / لوحة الحساب (ACCOUNT-PANEL-1.0، وحدة أ16) ---
  "title.sidePanel": { kind: "title", text: "اللوحة الجانبية" },
  "lab.h.sidePanel": { kind: "title", text: "لوحة الحساب الجانبية" },
  "account.myProjects": { kind: "title", text: "مشاريعي وأدواري" },
  "account.settingsProject": { kind: "badge", text: "إعدادات المشروع" },
  "account.settingsApp": { kind: "badge", text: "إعدادات التطبيق" },
  "account.settingsAccount": { kind: "badge", text: "إعدادات الحساب" },
  "account.help": { kind: "badge", text: "المساعدة" },
  "account.signOut": { kind: "button", text: "سجّل الخروج" },
  "account.notifications": { kind: "badge", text: "الإشعارات" },
  "account.notificationsOn": { kind: "badge", text: "تعمل" },
  "account.notificationsClosed": { kind: "badge", text: "مغلقة" },
  "account.hideAmountsHint": { kind: "help", text: "لا تظهر الأرقام المالية في التطبيق." },
  "account.versionLine": { kind: "help", text: "Micro، الإصدار {version}" },
  "account.driverLine": { kind: "help", text: "السائق {number}" },
  "account.changePhoto": { kind: "badge", text: "غيّر الصورة" },
  "account.addPhoto": { kind: "badge", text: "أضف صورة" },
  "account.entryHint": { kind: "screen-reader", text: "افتح الحساب والإعدادات" },
  "account.otherInterface": { kind: "badge", text: "واجهة أخرى" },
  "account.subjectProject": { kind: "badge", text: "بصفتك مشروعًا" },
  "account.state.open": { kind: "badge", text: "مفتوح" },
  "account.state.noPhoto": { kind: "badge", text: "بلا صورة" },
  "account.state.driverRole": { kind: "help", text: "دور شخصي (سائق)" },
  "hero.stateLabel": { kind: "badge", text: "الحالة" },
  "hero.midValue": { kind: "badge", text: "قيمة متوسطة" },
  "hero.stateReceiving": { kind: "badge", text: "تستقبل الطلبات" },
  "hero.stateStopped": { kind: "badge", text: "أوقفت الاستقبال" },
  "hero.shownInGuide": { kind: "help", text: "تظهر في الدليل" },
  "hero.stopReceiving": { kind: "button", text: "أوقف الاستقبال" },
  "hero.resumeReceiving": { kind: "button", text: "استأنف الاستقبال" },
  "hero.updateFailed": { kind: "error", text: "تعذّر التحديث." },
  "hero.retry": { kind: "button", text: "حاول مرة أخرى" },
  /* لوحة المؤشرات §2.1 (البند 1 من 1.2): الزران في مجموعة باسم
     «اختصارات» لقارئ الشاشة. */
  "hero.shortcutsSr": { kind: "screen-reader", text: "اختصارات" },
  "orders.showAsList": { kind: "button", text: "اعرض كقائمة" },
  "orders.showAsCalendar": { kind: "button", text: "اعرض كتقويم" },
  "orders.ordersOfDay": { kind: "title", text: "طلبات {day}" },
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
  "state.withImage": { kind: "badge", text: "صورة الكيان" },
  "state.imageFallback": { kind: "badge", text: "حرف بديل" },
  "state.single": { kind: "badge", text: "صورة واحدة" },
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
  "filter.allFilters": { kind: "title", text: "كل الفلاتر" },
  "ask.suggestions": { kind: "title", text: "اقتراحات" },
  "filter.clearFrom": { kind: "option", text: "أي محافظة" },
  "filter.clearTo": { kind: "option", text: "أي محافظة" },
  "filter.clearDay": { kind: "option", text: "أي يوم" },
  "filter.clearCar": { kind: "option", text: "أي نوع" },
  "filter.from": { kind: "caption", text: "من" },
  "filter.to": { kind: "caption", text: "إلى" },
  "filter.day": { kind: "caption", text: "اليوم" },
  "filter.car": { kind: "caption", text: "السيارة" },
  "filter.projectGovernorate": { kind: "caption", text: "محافظة مشروعك" },
  "filter.tomorrow": { kind: "caption", text: "غداً" },
  "filter.todayWord": { kind: "caption", text: "اليوم" },
  "filter.whatItCarries": { kind: "caption", text: "ما تحمله" },
  "title.surface": { kind: "title", text: "السطح" },
  "state.withHeader": { kind: "badge", text: "برأس" },
  "state.list": { kind: "badge", text: "قائمة" },
  "title.well": { kind: "title", text: "الحاوي الغائر" },
  "title.section": { kind: "title", text: "القسم" },
  "state.withCount": { kind: "badge", text: "مع عدد" },
  "state.waitingCount": { kind: "badge", text: "عدد بانتظارك" },
  "state.markLeadNode": { kind: "badge", text: "علامة قائمة" },
  "state.deliveryIcons": { kind: "badge", text: "أيقونات التوصيل" },
  // MAIN-SCREENS-1.1 §7.3 (unit ج1): the seven 7.3 icons at their documented
  // Regular 24 — view-list (ListBullets) is the one added; the other six
  // already existed as semantic names (the tray documents them together).
  "state.mainScreensIcons": { kind: "badge", text: "أيقونات 1.1" },
  // MAIN-SCREENS-1.1 §1.1 (unit ج2): the bar tile family specimen's row.
  "state.barTile": { kind: "badge", text: "بلاطة الشريط" },
  "state.focusSurface": { kind: "badge", text: "سطح التركيز" },
  "state.driverDensity": { kind: "badge", text: "كثافة السائق" },
  "state.emptySection": { kind: "badge", text: "فارغ" },
  "title.tile": { kind: "title", text: "البلاطات" },
  "title.manageCompose": { kind: "title", text: "تركيب مانج" },
  "state.grid4": { kind: "badge", text: "شبكة 2×2" },
  "title.hero": { kind: "title", text: "السطح البطل" },
  "title.actionBar": { kind: "title", text: "شريط الإجراءات" },
  "state.withSecondary": { kind: "badge", text: "مع ثانوي" },
  "state.primaryOnly": { kind: "badge", text: "أساسي وحده" },
  "state.priceLine": { kind: "badge", text: "سطر السعر" },
  "state.inColumn": { kind: "badge", text: "في عمود" },
  "state.captionInfo": { kind: "badge", text: "ثانوي معلوماتي" },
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
  "state.fiveTabsWide": { kind: "badge", text: "تبويبات عريضة" },
  "state.withCents": { kind: "badge", text: "مع فلوس" },
  "state.withSparkline": { kind: "badge", text: "بخط صغير" },
  "state.longNumber": { kind: "badge", text: "رقم طويل" },
  "state.multiSelect": { kind: "badge", text: "تحديد متعدد" },
  "state.scrollRow": { kind: "badge", text: "قابل للتمرير" },
  "lab.h.filterCells": { kind: "title", text: "نمط الفلتر — خلايا" },
  "filter.groupName": { kind: "title", text: "فلاتر الدليل" },
  "filter.provinces": { kind: "sentence", text: "المحافظات الثلاث عشرة" },
  "filter.days": { kind: "sentence", text: "أيام الأسبوع" },
  "filter.cars": { kind: "sentence", text: "أنواع السيارات" },
  "filter.applied": { kind: "badge", text: "مطبّق" },
  "state.driver": { kind: "badge", text: "وضع السائق" },
  "state.default": { kind: "badge", text: "افتراضي" },
  "state.landed": { kind: "badge", text: "وصل محفوظ" },
  "state.todayProject": { kind: "badge", text: "مشروع اليوم" },
  "today.date": { kind: "badge", text: "الجمعة 27/11/2026" },
  "section.now": { kind: "title", text: "الآن" },
  "now.in40": { kind: "help", text: "بعد 40 دقيقة" },
  "tile.fundsNow": { kind: "help", text: "في الصناديق الآن" },
  "tile.todayNext": { kind: "help", text: "اليوم · التالي 4:00 م" },
  "tile.running": { kind: "badge", text: "جارية" },
  "tile.offers": { kind: "badge", text: "عروض" },
  "state.debt": { kind: "badge", text: "دين" },
  "state.hidden": { kind: "badge", text: "مخفي" },
  "state.missing": { kind: "badge", text: "مفقود" },
  "state.loading": { kind: "badge", text: "تحميل" },
  "state.empty": { kind: "badge", text: "فراغ" },
  "state.normal": { kind: "badge", text: "عادي" },
  /* VISUAL-REVIEW-B item 7: the variant labels were raw English strings
     in the gardens — now dictionary keys like every other lab label. */
  "lab.variant.row": { kind: "badge", text: "صف" },
  "lab.variant.sentence": { kind: "badge", text: "جملة" },
  "lab.variant.navigate": { kind: "badge", text: "تنقل" },
  "lab.variant.code": { kind: "badge", text: "رمز" },
  "lab.variant.owner": { kind: "badge", text: "مالك" },
  "state.short": { kind: "badge", text: "قصيرة" },
  "state.disabled": { kind: "badge", text: "معطّل" },
  "state.longest": { kind: "badge", text: "أطول قيمة" },
  "state.sizes": { kind: "badge", text: "المقاسات" },
  "state.tabular": { kind: "badge", text: "أرقام جدولية" },
  // --- Money aria words (BRIEF 23.17; assembled in lib/format-money.ts) ---
  "money.ariaDinar": { kind: "screen-reader", text: "دينار" },
  "money.ariaFils": { kind: "screen-reader", text: "فلس" },
  "money.ariaAnd": { kind: "screen-reader", text: "و" },
  "money.ariaHidden": { kind: "screen-reader", text: "المبلغ مخفي" },
  // القرار 85 §6: «تحت الصفر بـ3 دنانير» — ف19: لا «سالب» ولا «ناقص»؛
  // البادئة تلتصق بالرقم مباشرة في lib/format-money.
  "money.ariaBelowZero": { kind: "screen-reader", text: "تحت الصفر بـ" },
  "money.ariaMissing": { kind: "screen-reader", text: "القيمة غير متوفرة" },
  // القرار 85 §2.2/§5: شارة أي رصيد تحت الصفر (FundCard وHeroSurface
  // تعرضانها آلياً مع القيمة السالبة — توضيح 8: الشارات تتبع القيمة).
  "money.badgeBelowZero": { kind: "badge", text: "تحت الصفر" },
  // --- Screen-reader announcements (BRIEF 23.17, verbatim where quoted) ---
  "sr.notifications": { kind: "screen-reader", text: "الإشعارات" },
  "sr.notificationsCount": { kind: "screen-reader", text: "الإشعارات، {counted}" },
  "sr.askUnread": { kind: "screen-reader", text: "اسأل مايكرو، فيه جواب جديد" },
  "sr.financeNeedsYou": { kind: "screen-reader", text: "المالية، يحتاجك" },
  "sr.askThinking": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.askAnswered": { kind: "screen-reader", text: "وصل الجواب" },
  "sr.quoteArrived": { kind: "screen-reader", text: "وصل عرض سعر من {name}" },
  "sr.searchResults": { kind: "screen-reader", text: "{counted}" },
  "sr.ask": { kind: "screen-reader", text: "اسأل مايكرو" },
  "ask.label": { kind: "button", text: "اسأل" },
  "ask.stateLabeled": { kind: "badge", text: "بلاطة بتسمية" },
  "ask.foldAfterOpen": { kind: "button", text: "أوقف التسمية" },
  "ask.showLabelAgain": { kind: "button", text: "أعد التسمية" },
  /* القرار 74(هـ): أفعال الجواب — «انسخ» تحت آخر جواب مكتمل وحده. */
  "ask.actions": { kind: "title", text: "أفعال الجواب" },
  "ask.copyAnswer": { kind: "button", text: "انسخ" },
  "ask.stateInvite": { kind: "badge", text: "الدعوة (ح41)" },
  "ask.armInvite": { kind: "button", text: "سلّح الدعوة" },
  "ask.inviteTip": { kind: "sentence", text: "اسأل مايكرو" },
  "ask.disarmInvite": { kind: "button", text: "أنزل السلاح" },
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
  // K1.2/K1.3 (DESIGN-STANDARD-4.0, A4): the bar's own search texts.
  "search.placeholder": { kind: "placeholder", text: "ابحث في {screen}" },
  "search.openHint": { kind: "screen-reader", text: "اضغط للبحث في {screen}" },
  "search.searching": { kind: "help", text: "جارٍ البحث…" },
  "search.empty": { kind: "empty", text: "لا نتائج لـ«{query}» في {screen}." },
  "search.emptyHint": { kind: "help", text: "جرّب كلمة أقصر أو تحقق من الإملاء." },
  /* R4-3 (العين الجديدة): the first open with nothing to show — a light
     guidance line instead of a wordless dark scrim (one line, the field's
     own placeholder tone). */
  // search.idleHint حُذف: ف18 (79ج/R2 §7) حذف السطر الإرشادي من الشاشة — المفتاح مات بلا مستخدم.
  "search.error": { kind: "error", text: "تعذّر البحث." },
  "search.applied": { kind: "badge", text: "بحث: {query}" },
  "search.resultsCount": { kind: "screen-reader", text: "{count} نتائج في {screen}" },
  /* R2-S5 (العين الجديدة): the recents block's own section header — the
     rows floated nameless under the bar (a «سلمى» row read as a result,
     not a record), and the row's own remove names WHAT it removes (the
     old label «امسح البحث» is the field's action, not the row's). */
  "search.recentTitle": { kind: "title", text: "عمليات البحث الأخيرة" },
  "sr.removeRecent": { kind: "screen-reader", text: "إزالة «{text}» من عمليات البحث الأخيرة" },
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
  // --- Domains (plan B, stage 5): ar-domains.ts, one linking line (PLAN-B) ---
  // ---------------------------------------------------------------------------
}, qr = { ...Or, ..._r };
let hn = {};
function V1(e) {
  hn = { ...e };
}
function E1() {
  hn = {};
}
function I1(e) {
  return hn[e];
}
function l(e, n) {
  let a = hn[e] ?? qr[e].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const an = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" },
  // MICRO-ORDERS-CALENDAR أ5/ج5 (tile): the orders calendar's own count
  // words — «لا طلبات»، «طلب واحد»، «طلبان»، «3 طلبات»، «11 طلبًا».
  dayOrders: { zero: "لا طلبات", one: "طلب واحد", two: "طلبان", few: "طلبات", many: "طلبًا" },
  // PriceTierBuilder (السوق 2.1.11): the counted tier of the minimum
  // hint «أضف {count} على الأقل» — the dual is the accusative after
  // «أضف» (like movements' genitive after «من», BRIEF 24.8's own note).
  tiers: { zero: "شريحة", one: "شريحة", two: "شريحتين", few: "شرائح", many: "شريحة" }
};
function xe() {
  return {
    unit: l("money.unit"),
    dinar: l("money.ariaDinar"),
    fils: l("money.ariaFils"),
    and: l("money.ariaAnd"),
    forYou: l("money.forYou"),
    againstYou: l("money.againstYou"),
    hidden: l("money.ariaHidden"),
    missing: l("money.ariaMissing"),
    inWord: l("sr.in"),
    outWord: l("sr.out"),
    transferWord: l("sr.transfer"),
    belowZero: l("money.ariaBelowZero"),
    hiddenGlyph: l("money.hiddenGlyph"),
    missingGlyph: l("money.missing")
  };
}
const zr = new Intl.PluralRules("ar");
function Bt(e, n) {
  switch (zr.select(e)) {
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
const Wr = "ص", Ur = "م";
function sa(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Yr(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Gr(e) {
  const { h: n, m: a } = Yr(e), r = n < 12 ? Wr : Ur, i = n % 12 === 0 ? 12 : n % 12;
  return `${sa(i)}:${sa(a)} ${r}`;
}
const Tt = "−", jt = 3;
function Xr(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(Tt), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), o = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, jt), u = BigInt(o) * 10n ** BigInt(jt) + BigInt(d || "0");
  return { negative: a, fils: u };
}
function Ja(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function R1(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(Tt), r = n.replace(/[^0-9]/g, "") || "0";
  return `${a ? Tt : ""}${Ja(r)}`;
}
function Kr(e) {
  const n = 10n ** BigInt(jt), a = e / n, i = `.${(e % n).toString().padStart(jt, "0")}`;
  return { int: Ja(a.toString()), frac: i };
}
function ht(e, n) {
  const a = 10n ** BigInt(jt), r = e / a, i = e % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function je(e, n) {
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", k = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: k,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = Xr(e), o = Kr(s), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", u = n.direction ?? n.flow ?? null, m = d || u ? "" : i ? Tt : "", p = `${m}${o.int}${o.frac}`, h = d ? `${d} ${p} ${a.unit}` : `${p} ${a.unit}`;
  let f;
  return d ? f = `${d} ${ht(s, a)}` : u === "in" ? f = `${a.inWord} ${ht(s, a)}` : u === "out" ? f = `${a.outWord} ${ht(s, a)}` : u === "transfer" ? f = `${a.transferWord} ${ht(s, a)}` : u === "loss" ? f = ht(s, a) : m === Tt ? f = `${a.belowZero}${ht(s, a)}` : f = ht(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: h,
    aria: f
  };
}
const er = zn({ hidden: !1 });
function Zn({ children: e, hidden: n = !1 }) {
  const a = Oe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(er.Provider, { value: a, children: e });
}
function Re() {
  const { hidden: e } = un(er);
  return { hidden: e, visible: !e };
}
const tr = zn({ density: "regular" });
function D1({ children: e, density: n = "regular" }) {
  const a = Oe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(tr.Provider, { value: a, children: e });
}
function Un() {
  return un(tr);
}
const Qr = 500, Jr = 100, ei = Le("motion.press-cancel-px");
function Q(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [i, s] = T(!1), o = B(null), d = B(null), u = B(!1), m = B(-1 / 0), p = pe(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), h = pe(() => {
    p(), o.current = null, u.current = !1, s(!1);
  }, [p]), f = pe(
    (y) => {
      if (!r && !(y.pointerType === "mouse" && y.button !== 0)) {
        if (y.pointerType !== "touch" && typeof y.currentTarget.setPointerCapture == "function")
          try {
            y.currentTarget.setPointerCapture(y.pointerId);
          } catch {
          }
        o.current = { x: y.clientX, y: y.clientY }, u.current = !1, s(!0), a && (d.current = setTimeout(() => {
          u.current = !0, a();
        }, Qr));
      }
    },
    [r, a]
  ), g = pe(
    (y) => {
      if (!i || o.current === null) return;
      const v = y.clientX - o.current.x, x = y.clientY - o.current.y;
      Math.hypot(v, x) > ei && h();
    },
    [i, h]
  ), k = pe(
    (y) => {
      if (m.current = Date.now(), !i) return;
      const v = u.current;
      h(), !v && !r && n?.();
    },
    [i, r, n, h]
  ), b = pe(
    (y) => {
      m.current = Date.now(), h();
    },
    [h]
  ), w = pe(
    (y) => {
      r || y.detail === 0 && (Date.now() - m.current < Jr || n?.());
    },
    [r, n]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: k,
      onPointerCancel: b,
      onClick: w
    }
  };
}
const ti = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function ni(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(ti)) {
    const i = r.index ?? 0;
    i > a && n.push({ text: e.slice(a, i), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = i + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function be({ text: e }) {
  const n = ni(e);
  let a = !1;
  for (const r of n)
    if (r.isolated) {
      a = !0;
      break;
    }
  return a ? /* @__PURE__ */ t(ne, { children: n.map(
    (r, i) => r.isolated ? /* @__PURE__ */ t("bdi", { className: "mds-isolated-value", dir: "ltr", children: r.text }, i) : r.text
  ) }) : e;
}
const ai = 3, ri = 10, ii = 150, si = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Ln(window.visualViewport);
function Ln(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function nr() {
  const [e, n] = T(si);
  return X(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Ln(a));
    let i = 0, s = 0, o = 0, d = null, u = null;
    const m = () => {
      const p = Ln(a);
      (!u || p.height !== u.height || p.offsetTop !== u.offsetTop || p.keyboardHeight !== u.keyboardHeight || p.scale !== u.scale) && (u = p, n(p));
      const h = `${p.height}|${p.offsetTop}|${p.keyboardHeight}`;
      s = h === d ? s + 1 : 0, d = h, o += 1;
      const f = window.innerHeight === p.height + p.offsetTop;
      !(p.keyboardHeight > 0 ? s >= ri : f && s >= ai) && o < ii && (i = requestAnimationFrame(m));
    };
    return i = requestAnimationFrame(m), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function ar(e) {
  const [n, a] = T(!1);
  return X(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), Ze.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const Yn = zn({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function oi(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function _1({ children: e }) {
  const [n, a] = Ir(oi, []), r = pe((o) => a({ type: "register", id: o }), []), i = pe((o) => a({ type: "unregister", id: o }), []), s = Oe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ t(Yn.Provider, { value: s, children: e });
}
function F1() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = un(Yn), r = ut();
  Ce(() => (n(r), () => a(r)), [r, n, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function O1() {
  const { sheetIds: e } = un(Yn);
  return e.length;
}
function q1(e) {
  return l(e.key, e.vars);
}
const li = "–";
function $n(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const Vn = (e) => e < 10 ? `0${e}` : String(e);
function oa(e) {
  const n = $n(e);
  return n ? `${Vn(n.day)}/${Vn(n.month)}/${n.year}` : e;
}
function z1(e) {
  const n = oa(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${li} ${oa(e.end ?? e.start)}`;
    case "month": {
      const a = $n(e.start);
      return a ? `${Vn(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = $n(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function W1(e) {
  const n = Math.max(0, Math.floor(e));
  if (n === 0) return { key: "a.today" };
  if (n === 1) return { key: "l.age_day1" };
  if (n === 2) return { key: "l.age_day2" };
  if (n <= 10) return { key: "l.age_days", vars: { n } };
  if (n <= 13) return { key: "l.age_days_many", vars: { n } };
  if (n <= 55) {
    const r = Math.floor(n / 7);
    return r === 2 ? { key: "l.age_week2" } : { key: "l.age_weeks", vars: { n: r } };
  }
  const a = Math.floor(n / 30);
  return a === 1 ? { key: "l.age_month1" } : a === 2 ? { key: "l.age_month2" } : a <= 10 ? { key: "l.age_months", vars: { n: a } } : { key: "l.age_months_many", vars: { n: a } };
}
const di = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function $t({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: di
    }
  );
}
const ci = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function U1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ci[n]
    }
  );
}
const ui = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function Y1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ui[n]
    }
  );
}
const mi = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function G1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: mi[n]
    }
  );
}
const hi = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function X1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: hi[n]
    }
  );
}
const pi = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function K1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: pi[n]
    }
  );
}
const fi = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function gi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: fi[n]
    }
  );
}
const bi = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function ki({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: bi[n]
    }
  );
}
const vi = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function xi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: vi[n]
    }
  );
}
const yi = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Zt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: yi[n]
    }
  );
}
const wi = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function nt({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: wi[n]
    }
  );
}
const Ni = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function ot({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Ni[n]
    }
  );
}
const Ai = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function St({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ai[n]
    }
  );
}
const Si = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function _e({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Si[n]
    }
  );
}
const Pi = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function rr({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Pi[n]
    }
  );
}
const Mi = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function gt({
  size: e = 20,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: Mi[n]
    }
  );
}
const Hi = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function ct({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Hi[n]
    }
  );
}
const Ci = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM128,160a48.05,48.05,0,0,1-48-48,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,160ZM40,72V56H216V72Z" })
};
function Q1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ci[n]
    }
  );
}
const Bi = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function J1({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Bi[n]
    }
  );
}
const Ti = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
};
function eu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ti[n]
    }
  );
}
const ji = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function tu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ji[n]
    }
  );
}
const Zi = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
};
function nu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Zi[n]
    }
  );
}
const Li = {
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
};
function au({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Li[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function ru({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: $i[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
};
function iu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Vi[n]
    }
  );
}
const Ei = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function su({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ei[n]
    }
  );
}
const Ii = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function ou({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ii[n]
    }
  );
}
const Ri = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function lu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ri[n]
    }
  );
}
const Di = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function du({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Di[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function cu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: _i[n]
    }
  );
}
const Fi = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function uu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Fi[n]
    }
  );
}
const Oi = {
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function qi({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Oi[n]
    }
  );
}
const zi = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function mu({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: zi[n]
    }
  );
}
const Wi = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function hu({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Wi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function pu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ui[n]
    }
  );
}
const Yi = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function fu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Yi[n]
    }
  );
}
const Gi = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Gn({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Gi[n]
    }
  );
}
const Xi = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ir({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Xi[n]
    }
  );
}
const Ki = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Lt({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Ki[n]
    }
  );
}
const Qi = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Ji({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Qi[n]
    }
  );
}
const es = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ts({
  size: e = 14,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: es[n]
    }
  );
}
const ns = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function as({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: ns[n]
    }
  );
}
const rs = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Xn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: rs[n]
    }
  );
}
const is = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function sr({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: is[n]
    }
  );
}
const ss = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function rn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ss[n]
    }
  );
}
const os = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function or({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: os[n]
    }
  );
}
const ls = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Kn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ls[n]
    }
  );
}
const ds = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function cs({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: ds[n]
    }
  );
}
const us = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ms({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: us[n]
    }
  );
}
const hs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function pn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: hs[n]
    }
  );
}
const ps = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function lr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ps[n]
    }
  );
}
const fs = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function gs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: fs[n]
    }
  );
}
const bs = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function ks({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: bs[n]
    }
  );
}
const vs = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function gu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: vs[n]
    }
  );
}
const xs = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function ys({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: xs[n]
    }
  );
}
const ws = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function bu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ws[n]
    }
  );
}
const Ns = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ku({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ns[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function vu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: As[n]
    }
  );
}
const Ss = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function xu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ss[n]
    }
  );
}
const Ps = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function yu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ps[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function wu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ms[n]
    }
  );
}
const Hs = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
};
function Nu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Hs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Bs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Cs[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function sn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ts[n]
    }
  );
}
const js = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Zs({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: js[n]
    }
  );
}
const Ls = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Vt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ls[n]
    }
  );
}
const $s = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function fn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: $s[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Qn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Vs[n]
    }
  );
}
const Es = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function dr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Es[n]
    }
  );
}
const Is = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Rs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Is[n]
    }
  );
}
const Ds = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function _s({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ds[n]
    }
  );
}
const Fs = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Au({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Fs[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Su({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Os[n]
    }
  );
}
const qs = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function zs({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: qs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Us({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ws[n]
    }
  );
}
const Ys = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Pu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ys[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function la({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Gs[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Mu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Xs[n]
    }
  );
}
const Ks = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Qs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ks[n]
    }
  );
}
const Js = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function eo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Js[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function no({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: to[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Hu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ao[n]
    }
  );
}
const ro = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function io({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ro[n]
    }
  );
}
const so = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function oo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: so[n]
    }
  );
}
const lo = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Cu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: lo[n]
    }
  );
}
const co = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Bu({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: co[n]
    }
  );
}
const uo = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function mo({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: uo[n]
    }
  );
}
const ho = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function En({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function da({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: po[n]
    }
  );
}
const fo = {
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function go({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: fo[n]
    }
  );
}
const bo = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function Tu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: bo[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function ju({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ko[n]
    }
  );
}
const vo = {
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function Zu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function Lu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: xo[n]
    }
  );
}
const yo = {
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function $u({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: yo[n]
    }
  );
}
const wo = {
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
};
function Vu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: wo[n]
    }
  );
}
const No = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
};
function Eu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: No[n]
    }
  );
}
const Ao = {
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function Jn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ao[n]
    }
  );
}
const So = {
  regular: /* @__PURE__ */ t("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
};
function Iu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: So[n]
    }
  );
}
const Po = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
};
function Ru({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Po[n]
    }
  );
}
const Mo = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function ca({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Mo[n]
    }
  );
}
const Ho = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function Co({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ho[n]
    }
  );
}
const Bo = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
};
function Du({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Bo[n]
    }
  );
}
const To = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
};
function _u({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: To[n]
    }
  );
}
const jo = {
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function Fu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: jo[n]
    }
  );
}
const Zo = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Lo({
  size: e = 16,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Zo[n]
    }
  );
}
const $o = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function Ou({
  size: e = 16,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: $o[n]
    }
  );
}
const Vo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function qu({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Vo[n]
    }
  );
}
const Eo = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Io({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: Eo[n]
    }
  );
}
const Ro = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function zu({
  size: e = 24,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: Ro[n]
    }
  );
}
const Do = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Wu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Do[n]
    }
  );
}
const _o = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function Uu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: _o[n]
    }
  );
}
const Fo = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function Yu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Fo[n]
    }
  );
}
const Oo = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function Gu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Oo[n]
    }
  );
}
const qo = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Xu({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: qo[n]
    }
  );
}
const zo = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function Ku({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: zo[n]
    }
  );
}
const Wo = {
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
};
function Qu({
  size: e = 14,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Wo[n]
    }
  );
}
const Uo = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function Ju({
  size: e = 14,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Uo[n]
    }
  );
}
const Yo = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function em({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Yo[n]
    }
  );
}
const Go = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function tm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Go[n]
    }
  );
}
const Xo = {
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function nm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Xo[n]
    }
  );
}
const Ko = {
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function am({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ko[n]
    }
  );
}
const Qo = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function rm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Qo[n]
    }
  );
}
const Jo = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function im({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Jo[n]
    }
  );
}
const el = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function sm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: el[n]
    }
  );
}
const tl = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
};
function om({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: tl[n]
    }
  );
}
const nl = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
};
function lm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: nl[n]
    }
  );
}
const al = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
};
function dm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: al[n]
    }
  );
}
const rl = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function cm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: rl[n]
    }
  );
}
const il = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
};
function um({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: il[n]
    }
  );
}
const sl = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
};
function mm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: sl[n]
    }
  );
}
const ol = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function hm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ol[n]
    }
  );
}
const ll = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function pm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ll[n]
    }
  );
}
const dl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
};
function fm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: dl[n]
    }
  );
}
const cl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
};
function gm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: cl[n]
    }
  );
}
const ul = {
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
};
function bm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ul[n]
    }
  );
}
const ml = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
};
function km({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: ml[n]
    }
  );
}
const hl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
};
function vm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: hl[n]
    }
  );
}
const pl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
};
function xm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: pl[n]
    }
  );
}
const fl = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function gl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: fl[n]
    }
  );
}
const bl = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function kl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: bl[n]
    }
  );
}
const vl = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function xl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: vl[n]
    }
  );
}
const yl = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function wl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: yl[n]
    }
  );
}
const Nl = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Al({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Nl[n]
    }
  );
}
const Sl = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function Pl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Sl[n]
    }
  );
}
const Ml = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Hl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Ml[n]
    }
  );
}
const Cl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function Bl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Cl[n]
    }
  );
}
const Tl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function jl({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: Tl[n]
    }
  );
}
const Zl = {
  regular: /* @__PURE__ */ t("path", { d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z" })
};
function ym({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Zl[n]
    }
  );
}
const Ll = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function wm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ll[n]
    }
  );
}
const $l = {
  regular: /* @__PURE__ */ t("path", { d: "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z" })
};
function Nm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: $l[n]
    }
  );
}
const Vl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z" })
};
function Am({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Vl[n]
    }
  );
}
const El = {
  regular: /* @__PURE__ */ t("path", { d: "M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z" })
};
function Sm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: El[n]
    }
  );
}
const Il = {
  regular: /* @__PURE__ */ t("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" })
};
function Pm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Il[n]
    }
  );
}
const Rl = {
  regular: /* @__PURE__ */ t("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" })
};
function Mm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Rl[n]
    }
  );
}
const Dl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z" })
};
function Hm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Dl[n]
    }
  );
}
const _l = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function Cm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: _l[n]
    }
  );
}
const Fl = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h16V32a8,8,0,0,1,16,0V48h16a8,8,0,0,1,0,16H208V80a8,8,0,0,1-16,0V64H176A8,8,0,0,1,168,56Zm62.56,54.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function Bm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Fl[n]
    }
  );
}
const Ol = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" })
};
function Tm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ol[n]
    }
  );
}
const ql = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function cr({
  size: e = 24,
  weight: n = "bold",
  className: a,
  ...r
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
      ...r,
      children: ql[n]
    }
  );
}
const zl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z" })
};
function Wl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: zl[n]
    }
  );
}
const Ul = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,77.66L115.31,152H144a8,8,0,0,1,0,16H96a8,8,0,0,1-8-8V112a8,8,0,0,1,16,0v28.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Et({
  size: e = 28,
  weight: n = "fill",
  className: a,
  ...r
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
      ...r,
      children: Ul[n]
    }
  );
}
const Yl = {
  regular: /* @__PURE__ */ t("path", { d: "M168,96v48a8,8,0,0,1-16,0V115.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L140.69,104H112a8,8,0,0,1,0-16h48A8,8,0,0,1,168,96Zm64,32A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function It({
  size: e = 28,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Yl[n]
    }
  );
}
const Gl = /* @__PURE__ */ t("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }), Xl = /* @__PURE__ */ t("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" });
function ur({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: "0 0 256 256",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: [
        /* @__PURE__ */ t("g", { fill: "currentColor", children: Gl }),
        /* @__PURE__ */ t("g", { fill: "var(--mds-color-on-dark)", children: Xl })
      ]
    }
  );
}
const Kl = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.4,24.4,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,77.66a8,8,0,0,1,11.32-11.32L184,84.69V24a8,8,0,0,1,16,0V84.69l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0Z" })
};
function jm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Kl[n]
    }
  );
}
const Ql = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a7.35,7.35,0,0,0,1.2-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM40,200H16V160H40Zm179.43-31.79-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L200,43.31V104a8,8,0,0,1-16,0V43.31L165.66,61.66A8,8,0,0,1,154.34,61.66Z" })
};
function Zm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      ...r,
      children: Ql[n]
    }
  );
}
const Lm = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport", "money-review"], ua = 1632, Jl = 1641, ed = 1643;
function Ct(e) {
  let n = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= ua && s <= Jl) {
      const o = String(s - ua);
      n = r(n, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === ed || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
const we = {
  duration: {
    xs: 120,
    sm: 200,
    md: 280
  },
  exit: {
    sm: 120
  },
  gesture: {
    "release-slope": 4.55,
    "release-min": 160,
    "release-max": 420,
    "velocity-floor": 0.3,
    "overdrag-factor": 0.25,
    "overdrag-max": 24,
    "back-edge": 24
  },
  presence: {
    enter: 200,
    "enter-delay": 80,
    leave: 120
  },
  value: {
    flash: 800
  },
  track: {
    fill: 280,
    dot: 160,
    "dot-delay": 200,
    text: 160,
    "text-delay": 280
  },
  landed: {
    color: "brand-signal-tint",
    frequent: {
      hold: 200,
      fade: 600
    },
    rare: {
      hold: 400,
      fade: 800
    },
    reduced: {
      hold: 1e3,
      fade: 150
    }
  },
  brand: {
    invite: {
      idle: 3e3,
      "max-wait": 2e4,
      turn: -360,
      ms: 1200,
      "signal-extra": 80,
      offset: 24
    }
  },
  swipe: {
    slop: 8,
    "axis-ratio": 1.5,
    "open-ratio": 0.5,
    velocity: 0.5
  }
}, tt = we.brand.invite, tn = we.exit.sm;
function td() {
  return {
    "--ds-motion-invite-idle": `${tt.idle}ms`,
    "--ds-motion-invite-max-wait": `${tt["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${tt.ms}ms`,
    "--ds-motion-invite-signal-extra": `${tt["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${tt.offset}px`,
    "--ds-motion-exit-sm": `${tn}ms`
  };
}
function Rt(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: i } = n, [s, o] = T(e), [d, u] = T(i), [m, p] = T(null);
  if (s !== e) {
    if (r) {
      const f = e != null && s !== null && s !== void 0 ? e > s ? "up" : "down" : "up", g = d ?? null;
      p((k) => ({ n: (k?.n ?? 0) + 1, dir: f, from: g }));
    }
    o(e), u(i);
  }
  const h = m?.n ?? null;
  return X(() => {
    if (h === null) return;
    const f = window.setTimeout(() => p(null), we.value.flash + 240);
    return () => window.clearTimeout(f);
  }, [h]), m ? {
    n: m.n,
    dir: m.dir,
    from: m.from,
    attrs: {
      "data-ds-value-swap": m.dir,
      "data-ds-value-n": String(m.n),
      ...a ? { "data-ds-value-flash": "anchor" } : null
    }
  } : { n: null, dir: "up", from: null, attrs: {} };
}
function Dt(e) {
  if (typeof e == "number" || e == null) return e;
  const n = Ct(e);
  if (n === "") return null;
  const a = Number(n);
  return Number.isFinite(a) ? a : null;
}
function ye({
  value: e,
  flow: n,
  debt: a,
  srDebt: r,
  direction: i = "none",
  muted: s = !1,
  unknown: o = !1,
  size: d = "md",
  unit: u = "shown",
  state: m = "idle",
  disabled: p = !1,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const { hidden: w } = Re(), y = w && e !== null && e !== void 0, v = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let x = i !== "none" ? i : n ?? "none";
  x !== "none" && (v || y) && (v && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0)."), x = "none");
  const S = x !== "none" ? x : void 0, N = je(e, { direction: S, debt: a, hidden: y, texts: xe() }), H = r ? je(e, { debt: r, hidden: y, texts: xe() }).aria : N.aria, M = !N.missing && !N.hidden && N.sign === "" && N.int === "0", A = !N.missing && !N.hidden && (N.int + N.frac).length > 7, P = Rt(Dt(e), {
    enabled: !y && m !== "loading",
    raw: e
  }), C = [
    "mds-money",
    `mds-money--${d}`,
    d === "lg" ? "mds-number-lg" : "",
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    x === "in" && !M ? "mds-money--in" : "",
    x === "out" && !M ? "mds-money--out" : "",
    x === "transfer" && !M ? "mds-money--transfer" : "",
    x === "loss" && !M ? "mds-money--loss" : "",
    N.sign === "−" ? "mds-money--below" : "",
    y ? "mds-money--hidden" : "",
    /* §8-1: the step-down rides EVERY size now — md 16→14 (label-strong)
       joins lg 28→22 and hero 40→28: «1,472.000 د» never leaves its tile
       nor drops below the name (the §8-2 200% row measurement). */
    A ? "mds-money--shrunk" : "",
    s ? "mds-money--muted" : "",
    o ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    h
  ].filter(Boolean).join(" ");
  if (X(() => {
    if (x === "none" || !k || typeof k == "function") return;
    k.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).");
  }, [x, k]), m === "loading")
    return /* @__PURE__ */ t("span", { ref: k, id: f, style: g, className: C, "aria-busy": "true", "data-ds-check": "money", ...b, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const L = ($) => {
    const Z = $ === e ? N : je($, { direction: S, debt: a, hidden: y, texts: xe() });
    return nd(Z, { hidden: y, unknown: o, unitShown: u !== "none" });
  };
  return /* @__PURE__ */ c("span", { ref: k, id: f, style: g, className: C, "data-ds-check": "money", ...b, children: [
    /* @__PURE__ */ c(
      "span",
      {
        className: ["mds-money-visual", P.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...P.attrs,
        children: [
          P.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: L(P.from ?? null) }, `o${P.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: L(e) }, `n${P.n ?? 0}`),
          P.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${P.n}`) : null
        ]
      },
      y ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: y || !o ? H : l("l.unknown_balance") })
  ] });
}
function nd(e, n) {
  const a = n.unitShown !== !1;
  return /* @__PURE__ */ c(ne, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: l("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: xe().missingGlyph }) : /* @__PURE__ */ c(ne, { children: [
      /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: e.hidden ? xe().hiddenGlyph : /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
          e.sign,
          e.int
        ] }),
        e.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: e.frac }) : null
      ] }) }),
      a ? /* @__PURE__ */ t("span", { className: "mds-money-unit", children: e.unit }) : null
    ] })
  ] });
}
const $m = [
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
function ma({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: u, visible: m } = Re(), p = u ? xi : ki, h = l(u ? "button.showAmounts" : "button.hideAmounts"), f = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      "data-ds-check": "amount-visibility-toggle",
      ...d,
      type: "button",
      className: f,
      "aria-label": h,
      disabled: n,
      onClick: () => e?.(!m),
      children: /* @__PURE__ */ t(p, { size: 24 })
    }
  );
}
const Vm = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Em({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: u,
  ref: m,
  "aria-label": p,
  ...h
}) {
  const f = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: d, style: u, className: f, "data-ds-check": "checkbox", ...h, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (g) => r?.(g.target.checked),
        "aria-label": p,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: l("checkbox.tickThis") }) : null
  ] });
}
const Im = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function gn() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function mr() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function hr(e) {
  const n = B(/* @__PURE__ */ new Map());
  Ce(() => {
    const a = e.current;
    if (!a) return;
    if (gn() || mr()) {
      const o = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((d) => {
        const u = d.getAttribute("data-flip-key");
        u && o.set(u, d.getBoundingClientRect().top);
      }), n.current = o;
      return;
    }
    const r = /* @__PURE__ */ new Map(), i = a.querySelectorAll("[data-flip-key]");
    i.forEach((o) => {
      const d = o.getAttribute("data-flip-key");
      d && r.set(d, o.getBoundingClientRect().top);
    });
    const s = n.current;
    i.forEach((o) => {
      const d = o.getAttribute("data-flip-key");
      if (!d) return;
      const u = s.get(d), m = r.get(d);
      if (u === void 0 || m === void 0) return;
      const p = u - m;
      if (Math.abs(p) < 0.5) return;
      o.style.transition = "none", o.style.transform = `translateY(${p}px)`, (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (g) => window.setTimeout(() => g(performance.now()), 0))(() => {
        o.style.transition = "transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)", o.style.transform = "";
      });
      const f = (g) => {
        g.propertyName === "transform" && (o.style.transition = "", o.style.transform = "", o.removeEventListener("transitionend", f));
      };
      o.addEventListener("transitionend", f);
    }), n.current = r;
  });
}
const ad = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function ha(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function bn({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [i, s] = T(null), [o, d] = T(null), [u, m] = T(null), p = B(null), h = B(null);
  if (o !== e) {
    const k = o === null;
    d(e), k || s(e ? "grow" : a ? "shrink" : null);
  }
  Ce(() => {
    if (i === null) {
      const k = n.current;
      k && (p.current = k.getBoundingClientRect().height);
    }
  }), Ce(() => {
    if (i === null) return;
    const k = n.current, b = gn() || mr(), w = (A, P) => `inset(0 0 ${Math.max(Math.round(P), 0)}px 0${A})`;
    if (b) {
      const A = window.setTimeout(() => s(null), we.duration.xs + 80);
      return () => window.clearTimeout(A);
    }
    if (!k) {
      const A = window.setTimeout(() => s(null), we.duration.sm + 60);
      return () => window.clearTimeout(A);
    }
    if (i === "grow") {
      const A = p.current ?? k.getBoundingClientRect().height, P = k.getBoundingClientRect().height;
      h.current = { h0: A, h1: P };
      const C = Math.max(P - A, 0), L = r ? ` round var(${r})` : "";
      if (C < 1) {
        const I = window.setTimeout(() => s(null), we.duration.sm + 80);
        return () => window.clearTimeout(I);
      }
      m({ inset: w(L, C), animate: !1 });
      let $ = () => {
      }, Z = 0;
      return $ = ha(() => {
        m({ inset: w(L, 0), animate: !0 }), Z = window.setTimeout(() => {
          m(null), s(null);
        }, we.duration.md + 40);
      }), () => {
        $(), window.clearTimeout(Z);
      };
    }
    const y = k.getBoundingClientRect().height, v = h.current?.h0 ?? y, x = Math.max(y - v, 0), S = r ? ` round var(${r})` : "";
    let N = () => {
    }, H = 0, M = 0;
    return x < 1 ? (H = window.setTimeout(() => {
      m(null), s(null);
    }, we.exit.sm + 40), () => window.clearTimeout(H)) : (H = window.setTimeout(() => {
      m({ inset: w(S, 0), animate: !1 }), N = ha(() => {
        m({ inset: w(S, x), animate: !0 }), M = window.setTimeout(() => {
          m(null), s(null);
        }, we.duration.md + 40);
      });
    }, we.exit.sm), () => {
      window.clearTimeout(H), N(), window.clearTimeout(M);
    });
  }, [i, n, r]);
  const f = u ? {
    clipPath: u.inset,
    ...u.animate ? { transition: ad } : { transition: "none" }
  } : void 0;
  return { phase: i === "grow" ? "growing" : i === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: f, holding: i === "shrink" };
}
function rd({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: i
}) {
  const s = B(null), o = n && e.reveal !== void 0, { phase: d, clipStyle: u } = bn({
    open: o,
    containerRef: s,
    collapsible: !1
  });
  return /* @__PURE__ */ c(
    "div",
    {
      className: "mds-radio-item",
      "data-ds-check": "radio",
      "data-ds-expand": d,
      "data-flip-key": e.value,
      style: u,
      ref: s,
      children: [
        /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: r,
              checked: n,
              disabled: a || e.disabled,
              onChange: () => i?.(e.value)
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: be({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        o ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function Rm({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = ut(), f = B(null);
  hr(f);
  const g = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: d, style: u, className: g, "data-ds-check": "radio", ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: be({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: f, children: n.map((k) => /* @__PURE__ */ t(
      rd,
      {
        item: k,
        selected: k.value === a,
        disabled: i,
        groupName: h,
        onChange: r
      },
      k.value
    )) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: l("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Dm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function _m({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: u, id: o, style: d, className: p, "data-ds-check": "toggle", ...m, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: i,
        onChange: (h) => r?.(h.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(_e, { size: 14 }) }) }) })
  ] });
}
const Fm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function pr({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = a.length > 0, h = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: o, style: d, className: h, "data-ds-check": "search-field", ...m, children: [
    /* @__PURE__ */ t(rr, { size: 20 }),
    /* @__PURE__ */ t(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: n,
        value: a,
        disabled: i,
        enterKeyHint: "search",
        onChange: (f) => r?.(f.target.value)
      }
    ),
    p ? /* @__PURE__ */ t(
      id,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function id({ onClear: e }) {
  const { isPressed: n, pressProps: a } = Q({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": l("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(gt, { size: 20 })
    }
  );
}
const Om = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function kn({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const g = ut(), k = Oe(() => `${g}-error`, [g]), b = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: m, style: p, className: b, "data-ds-check": "text-area", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: m ?? g, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: h,
        id: m ?? g,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? k : void 0,
        enterKeyHint: "enter",
        onChange: (w) => r?.(w.target.value),
        onInput: (w) => {
          const y = w.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ c("span", { id: k, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(ct, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? be({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: be({ text: n }) }) }) : null
  ] });
}
const qm = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function fr({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: u,
  style: m,
  ref: p,
  useSystemKeyboard: h = !0,
  allowZero: f = !1,
  ...g
}) {
  const [k, b] = T(!1), w = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), y = k || a === "" ? a : (() => {
    const S = je(a, { texts: xe() });
    return S.int + S.frac;
  })(), v = (S) => S === "" || !/^[0.]+$/.test(S) ? !1 : !f, x = (S) => {
    if (S.includes("-") || S.includes("−")) return;
    const N = Ct(S);
    v(N) || r?.(N);
  };
  return /* @__PURE__ */ c("div", { id: u, style: m, className: w, "data-ds-check": "amount-field", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ c("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
        "input",
        {
          ref: p,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            y.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: h ? "decimal" : "none",
          enterKeyHint: "next",
          value: y,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => b(!0),
          onBlur: () => b(!1),
          "data-long": y.length > 13 ? "true" : void 0,
          onChange: (S) => x(S.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: xe().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const zm = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], Ye = {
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
function Ge({ value: e, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: o } = Q({ onPress: i, disabled: r }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "amount-keypad",
      type: "button",
      className: d,
      style: a,
      "aria-label": l(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function sd({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = Q({ onPress: a, onLongPress: r, disabled: n }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      style: e,
      "aria-label": l("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t(Bs, { size: 24 })
    }
  );
}
function gr({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const m = e.includes("."), p = m ? (e.split(".")[1] ?? "").length : 0, h = m && p >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), g = (k) => r || k === "." && m || k !== "." && h;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": l("keypad.srGroup"),
      "data-value": e,
      "data-ds-check": "amount-keypad",
      ...u,
      children: [
        /* @__PURE__ */ t(Ge, { value: "1", label: Ye[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: g("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(Ge, { value: "2", label: Ye[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: g("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(Ge, { value: "3", label: Ye[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: g("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          sd,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(Ge, { value: "4", label: Ye[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: g("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(Ge, { value: "5", label: Ye[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: g("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(Ge, { value: "6", label: Ye[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: g("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(Ge, { value: "7", label: Ye[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: g("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(Ge, { value: "8", label: Ye[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: g("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(Ge, { value: "9", label: Ye[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: g("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(Ge, { value: ".", label: Ye["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: g("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(Ge, { value: "0", label: Ye[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: g("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(Ge, { value: "000", label: Ye["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: g("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Wm = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], pt = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Um({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const m = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), p = (h, f) => {
    const g = h === void 0 ? -1 : pt.findIndex((k) => k.value === h);
    return pt[(g + f + pt.length) % pt.length] ?? pt[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: m,
      role: "radiogroup",
      "aria-label": l("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: pt.map((h) => /* @__PURE__ */ t(
          od,
          {
            segment: h,
            selected: h.value === e,
            disabled: a,
            onChange: n,
            walk: p
          },
          h.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: l("movementType.choose") }) : null
      ]
    }
  );
}
function od({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: o } = Q({ onPress: () => r?.(e.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "movement-type-control",
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": l(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (u) => {
        const m = u.key === "ArrowLeft" || u.key === "ArrowDown" ? 1 : u.key === "ArrowRight" || u.key === "ArrowUp" ? -1 : 0;
        if (m === 0) return;
        u.preventDefault();
        const p = i(e.value, m);
        r?.(p.value);
        const h = u.currentTarget.parentElement;
        (h ? Array.from(h.querySelectorAll('[role="radio"]')) : [])[pt.findIndex((g) => g.value === p.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: l(e.word) })
    }
  );
}
const Ym = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function Pe({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: o,
  id: d,
  style: u,
  ref: m,
  children: p,
  ...h
}) {
  const { isPressed: f, pressProps: g } = Q({ onPress: n, onLongPress: a, disabled: r }), { density: k } = Un(), w = [
    "mds-icon-button",
    (i ?? k) === "large" ? "mds-icon-button--large" : "",
    s === "secondary" ? "mds-icon-button--secondary" : "",
    s === "primary" ? "mds-icon-button--primary" : "",
    f ? "mds-icon-button--pressed" : "",
    o
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ c(
      "button",
      {
        ref: m,
        id: d,
        style: u,
        "data-ds-check": "icon-button",
        ...g,
        ...h,
        type: "button",
        className: w,
        "aria-label": e,
        disabled: r,
        children: [
          s === "secondary" || s === "primary" ? /* @__PURE__ */ t("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
          p
        ]
      }
    )
  );
}
const Gm = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function Ne({
  variant: e = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: o = "idle",
  onSaveShown: d,
  leading: u,
  trailing: m,
  onPress: p,
  onLongPress: h,
  disabled: f = !1,
  className: g,
  id: k,
  style: b,
  ref: w,
  children: y,
  ...v
}) {
  const x = o === "sending", S = s || x, { isPressed: N, pressProps: H } = Q({
    onPress: p,
    onLongPress: h,
    disabled: f || S
  }), M = ar(S), A = o === "saved", P = B(d);
  X(() => {
    P.current = d;
  }, [d]);
  const C = B({ timer: null, fired: !0 });
  X(() => {
    if (!A || C.current.timer !== null && !C.current.fired) return;
    const I = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, V = I ? Ze.motion["save-hold-reduced"] : Ze.motion["save-hold"], R = I ? V : Ze.motion["check-draw"] + V, J = { timer: null, fired: !1 };
    J.timer = window.setTimeout(() => {
      J.fired = !0, C.current = { timer: null, fired: !0 }, P.current?.();
    }, R), C.current = J;
  }, [A]), X(() => {
    o === "failed" && C.current.timer !== null && !C.current.fired && (window.clearTimeout(C.current.timer), C.current = { timer: null, fired: !0 });
  }, [o]);
  const L = Un().density, $ = i ?? L, Z = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    $ === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    N ? "mds-button--pressed" : "",
    x ? "mds-button--saving" : "",
    A ? "mds-button--saved" : "",
    g
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) is
       the single activation path for that instance and must win over the
       hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ c(
      "button",
      {
        ref: w,
        id: k,
        style: b,
        "data-ds-check": "button",
        ...H,
        ...v,
        type: "button",
        className: Z,
        disabled: f,
        "aria-busy": S || void 0,
        children: [
          M && !x ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : u ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: u }) : null,
          /* @__PURE__ */ t("span", { className: "mds-button-label", children: y }),
          m ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: m }) : null,
          x && M ? (
            /* ح24: the spinner replaces the LABEL — the label keeps its box
                (hidden) so the width never moves (criterion 1). */
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
          ) : null,
          A ? (
            /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
                revealed by the check-draw clip — left to right, never
                mirrored; reduced motion lands it complete. The polite
                announcement rides sr.saved. */
            /* @__PURE__ */ c(ne, { children: [
              /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20, className: "mds-button-check" }) }),
              /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: l("sr.saved") })
            ] })
          ) : null
        ]
      }
    )
  );
}
const Xm = [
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
  "withIcon",
  "large"
], ea = /* @__PURE__ */ new Set();
function ld(e) {
  ea.add(e);
}
function dd(e) {
  ea.delete(e);
}
function cd() {
  return ea.size;
}
const Pt = /* @__PURE__ */ new Set(), br = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    br.seen = !0;
  },
  !0
);
const nn = { until: 0 }, ud = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    nn.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > nn.until || (nn.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function Be({
  label: e,
  accessibilityLabel: n,
  variant: a = "detail",
  size: r = "auto",
  children: i,
  pages: s,
  onPageChange: o,
  header: d,
  headerActions: u,
  hideClose: m = !1,
  onDismiss: p,
  onClosed: h,
  className: f,
  id: g,
  style: k,
  ref: b,
  ...w
}) {
  const y = r === "full", v = B(null), x = B(null), [S, N] = T(0), [H, M] = T(!1), [A, P] = T(!1), [C, L] = T(!1), $ = B(0), Z = B(0), I = B(0), V = B(null), R = B(null), J = B(null), {
    onPointerDownCapture: j,
    onPointerUpCapture: D,
    ...Y
  } = w, O = B(p);
  X(() => {
    O.current = p;
  }, [p]);
  const G = B(h);
  X(() => {
    G.current = h;
  }, [h]);
  const ie = pe(() => {
    V.current?.focus?.(), O.current(), G.current?.();
  }, []), fe = pe(() => {
    y && (V.current = document.activeElement ?? null);
  }, [y]), [ce] = T(() => /* @__PURE__ */ Symbol("sheet")), [re] = T(() => (Pt.add(ce), Pt.size >= 2 || cd() > 0 ? 2 : 1));
  X(
    () => (Pt.add(ce), () => {
      Pt.delete(ce);
    }),
    [ce]
  );
  const ke = () => {
    const _ = v.current?.querySelector(".mds-sheet-panel");
    return _ ? _.getBoundingClientRect().height * Le("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [ge, Se] = T(0), Me = B(0), he = s !== void 0 && s.length > 0;
  X(() => {
    Me.current = ge, o?.(ge);
  }, [ge, o]);
  const W = pe(() => {
    if (A) return;
    y || (V.current = document.activeElement ?? null), P(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (te) => setTimeout(() => te(performance.now()), 0))(() => {
      const te = v.current?.querySelector(".mds-sheet-panel");
      if (!te) {
        ie();
        return;
      }
      const de = getComputedStyle(te).transitionDuration, oe = de && de !== "0s" && de !== "";
      if (te.style.transform = "translateY(100%)", !oe) {
        ie();
        return;
      }
      const He = String(de).split(",");
      let Fe = 0;
      for (const at of He) {
        const mt = parseFloat(at);
        Number.isNaN(mt) || (Fe = Math.max(Fe, at.includes("ms") ? mt : mt * 1e3));
      }
      let qe = !1;
      const ze = () => {
        qe || (qe = !0, te.removeEventListener("transitionend", We), clearTimeout(Je), ie());
      }, We = (at) => {
        at.target === te && ze();
      }, Je = setTimeout(ze, Math.ceil(Fe * 1.25) + 40);
      te.addEventListener("transitionend", We);
    });
  }, [A, ie, y]), me = pe(() => {
    if (he && Me.current > 0) {
      Se((_) => Math.max(0, _ - 1));
      return;
    }
    W();
  }, [he, W]), ue = B(() => {
  });
  X(() => {
    ue.current = me;
  }, [me]);
  const ee = (_) => {
    if (!H) return;
    const te = performance.now(), de = te - I.current;
    de > 0 && ($.current = (_.clientY - Z.current) / de), Z.current = _.clientY, I.current = te, N(Math.max(0, _.clientY - F.current));
  }, F = B(0), se = (_) => {
    const te = _.target, de = v.current?.querySelector(".mds-sheet-body");
    if (!(de?.contains(te) && de && de.scrollTop > 0)) {
      if (A) {
        const He = v.current?.querySelector(".mds-sheet-panel");
        He && (He.style.transform = S ? `translateY(${S}px)` : ""), P(!1);
      }
      $.current = 0, Z.current = _.clientY, I.current = performance.now(), M(!0), _.currentTarget.setPointerCapture?.(_.pointerId);
    }
  }, le = () => {
    if (!H) return;
    M(!1);
    const _ = S > ke(), te = $.current > Le("motion.gesture.sheet-dismiss-velocity");
    _ || te ? me() : N(0);
  };
  X(() => {
    const _ = (te) => {
      if (te.key !== "Escape") return;
      let de = null;
      for (const oe of Pt) de = oe;
      de === ce && me();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [me, ce]), X(() => {
    if (!y) return;
    const _ = v.current?.querySelector(".mds-sheet-body");
    if (!_) return;
    const te = () => L(_.scrollTop > 0);
    return _.addEventListener("scroll", te, { passive: !0 }), () => _.removeEventListener("scroll", te);
  }, [y]), X(() => {
    if (!y) return;
    fe();
    const _ = typeof requestAnimationFrame == "function" ? (oe) => requestAnimationFrame(() => oe()) : (oe) => setTimeout(oe, 0), te = typeof cancelAnimationFrame == "function" ? (oe) => cancelAnimationFrame(oe) : (oe) => clearTimeout(oe), de = _(() => J.current?.focus());
    return () => te(de);
  }, []), X(() => {
    if (!y) return;
    const _ = v.current;
    if (!_ || typeof window > "u" || typeof document > "u" || getComputedStyle(_).position !== "fixed") return;
    const te = [];
    let de = _.parentElement;
    for (; de; ) {
      for (const oe of Array.from(de.parentElement?.children ?? []))
        oe !== de && oe instanceof HTMLElement && !oe.contains(_) && (oe.setAttribute("inert", ""), te.push(oe));
      de = de.parentElement;
    }
    return () => {
      for (const oe of te) oe.removeAttribute("inert");
    };
  }, []);
  const q = B(null), E = B(0), U = B(0);
  X(() => {
    if (E.current = performance.now(), typeof document > "u") return;
    const _ = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", te = parseFloat(_);
    U.current = Number.isNaN(te) ? 0 : _.includes("ms") ? te : te * 1e3;
  }, []);
  const K = [
    "mds-sheet",
    a === "form" ? "mds-sheet--form" : "",
    a === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    re === 2 ? "mds-sheet--stacked" : "",
    H ? "mds-sheet--dragging" : "",
    A ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (_) => {
        v.current = _, _ && (_.close = () => ue.current()), typeof b == "function" ? b(_) : b && (b.current = _);
      },
      id: g,
      style: k,
      className: K,
      "data-ds-sheet-level": String(re),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": he ? s[ge].title : n ?? e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (_) => {
        R.current = J.current?.contains(_.target) ? _.pointerId : null, j?.(_);
      },
      onPointerUpCapture: (_) => {
        R.current === _.pointerId && (nn.until = performance.now() + ud), R.current = null, D?.(_);
      },
      ...Y,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (_) => {
              q.current = _.pointerId;
            },
            onPointerUp: (_) => {
              q.current === _.pointerId && (q.current = null, !(performance.now() - E.current < U.current) && me());
            },
            onPointerCancel: () => {
              q.current = null;
            },
            onClick: () => {
              br.seen || performance.now() - E.current < U.current || me();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: J,
            className: "mds-sheet-panel",
            tabIndex: -1,
            style: S ? { transform: `translateY(${S}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: C ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(Ne, { variant: "text", className: "mds-sheet-back", onPress: me, children: [
                    /* @__PURE__ */ t(Zt, {}),
                    l("a.back")
                  ] }),
                  /* @__PURE__ */ t(
                    "h2",
                    {
                      ref: x,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      children: e
                    }
                  )
                ] })
              ) : /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (_) => {
                      F.current = _.clientY - S, se(_);
                    },
                    onPointerMove: ee,
                    onPointerUp: le,
                    onPointerCancel: le,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ c("header", { className: "mds-sheet-header", children: [
                        he && ge > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ c(
                            Ne,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: me,
                              children: [
                                /* @__PURE__ */ t(Zt, {}),
                                l("a.back")
                              ]
                            }
                          )
                        ) : null,
                        d !== void 0 ? d : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: he ? s[ge].title : e })
                      ] })
                    ]
                  }
                ),
                m ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Pe, { label: l("sheet.close"), onPress: me, children: /* @__PURE__ */ t(St, {}) }) }),
                u ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: u }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: he ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(ge),
                  children: s.map((_, te) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        te === ge ? "mds-sheet-page--current" : "",
                        te < ge ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(te - ge) },
                      "aria-label": _.title,
                      "aria-hidden": te === ge ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: _.content
                    },
                    _.title
                  ))
                }
              ) : i })
            ]
          }
        )
      ]
    }
  );
}
const Km = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], md = Le("motion.response-max-ms");
function kr({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: o = !1,
  unit: d,
  disabled: u = !1,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...g
}) {
  const k = r ?? (o ? 1 : 0), b = n ?? k, w = u || (o ? b - 1 < k : b <= k), y = u || i !== void 0 && b >= i, v = () => String(o ? parseFloat(b.toFixed(3)) : b), [x, S] = T(!1), [N, H] = T(null), M = (j) => {
    const D = N ?? String(parseFloat(b.toFixed(3)));
    let Y;
    if (j === "backspace")
      Y = D.slice(0, -1);
    else {
      Y = D + j;
      const G = Y.split(".");
      if (G.length > 2 || G[1] !== void 0 && G[1].length > 3) return;
    }
    H(Y);
    const O = Number.parseFloat(Y);
    Number.isFinite(O) && (O < k || i !== void 0 && O > i || a?.(parseFloat(O.toFixed(3))));
  }, [A, P] = T(null), C = A ?? String(b), L = B(null), $ = B(() => {
  }), Z = B(n), I = pe(() => {
    L.current !== null && (clearInterval(L.current), L.current = null);
  }, []), V = pe(
    (j) => {
      P(null);
      const D = Z.current ?? k, Y = o ? D + j : D + j * s;
      Y < k || i !== void 0 && Y > i || a?.(Number.isInteger(Y) ? Y : Number(Y.toFixed(3)));
    },
    [k, i, s, a, o]
  );
  X(() => {
    $.current = V, Z.current = n;
  });
  const R = pe((j) => {
    I(), $.current(j), L.current = setInterval(() => $.current(j), md);
  }, [I]);
  X(() => I, [I]);
  const J = ["mds-quantity-stepper", u ? "mds-quantity-stepper--disabled" : "", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: p,
      style: h,
      className: J,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": b,
      "data-ds-check": "quantity-stepper",
      ...g,
      children: [
        /* @__PURE__ */ t(
          pa,
          {
            icon: /* @__PURE__ */ t(Zs, { size: 20 }),
            name: l("quantity.decrease"),
            disabled: w,
            step: () => V(-1),
            startRepeat: () => R(-1),
            stopRepeat: I
          }
        ),
        o ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ c("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: u,
                "aria-label": d ? `${e} ${v()} ${d}` : `${e} ${v()}`,
                "data-ds-check": "quantity-value",
                onClick: () => S(!0),
                children: v()
              }
            ),
            d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
          ] })
        ) : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: C,
              disabled: u,
              onFocus: () => P(String(b)),
              onChange: (j) => {
                const D = j.currentTarget.value;
                P(D);
                const Y = Number.parseInt(D, 10);
                Number.isFinite(Y) && Y >= k && (i === void 0 || Y <= i) && a?.(Y);
              },
              onBlur: () => {
                const j = Number.parseInt(A ?? "", 10), D = Number.isFinite(j) ? Math.min(Math.max(j, k), i ?? Number.MAX_SAFE_INTEGER) : b, Y = Math.round(D / s) * s, O = Math.min(Math.max(Y, k), i ?? Number.MAX_SAFE_INTEGER);
                O !== b && a?.(O), P(null);
              }
            }
          ),
          d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
        ] }),
        /* @__PURE__ */ t(
          pa,
          {
            icon: /* @__PURE__ */ t(sn, { size: 20 }),
            name: l("quantity.increase"),
            disabled: y,
            step: () => V(1),
            startRepeat: () => R(1),
            stopRepeat: I
          }
        ),
        o && x ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            Be,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                S(!1), H(null);
              },
              children: /* @__PURE__ */ t(
                gr,
                {
                  value: N ?? String(parseFloat(b.toFixed(3))),
                  onChange: M,
                  onLongPress: () => {
                    H(null), a?.(k);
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
function pa({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = Q({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), u = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: u,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (m) => {
        (m.key === " " || m.key === "Enter") && !m.repeat && (m.preventDefault(), i());
      },
      onKeyUp: (m) => {
        (m.key === " " || m.key === "Enter") && s();
      },
      ...d,
      onPointerUp: (m) => {
        s(), d.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        s(), d.onPointerCancel(m);
      },
      children: e
    }
  );
}
const Qm = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], hd = {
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
function rt(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > ta(i, r)))
    return { year: i, month: r, day: a };
}
function ta(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Te(e) {
  return `${In(e.day)}/${In(e.month)}/${e.year}`;
}
function Ve(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function ft(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function Qe(e) {
  const n = rt(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function In(e) {
  return e < 10 ? `0${e}` : String(e);
}
function pd(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function vr(e, n) {
  const a = (pd(e) - n + 7) % 7;
  return ft(Ve(e) - a);
}
function xr(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function fd(e) {
  return { year: e.year, month: e.month, day: ta(e.year, e.month) };
}
function vn(e, n) {
  const a = rt(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Te(vr(a, n)) };
  if (e.size === "month")
    return { ...e, start: Te(xr(a)) };
  if (e.size === "custom") {
    const r = rt(e.end ?? e.start) ?? a, [i, s] = Ve(a) <= Ve(r) ? [a, r] : [r, a];
    return { size: "custom", start: Te(i), end: Te(s) };
  }
  return { ...e, start: Te(a) };
}
function on(e) {
  const n = rt(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? ft(Ve(n) + 6) : e.size === "month" ? fd(n) : rt(e.end ?? e.start) ?? n : _t();
}
function fa(e, n, a) {
  const r = vn(e, n), i = rt(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: Te(o) };
  }
  if (r.size === "week")
    return { size: "week", start: Te(ft(Ve(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Ve(on(r)) - Ve(i) + 1, o = a * s;
    return {
      size: "custom",
      start: Te(ft(Ve(i) + o)),
      end: Te(ft(Ve(on(r)) + o))
    };
  }
  return { size: "day", start: Te(ft(Ve(i) + a)) };
}
function gd(e, n, a) {
  return e === "month" ? { size: "month", start: Te(xr(a)) } : e === "week" ? { size: "week", start: Te(vr(a, n)) } : { size: "day", start: Te(a) };
}
function bd(e, n) {
  return Qe(e.start) === Qe(n.start) && e.size === n.size;
}
function _t() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function ln(e) {
  return l(hd[e]);
}
function dn(e) {
  return `${e.day} ${ln(e.month)}`;
}
function yr(e, n, a = _t()) {
  const r = vn(e, n), i = rt(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = on(r);
  return r.size === "month" ? {
    text: `${In(i.month)}/${i.year}`,
    spoken: `${ln(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Te(i)} – ${Te(s)}`,
    spoken: `${dn(i)} ${l("period.spokenTo")} ${ga(s, i)}`
  } : r.size === "custom" ? {
    text: `${Te(i)} – ${Te(s)}`,
    spoken: `${dn(i)} ${l("period.spokenTo")} ${ga(s, i)}`
  } : {
    text: Ve(i) === Ve(a) ? l("dateWord.today") : Te(i),
    spoken: `${i.day} ${ln(i.month)} ${i.year}`
  };
}
function ga(e, n) {
  return e.year !== n.year ? `${dn(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${dn(e)} ${e.year}` : `${e.day} ${ln(e.month)} ${e.year}`;
}
const Rn = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], wr = {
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
function ba(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: e.count ?? 1, attention: e.attention === !0 };
}
function Nr({
  month: e,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  cellShape: d = "circle",
  today: u,
  collapsible: m = !1,
  collapsed: p,
  onCollapsedChange: h,
  collapseProgress: f,
  foldRef: g,
  onToggle: k,
  onChange: b,
  className: w,
  id: y,
  style: v,
  ref: x,
  ...S
}) {
  const N = Oe(() => {
    if (u !== void 0) {
      const F = /^(\d{4})-(\d{2})-(\d{2})$/.exec(u);
      if (F) return { year: +F[1], month: +F[2], day: +F[3] };
    }
    return _t();
  }, [u]), H = Oe(() => {
    const F = e.split("/");
    if (F.length === 2) {
      const se = Number.parseInt(F[1], 10), le = Number.parseInt(F[0], 10);
      if (Number.isFinite(se) && Number.isFinite(le) && le >= 1 && le <= 12)
        return { year: se, month: le };
    }
    return { year: N.year, month: N.month };
  }, [e, N.year, N.month]), M = Oe(
    () => yd(H.year, H.month, s),
    [H.year, H.month, s]
  ), A = o === "single" && typeof n == "string" ? n : void 0, P = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [C, L] = T(!1), $ = p ?? C, Z = (F) => {
    p === void 0 && L(F), h?.(F);
  }, I = f === void 0 ? void 0 : Math.min(1, Math.max(0, f)), V = I !== void 0 && I > 0 && I < 1, R = I !== void 0 ? I >= 1 : $, J = A ?? P?.start ?? void 0, j = Oe(() => {
    const F = J ?? Te(N);
    return M.findIndex((se) => se.some((le) => le.date === F));
  }, [M, J, N]), D = d === "tile", Y = B(null), O = B(0), G = B(0), ie = B(null);
  X(() => {
    if (!D) return;
    const F = Y.current;
    if (!F) return;
    const se = () => {
      const q = F.querySelector(".mds-month-week");
      if (!q) return;
      const E = q.offsetHeight;
      E !== O.current && (O.current = E, ie.current?.(G.current));
    };
    if (se(), typeof ResizeObserver > "u") return;
    const le = new ResizeObserver(se);
    return le.observe(F), () => le.disconnect();
  }, [D, M.length]);
  const fe = () => Math.max(0, M.length - 1) * O.current, ce = (F) => {
    const se = Y.current;
    if (!se) return;
    const le = fe(), q = Math.max(0, Math.min(F, le));
    G.current = q;
    const E = le > 0 ? q / le : 0, U = E >= 0.99, K = E * Math.max(0, j) * O.current;
    se.style.setProperty("--mds-month-clip", `${Math.round(q * 100) / 100}px`), se.style.setProperty("--mds-month-p", String(Math.round(E * 1e4) / 1e4)), se.style.setProperty("--mds-month-shift", `${-Math.round(K * 100) / 100}px`), se.style.setProperty("--mds-month-handle-shift", `${-Math.round(q * 100) / 100}px`), U ? se.setAttribute("data-fold-week", "1") : se.removeAttribute("data-fold-week");
    const _ = se.querySelector(".mds-month-collapse");
    _ && (_.setAttribute("aria-expanded", String(!U)), _.setAttribute("aria-label", l(U ? "month.expandToMonth" : "month.collapseToWeek")));
  };
  Ce(() => {
    ie.current = ce;
  }), Ce(() => {
    D && ce(G.current);
  }, [D, M.length, j]);
  const re = Oe(() => ({
    setFold: (F) => ce(F),
    foldDistance: fe,
    isFolded: () => Y.current?.hasAttribute("data-fold-week") === !0,
    root: () => Y.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [M.length, j]);
  Rr(g, () => re, [re]);
  const ke = V ? j >= 0 ? j : 0 : -1, ge = V ? Math.max(ke, M.length - 1 - ke) : 0, Se = (F) => {
    if (!V || F === ke) return 0;
    const se = ge - Math.abs(F - ke);
    return Math.min(1, Math.max(0, (I ?? 0) * ge - se));
  }, Me = (F) => String(Math.round(F * 1e6) / 1e6), he = M.flat().find((F) => F.month === H.month)?.date, W = [
    "mds-month-grid",
    `mds-month-grid--${o}`,
    `mds-month-grid--${d}`,
    m ? "mds-month-grid--collapsible" : "",
    R ? "mds-month-grid--collapsed" : "",
    V ? "mds-month-grid--collapsing" : "",
    w
  ].filter(Boolean).join(" "), me = l("month.srGrid", { month: l(wr[H.month]), year: H.year }), ue = V ? { ...v, "--mds-month-progress": Me(I ?? 0) } : v, ee = (F) => {
    if (o === "single") {
      b?.(F.date);
      return;
    }
    if (o === "range") {
      if (P === void 0 || P.start === void 0 || P.end !== void 0) {
        b?.({ start: F.date });
        return;
      }
      if (Qe(F.date) <= Qe(P.start)) {
        b?.({ start: F.date });
        return;
      }
      b?.({ start: P.start, end: F.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (F) => {
        Y.current = F, typeof x == "function" ? x(F) : x && (x.current = F);
      },
      id: y,
      style: ue,
      className: W,
      role: "grid",
      "aria-label": me,
      "data-month": `${String(H.month).padStart(2, "0")}/${H.year}`,
      "data-collapse-progress": I !== void 0 ? Me(I) : void 0,
      onKeyDown: o === "view" ? void 0 : (F) => Ad(F),
      "data-ds-check": "month-grid",
      ...S,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: Rn.map((F, se) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: l(Rn[(se + s) % 7]) }, se)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-month-body", D ? "mds-month-body--fold" : ""].filter(Boolean).join(" "),
            ...R ? { "data-collapsed-week": j } : {},
            children: (R ? [M[j >= 0 ? j : 0]] : M).map(
              (F, se) => {
                const le = V ? Se(se) : 0, q = [
                  "mds-month-week",
                  R ? "mds-month-week--collapsed" : "",
                  V && se === ke ? "mds-month-week--anchor" : "",
                  V && le >= 1 ? "mds-month-week--folded" : "",
                  V && le > 0 && le < 1 ? "mds-month-week--folding" : ""
                ].filter(Boolean).join(" "), E = V && le > 0 && le < 1 ? { "--mds-month-fold": Me(le) } : R && se === 0 && j > 0 ? { transform: "translateY(0)" } : void 0;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: q,
                    role: "row",
                    style: E,
                    children: F.map((U, K) => {
                      const _ = U.month !== H.month;
                      if (_ && (!D || se !== j))
                        return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, K);
                      const te = U.date === he;
                      return /* @__PURE__ */ t(
                        xd,
                        {
                          day: U,
                          selected: A === U.date,
                          rangeStart: P?.start === U.date,
                          rangeEnd: P?.end === U.date,
                          inRange: P?.start !== void 0 && P?.end !== void 0 && Qe(P.start) <= Qe(U.date) && Qe(U.date) <= Qe(P.end),
                          count: ba(a?.[U.date]).count,
                          attention: ba(a?.[U.date]).attention,
                          cellShape: d,
                          adjacent: D && _,
                          collapsed: R,
                          disabled: r !== void 0 && Qe(U.date) < Qe(r) || i !== void 0 && Qe(U.date) > Qe(i),
                          focusable: te,
                          mode: o,
                          isToday: Ve(U) === Ve(N),
                          onPick: ee
                        },
                        U.date
                      );
                    })
                  },
                  se
                );
              }
            )
          }
        ),
        D ? /* @__PURE__ */ t(kd, { onPress: () => k?.() }) : m ? /* @__PURE__ */ t(vd, { collapsed: $, onToggle: () => Z(!$) }) : null
      ]
    }
  );
}
function kd({ onPress: e }) {
  const { isPressed: n, pressProps: a } = Q({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: [
        "mds-month-collapse",
        "mds-month-collapse--fold",
        n ? "mds-month-collapse--pressed" : ""
      ].filter(Boolean).join(" "),
      "aria-expanded": !0,
      "aria-label": l("month.collapseToWeek"),
      "data-ds-check": "month-grid-collapse",
      ...a,
      children: /* @__PURE__ */ t("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function vd({ collapsed: e, onToggle: n }) {
  const { isPressed: a, pressProps: r } = Q({ onPress: n }), i = l(e ? "month.expandToMonth" : "month.collapseToWeek");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: [
        "mds-month-collapse",
        a ? "mds-month-collapse--pressed" : ""
      ].filter(Boolean).join(" "),
      "aria-expanded": !e,
      "aria-label": i,
      "data-ds-check": "month-grid-collapse",
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function xd({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: o,
  cellShape: d,
  adjacent: u,
  collapsed: m,
  disabled: p,
  focusable: h,
  mode: f,
  isToday: g,
  onPick: k
}) {
  const b = f !== "view" && !p, { isPressed: w, pressProps: y } = Q({
    onPress: () => k(e),
    disabled: !b
  }), v = d === "square", x = d === "plain", S = d === "tile", N = v ? 1 : S ? s > 0 ? 1 : 0 : s, H = wd(e, g, s, o, v, n, S), M = [
    "mds-month-cell-button",
    u ? "mds-month-cell-button--adjacent" : "",
    m ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    w ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), A = x && N < 1 ? null : /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-month-dots",
        N >= 1 ? "" : "mds-month-dots--empty",
        (v || S) && o ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        N >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        N >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        N >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), P = S ? /* @__PURE__ */ c("span", { className: "mds-month-tile", children: [
    /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }),
    A
  ] }) : v ? /* @__PURE__ */ c("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
    /* @__PURE__ */ t(
      "span",
      {
        className: [
          "mds-month-mark-number",
          g ? "mds-strong-line" : "mds-type-body"
        ].join(" "),
        children: e.day
      }
    ),
    A
  ] }) : x ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    P,
    v || S ? null : A
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: M,
      "aria-label": H,
      disabled: p,
      tabIndex: h ? 0 : -1,
      "data-day": e.date,
      ...b ? y : {},
      children: [
        P,
        v || S ? null : A
      ]
    }
  ) });
}
function yd(e, n, a) {
  const r = ta(e, n), i = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = Date.UTC(e, n - 1, 1 - i), o = Math.ceil((i + r) / 7) * 7, d = [];
  for (let u = 0; u < o; u += 7)
    d.push(
      Array.from({ length: 7 }, (m, p) => {
        const h = new Date(s + (u + p) * 864e5), f = { year: h.getUTCFullYear(), month: h.getUTCMonth() + 1, day: h.getUTCDate() };
        return { ...f, date: Te(f) };
      })
    );
  return d;
}
function wd(e, n, a, r = !1, i = !1, s = !1, o = !1) {
  let d = l("month.srCell", {
    day: e.day,
    month: l(wr[e.month]),
    weekday: l(Rn[Nd(e)])
  });
  return n && (d = l("month.srCellToday", { name: d, today: l("dateWord.today") })), o ? (s && (d = l("month.srCellSelected", { name: d })), a > 0 && (d = l("month.srCellCount", { name: d, counted: Bt(a, an.dayOrders) })), r && (d = l("month.srCellAttention", { name: d })), d) : i && r ? l("month.srCellAttention", { name: d }) : (a > 0 && (d = l("month.srCellCount", { name: d, counted: Bt(a, an.dayItems) })), d);
}
function Nd(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Ad(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Pd(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = Te(ft(Ve(a) + r)), s = e.currentTarget, o = s.querySelector(`button[data-day="${i}"]`);
  o && !o.disabled && Sd(o, s) && o.focus();
}
function Sd(e, n) {
  if (e.classList.contains("mds-month-cell-button--adjacent") && !n.hasAttribute("data-fold-week"))
    return !1;
  const a = e.closest(".mds-month-body");
  if (!a) return !0;
  const r = a.getBoundingClientRect();
  if (r.top === 0 && r.bottom === 0) return !0;
  const i = Number.parseFloat(
    n.style.getPropertyValue("--mds-month-clip") || "0"
  ) || 0, s = r.bottom - i, o = e.getBoundingClientRect();
  return o.top < s && o.bottom > r.top;
}
function Pd(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const Jm = [
  "default",
  "month-data",
  "today-ring",
  "items-dots",
  "day-disabled",
  "range-start",
  "range-growing",
  "range-complete",
  "view-mode",
  "month-swap",
  "square-shape",
  "square-attention",
  "square-today",
  "square-selected",
  "square-200"
], Md = 90, ka = 10, Hd = 48, Cd = 2, Bd = 0.99;
function va(e, n) {
  if (typeof document > "u") return n;
  const a = getComputedStyle(document.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(a);
  return Number.isFinite(r) ? r : n;
}
function xa(e, n) {
  const a = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(e);
  if (!a) return n;
  const [, r, i, s, o] = a, d = Number.parseFloat(r ?? "0"), u = Number.parseFloat(i ?? "0"), m = Number.parseFloat(s ?? "1"), p = Number.parseFloat(o ?? "1");
  let h = 0, f = 1;
  for (let k = 0; k < 24; k += 1) {
    const b = (h + f) / 2;
    3 * b * (1 - b) * (1 - b) * d + 3 * b * b * (1 - b) * m + b * b * b < n ? h = b : f = b;
  }
  const g = (h + f) / 2;
  return 3 * g * (1 - g) * (1 - g) * u + 3 * g * g * (1 - g) * p + g * g * g;
}
function ya() {
  return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Td(e, n) {
  const a = e.current;
  if (!a) return !1;
  const r = a.foldDistance(), i = n(), s = Math.max(0, Math.min(i, r));
  return a.setFold(s), r > 0 && s / r >= Bd;
}
function jd(e) {
  const n = e.current;
  return n ? n.isFolded() ? 0 : n.foldDistance() : null;
}
function Zd(e, n) {
  const a = e.current;
  return a ? n === "week" ? a.foldDistance() : 0 : null;
}
function eh(e) {
  const { grid: n, onMonthStep: a, onWeekStep: r, scroller: i } = e, [s, o] = T(!1), d = pe(() => i ? (i() ?? { scrollTop: 0 }).scrollTop : (document.scrollingElement ?? document.documentElement).scrollTop, [i]), u = pe((A) => {
    if (i) {
      const C = i();
      C && (C.scrollTop = A);
      return;
    }
    const P = document.scrollingElement;
    P ? P.scrollTop = A : document.documentElement.scrollTop = A;
  }, [i]), m = B(1), p = B(0), h = B(!1), f = B(null), g = B(null), k = B(null), b = B(null), w = pe(() => {
    const A = Td(n, d);
    o((P) => P === A ? P : A);
  }, [n, d]), y = pe(() => {
    const A = n.current;
    if (!A || h.current) return;
    const P = A.foldDistance(), C = d();
    if (C <= 0 || C >= P) return;
    const L = m.current > 0 ? P : 0;
    if (ya()) {
      u(L);
      return;
    }
    const $ = va("--mds-motion-duration-lg", 360), Z = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", I = C, V = performance.now();
    b.current?.();
    const R = (J) => {
      const j = Math.min(1, (J - V) / $), D = xa(Z, j);
      u(I + (L - I) * D), j < 1 ? k.current = requestAnimationFrame(R) : b.current = null;
    };
    b.current = () => {
      k.current !== null && cancelAnimationFrame(k.current), k.current = null, b.current = null;
    }, k.current = requestAnimationFrame(R);
  }, [n, d, u]), v = pe(() => {
    b.current?.(), b.current = null;
  }, []), x = pe(() => {
    f.current !== null && window.clearTimeout(f.current), f.current = window.setTimeout(() => {
      f.current = null, y();
    }, Md);
  }, [y]);
  X(() => {
    const A = i?.() ?? window, P = () => {
      const C = d();
      C !== p.current && (m.current = C > p.current ? 1 : -1, p.current = C), g.current === null && (g.current = requestAnimationFrame(() => {
        g.current = null, w();
      })), x();
    };
    return A.addEventListener("scroll", P, { passive: !0 }), g.current = requestAnimationFrame(() => {
      g.current = null, w();
    }), () => {
      A.removeEventListener("scroll", P), g.current !== null && cancelAnimationFrame(g.current), f.current !== null && window.clearTimeout(f.current), v();
    };
  }, [w, x, d, v, i]), X(() => {
    const A = () => {
      h.current = !0, v(), f.current !== null && window.clearTimeout(f.current);
    }, P = () => {
      h.current = !1, x();
    };
    window.addEventListener("touchstart", A, { passive: !0 }), window.addEventListener("touchend", P, { passive: !0 }), window.addEventListener("touchcancel", P, { passive: !0 });
    const C = () => v();
    return window.addEventListener("wheel", C, { passive: !0 }), () => {
      window.removeEventListener("touchstart", A), window.removeEventListener("touchend", P), window.removeEventListener("touchcancel", P), window.removeEventListener("wheel", C);
    };
  }, [v, x]);
  const S = B(null);
  X(() => {
    const A = n.current?.root() ?? null, P = A !== S.current;
    if (S.current = A, P && A && w(), !A) return;
    let C = null, L = null;
    const $ = (V) => {
      const R = V.touches[0];
      R && (C = { x: R.clientX, y: R.clientY }, L = null);
    }, Z = (V) => {
      if (!C || L) return;
      const R = V.touches[0];
      if (!R) return;
      const J = Math.abs(R.clientX - C.x), j = Math.abs(R.clientY - C.y);
      J < ka && j < ka || (L = j > J ? "v" : "h");
    }, I = (V) => {
      const R = C;
      C = null;
      const J = L;
      if (L = null, !R || J !== "h") return;
      const j = V.changedTouches[0];
      if (!j) return;
      const D = j.clientX - R.x, Y = Math.abs(j.clientY - R.y);
      if (Math.abs(D) < Hd || Math.abs(D) <= Cd * Y) return;
      const O = D > 0 ? 1 : -1;
      n.current?.isFolded() ? r?.(O) : a?.(O);
    };
    return A.addEventListener("touchstart", $, { passive: !0 }), A.addEventListener("touchmove", Z, { passive: !0 }), A.addEventListener("touchend", I, { passive: !0 }), () => {
      A.removeEventListener("touchstart", $), A.removeEventListener("touchmove", Z), A.removeEventListener("touchend", I);
    };
  });
  const N = pe((A) => {
    if (ya()) {
      u(A), w();
      return;
    }
    v();
    const P = va("--mds-motion-duration-lg", 360), C = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", L = d(), $ = performance.now(), Z = (I) => {
      const V = Math.min(1, (I - $) / P), R = xa(C, V);
      u(L + (A - L) * R), V < 1 ? k.current = requestAnimationFrame(Z) : b.current = null;
    };
    b.current = () => {
      k.current !== null && cancelAnimationFrame(k.current), k.current = null, b.current = null;
    }, k.current = requestAnimationFrame(Z);
  }, [d, u, v, w]), H = pe(() => {
    const A = jd(n);
    A !== null && N(A);
  }, [n, N]), M = pe((A, P = "auto") => {
    const C = Zd(n, A);
    if (C !== null) {
      if (P === "animated") {
        N(C);
        return;
      }
      v(), u(C), w();
    }
  }, [n, u, w, v, N]);
  return { isWeek: s, toggle: H, scrollTo: M };
}
function st({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: i,
  disabled: s = !1,
  emphasis: o = "primary",
  describedBy: d,
  caption: u,
  onRetry: m,
  leadingContent: p,
  leading: h = !0,
  trailing: f,
  className: g,
  id: k,
  style: b,
  ref: w,
  ...y
}) {
  const v = nr(), x = v.keyboardHeight > 0 ? {
    bottom: `calc(${v.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, S = ["mds-action-bar", h ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: w,
      id: k,
      style: { ...x, ...b },
      className: S,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        p ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: p }) : null,
        u ? m ? /* @__PURE__ */ t(Ne, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: u }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: u })
        ) : null,
        /* @__PURE__ */ t(
          Ne,
          {
            variant: o === "secondary" ? "secondary" : "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: i,
            disabled: s,
            "aria-describedby": d,
            leading: f,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const th = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function na({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  let p = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), p = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...m,
      children: p.map((h) => /* @__PURE__ */ t(
        Ld,
        {
          segment: h,
          selected: h.value === n,
          disabled: r || h.disabled === !0,
          onChange: a
        },
        h.value
      ))
    }
  );
}
function Ld({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "segmented-control",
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
const nh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Ar = ["day", "week", "month"];
function $d({
  value: e,
  items: n = Ar,
  max: a,
  weekStart: r = 0,
  today: i,
  hideJump: s = !1,
  weekArrows: o,
  trailing: d,
  onChange: u,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...g
}) {
  const [k, b] = T(!1), w = vn(e, r), y = Oe(() => {
    if (i !== void 0) {
      const C = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (C) return { year: +C[1], month: +C[2], day: +C[3] };
    }
    return _t();
  }, [i]), v = yr(w, r, y), x = fa(w, r, 1), S = rt(a), N = (() => {
    if (!o || S === void 0) return !1;
    const C = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.from);
    return C ? Ve({ year: Number.parseInt(C[1] ?? "0", 10), month: Number.parseInt(C[2] ?? "0", 10), day: Number.parseInt(C[3] ?? "0", 10) }) + 7 > Ve(S) : !1;
  })(), H = o ? N : S !== void 0 && Ve(on(x)) > Ve(S), M = w.size === "day" || w.size === "week" || w.size === "month" ? gd(w.size, r, y) : void 0, A = !s && M !== void 0 && !bd(w, M), P = ["mds-period-switcher", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: p, style: h, className: P, "data-size": w.size, "data-ds-check": "period-switcher", ...g, children: [
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekPrev" : wa(w.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : u?.(fa(w, r, -1));
        },
        children: /* @__PURE__ */ t(Zt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(Ed, { text: v.text }) : /* @__PURE__ */ t(
      Vd,
      {
        name: l("period.srName", { spoken: v.spoken }),
        text: v.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekNext" : wa(w.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : u?.(x);
        },
        disabled: H,
        children: /* @__PURE__ */ t(nt, { size: 24 })
      }
    ),
    A && M ? /* @__PURE__ */ t(
      Ne,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => u?.(M),
        children: l(_d(w.size))
      }
    ) : null,
    d,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: v.spoken }),
    k && n.length > 1 ? /* @__PURE__ */ t(
      Id,
      {
        value: w,
        items: n,
        weekStart: r,
        onResize: (C) => {
          u?.(C), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Vd({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: be({ text: n }) }, n),
    /* @__PURE__ */ t(ot, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Ed({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: be({ text: e }) }, e) });
}
function Id({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, o] = T(!1), d = Ar.filter((u) => n.includes(u)).map((u) => ({
    value: u,
    label: l(Dd(u))
  }));
  return /* @__PURE__ */ c(Be, { label: l("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      na,
      {
        label: l("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (u) => {
          r(vn({ size: u, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(Rd, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ t(st, { label: l("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Rd({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = Q({ onPress: n }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: i, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: l("period.custom") }) });
}
function Dd(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function wa(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function _d(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const ah = [
  "default",
  "month-current",
  "stepped-back",
  "week-past",
  "day-today",
  "sheet-open",
  "custom-armed",
  "next-disabled",
  "month-only",
  "trailing-tile"
];
function Sr({ label: e, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [o, d] = T(() => {
    const m = rt(n) ?? _t();
    return { size: "month", start: `01/${String(m.month).padStart(2, "0")}/${m.year}` };
  }), u = o.start.slice(3);
  return /* @__PURE__ */ c(Be, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t($d, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ t(
      Nr,
      {
        className: "mds-date-sheet-grid",
        month: u,
        mode: "single",
        weekStart: 0,
        value: Fd(n, u) ? n : void 0,
        min: a,
        max: r,
        onChange: (m) => typeof m == "string" && i?.(m)
      },
      u
    )
  ] });
}
function Fd(e, n) {
  const a = rt(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function rh({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [g, k] = T(!1), b = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), w = n !== void 0 ? yr({ size: "day", start: n }, 0).spoken : void 0, y = w !== void 0 ? l("datePicker.srName", { label: e, date: w }) : e;
  return /* @__PURE__ */ c("span", { ref: h, id: m, style: p, className: b, "data-ds-check": "date-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Od,
      {
        name: y,
        text: n,
        disabled: o,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: l("dateQuick.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Sr,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (v) => {
          i?.(v), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function Od({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: u, pressProps: m } = Q({ onPress: i, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    u ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": e,
        disabled: a,
        ...m,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: be({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(Vt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
const ih = [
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
function yn(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function sh({
  label: e,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [g, k] = T(!1), b = a.some((x) => x.value === n), w = n !== void 0 && !b ? n : void 0, y = (x) => {
    const S = yn(x), N = yn(r), H = yn(i);
    return !!(Number.isFinite(S) && Number.isFinite(N) && S < N || Number.isFinite(S) && Number.isFinite(H) && S > H);
  }, v = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      className: v,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...f,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((x) => /* @__PURE__ */ t(
            qd,
            {
              item: x,
              selected: x.value === n,
              disabled: o || y(x.value),
              onChange: s
            },
            x.value
          )),
          /* @__PURE__ */ t(
            zd,
            {
              customDate: w,
              disabled: o,
              onChange: s,
              onOpenSheet: () => k(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: l("dateQuick.choose") }) : null,
        g ? /* @__PURE__ */ t(
          Sr,
          {
            label: l("dateQuick.other"),
            value: w,
            min: r,
            max: i,
            onChange: (x) => {
              s?.(x), k(!1);
            },
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
function qd({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: () => r?.(e.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": l("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(_e, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function zd({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: o } = Q({
    onPress: () => i ? a?.(e) : r(),
    disabled: n
  }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": i,
      "aria-label": i ? e : l("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: i ? /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ t(_e, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: be({ text: e }) })
      ] }) : /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ t(Vt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: l("dateQuick.other") })
      ] })
    }
  );
}
const oh = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Wd(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Pr(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${Wd(r)}`;
  return {
    text: `${o} ${l(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${l(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Na = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function lh({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [g, k] = T(!1), b = n !== void 0 ? Pr(n) : void 0, w = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: m, style: p, className: w, "data-ds-check": "time-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Ud,
      {
        label: e,
        formatted: b,
        disabled: o,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: l("timePicker.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Yd,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (y) => {
          s?.(y), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function Ud({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: u } = Q({ onPress: i, disabled: a }), m = n ? l("timePicker.srName", { label: e, time: n.spoken }) : e, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...u,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(fn, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function Yd({
  label: e,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, u] = T(n), [m, p] = T(n !== void 0 && n >= 720 ? "pm" : "am"), h = d !== void 0 ? Pr(d) : void 0, f = m === "am", g = Gd(a), k = (v) => (r === void 0 || v >= r) && (i === void 0 || v <= i), b = (v) => g.some((x) => k(wn(v, x, f))), w = (v) => Na.some((x) => k(wn(x, v, f))), y = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ c(Be, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: h ? h.text : l("money.missing") }) }),
    /* @__PURE__ */ t(
      na,
      {
        label: l("time.periodGroup"),
        leading: [
          { value: "am", label: l("time.am") },
          { value: "pm", label: l("time.pm") }
        ],
        value: m,
        onChange: (v) => {
          if (p(v === "pm" ? "pm" : "am"), d === void 0) return;
          const x = Math.floor(d / 60), S = x % 12 === 0 ? 12 : x % 12, N = v === "pm" ? 12 : 0, H = S % 12 + N;
          u(H * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      Aa,
      {
        title: l("time.hour"),
        options: Na.map((v) => ({
          value: String(v),
          label: String(v),
          disabled: !b(v)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (v) => {
          const x = Number.parseInt(v, 10), S = d === void 0 ? 0 : d % 60;
          u(wn(x, S, f));
        }
      }
    ),
    /* @__PURE__ */ t(
      Aa,
      {
        title: l("time.minutes"),
        options: g.map((v) => ({
          value: String(v),
          label: v < 10 ? `0${v}` : String(v),
          disabled: !w(v)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (v) => {
          const x = Number.parseInt(v, 10), S = d === void 0 ? 12 : Math.floor(d / 60);
          u(S * 60 + x);
        }
      }
    ),
    /* @__PURE__ */ t(st, { label: l("timePicker.apply"), onPress: y, disabled: d === void 0, leading: !0 })
  ] });
}
function wn(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function Gd(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Aa({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((i) => /* @__PURE__ */ t(
      Xd,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Xd({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: () => a(e.value), disabled: e.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "time-picker",
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const dh = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Kd(e) {
  return e === 1 ? l("duration.hourOne") : e === 2 ? l("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.hourFew") : l("duration.hourMany")}`;
}
function Qd(e) {
  return e === 1 ? l("duration.minuteOne") : e === 2 ? l("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.minuteFew") : l("duration.minuteMany")}`;
}
function Dn(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(Kd(a)), r === 30 && a > 0 ? i.push(l("duration.half")) : r > 0 && i.push(`${a > 0 ? l("duration.and") : ""}${Qd(r)}`), i.join(" ");
}
const Jd = [15, 30, 45, 60, 90, 120, 180, 240];
function ch({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const [f, g] = T(!1), k = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: u, style: m, className: k, "data-ds-check": "duration-picker", ...h, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      ec,
      {
        label: e,
        text: n !== void 0 ? Dn(n) : void 0,
        disabled: o,
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ t(
      tc,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: i,
        onApply: (b) => {
          s?.(b), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function ec({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = Q({ onPress: r, disabled: a }), u = n ? l("durationPicker.srName", { label: e, duration: n }) : e, m = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: m,
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function tc({
  label: e,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, u] = T(n), m = d !== void 0 ? Dn(d) : void 0;
  return /* @__PURE__ */ c(Be, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: m ?? l("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": l("duration.common"), children: Jd.map((p) => /* @__PURE__ */ t(
      nc,
      {
        label: Dn(p),
        selected: d === p,
        onChange: () => u(p)
      },
      p
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: l("duration.other") }),
      /* @__PURE__ */ t(
        kr,
        {
          label: l("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (p) => u(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: m ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: m ?? "" })
    ] }),
    /* @__PURE__ */ t(
      st,
      {
        label: l("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function nc({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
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
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const uh = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function aa({
  label: e,
  icon: n,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-empty-state", r].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...d,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-empty-state-mark mds-mark-circle", "aria-hidden": "true", "data-ds-check": "empty-mark", children: n }) : null,
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        a ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: a }) : null
      ]
    }
  );
}
const mh = ["default", "withIcon", "withAction"], ac = {
  done: cs,
  waiting: ms
};
function rc(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Ee({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = i === "done" || i === "waiting" ? ac[i] : null, [f, g] = T(
    r ? "loading" : "loaded"
  ), [k, b] = T(r);
  k !== r && (b(r), g(r ? "loading" : "loaded"));
  const w = !!r && f !== "failed", y = s ? void 0 : a ? rc(a) : void 0, v = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: m, id: d, style: u, className: v, "aria-hidden": "true", "data-ds-check": "entity-mark", ...p, children: [
    w ? /* @__PURE__ */ t(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => g("loaded"),
        onError: () => g("failed")
      }
    ) : s ?? (y ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: y }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const hh = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function ic(e, n) {
  if (n) return we.landed.reduced.hold + we.landed.reduced.fade;
  const a = we.landed[e];
  return a.hold + a.fade;
}
function sc(e, n, a) {
  const [r, i] = T(!1);
  X(() => {
    if (typeof window.matchMedia != "function") return;
    const o = window.matchMedia("(prefers-reduced-motion: reduce)"), d = () => i(gn());
    return d(), o.addEventListener("change", d), () => o.removeEventListener("change", d);
  }, []);
  const s = B(() => {
  });
  X(() => {
    s.current = a;
  }, [a]), X(() => {
    if (!e) return;
    const o = ic(n, r), d = window.setTimeout(() => s.current(), o);
    return () => window.clearTimeout(d);
  }, [e, n, r]);
}
function lt(e, n) {
  sc(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
}
function it(e) {
  const n = {};
  return e.id && (n["data-flip-key"] = e.id), e.landed !== void 0 && e.landed !== !1 && (n["data-ds-landed"] = e.landed), e.presence !== void 0 && e.presence !== "present" && (n["data-ds-presence"] = e.presence), n;
}
function kt(e) {
  return (n) => {
    n.target === n.currentTarget && (n.animationName === "mds-presence-enter" || n.animationName === "mds-presence-leave") && e?.();
  };
}
function Sa(e) {
  return e != null && typeof e != "string";
}
function Pa(e) {
  if (e == null || typeof e != "object" || !("props" in e)) return !1;
  const n = e.props;
  return n ? "onPress" in n || "onClick" in n : !1;
}
function dt({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  highlight: s,
  trailing: o,
  selected: d = !1,
  layout: u = "wrap",
  onPress: m,
  landed: p = !1,
  onLandedEnd: h,
  presence: f,
  onPresenceEnd: g,
  disabled: k = !1,
  className: b,
  id: w,
  style: y,
  ref: v,
  ...x
}) {
  const { isPressed: S, pressProps: N } = Q({ onPress: () => m?.(), disabled: k }), H = m !== void 0, M = o != null && typeof o == "object" && (Array.isArray(o) ? o.some(Pa) : Pa(o));
  lt(p, h);
  const A = [
    "mds-object-row",
    Sa(e) ? "mds-object-row--icon" : "",
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof e == "string" ? "mds-object-row--mark" : "",
    S ? "mds-object-row--pressed" : "",
    p ? "mds-object-row--landed" : "",
    d ? "mds-object-row--current" : "",
    k ? "mds-object-row--disabled" : "",
    H ? "" : "mds-object-row--passive",
    u === "share" ? "mds-object-row--share" : "",
    b
  ].filter(Boolean).join(" "), P = H && !M ? "button" : "div", C = /* @__PURE__ */ c(ne, { children: [
    e === void 0 || e === !1 ? null : Sa(e) ? (
      /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
         icon 20 in text-secondary — no 44 mark box, a row-plain height. */
      /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
    ) : (
      /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
         string leading = the letter) — an operational row never grows
         an EntityMark from its label by default. */
      /* @__PURE__ */ t(
        Ee,
        {
          size: "md",
          tone: n,
          value: typeof e == "string" ? e : void 0
        }
      )
    ),
    /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && s && a.includes(s) ? a.split(s).flatMap((Z, I, V) => [
        Z,
        I < V.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: s }, I) : null
      ]) : a }),
      r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof r == "string" ? be({ text: r }) : r }) : null
    ] })
  ] }), L = /* @__PURE__ */ c(ne, { children: [
    i !== void 0 ? /* @__PURE__ */ t(
      "span",
      {
        className: [
          "mds-object-row-value",
          "mds-type-amount-row",
          /* القرار 21 (#51): «والمجموع بلونه» — a plain
           * rides the same accent as the label's word. */
          s && typeof i == "string" ? "mds-object-row-value--hl" : ""
        ].filter(Boolean).join(" "),
        children: typeof i == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: i }) : (
          /* A Money node renders itself (its own LTR isolation, sign,
             unit and hidden-amounts behaviour) — never re-wrapped. */
          i
        )
      }
    ) : null,
    o ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof o == "string" ? be({ text: o }) : o }) : null
  ] }), $ = M && H ? /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: "mds-object-row-area",
      disabled: k,
      ...N,
      children: C
    }
  ) : /* @__PURE__ */ t(ne, { children: C });
  return /* @__PURE__ */ c(
    P,
    {
      ref: v,
      id: w,
      style: y,
      type: P === "button" ? "button" : void 0,
      className: A,
      disabled: P === "button" ? k : void 0,
      ...H && !M ? N : {},
      "aria-current": d ? "true" : void 0,
      "data-ds-check": "object-row",
      "data-ds-row": "",
      ...it({ id: w, landed: p, presence: f }),
      onAnimationEnd: kt(g),
      ...x,
      children: [
        $,
        i !== void 0 || o ? /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: L }) : null
      ]
    }
  );
}
const ph = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function ae({
  variant: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      "data-ds-check": "skeleton",
      ...s
    }
  );
}
const fh = ["body", "caption", "hero", "mark"], oc = [0, 1, 2];
function gh({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [g, k] = T(!1), b = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), w = n !== void 0 ? l("party.srName", { label: e, name: n.label }) : l("party.srNone", { label: e });
  return /* @__PURE__ */ c("span", { ref: h, id: m, style: p, className: b, "data-ds-check": "party-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      lc,
      {
        name: w,
        party: n,
        disabled: o,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: l("party.choose") }) : null,
    g ? /* @__PURE__ */ t(
      dc,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (y) => {
          s?.(y), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function lc({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: u } = Q({ onPress: i, disabled: a }), m = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: m,
        "aria-label": e,
        disabled: a,
        ...u,
        children: n ? /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t(Ee, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function dc({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [d, u] = T(""), m = B(null);
  X(() => {
    m.current?.querySelector("input")?.focus();
  }, []);
  const p = d.trim().toLowerCase(), h = p ? a.filter((b) => b.label.toLowerCase().includes(p)) : a, f = p && a.some((b) => b.label.trim().toLowerCase() === p), g = d.trim(), k = g !== "" && !f;
  return /* @__PURE__ */ t(Be, { label: e, onDismiss: o, children: /* @__PURE__ */ c("div", { ref: m, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      pr,
      {
        label: e,
        placeholder: l("search.in", { area: e }),
        value: d,
        onChange: u
      }
    ),
    i ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: oc.map((b) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(ae, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] })
    ] }, b)) }) : h.length === 0 && !k ? a.length === 0 ? /* @__PURE__ */ t(aa, { label: l("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      k ? /* @__PURE__ */ t(
        uc,
        {
          name: g,
          role: r,
          onPick: () => s({ value: g, label: g })
        }
      ) : null,
      h.map((b) => /* @__PURE__ */ t(
        cc,
        {
          party: b,
          selected: n?.value === b.value,
          onPick: () => s(b)
        },
        b.value
      ))
    ] })
  ] }) });
}
function cc({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    dt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(ye, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(_e, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function uc({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = l("party.add", { name: e, role: l(o) }), u = l("party.srAdd", { name: e, role: l(o) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": u,
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(sn, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const bh = [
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
function kh({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const [f, g] = T(!1), k = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: u, style: m, className: k, "data-count": n.length, "data-ds-check": "fund-picker", ...h, children: [
    n.length === 1 ? /* @__PURE__ */ t(mc, { fund: n[0], direction: r, disabled: s, onOpen: () => g(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      hc,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ t(ne, { children: /* @__PURE__ */ t(
      fc,
      {
        label: e,
        fund: n.find((b) => b.value === a),
        disabled: s,
        onOpen: () => g(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: l("fund.choose") }) : null,
    f ? /* @__PURE__ */ t(
      gc,
      {
        label: e,
        items: n,
        value: a,
        onPick: (b) => {
          i?.(b), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function mc({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: l(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function hc({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = Re();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((o) => /* @__PURE__ */ t(
      pc,
      {
        fund: o,
        selected: o.value === a,
        hidden: s,
        disabled: r,
        onChange: () => i?.(o.value)
      },
      o.value
    )) })
  ] });
}
function pc({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: o } = Q({ onPress: i, disabled: r || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let u = e.label;
  if (e.balance !== void 0) {
    const m = je(e.balance, { hidden: a, texts: xe() });
    u = l("fund.srChip", { name: u, balance: m.aria });
  }
  return e.disabled && (u = l("fund.srChipDisabled", { name: u })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": u,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(ye, { value: e.balance }) }) : null
      ]
    }
  );
}
function fc({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ c(ne, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function gc({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ t(Be, { label: e, onDismiss: i, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ t(
      dt,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(ye, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(_e, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const vh = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function xn({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  dismissLabel: i,
  onPress: s,
  onDismiss: o,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const f = B(null);
  return X(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      className: ["mds-confirm-sheet", d].filter(Boolean).join(" "),
      ...h,
      children: /* @__PURE__ */ c(
        Be,
        {
          label: e,
          header: null,
          onDismiss: o,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(pn, {}) }) : null,
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                Ne,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: o,
                  children: i ?? l("button.back")
                }
              ),
              /* @__PURE__ */ t(
                Ne,
                {
                  variant: r ? "danger" : "primary",
                  className: "mds-confirm-sheet-confirm",
                  onPress: s,
                  children: a
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const xh = [
  "default",
  "focused",
  "pressed"
], bc = {
  done: Gn,
  waiting: ir,
  problem: Lt,
  info: Ji,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: ts
}, kc = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Ae({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  children: d,
  ...u
}) {
  const m = bc[e], p = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  let h, f;
  if (n === void 0 && d !== null && d !== void 0) {
    const b = [];
    let w;
    Qa.forEach(d, (y) => {
      if (typeof y == "string" || typeof y == "number") {
        const v = String(y).trim();
        v && b.push(v);
      } else w === void 0 && mn(y) && (w = y);
    }), b.length && (h = b.join(" "), f = w);
  }
  const g = n ?? h ?? l(kc[e]);
  return /* @__PURE__ */ t("span", { ref: o, id: i, style: s, className: p, "data-ds-check": "status-badge", ...u, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    a !== void 0 ? a : f !== void 0 ? f : m ? /* @__PURE__ */ t(m, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: g })
  ] }, e) });
}
const yh = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], vc = 5 * 1024 * 1024, Nn = "image/jpeg,image/png,image/webp", xc = ["image/jpeg", "image/png", "image/webp"], Ma = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function wh({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const [f, g] = T([]), [k, b] = T(void 0), [w, y] = T(void 0), [v, x] = T(void 0), S = B(null), N = B(null), H = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", d].filter(Boolean).join(" "), M = B(""), [A, P] = T(""), C = (Z) => {
    if (!Z || Z.length === 0) return;
    const I = [], V = [];
    for (const R of Array.from(Z)) {
      if (R.size > vc) {
        I.includes("photo.tooBig") || I.push("photo.tooBig");
        continue;
      }
      if (!xc.includes(R.type)) {
        I.includes("photo.badType") || I.push("photo.badType");
        continue;
      }
      if (!r && n.length + V.length >= a) {
        I.includes("photo.tooMany") || I.push("photo.tooMany");
        continue;
      }
      V.push({ value: `${R.name}-${R.size}`, url: URL.createObjectURL(R), state: "uploading" });
    }
    V.length > 0 ? (g(I.filter((R) => R !== "photo.tooMany" || V.length === 0)), M.current = l("photo.srUploading"), P(M.current), i?.(r ? [V[0]] : [...n, ...V]), I.length > 0 && g(I)) : g(I);
  }, L = (Z, I) => {
    const V = n.findIndex((j) => j.value === Z), R = V + I;
    if (V < 0 || R < 0 || R >= n.length) return n;
    const J = [...n];
    return [J[V], J[R]] = [J[R], J[V]], J;
  }, $ = n.find((Z) => Z.value === k);
  if (r) {
    const Z = n[0], I = Z && Z.state !== "uploading" && Z.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: p, id: u, style: m, className: H, ...h, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        Z ? /* @__PURE__ */ t(
          Ca,
          {
            item: Z,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => b(Z.value),
            onRetry: () => i?.(
              n.map((V) => V.value === Z.value ? { ...V, state: "uploading" } : V)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Ha, { disabled: s, onOpen: () => S.current?.click(), single: !0 }),
        I ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => S.current?.click(),
            children: l("photo.changePhoto")
          }
        ) }) : Z ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            Ne,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => N.current?.click(),
              children: l("photo.shootNow")
            }
          ),
          /* @__PURE__ */ t(
            Ne,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => S.current?.click(),
              children: l("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((V) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: l(Ma[V]) }, V)) }) : null,
      o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: l("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: S,
          type: "file",
          accept: Nn,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (V) => {
            C(V.target.files), V.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ t(
        "input",
        {
          ref: N,
          type: "file",
          accept: Nn,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (V) => {
            C(V.target.files), V.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ c("div", { ref: p, id: u, style: m, className: H, ...h, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Ha,
        {
          disabled: s,
          onOpen: () => S.current?.click()
        }
      ) : null,
      n.map((Z, I) => /* @__PURE__ */ t(
        Ca,
        {
          item: Z,
          index: I,
          total: n.length,
          disabled: s,
          dragging: v === Z.value,
          onMenu: () => b(Z.value),
          onRetry: () => i?.(
            n.map((V) => V.value === Z.value ? { ...V, state: "uploading" } : V)
          ),
          onDragStart: () => x(Z.value),
          onDragOver: (V) => {
            if (V !== Z.value) {
              const R = n.findIndex((j) => j.value === Z.value), J = n.findIndex((j) => j.value === V);
              if (R >= 0 && J >= 0) {
                const j = [...n];
                [j[R], j[J]] = [j[J], j[R]], i?.(j);
              }
            }
          },
          onDragEnd: () => x(void 0)
        },
        Z.value
      ))
    ] }),
    f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((Z) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: l(Ma[Z]) }, Z)) }) : null,
    o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: l("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: S,
        type: "file",
        accept: Nn,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (Z) => {
          C(Z.target.files), Z.target.value = "";
        }
      }
    ),
    $ ? /* @__PURE__ */ t(Be, { label: e, onDismiss: () => b(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      An($, n) > 0 ? /* @__PURE__ */ t(zt, { label: l("photo.makeCover"), onPress: () => {
        i?.([$, ...n.filter((Z) => Z.value !== $.value)]), b(void 0);
      } }) : null,
      An($, n) > 0 ? /* @__PURE__ */ t(zt, { label: l("photo.moveEarlier"), onPress: () => {
        i?.(L($.value, -1)), b(void 0);
      } }) : null,
      An($, n) < n.length - 1 ? /* @__PURE__ */ t(zt, { label: l("photo.moveLater"), onPress: () => {
        i?.(L($.value, 1)), b(void 0);
      } }) : null,
      /* @__PURE__ */ t(zt, { label: l("photo.delete"), danger: !0, onPress: () => {
        y($.value), b(void 0);
      } })
    ] }) }) : null,
    w ? /* @__PURE__ */ t(
      xn,
      {
        label: l("photo.confirmTitle"),
        caption: l("photo.confirmCaption"),
        value: l("photo.delete"),
        onPress: () => {
          i?.(n.filter((Z) => Z.value !== w)), y(void 0);
        },
        onDismiss: () => y(void 0)
      }
    ) : null
  ] });
}
function An(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Ha({ disabled: e, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = Q({ onPress: n, disabled: e }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l("photo.add"),
      disabled: e,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ t(Qn, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: l("photo.add") })
      ]
    }
  );
}
function Ca({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: o,
  onRetry: d,
  onDragStart: u,
  onDragOver: m,
  onDragEnd: p
}) {
  const h = n === 0 && !s, f = e.state === "uploading", g = e.state === "failed", k = s ? l("photo.srSingle") : h ? l("photo.srTileCover", { index: n + 1, total: a, cover: l("photo.cover") }) : l("photo.srTile", { index: n + 1, total: a }), { pressProps: b } = Q({
    onPress: () => {
    },
    onLongPress: s ? void 0 : u,
    disabled: r || f
  }), w = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    f ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return X(() => {
    if (g) {
      const y = document.createElement("span");
      y.className = "mds-visually-hidden", y.setAttribute("role", "alert"), y.textContent = l("photo.srFailed"), document.body.appendChild(y);
      const v = window.setTimeout(() => y.remove(), 100);
      return () => {
        window.clearTimeout(v), y.remove();
      };
    }
  }, [g]), /* @__PURE__ */ c(
    "div",
    {
      className: w,
      role: s ? void 0 : "listitem",
      "aria-label": g ? l("photo.srTileFailed", { name: k }) : k,
      onPointerOver: !s && i ? (y) => {
        const v = y.currentTarget.dataset.photo;
        v && m(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...i ? {} : b, onPointerUp: i ? p : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Ae, { tone: "neutral", label: l("photo.cover") }) }) : null,
        !f && !g && !s ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Pe, { label: l("photo.more"), onPress: o, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Kn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Pe, { label: l("photo.retry"), onPress: d, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Xn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function zt({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const Nh = [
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
  "disabled",
  "single"
], Ba = 60, yc = 50, wc = 10, Nc = [0.4, 0.7, 1, 0.6, 0.35];
function Wt({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  presentation: o = "bar",
  recording: d,
  capture: u,
  transcript: m,
  onRecordingChange: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const [w, y] = T("off"), [v, x] = T(!1), [S, N] = T(0), [H, M] = T(!0), [A, P] = T(void 0), [C, L] = T(""), $ = B(null), Z = B(null), I = B(null), V = B(null), R = B(!1), J = d === !0 && !v, j = w !== "off" || J, D = w === "live" || J && u === !0, Y = (m ?? "").trim(), O = [
    "mds-voice-input",
    r ? "mds-voice-input--disabled" : "",
    o === "inline" ? "mds-voice-input--inline" : "",
    j ? "mds-voice-input--recording" : "",
    h
  ].filter(Boolean).join(" ");
  X(() => {
    if (d === !0)
      return () => {
        x(!1);
      };
  }, [d]), X(() => {
    if (!j) return;
    const ee = window.setTimeout(() => N(0), 0);
    return () => window.clearTimeout(ee);
  }, [j]);
  const G = B(!1);
  X(() => {
    const ee = j && !G.current, F = !j && G.current;
    G.current = j, ee ? (R.current = !1, p?.(!0), D || requestAnimationFrame(() => Z.current?.focus())) : F && !R.current && p?.(!1, "cancelled");
  }, [j]);
  const ie = B(!1);
  X(() => {
    const ee = D && !ie.current;
    ie.current = D, ee && (p?.(!0, "started"), requestAnimationFrame(() => I.current?.focus()));
  }, [D]);
  const fe = B(!1);
  X(() => {
    fe.current || (fe.current = !0, j || p?.(!1));
  }, []), X(() => {
    if (!D) return;
    const ee = window.setInterval(() => {
      N((F) => Math.min(F + 1, Ba));
    }, 1e3);
    return () => window.clearInterval(ee);
  }, [D]);
  const ce = () => {
    const ee = e ?? "";
    return ee === "" ? Y : `${ee} ${Y}`;
  }, re = (ee = !1) => {
    if (y("off"), x(!0), N(0), ee && P(l("voice.endedAtMinute")), Y === "")
      M(!1);
    else {
      const F = ce();
      a?.(F), M(!0), L(l("voice.reviewAnnouncement").replace("{text}", F)), o === "bar" && requestAnimationFrame(() => V.current?.focus());
    }
    R.current = !0, p?.(!1, "ended");
  };
  X(() => {
    if (D) {
      if (S >= Ba) {
        const ee = window.setTimeout(() => re(!0), 0);
        return () => window.clearTimeout(ee);
      }
      if (S >= wc && Y === "") {
        const ee = window.setTimeout(() => {
          y("off"), x(!0), N(0), M(!1), R.current = !0, p?.(!1, "ended");
        }, 0);
        return () => window.clearTimeout(ee);
      }
    }
  }, [S, D, Y]);
  const ke = () => {
    y("off"), x(!0), N(0), R.current = !0, p?.(!1, "cancelled");
  }, ge = () => {
    M(!0), P(void 0), L(""), y("live");
  }, Se = `${Math.floor(S / 60)}:${String(S % 60).padStart(2, "0")}`, Me = S >= yc, he = Y !== "" ? m : l("voice.recordingWord"), W = l(D ? "voice.recording" : "voice.moment"), me = D ? l("voice.started") : j ? "" : C, ue = (ee) => /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ t(
      Pe,
      {
        ref: Z,
        label: l("voice.cancel"),
        onPress: ke,
        disabled: r,
        className: "mds-voice-cancel",
        children: /* @__PURE__ */ t(St, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("div", { className: ee ? "mds-voice-inline" : "mds-voice-bar-body", role: "status", "aria-label": W, children: D ? /* @__PURE__ */ c(ne, { children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Nc.map((F, se) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": F }, se)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: he }),
      /* @__PURE__ */ c(
        "span",
        {
          className: Me ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption",
          "aria-hidden": "true",
          children: [
            Se,
            Me ? ` ${l("voice.tenLeft")}` : ""
          ]
        }
      )
    ] }) : /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: l("voice.moment") }) }),
    D ? /* @__PURE__ */ t(
      Pe,
      {
        ref: I,
        label: l("voice.stop"),
        onPress: () => re(!1),
        disabled: r,
        className: "mds-voice-finish",
        children: /* @__PURE__ */ t(cr, { size: 24 })
      }
    ) : null
  ] });
  return /* @__PURE__ */ c("div", { ref: k, id: f, style: g, className: O, "data-ds-check": "voice-input", ...b, children: [
    j ? o === "inline" ? (
      /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
       * place — the host's box is the surface (no bar floor). */
      ue(!0)
    ) : /* @__PURE__ */ t("div", { className: "mds-voice-bar", role: "status", "aria-label": W, children: ue(!1) }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(Pe, { label: l("voice.start"), onPress: ge, disabled: r || n === "loading", children: /* @__PURE__ */ t(dr, { size: 24 }) }) : null,
      o === "bar" && (e !== void 0 || !H || S > 0) ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          kn,
          {
            label: l("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: $
          }
        ),
        /* @__PURE__ */ t(Ne, { variant: "primary", ref: V, onPress: () => {
        }, disabled: e === void 0 || e === "", children: l("voice.send") })
      ] }) : null
    ] }),
    H ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.heardNothing") }),
    A ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: A }) : null,
    i ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: me })
  ] });
}
const Ah = [
  "default",
  "idle",
  "recording",
  "arming",
  "warning-ten-left",
  "self-stopped-at-minute",
  "silence-stopped",
  "review",
  "heard-nothing",
  "permission-denied",
  "unsupported",
  "disabled"
], Ta = Le("quality.slide-confirm-ratio"), Ac = Le("motion.hold-confirm.ms"), Sc = Le("motion.press-cancel-px");
function Pc() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Mc = { max: 0, direction: "rtl" };
function Sh({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const m = B(null), p = B(null), [h, f] = T(0), [g, k] = T(!1), [b, w] = T(!1), [y, v] = T(!1), [x, S] = T(Mc), [N, H] = T(!1), M = B({ x: 0, moved: !1 }), A = B(void 0), P = pe(() => {
    const re = m.current?.getBoundingClientRect(), ke = p.current?.getBoundingClientRect();
    if (!re || !ke || re.width <= ke.width) return x;
    const ge = {
      max: re.width - ke.width,
      direction: window.getComputedStyle(m.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ge.max !== x.max || ge.direction !== x.direction) && S(ge), ge;
  }, [x]);
  Ce(() => {
    P();
  }), Ce(() => {
    if (typeof ResizeObserver > "u") return;
    const re = new ResizeObserver(() => P());
    return m.current && re.observe(m.current), () => re.disconnect();
  }, [P]);
  const C = r !== "idle", [L, $] = T(C);
  L !== C && ($(C), C || (f(0), H(!1))), X(
    () => () => window.clearTimeout(A.current),
    []
  );
  const Z = () => {
    window.clearTimeout(A.current), w(!1), v(!1), H(!0), M.current.moved = !0;
    const re = P();
    f(re.max), n?.();
  }, I = () => {
    w(!0), A.current = window.setTimeout(() => {
      Z();
    }, Ac);
  }, V = () => {
    window.clearTimeout(A.current), w(!1);
  }, R = (re) => {
    a || r !== "idle" || (P(), M.current = { x: re.clientX, moved: !1 }, H(!1), k(!0), re.currentTarget.setPointerCapture?.(re.pointerId), I());
  }, J = (re) => {
    if (!g) return;
    const ke = re.clientX - M.current.x;
    Math.abs(ke) > Sc && (M.current.moved = !0, V());
    const ge = x.direction === "rtl" ? -ke : ke, Se = Math.min(Math.max(ge, 0), x.max);
    f(Se);
  }, j = (re, ke) => {
    if (!g || (re.currentTarget.releasePointerCapture?.(re.pointerId), k(!1), V(), N)) return;
    const ge = x.max > 0 ? h / x.max : 0;
    ke && ge >= Ta ? (f(x.max), Z()) : (ke || (M.current.moved = !1), f(0));
  }, D = () => {
    if (M.current.moved) {
      M.current.moved = !1;
      return;
    }
    a || r !== "idle" || g || N || (V(), v(!0));
  }, Y = (re) => {
    m.current = re, typeof d == "function" ? d(re) : d && (d.current = re);
  }, O = C || N ? x.max : h, G = x.max > 0 ? O / x.max : 0, ie = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    g ? "mds-slide-confirm--dragging" : "",
    b ? "mds-slide-confirm--holding" : "",
    !C && !N && G >= Ta && x.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), ce = {
    transform: `translateX(${(x.direction === "rtl" ? -1 : 1) * O}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: g || Pc() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: Y,
        type: "button",
        id: s,
        style: o,
        className: ie,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": l("slide.srName", { label: e }),
        onClick: D,
        "data-ds-check": "slide-to-confirm",
        ...u,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - G, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: ce,
              onPointerDown: R,
              onPointerMove: J,
              onPointerUp: (re) => j(re, !0),
              onPointerCancel: (re) => j(re, !1),
              children: [
                b ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 24 }) }) : /* @__PURE__ */ t(nt, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ t(
      xn,
      {
        label: e,
        caption: l("slide.confirmCaption"),
        value: l("slide.confirmValue"),
        onPress: Z,
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
const Ph = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Ie({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  flip: s = !1,
  onPress: o,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const f = B(null);
  hr(f);
  const g = o !== void 0, { isPressed: k, pressProps: b } = Q({ onPress: o, disabled: !1 }), w = 'button, a, input, select, textarea, [role="button"]', y = (H) => {
    const M = H.target, A = H.currentTarget;
    if (!M || !A || M === A) return !1;
    for (let P = M; P && P !== A; P = P.parentElement)
      if (P.matches(w)) return !0;
    return !1;
  }, v = g ? {
    onPointerDown: (H) => {
      y(H) || b.onPointerDown(H);
    },
    onPointerMove: b.onPointerMove,
    onPointerUp: b.onPointerUp,
    onPointerCancel: b.onPointerCancel
  } : {}, x = g ? (H) => {
    (H.key === "Enter" || H.key === " ") && (H.preventDefault(), o?.());
  } : void 0, S = (H) => {
    f.current = s ? H : null, typeof p == "function" ? p(H) : p && (p.current = H);
  }, N = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    g ? "mds-surface--pressable" : "",
    k ? "mds-surface--pressed" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s ? S : p,
      id: u,
      style: m,
      className: N,
      "data-ds-check": "surface",
      role: g ? "button" : void 0,
      tabIndex: g ? 0 : void 0,
      onKeyDown: x,
      ...v,
      ...h,
      children: [
        n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
          n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
          a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
        ] }) : null,
        e
      ]
    }
  );
}
const Mh = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function Sn({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const g = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), k = m ? `${m}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: h, id: m, style: p, className: g, "data-ds-check": "text-field", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: k, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: k,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: i,
        "aria-label": m ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (b) => r?.(b.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(Lt, { size: 14 }) : null,
      be({ text: n })
    ] }) : null
  ] });
}
const Hh = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Pn(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const Hc = /\D+/g;
function Cc(e) {
  const n = e.replace(Hc, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const Bc = /^\d+(?:\.\d{1,3})?$/;
function Tc(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !Bc.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function ja(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function Ch({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  model: o = "range",
  firstFrom: d,
  minItems: u,
  maxItems: m,
  lockStructure: p = !1,
  unitForms: h,
  className: f,
  id: g,
  style: k,
  ref: b,
  ...w
}) {
  const y = o === "from", v = y ? a.map((q) => ({ ...q, to: void 0 })).sort((q, E) => q.from - E.from).map((q, E) => E === 0 && d !== void 0 ? { ...q, from: d } : q) : Pn(a), [x, S] = T(null), [N, H] = T(!1), [M, A] = T(""), [P, C] = T(""), [L, $] = T(""), [Z, I] = T(void 0), [V, R] = T(void 0), [J, j] = T(void 0), D = B(0), Y = m !== void 0 && v.length >= m, O = u !== void 0 && v.length > 0 && v.length < u, G = !y && (x === "new" || typeof x == "number" && x === v.length - 1), ie = x === "new" ? v.length > 0 && v[v.length - 1]?.to !== void 0 ? v[v.length - 1]?.to + 1 : 1 : typeof x == "number" ? v[x]?.from ?? 1 : 1, fe = y && (x === 0 || x === "new" && v.length === 0), ce = (q) => {
    const E = typeof q == "number" ? v[q] : void 0;
    A(E?.to !== void 0 ? String(E.to) : ""), C(E ? String(E.from) : ""), $(E && E.price !== null && E.price !== void 0 ? String(E.price) : ""), I(void 0), R(void 0), j(void 0), H(!1), S(q);
  }, re = () => {
    S(null), H(!1);
  }, ke = l(x === "new" ? "tier.addRow" : "tier.editRow"), ge = () => x === null || x === "new" ? {} : { prev: v[x - 1], next: v[x + 1] }, Se = () => {
    const q = Tc(P);
    if (q === void 0) {
      R(l("tier.errorNeedStart"));
      return;
    }
    const { prev: E, next: U } = ge();
    if (E && q <= E.from) {
      R(l("tier.errorAbovePrev", { n: E.from }));
      return;
    }
    if (U && q >= U.from) {
      R(l("tier.errorBelowNext", { n: U.from }));
      return;
    }
    return R(void 0), q;
  }, Me = () => {
    const q = Number(L);
    if (L === "" || !Number.isFinite(q) || q <= 0) {
      j(l("amount.biggerThanZero"));
      return;
    }
    const { prev: E } = ge();
    if (E && q > Number(E.price)) {
      j(l("tier.errorPriceAbove", { price: je(E.price, { texts: xe() }).display }));
      return;
    }
    return j(void 0), q;
  }, he = () => {
    if (y) {
      const E = Se(), U = Me();
      return { ok: E !== void 0 && U !== void 0 };
    }
    const q = Cc(M);
    return q === void 0 ? (I(G ? void 0 : l("tier.errorNeedEnd")), j(L === "" || Number(L) <= 0 ? l("amount.biggerThanZero") : void 0), { ok: !1 }) : q <= ie ? (I(l("tier.errorBelow", { min: ie })), j(L === "" || Number(L) <= 0 ? l("amount.biggerThanZero") : void 0), { ok: !1 }) : L === "" || Number(L) <= 0 ? (I(void 0), j(l("amount.biggerThanZero")), { ok: !1 }) : (I(void 0), j(void 0), { to: q, ok: !0 });
  }, W = () => {
    if (y) {
      const _ = Se(), te = Me();
      if (_ === void 0 || te === void 0 || x === null) return;
      let de;
      x === "new" ? (D.current += 1, de = [...v, { value: `tier-${D.current}`, from: 1, price: te }]) : de = v.map((oe, He) => He === x ? { ...oe, from: _, price: te } : oe), de = de.sort((oe, He) => oe.from - He.from).map((oe, He) => He === 0 && d !== void 0 ? { ...oe, from: d } : oe), r?.(de), re();
      return;
    }
    const { to: q, ok: E } = he();
    if (!E || x === null) return;
    const U = Number(L);
    let K;
    x === "new" ? (D.current += 1, K = [
      ...v,
      { value: `tier-${D.current}`, from: 1, to: q, price: U }
    ]) : K = v.map((_, te) => te === x ? { ..._, to: q, price: U } : _), r?.(Pn(K)), re();
  }, me = () => {
    if (x === null || x === "new" || y && x === 0) return;
    const q = v.filter((E, U) => U !== x);
    r?.(y ? q.sort((E, U) => E.from - U.from) : Pn(q)), re();
  }, ue = (q) => y ? l("tier.fromRow", { from: q.from, unit: ja(q.from, n, h) }) : q.to === void 0 ? l("tier.rangeUp", { from: q.from }) : `${l("tier.range", { from: q.from, to: q.to })} ${n}`, ee = (q) => {
    if (y) {
      const K = l("tier.fromRow", { from: q.from, unit: ja(q.from, n, h) }), _ = je(q.price, { texts: xe() }).aria;
      return l("tier.srRow", { range: K, price: _ });
    }
    const E = q.to === void 0 ? l("tier.srRangeUp", { from: q.from }) : `${l("tier.srRange", { from: q.from, to: q.to })} ${n}`, U = je(q.price, { texts: xe() }).aria;
    return l("tier.srRow", { range: E, price: U });
  }, F = (q) => {
    if (!y || q === 0) return;
    const E = v[q - 1], U = v[q];
    if (E && U && U.from <= E.from)
      return l("tier.errorAbovePrev", { n: E.from });
  }, se = !y && v.length > 0 && v[v.length - 1]?.to === void 0, le = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: b,
      id: g,
      style: k,
      className: le,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...w,
      children: [
        /* @__PURE__ */ t(Zn, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((q) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(ae, { variant: "body" }),
          /* @__PURE__ */ t(ae, { variant: "caption" })
        ] }, q)) }) : v.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i || p,
            "aria-label": l("tier.addFirst"),
            onClick: () => ce("new"),
            children: [
              /* @__PURE__ */ t(sn, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: l("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(Ie, { children: v.map((q, E) => /* @__PURE__ */ c("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: i,
              "aria-label": ee(q),
              "data-ds-check": E === 0 ? "price-tier-row" : void 0,
              onClick: () => ce(E),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: ue(q) }),
                /* @__PURE__ */ t(ye, { value: q.price })
              ]
            }
          ),
          F(E) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: F(E) }) : null
        ] }, q.value)) }) }),
        O ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: l("tier.minItemsHint", { count: Bt(u, an.tiers) }) }) : null,
        s === "idle" && !p && !se && !Y && v.length > 0 ? /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ t(sn, { size: 20 }),
            onPress: () => ce("new"),
            children: l("tier.addRow")
          }
        ) : null,
        x !== null ? /* @__PURE__ */ t(
          Be,
          {
            variant: "form",
            label: ke,
            headerActions: x !== "new" && !p && !fe && !(u !== void 0 && v.length <= u) ? /* @__PURE__ */ t(
              Pe,
              {
                label: l("tier.deleteRow"),
                onPress: () => H(!0),
                children: /* @__PURE__ */ t(_s, { size: 24 })
              }
            ) : void 0,
            onDismiss: re,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: y ? Me : void 0,
                  children: /* @__PURE__ */ t(
                    fr,
                    {
                      label: y && h ? l("tier.priceOfUnit", { unit: h.defined }) : l("tier.price"),
                      value: L,
                      state: J ? "error" : "idle",
                      caption: J,
                      onChange: (q) => {
                        $(q), j(void 0);
                      }
                    }
                  )
                }
              ),
              y ? /* @__PURE__ */ t(
                Sn,
                {
                  label: l("tier.from"),
                  value: fe && d !== void 0 ? String(d) : P,
                  disabled: fe || p,
                  inputMode: "decimal",
                  state: V ? "error" : "idle",
                  caption: V ?? (fe && d !== void 0 ? l("tier.firstFromCaption") : void 0),
                  onChange: (q) => {
                    C(q), R(void 0);
                  },
                  onBlur: Se
                }
              ) : /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ t(
                  Sn,
                  {
                    label: l("tier.from"),
                    value: String(ie),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  Sn,
                  {
                    label: l("tier.to"),
                    value: M,
                    state: Z ? "error" : "idle",
                    caption: Z ?? (G ? l("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (q) => {
                      A(q), I(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(st, { label: l("tier.saveRow"), onPress: W })
            ] })
          }
        ) : null,
        N ? /* @__PURE__ */ t(
          xn,
          {
            label: l("tier.confirmTitle"),
            caption: l("tier.confirmCaption"),
            value: l("tier.deleteRow"),
            onPress: me,
            onDismiss: () => H(!1)
          }
        ) : null
      ]
    }
  );
}
const Bh = [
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
  "disabled",
  // A9 (السوق 2.1.11)
  "from-model",
  "from-first-locked",
  "from-error-above-prev",
  "from-error-below-next",
  "from-error-price-above",
  "min-items-hint",
  "max-items",
  "lock-structure"
], jc = "—", Zc = 3;
function Lc({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      jc,
      e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
    ] });
  const n = e.direction !== void 0 && (typeof e.value == "string" || typeof e.value == "number") ? (
    // القرار 85 §2.5: a direction declares the string an amount —
    // Money owns its shape, color and reader text.
    /* @__PURE__ */ t(ye, { value: e.value, direction: e.direction })
  ) : typeof e.value == "string" || typeof e.value == "number" ? (
    // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
    // the container's start alignment (a left-hugging phone broke the
    // value column), while the digits' own order stays LTR.
    /* @__PURE__ */ t("bdi", { dir: "auto", children: e.value })
  ) : e.value;
  return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body", children: [
    n,
    e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
  ] });
}
function $c({
  items: e,
  variant: n = "default",
  columns: a = 1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const m = [
    "mds-key-value",
    n === "icon" ? "mds-key-value--icon" : "",
    /* هـ.3: العمودان يرسمان الأزواج خلايا P3 — الشبكة على الجذر
     * نفسه فتصل كل حالات variant كما هي. */
    a === 2 ? "mds-key-value--cols-2" : "",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-key-value--${r}` : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: d,
      id: s,
      style: o,
      className: m,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...u,
      children: r === "loading" ? Array.from({ length: Zc }, (p, h) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(ae, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(ae, { variant: "body" }) })
      ] }, h)) : e.map((p, h) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? n === "icon" ? "key-value-pair-icon" : "key-value-pair" : void 0,
          children: [
            n === "icon" && p.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: p.label })
            ) : /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: p.label }),
            n === "icon" && p.icon ? /* @__PURE__ */ t("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: p.icon }) : null,
            /* @__PURE__ */ t(Lc, { item: p })
          ]
        },
        p.label
      ))
    }
  );
}
const Th = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Mr = "—", Vc = 3;
function Hr(e) {
  return typeof e == "number" ? !0 : mn(e) && e.type === ye;
}
function Ec(e) {
  const n = e.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of e) {
      const o = s[r];
      if (!(o == null || o === "") && !Hr(o)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function Ic({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Mr }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : typeof e == "object" && e !== null && "money" in e ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function jh({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const [u, m] = T(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    u ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), h = n.length > 0, f = h ? n[0] : [], g = a === "loading" || a === "empty" ? [] : n.slice(1), k = Ec(g), b = a === "empty" || a === "idle" && n.length <= 1, w = Math.max(f.length, 3), y = f.length > 0 ? f.length : 1, v = g.length > 0 && g[0].every((x) => Hr(x));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ t(Ie, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (x) => m(x.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            h ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: f.map((x) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(x) }) }, String(x))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: Vc }, (x, S) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: w }, (N, H) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(ae, { variant: "body" }) }, H)) }, S)) : b ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Mr
              }
            ) }) : g.map((x, S) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": S === 0 && v ? "data-table-row" : void 0,
                children: x.map((N, H) => /* @__PURE__ */ t(Ic, { cell: N, numeric: k[H] ?? !1 }, H))
              },
              `${S}-${x.map((N) => typeof N == "object" ? "" : String(N)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const Zh = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function Rc({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = ut(), h = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: o, style: d, className: h, "data-ds-check": "disclosure", ...m, children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": p,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ t("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: p, children: i }) : null
  ] });
}
const Lh = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Za = 5, Dc = 3;
function Cr() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function La({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of e)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ t(ne, { children: e.map((i, s) => /* @__PURE__ */ c(Wn, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: i.day ? be({ text: i.day }) : null }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Cr, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: be({ text: i.time }) })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function $h({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const [d, u] = T(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const m = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : e.slice(0, Za), h = n === "loading" ? [] : e.slice(Za);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: m,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: Dc }, (f, g) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Cr, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(ae, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
        ] }, g)) : /* @__PURE__ */ t(La, { events: p, keyPrefix: "top" }),
        h.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          Rc,
          {
            label: l("activity.fullLog"),
            caption: String(h.length),
            selected: d,
            onChange: u,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(La, { events: h, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Vh = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Br({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  action: i,
  children: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = s == null, f = i, { isPressed: g, pressProps: k } = Q({ onPress: () => f ? f.onPress() : r?.(), disabled: h }), b = f !== void 0 || !h && r !== void 0, w = Rt(Dt(n), {
    raw: n
  }), y = ["mds-section", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: d, style: u, className: y, "data-ds-check": "section", ...p, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: be({ text: e }) }),
      n !== void 0 ? /* @__PURE__ */ c(
        "span",
        {
          className: ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : "", w.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
          ...w.attrs,
          children: [
            w.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: w.from ?? n }, `o${w.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: n }, `n${w.n ?? 0}`),
            w.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${w.n}`) : null
          ]
        }
      ) : null,
      b ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", g ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...k,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: f ? f.label : l("button.all") }),
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-icon", children: f?.icon ?? /* @__PURE__ */ t(nt, { size: 16 }) })
          ]
        }
      ) : null
    ] }),
    s
  ] });
}
const Eh = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "withAction",
  "empty"
];
function bt(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(bt).join(" ") : mn(e) ? bt(e.props.children) : "";
}
function _c({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: () => a?.(e), disabled: n }), { hidden: o } = Re(), d = [
    "mds-linked-chip",
    !o && e.direction !== void 0 ? `mds-linked-chip--${e.direction}` : "",
    i ? "mds-linked-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: d,
      "aria-label": bt(e.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function Fc({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = Q({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), { hidden: o } = Re(), d = [
    "mds-linked-row",
    !o && e.direction !== void 0 ? `mds-linked-row--${e.direction}` : "",
    i ? "mds-linked-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: d,
      "aria-label": bt(e.label),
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
function Oc({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, o] = T(e[0]?.value ?? ""), [d, u] = T(""), m = d.trim().toLowerCase(), p = n.filter((h) => e.length > 0 && s !== "" && h.mode !== void 0 && h.mode !== s ? !1 : m === "" || bt(h.label).toLowerCase().includes(m));
  return /* @__PURE__ */ t(Be, { label: l("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      na,
      {
        leading: e.map((h) => ({ value: h.value, label: h.label })),
        value: s,
        onChange: o,
        label: l("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      pr,
      {
        label: l("linked.add"),
        placeholder: l("search.in", { area: l("linked.section") }),
        value: d,
        onChange: u
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: l("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": l("linked.add"), children: p.map((h) => /* @__PURE__ */ t(Wn, { children: /* @__PURE__ */ t(
      qc,
      {
        item: h,
        linked: a.some((f) => f.value === h.value),
        onPick: () => i(h)
      }
    ) }, h.value)) })
  ] }) });
}
function qc({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": bt(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: l("linked.linked") }) : null
      ]
    }
  );
}
function zc({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(Be, { label: bt(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": l("linked.unlink"), children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: l("linked.unlink")
    }
  ) }) });
}
function Ih({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: o,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const [f, g] = T(!1), [k, b] = T(null);
  if (n === "sm" && e.length === 0)
    return null;
  const w = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      className: w,
      "data-ds-check": "linked-objects",
      ...h,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": l("linked.section"), children: e.map((y, v) => /* @__PURE__ */ t(
        _c,
        {
          item: y,
          disabled: o,
          onPress: i,
          probe: v === 0
        },
        y.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      className: w,
      "data-ds-check": "linked-objects",
      ...h,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Br, { label: l("linked.section"), caption: e.length, children: /* @__PURE__ */ t(Ie, { children: e.map((y) => /* @__PURE__ */ t(
          Fc,
          {
            item: y,
            disabled: o,
            onPress: i,
            onLongPress: b
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(io, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => g(!0),
            children: l("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ t(
          Oc,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => g(!1),
            onLink: (y) => {
              g(!1), s?.([...e, y]);
            }
          }
        ) : null,
        k ? /* @__PURE__ */ t(
          zc,
          {
            item: k,
            onDismiss: () => b(null),
            onUnlink: () => {
              b(null), s?.(e.filter((y) => y.value !== k.value));
            }
          }
        ) : null
      ]
    }
  );
}
const Rh = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Wc = {
  offline: sr,
  locked: rn,
  info: or,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: fn,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: pn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Tr({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = Wc[e];
  let h = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), h = r.slice(0, 2));
  const f = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    h && h.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), g = p ? /* @__PURE__ */ t(p, {}) : null, k = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? be({ text: n }) : n });
  return !h || h.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...m,
      children: [
        g,
        k,
        i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...m,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          g,
          k,
          i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: h.map((b, w) => /* @__PURE__ */ t(
          Ne,
          {
            variant: w === 0 ? "secondary" : "text",
            size: "sm",
            onPress: b.onPress,
            "data-ds-exempt": "",
            children: b.label
          },
          b.label
        )) })
      ]
    }
  );
}
const Dh = [
  "offline",
  "locked",
  "info",
  "withAction",
  "waiting",
  "problem",
  "neutral",
  "inline",
  "withActions"
];
function Uc({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: p,
      "data-ds-check": "error-state",
      ...m,
      children: /* @__PURE__ */ t(
        Tr,
        {
          tone: "locked",
          label: `${l("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ t(
            Ne,
            {
              variant: "text",
              size: "sm",
              loading: i === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: l("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...m,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(sr, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? l("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(Xn, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: l("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const _h = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function Yc({
  label: e,
  leading: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(rn, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? l("permissionNotice.sentence") })
      ]
    }
  );
}
const Fh = [
  "default",
  "inSurface"
];
function Oh({
  label: e,
  accessibilityLabel: n,
  leading: a,
  value: r,
  trailing: i,
  state: s = "idle",
  onRetry: o,
  headerActions: d,
  onDismiss: u,
  onClosed: m,
  children: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const w = B(null);
  X(() => {
    if (s !== "idle") return;
    const x = w.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const H = document.activeElement?.querySelector(".mds-entity-mark");
    if (!H || H === x) return;
    const M = H.getBoundingClientRect(), A = x.getBoundingClientRect();
    if (M.width < 1 || M.height < 1 || A.width < 1 || A.height < 1) return;
    const P = M.left + M.width / 2 - (A.left + A.width / 2), C = M.top + M.height / 2 - (A.top + A.height / 2), L = M.width / A.width, $ = M.height / A.height;
    if (Math.abs(P) < 1 && Math.abs(C) < 1 && Math.abs(L - 1) < 0.02) return;
    const Z = getComputedStyle(document.documentElement), I = parseFloat(Z.getPropertyValue("--mds-motion-duration-lg")) || 360, V = Z.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${P}px, ${C}px) scale(${L}, ${$})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: I, easing: V, fill: "backwards" }
    );
  }, [s]);
  const y = ["mds-object-sheet", h].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ t(
    Be,
    {
      label: e,
      onDismiss: u,
      onClosed: m,
      className: y,
      id: f,
      style: g,
      ref: k,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ t(Uc, { onRetry: o })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    Be,
    {
      label: e,
      onDismiss: u,
      onClosed: m,
      className: y,
      id: f,
      style: g,
      ref: k,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(ae, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(ae, { variant: "body" }),
            /* @__PURE__ */ t(ae, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(Ie, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(ae, { variant: "body" }),
          /* @__PURE__ */ t(ae, { variant: "body" }),
          /* @__PURE__ */ t(ae, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(Ie, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(ae, { variant: "body" }),
          /* @__PURE__ */ t(ae, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    Be,
    {
      label: e,
      accessibilityLabel: n ?? e,
      header: /* @__PURE__ */ c("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: w, children: a }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ c("div", { className: "mds-object-header-meta", children: [
          r,
          i
        ] })
      ] }),
      headerActions: d,
      onDismiss: u,
      onClosed: m,
      className: y,
      id: f,
      style: g,
      ref: k,
      "data-ds-check": "object-sheet",
      ...b,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(Ie, { children: /* @__PURE__ */ t(Yc, {}) })
      ) : p
    }
  );
}
const qh = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function jr({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: u,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...d,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-google-slot-box", children: [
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
          a ? /* @__PURE__ */ c("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ t(ct, { size: 16 }),
            /* @__PURE__ */ t("span", { children: l("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(ct, { size: 16 }),
            /* @__PURE__ */ t("span", { children: l("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const zh = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Wh({
  size: e = "md",
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = [
    "mds-locked",
    e === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return e === "sm" ? /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: o,
      role: "img",
      "aria-label": l("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(rn, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: o,
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ c("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ t(rn, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: l("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(jr, {}) })
        ] })
      ]
    }
  );
}
const Uh = [
  "default",
  "compact"
], $a = ["today", "earlier"];
function Va() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(ae, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(ae, { variant: "body" }),
      /* @__PURE__ */ t(ae, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
  ] });
}
function Yh({
  items: e,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const [m, p] = T(() => /* @__PURE__ */ new Set()), [h, f] = T(() => /* @__PURE__ */ new Set()), g = B(/* @__PURE__ */ new Set());
  X(
    () => () => {
      for (const v of g.current) clearTimeout(v);
    },
    []
  );
  const k = (v) => {
    if (v.unread === !0 && !m.has(v.value)) {
      const x = new Set(m);
      if (x.add(v.value), p(x), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const N = new Set(h);
        N.add(v.value), f(N);
        const H = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
        ) || 120, M = setTimeout(() => {
          g.current.delete(M), f((A) => {
            const P = new Set(A);
            return P.delete(v.value), P;
          });
        }, H);
        g.current.add(M);
      }
    }
    a?.(v);
  }, b = B(null);
  X(() => {
    if (n === "loading") return;
    const v = b.current;
    if (!v) return;
    const x = v.closest(".mds-sheet-body");
    if (!x) return;
    const S = () => {
      const N = x.getBoundingClientRect().top;
      for (const H of v.querySelectorAll(".mds-notification-head")) {
        const M = x.scrollTop > 0 && H.getBoundingClientRect().top <= N + 1;
        H.classList.toggle("mds-notification-head--stuck", M);
      }
    };
    return S(), x.addEventListener("scroll", S, { passive: !0 }), window.addEventListener("resize", S), () => {
      x.removeEventListener("scroll", S), window.removeEventListener("resize", S);
    };
  }, [n, e]);
  const w = ["mds-notification-center", i].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ t(
      Be,
      {
        label: l("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: w,
        id: s,
        style: o,
        ref: d,
        "data-ds-check": "notification-center",
        ...u,
        children: /* @__PURE__ */ t(aa, { label: l("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ t(
      Be,
      {
        label: l("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: w,
        id: s,
        style: o,
        ref: d,
        "data-ds-check": "notification-center",
        ...u,
        children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: $a.map((v) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(ae, { variant: "caption" }) }),
          /* @__PURE__ */ c(Ie, { "aria-hidden": "true", children: [
            /* @__PURE__ */ t(Va, {}),
            /* @__PURE__ */ t(Va, {})
          ] })
        ] }, v)) })
      }
    );
  const y = $a.map((v) => ({
    key: v,
    items: e.filter((x) => (x.mode ?? "today") === v)
  })).filter((v) => v.items.length > 0);
  return /* @__PURE__ */ t(
    Be,
    {
      label: l("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: w,
      id: s,
      style: o,
      ref: d,
      "data-ds-check": "notification-center",
      ...u,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: b, children: y.map((v) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: l(v.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: v.items.length })
        ] }),
        /* @__PURE__ */ t(Ie, { children: v.items.map((x) => {
          const S = x.unread === !0 && !m.has(x.value), N = h.has(x.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              dt,
              {
                leading: x.leading,
                label: S ? /* @__PURE__ */ c(ne, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    l("sr.unread"),
                    "، "
                  ] }),
                  x.label
                ] }) : x.label,
                value: S || N ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (N ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: x.time,
                className: "mds-notification-row" + (S ? "" : " mds-notification-row--read"),
                onPress: () => k(x)
              },
              x.value
            )
          );
        }) })
      ] }, v.key)) })
    }
  );
}
const Gh = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], Ut = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function Gc() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: Ut, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: Ut, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: Ut, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: Ut, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Xh({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = B(null), [d, u] = T(!1);
  X(() => {
    const p = o.current;
    if (!p) return;
    const h = () => u(p.scrollTop > 0);
    return h(), p.addEventListener("scroll", h, { passive: !0 }), () => p.removeEventListener("scroll", h);
  }, []);
  const m = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: m,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (d ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(Gc, {}),
              /* @__PURE__ */ t(jr, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: o, children: e })
      ]
    }
  );
}
const Kh = [
  "default",
  "scrolled"
], Xc = Ze.quality["menu-max-options"];
function Zr({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  layout: s,
  cells: o,
  allLabel: d,
  allFiltersLabel: u,
  appliedCount: m,
  onAllFilters: p,
  onCellOpen: h,
  onChipOpen: f,
  counter: g,
  className: k,
  id: b,
  style: w,
  ref: y,
  ...v
}) {
  if (s === "cells") {
    if (d === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      e0,
      {
        ref: y,
        cells: o ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: i,
        allLabel: d,
        allFiltersLabel: u,
        appliedCount: m,
        onAllFilters: p,
        onCellOpen: h,
        className: k,
        id: b,
        style: w,
        rest: v
      }
    );
  }
  if (s === "links" && e.length > 6)
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  return /* @__PURE__ */ t(
    Kc,
    {
      ref: y,
      leading: e,
      value: n,
      disabled: r,
      label: i,
      toggle: (S) => {
        const N = n.includes(S) ? n.filter((H) => H !== S) : [...n, S];
        a(N);
      },
      links: s === "links",
      counter: s === "links" ? void 0 : g,
      appliedCount: m,
      onAllFilters: p,
      onChipOpen: f,
      className: k,
      id: b,
      style: w,
      rest: v
    }
  );
}
function Kc({
  leading: e,
  value: n,
  disabled: a,
  label: r,
  toggle: i,
  links: s,
  counter: o,
  appliedCount: d,
  onAllFilters: u,
  onChipOpen: m,
  className: p,
  id: h,
  style: f,
  rest: g,
  ref: k
}) {
  const b = B(null), w = (v) => {
    b.current = v, typeof k == "function" ? k(v) : k && typeof k == "object" && (k.current = v);
  }, y = () => {
    const v = b.current;
    if (!v) return;
    const x = Ze.layout["scroll-peek-min"], S = Ze.layout["chip-gap"], N = v.querySelector(":scope > .mds-filter-chip");
    if (!N || v.scrollWidth <= v.clientWidth + 1) {
      N && N.classList.remove("mds-filter-chip--peek-lead"), v.scrollLeft = 0;
      return;
    }
    N.classList.add("mds-filter-chip--peek-lead");
    const H = v.getBoundingClientRect(), M = getComputedStyle(v).direction === "rtl", A = [...v.querySelectorAll(":scope > .mds-filter-chip")].map((C) => C.getBoundingClientRect()), P = A.filter((C) => M ? C.left < H.left - 1 && C.right > H.left : C.right > H.right + 1 && C.left < H.right)[0];
    if (P) {
      const C = M ? P.right - H.left : H.right - P.left;
      if (C >= x - 0.5) return;
      const L = Math.ceil(x - C);
      v.scrollLeft = v.scrollLeft + (M ? -L : L);
    } else {
      const C = A.filter((I) => I.left >= H.left && I.right <= H.right), L = C[C.length - 1], $ = L ? M ? L.left - H.left : H.right - L.right : 0, Z = Math.ceil(Math.min(x + $, x + S));
      v.scrollLeft = v.scrollLeft + (M ? -Z : Z);
    }
  };
  return Ce(y, [e, n]), X(() => {
    const v = b.current;
    if (!v || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => requestAnimationFrame(y));
    x.observe(v);
    for (const N of v.querySelectorAll(":scope > .mds-filter-chip"))
      x.observe(N);
    const S = document.fonts;
    return S && S.ready.then(() => y()), () => x.disconnect();
  }, []), /* @__PURE__ */ c(
    "div",
    {
      ref: w,
      id: h,
      style: f,
      className: ["mds-filter-chips", s ? "mds-filter-chips--links" : "", p].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      "data-ds-check": "filter-chips",
      ...g,
      children: [
        e.map((v) => /* @__PURE__ */ t(
          Qc,
          {
            chip: v,
            selected: n.includes(v.value),
            disabled: a || v.disabled === !0,
            onToggle: i,
            onChipOpen: m
          },
          v.value
        )),
        o ? /* @__PURE__ */ t(
          Jc,
          {
            label: o.label,
            count: d ?? 0,
            disabled: a === !0,
            onPress: u
          }
        ) : null
      ]
    }
  );
}
function Qc({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r,
  onChipOpen: i
}) {
  const s = e.variant === "select", o = s && e.selectedLabel !== void 0, d = s ? o === !0 : n, { isPressed: u, pressProps: m } = Q({
    onPress: () => {
      s ? i?.(e) : r(e.value);
    },
    disabled: a
  }), p = [
    "mds-filter-chip",
    d ? "mds-filter-chip--selected" : "",
    u ? "mds-filter-chip--pressed" : "",
    s && e.open ? "mds-filter-chip--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: p,
      "aria-pressed": s ? void 0 : n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...m,
      children: [
        d && !s ? /* @__PURE__ */ t(_e, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: s && e.selectedLabel !== void 0 ? e.selectedLabel : e.label }),
        s ? (
          // ف12: the arrow means «opens a list» alone — and rotates 180°
          // while that list is open (motion.duration.xs, FilterChips.css).
          // §3 names CaretDown 12 which is not a token size — the smallest
          // token size rides (14), the coordinator's own caret ruling.
          /* @__PURE__ */ t(ot, { size: 14, className: "mds-filter-chip-caret", "aria-hidden": "true" })
        ) : null
      ]
    }
  );
}
function Jc({
  label: e,
  count: n,
  disabled: a,
  onPress: r
}) {
  const i = n > 0, { isPressed: s, pressProps: o } = Q({ onPress: () => r?.(), disabled: a }), d = [
    "mds-filter-chip",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : "",
    "mds-filter-chip--counter"
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: d,
      "aria-pressed": i === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...o,
      children: [
        /* @__PURE__ */ t(Lo, { size: 16, className: "mds-filter-chip-counter-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: i ? `${e} · ${n}` : e })
      ]
    }
  );
}
function e0({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: i,
  label: s,
  allLabel: o,
  allFiltersLabel: d,
  appliedCount: u,
  onAllFilters: m,
  onCellOpen: p,
  className: h,
  id: f,
  style: g,
  rest: k
}) {
  const b = n.length > 4, w = b ? n.slice(0, 3) : n, [y, v] = T(null), x = B(null), S = (N, H) => {
    H === "" ? (r(a.filter((M) => M !== N.value)), N.menu?.onClear?.()) : r([...a.filter((M) => M !== N.value), H]), v(null);
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (N) => {
        x.current = N, typeof e == "function" ? e(N) : e && (e.current = N);
      },
      id: f,
      style: g,
      className: ["mds-filter-cells", h].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips-cells",
      ...k,
      children: [
        w.map((N, H) => /* @__PURE__ */ t(
          t0,
          {
            cell: N,
            selectedValue: a.find((M) => M === N.value) ?? null,
            selectedLabel: N.selectedLabel,
            allLabel: o,
            disabled: i || N.disabled === !0,
            open: y === N.value,
            onOpenChange: (M) => v(M ? N.value : null),
            onChoose: (M) => S(N, M),
            onCellOpen: p
          },
          `cell-${H}`
        )),
        b && d ? /* @__PURE__ */ t(
          r0,
          {
            label: d,
            count: u ?? 0,
            allZeroLabel: o,
            disabled: i,
            onPress: m
          }
        ) : null
      ]
    }
  );
}
function t0({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: i,
  open: s,
  onOpenChange: o,
  onChoose: d,
  onCellOpen: u
}) {
  const { isPressed: m, pressProps: p } = Q({
    onPress: () => {
      g ? o(!s) : u?.(e);
    },
    disabled: i
  }), h = B(null), f = e.menu, g = !i && f !== void 0 && f.options.length <= Xc, k = n !== null, b = e.label, w = k && a ? [b, a].join(l("sr.listSeparator")) : [b, r].join(l("sr.listSeparator")), y = [
    "mds-filter-cell",
    k ? "mds-filter-cell--selected" : "",
    m ? "mds-filter-cell--pressed" : "",
    s ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: h,
        type: "button",
        className: y,
        disabled: i,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": w,
        "data-ds-check": "filter-cell",
        ...p,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: b }),
            g ? /* @__PURE__ */ t(ot, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: k && a ? a : r })
        ]
      }
    ),
    g && s ? /* @__PURE__ */ t(
      n0,
      {
        cellRef: h,
        menu: f,
        selectedValue: n,
        onChoose: d,
        onClose: () => o(!1)
      }
    ) : null
  ] });
}
function n0({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: i
}) {
  const s = B(null), o = B(null), [d, u] = T(null), [m, p] = T(!1);
  Ce(() => {
    const k = e.current, b = s.current;
    if (!k || !b) return;
    const w = k.getBoundingClientRect(), y = window.innerWidth, v = window.innerHeight, x = Ze.layout["screen-margin-phone"], S = Ze.size["menu-min-width"], N = Ze.layout["chip-gap"], H = Math.max(w.width, S, b.offsetWidth), M = (k.ownerDocument.documentElement.dir || "ltr") === "rtl";
    let A;
    if (M) {
      let Z = Math.min(w.right, y - x);
      Z - H < x && (Z = Math.min(y - x, x + H)), A = Z - H;
    } else
      A = w.left, A + H > y - x && (A = Math.max(x, y - x - H));
    const P = v - w.bottom, C = b.offsetHeight, L = P < C + N && w.top > C + N, $ = L ? v - w.top + N : w.bottom + N;
    u({ left: A, block: $, above: L }), p(C > v * 0.7);
  }, [e, n]), X(() => {
    d !== null && o.current && (o.current.querySelector('[aria-selected="true"]') ?? o.current.querySelector('[role="option"]'))?.focus();
  }, [d]), X(() => {
    const k = (b) => {
      b.key === "Escape" && i();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [i]);
  const h = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], f = (k) => {
    r(k), e.current?.focus();
  }, g = /* @__PURE__ */ t(ne, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: o, role: "listbox", tabIndex: -1, children: h.map((k) => {
    const b = k.value !== "" && k.value === a;
    return /* @__PURE__ */ t(
      a0,
      {
        option: k,
        selected: b,
        onChoose: () => f(k.value)
      },
      k.value
    );
  }) }) });
  return m ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: s, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: g }) }) : /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (k) => {
          k.preventDefault(), k.stopPropagation(), i();
        }
      }
    ),
    /* @__PURE__ */ t(
      "div",
      {
        className: [
          "mds-filter-menu",
          d ? "" : "mds-filter-menu--placing",
          d?.above ? "mds-filter-menu--above" : ""
        ].filter(Boolean).join(" "),
        ref: s,
        role: "presentation",
        style: d ? { left: d.left, insetBlockStart: d.block } : void 0,
        children: g
      }
    )
  ] });
}
function a0({
  option: e,
  selected: n,
  onChoose: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a, disabled: e.disabled === !0 }), s = [
    "mds-filter-menu-option",
    n ? "mds-filter-menu-option--selected" : "",
    r ? "mds-filter-menu-option--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "option",
      "aria-selected": n === !0,
      "aria-disabled": e.disabled === !0 || void 0,
      tabIndex: -1,
      className: s,
      ...i,
      children: [
        /* @__PURE__ */ t(
          "span",
          {
            className: [
              "mds-filter-menu-option-value",
              // #89-ب: the chosen option's body-strong type rides the shared
              // class (ds/src/strong-line.css — صنف مشترك، لا نسخ).
              n ? "mds-strong-line" : ""
            ].filter(Boolean).join(" "),
            children: e.label
          }
        ),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-filter-menu-option-caption", children: e.caption }) : null,
        n ? /* @__PURE__ */ t(_e, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
      ]
    }
  );
}
function r0({
  label: e,
  count: n,
  allZeroLabel: a,
  disabled: r,
  onPress: i
}) {
  const { isPressed: s, pressProps: o } = Q({ onPress: () => i?.(), disabled: r }), d = [
    "mds-filter-cell",
    "mds-filter-cell--all",
    n > 0 ? "mds-filter-cell--selected" : "",
    s ? "mds-filter-cell--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: d,
      disabled: r,
      "data-ds-check": "filter-cell-all",
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: e }),
          /* @__PURE__ */ t(ot, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: n > 0 ? `· ${n}` : a })
      ]
    }
  );
}
const Qh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips",
  "selectChips",
  "counterChip"
];
function ra({ children: e, className: n, id: a, style: r, ref: i, ...s }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      "data-ds-check": "well",
      ...s,
      children: e
    }
  );
}
const Jh = [
  "default",
  "inSurface"
], cn = 80, Lr = Ze.size["dot-signal"] / 2, i0 = Ze.border["signal-line"], yt = Lr + i0 / 2;
function s0(e, n, a = "period") {
  const r = e.length, i = Math.min(...e), s = Math.max(...e), o = a === "zero" ? 0 : i, d = s - o, u = (h) => r === 1 ? cn - yt : yt + h / (r - 1) * (cn - 2 * yt), m = (h) => d === 0 ? a === "zero" ? n - yt : n / 2 : yt + (1 - (h - o) / d) * (n - 2 * yt);
  return { points: e.map((h, f) => `${u(f).toFixed(2)},${m(h).toFixed(2)}`).join(" "), endX: u(r - 1), endY: m(e[r - 1]) };
}
function $r({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: o,
  baseline: d = "period"
}) {
  const u = i ?? Ze.size["sparkline-height"], m = !r && e.length >= 1 ? s0(e, u, d) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${cn} ${u}`,
      width: s ? "100%" : cn,
      height: u,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        m && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: m.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        m ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${m.endX.toFixed(2)} ${m.endY.toFixed(2)} L ${m.endX.toFixed(2)} ${m.endY.toFixed(2)}`,
              strokeWidth: o ?? Ze.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: m.endX, cy: m.endY, r: Lr }) : null
      ]
    }
  );
}
function e2({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  valueVariant: s = "number-lg",
  valueTone: o = "neutral",
  valueSlot: d = "number",
  trailing: u,
  draft: m,
  tone: p = "start",
  corner: h,
  contentHeight: f = !1,
  landed: g,
  onLandedEnd: k,
  onPress: b,
  disabled: w = !1,
  className: y,
  id: v,
  style: x,
  ref: S,
  ...N
}) {
  const { isPressed: H, pressProps: M } = Q({ onPress: () => b?.(), disabled: w });
  lt(g, k);
  const A = d !== "none", { hidden: P } = Re(), C = m !== void 0, L = i != null && typeof i != "string", $ = i === void 0 ? xe().missingGlyph : L ? i : P && C ? xe().hiddenGlyph : i, Z = Rt(Dt(typeof i == "string" ? i : void 0), {
    enabled: !L && !(P && C),
    raw: typeof i == "string" ? i : void 0
  }), I = (R) => R === void 0 ? xe().missingGlyph : P && C ? xe().hiddenGlyph : R, V = [
    "mds-tile",
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched. */
    h === void 0 ? `mds-tile--${p}` : "",
    /* القرار 79(أ) / ف8: contentHeight drops the fixed 152 floor —
     * the height follows the content and the row squares stretch to
     * the tallest (the grid's written align-items: stretch). */
    f ? "mds-tile--height-content" : "",
    H ? "mds-tile--pressed" : "",
    w ? "mds-tile--disabled" : "",
    y
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: S,
      id: v,
      style: x,
      type: "button",
      className: V,
      disabled: w,
      "data-ds-exempt": w ? void 0 : "",
      ...h !== void 0 ? { "data-ds-corner": h } : {},
      ...M,
      "data-ds-check": "tile",
      ...it({ landed: g }),
      ...N,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          m ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            $r,
            {
              values: m,
              hidden: P,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          A ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-tile-value",
                /* القرار 75(ج): the fund tile's Money line + the negative
                 * balance's problem tone (text color only — never a
                 * background). */
                s === "amount-row" ? "mds-tile-value--amount-row" : "",
                o === "problem" ? "mds-tile-value--problem" : "",
                Z.n !== null ? "mds-value-swap" : ""
              ].filter(Boolean).join(" "),
              ...L ? {} : Z.attrs,
              children: L ? $ : /* @__PURE__ */ c(ne, { children: [
                Z.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: I(Z.from ?? void 0) }) }, `o${Z.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: I(typeof i == "string" ? i : void 0) }) }, `n${Z.n ?? 0}`),
                Z.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${Z.n}`) : null
              ] })
            }
          ) : null,
          u ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: be({ text: u }) }) : null
        ] })
      ]
    }
  );
}
const t2 = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled",
  "contentHeight"
];
function o0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Yt({ value: e }) {
  const { hidden: n } = Re(), r = e === void 0 ? xe().missingGlyph : n ? xe().hiddenGlyph : null, { whole: i, cents: s } = o0(e ?? xe().missingGlyph), o = (e ?? "").length > 9, [d, u] = T(!1), m = B(null);
  return Ce(() => {
    const f = m.current, g = f?.closest(".mds-hero-amount") ?? f?.parentElement;
    if (!g || !f) return;
    const k = document.createElement("span");
    k.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", k.setAttribute("aria-hidden", "true"), k.dir = "ltr", k.textContent = r !== null ? r : `${i}${s}`;
    const b = f.parentElement?.querySelector(":scope > .mds-hero-unit");
    b && k.appendChild(b.cloneNode(!0)), f.appendChild(k);
    const w = k.offsetWidth > g.clientWidth + 1;
    k.remove(), u((y) => y === w ? y : w);
  }), /* @__PURE__ */ t("span", { ref: m, className: `mds-hero-value ${o || d ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Ea({
  values: e,
  fill: n = !1,
  baseline: a
}) {
  const { hidden: r } = Re(), i = B(null), [s, o] = T(
    Ze.size["hero-sparkline-height"]
  );
  return Ce(() => {
    if (!n) return;
    const d = i.current;
    if (!d) return;
    const u = () => {
      const p = d.getBoundingClientRect().height;
      p > 0 && o((h) => Math.abs(h - p) < 1 ? h : p);
    };
    if (u(), typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(u);
    return m.observe(d), () => m.disconnect();
  }, [n]), /* @__PURE__ */ t(
    "span",
    {
      ref: i,
      className: "mds-hero-sparkline" + (n ? " mds-hero-headline-spark" : ""),
      "aria-hidden": "true",
      children: /* @__PURE__ */ t(
        $r,
        {
          values: e,
          hidden: r,
          height: n ? s : Ze.size["hero-sparkline-height"],
          fullWidth: !0,
          baseline: a,
          lineClassName: "mds-hero-sparkline-line",
          dotClassName: "mds-hero-sparkline-dot",
          dotSize: Ze.size["chart-now-point"]
        }
      )
    }
  );
}
function l0({ action: e }) {
  const { isPressed: n, pressProps: a } = Q({ onPress: e.onPress });
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: [
        "mds-hero-action",
        n ? "mds-hero-action--pressed" : ""
      ].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": e.srLabel ?? e.label,
      ...a,
      children: [
        e.icon,
        /* @__PURE__ */ t("span", { children: e.label })
      ]
    }
  );
}
function n2({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: o,
  draft: d,
  draftScale: u,
  layout: m = "stack",
  actions: p,
  onDismiss: h,
  onChange: f,
  className: g,
  id: k,
  style: b,
  ref: w,
  ...y
}) {
  const { isPressed: v, pressProps: x } = Q({ onPress: () => h?.() }), { hidden: S } = Re(), N = a === "status", H = S && n !== void 0 && !N, M = Rt(Dt(n), {
    enabled: !N && !H && !r,
    raw: n,
    onAnchor: !0
  }), A = m === "headline", P = A ? (p ?? []).slice(0, 2) : [], C = B(null), [L, $] = T(!1);
  Ce(() => {
    if (!A || !s) return;
    const V = C.current;
    if (!V) return;
    const R = () => {
      const D = C.current;
      if (!D) return;
      const Y = D.querySelector(".mds-hero-headline-name"), O = D.querySelector(".mds-hero-headline-diff");
      if (!Y || !O) {
        $((re) => re === !1 ? re : !1);
        return;
      }
      const G = O.style.flexBasis;
      O.style.flexBasis = "auto";
      const ie = Y.getBoundingClientRect(), fe = O.getBoundingClientRect(), ce = ie.height === 0 && fe.height === 0 ? !1 : fe.top >= ie.bottom - 2 || fe.bottom <= ie.top + 2;
      O.style.flexBasis = G, $((re) => re === ce ? re : ce);
    };
    if (R(), document.fonts?.ready?.then(() => R()).catch(() => {
    }), typeof ResizeObserver > "u") return;
    const J = new ResizeObserver(R);
    if (J.observe(V), typeof MutationObserver > "u") return;
    const j = new MutationObserver(R);
    return j.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["style"]
    }), () => {
      J.disconnect(), j.disconnect();
    };
  }, [A, s, e]);
  const Z = !N && !S && typeof n == "string" && (n.trim().startsWith("-") || n.trim().startsWith("−")), I = [
    "mds-hero-surface",
    N ? "mds-hero-surface--status" : "",
    A ? "mds-hero-surface--headline" : "",
    A && !P.length ? "mds-hero-surface--no-actions" : "",
    A && s ? "mds-hero-surface--with-diff" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "section",
    {
      ref: w,
      id: k,
      style: b,
      className: I,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...y,
      children: A ? (
        /* ============================================================
         * لوحة المؤشرات §2.1/§2.4 — ترتيب القسم 2 حرفياً: الاسم والفرق
         * والعين، فالرقم والمصدر، فخط التراكوتا (ما يبقى من الارتفاع)،
         * فالفاصل، فالزران (إن وجدا). التحميل (§2.2): الاسم ظاهر
         * والفرق والمصدر غائبان ومكان التراكوتا محجوز والفاصل ظاهر
         * والزران يعملان — فلا شيء يتحرك.
         * ========================================================== */
        /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ c(
            "div",
            {
              className: "mds-hero-headline",
              ref: C,
              "data-diff-below": L ? "on" : void 0,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-hero-headline-name mds-type-title-section", children: e }),
                r || !s ? null : /* @__PURE__ */ t("span", { className: "mds-hero-headline-diff mds-type-caption", children: s }),
                N ? null : /* @__PURE__ */ t(
                  ma,
                  {
                    className: "mds-hero-toggle",
                    onChange: f
                  }
                )
              ]
            }
          ),
          r ? /* @__PURE__ */ c(ne, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount mds-hero-amount--headline", children: /* @__PURE__ */ t(ae, { variant: "hero" }) }),
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-hero-headline-spark mds-hero-headline-spark--placeholder",
                "aria-hidden": "true"
              }
            )
          ] }) : /* @__PURE__ */ c(ne, { children: [
            /* @__PURE__ */ c("p", { className: "mds-hero-amount mds-hero-amount--headline", children: [
              /* @__PURE__ */ c(
                "span",
                {
                  className: "mds-hero-visual",
                  "aria-hidden": H || void 0,
                  children: [
                    /* @__PURE__ */ c(
                      "span",
                      {
                        className: [
                          "mds-hero-value-swap",
                          M.n !== null ? "mds-value-swap" : ""
                        ].filter(Boolean).join(" "),
                        ...M.attrs,
                        children: [
                          M.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-old",
                              children: /* @__PURE__ */ t(Yt, { value: M.from ?? void 0 })
                            },
                            `o${M.n}`
                          ) : null,
                          /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-new",
                              children: /* @__PURE__ */ t(Yt, { value: n })
                            },
                            `n${M.n ?? 0}`
                          ),
                          M.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-flash"
                            },
                            `f${M.n}`
                          ) : null
                        ]
                      }
                    ),
                    i && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: i }) : null
                  ]
                },
                H ? "hidden" : "shown"
              ),
              o ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: [
                    "mds-hero-source",
                    v ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...x,
                  children: o
                }
              ) : null,
              H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden }) : null
            ] }),
            d ? /* @__PURE__ */ t(Ea, { values: d, fill: !0, baseline: u }) : /* @__PURE__ */ t("span", { className: "mds-hero-headline-spark", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-hero-divider", "aria-hidden": "true" }),
          P.length ? /* @__PURE__ */ t(
            "div",
            {
              className: "mds-hero-actions",
              role: "group",
              "aria-label": l("hero.shortcutsSr"),
              children: P.map((V) => /* @__PURE__ */ t(l0, { action: V }, V.label))
            }
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          Z ? /* @__PURE__ */ t(Ae, { tone: "problem", label: l("money.badgeBelowZero") }) : null,
          N ? null : /* @__PURE__ */ t(
            ma,
            {
              className: "mds-hero-toggle",
              onChange: f
            }
          )
        ] }),
        r ? (
          /* §2.2's states (ج5): the SAME surface, with a skeleton for the
              value (size.skeleton-hero) and for one line — the real value
              never joins the page while loading, and the region is
              aria-busy (23.17). */
          /* @__PURE__ */ c(ne, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(ae, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
            N ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
              on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ t("span", { className: "mds-hero-visual", children: /* @__PURE__ */ t("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ c(
              "span",
              {
                className: "mds-hero-visual",
                "aria-hidden": H || void 0,
                children: [
                  /* @__PURE__ */ c(
                    "span",
                    {
                      className: [
                        "mds-hero-value-swap",
                        M.n !== null ? "mds-value-swap" : ""
                      ].filter(Boolean).join(" "),
                      ...M.attrs,
                      children: [
                        M.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-old",
                            children: /* @__PURE__ */ t(Yt, { value: M.from ?? void 0 })
                          },
                          `o${M.n}`
                        ) : null,
                        /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-new",
                            children: /* @__PURE__ */ t(Yt, { value: n })
                          },
                          `n${M.n ?? 0}`
                        ),
                        M.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-flash"
                          },
                          `f${M.n}`
                        ) : null
                      ]
                    }
                  ),
                  i && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: i }) : null
                ]
              },
              H ? "hidden" : "shown"
            ),
            H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden }) : null
          ] }),
          s || o ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
            on-anchor-secondary), then « · », then the source link
            (caption-strong 13/20/600 on-anchor, underline) at the line's
            end. */
            /* @__PURE__ */ c("p", { className: "mds-hero-line", children: [
              s ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: s }) : null,
              s && o ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
              o ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: [
                    "mds-hero-source",
                    v ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...x,
                  children: o
                }
              ) : null
            ] })
          ) : null,
          d ? /* @__PURE__ */ t(Ea, { values: d, baseline: u }) : null
        ] })
      ] })
    }
  );
}
const a2 = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline",
  "statusWords",
  "statusStopped",
  "loading",
  "errorLine"
];
function r2({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: o,
  children: d,
  onPress: u,
  landed: m,
  onLandedEnd: p,
  presence: h,
  onPresenceEnd: f,
  disabled: g = !1,
  className: k,
  id: b,
  style: w,
  ref: y,
  ...v
}) {
  const { isPressed: x, pressProps: S } = Q({ onPress: () => u?.(), disabled: g });
  lt(m, p);
  const N = u !== void 0 || o !== void 0, H = d != null, M = o ? "a" : N ? "button" : "div", A = [
    "mds-object-card",
    x ? "mds-object-card--pressed" : "",
    g ? "mds-object-card--disabled" : "",
    H ? "mds-object-card--with-action" : "",
    N ? "" : "mds-object-card--passive",
    k
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: y, id: b, style: w, className: ["mds-object-card-wrap", g ? "mds-object-card-wrap--disabled" : "", k].filter(Boolean).join(" "), "data-ds-check": "object-card", ...it({ id: b, landed: m, presence: h }), onAnimationEnd: kt(f), ...v, children: [
    /* @__PURE__ */ c(
      M,
      {
        className: A,
        href: o,
        type: M === "button" ? "button" : void 0,
        disabled: M === "button" ? g : void 0,
        ...N ? S : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Ee, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? be({ text: r }) : r }) : null,
            i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: i }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    H ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const i2 = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function d0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function c0({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const { isPressed: g, pressProps: k } = Q({ onPress: () => o?.() }), { hidden: b } = Re(), w = mn(a), y = b && !w && a !== void 0 && a !== null && !d, v = w ? null : a, x = Rt(Dt(v), {
    enabled: !y && !d && !w,
    raw: v
  }), S = ["mds-metric", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: m, style: p, className: S, "data-ds-check": "metric", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ c(ne, { children: [
      /* @__PURE__ */ c(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: xe().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden })
    ] }) : w ? /* @__PURE__ */ c(ne, { children: [
      a,
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) : /* @__PURE__ */ c(ne, { children: [
      /* @__PURE__ */ c(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero",
            x.n !== null ? "mds-value-swap" : ""
          ].filter(Boolean).join(" "),
          ...x.attrs,
          children: [
            x.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: Ia(x.from) }, `o${x.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: Ia(v) }, `n${x.n ?? 0}`),
            x.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${x.n}`) : null
          ]
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !d ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: i }) : null,
    s && !d ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", g ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...k,
        children: s
      }
    ) : null
  ] });
}
function Ia(e) {
  const { whole: n, cents: a } = d0(e ?? "—");
  return /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const s2 = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function o2({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    c0,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const l2 = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Mn = /* @__PURE__ */ new Set(), Vr = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Vr.seen = !0;
  },
  !0
);
const u0 = Le("motion.press-cancel-px"), Gt = { current: null };
function d2({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = B(null), f = B(null), g = B(null), [k, b] = T(e ? "shown" : "hidden"), [w, y] = T(e);
  e !== w && (y(e), e && k !== "shown" ? b("shown") : !e && k === "shown" && b("closing"));
  const v = k !== "hidden", x = k === "closing", [S, N] = T(!1), [H, M] = T(!1), [A, P] = T(!1), [C, L] = T(0), $ = B(a);
  X(() => {
    $.current = a;
  }, [a]);
  const Z = B(r);
  X(() => {
    Z.current = r;
  }, [r]);
  const I = B(null), V = B(0), R = B(0), J = B(!1), j = B(!1), [D] = T(() => /* @__PURE__ */ Symbol("side-panel")), Y = pe(() => {
    const W = f.current;
    return !W || typeof window > "u" ? 1 : window.getComputedStyle(W).direction === "ltr" ? -1 : 1;
  }, []), O = pe((W) => {
    b("hidden"), N(!1), L(0), M(!1), P(!1), J.current = !1, I.current?.focus?.(), W && $.current?.(), Z.current?.();
  }, []), G = B(!1), ie = pe(() => {
    j.current || (G.current = !0, b((W) => W === "shown" ? "closing" : W));
  }, []), fe = B(() => {
  });
  X(() => {
    fe.current = ie;
  }, [ie]);
  const ce = B(Y);
  X(() => {
    ce.current = Y;
  }, [Y]), X(() => {
    if (k !== "closing") return;
    const W = G.current;
    G.current = !1;
    const me = f.current, ue = g.current;
    me && (me.style.transform = `translateX(${100 * ce.current()}%)`), ue && (ue.style.opacity = "0");
    let ee = !1, F = null, se = null, le = null;
    const q = () => {
      ee || E || (E = !0, F && se && F.removeEventListener("transitionend", se), le !== null && clearTimeout(le), O(W));
    };
    let E = !1;
    const U = typeof requestAnimationFrame == "function" ? (oe) => requestAnimationFrame(oe) : (oe) => setTimeout(oe, 0), _ = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", te = parseFloat(_), de = Number.isNaN(te) ? 0 : Math.ceil((_.includes("ms") ? te : te * 1e3) * 4) + 120;
    return le = setTimeout(q, de), U(() => {
      if (ee) return;
      if (F = f.current, !F) {
        q();
        return;
      }
      const He = (typeof getComputedStyle == "function" ? getComputedStyle(F) : null)?.transitionDuration ?? "";
      if (!(He && He !== "0s" && He !== "")) {
        q();
        return;
      }
      const qe = String(He).split(",");
      let ze = 0;
      for (const We of qe) {
        const Je = parseFloat(We);
        Number.isNaN(Je) || (ze = Math.max(ze, We.includes("ms") ? Je : Je * 1e3));
      }
      se = (We) => {
        We.target === F && q();
      }, le !== null && clearTimeout(le), le = setTimeout(q, Math.ceil(ze * 1.25) + 40), F.addEventListener("transitionend", se);
    }), () => {
      ee = !0, F && se && F.removeEventListener("transitionend", se), le !== null && clearTimeout(le);
    };
  }, [k, O]), X(() => {
    if (!v) return;
    if (j.current = n, Mn.add(D), n || ld(D), V.current = performance.now(), typeof document < "u") {
      const ee = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", F = parseFloat(ee);
      R.current = Number.isNaN(F) ? 0 : ee.includes("ms") ? F : F * 1e3;
    }
    let W = null;
    const me = h.current;
    if (!n && me && typeof window < "u" && typeof document < "u" && window.getComputedStyle(me).position === "fixed") {
      W = [];
      let ue = me.parentElement;
      for (; ue; ) {
        for (const ee of Array.from(ue.parentElement?.children ?? []))
          ee !== ue && ee instanceof HTMLElement && !ee.contains(me) && (ee.setAttribute("inert", ""), W.push(ee));
        ue = ue.parentElement;
      }
    }
    return () => {
      if (Mn.delete(D), n || dd(D), W) for (const ue of W) ue.removeAttribute("inert");
    };
  }, [v, D]), X(() => {
    if (!v || !e || k === "closing") return;
    const W = document.activeElement ?? null;
    W && h.current && !h.current.contains(W) && (I.current = W);
  }, [v]), X(() => {
    if (!v || k === "closing") return;
    const W = f.current, me = g.current;
    W && (W.style.transform = ""), me && (me.style.opacity = "");
    const ue = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (F) => setTimeout(() => F(performance.now()), 0), ee = ue(() => {
      ue(() => N(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ee);
    };
  }, [v, k]), X(() => {
    if (!S || !v || k === "closing" || j.current) return;
    const W = f.current;
    if (!W) return;
    const me = W;
    let ue = !1;
    const ee = () => {
      ue || (ue = !0, W.removeEventListener("transitionend", F), clearTimeout(E), me.focus?.());
    }, F = (K) => {
      K.target === W && ee();
    }, le = (typeof getComputedStyle == "function" ? getComputedStyle(W) : null)?.transitionDuration ?? "", q = le && le !== "0s" && le !== "";
    let E = setTimeout(() => {
    }, 0);
    if (!q)
      return ee(), clearTimeout(E), () => {
      };
    let U = 0;
    for (const K of String(le).split(",")) {
      const _ = parseFloat(K);
      Number.isNaN(_) || (U = Math.max(U, K.includes("ms") ? _ : _ * 1e3));
    }
    return E = setTimeout(ee, Math.ceil(U * 1.25) + 40), W.addEventListener("transitionend", F), () => {
      ue = !0, W.removeEventListener("transitionend", F), clearTimeout(E);
    };
  }, [S, x, v]), X(() => {
    if (!v || k === "closing") return;
    const W = f.current;
    if (!W) return;
    const me = (ue) => {
      if (ue.key !== "Tab") return;
      const ee = Array.from(
        W.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (E) => E.getAttribute("aria-hidden") !== "true" && !E.hasAttribute("inert") && window.getComputedStyle(E).visibility !== "hidden"
      );
      if (!ee.length) return;
      const F = ee[0], se = ee[ee.length - 1], le = document.activeElement, q = le !== null && W.contains(le);
      ue.shiftKey && (!q || le === F) ? (ue.preventDefault(), se.focus()) : !ue.shiftKey && (!q || le === se) && (ue.preventDefault(), F.focus());
    };
    return W.addEventListener("keydown", me), () => W.removeEventListener("keydown", me);
  }, [v, k]), X(() => {
    const W = (me) => {
      if (me.key !== "Escape" || !v || k === "closing" || j.current) return;
      const ue = f.current;
      if (!ue) return;
      let ee = null;
      for (const se of Mn) ee = se;
      if (ee !== D) return;
      const F = ue.getBoundingClientRect();
      if (F.width > 0 && typeof document.elementFromPoint == "function") {
        const se = F.left + F.width / 2, le = F.top + Math.min(F.height / 2, 400), q = document.elementFromPoint(se, le);
        if (q && !ue.contains(q) && !(h.current?.contains(q) ?? !1)) return;
      }
      ie();
    };
    return window.addEventListener("keydown", W), () => window.removeEventListener("keydown", W);
  }, [v, k, D, ie]);
  const re = B(null), ke = () => f.current?.getBoundingClientRect().width ?? 0, ge = (W) => {
    if (!j.current && !(W.pointerType === "mouse" && W.button !== 0) && (re.current = {
      id: W.pointerId,
      startX: W.clientX,
      startY: W.clientY,
      lastX: W.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, k === "closing")) {
      const me = f.current;
      me && (me.style.transform = C ? `translateX(${C}px)` : "");
      const ue = g.current;
      ue && (ue.style.opacity = ""), G.current = !1, b("shown"), N(!0);
    }
  };
  X(() => {
    const W = (ee) => {
      const F = re.current;
      if (!F || F.id !== ee.pointerId || k === "closing") return;
      const se = ee.clientX - F.startX, le = ee.clientY - F.startY, q = Y();
      if (!F.locked)
        if (S && Math.abs(se) >= u0 && Math.abs(se) > Math.abs(le))
          F.locked = !0, J.current = !0, M(!0);
        else
          return;
      const E = performance.now(), U = E - F.lastT;
      U > 0 && (F.velocity = q * (ee.clientX - F.lastX) / U), F.lastX = ee.clientX, F.lastT = E;
      const K = q * se;
      let _;
      K >= 0 ? _ = K : _ = Math.max(-24, K * 0.25), L(_);
      const te = ke(), de = g.current;
      de && te > 0 && (de.style.opacity = String(Math.max(0, Math.min(1, 1 - _ / te))));
    }, me = () => {
      const ee = re.current;
      if (!ee || (re.current = null, !ee.locked)) return;
      M(!1);
      const F = ke(), se = C, le = F > 0 && se > F * 0.3, q = ee.velocity > 0.6;
      if (le || q)
        ie();
      else {
        L(0), P(!0);
        const E = g.current;
        E && (E.style.opacity = "");
        const U = f.current, K = () => {
          P(!1), U && U.removeEventListener("transitionend", _);
        }, _ = (te) => {
          te.target === U && K();
        };
        U && typeof U.addEventListener == "function" && (U.addEventListener("transitionend", _), setTimeout(K, 400));
      }
    }, ue = () => {
      const ee = re.current;
      if (!ee || (re.current = null, !ee.locked)) return;
      M(!1), L(0), P(!0);
      const F = g.current;
      F && (F.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", W), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", ue), () => {
      window.removeEventListener("pointermove", W), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", ue);
    };
  }, [k, S, C, Y, ie]);
  const Se = (W) => {
    J.current && (W.preventDefault(), W.stopPropagation(), J.current = !1);
  }, { density: Me } = Un(), he = [
    "mds-side-panel",
    Me === "large" ? "mds-side-panel--driver" : "",
    S && !x ? "mds-side-panel--open" : "",
    x ? "mds-side-panel--closing" : "",
    H ? "mds-side-panel--dragging" : "",
    A ? "mds-side-panel--returning" : "",
    o
  ].filter(Boolean).join(" ");
  return v ? /* @__PURE__ */ c(
    "div",
    {
      ref: (W) => {
        h.current = W, W && (W.close = () => fe.current()), typeof m == "function" ? m(W) : m && (m.current = W);
      },
      id: d,
      style: u,
      className: he,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": i,
      "data-ds-check": "side-panel",
      ...p,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: g,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (W) => {
              Gt.current = W.pointerId;
            },
            onPointerUp: (W) => {
              Gt.current === W.pointerId && (Gt.current = null, !(performance.now() - V.current < R.current) && ie());
            },
            onPointerCancel: () => {
              Gt.current = null;
            },
            onClick: () => {
              Vr.seen || performance.now() - V.current < R.current || ie();
            }
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            ref: f,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: C !== 0 ? { transform: `translateX(${C}px)` } : void 0,
            onPointerDown: ge,
            onClickCapture: Se,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const c2 = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], m0 = Le("motion.brand.invite.tip-ms"), h0 = Le("quality.invite-tip-tap-guard-ms"), p0 = Le("motion.press-cancel-px"), f0 = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function Ra() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of f0)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function g0(e, n) {
  if (typeof document > "u" || typeof document.elementsFromPoint != "function") return !1;
  const a = [
    [e.left + 1, e.top + 1],
    [e.left + e.width - 1, e.top + 1],
    [e.left + 1, e.top + e.height - 1],
    [e.left + e.width - 1, e.top + e.height - 1],
    [e.left + e.width / 2, e.top + e.height / 2]
  ];
  for (const [r, i] of a)
    for (const s of document.elementsFromPoint(r, i)) {
      const o = s;
      if (!(n && (s === n || n.contains(o))) && o.closest("[data-ds-ask-tip]") === null && (o.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null || o.closest(".mds-money, .mds-metric, [data-ds-value]") !== null))
        return !0;
    }
  return !1;
}
function u2({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: o,
  inviteTip: d,
  inviteTipAllowed: u,
  onInviteTipEnd: m,
  className: p,
  id: h,
  style: f,
  ref: g,
  ...k
}) {
  const b = B(null), [w, y] = T("idle"), [v, x] = T(null), S = B(null), N = B({ inviteTip: d, inviteTipAllowed: u, onInviteTipEnd: m, onPress: n });
  X(() => {
    N.current = { inviteTip: d, inviteTipAllowed: u, onInviteTipEnd: m, onPress: n };
  });
  const H = B([]), M = B(0), A = B(!0), P = B(!1), C = B(null), L = pe(() => {
    H.current.forEach((E) => window.clearTimeout(E)), H.current = [];
  }, []), $ = pe(
    (E) => {
      if (!(!P.current && E !== "blocked") && (L(), !A.current)) {
        if (A.current = !0, P.current = !1, N.current.onInviteTipEnd?.(E), E === "opened" && N.current.onPress?.(), E === "blocked") {
          y("idle"), x(null);
          return;
        }
        y((U) => U === "idle" ? U : "leaving"), H.current.push(window.setTimeout(() => {
          y("idle"), x(null);
        }, tn + 60));
      }
    },
    [L]
  ), Z = pe(() => {
    const E = N.current;
    if (E.inviteTip && E.inviteTipAllowed !== !1) {
      if (Ra()) {
        E.onInviteTipEnd?.("blocked");
        return;
      }
      A.current = !1, P.current = !0, x(null), y("measuring");
    }
  }, []);
  X(() => L, [L]);
  const [I, V] = T(!0);
  X(() => {
    const E = () => {
      const U = b.current?.closest(".mds-context-bar"), K = U ? U.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      V((_) => _ === K >= 360 ? _ : K >= 360);
    };
    return E(), window.addEventListener("resize", E), () => window.removeEventListener("resize", E);
  }, []);
  const [R, J] = T(!1), j = B(r);
  X(() => {
    const E = j.current;
    if (j.current = r, !E || r) return;
    J(!0);
    const U = window.setTimeout(() => J(!1), tn);
    return () => window.clearTimeout(U);
  }, [r]);
  const D = I && (r || R), [Y, O] = T(!1), G = B(!1);
  X(() => {
    G.current = Y;
  });
  const [ie, fe] = T(!1), [ce, re] = T(i);
  ce !== i && (re(i), i || fe(!1));
  const ke = B(!1), ge = !i || ie ? "idle" : Y ? "playing" : "waiting", Se = B([]), Me = pe(() => {
    Se.current.forEach((E) => window.clearTimeout(E)), Se.current = [];
  }, []), he = pe(
    (E) => {
      Me();
      const U = b.current?.querySelector("svg");
      if (U)
        if (E)
          U.style.transition = "none", U.style.transform = "";
        else {
          const K = getComputedStyle(U).transform;
          U.style.transition = "none", U.style.transform = K === "none" ? "" : K, U.getBoundingClientRect(), U.style.transition = `transform ${tn}ms var(--ds-motion-ease-move, ease)`, U.style.transform = "rotate(0deg)";
        }
      O(!1), G.current = !1, ke.current = !1, fe(!0), s?.(E), E && Z();
    },
    [Me, s, Z]
  );
  X(() => {
    if (!i) return;
    ke.current = !0;
    let E = 0;
    const U = () => (E = window.setTimeout(() => {
      if (o && !o()) {
        Se.current.push(U());
        return;
      }
      K();
    }, tt.idle), E), K = () => {
      O(!0), G.current = !0;
      const de = b.current?.querySelector("svg");
      de && (de.style.transition = `transform ${tt.ms}ms var(--ds-motion-ease-move, ease)`, de.style.transform = `rotate(${tt.turn}deg)`);
      const oe = tt.ms + tt["signal-extra"];
      Se.current.push(window.setTimeout(() => he(!0), oe + 20));
    }, _ = () => {
      !ke.current || G.current || (window.clearTimeout(E), Se.current.push(U()));
    }, te = () => {
      ke.current && document.hidden && he(!1);
    };
    return Se.current.push(U()), Se.current.push(
      window.setTimeout(() => {
        ke.current && !G.current && he(!1);
      }, tt["max-wait"])
    ), window.addEventListener("pointerdown", _, !0), window.addEventListener("scroll", _, !0), window.addEventListener("keydown", _, !0), document.addEventListener("visibilitychange", te), () => {
      window.removeEventListener("pointerdown", _, !0), window.removeEventListener("scroll", _, !0), window.removeEventListener("keydown", _, !0), document.removeEventListener("visibilitychange", te), Me(), ke.current = !1, G.current = !1;
    };
  }, [i]), Ce(() => {
    if (w !== "measuring") return;
    const E = b.current, U = S.current, K = U?.querySelector(".mds-ask-tip-body");
    if (!E || !U || !K) {
      A.current = !0, P.current = !1, y("idle");
      return;
    }
    const _ = E.querySelector(".mds-ask-symbol"), de = (E.querySelector(".mds-ask-face") ?? E).getBoundingClientRect(), oe = _ ? _.getBoundingClientRect() : de, He = document.documentElement.clientWidth || de.right, Fe = getComputedStyle(E), qe = parseFloat(Fe.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, ze = K.offsetWidth, We = oe.left + oe.width / 2, Je = Math.max(qe, Math.min(We - ze / 2, He - qe - ze)), at = de.bottom, mt = Math.max(0, We - Je), z = U.offsetHeight || 24;
    if (g0({ left: Je, top: at + 4, width: Math.max(ze, 1), height: Math.max(z - 4, 1) }, U)) {
      $("blocked");
      return;
    }
    x({ left: Je, top: at, arrowX: mt }), y("showing"), M.current = performance.now(), H.current.push(window.setTimeout(() => $("timeout"), m0));
  }, [w, $]), X(() => {
    if (w !== "showing") return;
    const E = (de) => {
      const oe = de.target;
      if (!oe) return;
      const Fe = S.current?.querySelector(".mds-ask-tip-body");
      Fe instanceof Node && (Fe === oe || Fe.contains(oe)) || b.current?.contains(oe) || $("dismissed");
    }, U = () => $("dismissed"), K = () => $("dismissed"), _ = (de) => {
      const oe = de.target;
      oe && (oe.tagName === "INPUT" || oe.tagName === "TEXTAREA" || oe.tagName === "SELECT" || oe.isContentEditable) && $("interrupted");
    }, te = window.setInterval(() => {
      Ra() && $("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", E, !0), window.addEventListener("scroll", U, !0), window.addEventListener("keydown", K, !0), document.addEventListener("focusin", _, !0), () => {
      window.clearInterval(te), window.removeEventListener("pointerdown", E, !0), window.removeEventListener("scroll", U, !0), window.removeEventListener("keydown", K, !0), document.removeEventListener("focusin", _, !0);
    };
  }, [w, $]);
  const W = (E) => {
    if (E.stopPropagation(), C.current = { x: E.clientX, y: E.clientY }, performance.now() - M.current < h0) {
      $("dismissed");
      return;
    }
  }, me = (E) => {
    E.stopPropagation();
    const U = C.current;
    if (C.current = null, !U) return;
    Math.hypot(E.clientX - U.x, E.clientY - U.y) < p0 ? $("opened") : $("dismissed");
  }, ue = pe(() => {
    if (P.current) {
      $("opened");
      return;
    }
    G.current && he(!1), n?.();
  }, [he, n, $]), { isPressed: ee, pressProps: F } = Q({ onPress: ue, onLongPress: a }), se = pe(
    (E) => {
      E.key !== "Enter" && E.key !== " " || (E.preventDefault(), G.current && he(!1), n?.());
    },
    [he, n]
  ), le = l(e ? "sr.askUnread" : "sr.ask"), q = pe(
    (E) => {
      b.current = E, typeof g == "function" ? g(E) : g && (g.current = E);
    },
    [g]
  );
  return /* @__PURE__ */ c(
    "button",
    {
      ref: q,
      id: h,
      type: "button",
      className: ["mds-ask-button", p].filter(Boolean).join(" "),
      "aria-label": le,
      "data-ds-check": "ask-button",
      "data-pressed": ee ? "" : void 0,
      "data-ds-invite": ge === "idle" ? void 0 : ge,
      "data-ds-ask-labeled": D ? "" : void 0,
      "data-ds-ask-label-fold": R ? "true" : void 0,
      style: { ...td(), ...f },
      onKeyDown: se,
      ...F,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t($t, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          D ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: l("ask.label") }) : null
        ] }),
        w !== "idle" ? /* @__PURE__ */ c(
          "span",
          {
            ref: S,
            "data-ds-ask-tip": "",
            "aria-hidden": "true",
            className: [
              "mds-ask-tip",
              w === "showing" ? "mds-ask-tip--in" : "",
              w === "leaving" ? "mds-ask-tip--out" : ""
            ].filter(Boolean).join(" "),
            style: v ? { left: `${v.left}px`, top: `${v.top}px` } : { visibility: "hidden", left: "0", top: "0" },
            children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-ask-tip-arrow",
                  "aria-hidden": "true",
                  style: v ? { insetInlineStart: `${v.arrowX - 4}px` } : void 0
                }
              ),
              /* @__PURE__ */ t("span", { className: "mds-ask-tip-shim", "aria-hidden": "true" }),
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-ask-tip-body mds-type-micro",
                  onPointerDown: W,
                  onPointerUp: me,
                  children: d
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
const m2 = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "labeled",
  "labelFold",
  "inviteWaiting",
  "invitePlaying",
  "inviteTip",
  "longPressRecording"
];
function h2({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: u, pressProps: m } = Q({ onPress: a }), p = Bt(e, an.unread), h = n ?? (e > 0 ? l("sr.notificationsCount", { counted: p }) : l("sr.notifications")), f = [
    "mds-notifications-button",
    u ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: f,
      "aria-label": h,
      "data-ds-check": "notifications-button",
      ...d,
      ...m,
      children: [
        /* @__PURE__ */ t(gi, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const p2 = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function f2({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: o = "default",
  expanded: d,
  onPress: u,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: b } = Q({ onPress: u }), w = o === "panel", y = [
    "mds-project-switcher",
    w ? "mds-project-switcher--panel" : "",
    k ? "mds-project-switcher--pressed" : "",
    m
  ].filter(Boolean).join(" "), v = s === "panel" || w ? !0 : !a;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: p,
      style: h,
      type: "button",
      className: y,
      "data-ds-check": "project-switcher",
      "aria-haspopup": s === "panel" ? "dialog" : void 0,
      "aria-expanded": d,
      ...g,
      ...b,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-project-switcher-mark", children: /* @__PURE__ */ t(
          Ee,
          {
            size: "sm",
            variant: "canvas",
            value: e,
            src: r === "person" ? i : void 0
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-project-switcher-name",
                w ? "mds-type-title-card" : "mds-type-body-strong"
              ].join(" "),
              children: e
            }
          ),
          n ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-project-switcher-role"
              ].join(" "),
              children: n
            }
          ) : null
        ] }),
        v ? /* @__PURE__ */ t(
          ot,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              w && d ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const g2 = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
], b0 = Le("quality.search-debounce-ms"), k0 = Le("motion.exit.md");
function b2({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: o,
  results: d,
  recent: u,
  onRecentPress: m,
  onRecentRemove: p,
  searchState: h = "idle",
  applied: f,
  onClearApplied: g,
  onMore: k,
  className: b,
  id: w,
  style: y,
  ref: v,
  children: x,
  ...S
}) {
  const [N, H] = T(!1), [M, A] = T(""), [P, C] = T(null), L = B(null), $ = B(null), Z = B(null), I = B(null), V = B(null), R = B(null), J = B({ L: 0, R: 0 }), j = B(null), D = B(!0), Y = ut(), [O, G] = T(!1);
  Ce(() => {
    const K = $.current;
    if (!K || typeof ResizeObserver > "u") return;
    const _ = 20 + Le("layout.button-icon-gap"), te = () => {
      const oe = K.clientWidth - K.scrollWidth;
      G((He) => He ? oe < _ : oe < 0);
    };
    te();
    const de = new ResizeObserver(te);
    return de.observe(K), typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(() => te()).catch(() => {
    }), () => de.disconnect();
  }, [N, i]);
  const ie = pe(
    (K) => {
      H(!1), C(null), A(""), R.current !== null && clearTimeout(R.current), K && s?.onCancel?.();
    },
    [s]
  ), fe = pe(() => {
    j.current !== null && (window.clearTimeout(j.current), j.current = null), ie(D.current);
  }, [ie]), ce = pe(
    (K) => {
      if (!N) return;
      if (D.current = K, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ie(K);
        return;
      }
      const { L: te, R: de } = J.current;
      C({ mode: "closing", L: te, R: de }), j.current !== null && window.clearTimeout(j.current), j.current = window.setTimeout(fe, k0 + 120);
    },
    [N, ie, fe]
  );
  X(
    () => () => {
      j.current !== null && window.clearTimeout(j.current);
    },
    []
  ), X(() => {
    if (!N) return;
    const K = (_) => {
      _.key === "Escape" && ce(!0);
    };
    return window.addEventListener("keydown", K), () => window.removeEventListener("keydown", K);
  }, [N, ce]);
  const re = () => {
    M && (R.current !== null && clearTimeout(R.current), s?.onQueryChange?.(M), s?.onSubmit?.(M));
  }, ke = () => {
    if (N) return;
    let K = 0, _ = 0;
    const te = Z.current?.getBoundingClientRect(), de = V.current;
    if (te && de) {
      const oe = window.getComputedStyle(de), He = de.getBoundingClientRect(), Fe = parseFloat(oe.paddingLeft) || 0, qe = parseFloat(oe.paddingRight) || 0;
      K = Math.max(0, te.left - (He.left + Fe)), _ = Math.max(0, He.right - qe - te.right);
    }
    J.current = { L: K, R: _ }, A(o ?? ""), Dr(() => {
      H(!0), C({ mode: "from", L: K, R: _ });
    }), s?.onOpen?.(), L.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        C((oe) => oe && oe.mode === "from" ? { ...oe, mode: "open" } : oe);
      });
    });
  }, ge = (K) => {
    A(K), R.current !== null && clearTimeout(R.current), R.current = setTimeout(() => s?.onQueryChange?.(K), b0);
  }, { isPressed: Se, pressProps: Me } = Q({ onPress: ke }), { isPressed: he, pressProps: W } = Q({ onPress: () => ce(!0) }), { isPressed: me, pressProps: ue } = Q({ onPress: k }), { isPressed: ee, pressProps: F } = Q({
    onPress: () => {
      A(""), R.current !== null && clearTimeout(R.current), s?.onQueryChange?.(""), L.current?.focus();
    }
  }), { pressProps: se } = Q({ onPress: () => s?.onQueryChange?.(M) }), { pressProps: le } = Q({ onPress: () => g?.() }), q = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    N ? "mds-context-bar--searching" : "",
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    N && P?.mode === "closing" ? "mds-context-bar--closing" : "",
    b
  ].filter(Boolean).join(" "), E = N && (h !== "idle" || !!d), U = N && !M && !!u?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (K) => {
        V.current = K, typeof v == "function" ? v(K) : v && (v.current = K);
      },
      id: w,
      style: y,
      className: q,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...S,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": N || void 0, children: e ?? x }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-center", children: [
          s ? /* @__PURE__ */ t(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                N ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ c(
                "button",
                {
                  ref: Z,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    O ? "mds-context-bar-box--icon-hidden" : "",
                    Se ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": Y,
                  "aria-hidden": N || void 0,
                  inert: N || void 0,
                  ...Me,
                  children: [
                    O ? null : /* @__PURE__ */ t(rr, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: $, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ t("span", { id: Y, className: "mds-context-bar-hint", children: l("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: $, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          N ? /* @__PURE__ */ c(
            "div",
            {
              ref: I,
              role: "search",
              className: [
                "mds-context-bar-field",
                P?.mode === "open" ? "mds-context-bar-field--open" : "",
                P?.mode === "closing" ? "mds-context-bar-field--closing" : ""
              ].filter(Boolean).join(" "),
              style: P ? {
                /* K1.4: the from frame plants the box's own insets; the
                 * open frame eases the SAME property to the full row
                 * (the class carries the transition); closing eases it
                 * back to the insets. One property, three phases. */
                /* #72 (F12): unitless zeros — the gate bans the raw
                 * 0px literal in .tsx; inset() takes a bare 0. */
                clipPath: P.mode === "open" ? "inset(0 0 0 0)" : `inset(0 ${Math.round(P.R)}px 0 ${Math.round(P.L)}px)`
              } : void 0,
              onTransitionEnd: (K) => {
                K.propertyName === "clip-path" && P?.mode === "closing" && fe();
              },
              children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: L,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: l("search.placeholder", { screen: i }),
                    value: M,
                    onChange: (K) => ge(K.target.value),
                    onKeyDown: (K) => {
                      K.key === "Enter" && re();
                    },
                    "aria-label": l("search.placeholder", { screen: i })
                  }
                ),
                M ? /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      ee ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": l("sr.clearSearch"),
                    ...F,
                    children: /* @__PURE__ */ t(gt, {})
                  }
                ) : null
              ]
            }
          ) : null,
          N ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-cancel",
                he ? "mds-context-bar-cancel--pressed" : ""
              ].filter(Boolean).join(" "),
              ...W,
              children: l("button.cancel")
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": N || void 0, children: [
          n,
          a === "sub" && k ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                me ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": l("sr.more"),
              ...ue,
              children: /* @__PURE__ */ t(Kn, {})
            }
          ) : null
        ] }),
        N ? (
          /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
             يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
             الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
          /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
            U ? /* @__PURE__ */ c("div", { className: "mds-context-bar-recent", children: [
              /* @__PURE__ */ t("p", { className: "mds-context-bar-recent-title mds-type-caption-strong", children: l("search.recentTitle") }),
              u.slice(0, 5).map((K) => /* @__PURE__ */ t(v0, { text: K, onPress: m, onRemove: p }, K))
            ] }) : null,
            E ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
              h === "loading" ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                /* @__PURE__ */ t("div", { className: "mds-context-bar-loading", "aria-hidden": "true", children: [0, 1, 2].map((K) => /* @__PURE__ */ t(ae, { variant: "body", className: "mds-context-bar-loading-row" }, K)) })
              ) : null,
              h === "empty" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: l("search.empty", { query: M, screen: i }) }),
                /* @__PURE__ */ t("p", { className: "mds-type-caption", children: l("search.emptyHint") })
              ] }) : null,
              h === "error" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: l("search.error") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "mds-context-bar-retry",
                    ...se,
                    children: l("button.retry")
                  }
                )
              ] }) : null,
              d
            ] }) : null
          ] })
        ) : f ? /* @__PURE__ */ c("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ t("span", { className: "mds-context-bar-applied-text mds-type-caption", children: l("search.applied", { query: f }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": l("sr.clearSearch"),
              ...le,
              children: /* @__PURE__ */ t(gt, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function v0({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: () => n?.(e) }), { pressProps: s } = Q({ onPress: () => a?.(e) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Jn, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": l("sr.removeRecent", { text: e }),
        ...s,
        children: /* @__PURE__ */ t(St, { size: 20 })
      }
    ) : null
  ] });
}
const k2 = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function x0({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function v2({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: o,
  ref: d,
  ...u
}) {
  const { isPressed: m, pressProps: p } = Q({ onPress: s }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    m ? "mds-tab--pressed" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: d,
      type: "button",
      role: "tab",
      className: h,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && i ? i : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...u,
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(x0, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function x2({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = Qa.toArray(e), m = u.some(
    (h) => h && typeof h == "object" && "props" in h && h.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...d,
      children: u.map((h, f) => {
        if (h && typeof h == "object" && "props" in h) {
          const g = h.props, k = m ? g.selected === !0 : f === p;
          return {
            ...h,
            props: { ...g, selected: k, onPress: () => {
              g.onPress?.(), a?.(f);
            } }
          };
        }
        return h;
      })
    }
  );
}
const y2 = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function w2({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const m = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: d, id: s, style: o, className: m, "data-ds-check": "page-header", ...u, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const N2 = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], y0 = {
  draft: l("saveState.draft"),
  sending: l("saveState.sending"),
  saved: l("saveState.saved"),
  failed: l("saveState.failed")
};
function A2({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = ar(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      className: d,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      "data-ds-check": "save-state",
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ t(as, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Gn, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(Lt, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: y0[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveFailed") }) : null
      ]
    }
  );
}
const S2 = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function P2({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = B(null), m = B(0), p = B(0), h = n ? 5e3 : 3e3;
  X(() => (m.current = h, p.current = Date.now(), u.current = window.setTimeout(() => a?.(), h), () => {
    u.current && window.clearTimeout(u.current), u.current = null;
  }), [e, h]);
  const f = () => {
    u.current && (window.clearTimeout(u.current), u.current = null, m.current -= Date.now() - p.current);
  }, g = () => {
    u.current || (p.current = Date.now(), u.current = window.setTimeout(() => a?.(), Math.max(0, m.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: f,
      onBlur: g,
      "data-ds-check": "toast",
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const M2 = ["default", "withAction", "focusedPaused"];
function H2({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  cancelled: o = !1,
  badge: d,
  time: u,
  onPress: m,
  onLongPress: p,
  landed: h,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: k,
  state: b = "idle",
  disabled: w = !1,
  trailing: y,
  className: v,
  id: x,
  style: S,
  ref: N,
  ...H
}) {
  const { isPressed: M, pressProps: A } = Q({ onPress: m, onLongPress: p, disabled: w }), { hidden: P } = Re();
  if (lt(h, f), b === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: x, style: S, ref: N, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(ae, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
    ] });
  const C = [
    "mds-movement-row",
    "mds-object-row",
    M ? "mds-object-row--pressed" : "",
    w ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    o ? "mds-movement-row--cancelled" : "",
    /* §8 fix 2: the money rows' text column shrinks and the title clamps
       to two lines so the amount never drops below the name. */
    "mds-movement-row--money-text",
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the circle 28
       lead is the default (القرار 85 §3). */
    i !== void 0 ? "mds-movement-row--with-mark" : "",
    /* §6 (القرار 85 — البند 192): with the amounts hidden the circle
       keeps its SHAPE (filled/hollow) but rests gray — the meaning's
       color disappears with the amount itself. */
    P ? "mds-movement-row--amounts-hidden" : "",
    v
  ].filter(Boolean).join(" "), L = je(a, {
    direction: o ? void 0 : r,
    hidden: P,
    texts: xe()
  }).aria, $ = [
    ...o ? [l("movement.badgeCancelled"), `${l("movement.wasAmount")} ${L}`] : [
      s && !d ? l("movement.badgeUnsaved") : "",
      L
    ],
    e,
    n,
    !o && d ? d.label : "",
    u ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: N,
      id: x,
      style: S,
      type: "button",
      className: C,
      disabled: w,
      "aria-label": $,
      "data-ds-check": "movement-row",
      "data-ds-row": "",
      ...A,
      ...it({ id: x, landed: h, presence: g }),
      onAnimationEnd: kt(k),
      ...H,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. Money rows lead with the CIRCLE (القرار 85 §3: the
             circle is the only mark a money amount may carry); `mark`
             stays the A7 exception the host decides. */
          /* @__PURE__ */ t(Ee, { value: i })
        ) : (
          /* القرار 85 §3 (replacing C5's bare 20 arrow — decision 58's
             «سهم رمادي بلا حاوية» becomes «الدائرة بألوانها»): the
             movement circle at 28 (size.icon-movement) — money-in FILLED
             green for in, money-out HOLLOW petrol for out — never flipped
             in RTL (↙ in / ↗ out stay fixed), and a cancelled row's circle
             turns text-secondary with its amount (§2.1). */
          /* @__PURE__ */ t("span", { className: "mds-movement-row-icon", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Et, {}) : /* @__PURE__ */ t(It, {}) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong mds-clamp-2", children: e }),
          (n ?? "") || s || o || d ? (
            /* §5 (القرار 85): the badge is the LAST thing on the SECOND
               line — after the caption, dropping to its own line when it
               does not fit, never truncated. ONE badge per row: the
               problem badge (the `badge` slot) over the draft's waiting
               one; a cancelled row keeps «ملغاة» alone. */
            /* @__PURE__ */ c("span", { className: "mds-object-row-caption mds-type-caption", children: [
              typeof n == "string" ? be({ text: n }) : n,
              o ? /* @__PURE__ */ t(Ae, { tone: "neutral", label: l("movement.badgeCancelled") }) : !o && d ? /* @__PURE__ */ t(Ae, { tone: d.tone ?? "problem", label: d.label }) : s ? /* @__PURE__ */ t(Ae, { tone: "waiting", label: l("movement.badgeUnsaved") }) : null
            ] })
          ) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a, direction: r, muted: o }) }),
          typeof (y ?? u) == "string" || (y ?? u) ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof (y ?? u) == "string" ? be({ text: y ?? u }) : y ?? u }) : null
        ] })
      ]
    }
  );
}
const C2 = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function B2({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: o,
  onLongPress: d,
  landed: u,
  onLandedEnd: m,
  presence: p,
  onPresenceEnd: h,
  state: f = "idle",
  disabled: g = !1,
  className: k,
  id: b,
  style: w,
  ref: y,
  ...v
}) {
  const { isPressed: x, pressProps: S } = Q({ onPress: o, onLongPress: d, disabled: g }), { hidden: N } = Re();
  if (lt(u, m), f === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: b, style: w, ref: y, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(ae, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
    ] });
  const H = [
    "mds-transfer-row",
    "mds-object-row",
    x ? "mds-object-row--pressed" : "",
    g ? "mds-object-row--disabled" : "",
    /* §8 fix 2: the money rows' text column shrinks and the title clamps
       to two lines so the amount never drops below the route. */
    "mds-transfer-row--money-text",
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the circle 28
       lead is the default (القرار 85 §3). */
    i !== void 0 ? "mds-transfer-row--with-mark" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the transfer circle
       keeps its composite shape but rests gray like every meaning's
       color. */
    N ? "mds-transfer-row--amounts-hidden" : "",
    k
  ].filter(Boolean).join(" "), M = [
    je(r, { direction: "transfer", hidden: N, texts: xe() }).aria,
    l("sr.transferRoute", { from: e, to: n }),
    a,
    s ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: b,
      style: w,
      className: H,
      disabled: g,
      "aria-label": M,
      "data-ds-check": "transfer-row",
      "data-ds-row": "",
      ...S,
      ...it({ id: b, landed: u, presence: p }),
      onAnimationEnd: kt(h),
      ...v,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(Ee, { value: i })
        ) : (
          /* القرار 85 §3: the composite transfer circle at 28 — the filled
             brand-signal circle with the white Bold arrows on top, never
             flipped, on a white surface alone. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ur, {}) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            e,
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: l("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: r, direction: "transfer" }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: be({ text: s }) }) : null
        ] })
      ]
    }
  );
}
const T2 = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], w0 = {
  cash: lr,
  bank: gs,
  wallet: ks
};
function j2({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: o = "idle",
  landed: d,
  onLandedEnd: u,
  presence: m,
  onPresenceEnd: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const { hidden: w } = Re(), y = !w && (typeof a == "number" ? a < 0 : typeof a == "string" ? a.trim().startsWith("-") || a.trim().startsWith("−") : !1), v = o === "loading", x = w0[n], { isPressed: S, pressProps: N } = Q({ onPress: s, disabled: v });
  lt(d, u);
  const H = [
    e,
    l("fund.balanceWord"),
    i ? l("sr.fundHasDraft") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), M = [
    "mds-card-shell",
    "mds-fund-card",
    S ? "mds-card-shell--pressed" : "",
    v ? "mds-fund-card--loading" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: f,
      style: g,
      className: M,
      "aria-label": H,
      disabled: v,
      "data-ds-check": "fund-card",
      ...it({ id: f, landed: d, presence: m }),
      onAnimationEnd: kt(p),
      ...N,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(Ee, { size: "sm", children: /* @__PURE__ */ t(x, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          i ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: v ? /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t(ae, { variant: "hero" }),
          /* @__PURE__ */ t(ae, { variant: "caption" })
        ] }) : w ? /* @__PURE__ */ t(ye, { value: a, size: "lg" }) : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t(ye, { value: a, size: "lg" }),
          /* @__PURE__ */ c("span", { className: "mds-fund-card-last mds-type-caption", children: [
            r,
            y ? /* @__PURE__ */ t(Ae, { tone: "problem", label: l("money.badgeBelowZero") }) : null
          ] })
        ] }) })
      ]
    }
  );
}
const Z2 = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Da(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function N0({
  value: e,
  total: n,
  direction: a,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const { hidden: m } = Re(), p = m && r !== "loading", h = r === "loading", f = Da(e), g = Da(n), k = g !== null && g > 0 && f !== null && f >= 0, b = k ? Math.min(f, g) : 0, w = k ? g : 1, y = Math.round(b / w * 1e3) / 10, v = Math.max(w - b, 0), x = B(null), S = B(null);
  Ce(() => {
    const H = x.current, M = S.current;
    if (S.current = y, !H || M === null || M === y || M <= 0 || y <= 0) {
      H && H.removeAttribute("data-fill-anim");
      return;
    }
    H.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(M / y * 1e4) / 1e4)
    ), H.setAttribute("data-fill-anim", "from");
    const A = () => H.setAttribute("data-fill-anim", "settled"), P = requestAnimationFrame(() => requestAnimationFrame(A));
    return () => cancelAnimationFrame(P);
  });
  const N = [
    "mds-payment-progress",
    p ? "mds-payment-progress--hidden" : "",
    h ? "mds-payment-progress--loading" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: d,
      id: s,
      style: o,
      className: N,
      role: p || h ? void 0 : "progressbar",
      "aria-label": l("sr.debtProgress", {
        paid: je(e, { texts: xe() }).aria,
        total: je(n, { texts: xe() }).aria
      }),
      "aria-valuenow": p || h ? void 0 : y,
      "aria-valuemin": p || h ? void 0 : 0,
      "aria-valuemax": p || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...u,
      children: p ? /* @__PURE__ */ t("span", { className: "mds-payment-progress-hidden mds-type-caption", children: xe().hidden }) : /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: x,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          l("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: b / 1e3, direction: a }) }),
          " · ",
          l("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: v / 1e3, direction: a }) })
        ] })
      ] })
    }
  );
}
const L2 = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function $2({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: o,
  markTone: d,
  mark: u = !0,
  action: m,
  onPress: p,
  state: h = "idle",
  landed: f,
  onLandedEnd: g,
  presence: k,
  onPresenceEnd: b,
  className: w,
  id: y,
  style: v,
  ref: x,
  ...S
}) {
  const { hidden: N } = Re(), H = h === "loading", { isPressed: M, pressProps: A } = Q({ onPress: p, disabled: H });
  lt(f, g);
  const P = a === "owed-to-you" ? "forYou" : "againstYou", C = a === "owed-to-you" ? "in" : "out";
  if (H)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: y, style: v, ref: x, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(Ee, { children: /* @__PURE__ */ t(ae, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
    ] }) });
  const L = [
    e,
    je(n, { debt: P, texts: xe() }).aria,
    r,
    i !== void 0 && s !== void 0 ? l("sr.debtProgress", {
      paid: je(i, { texts: xe() }).aria,
      total: je(s, { texts: xe() }).aria
    }) : "",
    o === "overdue" ? l("debt.overdue") : "",
    o === "done" ? l("debt.settled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), $ = [
    "mds-card-shell",
    "mds-debt-card",
    M ? "mds-card-shell--pressed" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    N ? "mds-debt-card--amounts-hidden" : "",
    w
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: x,
      type: "button",
      id: y,
      style: v,
      className: $,
      "aria-label": L,
      "data-ds-check": "debt-card",
      ...it({ id: y, landed: f, presence: k }),
      onAnimationEnd: kt(b),
      ...A,
      ...S,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          u ? /* @__PURE__ */ t(Ee, { tone: d, value: e }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong mds-clamp-2", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? be({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ c("span", { className: "mds-type-amount-row mds-debt-card-value", children: [
              /* @__PURE__ */ t("span", { className: `mds-debt-card-circle mds-debt-card-circle--${C}`, "aria-hidden": "true", children: C === "in" ? /* @__PURE__ */ t(Et, {}) : /* @__PURE__ */ t(It, {}) }),
              /* @__PURE__ */ t(ye, { value: n, debt: P, direction: C })
            ] }),
            o === "overdue" ? /* @__PURE__ */ t(Ae, { tone: "waiting", label: l("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ t(Ae, { tone: "done", label: l("debt.settled") }) : null
          ] })
        ] }),
        !N && i !== void 0 && s !== void 0 && o !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(N0, { value: i, total: s, direction: C }) }) : null,
        o !== "done" && m ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const V2 = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function _a({
  label: e,
  counted: n,
  value: a,
  side: r,
  loading: i,
  compact: s,
  colRef: o
}) {
  return /* @__PURE__ */ c("span", { ref: o, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ c("span", { className: "mds-debt-summary-label mds-type-label", children: [
      /* @__PURE__ */ t("span", { className: `mds-debt-summary-circle mds-debt-summary-circle--${r === "forYou" ? "for-you" : "against-you"}`, "aria-hidden": "true", children: r === "forYou" ? /* @__PURE__ */ t(Et, { size: 24 }) : /* @__PURE__ */ t(It, { size: 24 }) }),
      e
    ] }),
    i ? /* @__PURE__ */ t(ae, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). §2.3: the total takes the
         circle's color through the unified direction. */
      /* @__PURE__ */ t(ye, { value: a, size: s ? "md" : "lg", direction: r === "forYou" ? "in" : "out" })
    ),
    i ? /* @__PURE__ */ t(ae, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function E2({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = a === "loading", { hidden: m } = Re(), [p, h] = T([!1, !1]), f = B([null, null]), g = B(null), k = B(""), b = B(0), w = B(() => {
  }), y = pe(() => {
    const S = g.current;
    if (!S || u) return;
    const H = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(S.clientWidth)}`, M = H !== k.current;
    if (k.current = H, M) {
      b.current = 0, h([!1, !1]), b.current < 4 && (b.current += 1, requestAnimationFrame(() => w.current()));
      return;
    }
    let A = !1;
    const P = [!1, !1];
    f.current.forEach((C, L) => {
      C && C.getBoundingClientRect().width > S.clientWidth + 1 && (P[L] = !0, A = !0);
    }), h((C) => {
      const L = [C[0] || P[0], C[1] || P[1]];
      return L[0] === C[0] && L[1] === C[1] ? C : L;
    }), A && b.current < 4 ? (b.current += 1, requestAnimationFrame(() => w.current())) : b.current = 0;
  }, [u]);
  Ce(() => {
    w.current = y;
  }, [y]), Ce(() => {
    if (y(), typeof MutationObserver > "u") return;
    const S = new MutationObserver(() => w.current());
    return S.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => S.disconnect();
  }, [y]);
  const v = [
    l("debt.forYou"),
    je(e.value, { texts: xe() }).aria,
    e.counted
  ].join(" "), x = [
    l("debt.againstYou"),
    je(n.value, { texts: xe() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (S) => {
        g.current = S, typeof o == "function" ? o(S) : o && typeof o == "object" && (o.current = S);
      },
      id: i,
      style: s,
      className: [
        "mds-debt-summary",
        u ? "mds-debt-summary--loading" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        m ? "mds-debt-summary--amounts-hidden" : "",
        r
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${v}. ${x}.`,
      "data-ds-check": "debt-summary",
      ...d,
      children: [
        /* @__PURE__ */ t(
          _a,
          {
            label: l("debt.forYou"),
            counted: e.counted,
            value: e.value,
            side: "forYou",
            loading: u,
            compact: p[0],
            colRef: (S) => {
              f.current[0] = S;
            }
          }
        ),
        /* @__PURE__ */ t(
          _a,
          {
            label: l("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            side: "againstYou",
            loading: u,
            compact: p[1],
            colRef: (S) => {
              f.current[1] = S;
            }
          }
        )
      ]
    }
  );
}
const I2 = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function A0(e) {
  return l(`badge.${e}`);
}
function R2({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: o = !1,
  action: d,
  onPress: u,
  state: m = "idle",
  landed: p,
  onLandedEnd: h,
  presence: f,
  onPresenceEnd: g,
  className: k,
  id: b,
  style: w,
  ref: y,
  ...v
}) {
  const x = m === "loading", S = x || o, { isPressed: N, pressProps: H } = Q({ onPress: u, disabled: S });
  if (lt(p, h), x)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: b, style: w, ref: y, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(Ee, { children: /* @__PURE__ */ t(ae, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(ae, { variant: "caption" }) })
    ] }) });
  const M = [
    e,
    n,
    a != null ? je(a, { texts: xe() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? A0(i) : "",
    o ? l("badge.cancelled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), A = [
    "mds-card-shell",
    "mds-order-card",
    N ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    k
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: b,
      style: w,
      className: A,
      "aria-label": M,
      "data-ds-check": "order-card",
      ...it({ id: b, landed: p, presence: f }),
      onAnimationEnd: kt(g),
      disabled: S || void 0,
      ...H,
      ...v,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(Ee, { value: e }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(fn, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? be({ text: r }) : r }),
          s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(Ae, { tone: i }) }) : null
        ] }) : null,
        !o && d ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const D2 = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function S0(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function P0(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? e - 1 : e;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function _2({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: o = "idle",
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const f = o === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", d].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ t(
              Pe,
              {
                label: l("manage.srPrevWeek"),
                onPress: s.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ t(Zt, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": s.monthSr ?? s.monthLabel,
                onClick: s.onMonthPress,
                children: be({ text: s.monthLabel })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: s.isCurrentWeek,
                onClick: s.onToday,
                children: l("manage.today")
              }
            ),
            /* @__PURE__ */ t(
              Pe,
              {
                label: l("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ t(nt, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((g) => {
          const k = S0(g.date);
          if (!k) return null;
          const b = P0(k.y, k.m, k.d), w = n === g.date, y = a === g.date, v = g.items ?? 0, x = l(`day.${b}`) ?? String(b), S = l(`month.${k.m}`) ?? String(k.m), N = [
            `${x} ${k.d} ${S}`,
            y ? l("sr.weekStripToday") : "",
            v > 0 ? l("sr.weekStripItems", { counted: v }) : ""
          ].filter(Boolean).join(l("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": w,
              "aria-label": N,
              className: [
                "mds-week-strip-day",
                w ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: f || void 0,
              onClick: () => i?.(g.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: x }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: k.d }),
                !f && v > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : v <= 3 ? Array.from({ length: v }, (H, M) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, M)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: v }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            g.date
          );
        })
      ]
    }
  );
}
const F2 = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function M0(e) {
  const n = `badge.${e}`;
  return l(n);
}
const wt = 64;
function H0(e) {
  return Gr({ h: e, m: 0 });
}
function O2({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = i === "loading", h = Array.from({ length: Math.max(0, a - n) }, (b, w) => n + w), f = (b) => (b / 60 - n) * wt;
  if (!p && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: l("agenda.emptyDay") });
  const g = [...e].sort((b, w) => b.hour * 60 + (b.startMinutes ?? 0) - (w.hour * 60 + (w.startMinutes ?? 0))), k = [];
  return g.forEach((b, w) => {
    const y = b.hour * 60 + (b.startMinutes ?? 0), v = b.minutes ? y + b.minutes : y, x = k.find((S) => y < S.end && v > S.start);
    x ? (x.items.push(w), x.end = Math.max(x.end, v)) : k.push({ start: y, end: v, items: [w] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: h.map((b) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: be({ text: H0(b) }) }, b)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": l("sr.timelineItems"),
            style: { height: h.length * wt },
            children: p ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: wt, insetInline: 0, height: wt * 1.5 }, children: /* @__PURE__ */ t(ae, { variant: "body" }) }) : /* @__PURE__ */ c(ne, { children: [
              k.map((b) => {
                const w = 100 / b.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: f(b.start),
                      height: Math.max(b.end - b.start, 0) * (wt / 60)
                    },
                    children: b.items.map((y, v) => {
                      const x = g[y], S = x.hour * 60 + (x.startMinutes ?? 0), N = x.minutes ? S + x.minutes : S, H = [
                        x.time,
                        x.label,
                        x.tone && x.tone !== "neutral" ? M0(x.tone) : ""
                      ].filter(Boolean).join(l("sr.listSeparator"));
                      return x.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${x.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: f(S) - f(b.start),
                            insetInlineStart: `${v * w}%`,
                            width: `calc(${w}% - ${v === 0 ? 0 : 4}px)`,
                            height: Math.max((N - S) * (wt / 60), 32)
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: x.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: x.time ? be({ text: x.time }) : null })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(S) - f(b.start),
                            insetInlineStart: `${v * w}%`,
                            maxWidth: `${w}%`
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip", children: [
                              x.time ? /* @__PURE__ */ t(ne, { children: be({ text: `${x.time} · ` }) }) : null,
                              x.label
                            ] })
                          ]
                        },
                        y
                      );
                    })
                  },
                  b.start
                );
              }),
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ t("div", { className: "mds-day-timeline-now", style: { top: f(r) }, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const q2 = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function z2({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  highlight: o,
  state: d = "idle",
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const g = d === "loading", k = e.filter((x) => x.rows.length > 0), b = B(null), [w, y] = T(!1);
  Ce(() => {
    const x = b.current;
    if (!x) return;
    const S = () => {
      const H = x.scrollHeight > x.clientHeight + 1;
      y((M) => M === H ? M : H);
    };
    if (S(), typeof ResizeObserver > "u") return;
    const N = new ResizeObserver(S);
    return N.observe(x), Array.from(x.children).forEach((H) => N.observe(H)), () => N.disconnect();
  }, [k.length, g]), X(() => {
    if (!r || !b.current) return;
    const x = b.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (b.current.scrollTop = x.offsetTop);
  }, [r]);
  const v = () => {
    !i || !b.current || b.current.scrollTop < b.current.clientHeight && i();
  };
  return g ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: m, style: p, ref: h, ...f, children: [0, 1].map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ae, { variant: "caption" }) }),
    /* @__PURE__ */ c(Ie, { children: [
      /* @__PURE__ */ t(dt, { label: "…", leading: /* @__PURE__ */ t(ae, { variant: "mark" }), value: /* @__PURE__ */ t(ae, { variant: "caption" }) }),
      /* @__PURE__ */ t(dt, { label: "…", leading: /* @__PURE__ */ t(ae, { variant: "mark" }), value: /* @__PURE__ */ t(ae, { variant: "caption" }) })
    ] })
  ] }, x)) }) : k.length === 0 ? /* @__PURE__ */ t(
    aa,
    {
      label: l("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(Vt, { size: 24 })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...f,
      children: [
        a,
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-agenda-list-scroll", w ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: b,
            onScroll: v,
            children: k.map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ c("span", { children: [
                typeof x.label == "string" && o && x.label.startsWith(o) ? /* @__PURE__ */ c(ne, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: o }),
                  be({ text: x.label.slice(o.length) })
                ] }) : be({ text: x.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  l("sr.listSeparator"),
                  x.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(Ie, { children: x.rows.map((S) => (
                /* المطابقة مع الصورة/أ6: الوقت في نهاية السطر الأول بنفس
                   صيغة ووزن صفوف التقويم — caption ثانوي لا قيمة مالية
                   (16/600 كان يقلب «ص 10:00» بعزل ltr على السطر كله
                   ويثقله) — وR3 يفصل أرقام الوقت في عزلها والصاد/الميم
                   خارجَيه، والشارة تحتها في سطر النهاية الثاني؛
                   layout="share" يبقي وقت السطر الأول فوق النص دائماً
                   (الوصف الطويل كان يُنزله سطراً — طلب 1192). */
                /* @__PURE__ */ t(
                  dt,
                  {
                    label: S.label,
                    caption: S.caption,
                    value: S.time ? /* @__PURE__ */ t("span", { className: "mds-agenda-list-time", children: be({ text: S.time }) }) : void 0,
                    layout: "share",
                    trailing: S.badge ?? (S.tone ? /* @__PURE__ */ t(Ae, { tone: S.tone }) : void 0),
                    onPress: S.onPress,
                    leading: s === !1 ? !1 : S.label
                  },
                  `${S.label}-${S.time}`
                )
              )) })
            ] }, x.label))
          }
        )
      ]
    }
  );
}
const W2 = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function U2({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const p = i === "loading", h = e.some((f) => f.slots.length > 0);
  return !p && !h ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: l("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...m,
      children: e.map((f) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: f.label }),
        p ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (g, k) => /* @__PURE__ */ t(ae, { variant: "caption" }, k)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((g) => {
          const k = f.disabled?.includes(g) ?? !1, b = n === g;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": b,
              "aria-label": k ? `${g} ${l("sr.slotUnavailable")}` : g,
              disabled: k,
              className: ["mds-slot-picker-slot", b ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(g),
              children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: g })
            },
            g
          );
        }) })
      ] }, f.label))
    }
  );
}
const Y2 = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], C0 = Math.max(
  we.track.fill,
  we.track["dot-delay"] + we.track.dot,
  we.track["text-delay"] + we.track.text
), B0 = we.duration.sm;
function Fa({
  items: e,
  current: n,
  fillFrom: a
}) {
  return /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((r, i) => {
    const s = i === n ? "current" : i < n ? "done" : "", o = i === n && r.tone === "problem";
    return /* @__PURE__ */ c(
      "div",
      {
        className: [
          "mds-status-track-step",
          s ? `mds-status-track-step--${s}` : "",
          o ? "mds-status-track-step--problem" : ""
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ c("span", { className: "mds-status-track-dot-row", children: [
            i < e.length - 1 ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-status-track-line",
                  i < n ? "mds-status-track-line--done" : ""
                ].filter(Boolean).join(" "),
                "data-ds-fill": a !== void 0 && i >= a && i < n ? "new" : void 0
              }
            ) : null,
            /* @__PURE__ */ t("span", { className: "mds-status-track-dot" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-status-track-label mds-type-micro", children: r.label })
        ]
      },
      `${r.label}-${i}`
    );
  }) });
}
function G2({
  items: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = Math.max(0, Math.min(n, e.length - 1)), u = e[d]?.label ?? "", m = [
    l("sr.statusTrackStages"),
    l("sr.statusTrackStep", { n: d + 1, m: e.length }),
    u
  ].join(l("sr.listSeparator")), [p, h] = T(null), [f, g] = T(null), k = e[d]?.tone, b = `${d}|${k ?? ""}|${e.map((y) => `${y.label}|${y.tone ?? ""}`).join("§")}`;
  if (p === null || p.sig !== b) {
    const y = (f?.key ?? 0) + 1, v = p !== null && d > p.value && k !== "problem" && k !== "neutral", x = p === null ? null : v ? { kind: "advance", from: p.value, key: y } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: p.value, items: p.items, key: y }
    );
    h({ sig: b, value: d, tone: k, items: e }), x !== null ? g(x) : f !== null && g(null);
  }
  return X(() => {
    if (!f) return;
    const y = f.kind === "advance" ? C0 : B0, v = window.setTimeout(() => g(null), y + 80);
    return () => window.clearTimeout(v);
  }, [f]), /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": m,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": f ? f.kind === "advance" ? "advancing" : "settling" : void 0,
      ...o,
      children: [
        f?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(Fa, { items: f.items, current: f.from }) }) : null,
        /* @__PURE__ */ t(
          Fa,
          {
            items: e,
            current: d,
            fillFrom: f?.kind === "advance" ? f.from : void 0
          }
        )
      ]
    }
  );
}
const X2 = ["early", "mid", "last", "problem"];
function Xt(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Oa(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function T0({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: o,
  whatsAppLabel: d,
  channels: u = "both",
  canCall: m = !0,
  placement: p = "inline",
  primaryChannel: h,
  status: f,
  disabled: g = !1,
  numberLine: k = "top",
  onBeforeOpen: b,
  className: w,
  id: y,
  style: v,
  ref: x,
  ...S
}) {
  const N = Xt(e), [H, M] = T(!1), [A, P] = T(!1), [C, L] = T(null), [$, Z] = T(null), [I, V] = T(!1), R = async () => {
    try {
      await navigator.clipboard.writeText(e.replace(/[^\d]/g, ""));
    } catch {
    }
    M(!0), window.setTimeout(() => M(!1), 2e3);
  };
  if (i)
    return /* @__PURE__ */ c(
      "div",
      {
        ref: x,
        id: y,
        style: v,
        className: ["mds-contact-bar", "mds-contact-bar--locked", w].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": l("contact.marketNote"),
        ...S,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null
        ]
      }
    );
  const J = $ ? Xt($) : N, j = C !== null, D = I ? { text: l("contact.numberError"), icon: null } : f ?? null, Y = (ie) => (fe) => {
    !b || $ || (fe.preventDefault(), L(ie), V(!1), b().then((ce) => {
      Z(ce), L(null);
      const re = ie === "call" ? `tel:${Xt(ce)}` : Oa(Xt(ce), o);
      window.open(re, ie === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      L(null), V(!0);
    }));
  }, O = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        h === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: m ? `tel:${J}` : void 0,
      role: m ? void 0 : "button",
      onClick: m ? Y("call") : (ie) => {
        ie.preventDefault(), P(!0);
      },
      "aria-disabled": g || j ? "true" : void 0,
      "aria-busy": C === "call" ? "true" : void 0,
      "aria-label": l("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(zs, { size: 20 }) }),
        l("contact.call")
      ]
    }
  ), G = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        h === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: Oa(J, o),
      target: "_blank",
      rel: "noreferrer",
      onClick: Y("whatsapp"),
      "aria-disabled": g || j ? "true" : void 0,
      "aria-busy": C === "whatsapp" ? "true" : void 0,
      "aria-label": l("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Us, { size: 20 }) }),
        d || l("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: y,
      style: v,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        u === "call" ? "mds-contact-bar--call-only" : "",
        p === "sticky" ? "mds-contact-bar--sticky" : "",
        w
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...S,
      children: [
        D ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            D.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: D.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: D.text })
          ] })
        ) : null,
        s && k === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: be({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: R,
              "aria-label": l("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: H ? /* @__PURE__ */ t(_e, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t(da, { size: 20, "aria-hidden": "true" })
            }
          ),
          H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: l("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: u === "call" ? O : h === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(ne, { children: [
            G,
            O
          ] })
        ) : h === "call" ? /* @__PURE__ */ c(ne, { children: [
          O,
          G
        ] }) : d ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(ne, { children: [
            G,
            O
          ] })
        ) : /* @__PURE__ */ c(ne, { children: [
          O,
          G
        ] }) }),
        s && k === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: $ ?? e }),
            /* @__PURE__ */ c(
              Ne,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": l("contact.copyNumber", { name: n }),
                onPress: R,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: H ? /* @__PURE__ */ t(_e, { size: 16 }) : /* @__PURE__ */ t(da, { size: 16 }) }),
                  l("contact.copyNumberAction")
                ]
              }
            ),
            H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: l("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null,
        A ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            Be,
            {
              label: l("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: l("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    Ne,
                    {
                      variant: "primary",
                      onPress: R,
                      children: l(H ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    Ne,
                    {
                      variant: "secondary",
                      onPress: () => P(!1),
                      children: l("contact.closeSheet")
                    }
                  )
                ] })
              ]
            }
          )
        ) : null
      ]
    }
  );
}
const K2 = ["plain", "market", "driver", "locked"], j0 = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Z0 = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Q2({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = l(j0[e]), m = a ?? (e === "waiting" ? l("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      role: "group",
      "aria-label": [u, m ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ t(Ae, { tone: Z0[e], label: u }),
        m ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: m }) : null,
        e === "rejected" ? /* @__PURE__ */ t(ra, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const J2 = ["waiting", "approved", "rejected"];
function L0(e) {
  return e.byRequest || e.amount === void 0 ? l("listing.priceOnRequest") : je(e.amount, { texts: xe() }).aria;
}
function ep({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  icon: o,
  unavailable: d = !1,
  locked: u = !1,
  onPress: m,
  state: p = "idle",
  aspect: h = "4:3",
  price: f,
  saved: g,
  onSave: k,
  verified: b = !1,
  tag: w,
  lines: y,
  stale: v = !1,
  notice: x,
  size: S = "md",
  flip: N = !1,
  onRemove: H,
  className: M,
  id: A,
  style: P,
  ref: C,
  ...L
}) {
  const $ = p === "loading", Z = p === "unavailable", I = p === "preview", V = S === "mini", R = g ?? !1, J = !!(f || w || x || g !== void 0 || k || b || y !== void 0 || v || V || Z || I), j = V && f && f.amount !== void 0 ? je(f.amount, { texts: xe() }) : null, { isPressed: D, pressProps: Y } = Q({
    onPress: () => m?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: $ || I
  });
  if ($ && !J)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: A, style: P, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(ae, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "caption" })
      ] })
    ] });
  if (J) {
    const G = [
      "mds-listing-card",
      "mds-listing-card--market",
      h === "square" || V ? "mds-listing-card--square" : "",
      V ? "mds-listing-card--mini" : "",
      N ? "mds-listing-card--flip" : "",
      Z ? "mds-listing-card--unavailable" : "",
      I ? "mds-listing-card--preview" : "",
      D ? "mds-listing-card--pressed" : "",
      M
    ].filter(Boolean).join(" ");
    if ($)
      return /* @__PURE__ */ c("div", { className: G, "aria-busy": "true", id: A, style: P, "data-ds-check": "listing-card", ...L, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(ae, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(ae, { variant: "body", className: "mds-listing-card-skeleton-1" }),
          /* @__PURE__ */ t(ae, { variant: "body", className: "mds-listing-card-skeleton-2" }),
          /* @__PURE__ */ t(ae, { variant: "caption", className: "mds-listing-card-skeleton-3" })
        ] })
      ] });
    const ie = [
      e,
      Z ? l("listing.unavailablePrice") : f ? L0(f) : "",
      ...Z ? [] : y ?? [],
      w && !Z ? w.fullLabel ?? w.label : "",
      b ? l("listing.verifiedWord") : ""
    ].filter(Boolean).join(l("sr.listSeparator")), fe = !I && !V && !Z && (k || R) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", R ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": R,
        "aria-label": l("listing.saveOf", { name: e }),
        onClick: (ce) => {
          ce.stopPropagation(), k?.();
        },
        onPointerDown: (ce) => ce.stopPropagation(),
        onPointerUp: (ce) => ce.stopPropagation(),
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(ca, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(ca, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: C,
        id: A,
        style: P,
        className: G,
        "data-ds-check": "listing-card",
        ...m && !I ? {
          role: "link",
          tabIndex: 0,
          "aria-label": ie
        } : {},
        ...Y,
        onKeyDown: (ce) => {
          ce.key === "Enter" && m && !I && (ce.preventDefault(), m?.());
        },
        ...L,
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ c("span", { className: ["mds-listing-card-figure", "mds-listing-card-figure--square"].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t($0, { image: s, categoryIcon: o }),
            b && !V ? /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", children: /* @__PURE__ */ t(Io, { size: 16, "aria-hidden": "true" }) }) : null,
            fe,
            (w || Z) && !I && !V ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              Ae,
              {
                tone: "neutral",
                label: Z ? l("listing.noLonger") : w.label,
                icon: Z ? /* @__PURE__ */ t(Co, { size: 14 }) : w.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
            w && !Z && !I && !V ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(Ae, { tone: "neutral", label: w.label, icon: w.icon }) }) : null,
            V ? (
              /* Mini: keeps its own anatomy — the one-line title FIRST,
                 then the prefix + digits island (R2 §2 is the GRID card;
                 the strip's mini rides the 75هـ.2+R2-D3 contract). */
              /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                /* @__PURE__ */ c("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                  f?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: f.prefix }) : null,
                  j ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price-amount mds-type-label-strong", children: [
                    /* @__PURE__ */ c("bdi", { className: "mds-listing-card-price-digits", dir: "ltr", children: [
                      j.sign,
                      j.int,
                      j.frac ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-frac", children: j.frac }) : null
                    ] }),
                    j.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit-mini", children: j.unit }) : null
                  ] }) : null
                ] })
              ] })
            ) : (
              /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
                 سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
              /* @__PURE__ */ c(ne, { children: [
                Z ? (
                  /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                     عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--unavailable mds-type-label", children: l("listing.unavailablePrice") })
                ) : f ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: f.byRequest || f.amount === void 0 ? (
                  /* «السعر عند التواصل» replaces the whole line. */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: l("listing.priceOnRequest") })
                ) : /* @__PURE__ */ c(ne, { children: [
                  f.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: f.prefix }) : null,
                  /* @__PURE__ */ t(Zn, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: f.amount, size: "md" }) }),
                  f.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: l("listing.perUnit", { unit: f.unit }) }) : null
                ] }) }) : null,
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                y?.length ? /* @__PURE__ */ t("span", { className: "mds-listing-card-meta mds-type-caption", children: y.map((ce, re) => /* @__PURE__ */ c("span", { className: "mds-listing-card-meta-part", children: [
                  `${re > 0 ? " · " : ""}`,
                  be({ text: ce })
                ] }, re)) }) : null,
                Z && H ? (
                  /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                     §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                     (R2 §2). */
                  /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: H, children: l("listing.remove") })
                ) : null
              ] })
            ),
            !V && !Z && v ? /* @__PURE__ */ c("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(ir, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              l("listing.staleHint")
            ] }) : null,
            !V && !Z && x ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(Ae, { tone: x.tone, label: x.label, icon: x.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const O = [
    e,
    d ? l("listing.unavailable") : u ? "" : n !== void 0 ? je(n, { texts: xe() }).aria : "",
    d || u || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: C,
      type: "button",
      id: A,
      style: P,
      className: [
        "mds-listing-card",
        D ? "mds-listing-card--pressed" : "",
        M
      ].filter(Boolean).join(" "),
      "aria-label": O,
      "data-ds-check": "listing-card",
      ...Y,
      ...L,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: s ? /* @__PURE__ */ t(
          "img",
          {
            className: [
              "mds-media-fill",
              /* small-image heuristic is the app's */
              ""
            ].filter(Boolean).join(" "),
            src: s,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ t(Qn, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          d ? /* @__PURE__ */ t(Ae, { tone: "neutral", label: l("listing.unavailable") }) : u ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.from") }) : null,
            /* @__PURE__ */ t(Zn, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(Ee, { value: i, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
function $0({ image: e, categoryIcon: n }) {
  const [a, r] = T(
    e ? "loading" : "failed"
  ), [i, s] = T(e);
  return i !== e && (s(e), r(e ? "loading" : "failed")), /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(Qn, { size: 24, className: "mds-listing-card-figure-empty" }) }),
    e && a !== "failed" ? /* @__PURE__ */ t(
      "img",
      {
        className: [
          "mds-listing-card-photo",
          a === "loaded" ? "mds-listing-card-photo--loaded" : ""
        ].filter(Boolean).join(" "),
        src: e,
        alt: "",
        "aria-hidden": "true",
        loading: "lazy",
        onLoad: () => r("loaded"),
        onError: () => r("failed")
      }
    ) : null
  ] });
}
const tp = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading",
  "market",
  "marketUnsaved",
  "marketSaved",
  "marketUnavailable",
  "marketPreview",
  "marketLoading",
  "marketStale",
  "marketByRequest",
  "mini"
], Xe = 1, Hn = 4, Kt = 1.5, V0 = 2, E0 = 8, Qt = (e, n, a) => Math.min(a, Math.max(n, e));
function np({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: o,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const f = B(null), g = Math.max(0, Math.min(n ?? 0, e.length - 1)), k = e.length <= 1, b = B(!1);
  X(() => {
    const v = f.current;
    if (!v) return;
    const x = v.children[g];
    if (x && typeof v.scrollTo == "function") {
      b.current = !0;
      const S = v.children[0].offsetLeft;
      v.scrollTo({ left: x.offsetLeft - S, behavior: "smooth" }), window.setTimeout(() => {
        b.current = !1;
      }, 420);
    }
  }, [g]);
  const w = () => {
    const v = f.current;
    if (!v || !a || b.current) return;
    const x = Math.round(Math.abs(v.scrollLeft) / Math.max(v.clientWidth, 1));
    x !== g && x >= 0 && x < e.length && a(x);
  }, y = (v) => {
    const x = e.length, S = ((g + v) % x + x) % x;
    a?.(S);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    I0,
    {
      items: e,
      current: g,
      onChange: a,
      onDismiss: o,
      className: d,
      id: u,
      style: m,
      ref: p,
      ...h
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      role: "region",
      "aria-roledescription": l("sr.galleryRegion"),
      className: [
        "mds-gallery",
        k ? "mds-gallery--single" : "",
        i ? "mds-gallery--bleed" : "",
        d
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...h,
      children: [
        s && (s.start || s.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ c("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: s.start }),
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: s.end })
          ] })
        ) : null,
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: f, onScroll: k ? void 0 : w, children: e.map((v, x) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": l("gallery.imageOf", { current: x + 1, total: e.length }) + (v.caption ? `${l("sr.listSeparator")}${v.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: v.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${v.value}-${x}`
        )) }),
        k ? null : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((v, x) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", x === g ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${v.value}-dot-${x}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(-1), children: l("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(1), children: l("gallery.next") })
        ] })
      ]
    }
  );
}
function I0({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const [m, p] = T(Xe), [h, f] = T({ x: 0, y: 0 }), [g, k] = T("loading"), [b, w] = T(0), [y, v] = T(!1), x = B(null), S = B(null), N = B(/* @__PURE__ */ new Map()), H = B(0), M = B(Xe), A = B(0), P = B(null);
  X(() => (S.current = document.activeElement, x.current?.focus(), () => {
    const j = S.current;
    j instanceof HTMLElement && j.focus();
  }), []);
  const C = (j) => {
    if (m !== Xe) return;
    const D = n + j;
    D >= 0 && D < e.length && (a?.(D), k("loading"));
  }, L = (j) => {
    p((D) => {
      const Y = Qt(D * j, Xe, Hn);
      return Y === Xe && f({ x: 0, y: 0 }), Y;
    });
  }, $ = () => {
    y || (v(!0), window.setTimeout(() => r?.(), 200));
  };
  X(() => {
    const j = (D) => {
      D.key === "Escape" ? (D.stopPropagation(), $()) : D.key === "+" || D.key === "=" ? L(Kt) : D.key === "-" ? L(1 / Kt) : D.key === "ArrowLeft" ? C(1) : D.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [m, n]);
  const Z = (j) => {
    if (N.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), N.current.size === 2) {
      const [D, Y] = Array.from(N.current.values());
      H.current = Math.hypot(D.x - Y.x, D.y - Y.y), M.current = m, P.current = null;
    } else
      P.current = { x: j.clientX, y: j.clientY, zoom: m, pan: h, t: performance.now() };
  }, I = (j) => {
    if (!N.current.has(j.pointerId)) return;
    if (N.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), N.current.size >= 2 && H.current > E0) {
      const [G, ie] = Array.from(N.current.values()), fe = Math.hypot(G.x - ie.x, G.y - ie.y);
      p(Qt(M.current * fe / H.current, Xe, Hn));
      return;
    }
    const D = P.current;
    if (!D) return;
    const Y = j.clientX - D.x, O = j.clientY - D.y;
    if (D.zoom > Xe) {
      const G = (D.zoom - 1) * 160, ie = (D.zoom - 1) * 120;
      f({ x: Qt(D.pan.x + Y, -G, G), y: Qt(D.pan.y + O, -ie, ie) });
      return;
    }
    Math.abs(O) > Math.abs(Y) && w(Math.max(0, O));
  }, V = (j) => {
    const D = N.current.delete(j.pointerId);
    if (N.current.size > 0) return;
    const Y = P.current;
    if (P.current = null, !D || !Y) return;
    const O = j.clientX - Y.x, G = j.clientY - Y.y;
    if (Y.zoom > Xe) return;
    if (Math.abs(G) > Math.abs(O)) {
      const fe = Math.max(1, performance.now() - Y.t), ce = G > 0 && G / fe >= 0.6;
      G > 0 && (G > 234 || ce) && $(), w(0);
      return;
    }
    if (Math.abs(O) > 40) {
      C(O > 0 ? 1 : -1);
      return;
    }
    const ie = performance.now();
    if (ie - A.current < 300) {
      const fe = m === Xe ? V0 : Xe;
      p(fe), f(fe === Xe ? { x: 0, y: 0 } : h), A.current = 0;
    } else
      A.current = ie;
  }, R = e[n], J = b > 0 ? `translateY(${b}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l("editor.photos"),
      className: [
        "mds-gallery-viewer",
        y ? "mds-gallery-viewer--closing" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(b / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: J },
            onPointerDown: Z,
            onPointerMove: I,
            onPointerUp: V,
            onPointerCancel: V,
            children: [
              g === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(pn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: l("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: R?.value,
                  alt: l("gallery.imageOf", { current: n + 1, total: e.length }) + (R?.caption ? `${l("sr.listSeparator")}${R.caption}` : ""),
                  style: { transform: `translate(${h.x}px, ${h.y}px) scale(${m})` },
                  onLoad: () => k("loaded"),
                  onError: () => k("failed")
                }
              ),
              g === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Pe, { label: l("gallery.close"), onPress: $, className: "mds-gallery-viewer-close", ref: x, children: /* @__PURE__ */ t(St, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            Pe,
            {
              label: l("gallery.zoomOut"),
              disabled: m <= Xe,
              onPress: () => L(1 / Kt),
              children: /* @__PURE__ */ t(no, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Pe,
            {
              label: l("gallery.zoomIn"),
              disabled: m >= Hn,
              onPress: () => L(Kt),
              children: /* @__PURE__ */ t(eo, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const ap = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function rp({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  return i ? /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: o,
      style: d,
      "aria-label": l("tier.tableName"),
      className: ["mds-price-tier-table-locked", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...m,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "table",
    {
      ref: u,
      id: o,
      style: d,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...m,
      children: [
        /* @__PURE__ */ t("caption", { children: l("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.unitPrice") })
        ] }) : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((p, h) => {
          const f = h === e.length - 1, g = r === h;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: g ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": g ? l("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: l("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: l("tier.fromQty", { n: p.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: p.price }) })
              ] }) : /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: l("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: p.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: f || p.to === void 0 ? l("tier.andAbove") : p.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: p.price }) })
              ] })
            },
            `${p.from}-${h}`
          );
        }) })
      ]
    }
  );
}
const ip = ["plain", "locked"];
function Cn(e) {
  return e === 1 ? l("supplier.oneOffer") : e === 2 ? l("supplier.twoOffers") : e >= 3 && e <= 10 ? l("supplier.offers", { n: e }) : l("supplier.offersMany", { n: e });
}
function sp({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: o,
  state: d = "idle",
  onPress: u,
  actionLabel: m,
  className: p,
  id: h,
  style: f,
  ref: g,
  ...k
}) {
  const b = d === "loading", { isPressed: w, pressProps: y } = Q({ onPress: u }), v = [
    e,
    r ? l("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Cn(a) : "",
    u && m ? m : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: h,
      style: f,
      "aria-label": v,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        b ? "mds-supplier-header--loading" : "",
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        u ? "mds-supplier-header--pressable" : "",
        w ? "mds-supplier-header--pressed" : "",
        p
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...u ? {
        role: "button",
        tabIndex: 0,
        "data-pressed": w || void 0,
        onKeyDown: (x) => {
          (x.key === "Enter" || x.key === " ") && (x.preventDefault(), u());
        },
        ...y
      } : {},
      ...k,
      children: b ? /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ t(Ee, { children: /* @__PURE__ */ t(ae, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(ae, { variant: "body" }),
          /* @__PURE__ */ t(ae, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(ne, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t(Ee, { value: e, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: l("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: be({
              text: [n, a !== void 0 ? Cn(a) : ""].filter(Boolean).join(` ${l("sr.listSeparator")} `)
            }) }) : null,
            o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
              o.label,
              /* @__PURE__ */ t(nt, { size: 16 })
            ] }) : null
          ] }),
          u && m ? (
            /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
             * والصف كله فوقهما زر واحد. */
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-action", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-supplier-header-action-label", children: m }),
              /* @__PURE__ */ t(nt, { size: 16 })
            ] })
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ne, { children: [
        /* @__PURE__ */ t(Ee, { value: e, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: be({
            text: [n, a !== void 0 ? Cn(a) : ""].filter(Boolean).join(` ${l("sr.listSeparator")} `)
          }) }) : null,
          o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
            o.label,
            /* @__PURE__ */ t(nt, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const op = ["plain", "approved", "loading"];
function lp({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: o,
  save: d,
  className: u,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [g, k] = T(n ?? -1), [b, w] = T(a ?? ""), [y, v] = T(!1), [x, S] = T(!1), [N, H] = T("idle"), M = i !== void 0 && g >= 0 && e[g] === i, A = () => {
    if (g < 0) {
      v(!0);
      return;
    }
    if (M && b.trim() === "") {
      S(!0);
      return;
    }
    if (r === "button") {
      o?.(g, b), H("saved");
      return;
    }
    o?.(g, b);
  };
  return /* @__PURE__ */ t(
    Be,
    {
      label: l("report.title"),
      onDismiss: s,
      className: u,
      id: m,
      style: p,
      ref: h,
      "data-ds-check": "report-sheet",
      ...f,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": l("report.title"),
            children: e.map((P, C) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": g === C,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  k(C), v(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: P }),
                  g === C ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20 }) }) : null
                ]
              },
              P
            ))
          }
        ),
        y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: l("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          kn,
          {
            label: l("report.details"),
            caption: x ? l("report.detailsRequired") : M ? void 0 : l("report.detailsOptional"),
            value: b,
            state: x ? "error" : void 0,
            onChange: (P) => {
              w(P), x && P.trim() !== "" && S(!1);
            }
          }
        ),
        d,
        /* @__PURE__ */ t(
          st,
          {
            label: l("report.send"),
            onPress: A,
            saveState: N,
            onSaveShown: r === "button" ? s : void 0
          }
        )
      ] })
    }
  );
}
const dp = ["idle", "chosen", "error"], R0 = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, D0 = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, qa = {
  draft: { tone: "neutral", icon: gl },
  inReview: { tone: "info", icon: kl },
  needsEdits: { tone: "waiting", icon: xl },
  rejected: { tone: "problem", icon: wl },
  published: { tone: "done", icon: Al },
  needsAvailability: { tone: "waiting", icon: Pl },
  hiddenUnconfirmed: { tone: "waiting", icon: Hl },
  paused: { tone: "neutral", icon: Bl },
  pausedByAdmin: { tone: "problem", icon: jl }
}, _0 = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function cp({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? _0.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const m = n ? a ?? "" : l(R0[e]), p = n ? qa[n].tone : D0[e], h = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      role: "status",
      "aria-label": [m, h ?? ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...u,
      children: [
        n ? /* @__PURE__ */ t(Ae, { tone: p, label: m, icon: (() => {
          const f = qa[n].icon;
          return /* @__PURE__ */ t(f, {});
        })() }) : /* @__PURE__ */ t(Ae, { tone: p, label: m }),
        h ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: h }) : null
      ]
    }
  );
}
const up = ["waiting", "done", "rejected"];
function mp({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  landed: s,
  onLandedEnd: o,
  presence: d,
  onPresenceEnd: u,
  onPress: m,
  disabled: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const w = [
    r ? l("sr.unread") : "",
    e,
    n,
    a ? l("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ t(
    dt,
    {
      label: e,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: l("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: m,
      disabled: p,
      landed: s,
      onLandedEnd: o,
      presence: d,
      onPresenceEnd: u,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", h].filter(Boolean).join(" "),
      id: f,
      style: g,
      ref: k,
      "data-ds-check": "review-queue-item",
      "aria-label": w,
      ...b
    }
  );
}
const hp = ["unread", "opened", "no-age"];
function pp({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const [h, f] = T(() => e.checks.map(() => !1)), [g, k] = T("review"), [b, w] = T([]), [y, v] = T(""), [x, S] = T(!1), N = ut(), H = h.length > 0 && h.every(Boolean), M = () => {
    s?.("approve", { reasons: [], text: "" });
  }, A = () => {
    if (b.length === 0 && !y.trim()) {
      S(!0);
      return;
    }
    S(!1), s?.("reject", { reasons: b, text: y });
  };
  return /* @__PURE__ */ t(
    Be,
    {
      label: l("decision.title"),
      onDismiss: r,
      className: o,
      id: d,
      style: u,
      ref: m,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Br, { label: l("decision.before"), children: /* @__PURE__ */ t(Ie, { children: e.checks.map((P, C) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[C] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((L) => L.map(($, Z) => Z === C ? !$ : $));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              h[C] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        H ? null : /* @__PURE__ */ t("span", { id: N, className: "mds-decision-card-reason mds-type-caption", children: l("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          st,
          {
            label: l("review.approve"),
            onPress: M,
            disabled: !H,
            loading: a === "sending",
            describedBy: H ? void 0 : N,
            caption: l("review.reject"),
            onRetry: () => {
              i?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Zr,
          {
            label: l("review.reject"),
            leading: e.reasons.map((P) => ({ value: P, label: P })),
            value: b,
            onChange: (P) => {
              w(P), S(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          kn,
          {
            label: l("decision.reason"),
            caption: l(x ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: x ? "error" : "idle",
            onChange: (P) => {
              v(P), P.trim() && S(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            label: l("review.sendRejection"),
            onPress: A,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const fp = ["fresh", "all-checked", "reject", "reject-error"];
function gp({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: o,
  onRetry: d,
  onChange: u,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...g
}) {
  const [k, b] = T("review"), [w, y] = T([]), [v, x] = T(""), [S, N] = T(!1), H = () => {
    u?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (w.length === 0 && !v.trim()) {
      N(!0);
      return;
    }
    N(!1), u?.("reject", { reasons: w, text: v });
  };
  return /* @__PURE__ */ t(
    Be,
    {
      label: l("driver.title"),
      onDismiss: o,
      className: m,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...g,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: k === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(Ee, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(Ie, { children: r }) : null,
        /* @__PURE__ */ t(
          st,
          {
            label: l("driverReview.approve"),
            onPress: H,
            loading: s === "sending",
            caption: l("driverReview.reject"),
            onRetry: () => {
              d?.(), b("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Zr,
          {
            label: l("review.reject"),
            leading: e.reasons.map((A) => ({ value: A, label: A })),
            value: w,
            onChange: (A) => {
              y(A), N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          kn,
          {
            label: l("decision.reason"),
            caption: l(S ? "review.writeReason" : "decision.reasonOptional"),
            value: v,
            state: S ? "error" : "idle",
            onChange: (A) => {
              x(A), A.trim() && N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            label: l("review.sendRejection"),
            onPress: M,
            loading: s === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const bp = ["review", "reject"];
function kp({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = Bt(a, Fr.reports), f = a >= 3 ? /* @__PURE__ */ t(Ae, { tone: "waiting" }) : null, g = [e, `${l("report.reasonPrefix")}${n}`, h].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ t(
    dt,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: h }),
      trailing: f,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", o].filter(Boolean).join(" "),
      id: d,
      style: u,
      ref: m,
      "data-ds-check": "report-item",
      "aria-label": g,
      ...p
    }
  );
}
const vp = ["one", "two", "three"];
function F0({
  label: e,
  caption: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = (n ?? "") !== "", u = [
    "mds-ask-context-chip",
    d ? "mds-ask-context-chip--caption" : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: u,
      "data-ds-check": "ask-context-chip",
      "aria-label": d ? void 0 : l("ask.contextPrefix", { context: e }),
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-context-chip-line", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-ask-context-chip-text",
                d ? "mds-type-label-strong" : "mds-type-label"
              ].join(" "),
              children: e
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caret", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: d ? 16 : 14 }) })
        ] }),
        d ? /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caption", children: n }) : null
      ]
    }
  );
}
const xp = ["idle"];
function O0({ ref: e }) {
  const [n, a] = T(!1);
  return X(() => {
    const r = window.setTimeout(() => a(!0), Le("motion.brand.think.caption-after"));
    return () => window.clearTimeout(r);
  }, []), /* @__PURE__ */ c(
    "span",
    {
      ref: e,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": l("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t($t, { size: 24 }) }),
        n ? /* @__PURE__ */ t("span", { className: "mds-ask-thinking-late mds-type-caption", children: l("ask.thinkingStill") }) : null
      ]
    }
  );
}
const yp = ["idle"], q0 = 224;
function wp({
  label: e,
  caption: n,
  value: a,
  state: r = "idle",
  busy: i = !1,
  empty: s = !1,
  welcome: o,
  suggestions: d,
  placeholder: u,
  inputMode: m = "text",
  onModeChange: p,
  recording: h,
  capture: f,
  transcript: g,
  onRecordingChange: k,
  onSuggestion: b,
  onHistory: w,
  onStop: y,
  children: v,
  onChange: x,
  onSend: S,
  onDismiss: N,
  onClosed: H,
  className: M,
  id: A,
  style: P,
  ref: C,
  ...L
}) {
  const [$, Z] = T(a ?? ""), [I, V] = T(""), R = m === "amount", [J, j] = T(R), [D, Y] = T(R);
  R !== D && (Y(R), j(R));
  const O = B(!1), G = B(null), ie = () => {
    const z = G.current;
    if (!z || z.scrollWidth <= z.clientWidth + 1) return;
    const ve = Ze.layout["scroll-peek-min"], De = Ze.layout["chip-gap"], $e = z.getBoundingClientRect(), et = getComputedStyle(z).direction === "rtl", Ft = [...z.querySelectorAll(":scope > .mds-ask-suggestion")].map((Ue) => Ue.getBoundingClientRect()), vt = Ft.filter((Ue) => et ? Ue.left < $e.left - 1 && Ue.right > $e.left : Ue.right > $e.right + 1 && Ue.left < $e.right)[0];
    if (vt) {
      const Ue = et ? vt.right - $e.left : $e.right - vt.left;
      if (Ue >= ve - 0.5) return;
      const xt = Math.ceil(ve - Ue), Ot = () => {
        z.scrollLeft = z.scrollLeft + (et ? -xt : xt);
      };
      Ot(), requestAnimationFrame(() => requestAnimationFrame(Ot));
    } else {
      const Ue = Ft.filter((qt) => qt.left >= $e.left && qt.right <= $e.right), xt = Ue[Ue.length - 1], Ot = xt ? et ? xt.left - $e.left : $e.right - xt.right : 0, ia = Math.ceil(Math.min(ve + Ot, ve + De));
      z.scrollLeft = z.scrollLeft + (et ? -ia : ia);
    }
  };
  Ce(ie, [d]), X(() => {
    const z = G.current;
    if (!z || typeof ResizeObserver > "u") return;
    const ve = new ResizeObserver(() => requestAnimationFrame(ie));
    ve.observe(z);
    for (const $e of z.querySelectorAll(":scope > .mds-ask-suggestion"))
      ve.observe($e);
    const De = document.fonts;
    return De && De.ready.then(() => ie()), () => ve.disconnect();
  }, []);
  const fe = B(a ?? ""), ce = B(null), [re, ke] = T(!1), ge = B(null), Se = B(null), Me = nr(), he = Me.keyboardHeight > 0 ? Me.keyboardHeight : 0, W = B(!0), me = B({ y: 0, active: !1 }), ue = B(null);
  Ce(() => {
    const z = ue.current, ve = ge.current?.closest(".mds-ask-panel") ?? null;
    if (!z || !ve) return;
    const De = () => {
      ve.style.setProperty("--mds-ask-writing-size", `${z.offsetHeight + he}px`);
    };
    if (De(), typeof ResizeObserver > "u") return;
    const $e = new ResizeObserver(De);
    return $e.observe(z), () => $e.disconnect();
  }, [he]);
  const [ee, F] = T(!1);
  X(() => {
    F(!!ge.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const se = gn() || ee, [le, q] = T(!1), E = () => {
    const z = ge.current;
    if (!z) return;
    const ve = z.scrollHeight - z.scrollTop - z.clientHeight;
    q(ve > Le("layout.ask-scroll-jump-after"));
  }, U = () => E(), K = () => {
    const z = ge.current;
    if (!z) return;
    const ve = Math.max(0, z.scrollHeight - z.clientHeight);
    typeof z.scrollTo == "function" ? z.scrollTo({ top: ve, behavior: se ? "auto" : "smooth" }) : z.scrollTop = ve;
  };
  X(() => {
    const z = a ?? "";
    z !== fe.current && (fe.current = z, Z(z));
  }, [a]), X(() => {
    h || ce.current?.focus();
  }, []);
  const _ = (z) => {
    fe.current = z, Z(z), x?.(z);
  }, te = B(null), de = (z, ve) => {
    ke(z), k?.(z, ve), !z && ve === "ended" && requestAnimationFrame(() => te.current?.focus());
  }, oe = (z) => {
    V((ve) => z === "backspace" ? ve.slice(0, -1) : z === "." ? ve.includes(".") ? ve : ve === "" ? "0." : `${ve}.` : Ct(ve + z));
  }, He = R && Number(I) > 0, Fe = () => {
    if (!He || r === "offline") return;
    const z = je(I, { texts: xe() });
    S?.(z.display), V(""), j(!1);
  }, qe = je(I === "" ? null : I, { texts: xe() }), ze = I === "" ? "" : `${qe.int}${qe.frac}`;
  Ce(() => {
    const z = ge.current;
    if (!z) return;
    const ve = z.querySelectorAll(".mds-ask-user-message"), De = ve.length > 0 ? ve[ve.length - 1] : null;
    if (!De || De === Se.current) return;
    Se.current = De;
    const $e = De.getBoundingClientRect().top - z.getBoundingClientRect().top + z.scrollTop - z.clientTop, et = getComputedStyle(De).translate, Ft = et && et !== "none" && parseFloat(et.split(/\s+/)[1] ?? et.split(/\s+/)[0]) || 0, vt = Math.max(0, Math.min($e - Ft, z.scrollHeight - z.clientHeight));
    typeof z.scrollTo == "function" ? z.scrollTo({ top: vt, behavior: se ? "auto" : "smooth" }) : z.scrollTop = vt;
  }), Ce(() => {
    const z = ge.current;
    if (!z || he <= 0 || !W.current) return;
    const ve = Math.max(0, z.scrollHeight - z.clientHeight);
    z.scrollTop >= ve - 1 || (typeof z.scrollTo == "function" ? z.scrollTo({ top: ve, behavior: "auto" }) : z.scrollTop = ve);
  }, [he]), Ce(() => {
    const z = ge.current;
    z && (W.current = z.scrollTop + z.clientHeight >= z.scrollHeight - 1, E());
  });
  const We = (z) => {
    z.pointerType === "touch" && (me.current = { y: z.clientY, active: !0 }), !z.target.closest(
      'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'
    ) && z.preventDefault();
  }, Je = (z) => {
    if (!me.current.active || z.pointerType !== "touch") return;
    z.clientY - me.current.y >= Le("motion.gesture.overdrag-max") && (me.current.active = !1, document.activeElement === ce.current && ce.current?.blur());
  }, at = () => {
    me.current.active = !1;
  }, mt = () => {
    !$.trim() || r === "offline" || (S?.($), Z(""), fe.current = "", x?.(""));
  };
  return /* @__PURE__ */ t(
    Be,
    {
      label: l("ask.title"),
      className: ["mds-ask-panel-sheet--screen", M].filter(Boolean).join(" "),
      hideClose: !0,
      onDismiss: N,
      onClosed: H,
      id: A,
      style: P,
      ref: C,
      "data-ds-check": "ask-panel",
      ...L,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-header-lead", children: /* @__PURE__ */ t(F0, { label: e, caption: n }) }),
          /* @__PURE__ */ c("div", { className: "mds-ask-panel-header-trail", children: [
            w ? /* @__PURE__ */ t(Pe, { label: l("ask.historyTitle"), onPress: w, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(Jn, { size: 20 }) }) : null,
            /* @__PURE__ */ t(Pe, { label: l("ask.close"), onPress: N, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(St, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ c(
          "div",
          {
            ref: ge,
            onPointerDown: We,
            onPointerMove: Je,
            onPointerUp: at,
            onPointerCancel: at,
            onScroll: U,
            className: [
              "mds-ask-panel-conversation",
              /* R4-9 (العين الجديدة): the empty conversation distributes its
               * welcome — never a bottom-glued first impression. */
              s ? "mds-ask-panel-conversation--empty" : ""
            ].filter(Boolean).join(" "),
            children: [
              r === "offline" ? /* @__PURE__ */ t(Tr, { tone: "offline", label: l("ask.offline") }) : null,
              s && o !== void 0 ? /* @__PURE__ */ c("div", { className: "mds-ask-panel-welcome", "data-ds-exempt": "", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-ask-panel-welcome-mark",
                    "aria-hidden": "true",
                    style: {
                      /* البند 198: الوحدة داخل الرمز نفسه — القيمة «Npx» لا
                       * عددًا مجردًا، فيسقط حامل ‏1px من ملف CSS (قيمة الرمز
                       * نفسها لم تتغير قيد أنملة). */
                      "--mds-ask-landing-unit": `${Le("motion.brand.assemble.offset") * q0 / Le("size.ask-landing-symbol")}px`
                    },
                    children: /* @__PURE__ */ t($t, { size: Le("size.ask-landing-symbol") })
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-welcome-text mds-type-title-screen", children: o })
              ] }) : null,
              v,
              i ? /* @__PURE__ */ t("div", { className: "mds-ask-panel-reserve", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: ue,
            className: "mds-ask-panel-writing",
            style: he > 0 ? { marginBlockEnd: `${he}px` } : void 0,
            children: [
              d && d.length && !re ? (
                /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
                   الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
                   ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
                   40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
                   وأيقونة 16 بلون text-secondary، ونص type.label بلون
                   text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-suggestions", role: "group", "aria-label": l("ask.suggestions"), ref: G, children: d.slice(0, 6).map((z) => {
                  const ve = typeof z == "string" ? z : z.text, De = typeof z == "object" && z.icon === "calendar" ? /* @__PURE__ */ t(Vt, { size: 16 }) : typeof z == "object" && z.icon === "chart" ? /* @__PURE__ */ t(Qs, { size: 16 }) : typeof z == "object" && z.icon === "debt" ? /* @__PURE__ */ t(ys, { size: 16 }) : typeof z == "object" && z.icon === "fund-cash" ? /* @__PURE__ */ t(lr, { size: 16 }) : typeof z == "object" && z.icon === "note" ? /* @__PURE__ */ t(oo, { size: 16 }) : null;
                  return /* @__PURE__ */ c(
                    "button",
                    {
                      type: "button",
                      className: "mds-ask-suggestion",
                      onClick: () => b?.(ve),
                      children: [
                        De ? /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-icon", "aria-hidden": "true", children: De }) : null,
                        /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: ve })
                      ]
                    },
                    ve
                  );
                }) })
              ) : null,
              /* @__PURE__ */ t("div", { className: "mds-ask-panel-box", "data-ask-recording": re || void 0, children: R ? (
                /* §4.2 (decision 84): the amount is written in the composer's
                 * own box — the number in type.number-lg, the unit at the end
                 * in text-secondary, the ds AmountKeypad under the box
                 * (pre-0.20.0 item 2: OUR pad, not the phone's — it opens
                 * WITH the amount question itself; the field's touch re-opens
                 * it when closed, and the keyboard focus opens it too). While
                 * the amount is empty the mic STAYS with the keyboard beside
                 * it (treatment 1): the voice fills the amount FOR REVIEW and
                 * never sends; the keyboard press returns to normal writing
                 * through onModeChange. Zero is never sent — the send button
                 * appears only when the parsed amount is > 0. */
                /* @__PURE__ */ c(ne, { children: [
                  /* @__PURE__ */ c("div", { className: "mds-ask-panel-amount", children: [
                    /* @__PURE__ */ t(
                      "input",
                      {
                        className: "mds-ask-panel-amount-input mds-number-lg",
                        inputMode: "none",
                        readOnly: !0,
                        "aria-label": l("ask.amountEntry"),
                        placeholder: l("ask.amountPlaceholder"),
                        value: ze,
                        onPointerDown: () => {
                          O.current = !0, j((z) => !z);
                        },
                        onFocus: () => {
                          O.current || j(!0);
                        },
                        onClick: () => {
                          O.current = !1;
                        },
                        onBlur: () => {
                          O.current = !1;
                        }
                      }
                    ),
                    /* @__PURE__ */ t("span", { className: "mds-ask-panel-amount-unit", children: xe().unit })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: re || h ? /* @__PURE__ */ t(
                    Wt,
                    {
                      presentation: "inline",
                      value: "",
                      recording: h,
                      capture: f,
                      transcript: g,
                      onChange: (z) => V(Ct(z)),
                      onRecordingChange: de,
                      disabled: r === "offline"
                    }
                  ) : He ? /* @__PURE__ */ t(
                    Pe,
                    {
                      ref: te,
                      label: l("ask.send"),
                      onPress: Fe,
                      disabled: r === "offline",
                      className: "mds-ask-panel-send",
                      children: /* @__PURE__ */ t(la, { size: 24 })
                    }
                  ) : /* @__PURE__ */ c(ne, { children: [
                    /* @__PURE__ */ t(
                      Wt,
                      {
                        presentation: "inline",
                        value: "",
                        transcript: g,
                        onChange: (z) => V(Ct(z)),
                        onRecordingChange: de,
                        disabled: r === "offline"
                      }
                    ),
                    /* @__PURE__ */ t(
                      Pe,
                      {
                        label: l("ask.backToWriting"),
                        onPress: () => p?.("text"),
                        disabled: r === "offline",
                        className: "mds-ask-panel-keyboard",
                        children: /* @__PURE__ */ t(Wl, { size: 24 })
                      }
                    )
                  ] }) })
                ] })
              ) : /* @__PURE__ */ c(ne, { children: [
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    ref: ce,
                    className: "mds-ask-panel-field mds-type-body",
                    "aria-label": l("ask.askMicro"),
                    placeholder: u ?? l("ask.fieldPlaceholder"),
                    value: $,
                    enterKeyHint: "send",
                    rows: 1,
                    onChange: (z) => _(z.target.value)
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: re || h ? /* @__PURE__ */ t(
                  Wt,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: _,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    onRecordingChange: de
                  }
                ) : i && y ? /* @__PURE__ */ t(
                  Pe,
                  {
                    label: l("ask.stopAnswer"),
                    onPress: y,
                    className: "mds-ask-panel-stop",
                    children: /* @__PURE__ */ t(Rs, { size: 24 })
                  }
                ) : $.trim() === "" ? /* @__PURE__ */ t(
                  Wt,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: _,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    onRecordingChange: de
                  }
                ) : /* @__PURE__ */ t(
                  Pe,
                  {
                    ref: te,
                    label: l("ask.send"),
                    onPress: mt,
                    disabled: r === "offline",
                    className: "mds-ask-panel-send",
                    children: /* @__PURE__ */ t(la, { size: 24 })
                  }
                ) })
              ] }) }),
              R && J ? (
                /* §4.2: the decimal keypad under the box — the field's own
                 * press opens it (never by itself); the keys land in the raw
                 * amount and the pad reads it back for its impossible keys. */
                /* @__PURE__ */ t(
                  gr,
                  {
                    value: I,
                    onChange: oe,
                    disabled: r === "offline",
                    className: "mds-ask-panel-keypad"
                  }
                )
              ) : null
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-ask-panel-fade", "aria-hidden": "true" }),
        le ? /* @__PURE__ */ t(Pe, { label: l("ask.jumpLatest"), onPress: K, className: "mds-ask-panel-jump", children: /* @__PURE__ */ t(ot, { size: 20 }) }) : null
      ] })
    }
  );
}
const Np = ["first-open", "conversation", "offline"];
function Ap({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${l("ask.you")} ${e}`,
      "data-ds-check": "ask-user-message",
      ...u,
      children: [
        /* @__PURE__ */ t(ra, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(dr, { size: 16 }) }) : null,
          e
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: l("ask.notSent") }),
          /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: l("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const Sp = ["sent", "voice", "error"];
function Pp({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  actions: i,
  onRetry: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const h = ut();
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: u,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, o].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...p,
      children: [
        n === "loading" ? /* @__PURE__ */ t(O0, {}) : /* @__PURE__ */ c(ne, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t($t, { size: 16 }) }) }),
          /* @__PURE__ */ t("span", { id: h, className: "mds-ask-answer-body", children: e }),
          n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-ask-answer-error-text mds-type-caption", children: l("ask.incomplete") }),
            /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: s, children: l("ask.retry") })
          ] }) : null
        ] }),
        n === "idle" && i && i.length ? /* @__PURE__ */ t("div", { className: "mds-ask-actions", role: "group", "aria-label": l("ask.actions"), children: i.map((f, g) => /* @__PURE__ */ t(
          Pe,
          {
            label: f.label,
            onPress: f.onPress,
            className: "mds-ask-action",
            children: f.icon
          },
          `${f.label}-${g}`
        )) }) : null,
        n !== "loading" && a && a.length ? /* @__PURE__ */ t("div", { className: "mds-ask-suggestions", role: "group", "aria-label": l("ask.suggestions"), children: a.slice(0, 4).map((f) => {
          const g = typeof f == "string" ? f : f.text;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-ask-suggestion",
              onClick: () => r?.(g),
              children: /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: g })
            },
            g
          );
        }) }) : null
      ]
    }
  );
}
const Mp = ["idle", "loading", "error"], za = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;
function Wa(e) {
  return e.split(za).map(
    (a, r) => za.test(a) ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: a }, r) : /* @__PURE__ */ t(Wn, { children: a }, r)
  );
}
function Hp({
  label: e,
  value: n,
  direction: a,
  items: r,
  trailing: i,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  const [p, h] = T(!1);
  return r ? /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ c(
      "div",
      {
        ref: u,
        id: o,
        style: d,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-ask-computed-row", children: [
            /* @__PURE__ */ c(
              "bdi",
              {
                className: [
                  "mds-ask-computed-value",
                  "mds-type-number-lg",
                  a !== void 0 ? `mds-ask-computed-value--${a}` : ""
                ].filter(Boolean).join(" "),
                dir: "ltr",
                children: [
                  n,
                  i ? ` ${i}` : ""
                ]
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-ask-computed-link mds-type-label",
                "aria-label": l("sr.howCalculated", { label: e }),
                onClick: () => h(!0),
                children: l("ask.howCalculated")
              }
            )
          ] }),
          r.caption ? /* @__PURE__ */ t("p", { className: "mds-ask-computed-context mds-type-caption", children: Wa(r.caption) }) : null
        ]
      }
    ),
    p ? /* @__PURE__ */ t(Be, { label: l("ask.numberSource"), onDismiss: () => h(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: Wa(r.caption) }),
      /* @__PURE__ */ t(Ie, { children: r.rows })
    ] }) }) : null
  ] }) : null;
}
const Cp = ["idle", "source-open"];
function Bp({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const { isPressed: m, pressProps: p } = Q({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? l("manage.gonePair", { label: e, gone: l("ask.gone") }) : e,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        m ? "mds-ask-nav-result--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...p,
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: l("ask.gone") }) : null
      ]
    }
  );
}
const Tp = ["live", "gone"];
function jp({
  tone: e = "neutral",
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-ask-limit", `mds-ask-limit--${e}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${l("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(or, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const Zp = ["permission", "data"];
function z0({
  label: e,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  return /* @__PURE__ */ t(
    Pe,
    {
      ref: o,
      id: i,
      style: s,
      label: l("sr.askAbout", { label: e }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...d,
      children: /* @__PURE__ */ t($t, { size: 16 })
    }
  );
}
const Lp = ["idle"], W0 = Le("motion.response-max-ms"), U0 = ["saved", "cancelled", "undone", "held", "expired"], Y0 = 4, G0 = 5;
function X0({ state: e }) {
  return /* @__PURE__ */ t("span", { className: e === "saved" ? "mds-ask-draft-mark mds-ask-draft-mark--done" : "mds-ask-draft-mark", "aria-hidden": "true", children: e === "cancelled" ? /* @__PURE__ */ t(St, { size: 24 }) : e === "undone" ? /* @__PURE__ */ t(Jn, { size: 24 }) : e === "held" ? /* @__PURE__ */ t(fn, { size: 20 }) : e === "expired" ? /* @__PURE__ */ t(Xn, { size: 20 }) : /* @__PURE__ */ t(cr, { size: 24 }) });
}
function $p({
  title: e,
  icon: n,
  value: a,
  direction: r,
  rows: i,
  items: s,
  state: o = "pending",
  irreversible: d = !1,
  actionLabel: u,
  note: m,
  onChange: p,
  onPress: h,
  onEdit: f,
  onCancel: g,
  onUndo: k,
  className: b,
  id: w,
  style: y,
  ref: v,
  ...x
}) {
  const [S, N] = T(!1), H = B(0), M = B(a), [A, P] = T(0);
  X(() => {
    M.current !== a && (M.current = a, P((he) => he + 1));
  }, [a]);
  const C = U0.includes(o), L = s ?? i ?? [], $ = (i ?? []).find((he) => he.state === "missing"), Z = (s ?? []).find((he) => he.state === "missing"), I = !!($ ?? Z), V = (s ?? []).some((he) => he.state === "saved"), R = (s ?? []).some((he) => he.state === "failed"), J = o === "sending", j = !!(s && V && R);
  let D;
  o === "sending" ? D = l("askDraft.saving") : o === "editing" ? D = l("askDraft.done") : o === "unknown" ? D = l("askDraft.verify") : j ? D = l("askDraft.retryRest") : o === "failed" ? D = l("ask.retry") : I ? D = l("askDraft.completeMissing") : s ? D = l("askDraft.confirmAll").replace("{count}", String(s.length)) : d ? D = u ?? l("askDraft.confirm") : D = l("askDraft.confirm");
  const Y = () => {
    if (J) return;
    const he = Date.now();
    if (!(he - H.current < W0)) {
      if (H.current = he, I) {
        ($ ?? Z)?.onPress?.();
        return;
      }
      if (d && o !== "saved") {
        N(!0);
        return;
      }
      h?.();
    }
  }, O = (() => {
    if (j)
      return { tone: "problem", label: l("askDraft.badgeUnsaved") };
    if (d && o === "pending")
      return { tone: "waiting", label: l("askDraft.badgeNotDone") };
    switch (o) {
      case "pending":
      case "sending":
      case "offline":
        return I ? { tone: "waiting", label: l("askDraft.badgeMissing") } : { tone: "waiting", label: l("askDraft.badgeUnsaved") };
      case "editing":
        return { tone: "info", label: l("askDraft.badgeEditing") };
      case "failed":
        return { tone: "problem", label: l("askDraft.badgeUnsaved") };
      case "unknown":
        return { tone: "waiting", label: l("askDraft.badgeUnknown") };
      case "saved":
      case "cancelled":
      case "undone":
      case "held":
      case "expired":
        return;
    }
  })(), G = (() => {
    if (m !== void 0)
      return o === "saved" ? `${l("askDraft.receiptSaved")} · ${m}` : m;
    switch (o) {
      case "saved":
        return l("askDraft.receiptSaved");
      case "cancelled":
        return l("askDraft.receiptCancelled");
      case "undone":
        return l("askDraft.receiptUndone");
      case "held":
        return l("askDraft.receiptHeld");
      case "expired":
        return l("askDraft.receiptExpired");
      default:
        return "";
    }
  })(), ie = A > 0 ? "mds-ask-draft-value--flash" : "", fe = () => a === void 0 ? null : typeof a == "number" ? o === "editing" ? /* @__PURE__ */ t("div", { className: "mds-ask-draft-value-field", children: /* @__PURE__ */ t(
    fr,
    {
      label: e,
      value: String(a),
      onChange: p,
      disabled: J
    }
  ) }) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--amount", ie].filter(Boolean).join(" "), children: /* @__PURE__ */ t(ye, { value: a, size: "hero", direction: r, muted: o === "cancelled" || o === "undone" || o === "expired" }) }, A) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section", ie].filter(Boolean).join(" "), children: a }, A), ce = [];
  let re = 0, ke = 0;
  for (const he of L) {
    const W = he.state === "missing" || he.state === "uncertain";
    W || re < (s ? G0 : Y0) ? (ce.push(he), W || (re += 1)) : ke += 1;
  }
  const ge = l(s ? "askDraft.allThings" : "askDraft.allDetails").replace("{count}", String(ke)), Se = [
    "mds-ask-draft-card",
    `mds-ask-draft-card--${o}`,
    d ? "mds-ask-draft-card--irreversible" : "",
    C ? "mds-ask-draft-card--receipt" : "",
    b
  ].filter(Boolean).join(" ");
  if (C) {
    const he = o === "saved" ? k ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: k, disabled: J, children: l("askDraft.undo") }) : null : o === "held" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: l("askDraft.open") }) : o === "expired" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: l("askDraft.prepare") }) : null;
    return /* @__PURE__ */ t(
      "section",
      {
        ref: v,
        id: w,
        style: y,
        className: Se,
        "data-ds-check": "ask-draft-card",
        ...x,
        children: /* @__PURE__ */ c("div", { className: "mds-ask-draft-receipt", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-receipt-body", onClick: () => {
            H.current = Date.now(), h?.();
          }, children: [
            /* @__PURE__ */ t(X0, { state: o }),
            /* @__PURE__ */ c("span", { className: "mds-ask-draft-receipt-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-title mds-type-body-strong", children: e }),
              a !== void 0 ? typeof a == "number" ? (
                /* §2.6 (القرار 85): الإيصال يأخذ لونه — والمطفأة الرمادية
                 * للإيصالات الميتة وحدها (أُلغي/تراجعت/قديم — §5.3). */
                /* @__PURE__ */ t(
                  ye,
                  {
                    value: a,
                    size: "md",
                    direction: r,
                    muted: o === "cancelled" || o === "undone" || o === "expired"
                  }
                )
              ) : /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-value mds-type-body-strong", children: a }) : null,
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-note mds-type-caption", children: G })
            ] })
          ] }),
          he
        ] })
      }
    );
  }
  const Me = (he) => he.map((W, me) => {
    const ue = s !== void 0, ee = W.state === "missing", F = W.state === "uncertain", se = W.state, le = [
      "mds-ask-draft-row",
      ue ? "mds-ask-draft-row--item" : "",
      ee ? "mds-ask-draft-row--missing" : "",
      F ? "mds-ask-draft-row--uncertain" : "",
      se === "saved" ? "mds-ask-draft-row--saved" : "",
      se === "failed" ? "mds-ask-draft-row--failed" : ""
    ].filter(Boolean).join(" "), q = /* @__PURE__ */ c(ne, { children: [
      ue && W.icon ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-icon", "aria-hidden": "true", children: W.icon }) : null,
      /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-words", children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: W.label }),
        ue && W.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-caption mds-type-caption", children: W.caption }) : null,
        F && W.value ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-uncertain-note", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: W.value }),
          /* @__PURE__ */ c("span", { className: "mds-ask-draft-confirm-note mds-type-caption", children: [
            l("askDraft.confirmIt"),
            /* @__PURE__ */ t(nt, { size: 16 })
          ] })
        ] }) : null
      ] }),
      ee ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-missing-note mds-type-body-strong", children: [
        l("askDraft.choose"),
        /* @__PURE__ */ t(nt, { size: 16 })
      ] }) : se === "saved" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption", children: [
        /* @__PURE__ */ t(Gn, { size: 14 }),
        l("askDraft.badgeSaved")
      ] }) : se === "failed" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption", children: [
        /* @__PURE__ */ t(Lt, { size: 14 }),
        l("askDraft.badgeUnsaved")
      ] }) : !F && W.value ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: W.value }) : null
    ] });
    return !J && (W.onPress !== void 0 || ee) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: le,
        onClick: () => W.onPress?.(),
        disabled: J,
        children: q
      },
      `${W.label}-${me}`
    ) : /* @__PURE__ */ t("div", { className: le, role: "row", children: q }, `${W.label}-${me}`);
  });
  return /* @__PURE__ */ c(
    "section",
    {
      ref: v,
      id: w,
      style: y,
      className: Se,
      "data-ds-check": "ask-draft-card",
      "aria-busy": o === "sending" || void 0,
      ...x,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-draft-body", "data-ds-presence": "entering", children: [
          /* @__PURE__ */ c("header", { className: "mds-ask-draft-header", children: [
            n ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-header-icon", "aria-hidden": "true", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-ask-draft-title mds-type-label-strong", children: e }),
            O ? /* @__PURE__ */ t(Ae, { tone: O.tone, label: O.label }) : null
          ] }),
          fe(),
          d ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-warning mds-type-body", children: [
            /* @__PURE__ */ t(pn, { size: 24 }),
            l("askDraft.warningIrreversible")
          ] }) : null,
          o === "failed" ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-problem mds-type-body", children: [
            /* @__PURE__ */ t(Lt, { size: 14 }),
            l("askDraft.failedLine")
          ] }) : null,
          o === "unknown" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: l("askDraft.unknownLine") }) : null,
          o === "offline" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: l("askDraft.offlineLine") }) : null,
          L.length ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-rows", children: [
            Me(ce),
            ke > 0 ? /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-row mds-ask-draft-row--all", onClick: () => h?.(), disabled: J, children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: ge }),
              /* @__PURE__ */ t(nt, { size: 16 })
            ] }) : null
          ] }) : null,
          /* @__PURE__ */ c("div", { className: "mds-ask-draft-actions", children: [
            /* @__PURE__ */ t(
              Ne,
              {
                variant: d ? "danger" : "primary",
                size: "md",
                onPress: Y,
                loading: o === "sending",
                disabled: o === "offline" || J,
                className: "mds-ask-draft-primary",
                children: D
              }
            ),
            o === "editing" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: g, className: "mds-ask-draft-back", children: l("askDraft.undoEdit") }) : o !== "sending" && o !== "unknown" ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-secondaries", children: [
              !d && f ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: f, disabled: o === "offline", children: l("askDraft.edit") }) : null,
              g ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: g, disabled: o === "offline", children: l(d ? "askDraft.back" : "askDraft.cancel") }) : null
            ] }) : null
          ] })
        ] }, o === "editing" ? "editing" : "view"),
        d && S ? /* @__PURE__ */ t(
          xn,
          {
            label: u ?? l("askDraft.confirm"),
            caption: l("askDraft.warningIrreversible"),
            value: u ?? l("askDraft.confirm"),
            onPress: () => {
              N(!1), h?.();
            },
            onDismiss: () => N(!1)
          }
        ) : null
      ]
    }
  );
}
const Vp = [
  "pending",
  "editing",
  "sending",
  "saved",
  "failed",
  "unknown",
  "offline",
  "cancelled",
  "undone",
  "held",
  "expired"
], K0 = 16, Q0 = 2, J0 = 5;
function e1(e) {
  return e.slice(0, J0).map((n) => typeof n == "string" ? { label: n } : n);
}
function Ep({
  options: e,
  onPress: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = e1(e), [u, m] = T(null), p = d.every((g) => !g.caption && g.label.length <= K0), h = (g, k) => {
    u === null && (m(g), n(k));
  }, f = [
    "mds-ask-replies",
    p ? "mds-ask-replies--short" : "mds-ask-replies--long",
    u !== null ? "mds-ask-replies--chosen" : "",
    a
  ].filter(Boolean).join(" ");
  return d.length < Q0 ? null : /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: f,
      role: "group",
      "aria-label": l("askReplies.group"),
      "data-ds-check": "ask-replies",
      ...o,
      children: d.map((g, k) => {
        const b = u === k, y = [
          "mds-ask-reply",
          b ? "mds-ask-reply--picked" : "",
          u !== null && !b ? "mds-ask-reply--gone" : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: y,
            onClick: () => h(k, g.label),
            disabled: u !== null,
            children: /* @__PURE__ */ c("span", { className: "mds-ask-reply-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-reply-label mds-type-body-strong", children: g.label }),
              !p && g.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-reply-caption mds-type-caption", children: g.caption }) : null
            ] })
          },
          g.label
        );
      })
    }
  );
}
const Ip = ["short", "long", "pressed"];
function Rp({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: o,
  style: d,
  ref: u,
  ...m
}) {
  return /* @__PURE__ */ c(
    Ie,
    {
      ref: u,
      id: o,
      style: d,
      className: ["mds-chart-card", `mds-chart-card--${a}`, s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...m,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? be({ text: e }) : e }),
          r ? /* @__PURE__ */ t(z0, { label: i ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(ae, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: l("chart.empty") }) : n })
      ]
    }
  );
}
const Dp = ["idle", "loading", "empty"];
function Ua(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function _p({
  items: e,
  latest: n,
  hidden: a = !1,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = B(null), [m, p] = T(null), [h, f] = T("all"), g = B(() => {
  }), k = e.map((A) => A.value), b = Math.min(0, ...k), w = Math.max(0, ...k), y = Math.max(w - b, 1), v = b < 0 ? `${(w - 0) / y * 100}%` : "100%", x = b < 0, S = typeof n == "number" && n >= 0 && n < e.length ? n : e.length - 1, N = e.some((A) => A.incomplete);
  Ce(() => {
    const A = u.current;
    if (!A || e.length < 2 || A.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const $ = u.current;
      if (!$) return;
      const I = $.querySelectorAll(".mds-chart-bars-label")[0], V = I?.querySelector(".mds-chart-bars-label-text");
      if (!I || !V) return;
      const R = I.parentElement;
      R && f(V.scrollWidth > R.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const L = new MutationObserver(C);
    return L.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => L.disconnect();
  }, [e]);
  const H = (A) => {
    g.current();
    const P = u.current;
    if (!P) return;
    const C = P.getBoundingClientRect(), L = (A - C.left) / C.width, $ = Math.min(e.length - 1, Math.max(0, Math.floor(L * e.length)));
    p($);
  }, M = e.map(
    (A) => [A.label, a ? "" : String(A.value), A.incomplete ? l("chart.incompleteSr") : ""].filter(Boolean).join(l("sr.listSeparator"))
  ).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-chart-bars", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": M,
      "data-ds-check": "chart-bars",
      ...d,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: u,
            className: "mds-chart-bars-plot",
            onPointerDown: (A) => {
              A.currentTarget.setPointerCapture?.(A.pointerId), H(A.clientX);
            },
            onPointerMove: (A) => {
              m !== null && H(A.clientX);
            },
            onPointerUp: () => p(null),
            onPointerCancel: () => p(null),
            children: [
              x ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-area", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: v } }) }) : null,
              e.map((A, P) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === P || void 0, children: [
                A.value < 0 ? (
                  /* §8.2: the negative bar hangs FROM the zero line downward —
                     its zone starts at the zero line (insetBlockStart =
                     zeroOffset) and spans to the plot bottom; the bar grows
                     from the zone's top (transform-origin: top). The zone is
                     the full slot, so barHeight's % resolves against the slot
                     and the proportions match the positive bars.
                     خ4: العمود السالب الناقص حدّ بلا تعبئة كما الموجب — */
                  /* @__PURE__ */ t("span", { className: "mds-chart-bars-barzone", children: /* @__PURE__ */ t(
                    "span",
                    {
                      className: [
                        "mds-chart-bars-bar",
                        "mds-chart-bars-bar--negative",
                        P === S ? "mds-chart-bars-bar--latest-negative" : "",
                        A.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: Ua(A.value, b, w), insetBlockStart: v }
                    }
                  ) })
                ) : (
                  /* §8.2: positive bars stand ON the zero line when negatives
                     exist — the zone's bottom edge sits at (100% − zeroOffset)
                     from the slot bottom, i.e. exactly at the zero line. The
                     old code passed zeroOffset itself, which lifted the bars
                     (73%) above the line (27%) by the whole positive area. */
                  /* @__PURE__ */ t("span", { className: "mds-chart-bars-barzone", children: /* @__PURE__ */ t(
                    "span",
                    {
                      className: [
                        "mds-chart-bars-bar",
                        P === S ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        A.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: Ua(A.value, b, w),
                        insetBlockEnd: x ? `calc(100% - ${v})` : "0%"
                      }
                    }
                  ) })
                ),
                m === P && !a ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-badge", children: [
                  A.shortLabel ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge-label", children: A.label }) : null,
                  /* @__PURE__ */ t(ye, { value: Math.abs(A.value), direction: A.value < 0 ? "loss" : "in", size: "md" })
                ] }) : null,
                A.value < 0 && !a && e.length <= 6 ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value",
                    style: { insetBlockEnd: `calc(100% - ${v} + var(--mds-space-4))` },
                    children: /* @__PURE__ */ t(ye, { value: Math.abs(A.value), direction: "loss", size: "md" })
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: h === "ends" && P !== 0 && P !== S ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: be({ text: A.shortLabel ?? A.label }) }) })
              ] }, A.label))
            ]
          }
        ),
        N ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: l("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const Fp = ["positive", "negative", "incomplete"], t1 = 5;
function Op({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const u = e.slice(0, t1), m = e.length - u.length, p = Math.max(...e.map((f) => f.value), 1), h = e.map((f) => [f.label, n ? "" : String(f.value)].filter(Boolean).join(l("sr.listSeparator"))).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-ranked",
      ...d,
      children: [
        u.map((f, g) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: be({ text: f.label }) }),
            n ? null : /* @__PURE__ */ t("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: f.value, direction: f.direction }) })
          ] }),
          f.caption ? /* @__PURE__ */ t("span", { className: "mds-chart-ranked-caption mds-type-caption", children: f.caption }) : null,
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                g === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(f.value / p * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, f.label)),
        m > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: l("chart.all") }) : null
      ]
    }
  );
}
const qp = ["plain", "captions"], Mt = 320, Jt = 160, _n = Ze.size["dot-signal"] / 2, n1 = Ze.border["signal-line"], Nt = _n + n1;
function zp({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = B(null), [u, m] = T(null);
  if (e.length < 12) return null;
  const p = e.map((M) => M.value), h = e.length, f = Math.min(...p), g = Math.max(...p), k = Math.max(g - f, 1), b = (M) => Mt - Nt - M / (h - 1) * (Mt - 2 * Nt), w = (M) => Nt + (1 - (M - f) / k) * (Jt - 2 * Nt), y = e.map((M, A) => `${b(A).toFixed(2)},${w(M.value).toFixed(2)}`).join(" "), v = `M ${b(h - 1).toFixed(2)},${(Jt - Nt).toFixed(2)} L ${e.map((M, A) => `${b(A).toFixed(2)},${w(M.value).toFixed(2)}`).join(" L ")} L ${b(0).toFixed(2)},${(Jt - Nt).toFixed(2)} Z`, x = Math.round((h - 1) / 2), S = (h > 7 ? [h - 1, x, 0] : [h - 1, h - 1 - Math.round((h - 1) / 3), h - 1 - Math.round(2 * (h - 1) / 3), 0]).filter((M) => M >= 0 && M < h).filter((M, A, P) => P.indexOf(M) === A), N = (M) => {
    const A = d.current;
    if (!A) return;
    const P = A.getBoundingClientRect(), C = 1 - (M - P.left) / P.width, L = Math.min(h - 1, Math.max(0, Math.round(C * (h - 1))));
    m(L);
  }, H = [e[h - 1].label, String(e[h - 1].value), "…", e[0].label, String(e[0].value)].join(l("manage.arrowSr"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": H,
      "data-ds-check": "chart-line",
      ...o,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: d,
          className: "mds-chart-line-plot",
          onPointerDown: (M) => {
            M.currentTarget.setPointerCapture?.(M.pointerId), N(M.clientX);
          },
          onPointerMove: (M) => {
            u !== null && N(M.clientX);
          },
          onPointerUp: () => m(null),
          onPointerCancel: () => m(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${Mt} ${Jt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: v }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: b(h - 1), cy: w(p[h - 1]), r: _n }),
              u !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: b(u), cy: w(p[u]), r: _n }) : null
            ] }),
            u !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${b(u) / Mt * 100}%` }, children: /* @__PURE__ */ t(ye, { value: p[u], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: S.map((M) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  M === 0 ? "mds-chart-line-label--start" : "",
                  M === h - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: M === 0 ? { insetInlineStart: "0" } : M === h - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${b(M) / Mt * 100}%` },
                children: be({ text: e[M].label })
              },
              M
            )) })
          ]
        }
      )
    }
  );
}
const Wp = ["year", "scrub"], a1 = 4;
function Up({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = e.slice(0, a1), u = Math.max(d.reduce((p, h) => p + h.value, 0), 1), m = d.map((p) => `${p.label} ${p.percent}%`).join(l("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": m,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: d.map((p, h) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${h + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / u * 100).toFixed(2)}%` }
          },
          p.label
        )) }),
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-legend", children: d.map((p) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${d.indexOf(p) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: be({ text: p.label }) }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ t(ye, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const Yp = ["idle", "hidden"];
function Gp({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = B(null), [u, m] = T(null), p = e.flatMap((b) => [b.value, b.previous]), h = Math.max(...p, 1), f = e.length - 1, g = (b) => {
    const w = d.current;
    if (!w) return;
    const y = w.getBoundingClientRect(), v = (b - y.left) / y.width, x = Math.min(e.length - 1, Math.max(0, Math.floor(v * e.length)));
    m(x);
  }, k = e.map((b) => l("manage.compareSlot", {
    label: b.label,
    current: l("chart.thisWeek"),
    value: String(b.value),
    previous: l("chart.lastWeek"),
    prev: String(b.previous)
  })).join(l("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": k,
      "data-ds-check": "chart-compare",
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: l("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: l("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: d,
            className: "mds-chart-compare-plot",
            onPointerDown: (b) => {
              b.currentTarget.setPointerCapture?.(b.pointerId), g(b.clientX);
            },
            onPointerMove: (b) => {
              u !== null && g(b.clientX);
            },
            onPointerUp: () => m(null),
            onPointerCancel: () => m(null),
            children: e.map((b, w) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      w === f ? "mds-chart-compare-bar--latest" : "",
                      u === w ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(b.value / h).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(b.previous / h).toFixed(3)})` }
                  }
                )
              ] }),
              u === w && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(ye, { value: b.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: b.label }) })
            ] }, b.label))
          }
        )
      ]
    }
  );
}
const Xp = ["idle", "scrub"], r1 = "https://www.google.com/maps/search/?api=1&query=", i1 = "https://www.google.com/maps/search/?api=1&query=";
function Fn(e) {
  return typeof e == "string" ? { title: e } : e;
}
function At(e) {
  return e ? Fn(e).title : "";
}
function s1(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${i1}${n},${a}`;
  }
  return `${r1}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function o1({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: o,
  className: d,
  id: u,
  style: m,
  ref: p,
  ...h
}) {
  const f = Fn(n), g = a ? Fn(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: u,
        style: m,
        className: ["mds-route-line", "mds-route-line--fullday", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-fullday-label mds-type-body", children: o || l("route.fullDay") })
        ]
      }
    );
  if (e === "provinces")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: p,
        id: u,
        style: m,
        className: ["mds-route-line", "mds-route-line--provinces", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: /* @__PURE__ */ c("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-from mds-one-line", children: At(n) }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-to mds-one-line", children: At(a) })
        ] })
      }
    );
  if (e === "compact")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: u,
        style: m,
        className: ["mds-route-line", "mds-route-line--compact", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: At(n) }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: At(a) })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: `${l("route.srFrom")} ${At(n)} ${l("route.srTo")} ${At(a)}` })
        ]
      }
    );
  const k = i === "problem", b = r === "carrying" || r === "delivered", w = r === "delivered", y = r === "before" ? "mds-route-line-dot--ring-draft" : k ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", v = l("common.comma"), x = [
    `${l("route.srFrom")} ${f.title}${f.address ? `${v} ${f.address}` : ""}`,
    g ? `${l("route.srTo")} ${g.title}${g.address ? `${v} ${g.address}` : ""}` : "",
    l(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(v), S = (N, H) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: N.title }),
    N.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: N.address }) : null,
    N.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: N.contactLabel }) : null,
    N.contact && N.phone && N.name ? /* @__PURE__ */ t(T0, { value: N.phone, label: N.name, ...N.contact }) : null,
    s && (N.mapQuery || N.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: s1(N),
        target: "_blank",
        rel: "noopener noreferrer",
        children: l("route.openMaps", { area: N.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: u,
      style: m,
      className: ["mds-route-line", "mds-route-line--full", d].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...h,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: x }),
        /* @__PURE__ */ c("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ c("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  b ? "mds-route-line-dot--filled" : "mds-route-line-dot--ring"
                ].filter(Boolean).join(" ")
              }
            ),
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-track",
                  b ? "mds-route-line-track--active" : ""
                ].filter(Boolean).join(" ")
              }
            ),
            g ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  w ? "mds-route-line-dot--filled" : y
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-route-line-stops", children: [
            S(f, !1),
            g ? S(g, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const Ht = 96, l1 = 0.5, Bn = /* @__PURE__ */ new Set();
function Kp({
  label: e,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  statusAtEnd: s = !1,
  statusInline: o = !1,
  labelLines: d = 1,
  leading: u,
  meta: m,
  more: p,
  extraStatus: h,
  trailing: f,
  action: g,
  swipeAction: k,
  onPress: b,
  className: w,
  id: y,
  style: v,
  ref: x,
  ...S
}) {
  const { isPressed: N, pressProps: H } = Q({ onPress: () => b?.(), disabled: !1 }), [M, A] = T(0), [P, C] = T(!1), L = B(() => C(!1));
  X(() => {
    const O = () => C(!1);
    return L.current = O, Bn.add(O), () => {
      Bn.delete(O);
    };
  }, []);
  const $ = B(null), Z = B(null), I = B(!1), V = (O) => {
    k && ($.current = O.clientX, Z.current = O.clientY, I.current = !1);
  }, R = (O) => {
    if ($.current === null || Z.current === null) return;
    const G = $.current - O.clientX, ie = O.clientY - Z.current;
    if (!I.current && Math.abs(G) > 8 && Math.abs(G) >= 1.5 * Math.abs(ie)) {
      I.current = !0;
      try {
        O.currentTarget.setPointerCapture?.(O.pointerId);
      } catch {
      }
    }
    I.current && A(Math.max(0, Math.min(Ht, (P ? Ht : 0) + G)));
  }, J = (O) => {
    if (!I.current) {
      $.current = null;
      return;
    }
    I.current = !1, $.current = null;
    const G = M >= Ht * l1;
    if (G && !P)
      for (const ie of Bn)
        ie !== L.current && ie();
    C(G), A(0);
  }, j = [
    r ? l("order.attentionSr") : "",
    e,
    i?.label,
    a ? `${a.from} ${l("order.routeArrow")} ${a.to}` : "",
    n.map(c1).filter(Boolean).join(" · ")
  ].filter(Boolean).join(l("manage.arrowSr")), D = P ? Ht : M, Y = g || p ? /* @__PURE__ */ c(
    "span",
    {
      className: "mds-order-row-action-wrap",
      onClick: (O) => O.stopPropagation(),
      onPointerDown: (O) => O.stopPropagation(),
      onPointerUp: (O) => O.stopPropagation(),
      onPointerCancel: (O) => O.stopPropagation(),
      children: [
        g ? /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            size: "sm",
            className: "mds-order-row-action",
            "aria-label": l("manage.actionPair", { action: g.label, name: e }),
            onPress: g.onPress,
            children: g.label
          }
        ) : null,
        p ? (
          /* MARKET 2.1.9: the «⋯» options at the action line's END —
              the row is its 48 zone as the sm button's own note
              above (the same documented exemption). */
          /* @__PURE__ */ t(
            Ne,
            {
              variant: "text",
              "data-ds-exempt": "",
              size: "sm",
              className: "mds-order-row-more",
              "aria-label": l("manage.morePair", { action: p.label, name: e }),
              onPress: p.onPress,
              children: /* @__PURE__ */ t(Kn, { size: 20 })
            }
          )
        ) : null
      ]
    }
  ) : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: y,
      style: v,
      className: [
        "mds-order-row",
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        u ? "mds-order-row--cover" : "",
        /* هـ.4: الشارة في نهاية الصف، والعنوان بسطرين — خيارا سوق
           «إعلاناتي» (الافتراض كما كان بلا الصنفين). */
        s ? "mds-order-row--status-end" : "",
        /* R2 §5: الشارة داخل سطر السعر — صفوف «إعلاناتي» المجمّعة. */
        o ? "mds-order-row--status-inline" : "",
        /* أ6 (MICRO-ORDERS-CALENDAR): مع عمود النهاية الحر (وقت الطلب
           في سطر العنوان والشارة تحته) يقتسم النصُّ السطرَ الأول
           معه بدل إسقاطه تحت النص: الطلب 1192 كان وقته ينزل سطراً
           تحت النص (سلوك C2.2 للزر — والعمود الحر ليس زراً). */
        f ? "mds-order-row--trailing" : "",
        d === 2 ? "mds-order-row--label-2" : "",
        N ? "mds-order-row--pressed" : "",
        w
      ].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      "data-ds-row": "",
      ...S,
      children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${D}px)` },
            onPointerDown: (O) => {
              V(O), H.onPointerDown(O);
            },
            onPointerMove: (O) => {
              R(O), H.onPointerMove(O);
            },
            onPointerUp: (O) => {
              J(), H.onPointerUp(O);
            },
            onPointerCancel: (O) => {
              J(), H.onPointerCancel(O);
            },
            children: [
              u ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: u }) : null,
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }),
                  s || o ? null : i ? /* @__PURE__ */ t(Ae, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  s || o ? null : h ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(Ae, { tone: h.tone, label: h.label, icon: h.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ t(o1, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ c(
                  "span",
                  {
                    className: [
                      "mds-order-row-caption",
                      /* R2 §5: سطر السعر بخط label في وضع الشارة الداخلية
                         («StatusBadge · price») لا caption. */
                      o ? "mds-type-label" : "mds-type-caption"
                    ].join(" "),
                    children: [
                      o && i ? /* @__PURE__ */ t(Ae, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                      o && h ? /* @__PURE__ */ t(Ae, { tone: h.tone, label: h.label, icon: h.icon }) : null,
                      n.map((O, G) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                        G > 0 || o && (i || h) ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                        d1(O)
                      ] }, G))
                    ]
                  }
                ),
                m && m.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                      except the §5 statusInline rows where it clamps at two
                      («حتى سطرين» — the CSS below). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: m.map((O, G) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: O }, G)) })
                ) : null,
                o ? Y : null
              ] }),
              f ? (
                /* MICRO-ORDERS-CALENDAR أ6: the row's own end column — the
                 * host's stack (the tracker's day row: the time on the title's
                 * line, the status badge on the caption's line). The text
                 * column owns the row's line grid; this rides its end. */
                /* @__PURE__ */ t("span", { className: "mds-order-row-trailing", children: f })
              ) : null,
              s && (i || h) ? (
                /* هـ.4: شارة الحالة (ومعها الثانية) في نهاية الصف — بعد عمود
                   النص — فالعنوان يملك سطره والشارة تقرأ حكم الصف في آخره. */
                /* @__PURE__ */ c("span", { className: "mds-order-row-end", children: [
                  i ? /* @__PURE__ */ t(Ae, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  h ? /* @__PURE__ */ t(Ae, { tone: h.tone, label: h.label, icon: h.icon }) : null
                ] })
              ) : null,
              o ? null : Y
            ]
          }
        ),
        k && (P || M > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${Ht}px` },
            "aria-label": l("manage.actionPair", { action: k.label, name: e }),
            tabIndex: -1,
            onClick: () => k.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: k.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: be({ text: j }) })
      ]
    }
  );
}
function d1(e) {
  return typeof e == "string" ? be({ text: e }) : /* @__PURE__ */ c(ne, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, size: "md" })
  ] });
}
function c1(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Qp = ["now", "tracker", "cancelled"];
function Ya(e, n) {
  return e[`w${n}`] ?? "";
}
const u1 = {
  w1: l("rating.w1"),
  w2: l("rating.w2"),
  w3: l("rating.w3"),
  w4: l("rating.w4"),
  w5: l("rating.w5")
};
function Jp({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = u1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...u
}) {
  const { isPressed: m, pressProps: p } = Q({ onPress: () => {
  }, disabled: !1 }), h = [1, 2, 3, 4, 5];
  if (e === "display")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: d,
        id: s,
        style: o,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": l("rating.displayOf", { value: String(n) }),
        ...u,
        children: h.map((g) => /* @__PURE__ */ t(En, { size: 14, weight: g <= n ? "fill" : "bold", "aria-hidden": "true" }, g))
      }
    );
  const f = n >= 1 && n <= 5 ? Ya(r, n) : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": l("rating.groupName"),
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-rating-stars-row", children: h.map((g) => {
          const k = g <= n;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === g,
              className: ["mds-rating-stars-star", m ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": l("rating.starOf", { value: String(g), label: Ya(r, g) }),
              ...p,
              onClick: () => a?.(g),
              children: /* @__PURE__ */ t(
                En,
                {
                  size: 32,
                  weight: k ? "fill" : "regular",
                  "aria-hidden": "true"
                }
              )
            },
            g
          );
        }) }),
        /* @__PURE__ */ t("span", { className: "mds-rating-stars-word mds-type-label-strong", role: "status", children: f || "‏" })
      ]
    }
  );
}
function e8({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: o = !1,
  onFavorite: d,
  isSelf: u = !1,
  preview: m = !1,
  onPress: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const { isPressed: w, pressProps: y } = Q({ onPress: () => p?.(), disabled: m }), [v, x] = T(
    n ? "loading" : "failed"
  ), S = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", o ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": o,
      "aria-label": l("driver.favoriteOf", { name: e }),
      onClick: (N) => {
        N.stopPropagation(), d?.();
      },
      ...d ? {
        onPointerDown: (N) => N.stopPropagation(),
        onPointerUp: (N) => N.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t(mo, { size: 20, weight: o ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: f,
      style: g,
      className: [
        "mds-driver-card",
        w ? "mds-driver-card--pressed" : "",
        m ? "mds-driver-card--preview" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...b,
      ...y,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? e : void 0, children: [
          n && v !== "failed" ? /* @__PURE__ */ t(
            "img",
            {
              src: n,
              alt: "",
              draggable: !1,
              className: "mds-driver-card-photo-img",
              onLoad: () => x("loaded"),
              onError: () => x("failed")
            }
          ) : a ? /* @__PURE__ */ t("span", { className: "mds-driver-card-photo-initial mds-type-title-section", "aria-hidden": "true", children: a }) : null,
          u ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(Ae, { tone: "neutral", label: l("driver.self") }) }) : !m && (d || o) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            S
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(Ae, { tone: "info", label: l("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(ne, { children: [
            /* @__PURE__ */ t(En, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(Ae, { tone: "info", label: l("driver.fixedRoute"), icon: /* @__PURE__ */ t(go, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: be({ text: `${s.day} ${s.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function Tn(e, n, a = !1) {
  const r = e.variant || "primary";
  return /* @__PURE__ */ t(
    Ne,
    {
      variant: r,
      size: "md",
      className: "mds-next-action-button",
      density: n === "large" ? "large" : void 0,
      onPress: e.onPress,
      saveState: a ? "sending" : void 0,
      children: e.label
    }
  );
}
function t8({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: o,
  deadline: d,
  density: u = "regular",
  saving: m = !1,
  loading: p = !1,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  return p ? /* @__PURE__ */ c(
    "section",
    {
      ref: k,
      id: f,
      style: g,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", h].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...b,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-badge", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-line", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-line mds-next-action-skeleton-line--short", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-button", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "section",
    {
      ref: k,
      id: f,
      style: g,
      role: "region",
      "aria-label": l("nextAction.region"),
      className: ["mds-next-action-card", u === "large" ? "mds-next-action-card--large" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...b,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(Ae, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: be({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: be({ text: r }) }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          Tn(s, u, m),
          o ? Tn(o, u) : null
        ] }) : o ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: Tn(o, u) }) : null,
        d ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: d }) : null
      ]
    }
  );
}
function n8({ section: e }) {
  return /* @__PURE__ */ c(ra, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      $c,
      {
        items: e.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    e.approve ? /* @__PURE__ */ t(
      Ne,
      {
        variant: "secondary",
        size: "sm",
        className: "mds-next-action-suggestion-approve",
        onPress: e.approve.onPress,
        children: e.approve.label
      }
    ) : e.ownSentence ? /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-own mds-type-caption", children: e.ownSentence }) : null
  ] });
}
function a8({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: o,
  id: d,
  style: u,
  ref: m,
  ...p
}) {
  const { isPressed: h, pressProps: f } = Q({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: u,
      className: [
        "mds-ledger-row",
        r !== void 0 ? "mds-ledger-row--with-mark" : "",
        /* القرار 85 §3/§8: the meaning's circle leads when the host
           passes no A7 mark — the ledger's money rows previously carried
           no mark at all (ق5). Loss carries no circle (its word is the
           label). */
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? "mds-ledger-row--with-circle" : "",
        a.direction !== "none" ? `mds-ledger-row--${a.direction}` : "",
        h ? "mds-ledger-row--pressed" : "",
        o
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      "data-ds-row": "",
      ...p,
      ...f,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(Ee, { value: r }) : null,
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? (
          /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
             petrol (out), the composite terracotta (transfer) — never
             flipped, no EntityMark around it. */
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-circle", "aria-hidden": "true", children: a.direction === "in" ? /* @__PURE__ */ t(Et, {}) : a.direction === "out" ? /* @__PURE__ */ t(It, {}) : /* @__PURE__ */ t(ur, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong mds-clamp-2", children: e }),
            i ? /* @__PURE__ */ t(Ae, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, k) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            k > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            m1(g)
          ] }, k)) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          ye,
          {
            value: a.value,
            direction: a.direction === "none" ? void 0 : a.direction,
            disabled: a.muted || i !== void 0
          }
        ) })
      ]
    }
  );
}
function m1(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ne, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money })
  ] });
}
const r8 = ["active", "cancelled", "reversal"];
function h1(e) {
  return e <= 0 ? l("manage.ageToday") : e === 1 ? l("manage.ageYesterday") : e === 2 ? l("manage.ageTwoDays") : e < 11 ? l("manage.ageDays", { days: String(e) }) : l("manage.ageDaysAcc", { days: String(e) });
}
function p1(e) {
  return e <= 0 ? l("manage.ageToday") : e === 1 ? l("manage.ageYesterday") : e === 2 ? l("manage.ageBeforeTwoDays") : e < 11 ? l("manage.ageBeforeDays", { days: String(e) }) : l("manage.ageBeforeDaysAcc", { days: String(e) });
}
function i8({
  label: e,
  caption: n,
  amount: a,
  direction: r,
  ageDays: i,
  mode: s = "compact",
  layout: o = "row",
  mark: d,
  landed: u,
  onLandedEnd: m,
  onPress: p,
  className: h,
  id: f,
  style: g,
  ref: k,
  ...b
}) {
  const { isPressed: w, pressProps: y } = Q({ onPress: () => p?.(), disabled: !1 }), { hidden: v } = Re();
  return lt(u, m), o === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: k,
      id: f,
      style: g,
      className: ["mds-balance-row", "mds-balance-row--sentence", w ? "mds-balance-row--pressed" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...it({ landed: u }),
      ...b,
      ...y,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(ye, { value: a }),
        " ",
        i !== void 0 ? p1(i) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: f,
      style: g,
      className: [
        "mds-balance-row",
        o === "row" && d !== void 0 ? "mds-balance-row--with-mark" : "",
        /* القرار 85 §2.3: the meaning's circle leads the row when the
           host passes no A7 mark — the debt rows previously carried no
           mark at all (القرار 75: «صارت معلومة لا زينة»). */
        o === "row" && d === void 0 && r !== void 0 ? "mds-balance-row--with-circle" : "",
        r === "in" ? "mds-balance-row--in" : "",
        r === "out" ? "mds-balance-row--out" : "",
        w ? "mds-balance-row--pressed" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circle grays
           with them, its shape intact. */
        v ? "mds-balance-row--amounts-hidden" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...it({ landed: u }),
      ...b,
      ...y,
      children: [
        o === "row" && d !== void 0 ? /* @__PURE__ */ t(Ee, { value: d }) : null,
        o === "row" && d === void 0 && r !== void 0 ? (
          /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
             HOLLOW petrol for «عليك», never flipped, no EntityMark around
             it. */
          /* @__PURE__ */ t("span", { className: "mds-balance-row-circle", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Et, {}) : /* @__PURE__ */ t(It, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong mds-clamp-2", children: e }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            typeof n == "string" ? be({ text: n }) : n,
            n && i !== void 0 ? " · " : "",
            i !== void 0 ? h1(i) : ""
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          ye,
          {
            value: a,
            size: s === "detailed" ? "lg" : "md",
            direction: o === "row" ? r : void 0,
            srDebt: o === "row" && r !== void 0 ? r === "in" ? "forYou" : "againstYou" : void 0
          }
        ) })
      ]
    }
  );
}
const s8 = ["row", "sentence", "hidden"];
function o8({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: o,
  onNavigate: d,
  children: u,
  state: m = "idle",
  className: p,
  id: h,
  style: f,
  ref: g,
  ...k
}) {
  const [b, w] = T(!1), y = s ?? b, v = B(null), { phase: x, clipStyle: S, holding: N } = bn({
    open: y,
    containerRef: v,
    clipRadiusVar: "--mds-radius-lg"
  }), H = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [e, a.map(f1).join("")].filter(Boolean).join(l("manage.arrowSr")),
    onClick: () => {
      o?.(), w((M) => !M);
    }
  } : i === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": e,
    onClick: d
  } : {};
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: h,
      style: f,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...H,
      ...k,
      children: /* @__PURE__ */ c(
        Ie,
        {
          ref: v,
          "data-ds-expand": x,
          style: S,
          className: [
            "mds-insight-card",
            `mds-insight-card--${i}`,
            i !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ c("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-insight-card-title mds-type-label", children: e }),
              i === "inline" ? /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-insight-card-indicator",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(Zt, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(nt, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: m === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(ae, { variant: "body" }),
              /* @__PURE__ */ t(ae, { variant: "caption" })
            ] }) : a.map((M, A) => /* @__PURE__ */ t("span", { children: Ga(M) }, A)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((M, A) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${M.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              M.tone === "waiting" && M.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: M.icon }) : null,
              M.parts.map((P, C) => /* @__PURE__ */ t("span", { children: typeof P == "string" ? P : Ga(P) }, C))
            ] }, A)) }) : null,
            i === "inline" && (y || N) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: u }) : null
          ]
        }
      )
    }
  );
}
function Ga(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ne, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction })
  ] });
}
function f1(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const l8 = ["plain", "expandable", "loading"];
function d8({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return n === "loading" ? /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ t(Ie, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "body" }),
        /* @__PURE__ */ t(ae, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--empty", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-statement-empty mds-type-body", children: l("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: e.map((d, u) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": d.title, children: /* @__PURE__ */ c(Ie, { children: [
        d.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: d.title }) : null,
        d.rows.map((m, p) => /* @__PURE__ */ t(g1, { row: m }, p))
      ] }) }, u))
    }
  );
}
function g1({ row: e }) {
  if (e.mode === "note")
    return /* @__PURE__ */ t("span", { className: "mds-statement-note mds-type-caption", children: e.label });
  const n = e.mode === "total";
  return /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-statement-row",
        `mds-statement-row--${e.mode}`,
        e.indent ? "mds-statement-row--indent" : ""
      ].filter(Boolean).join(" "),
      role: "row",
      children: [
        /* @__PURE__ */ c(
          "span",
          {
            className: [
              "mds-statement-row-label",
              e.mode === "item" ? "mds-type-body" : n ? "mds-type-title-card" : "mds-type-body-strong"
            ].filter(Boolean).join(" "),
            role: "rowheader",
            children: [
              n ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("manage.srTotal") }) : null,
              e.label
            ]
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: e.amount?.unknown ? /* @__PURE__ */ t("span", { className: "mds-statement-unknown mds-type-caption", children: l("manage.unknownBalance") }) : /* @__PURE__ */ t(ye, { value: e.amount?.value ?? 0, direction: e.amount?.direction }) })
      ]
    }
  );
}
const c8 = ["income", "loading", "empty"];
function b1(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((o) => !o.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), e.preventDefault();
}
function k1({ item: e, onPress: n }) {
  const { pressProps: a } = Q({ disabled: e.disabled });
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: [
        "mds-quick-actions-chip",
        e.disabled ? "mds-quick-actions-chip--disabled" : ""
      ].join(" "),
      "aria-label": e.fullLabel ?? e.label,
      disabled: e.disabled,
      ...a,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: [
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-quick-actions-chip-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-quick-actions-chip-label mds-type-label-strong mds-truncate", children: e.label })
      ]
    }
  );
}
function On({
  item: e,
  onPress: n,
  more: a,
  moreHref: r,
  categorized: i
}) {
  const { pressProps: s } = Q({ disabled: e.disabled }), o = a ? r ? l("qa.all_categories_count", { count: a.count }) : l("qa.all_operations_count", { label: l("qa.all_operations"), count: a.count }) : e.fullLabel ?? e.label, d = [
    "mds-quick-actions-tile",
    e.featured ? "mds-quick-actions-tile--featured" : "",
    e.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), u = /* @__PURE__ */ c(ne, { children: [
    e.icon ? /* @__PURE__ */ t(
      "span",
      {
        className: ["mds-quick-actions-tile-icon", i ? "mds-mark-circle" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        children: e.icon
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-quick-actions-tile-label mds-type-label-strong", children: a ? a.label : e.label })
  ] });
  return a && r ? /* @__PURE__ */ t(
    "a",
    {
      href: r,
      role: "link",
      className: d,
      "aria-label": o,
      children: u
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      "aria-label": o,
      disabled: e.disabled,
      ...s,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: u
    }
  );
}
function v1(e) {
  const n = e.querySelectorAll(".mds-quick-actions-tile-label");
  let a = 0;
  return n.forEach((r) => {
    const i = r.parentElement;
    if (!i) return;
    const s = r.cloneNode(!0);
    s.style.setProperty("position", "absolute"), s.style.setProperty("visibility", "hidden"), s.style.setProperty("white-space", "nowrap"), s.style.setProperty("-webkit-line-clamp", "unset"), s.style.setProperty("line-clamp", "unset"), s.style.setProperty("width", "auto"), s.style.setProperty("max-width", "none"), s.style.setProperty("overflow", "visible"), i.appendChild(s);
    const o = s.getBoundingClientRect().width;
    s.remove(), o > a && (a = o);
  }), a;
}
function x1(e) {
  const { container: n, perRow: a, nTiles: r, gap: i, padInline: s, touchMin: o, widestLabel: d } = e;
  if (r <= 2) return !1;
  const u = (n - (a - 1) * i) / a;
  if (u < o) return !0;
  const m = u - 2 * s;
  return d > 2 * m;
}
function y1({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: o,
  className: d,
  id: u,
  style: m,
  ref: p
}) {
  const h = e.findIndex((C) => C.featured), f = h >= 0 ? [
    e[h],
    ...e.filter((C, L) => L !== h).map((C) => ({ ...C, featured: !1 }))
  ] : e, g = i === 2 ? 8 : a, k = f.length > g, b = k ? g - 1 : f.length, w = k ? f.slice(0, b) : f, [y, v] = T(!1), x = r ?? l("qa.more"), S = B(null), N = k ? w.length + 1 : w.length, H = i === 2 ? Math.max(1, Math.ceil(N / 2)) : N, [M, A] = T(!1);
  Ce(() => {
    const C = S.current;
    if (!C || typeof ResizeObserver > "u") return;
    const L = 8, $ = () => {
      const V = C.querySelector(".mds-quick-actions-grid-track"), R = C.querySelector(".mds-quick-actions-tile-label"), J = C.querySelector(".mds-quick-actions-tile");
      if (!V) return;
      const j = V.parentElement?.clientWidth ?? V.clientWidth, D = (O) => (j - (O - 1) * L) / O;
      let Y;
      if (N <= 2)
        Y = !1;
      else if (i === 2) {
        const O = getComputedStyle(V), G = J ? getComputedStyle(J) : null, ie = parseFloat(O.columnGap) || L, fe = parseFloat(O.getPropertyValue("--mds-size-touch-min")) || 48, ce = G && parseFloat(G.paddingInlineStart) || 4;
        Y = x1({
          container: j,
          perRow: H,
          nTiles: N,
          gap: ie,
          padInline: ce,
          touchMin: fe,
          widestLabel: v1(C)
        });
      } else {
        const G = 4.5 * parseFloat(getComputedStyle(R ?? V).fontSize);
        Y = D(N) < G;
      }
      A(Y);
    }, Z = new ResizeObserver($);
    Z.observe(C);
    const I = C.querySelector(".mds-quick-actions-grid-track");
    return I && Z.observe(I), window.addEventListener("resize", $), $(), () => {
      Z.disconnect(), window.removeEventListener("resize", $);
    };
  }, [w.length, k, i, H, N]);
  const P = M ? 2 : i === 2 ? H : w.length + (k ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (C) => {
        S.current = C, typeof p == "function" ? p(C) : p && typeof p == "object" && (p.current = C);
      },
      id: u,
      style: m,
      className: [
        "mds-quick-actions-grid",
        i === 2 ? "mds-quick-actions-grid--rows-2" : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-quick-actions-grid-track",
            role: "group",
            "aria-label": n,
            style: { gridTemplateColumns: `repeat(${P}, minmax(0, 1fr))` },
            children: [
              w.map((C) => /* @__PURE__ */ t(On, { item: C, onPress: o, categorized: i === 2 }, C.value)),
              k ? /* @__PURE__ */ t(
                On,
                {
                  item: { value: "__more", label: x, icon: null },
                  more: { count: f.length, label: x },
                  moreHref: s,
                  categorized: i === 2,
                  onPress: () => v(!0)
                }
              ) : null
            ]
          }
        ),
        y && !s ? /* @__PURE__ */ t(Be, { label: l("qa.all_operations"), size: "auto", onDismiss: () => v(!1), children: /* @__PURE__ */ t(A1, { items: f, layout: "list", label: n, onPress: o }) }) : null
      ]
    }
  );
}
function w1({
  items: e,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o
}) {
  const d = e.findIndex((m) => m.featured), u = d >= 0 ? [
    e[d],
    ...e.filter((m, p) => p !== d).map((m) => ({ ...m, featured: !1 }))
  ] : e;
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      id: i,
      style: s,
      ref: o,
      className: ["mds-quick-actions-drawer", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-quick-actions-drawer-scroller",
          onFocusCapture: (m) => {
            const p = m.target;
            p instanceof HTMLElement && typeof p.scrollIntoView == "function" && p.scrollIntoView({ inline: "nearest", block: "nearest" });
          },
          children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-drawer-track", role: "list", "aria-label": n, children: u.map((m) => /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ t(On, { item: m, onPress: a }) }, m.value)) })
        }
      )
    }
  );
}
function N1({ item: e, onPress: n }) {
  const { pressProps: a } = Q({ disabled: e.disabled });
  return /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: [
        "mds-quick-actions-row",
        e.disabled ? "mds-quick-actions-row--disabled" : ""
      ].join(" "),
      "aria-label": e.fullLabel ?? e.label,
      disabled: e.disabled,
      ...a,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: [
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-quick-actions-row-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-quick-actions-row-label", children: e.fullLabel ?? e.label })
      ]
    }
  ) });
}
function A1({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: o,
  onPress: d,
  className: u,
  id: m,
  style: p,
  ref: h
}) {
  const f = B(null);
  if (!e || e.length === 0)
    return null;
  const g = a ?? l("s.quick_actions");
  return n === "drawer" ? /* @__PURE__ */ t(
    w1,
    {
      items: e,
      groupName: g,
      onPress: d,
      className: u,
      id: m,
      style: p,
      ref: h
    }
  ) : n === "grid" ? /* @__PURE__ */ t(
    y1,
    {
      items: e,
      groupName: g,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: o,
      onPress: d,
      className: u,
      id: m,
      style: p,
      ref: h
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      className: ["mds-quick-actions-list", u].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(Ie, { label: g, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": g, children: e.map((k) => /* @__PURE__ */ t(N1, { item: k, onPress: d }, k.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: h,
      id: m,
      style: p,
      className: ["mds-quick-actions", u].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: f,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": g,
          "aria-orientation": "horizontal",
          onKeyDown: b1,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((k) => /* @__PURE__ */ t(k1, { item: k, onPress: d }, k.value)) })
        }
      )
    }
  );
}
function S1({
  item: e,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = Q({ disabled: a });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "choice-grid",
      type: "button",
      role: "radio",
      "aria-checked": n,
      "aria-label": e.label,
      disabled: a,
      ...i,
      onClick: a ? void 0 : () => r?.(e.value),
      className: [
        "mds-choice-cell",
        n ? "mds-choice-cell--selected" : ""
      ].join(" "),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 14, weight: "bold" }) }),
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-label", children: e.label })
      ]
    }
  );
}
function u8({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: o,
  id: d,
  style: u,
  ref: m
}) {
  const p = B(null), h = (f) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(f.key)) return;
    const k = Array.from(
      (p.current ?? f.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((v) => !v.disabled);
    if (k.length === 0) return;
    const b = k.indexOf(document.activeElement), w = f.key === "ArrowLeft" || f.key === "ArrowDown" ? 1 : -1;
    k[(b + w + k.length) % k.length]?.focus(), f.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: u,
      className: ["mds-choice-grid", o].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-choice-grid-label", children: e }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: p,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": e,
            onKeyDown: h,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((f) => /* @__PURE__ */ t(
              S1,
              {
                item: f,
                selected: a === f.value,
                disabled: i || f.disabled === !0,
                onSelect: r
              },
              f.value
            )) })
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function P1(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function Er(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (/[\u064B-\u0650\u0670]/.test(o)) continue;
    const d = o.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const u of d)
      r += u, a.push(s);
  }
  const i = r.indexOf(P1(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function M1({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = Er(e.value, n);
  let o = e.value;
  return s > 0 ? o = /* @__PURE__ */ c(ne, { children: [
    /* @__PURE__ */ t("span", { children: e.value.slice(0, s) }),
    /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value.slice(s) })
  ] }) : s === 0 && (o = /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (d) => d.preventDefault(),
      onMouseEnter: i,
      onClick: r,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-name-field-row-value mds-type-body", children: o }),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-name-field-row-caption", children: e.caption }) : null
      ]
    }
  );
}
const H1 = 5;
function m8({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: o,
  className: d,
  id: u,
  style: m,
  ref: p
}) {
  const h = ut(), f = B(null), [g, k] = T(!1), [b, w] = T(0), [y, v] = T(!1), x = g && !i && !r && !y, N = (n ? s.filter((P) => Er(P.value, n) >= 0) : s).slice(0, H1), H = x && N.length > 0, M = (P) => {
    a(P.value), o?.(P.value), v(!0), f.current?.focus();
  }, A = (P) => {
    H && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (w((C) => (C + 1) % N.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (w((C) => (C - 1 + N.length) % N.length), P.preventDefault()) : P.key === "Enter" && (M(N[b] ?? N[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: p,
      id: u,
      style: m,
      className: [
        "mds-name-field",
        i ? "mds-name-field--error" : "",
        d ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-name-field-label", children: e }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: f,
            type: "text",
            className: "mds-name-field-input",
            value: n,
            disabled: r,
            role: "combobox",
            "aria-expanded": H,
            "aria-controls": H ? h : void 0,
            "aria-autocomplete": "list",
            "aria-label": e,
            "aria-invalid": i ? !0 : void 0,
            onChange: (P) => {
              a(P.target.value), w(0), v(!1);
            },
            onFocus: () => k(!0),
            onBlur: () => k(!1),
            onKeyDown: A
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        H ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: h, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: l("sr.suggestions", { n: N.length }) }),
          N.map((P, C) => /* @__PURE__ */ t(
            M1,
            {
              suggestion: P,
              query: n,
              active: C === b,
              onPick: () => M(P),
              onHover: () => w(C)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function Xa(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), o = Number.parseInt(r, 10), d = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(o) || !Number.isFinite(d)))
    return { year: s, month: o, day: d };
}
function h8({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: o,
  id: d,
  style: u,
  ref: m
}) {
  const [p, h] = T(!1), f = B(null), { phase: g, clipStyle: k, holding: b } = bn({ open: p, containerRef: f }), w = (A) => {
    f.current = A, typeof m == "function" ? m(A) : m && (m.current = A);
  };
  if (r)
    return null;
  const y = e === n, v = Xa(e), x = y ? l("t.date_today") : l("t.date_value", { date: v ? Te(v) : e }), S = v ? Te(v) : e, N = (() => {
    const A = Xa(n);
    return A ? Te(A) : n;
  })(), H = v ? l(`sr.month.${v.month}`) : "", M = v ? `${v.day} ${H} ${v.year}` : e;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: w,
      id: d,
      style: { ...u, ...k },
      "data-ds-expand": g,
      className: [
        "mds-date-line",
        s ? "mds-date-line--error" : "",
        o ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", i ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": p,
            "aria-label": [x, M].filter(Boolean).join(l("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && h((A) => !A),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Vt, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: be({ text: x }) }),
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-date-line-chevron",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(ot, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        p || b ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          Nr,
          {
            mode: "single",
            month: v ? `${String(v.month).padStart(2, "0")}/${v.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: S,
            max: N,
            onChange: (A) => {
              typeof A == "string" && (a?.(A), h(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function en(e) {
  e.stopPropagation();
}
function p8({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: o = !1,
  onLockedPress: d,
  error: u,
  className: m,
  id: p,
  style: h,
  ref: f
}) {
  const { pressProps: g } = Q({
    disabled: o ? !d : !s,
    onPress: o ? d : s
  }), k = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      "data-ds-row": "",
      ref: f,
      id: p,
      style: h,
      className: [
        "mds-line-item-row",
        o ? "mds-line-item-row--locked" : "",
        m ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...g, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !o && s ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: en, onClick: en, children: /* @__PURE__ */ t(
              Pe,
              {
                label: [l("manage.aEdit"), e].filter(Boolean).join(l("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ t(qi, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${l("lineItem.quantity")} ${k}`, l("sr.read_only")].filter(Boolean).join(l("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: en, onClick: en, children: [
              /* @__PURE__ */ t(
                kr,
                {
                  label: l("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            i && !o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-caption", children: i }) : null
          ] })
        ] }),
        u ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: u })
        ] }) : null
      ]
    }
  );
}
function f8({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: o,
  onReopen: d,
  saveState: u = "idle",
  className: m,
  id: p,
  style: h,
  ref: f
}) {
  const { pressProps: g } = Q({}), k = i !== null, b = u === "sending", w = B(null), { phase: y, clipStyle: v, holding: x } = bn({
    open: !k,
    containerRef: w,
    clipRadiusVar: "--mds-radius-lg"
  }), S = !k || x;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: p,
      style: h,
      className: ["mds-review-card", m ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: w,
          "data-ds-expand": y,
          style: v,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: k && !x ? /* @__PURE__ */ c(
            "div",
            {
              className: [
                "mds-review-card-collapsed",
                d ? "mds-review-card-collapsed--pressable" : ""
              ].join(" "),
              role: d ? "button" : void 0,
              "aria-label": [e, s].filter(Boolean).join(l("sr.listSeparator")),
              "aria-disabled": !d || void 0,
              ...d ? g : {},
              onClick: d,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-label", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-result", children: s }),
                /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [e, s].filter(Boolean).join(l("sr.listSeparator")) })
              ]
            }
          ) : S ? /* @__PURE__ */ c(ne, { children: [
            /* @__PURE__ */ c("div", { className: "mds-review-card-header", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t("span", { className: "mds-review-card-title", children: e }),
              a ? (
                /* البند 191: the meaning's color passes to Money — لك green
                   (in) and عليك / payment schedules petrol (out); omitted
                   keeps the ordinary number (the orders' price, §2.5). */
                /* @__PURE__ */ t(ye, { value: a.value, direction: a.direction, className: "mds-review-card-amount" })
              ) : null
            ] }),
            n ? /* @__PURE__ */ t("div", { className: "mds-review-card-caption", "data-ds-expand-content": "", children: n }) : null,
            /* @__PURE__ */ t("div", { className: "mds-review-card-buttons", role: "group", "data-ds-expand-content": "", children: r.map((N) => {
              const H = b && N.value === i;
              return /* @__PURE__ */ t(
                Ne,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: H || void 0,
                  disabled: b || void 0,
                  onPress: b ? void 0 : () => o?.(N.value),
                  children: N.label
                },
                N.value
              );
            }) }),
            u === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: l("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const C1 = we.presence["enter-delay"] + we.presence.enter, B1 = we.presence.leave;
function g8(e, n) {
  const [a, r] = T(null), [i, s] = T(/* @__PURE__ */ new Map()), o = Oe(() => e.map((S) => S.id), [e]);
  if (!(a !== null && a.ids.length === o.length && a.ids.every((S, N) => S === o[N]))) {
    const S = a?.index ?? /* @__PURE__ */ new Map(), N = a ? o.filter((A) => !a.ids.includes(A)) : [], H = a ? a.ids.filter((A) => !o.includes(A)) : [], M = new Map(i);
    for (const A of N)
      M.set(A, { state: "entering", index: o.indexOf(A) });
    for (const A of H)
      M.set(A, {
        state: "leaving",
        index: S.get(A) ?? 0,
        item: a?.items.get(A)
      });
    s(M), r({
      ids: [...o],
      items: new Map(e.map((A) => [A.id, A])),
      index: new Map(o.map((A, P) => [A, P]))
    });
  }
  const u = B(n?.onLeaveEnd), m = B(i);
  X(() => {
    u.current = n?.onLeaveEnd, m.current = i;
  });
  const p = B(/* @__PURE__ */ new Set()), h = pe((S) => {
    if (p.current.has(S)) return;
    p.current.add(S);
    const N = m.current.get(S)?.index ?? 0;
    u.current?.(S, N);
  }, []), f = pe(
    (S) => {
      const N = m.current.get(S)?.state === "leaving";
      s((H) => {
        const M = H.get(S);
        if (!M) return H;
        const A = new Map(H);
        return M.state === "leaving" ? A.delete(S) : A.set(S, { ...M, state: "present" }), A;
      }), N && h(S);
    },
    [h]
  ), g = Oe(() => [...i].filter(([, S]) => S.state === "leaving").map(([S]) => S), [i]), k = Oe(() => [...i].filter(([, S]) => S.state === "entering").map(([S]) => S), [i]), b = `${g.join(",")}|${k.join(",")}`;
  X(() => {
    if (!g.length && !k.length) return;
    const S = window.setTimeout(() => {
      const N = g.filter((H) => !p.current.has(H));
      s((H) => {
        const M = new Map(H);
        return g.forEach((A) => M.delete(A)), k.forEach((A) => {
          const P = M.get(A);
          P && P.state === "entering" && M.set(A, { ...P, state: "present" });
        }), M;
      }), N.forEach((H) => h(H));
    }, Math.max(B1, C1) + 60);
    return () => window.clearTimeout(S);
  }, [b]);
  const w = Oe(() => {
    const S = /* @__PURE__ */ new Map();
    for (const [A, P] of i)
      P.state === "leaving" && !o.includes(A) && P.item !== void 0 && S.set(A, P.item);
    const N = [];
    e.forEach((A, P) => N.push({ id: A.id, item: A, pos: P, leaving: !1 })), S.forEach((A, P) => N.push({ id: P, item: A, pos: i.get(P)?.index ?? 0, leaving: !0 })), N.sort((A, P) => A.pos - P.pos || (A.leaving ? -1 : 1) - (P.leaving ? -1 : 1));
    const H = [], M = /* @__PURE__ */ new Set();
    for (const A of N)
      M.has(A.id) || A.leaving && o.includes(A.id) || (H.push(A.item), M.add(A.id));
    return H;
  }, [e, i, o]), y = pe(
    (S) => {
      const N = i.get(S);
      return N && (N.state === "entering" || N.state === "leaving") ? N.state : o.includes(S) ? "present" : void 0;
    },
    [i, o]
  ), v = g.length, x = k.length;
  return { held: w, presenceOf: y, onPresenceEnd: f, leavingCount: v, enteringCount: x };
}
const T1 = 1e3;
function b8(e) {
  const n = B(null), a = B({
    pairs: /* @__PURE__ */ new Map(),
    lastDown: null,
    armed: !1
  });
  return X(() => {
    if (!e) return;
    const r = n.current;
    if (!r) return;
    const { pairs: i } = a.current, s = (u) => {
      a.current.armed = !0, i.set(u.pointerId, u.target), i.size > 32 && i.clear(), a.current.lastDown = { el: u.target, at: performance.now() };
    }, o = () => {
      a.current.armed = !0;
    }, d = (u) => {
      if (!a.current.armed) return;
      const m = u.pointerId;
      if (m !== void 0) {
        const p = i.get(m) ?? null;
        if (p && r.contains(p)) return;
      } else {
        const { lastDown: p } = a.current;
        if (p && performance.now() - p.at < T1 && p.el && r.contains(p.el))
          return;
      }
      u.preventDefault(), u.stopPropagation();
    };
    return r.addEventListener("pointerdown", s, !0), r.addEventListener("mousedown", o, !0), r.addEventListener("click", d, !0), () => {
      r.removeEventListener("pointerdown", s, !0), r.removeEventListener("mousedown", o, !0), r.removeEventListener("click", d, !0);
    };
  }, [e]), n;
}
function j1({ distanceLeft: e, distanceFull: n, velocityPxMs: a, baseMs: r }) {
  const i = Math.abs(a), { "release-min": s, "release-max": o, "velocity-floor": d, "release-slope": u } = we.gesture;
  if (i >= d && e > 0) {
    const p = Math.round(u * e / i);
    return Math.min(o, Math.max(s, p));
  }
  if (n <= 0) return Math.max(s, Math.round(r));
  const m = Math.round(r * Math.min(1, Math.max(0, e / n)));
  return Math.max(s, m);
}
const Ke = 96, jn = () => typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), qn = we.gesture["overdrag-max"], Ka = Ke + qn;
function k8({ onAction: e, openId: n, setOpenId: a, id: r, disabled: i = !1 }) {
  const [s, o] = T(0), [d, u] = T(!1), [m, p] = T(null), h = B(null), f = B("none"), g = B(null), k = B(0), b = n === r, w = d ? s : b ? Ke : 0, y = pe((P) => {
    const C = Math.abs(P - w), L = Math.max(k.current, we.gesture["velocity-floor"]), $ = j1({
      distanceLeft: Math.max(C, 1),
      distanceFull: Ka,
      velocityPxMs: L,
      baseMs: we.duration.sm
    });
    p({ to: P, dur: $ }), o(P), window.setTimeout(() => {
      p(null), a(P >= Ke ? r : null);
    }, Math.max($, 60) + 20);
  }, [w, a, r]), v = pe((P) => {
    if (i) return;
    const C = P.currentTarget.getBoundingClientRect(), L = C.width > 0 && P.clientX <= C.right && P.clientX >= C.left, $ = C.right - P.clientX;
    if (!b && L && $ <= we.gesture["back-edge"]) return;
    const Z = jn();
    h.current = { x: P.clientX, y: P.clientY, t: Z }, f.current = "none", k.current = 0, g.current = { x: P.clientX, t: Z };
  }, [i, b]), x = pe((P) => {
    const C = h.current;
    if (!C || i) return;
    const L = P.clientX - C.x, $ = P.clientY - C.y;
    if (f.current === "none") {
      if ((Math.abs(L) >= we.swipe.slop || Math.abs($) >= we.swipe.slop) && (f.current = Math.abs(L) >= we.swipe["axis-ratio"] * Math.abs($) ? "horizontal" : "vertical", f.current === "horizontal")) {
        u(!0);
        try {
          P.currentTarget.setPointerCapture(P.pointerId);
        } catch {
        }
      }
      if (f.current !== "horizontal") return;
    }
    if (f.current !== "horizontal") return;
    if (g.current) {
      const R = Math.max(jn() - g.current.t, 1);
      k.current = Math.abs(P.clientX - g.current.x) / R;
    }
    g.current = { x: P.clientX, t: jn() };
    const Z = Math.max(0, Math.min(L, Ke)), I = L > Ke ? Math.min((L - Ke) * we.gesture["overdrag-factor"], qn) : 0, V = L < 0 ? Math.max(L * we.gesture["overdrag-factor"], -qn) : 0;
    o(Math.max(0, Math.min(Z + I + V + (b ? Ke - L * 0 : 0), Ka)));
  }, [i, b]), S = pe(() => {
    const P = h.current;
    if (h.current = null, !P || f.current !== "horizontal") {
      u(!1), o(b ? Ke : 0);
      return;
    }
    u(!1);
    const C = s >= Ke * we.swipe["open-ratio"] || k.current >= we.swipe.velocity;
    y(C ? Ke : 0);
  }, [s, b, y]), N = pe(() => S(), [S]), H = pe(() => {
    h.current = null, u(!1), o(b ? Ke : 0);
  }, [b]), M = pe(() => {
    a(null), e();
  }, [e, a]), A = pe(
    (P) => {
      if (b) {
        y(0);
        return;
      }
      P();
    },
    [b, y]
  );
  return {
    translateX: w,
    actionOpacity: Math.min(Math.max(w / Ke, 0), 1),
    open: b,
    dragging: d,
    onPointerDown: v,
    onPointerMove: x,
    onPointerUp: N,
    onPointerCancel: H,
    actionPress: M,
    rowPress: A,
    settle: m
  };
}
function v8(e) {
  if (e)
    return { transition: `transform ${e.dur}ms var(--ds-motion-ease-micro, ease)` };
}
export {
  st as ActionBar,
  th as ActionBarStates,
  $h as ActivityLog,
  Vh as ActivityLogStates,
  zu as AddIcon,
  z2 as AgendaList,
  W2 as AgendaListStates,
  fr as AmountField,
  zm as AmountFieldStates,
  gr as AmountKeypad,
  Wm as AmountKeypadStates,
  Zn as AmountVisibilityProvider,
  ma as AmountVisibilityToggle,
  Vm as AmountVisibilityToggleStates,
  xi as AmountsHiddenIcon,
  ki as AmountsShownIcon,
  xu as AppointmentIcon,
  pu as ArrowDownLeftIcon,
  fu as ArrowUpRightIcon,
  z0 as AskAboutThis,
  Lp as AskAboutThisStates,
  Pp as AskAnswer,
  Mp as AskAnswerStates,
  u2 as AskButton,
  m2 as AskButtonStates,
  Hp as AskComputedResult,
  Cp as AskComputedResultStates,
  F0 as AskContextChip,
  xp as AskContextChipStates,
  $p as AskDraftCard,
  Vp as AskDraftCardStates,
  jp as AskLimit,
  Zp as AskLimitStates,
  Bp as AskNavResult,
  Tp as AskNavResultStates,
  wp as AskPanel,
  Np as AskPanelStates,
  Ep as AskReplies,
  Ip as AskRepliesStates,
  $t as AskSymbolIcon,
  O0 as AskThinking,
  yp as AskThinkingStates,
  Ap as AskUserMessage,
  Sp as AskUserMessageStates,
  Uu as AvailabilityIcon,
  Zt as BackIcon,
  Bs as BackspaceIcon,
  i8 as BalanceRow,
  s8 as BalanceRowStates,
  Ne as Button,
  Xm as ButtonStates,
  Vt as CalendarIcon,
  Hm as CalendarPlusIcon,
  Qn as CameraIcon,
  ou as CatAdsIcon,
  du as CatEquipmentIcon,
  ru as CatGasIcon,
  nu as CatMaterialsIcon,
  cu as CatOtherIcon,
  iu as CatRentIcon,
  lu as CatToolsIcon,
  su as CatTransportIcon,
  au as CatUtilitiesIcon,
  vm as CategoryBusinessIcon,
  lm as CategoryCleaningIcon,
  sm as CategoryConstructionIcon,
  km as CategoryContractingIcon,
  dm as CategoryCosmeticsIcon,
  nm as CategoryFoodIcon,
  mm as CategoryIndustrialIcon,
  gm as CategoryMaintenanceIcon,
  xm as CategoryOtherIcon,
  tm as CategoryPackagingIcon,
  om as CategoryPrintingIcon,
  am as CategoryProduceIcon,
  um as CategoryRestaurantIcon,
  pm as CategorySalonIcon,
  hm as CategoryStoreIcon,
  fm as CategoryTechIcon,
  rm as CategoryTextilesIcon,
  cm as CategoryToolsIcon,
  bm as CategoryTransportIcon,
  im as CategoryWoodIcon,
  _p as ChartBars,
  Fp as ChartBarsStates,
  Rp as ChartCard,
  Dp as ChartCardStates,
  Gp as ChartCompare,
  Xp as ChartCompareStates,
  Qs as ChartIcon,
  zp as ChartLine,
  Wp as ChartLineStates,
  Op as ChartRanked,
  qp as ChartRankedStates,
  Up as ChartStacked,
  Yp as ChartStackedStates,
  Em as Checkbox,
  Im as CheckboxStates,
  u8 as ChoiceGrid,
  gt as ClearIcon,
  fn as ClockIcon,
  St as CloseIcon,
  xn as ConfirmSheet,
  xh as ConfirmSheetStates,
  T0 as ContactBar,
  K2 as ContactBarStates,
  b2 as ContextBar,
  k2 as ContextBarStates,
  da as CopyIcon,
  pn as DangerIcon,
  jh as DataTable,
  Zh as DataTableStates,
  h8 as DateLine,
  rh as DatePicker,
  ih as DatePickerStates,
  sh as DateQuickChips,
  oh as DateQuickChipsStates,
  O2 as DayTimeline,
  q2 as DayTimelineStates,
  $2 as DebtCard,
  V2 as DebtCardStates,
  ys as DebtIcon,
  E2 as DebtSummary,
  I2 as DebtSummaryStates,
  pp as DecisionCard,
  fp as DecisionCardStates,
  Yu as DeliveryIcon,
  hu as DeltaDownIcon,
  mu as DeltaUpIcon,
  D1 as DensityProvider,
  Rc as Disclosure,
  Lh as DisclosureStates,
  as as DraftIcon,
  gp as DriverApprovalCard,
  bp as DriverApprovalCardStates,
  Q2 as DriverApprovalStatus,
  J2 as DriverApprovalStatusStates,
  e8 as DriverCard,
  Iu as DriverIcon,
  ch as DurationPicker,
  uh as DurationPickerStates,
  qi as EditIcon,
  aa as EmptyState,
  mh as EmptyStateStates,
  cs as EntityApprovedIcon,
  Ee as EntityMark,
  hh as EntityMarkStates,
  ms as EntityPendingIcon,
  Uc as ErrorState,
  _h as ErrorStatesStates,
  ot as ExpandIcon,
  mo as FavoriteIcon,
  ct as FieldErrorIcon,
  Hu as FileIcon,
  Zr as FilterChips,
  Qh as FilterChipsStates,
  Lo as FiltersIcon,
  nt as ForwardIcon,
  gs as FundBankIcon,
  j2 as FundCard,
  Z2 as FundCardStates,
  lr as FundCashIcon,
  kh as FundPicker,
  vh as FundPickerStates,
  ks as FundWalletIcon,
  np as Gallery,
  ap as GalleryStates,
  jr as GoogleSignInSlot,
  zh as GoogleSignInSlotStates,
  Xh as GuestShell,
  Kh as GuestShellStates,
  jm as HandArrowDownIcon,
  Zm as HandArrowUpIcon,
  Lu as HelpIcon,
  n2 as HeroSurface,
  a2 as HeroSurfaceStates,
  Jn as HistoryIcon,
  Pe as IconButton,
  Gm as IconButtonStates,
  or as InfoIcon,
  Tr as InlineBanner,
  Dh as InlineBannerStates,
  o8 as InsightCard,
  l8 as InsightCardStates,
  Mm as InsightsIcon,
  Ku as InstallIcon,
  be as IsolatedText,
  ku as JobFailedIcon,
  $c as KeyValueList,
  Th as KeyValueListStates,
  Wl as KeyboardIcon,
  Qr as LONG_PRESS_MS,
  _1 as LayersProvider,
  a8 as LedgerRow,
  r8 as LedgerRowStates,
  p8 as LineItemRow,
  io as LinkIcon,
  Ih as LinkedObjects,
  Rh as LinkedObjectsStates,
  ep as ListingCard,
  tp as ListingCardStates,
  gl as ListingDraftIcon,
  Hl as ListingHiddenIcon,
  kl as ListingInReviewIcon,
  Pl as ListingNeedsAvailabilityIcon,
  xl as ListingNeedsEditsIcon,
  jl as ListingPausedAdminIcon,
  Bl as ListingPausedIcon,
  Al as ListingPublishedIcon,
  wl as ListingRejectedIcon,
  cp as ListingStatusBadge,
  up as ListingStatusBadgeStates,
  Du as ListingsIcon,
  Wh as LockedDetails,
  Uh as LockedDetailsStates,
  rn as LockedIcon,
  Ju as MadeInJordanIcon,
  Pu as MapPinIcon,
  Eu as MenuIcon,
  c0 as Metric,
  o2 as MetricSmall,
  l2 as MetricSmallStates,
  s2 as MetricStates,
  dr as MicIcon,
  Wu as MinOrderIcon,
  Zs as MinusIcon,
  ye as Money,
  ur as MoneyBetweenIcon,
  Et as MoneyInIcon,
  It as MoneyOutIcon,
  Ru as MoneyReviewIcon,
  $m as MoneyStates,
  Nr as MonthGrid,
  Jm as MonthGridStates,
  Sr as MonthSheet,
  Kn as MoreIcon,
  Au as MovementInIcon,
  Su as MovementOutIcon,
  H2 as MovementRow,
  C2 as MovementRowStates,
  Um as MovementTypeControl,
  Ym as MovementTypeControlStates,
  m8 as NameField,
  X1 as NavDeliveryIcon,
  Y1 as NavFinanceIcon,
  K1 as NavMarketIcon,
  G1 as NavOrdersIcon,
  U1 as NavTodayIcon,
  t8 as NextActionCard,
  oo as NoteIcon,
  Yh as NotificationCenter,
  Gh as NotificationCenterStates,
  h2 as NotificationsButton,
  p2 as NotificationsButtonStates,
  gi as NotificationsIcon,
  r2 as ObjectCard,
  i2 as ObjectCardStates,
  dt as ObjectRow,
  ph as ObjectRowStates,
  Oh as ObjectSheet,
  qh as ObjectSheetStates,
  sr as OfflineIcon,
  J1 as OpCollectPayIcon,
  eu as OpExpenseIcon,
  tu as OpOwnerIcon,
  Q1 as OpSaleIcon,
  R2 as OrderCard,
  D2 as OrderCardStates,
  vu as OrderIcon,
  Kp as OrderRow,
  Qp as OrderRowStates,
  C1 as PRESENCE_ENTER_TOTAL,
  B1 as PRESENCE_LEAVE_MS,
  w2 as PageHeader,
  N2 as PageHeaderStates,
  gh as PartyPicker,
  bh as PartyPickerStates,
  Bu as PauseIcon,
  Tm as PaymentDatesIcon,
  Xu as PaymentIcon,
  N0 as PaymentProgress,
  L2 as PaymentProgressStates,
  $d as PeriodSwitcher,
  ah as PeriodSwitcherStates,
  Yc as PermissionNotice,
  Fh as PermissionNoticeStates,
  zs as PhoneIcon,
  wh as PhotoUploader,
  Nh as PhotoUploaderStates,
  sn as PlusIcon,
  Ch as PriceTierBuilder,
  Bh as PriceTierBuilderStates,
  yu as PriceTierIcon,
  rp as PriceTierTable,
  ip as PriceTierTableStates,
  _u as ProfileIcon,
  Co as ProhibitIcon,
  f2 as ProjectSwitcher,
  g2 as ProjectSwitcherStates,
  kr as QuantityStepper,
  Qm as QuantityStepperStates,
  A1 as QuickActions,
  bu as QuoteIcon,
  Lm as RTL_FLIP_ICONS,
  Rm as Radio,
  Dm as RadioStates,
  En as RatingIcon,
  Jp as RatingStars,
  cr as RecordingDoneIcon,
  Nu as ReportIcon,
  kp as ReportItem,
  vp as ReportItemStates,
  lp as ReportSheet,
  dp as ReportSheetStates,
  Xn as RetryIcon,
  f8 as ReviewCard,
  wu as ReviewIcon,
  mp as ReviewQueueItem,
  hp as ReviewQueueItemStates,
  go as RouteIcon,
  o1 as RouteLine,
  qu as SafetyIcon,
  ca as SaveIcon,
  A2 as SaveState,
  S2 as SaveStateStates,
  pr as SearchField,
  Om as SearchFieldStates,
  rr as SearchIcon,
  Br as Section,
  Eh as SectionStates,
  na as SegmentedControl,
  nh as SegmentedControlStates,
  _e as SelectedIcon,
  la as SendIcon,
  Gu as ServiceAreaIcon,
  Zu as SettingsAccountIcon,
  ju as SettingsAppIcon,
  Tu as SettingsProjectIcon,
  Fu as ShareIcon,
  Be as Sheet,
  Km as SheetStates,
  d2 as SidePanel,
  c2 as SidePanelStates,
  $u as SignOutIcon,
  ae as Skeleton,
  fh as SkeletonStates,
  Sh as SlideToConfirm,
  Ph as SlideToConfirmStates,
  Cu as SlidersIcon,
  U2 as SlotPicker,
  Y2 as SlotPickerStates,
  Ou as SortIcon,
  d8 as Statement,
  c8 as StatementStates,
  Ae as StatusBadge,
  yh as StatusBadgeStates,
  uu as StatusScheduledIcon,
  G2 as StatusTrack,
  X2 as StatusTrackStates,
  Rs as StopIcon,
  n8 as SuggestionWell,
  sp as SupplierHeader,
  op as SupplierHeaderStates,
  Ie as Surface,
  Mh as SurfaceStates,
  Ou as SwapFundsIcon,
  x2 as TabBar,
  y2 as TabBarStates,
  v2 as TabBarTab,
  Mu as TableIcon,
  Ru as TasksIcon,
  kn as TextArea,
  qm as TextAreaStates,
  Sn as TextField,
  Hh as TextFieldStates,
  e2 as Tile,
  t2 as TileStates,
  lh as TimePicker,
  dh as TimePickerStates,
  P2 as Toast,
  M2 as ToastStates,
  _m as Toggle,
  Fm as ToggleStates,
  Gn as ToneDoneIcon,
  Ji as ToneInfoIcon,
  ts as ToneNeutralIcon,
  Lt as ToneProblemIcon,
  ir as ToneWaitingIcon,
  Am as ToolHourIcon,
  Pm as ToolIdeaIcon,
  wm as ToolPricingIcon,
  Sm as ToolShareIcon,
  Nm as ToolTargetIcon,
  ym as ToolsIcon,
  gu as TransferIcon,
  B2 as TransferRow,
  T2 as TransferRowStates,
  _s as TrashIcon,
  Qu as UsedIcon,
  Cm as UserCircleMinusIcon,
  Bm as UserCirclePlusIcon,
  Io as VerifiedIcon,
  Vu as ViewListIcon,
  em as ViewsIcon,
  Wt as VoiceInput,
  Ah as VoiceInputStates,
  _2 as WeekStrip,
  F2 as WeekStripStates,
  ra as Well,
  Jh as WellStates,
  Us as WhatsappIcon,
  eo as ZoomInIcon,
  no as ZoomOutIcon,
  h1 as ageWords,
  qr as ar,
  Or as arBase,
  gd as currentPeriod,
  Qe as dateKey,
  ta as daysInMonth,
  Ve as epochDays,
  R1 as formatCount,
  Te as formatDateParts,
  Dn as formatDuration,
  W1 as formatManageAge,
  oa as formatManageDate,
  z1 as formatManagePeriod,
  je as formatMoney,
  yr as formatPeriod,
  Gr as formatTime12,
  Pr as formatTimeValue,
  ft as fromEpochDays,
  xe as getMoneyTexts,
  Le as getToken,
  bd as isSamePeriod,
  q1 as manageAgeText,
  s1 as mapsHref,
  fd as monthEndOf,
  xr as monthStartOf,
  Ct as normalizeAmount,
  vn as normalizePeriod,
  Cn as offersCountWord,
  I1 as overriddenText,
  V1 as overrideTexts,
  rt as parseDateParts,
  on as periodEnd,
  Bt as pluralAr,
  an as pluralNouns,
  j1 as releaseDuration,
  E1 as resetTextOverrides,
  ni as splitIsolatedRuns,
  _t as startOfToday,
  fa as stepPeriod,
  v8 as swipeTransitionStyle,
  l as t,
  Xt as toInternational,
  Ze as tokens,
  Re as useAmountVisibility,
  Un as useDensity,
  b8 as useGhostClickShield,
  eh as useMonthFold,
  O1 as useOpenSheetCount,
  ar as usePendingDelay,
  g8 as usePresence,
  Q as usePress,
  F1 as useSheetLayer,
  k8 as useSwipeAction,
  nr as useVisualViewport,
  vr as weekStartOf
};
