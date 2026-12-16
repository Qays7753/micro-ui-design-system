import { useMemo as Ie, useContext as qt, createContext as wn, useState as C, useRef as H, useCallback as ue, useEffect as G, useReducer as dr, useId as tt, useLayoutEffect as Ze, isValidElement as ka, Fragment as va, Children as cr } from "react";
import { jsx as t, Fragment as Q, jsxs as c } from "react/jsx-runtime";
import { flushSync as mr } from "react-dom";
const je = {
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
    "surface-focus": "brand-selected-bg",
    "surface-focus-pressed": "brand-selected-pressed",
    "chart-now-point": "brand-signal",
    "pressed-on-surface": "surface-pressed",
    "pressed-on-canvas": "surface-edge",
    "pressed-on-anchor": "brand-anchor-pressed",
    "selected-bg": "brand-selected-bg",
    "selected-pressed": "brand-selected-pressed",
    "selected-ink": "brand-anchor",
    error: "status-problem-fg"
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
    "hero-padding-phone": 20,
    "hero-padding-tablet": 24,
    "well-padding": 12,
    "tile-padding": 16,
    "card-media-padding": 12,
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
    "filter-cell-padding": 8,
    "touch-gap-min": 8,
    "touch-gap-driver": 12,
    "month-grid-margin": 0,
    "action-bar-padding-inline": 16,
    "action-bar-padding-block": 12,
    "action-bar-gap": 8,
    "segmented-padding": 4,
    "empty-state-gap": 16,
    "empty-state-content-max": 280,
    "pressed-row-inset": 8,
    "overlay-inset": 4,
    "scroll-peek-min": 24,
    "route-stop-gap": 20,
    "scroll-end-padding": 16,
    "photo-columns": 3,
    "timeline-hours": 48,
    "statement-indent": 16,
    "tab-padding-top": 6,
    "tab-label-gap": 2,
    "tab-padding-bottom": 8,
    "tab-badge-padding": 4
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
    "button-compact": 44,
    "button-compact-large": 48,
    "button-min-width": 96,
    "icon-button": 48,
    "overlay-button": 32,
    "quick-action": 80,
    "quick-action-min": "4.5em",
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
    "row-plain": 56,
    "dot-signal": 6,
    "chart-now-point": 6,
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
    "horizontal-card-width": 260,
    "handle-width": 36,
    "handle-height": 5,
    "handle-offset": 8,
    "sheet-height": [
      "50%",
      "92%"
    ],
    "sheet-tablet-width": 560,
    "side-panel-max-width": 360,
    "side-panel-gap": 56,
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
    "profile-photo-max": 320,
    "driver-photo-tile": 160,
    "photo-tile": 96,
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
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
    "day-square": 44,
    "dot-event": 6,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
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
    }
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
    },
    synonyms: {
      "press-in": {
        ms: 80,
        ease: "ease-out",
        "scale-surface": 0.98,
        "scale-button": 0.96
      },
      "press-out": {
        ms: 160,
        ease: "cubic-bezier(.22,1,.36,1)"
      },
      quick: {
        ms: 120,
        ease: "cubic-bezier(.22,1,.36,1)"
      },
      standard: {
        ms: 280,
        ease: "cubic-bezier(.22,1,.36,1)"
      },
      emphasized: {
        ms: 360,
        ease: "cubic-bezier(.22,1,.36,1)"
      },
      exit: {
        ms: 200,
        ease: "cubic-bezier(.4,0,1,1)"
      },
      fade: {
        ms: 200,
        "tab-shift": 8
      },
      count: {
        out: 120,
        in: 200
      },
      "reveal-delay": {
        ms: 80
      },
      growth: {
        ms: 200,
        ease: "ease-out",
        once: !0
      },
      stagger: {
        ms: 30,
        "max-items": 5,
        "only-first-entry": !0
      },
      "ask-think-step": {
        ms: 240,
        pause: 120
      },
      splash: {
        ms: 1e3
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
        "enter-shift": 16
      },
      "sheet-dismiss": {
        "drag-ratio": 0.3,
        "velocity-px-per-ms": 0.6
      },
      "sheet-open-settle": {
        ms: 360
      },
      landed: {
        ms: 1200,
        ease: "ease-out",
        from: "brand-signal-tint",
        to: "transparent",
        once: !0
      }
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
function $e(e) {
  let n = je;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const ur = {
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
  "sr.movementRowOut": { kind: "screen-reader", text: "خارج" },
  "sr.movementRowIn": { kind: "screen-reader", text: "داخل" },
  "transfer.arrow": { kind: "badge", text: "←" },
  "sr.transferFrom": { kind: "screen-reader", text: "تحويل من {from} إلى {to}" },
  "sr.fundHasDraft": { kind: "screen-reader", text: "فيه مسودة" },
  "sr.debtProgress": { kind: "screen-reader", text: "دُفع {paid} من {total}" },
  "title.funds": { kind: "title", text: "الصناديق" },
  "title.debts": { kind: "title", text: "الديون" },
  "state.negativeBalance": { kind: "badge", text: "رصيد سالب" },
  "state.opened": { kind: "badge", text: "فُتح:" },
  "state.pressed": { kind: "badge", text: "مرات الضغط:" },
  "lab.h.movementRow": { kind: "title", text: "صف حركة مالية" },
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
  "rating.w3": { kind: "help", text: "جيد" },
  "rating.w4": { kind: "help", text: "جيد جداً" },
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
  "lab.h.deliveryRequestCard": { kind: "title", text: "بطاقة طلب توصيل" },
  "lab.h.quoteCard": { kind: "title", text: "بطاقة عرض سعر" },
  "lab.h.statusTrack": { kind: "title", text: "مسار الحالة" },
  "lab.h.jobTrack": { kind: "title", text: "مسار مراحل التوصيل" },
  "lab.h.issueProposalCard": { kind: "title", text: "مقترح تعذّر التسليم" },
  "lab.h.contactBar": { kind: "title", text: "اتصال وواتساب" },
  "lab.h.evidenceSlot": { kind: "title", text: "إثبات التسليم" },
  "lab.h.locationSlot": { kind: "title", text: "عنوانا من وإلى" },
  "lab.h.driverJobCard": { kind: "title", text: "مهمة السائق الحالية" },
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
  "lab.h.listingEditor": { kind: "title", text: "نموذج إنشاء عرض" },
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
  "ask.askMicro": { kind: "badge", text: "اكتب سؤالك لمايكرو" },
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
  "manage.aCollectNow": { kind: "button", text: "حصّل الآن" },
  "manage.aHideTracker": { kind: "button", text: "إخفاء من المتتبّع" },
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
  "manage.qaCollectPay": { kind: "button", text: "تحصيل وسداد" },
  "manage.qaExpense": { kind: "button", text: "مصروف" },
  "manage.qaOwner": { kind: "button", text: "إيداع وسحب" },
  "manage.opSale": { kind: "help", text: "بيع أو طلب" },
  "manage.opCollectPay": { kind: "help", text: "تحصيل وسداد" },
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
}, hr = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, pr = {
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
  "lab.modeDetailed": { kind: "badge", text: "تفصيلي" },
  "lab.modeCompact": { kind: "badge", text: "مختصر" },
  "lab.trimZeros": { kind: "badge", text: "حذف الأصفار" },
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
  "monthGrid.squareOrders": { kind: "badge", text: "الطلبات بالمربعات" },
  "monthGrid.squareOrdersAway": { kind: "badge", text: "خارج الشهر" },
  // K3.1/K3.2 (A5): the plain-shape gardens and the collapse garden.
  "monthGrid.plainOrders": { kind: "badge", text: "طلبات سادة" },
  "monthGrid.plainView": { kind: "badge", text: "عرض سادة" },
  "monthGrid.collapsible": { kind: "badge", text: "قابل للطيّ" },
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
  "account.entryName": { kind: "screen-reader", text: "{line1}، {line2}. الحساب والإعدادات" },
  "account.entryNameUnread": { kind: "screen-reader", text: "{name}، فيه جديد في واجهة أخرى" },
  "account.otherInterface": { kind: "badge", text: "واجهة أخرى" },
  "account.subjectPerson": { kind: "badge", text: "بصفتك شخصًا" },
  "account.subjectProject": { kind: "badge", text: "بصفتك مشروعًا" },
  "account.state.open": { kind: "badge", text: "مفتوح" },
  "account.state.noPhoto": { kind: "badge", text: "بلا صورة" },
  "account.state.driverRole": { kind: "help", text: "دور شخصي (سائق)" },
  "state.accountBar": { kind: "badge", text: "مربع الحساب" },
  "hero.stateLabel": { kind: "badge", text: "الحالة" },
  "hero.midValue": { kind: "badge", text: "قيمة متوسطة" },
  "hero.stateReceiving": { kind: "badge", text: "تستقبل الطلبات" },
  "hero.stateStopped": { kind: "badge", text: "أوقفت الاستقبال" },
  "hero.shownInGuide": { kind: "help", text: "تظهر في الدليل" },
  "hero.stopReceiving": { kind: "button", text: "أوقف الاستقبال" },
  "hero.resumeReceiving": { kind: "button", text: "استأنف الاستقبال" },
  "hero.updateFailed": { kind: "error", text: "تعذّر التحديث." },
  "hero.retry": { kind: "button", text: "حاول مرة أخرى" },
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
  "money.ariaMinus": { kind: "screen-reader", text: "سالب" },
  "money.ariaDinar": { kind: "screen-reader", text: "دينار" },
  "money.ariaFils": { kind: "screen-reader", text: "فلس" },
  "money.ariaAnd": { kind: "screen-reader", text: "و" },
  "money.ariaHidden": { kind: "screen-reader", text: "المبلغ مخفي" },
  "money.ariaMissing": { kind: "screen-reader", text: "القيمة غير متوفرة" },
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
  "search.error": { kind: "error", text: "تعذّر البحث." },
  "search.applied": { kind: "badge", text: "بحث: {query}" },
  "search.resultsCount": { kind: "screen-reader", text: "{count} نتائج في {screen}" },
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
}, fr = { ...pr, ...ur };
let zt = {};
function P0(e) {
  zt = { ...e };
}
function B0() {
  zt = {};
}
function M0(e) {
  return zt[e];
}
function o(e, n) {
  let a = zt[e] ?? fr[e].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const Nn = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" },
  // PriceTierBuilder (السوق 2.1.11): the counted tier of the minimum
  // hint «أضف {count} على الأقل» — the dual is the accusative after
  // «أضف» (like movements' genitive after «من», BRIEF 24.8's own note).
  tiers: { zero: "شريحة", one: "شريحة", two: "شريحتين", few: "شرائح", many: "شريحة" }
};
function me() {
  return {
    unit: o("money.unit"),
    minus: o("money.ariaMinus"),
    dinar: o("money.ariaDinar"),
    fils: o("money.ariaFils"),
    and: o("money.ariaAnd"),
    forYou: o("money.forYou"),
    againstYou: o("money.againstYou"),
    hidden: o("money.ariaHidden"),
    missing: o("money.ariaMissing"),
    inWord: o("sr.in"),
    outWord: o("sr.out"),
    hiddenGlyph: o("money.hiddenGlyph"),
    missingGlyph: o("money.missing")
  };
}
const gr = new Intl.PluralRules("ar");
function Wt(e, n) {
  switch (gr.select(e)) {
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
const br = "ص", kr = "م";
function Zn(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function vr(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function xr(e) {
  const { h: n, m: a } = vr(e), r = n < 12 ? br : kr, i = n % 12 === 0 ? 12 : n % 12;
  return `${Zn(i)}:${Zn(a)} ${r}`;
}
const tn = "−", yr = "+", vt = 3;
function wr(e) {
  const n = String(e).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, vt), m = BigInt(l) * 10n ** BigInt(vt) + BigInt(d || "0");
  return { negative: a, fils: m };
}
function Nr(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Ar(e, n = "compact", a = !1) {
  const r = 10n ** BigInt(vt), i = e / r, s = e % r;
  let l = "";
  if (n === "detailed" || s !== 0n) {
    const d = s.toString().padStart(vt, "0");
    l = `.${n === "detailed" || !a ? d : d.replace(/0+$/, "")}`;
  }
  return { int: Nr(i.toString()), frac: l };
}
function ft(e, n) {
  const a = 10n ** BigInt(vt), r = e / a, i = e % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Me(e, n) {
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", b = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: b,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = wr(e), l = Ar(s, n.mode, n.trimZeros ?? !1), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = d ? "" : n.flow === "in" ? yr : n.flow === "out" ? tn : n.flow === "transfer" ? "" : i ? tn : "", u = `${m}${l.int}${l.frac}`, p = d ? `${d} ${u} ${a.unit}` : `${u} ${a.unit}`;
  let f;
  return d ? f = `${d} ${ft(s, a)}` : n.flow === "in" ? f = `${a.inWord} ${ft(s, a)}` : n.flow === "out" ? f = `${a.outWord} ${ft(s, a)}` : m === tn ? f = `${a.minus} ${ft(s, a)}` : f = ft(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: d,
    display: p,
    aria: f
  };
}
const xa = wn({ hidden: !1 });
function hn({ children: e, hidden: n = !1 }) {
  const a = Ie(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(xa.Provider, { value: a, children: e });
}
function We() {
  const { hidden: e } = qt(xa);
  return { hidden: e, visible: !e };
}
const ya = wn({ density: "regular" });
function C0({ children: e, density: n = "regular" }) {
  const a = Ie(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(ya.Provider, { value: a, children: e });
}
function An() {
  return qt(ya);
}
const Sr = 500, Pr = $e("motion.press-cancel-px");
function U(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [i, s] = C(!1), l = H(null), d = H(null), m = H(!1), u = ue(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), p = ue(() => {
    u(), l.current = null, m.current = !1, s(!1);
  }, [u]), f = ue(
    (h) => {
      if (!r && !(h.pointerType === "mouse" && h.button !== 0)) {
        if (h.pointerType !== "touch" && typeof h.currentTarget.setPointerCapture == "function")
          try {
            h.currentTarget.setPointerCapture(h.pointerId);
          } catch {
          }
        l.current = { x: h.clientX, y: h.clientY }, m.current = !1, s(!0), a && (d.current = setTimeout(() => {
          m.current = !0, a();
        }, Sr));
      }
    },
    [r, a]
  ), g = ue(
    (h) => {
      if (!i || l.current === null) return;
      const x = h.clientX - l.current.x, N = h.clientY - l.current.y;
      Math.hypot(x, N) > Pr && p();
    },
    [i, p]
  ), b = ue(
    (h) => {
      if (!i) return;
      const x = m.current;
      p(), !x && !r && n?.();
    },
    [i, r, n, p]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: b,
      onPointerCancel: p
    }
  };
}
const Br = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function Mr(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(Br)) {
    const i = r.index ?? 0;
    i > a && n.push({ text: e.slice(a, i), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = i + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function ie({ text: e }) {
  const n = Mr(e);
  let a = !1;
  for (const r of n)
    if (r.isolated) {
      a = !0;
      break;
    }
  return a ? /* @__PURE__ */ t(Q, { children: n.map(
    (r, i) => r.isolated ? /* @__PURE__ */ t("bdi", { className: "mds-isolated-value", dir: "ltr", children: r.text }, i) : r.text
  ) }) : e;
}
const Cr = 3, Hr = 10, Tr = 150, jr = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : pn(window.visualViewport);
function pn(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function Zr() {
  const [e, n] = C(jr);
  return G(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(pn(a));
    let i = 0, s = 0, l = 0, d = null, m = null;
    const u = () => {
      const p = pn(a);
      (!m || p.height !== m.height || p.offsetTop !== m.offsetTop || p.keyboardHeight !== m.keyboardHeight || p.scale !== m.scale) && (m = p, n(p));
      const f = `${p.height}|${p.offsetTop}|${p.keyboardHeight}`;
      s = f === d ? s + 1 : 0, d = f, l += 1;
      const g = window.innerHeight === p.height + p.offsetTop;
      !(p.keyboardHeight > 0 ? s >= Hr : g && s >= Cr) && l < Tr && (i = requestAnimationFrame(u));
    };
    return i = requestAnimationFrame(u), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function wa(e) {
  const [n, a] = C(!1);
  return G(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), je.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const Sn = wn({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Lr(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function H0({ children: e }) {
  const [n, a] = dr(Lr, []), r = ue((l) => a({ type: "register", id: l }), []), i = ue((l) => a({ type: "unregister", id: l }), []), s = Ie(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ t(Sn.Provider, { value: s, children: e });
}
function T0() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = qt(Sn), r = tt();
  Ze(() => (n(r), () => a(r)), [r, n, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), l = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function j0() {
  const { sheetIds: e } = qt(Sn);
  return e.length;
}
function Z0(e) {
  return o(e.key, e.vars);
}
const Na = "−", $r = "–";
function Vr(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(Na), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, 3), m = BigInt(l) * 10n ** 3n + BigInt(d || "0");
  return { negative: a, thousandths: m };
}
function Ir(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function L0(e, n = "compact") {
  const { negative: a, thousandths: r } = Vr(e), i = r / 1000n, s = r % 1000n, l = Ir(i.toString());
  let d;
  return n === "detailed" ? d = `.${s.toString().padStart(3, "0")}` : d = s === 0n ? "" : `.${s.toString().padStart(3, "0")}`, `${a ? Na : ""}${l}${d}`;
}
function fn(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const gn = (e) => e < 10 ? `0${e}` : String(e);
function Ln(e) {
  const n = fn(e);
  return n ? `${gn(n.day)}/${gn(n.month)}/${n.year}` : e;
}
function $0(e) {
  const n = Ln(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${$r} ${Ln(e.end ?? e.start)}`;
    case "month": {
      const a = fn(e.start);
      return a ? `${gn(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = fn(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function V0(e) {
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
const Er = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function wt({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Er
    }
  );
}
const Rr = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function I0({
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
      children: Rr[n]
    }
  );
}
const _r = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function E0({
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
      children: _r[n]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function R0({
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
      children: Dr[n]
    }
  );
}
const Fr = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Or({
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
      children: Fr[n]
    }
  );
}
const qr = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function _0({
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
      children: qr[n]
    }
  );
}
const zr = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Wr({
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
      children: zr[n]
    }
  );
}
const Ur = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Yr({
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
      children: Ur[n]
    }
  );
}
const Gr = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Xr({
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
      children: Gr[n]
    }
  );
}
const Qr = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function ht({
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
      children: Qr[n]
    }
  );
}
const Kr = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Ke({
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
      children: Kr[n]
    }
  );
}
const Jr = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function pt({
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
      children: Jr[n]
    }
  );
}
const ei = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Pn({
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
      children: ei[n]
    }
  );
}
const ti = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Ve({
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
      children: ti[n]
    }
  );
}
const ni = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Aa({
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
      children: ni[n]
    }
  );
}
const ai = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Je({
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
      children: ai[n]
    }
  );
}
const ri = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function et({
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
      children: ri[n]
    }
  );
}
const ii = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
};
function D0({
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
      children: ii[n]
    }
  );
}
const si = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function F0({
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
      children: si[n]
    }
  );
}
const oi = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
};
function O0({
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
      children: oi[n]
    }
  );
}
const li = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function q0({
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
      children: li[n]
    }
  );
}
const di = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
};
function z0({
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
      children: di[n]
    }
  );
}
const ci = {
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
};
function W0({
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
const mi = {
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function U0({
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
const ui = {
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
};
function Y0({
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
const hi = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function G0({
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
      children: hi[n]
    }
  );
}
const pi = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function X0({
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
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function Q0({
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
const gi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function K0({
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
      children: gi[n]
    }
  );
}
const bi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function J0({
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
const ki = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function e1({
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
      children: ki[n]
    }
  );
}
const vi = {
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function xi({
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
      children: vi[n]
    }
  );
}
const yi = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function t1({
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
      children: yi[n]
    }
  );
}
const wi = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function n1({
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
      children: wi[n]
    }
  );
}
const Ni = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Sa({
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
      children: Ni[n]
    }
  );
}
const Ai = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Pa({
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
      children: Ai[n]
    }
  );
}
const Si = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Bn({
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
      children: Si[n]
    }
  );
}
const Pi = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Bi({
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
      children: Pi[n]
    }
  );
}
const Mi = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Ci({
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
      children: Mi[n]
    }
  );
}
const Hi = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Ti({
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
      children: Hi[n]
    }
  );
}
const ji = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Ba({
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
      children: ji[n]
    }
  );
}
const Zi = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Ma({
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
      children: Zi[n]
    }
  );
}
const Li = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Et({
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
      children: Li[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Ca({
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
      children: $i[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Ut({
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
const Ii = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Ha({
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
      children: Ii[n]
    }
  );
}
const Ei = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Ri({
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
      children: Ei[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Mn({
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
const Di = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Fi({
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
const Oi = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function qi({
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
      children: Oi[n]
    }
  );
}
const zi = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Wi({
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
      children: zi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Yi({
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
      children: Ui[n]
    }
  );
}
const Gi = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function a1({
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
      children: Gi[n]
    }
  );
}
const Xi = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function r1({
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
      children: Xi[n]
    }
  );
}
const Qi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Ki({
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
      children: Qi[n]
    }
  );
}
const Ji = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function i1({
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
      children: Ji[n]
    }
  );
}
const es = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function s1({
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
      children: es[n]
    }
  );
}
const ts = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function o1({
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
      children: ts[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function l1({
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
      children: ns[n]
    }
  );
}
const as = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
};
function d1({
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
      children: as[n]
    }
  );
}
const rs = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function is({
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
      children: rs[n]
    }
  );
}
const ss = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Rt({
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ls({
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
const ds = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Yt({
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
      children: ds[n]
    }
  );
}
const cs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Gt({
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
      children: cs[n]
    }
  );
}
const ms = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Xt({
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
      children: ms[n]
    }
  );
}
const us = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ta({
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
      children: us[n]
    }
  );
}
const hs = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function ja({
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
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function fs({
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
const gs = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function bs({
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
      children: gs[n]
    }
  );
}
const ks = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function vs({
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
      children: ks[n]
    }
  );
}
const xs = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function ys({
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
      children: xs[n]
    }
  );
}
const ws = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Ns({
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
      children: ws[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Ss({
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
      children: As[n]
    }
  );
}
const Ps = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ps[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function c1({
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
const Cs = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function m1({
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
const Hs = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ts({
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
const js = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Zs({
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
      children: js[n]
    }
  );
}
const Ls = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function u1({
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
      children: Ls[n]
    }
  );
}
const $s = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Vs({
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
const Is = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function h1({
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
const Es = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function p1({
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
const Rs = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function f1({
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
      children: Rs[n]
    }
  );
}
const _s = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function Ds({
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
      children: _s[n]
    }
  );
}
const Fs = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function bn({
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
      children: Fs[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function $n({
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
      children: Os[n]
    }
  );
}
const qs = {
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function zs({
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
      children: qs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function g1({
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
      children: Ws[n]
    }
  );
}
const Us = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function b1({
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
      children: Us[n]
    }
  );
}
const Ys = {
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function k1({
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
      children: Ys[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function v1({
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
      children: Gs[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function x1({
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
const Qs = {
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
};
function y1({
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
      children: Qs[n]
    }
  );
}
const Ks = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
};
function w1({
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
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function Za({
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
const eo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
};
function N1({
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
      children: eo[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
};
function A1({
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
      children: to[n]
    }
  );
}
const no = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function Vn({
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
      children: no[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function ro({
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
const io = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
};
function S1({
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
      children: io[n]
    }
  );
}
const so = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
};
function P1({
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
const oo = {
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function B1({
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
      children: oo[n]
    }
  );
}
const lo = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function M1({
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
      children: lo[n]
    }
  );
}
const co = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function C1({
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
      children: co[n]
    }
  );
}
const mo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function H1({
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
      children: mo[n]
    }
  );
}
const uo = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function T1({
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
      children: uo[n]
    }
  );
}
const ho = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function j1({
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
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Z1({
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
      children: po[n]
    }
  );
}
const fo = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function L1({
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
      children: fo[n]
    }
  );
}
const go = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function bo({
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
      children: go[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function $1({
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
      children: ko[n]
    }
  );
}
const vo = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function V1({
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
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function I1({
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
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
};
function E1({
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
      children: yo[n]
    }
  );
}
const wo = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function R1({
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
      children: wo[n]
    }
  );
}
const No = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function _1({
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
      children: No[n]
    }
  );
}
const Ao = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function D1({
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
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function F1({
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
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function O1({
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
      children: Po[n]
    }
  );
}
const Bo = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function q1({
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
const Mo = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function z1({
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
const Co = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function W1({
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
      children: Co[n]
    }
  );
}
const Ho = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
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
      children: Ho[n]
    }
  );
}
const To = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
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
      children: To[n]
    }
  );
}
const jo = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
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
      children: jo[n]
    }
  );
}
const Zo = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zo[n]
    }
  );
}
const Lo = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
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
      children: Lo[n]
    }
  );
}
const $o = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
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
      children: $o[n]
    }
  );
}
const Vo = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Vo[n]
    }
  );
}
const Io = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function em({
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
      children: Io[n]
    }
  );
}
const Eo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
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
      children: Eo[n]
    }
  );
}
const Ro = {
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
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
      children: Ro[n]
    }
  );
}
const _o = {
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: _o[n]
    }
  );
}
const Do = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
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
      children: Do[n]
    }
  );
}
const Fo = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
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
      children: Fo[n]
    }
  );
}
const Oo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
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
      children: Oo[n]
    }
  );
}
const qo = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function zo({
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
      children: qo[n]
    }
  );
}
const Wo = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Uo({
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
      children: Wo[n]
    }
  );
}
const Yo = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function Go({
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
      children: Yo[n]
    }
  );
}
const Xo = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Qo({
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
      children: Xo[n]
    }
  );
}
const Ko = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Jo({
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
      children: Ko[n]
    }
  );
}
const el = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function tl({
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
      children: el[n]
    }
  );
}
const nl = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function al({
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
      children: nl[n]
    }
  );
}
const rl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function il({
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
      children: rl[n]
    }
  );
}
const sl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function ol({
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
      children: sl[n]
    }
  );
}
const om = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport"], In = 1632, ll = 1641, dl = 1643;
function La(e) {
  let n = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= In && s <= ll) {
      const l = String(s - In);
      n = r(n, l);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === dl || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
const Ne = {
  duration: {
    xs: 120,
    sm: 200,
    md: 280
  },
  exit: {
    sm: 120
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
  }
}, ze = Ne.brand.invite, Vt = Ne.exit.sm;
function cl() {
  return {
    "--ds-motion-invite-idle": `${ze.idle}ms`,
    "--ds-motion-invite-max-wait": `${ze["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${ze.ms}ms`,
    "--ds-motion-invite-signal-extra": `${ze["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${ze.offset}px`,
    "--ds-motion-exit-sm": `${Vt}ms`
  };
}
function Nt(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: i } = n, [s, l] = C(e), [d, m] = C(i), [u, p] = C(null);
  if (s !== e) {
    if (r) {
      const g = e != null && s !== null && s !== void 0 ? e > s ? "up" : "down" : "up", b = d ?? null;
      p((h) => ({ n: (h?.n ?? 0) + 1, dir: g, from: b }));
    }
    l(e), m(i);
  }
  const f = u?.n ?? null;
  return G(() => {
    if (f === null) return;
    const g = window.setTimeout(() => p(null), Ne.value.flash + 240);
    return () => window.clearTimeout(g);
  }, [f]), u ? {
    n: u.n,
    dir: u.dir,
    from: u.from,
    attrs: {
      "data-ds-value-swap": u.dir,
      "data-ds-value-n": String(u.n),
      ...a ? { "data-ds-value-flash": "anchor" } : null
    }
  } : { n: null, dir: "up", from: null, attrs: {} };
}
function At(e) {
  if (typeof e == "number" || e == null) return e;
  const n = La(e);
  if (n === "") return null;
  const a = Number(n);
  return Number.isFinite(a) ? a : null;
}
function fe({
  value: e,
  flow: n,
  debt: a,
  mode: r,
  trimZeros: i = !1,
  direction: s = "none",
  muted: l = !1,
  unknown: d = !1,
  size: m = "md",
  state: u = "idle",
  disabled: p = !1,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  const { hidden: N } = We(), y = N && e !== null && e !== void 0, v = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let k = s;
  s !== "none" && (v || y) && (v && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), k = "none");
  const A = k === "in" ? "in" : k === "out" ? "out" : n, w = Me(e, { flow: A, debt: a, hidden: y, mode: r, trimZeros: i, texts: me() }), B = Nt(At(e), {
    enabled: !y && u !== "loading",
    raw: e
  }), S = [
    "mds-money",
    `mds-money--${m}`,
    m === "lg" ? "mds-number-lg" : "",
    k === "in" ? "mds-money--in" : "",
    l ? "mds-money--muted" : "",
    d ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  if (G(() => {
    if (k !== "in" || !h || typeof h == "function") return;
    h.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [k, h]), u === "loading")
    return /* @__PURE__ */ t("span", { ref: h, id: g, style: b, className: S, "aria-busy": "true", "data-ds-check": "money", ...x, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const P = (M) => {
    const T = M === e ? w : Me(M, { flow: A, debt: a, hidden: y, mode: r, trimZeros: i, texts: me() });
    return ml(T, { hidden: y, unknown: d });
  };
  return /* @__PURE__ */ c("span", { ref: h, id: g, style: b, className: S, "data-ds-check": "money", ...x, children: [
    /* @__PURE__ */ c(
      "span",
      {
        className: ["mds-money-visual", B.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...B.attrs,
        children: [
          B.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: P(B.from ?? null) }, `o${B.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: P(e) }, `n${B.n ?? 0}`),
          B.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${B.n}`) : null
        ]
      },
      y ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: y || !d ? w.aria : o("l.unknown_balance") })
  ] });
}
function ml(e, n) {
  return /* @__PURE__ */ c(Q, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: o("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: me().missingGlyph }) : /* @__PURE__ */ c(Q, { children: [
      /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: e.hidden ? me().hiddenGlyph : /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
          e.sign,
          e.int
        ] }),
        e.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: e.frac }) : null
      ] }) }),
      /* @__PURE__ */ t("span", { className: "mds-money-unit", children: e.unit })
    ] })
  ] });
}
const lm = [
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
  "sizes",
  "trimZeros"
];
function ul({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m, visible: u } = We(), p = m ? Xr : Yr, f = o(m ? "button.showAmounts" : "button.hideAmounts"), g = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      "data-ds-check": "amount-visibility-toggle",
      ...d,
      type: "button",
      className: g,
      "aria-label": f,
      disabled: n,
      onClick: () => e?.(!u),
      children: /* @__PURE__ */ t(p, { size: 24 })
    }
  );
}
const dm = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function cm({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: u,
  "aria-label": p,
  ...f
}) {
  const g = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: u, id: d, style: m, className: g, "data-ds-check": "checkbox", ...f, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (b) => r?.(b.target.checked),
        "aria-label": p,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
  ] });
}
const mm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Qt() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function $a() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function Va(e) {
  const n = H(/* @__PURE__ */ new Map());
  Ze(() => {
    const a = e.current;
    if (!a) return;
    if (Qt() || $a()) {
      const l = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((d) => {
        const m = d.getAttribute("data-flip-key");
        m && l.set(m, d.getBoundingClientRect().top);
      }), n.current = l;
      return;
    }
    const r = /* @__PURE__ */ new Map(), i = a.querySelectorAll("[data-flip-key]");
    i.forEach((l) => {
      const d = l.getAttribute("data-flip-key");
      d && r.set(d, l.getBoundingClientRect().top);
    });
    const s = n.current;
    i.forEach((l) => {
      const d = l.getAttribute("data-flip-key");
      if (!d) return;
      const m = s.get(d), u = r.get(d);
      if (m === void 0 || u === void 0) return;
      const p = m - u;
      if (Math.abs(p) < 0.5) return;
      l.style.transition = "none", l.style.transform = `translateY(${p}px)`, (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (b) => window.setTimeout(() => b(performance.now()), 0))(() => {
        l.style.transition = "transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)", l.style.transform = "";
      });
      const g = (b) => {
        b.propertyName === "transform" && (l.style.transition = "", l.style.transform = "", l.removeEventListener("transitionend", g));
      };
      l.addEventListener("transitionend", g);
    }), n.current = r;
  });
}
const hl = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function En(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function Kt({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [i, s] = C(null), [l, d] = C(null), [m, u] = C(null), p = H(null), f = H(null);
  if (l !== e) {
    const h = l === null;
    d(e), h || s(e ? "grow" : a ? "shrink" : null);
  }
  Ze(() => {
    if (i === null) {
      const h = n.current;
      h && (p.current = h.getBoundingClientRect().height);
    }
  }), Ze(() => {
    if (i === null) return;
    const h = n.current, x = Qt() || $a(), N = (P, M) => `inset(0 0 ${Math.max(Math.round(M), 0)}px 0${P})`;
    if (x) {
      const P = window.setTimeout(() => s(null), Ne.duration.xs + 80);
      return () => window.clearTimeout(P);
    }
    if (!h) {
      const P = window.setTimeout(() => s(null), Ne.duration.sm + 60);
      return () => window.clearTimeout(P);
    }
    if (i === "grow") {
      const P = p.current ?? h.getBoundingClientRect().height, M = h.getBoundingClientRect().height;
      f.current = { h0: P, h1: M };
      const T = Math.max(M - P, 0), R = r ? ` round var(${r})` : "";
      if (T < 1) {
        const V = window.setTimeout(() => s(null), Ne.duration.sm + 80);
        return () => window.clearTimeout(V);
      }
      u({ inset: N(R, T), animate: !1 });
      let I = () => {
      }, F = 0;
      return I = En(() => {
        u({ inset: N(R, 0), animate: !0 }), F = window.setTimeout(() => {
          u(null), s(null);
        }, Ne.duration.md + 40);
      }), () => {
        I(), window.clearTimeout(F);
      };
    }
    const y = h.getBoundingClientRect().height, v = f.current?.h0 ?? y, k = Math.max(y - v, 0), A = r ? ` round var(${r})` : "";
    let w = () => {
    }, B = 0, S = 0;
    return k < 1 ? (B = window.setTimeout(() => {
      u(null), s(null);
    }, Ne.exit.sm + 40), () => window.clearTimeout(B)) : (B = window.setTimeout(() => {
      u({ inset: N(A, 0), animate: !1 }), w = En(() => {
        u({ inset: N(A, k), animate: !0 }), S = window.setTimeout(() => {
          u(null), s(null);
        }, Ne.duration.md + 40);
      });
    }, Ne.exit.sm), () => {
      window.clearTimeout(B), w(), window.clearTimeout(S);
    });
  }, [i, n, r]);
  const g = m ? {
    clipPath: m.inset,
    ...m.animate ? { transition: hl } : { transition: "none" }
  } : void 0;
  return { phase: i === "grow" ? "growing" : i === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: g, holding: i === "shrink" };
}
function pl({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: i
}) {
  const s = H(null), l = n && e.reveal !== void 0, { phase: d, clipStyle: m } = Kt({
    open: l,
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
      style: m,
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
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: ie({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        l ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function um({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = tt(), g = H(null);
  Va(g);
  const b = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: d, style: m, className: b, "data-ds-check": "radio", ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: ie({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: g, children: n.map((h) => /* @__PURE__ */ t(
      pl,
      {
        item: h,
        selected: h.value === a,
        disabled: i,
        groupName: f,
        onChange: r
      },
      h.value
    )) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", e) }) : null
  ] });
}
const hm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function fl({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: l, style: d, className: p, "data-ds-check": "toggle", ...u, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: i,
        onChange: (f) => r?.(f.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(Ve, { size: 14 }) }) }) })
  ] });
}
const pm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Ia({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = a.length > 0, f = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: d, className: f, "data-ds-check": "search-field", ...u, children: [
    /* @__PURE__ */ t(Aa, { size: 20 }),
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
        onChange: (g) => r?.(g.target.value)
      }
    ),
    p ? /* @__PURE__ */ t(
      gl,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function gl({ onClear: e }) {
  const { isPressed: n, pressProps: a } = U({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": o("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Je, { size: 20 })
    }
  );
}
const fm = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function St({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = tt(), h = Ie(() => `${b}-error`, [b]), x = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: u, style: p, className: x, "data-ds-check": "text-area", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: u ?? b, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: f,
        id: u ?? b,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: l,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? h : void 0,
        enterKeyHint: "enter",
        onChange: (N) => r?.(N.target.value),
        onInput: (N) => {
          const y = N.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ c("span", { id: h, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(et, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? ie({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: ie({ text: n }) }) }) : null
  ] });
}
const gm = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function Ea({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: l = !1,
  className: d,
  id: m,
  style: u,
  ref: p,
  useSystemKeyboard: f = !0,
  allowZero: g = !1,
  ...b
}) {
  const [h, x] = C(!1), N = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), y = h || a === "" ? a : Me(a, { mode: "detailed", texts: me() }).int + Me(a, { mode: "detailed", texts: me() }).frac, v = (A) => A === "" || !/^[0.]+$/.test(A) ? !1 : !g, k = (A) => {
    if (A.includes("-") || A.includes("−")) return;
    const w = La(A);
    v(w) || r?.(w);
  };
  return /* @__PURE__ */ c("div", { id: m, style: u, className: N, "data-ds-check": "amount-field", ...b, children: [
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
          inputMode: f ? "decimal" : "none",
          enterKeyHint: "next",
          value: y,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => x(!0),
          onBlur: () => x(!1),
          "data-long": y.length > 13 ? "true" : void 0,
          onChange: (A) => k(A.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: me().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const bm = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], De = {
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
function Fe({ value: e, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: l } = U({ onPress: i, disabled: r }), d = [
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
      "aria-label": o(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function bl({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = U({ onPress: a, onLongPress: r, disabled: n }), l = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      style: e,
      "aria-label": o("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t(is, { size: 24 })
    }
  );
}
function kl({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const u = e.includes("."), p = u ? (e.split(".")[1] ?? "").length : 0, f = u && p >= 3, g = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), b = (h) => r || h === "." && u || h !== "." && f;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: g,
      dir: "ltr",
      role: "group",
      "aria-label": o("keypad.srGroup"),
      "data-value": e,
      "data-ds-check": "amount-keypad",
      ...m,
      children: [
        /* @__PURE__ */ t(Fe, { value: "1", label: De[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: b("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(Fe, { value: "2", label: De[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: b("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(Fe, { value: "3", label: De[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: b("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          bl,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(Fe, { value: "4", label: De[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: b("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(Fe, { value: "5", label: De[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: b("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(Fe, { value: "6", label: De[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: b("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(Fe, { value: "7", label: De[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: b("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(Fe, { value: "8", label: De[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: b("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(Fe, { value: "9", label: De[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: b("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(Fe, { value: ".", label: De["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: b("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(Fe, { value: "0", label: De[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: b("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(Fe, { value: "000", label: De["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: b("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const km = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], it = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function vm({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const u = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), p = (f, g) => {
    const b = f === void 0 ? -1 : it.findIndex((h) => h.value === f);
    return it[(b + g + it.length) % it.length] ?? it[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: u,
      role: "radiogroup",
      "aria-label": o("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: it.map((f) => /* @__PURE__ */ t(
          vl,
          {
            segment: f,
            selected: f.value === e,
            disabled: a,
            onChange: n,
            walk: p
          },
          f.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: o("movementType.choose") }) : null
      ]
    }
  );
}
function vl({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: l } = U({ onPress: () => r?.(e.value), disabled: a }), d = [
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
      "aria-label": o(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const u = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (u === 0) return;
        m.preventDefault();
        const p = i(e.value, u);
        r?.(p.value);
        const f = m.currentTarget.parentElement;
        (f ? Array.from(f.querySelectorAll('[role="radio"]')) : [])[it.findIndex((b) => b.value === p.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: o(e.word) })
    }
  );
}
const xm = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function we({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: l,
  id: d,
  style: m,
  ref: u,
  children: p,
  ...f
}) {
  const { isPressed: g, pressProps: b } = U({ onPress: n, onLongPress: a, disabled: r }), { density: h } = An(), N = [
    "mds-icon-button",
    (i ?? h) === "large" ? "mds-icon-button--large" : "",
    s === "secondary" ? "mds-icon-button--secondary" : "",
    g ? "mds-icon-button--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: u,
      id: d,
      style: m,
      "data-ds-check": "icon-button",
      ...f,
      ...b,
      type: "button",
      className: N,
      "aria-label": e,
      disabled: r,
      children: [
        s === "secondary" ? /* @__PURE__ */ t("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
        p
      ]
    }
  );
}
const ym = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function ke({
  variant: e = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: l = "idle",
  onSaveShown: d,
  leading: m,
  trailing: u,
  onPress: p,
  onLongPress: f,
  disabled: g = !1,
  className: b,
  id: h,
  style: x,
  ref: N,
  children: y,
  ...v
}) {
  const k = l === "sending", A = s || k, { isPressed: w, pressProps: B } = U({
    onPress: p,
    onLongPress: f,
    disabled: g || A
  }), S = wa(A), P = l === "saved", M = H(d);
  G(() => {
    M.current = d;
  }, [d]);
  const T = H({ timer: null, fired: !0 });
  G(() => {
    if (!P || T.current.timer !== null && !T.current.fired) return;
    const V = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, O = V ? je.motion["save-hold-reduced"] : je.motion["save-hold"], W = V ? O : je.motion["check-draw"] + O, $ = { timer: null, fired: !1 };
    $.timer = window.setTimeout(() => {
      $.fired = !0, T.current = { timer: null, fired: !0 }, M.current?.();
    }, W), T.current = $;
  }, [P]), G(() => {
    l === "failed" && T.current.timer !== null && !T.current.fired && (window.clearTimeout(T.current.timer), T.current = { timer: null, fired: !0 });
  }, [l]);
  const R = An().density, I = i ?? R, F = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    I === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    w ? "mds-button--pressed" : "",
    k ? "mds-button--saving" : "",
    P ? "mds-button--saved" : "",
    b
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: N,
      id: h,
      style: x,
      "data-ds-check": "button",
      ...v,
      ...B,
      type: "button",
      className: F,
      disabled: g,
      "aria-busy": A || void 0,
      children: [
        S && !k ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : m ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: m }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: y }),
        u ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: u }) : null,
        k && S ? (
          /* ح24: the spinner replaces the LABEL — the label keeps its box
              (hidden) so the width never moves (criterion 1). */
          /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
        ) : null,
        P ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ c(Q, { children: [
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: o("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const wm = [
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
], Cn = /* @__PURE__ */ new Set();
function xl(e) {
  Cn.add(e);
}
function yl(e) {
  Cn.delete(e);
}
function wl() {
  return Cn.size;
}
const Bt = /* @__PURE__ */ new Set(), Ra = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Ra.seen = !0;
  },
  !0
);
const It = { until: 0 }, Nl = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    It.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > It.until || (It.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function ve({
  label: e,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  pages: i,
  onPageChange: s,
  header: l,
  headerActions: d,
  hideClose: m = !1,
  onDismiss: u,
  onClosed: p,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  const N = a === "full", y = H(null), v = H(null), [k, A] = C(0), [w, B] = C(!1), [S, P] = C(!1), [M, T] = C(!1), R = H(0), I = H(0), F = H(0), V = H(null), O = H(null), W = H(null), {
    onPointerDownCapture: $,
    onPointerUpCapture: j,
    ...E
  } = x, X = H(u);
  G(() => {
    X.current = u;
  }, [u]);
  const re = H(p);
  G(() => {
    re.current = p;
  }, [p]);
  const te = ue(() => {
    V.current?.focus?.(), X.current(), re.current?.();
  }, []), oe = ue(() => {
    N && (V.current = document.activeElement ?? null);
  }, [N]), [he] = C(() => /* @__PURE__ */ Symbol("sheet")), [ce] = C(() => (Bt.add(he), Bt.size >= 2 || wl() > 0 ? 2 : 1));
  G(
    () => () => {
      Bt.delete(he);
    },
    [he]
  );
  const ae = () => {
    const D = y.current?.querySelector(".mds-sheet-panel");
    return D ? D.getBoundingClientRect().height * $e("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [de, Pe] = C(0), Be = H(0), He = i !== void 0 && i.length > 0;
  G(() => {
    Be.current = de, s?.(de);
  }, [de, s]);
  const Le = ue(() => {
    if (S) return;
    N || (V.current = document.activeElement ?? null), P(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (L) => setTimeout(() => L(performance.now()), 0))(() => {
      const L = y.current?.querySelector(".mds-sheet-panel");
      if (!L) {
        te();
        return;
      }
      const K = getComputedStyle(L).transitionDuration, ee = K && K !== "0s" && K !== "";
      if (L.style.transform = "translateY(100%)", !ee) {
        te();
        return;
      }
      const se = String(K).split(",");
      let xe = 0;
      for (const _e of se) {
        const lt = parseFloat(_e);
        Number.isNaN(lt) || (xe = Math.max(xe, _e.includes("ms") ? lt : lt * 1e3));
      }
      let Ee = !1;
      const Ge = () => {
        Ee || (Ee = !0, L.removeEventListener("transitionend", Re), clearTimeout(Xe), te());
      }, Re = (_e) => {
        _e.target === L && Ge();
      }, Xe = setTimeout(Ge, Math.ceil(xe * 1.25) + 40);
      L.addEventListener("transitionend", Re);
    });
  }, [S, te, N]), q = ue(() => {
    if (He && Be.current > 0) {
      Pe((D) => Math.max(0, D - 1));
      return;
    }
    Le();
  }, [He, Le]), ge = H(() => {
  });
  G(() => {
    ge.current = q;
  }, [q]);
  const le = (D) => {
    if (!w) return;
    const L = performance.now(), K = L - F.current;
    K > 0 && (R.current = (D.clientY - I.current) / K), I.current = D.clientY, F.current = L, A(Math.max(0, D.clientY - ne.current));
  }, ne = H(0), J = (D) => {
    const L = D.target, K = y.current?.querySelector(".mds-sheet-body");
    if (!(K?.contains(L) && K && K.scrollTop > 0)) {
      if (S) {
        const se = y.current?.querySelector(".mds-sheet-panel");
        se && (se.style.transform = k ? `translateY(${k}px)` : ""), P(!1);
      }
      R.current = 0, I.current = D.clientY, F.current = performance.now(), B(!0), D.currentTarget.setPointerCapture?.(D.pointerId);
    }
  }, pe = () => {
    if (!w) return;
    B(!1);
    const D = k > ae(), L = R.current > $e("motion.gesture.sheet-dismiss-velocity");
    D || L ? q() : A(0);
  };
  G(() => {
    const D = (L) => {
      if (L.key !== "Escape") return;
      let K = null;
      for (const ee of Bt) K = ee;
      K === he && q();
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [q, he]), G(() => {
    if (!N) return;
    const D = y.current?.querySelector(".mds-sheet-body");
    if (!D) return;
    const L = () => T(D.scrollTop > 0);
    return D.addEventListener("scroll", L, { passive: !0 }), () => D.removeEventListener("scroll", L);
  }, [N]), G(() => {
    if (!N) return;
    oe();
    const D = typeof requestAnimationFrame == "function" ? (ee) => requestAnimationFrame(() => ee()) : (ee) => setTimeout(ee, 0), L = typeof cancelAnimationFrame == "function" ? (ee) => cancelAnimationFrame(ee) : (ee) => clearTimeout(ee), K = D(() => v.current?.focus());
    return () => L(K);
  }, []), G(() => {
    if (!N) return;
    const D = y.current;
    if (!D || typeof window > "u" || typeof document > "u" || getComputedStyle(D).position !== "fixed") return;
    const L = [];
    let K = D.parentElement;
    for (; K; ) {
      for (const ee of Array.from(K.parentElement?.children ?? []))
        ee !== K && ee instanceof HTMLElement && !ee.contains(D) && (ee.setAttribute("inert", ""), L.push(ee));
      K = K.parentElement;
    }
    return () => {
      for (const ee of L) ee.removeAttribute("inert");
    };
  }, []);
  const be = H(null), _ = H(0), Z = H(0);
  G(() => {
    if (_.current = performance.now(), typeof document > "u") return;
    const D = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", L = parseFloat(D);
    Z.current = Number.isNaN(L) ? 0 : D.includes("ms") ? L : L * 1e3;
  }, []);
  const Y = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    N ? "mds-sheet--size-full" : "",
    ce === 2 ? "mds-sheet--stacked" : "",
    w ? "mds-sheet--dragging" : "",
    S ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (D) => {
        y.current = D, D && (D.close = () => ge.current()), typeof h == "function" ? h(D) : h && (h.current = D);
      },
      id: g,
      style: b,
      className: Y,
      "data-ds-sheet-level": String(ce),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": He ? i[de].title : e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (D) => {
        O.current = W.current?.contains(D.target) ? D.pointerId : null, $?.(D);
      },
      onPointerUpCapture: (D) => {
        O.current === D.pointerId && (It.until = performance.now() + Nl), O.current = null, j?.(D);
      },
      ...E,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (D) => {
              be.current = D.pointerId;
            },
            onPointerUp: (D) => {
              be.current === D.pointerId && (be.current = null, !(performance.now() - _.current < Z.current) && q());
            },
            onPointerCancel: () => {
              be.current = null;
            },
            onClick: () => {
              Ra.seen || performance.now() - _.current < Z.current || q();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: W,
            className: "mds-sheet-panel",
            style: k ? { transform: `translateY(${k}px)` } : void 0,
            children: [
              N ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: M ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(ke, { variant: "text", className: "mds-sheet-back", onPress: q, children: [
                    /* @__PURE__ */ t(ht, {}),
                    o("a.back")
                  ] }),
                  /* @__PURE__ */ t(
                    "h2",
                    {
                      ref: v,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      tabIndex: -1,
                      children: e
                    }
                  )
                ] })
              ) : /* @__PURE__ */ c(Q, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (D) => {
                      ne.current = D.clientY - k, J(D);
                    },
                    onPointerMove: le,
                    onPointerUp: pe,
                    onPointerCancel: pe,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ c("header", { className: "mds-sheet-header", children: [
                        He && de > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ c(
                            ke,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: q,
                              children: [
                                /* @__PURE__ */ t(ht, {}),
                                o("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: He ? i[de].title : e })
                      ] })
                    ]
                  }
                ),
                m ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(we, { label: o("sheet.close"), onPress: q, children: /* @__PURE__ */ t(Pn, {}) }) }),
                d ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: d }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: He ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(de),
                  children: i.map((D, L) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        L === de ? "mds-sheet-page--current" : "",
                        L < de ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(L - de) },
                      "aria-label": D.title,
                      "aria-hidden": L === de ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: D.content
                    },
                    D.title
                  ))
                }
              ) : r })
            ]
          }
        )
      ]
    }
  );
}
const Nm = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Al = $e("motion.response-max-ms");
function _a({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: l = !1,
  unit: d,
  disabled: m = !1,
  className: u,
  id: p,
  style: f,
  ref: g,
  ...b
}) {
  const h = r ?? (l ? 1 : 0), x = n ?? h, N = m || (l ? x - 1 < h : x <= h), y = m || i !== void 0 && x >= i, v = () => String(l ? parseFloat(x.toFixed(3)) : x), [k, A] = C(!1), [w, B] = C(null), S = (j) => {
    const E = w ?? String(parseFloat(x.toFixed(3)));
    let X;
    if (j === "backspace")
      X = E.slice(0, -1);
    else {
      X = E + j;
      const te = X.split(".");
      if (te.length > 2 || te[1] !== void 0 && te[1].length > 3) return;
    }
    B(X);
    const re = Number.parseFloat(X);
    Number.isFinite(re) && (re < h || i !== void 0 && re > i || a?.(parseFloat(re.toFixed(3))));
  }, [P, M] = C(null), T = P ?? String(x), R = H(null), I = H(() => {
  }), F = H(n), V = ue(() => {
    R.current !== null && (clearInterval(R.current), R.current = null);
  }, []), O = ue(
    (j) => {
      M(null);
      const E = F.current ?? h, X = l ? E + j : E + j * s;
      X < h || i !== void 0 && X > i || a?.(Number.isInteger(X) ? X : Number(X.toFixed(3)));
    },
    [h, i, s, a, l]
  );
  G(() => {
    I.current = O, F.current = n;
  });
  const W = ue((j) => {
    V(), I.current(j), R.current = setInterval(() => I.current(j), Al);
  }, [V]);
  G(() => V, [V]);
  const $ = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: p,
      style: f,
      className: $,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": x,
      "data-ds-check": "quantity-stepper",
      ...b,
      children: [
        /* @__PURE__ */ t(
          Rn,
          {
            icon: /* @__PURE__ */ t(ls, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: N,
            step: () => O(-1),
            startRepeat: () => W(-1),
            stopRepeat: V
          }
        ),
        l ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ c("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: m,
                "aria-label": d ? `${e} ${v()} ${d}` : `${e} ${v()}`,
                "data-ds-check": "quantity-value",
                onClick: () => A(!0),
                children: v()
              }
            ),
            d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
          ] })
        ) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: T,
              disabled: m,
              onFocus: () => M(String(x)),
              onChange: (j) => {
                const E = j.currentTarget.value;
                M(E);
                const X = Number.parseInt(E, 10);
                Number.isFinite(X) && X >= h && (i === void 0 || X <= i) && a?.(X);
              },
              onBlur: () => {
                const j = Number.parseInt(P ?? "", 10), E = Number.isFinite(j) ? Math.min(Math.max(j, h), i ?? Number.MAX_SAFE_INTEGER) : x, X = Math.round(E / s) * s, re = Math.min(Math.max(X, h), i ?? Number.MAX_SAFE_INTEGER);
                re !== x && a?.(re), M(null);
              }
            }
          ),
          d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
        ] }),
        /* @__PURE__ */ t(
          Rn,
          {
            icon: /* @__PURE__ */ t(Rt, { size: 20 }),
            name: o("quantity.increase"),
            disabled: y,
            step: () => O(1),
            startRepeat: () => W(1),
            stopRepeat: V
          }
        ),
        l && k ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            ve,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                A(!1), B(null);
              },
              children: /* @__PURE__ */ t(
                kl,
                {
                  value: w ?? String(parseFloat(x.toFixed(3))),
                  onChange: S,
                  onLongPress: () => {
                    B(null), a?.(h);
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
function Rn({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: l, pressProps: d } = U({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    l ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: m,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (u) => {
        (u.key === " " || u.key === "Enter") && !u.repeat && (u.preventDefault(), i());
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
const Am = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Sl = {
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
function Ue(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > Hn(i, r)))
    return { year: i, month: r, day: a };
}
function Hn(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Ae(e) {
  return `${xt(e.day)}/${xt(e.month)}/${e.year}`;
}
function Te(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function st(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function qe(e) {
  const n = Ue(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function xt(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Pl(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Da(e, n) {
  const a = (Pl(e) - n + 7) % 7;
  return st(Te(e) - a);
}
function Fa(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function Bl(e) {
  return { year: e.year, month: e.month, day: Hn(e.year, e.month) };
}
function Jt(e, n) {
  const a = Ue(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Ae(Da(a, n)) };
  if (e.size === "month")
    return { ...e, start: Ae(Fa(a)) };
  if (e.size === "custom") {
    const r = Ue(e.end ?? e.start) ?? a, [i, s] = Te(a) <= Te(r) ? [a, r] : [r, a];
    return { size: "custom", start: Ae(i), end: Ae(s) };
  }
  return { ...e, start: Ae(a) };
}
function _t(e) {
  const n = Ue(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? st(Te(n) + 6) : e.size === "month" ? Bl(n) : Ue(e.end ?? e.start) ?? n : Pt();
}
function _n(e, n, a) {
  const r = Jt(e, n), i = Ue(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, l = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: Ae(l) };
  }
  if (r.size === "week")
    return { size: "week", start: Ae(st(Te(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Te(_t(r)) - Te(i) + 1, l = a * s;
    return {
      size: "custom",
      start: Ae(st(Te(i) + l)),
      end: Ae(st(Te(_t(r)) + l))
    };
  }
  return { size: "day", start: Ae(st(Te(i) + a)) };
}
function Ml(e, n, a) {
  return e === "month" ? { size: "month", start: Ae(Fa(a)) } : e === "week" ? { size: "week", start: Ae(Da(a, n)) } : { size: "day", start: Ae(a) };
}
function Cl(e, n) {
  return qe(e.start) === qe(n.start) && e.size === n.size;
}
function Pt() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Dt(e) {
  return o(Sl[e]);
}
function Ft(e) {
  return `${e.day} ${Dt(e.month)}`;
}
function Oa(e, n, a = Pt()) {
  const r = Jt(e, n), i = Ue(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = _t(r);
  return r.size === "month" ? {
    text: `${xt(i.month)}/${i.year}`,
    spoken: `${Dt(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Dn(i)} – ${Dn(s)}`,
    spoken: `${Ft(i)} ${o("period.spokenTo")} ${Fn(s, i)}`
  } : r.size === "custom" ? {
    text: `${Ae(i)} – ${Ae(s)}`,
    spoken: `${Ft(i)} ${o("period.spokenTo")} ${Fn(s, i)}`
  } : {
    text: Te(i) === Te(a) ? o("dateWord.today") : Ae(i),
    spoken: `${i.day} ${Dt(i.month)} ${i.year}`
  };
}
function Dn(e) {
  return `${xt(e.day)}/${xt(e.month)}`;
}
function Fn(e, n) {
  return e.year !== n.year ? `${Ft(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${Ft(e)} ${e.year}` : `${e.day} ${Dt(e.month)} ${e.year}`;
}
const kn = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], qa = {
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
function On(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: 1, attention: e.attention === !0 };
}
function za({
  month: e,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: l = "single",
  cellShape: d = "circle",
  today: m,
  collapsible: u = !1,
  collapsed: p,
  onCollapsedChange: f,
  onChange: g,
  className: b,
  id: h,
  style: x,
  ref: N,
  ...y
}) {
  const v = Ie(() => {
    if (m !== void 0) {
      const $ = /^(\d{4})-(\d{2})-(\d{2})$/.exec(m);
      if ($) return { year: +$[1], month: +$[2], day: +$[3] };
    }
    return Pt();
  }, [m]), k = Ie(() => {
    const $ = e.split("/");
    if ($.length === 2) {
      const j = Number.parseInt($[1], 10), E = Number.parseInt($[0], 10);
      if (Number.isFinite(j) && Number.isFinite(E) && E >= 1 && E <= 12)
        return { year: j, month: E };
    }
    return { year: v.year, month: v.month };
  }, [e, v.year, v.month]), A = Ie(
    () => jl(k.year, k.month, s),
    [k.year, k.month, s]
  ), w = l === "single" && typeof n == "string" ? n : void 0, B = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [S, P] = C(!1), M = p ?? S, T = ($) => {
    p === void 0 && P($), f?.($);
  }, R = w ?? B?.start ?? void 0, I = Ie(() => {
    const $ = R ?? Ae(v);
    return A.findIndex((j) => j.some((E) => E !== null && E.date === $));
  }, [A, R, v]), F = A.flat().find(($) => $ !== null)?.date, V = [
    "mds-month-grid",
    `mds-month-grid--${l}`,
    `mds-month-grid--${d}`,
    u ? "mds-month-grid--collapsible" : "",
    M ? "mds-month-grid--collapsed" : "",
    b
  ].filter(Boolean).join(" "), O = o("month.srGrid", { month: o(qa[k.month]), year: k.year }), W = ($) => {
    if (l === "single") {
      g?.($.date);
      return;
    }
    if (l === "range") {
      if (B === void 0 || B.start === void 0 || B.end !== void 0) {
        g?.({ start: $.date });
        return;
      }
      if (qe($.date) <= qe(B.start)) {
        g?.({ start: $.date });
        return;
      }
      g?.({ start: B.start, end: $.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: N,
      id: h,
      style: x,
      className: V,
      role: "grid",
      "aria-label": O,
      "data-month": `${String(k.month).padStart(2, "0")}/${k.year}`,
      onKeyDown: l === "view" ? void 0 : ($) => $l($),
      "data-ds-check": "month-grid",
      ...y,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: kn.map(($, j) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(kn[(j + s) % 7]) }, j)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-month-body",
            ...M ? { "data-collapsed-week": I } : {},
            children: (M ? [A[I >= 0 ? I : 0]] : A).map(
              ($, j) => /* @__PURE__ */ t(
                "div",
                {
                  className: ["mds-month-week", M ? "mds-month-week--collapsed" : ""].filter(Boolean).join(" "),
                  role: "row",
                  style: M && j === 0 && I > 0 ? { transform: "translateY(0)" } : void 0,
                  children: $.map((E, X) => {
                    if (!E)
                      return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, X);
                    const re = E.date === F;
                    return /* @__PURE__ */ t(
                      Tl,
                      {
                        day: E,
                        selected: w === E.date,
                        rangeStart: B?.start === E.date,
                        rangeEnd: B?.end === E.date,
                        inRange: B?.start !== void 0 && B?.end !== void 0 && qe(B.start) <= qe(E.date) && qe(E.date) <= qe(B.end),
                        count: On(a?.[E.date]).count,
                        attention: On(a?.[E.date]).attention,
                        cellShape: d,
                        collapsed: M,
                        disabled: r !== void 0 && qe(E.date) < qe(r) || i !== void 0 && qe(E.date) > qe(i),
                        focusable: re,
                        mode: l,
                        isToday: Te(E) === Te(v),
                        onPick: W
                      },
                      E.date
                    );
                  })
                },
                j
              )
            )
          }
        ),
        u ? /* @__PURE__ */ t(Hl, { collapsed: M, onToggle: () => T(!M) }) : null
      ]
    }
  );
}
function Hl({ collapsed: e, onToggle: n }) {
  const { isPressed: a, pressProps: r } = U({ onPress: n }), i = o(e ? "month.expandToMonth" : "month.collapseToWeek");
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
function Tl({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: l,
  cellShape: d,
  collapsed: m,
  disabled: u,
  focusable: p,
  mode: f,
  isToday: g,
  onPick: b
}) {
  const h = f !== "view" && !u, { isPressed: x, pressProps: N } = U({
    onPress: () => b(e),
    disabled: !h
  }), y = d === "square", v = d === "plain", k = y ? 1 : s, A = Zl(e, g, s, l, y), w = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    x ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), B = v && k < 1 ? null : /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-month-dots",
        k >= 1 ? "" : "mds-month-dots--empty",
        y && l ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        k >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        k >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        k >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), S = y ? /* @__PURE__ */ c("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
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
    B
  ] }) : v ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    S,
    y ? null : B
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: w,
      "aria-label": A,
      disabled: u,
      tabIndex: p ? 0 : -1,
      "data-day": e.date,
      ...h ? N : {},
      children: [
        S,
        y ? null : B
      ]
    }
  ) });
}
function jl(e, n, a) {
  const r = Hn(e, n), i = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= r; d += 1)
    s.push({ year: e, month: n, day: d, date: Ae({ year: e, month: n, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const l = [];
  for (let d = 0; d < s.length; d += 7) l.push(s.slice(d, d + 7));
  return l;
}
function Zl(e, n, a, r = !1, i = !1) {
  let s = o("month.srCell", {
    day: e.day,
    month: o(qa[e.month]),
    weekday: o(kn[Ll(e)])
  });
  return n && (s = o("month.srCellToday", { name: s, today: o("dateWord.today") })), i && r ? o("month.srCellAttention", { name: s }) : (a > 0 && (s = o("month.srCellCount", { name: s, counted: Wt(a, Nn.dayItems) })), s);
}
function Ll(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function $l(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Vl(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = Ae(st(Te(a) + r)), s = e.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function Vl(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const Sm = [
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
];
function Ye({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: i,
  disabled: s = !1,
  describedBy: l,
  caption: d,
  onRetry: m,
  leadingContent: u,
  leading: p = !0,
  trailing: f,
  className: g,
  id: b,
  style: h,
  ref: x,
  ...N
}) {
  const y = Zr(), v = y.keyboardHeight > 0 ? {
    bottom: `calc(${y.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", p ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: b,
      style: { ...v, ...h },
      className: k,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...N,
      children: [
        u ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: u }) : null,
        d ? m ? /* @__PURE__ */ t(ke, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: d }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: d })
        ) : null,
        /* @__PURE__ */ t(
          ke,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: i,
            disabled: s,
            "aria-describedby": l,
            leading: f,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Pm = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function en({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  let p = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), p = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...u,
      children: p.map((f) => /* @__PURE__ */ t(
        Il,
        {
          segment: f,
          selected: f.value === n,
          disabled: r || f.disabled === !0,
          onChange: a
        },
        f.value
      ))
    }
  );
}
function Il({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r(e.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "segmented-control",
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label mds-one-line", children: e.label })
      ]
    }
  );
}
const Bm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Wa = ["day", "week", "month"];
function El({
  value: e,
  items: n = Wa,
  max: a,
  weekStart: r = 0,
  today: i,
  trailing: s,
  onChange: l,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C(!1), h = Jt(e, r), x = Ie(() => {
    if (i !== void 0) {
      const S = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (S) return { year: +S[1], month: +S[2], day: +S[3] };
    }
    return Pt();
  }, [i]), N = Oa(h, r, x), y = _n(h, r, 1), v = Ue(a), k = v !== void 0 && Te(_t(y)) > Te(v), A = h.size === "day" || h.size === "week" || h.size === "month" ? Ml(h.size, r, x) : void 0, w = A !== void 0 && !Cl(h, A), B = ["mds-period-switcher", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: u, className: B, "data-size": h.size, "data-ds-check": "period-switcher", ...f, children: [
    /* @__PURE__ */ t(
      we,
      {
        label: o(qn(h.size, -1)),
        onPress: () => l?.(_n(h, r, -1)),
        children: /* @__PURE__ */ t(ht, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(_l, { text: N.text }) : /* @__PURE__ */ t(
      Rl,
      {
        name: o("period.srName", { spoken: N.spoken }),
        text: N.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      we,
      {
        label: o(qn(h.size, 1)),
        onPress: () => l?.(y),
        disabled: k,
        children: /* @__PURE__ */ t(Ke, { size: 24 })
      }
    ),
    w && A ? /* @__PURE__ */ t(
      ke,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => l?.(A),
        children: o(ql(h.size))
      }
    ) : null,
    s,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N.spoken }),
    g && n.length > 1 ? /* @__PURE__ */ t(
      Dl,
      {
        value: h,
        items: n,
        weekStart: r,
        onResize: (S) => {
          l?.(S), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Rl({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ie({ text: n }) }, n),
    /* @__PURE__ */ t(pt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function _l({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ie({ text: e }) }, e) });
}
function Dl({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, l] = C(!1), d = Wa.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: o(Ol(m))
  }));
  return /* @__PURE__ */ c(ve, { label: o("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      en,
      {
        label: o("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r(Jt({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(Fl, { armed: s, onArm: () => l(!0) }) : null,
    s ? /* @__PURE__ */ t(Ye, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Fl({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = U({ onPress: n }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: i, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function Ol(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function qn(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function ql(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Mm = [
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
function Ua({ label: e, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [l, d] = C(() => {
    const u = Ue(n) ?? Pt();
    return { size: "month", start: `01/${String(u.month).padStart(2, "0")}/${u.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ c(ve, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(El, { items: ["month"], value: l, onChange: d }),
    /* @__PURE__ */ t(
      za,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: zl(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (u) => typeof u == "string" && i?.(u)
      },
      m
    )
  ] });
}
function zl(e, n) {
  const a = Ue(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function Cm({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [b, h] = C(!1), x = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), N = n !== void 0 ? Oa({ size: "day", start: n }, 0).spoken : void 0, y = N !== void 0 ? o("datePicker.srName", { label: e, date: N }) : e;
  return /* @__PURE__ */ c("span", { ref: f, id: u, style: p, className: x, "data-ds-check": "date-picker", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Wl,
      {
        name: y,
        text: n,
        disabled: l,
        error: d === "error",
        onOpen: () => h(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    b ? /* @__PURE__ */ t(
      Ua,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (v) => {
          i?.(v), h(!1);
        },
        onDismiss: () => h(!1)
      }
    ) : null
  ] });
}
function Wl({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: l,
  onClearValue: d
}) {
  const { isPressed: m, pressProps: u } = U({ onPress: i, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    m ? "mds-picker-field-box--pressed" : "",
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
        ...u,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: ie({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(Yt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && s ? /* @__PURE__ */ t(we, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(Je, { size: 20 }) }) : null
  ] });
}
const Hm = [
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
function nn(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function Tm({
  label: e,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [b, h] = C(!1), x = a.some((k) => k.value === n), N = n !== void 0 && !x ? n : void 0, y = (k) => {
    const A = nn(k), w = nn(r), B = nn(i);
    return !!(Number.isFinite(A) && Number.isFinite(w) && A < w || Number.isFinite(A) && Number.isFinite(B) && A > B);
  }, v = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: v,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...g,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((k) => /* @__PURE__ */ t(
            Ul,
            {
              item: k,
              selected: k.value === n,
              disabled: l || y(k.value),
              onChange: s
            },
            k.value
          )),
          /* @__PURE__ */ t(
            Yl,
            {
              customDate: N,
              disabled: l,
              onChange: s,
              onOpenSheet: () => h(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        b ? /* @__PURE__ */ t(
          Ua,
          {
            label: o("dateQuick.other"),
            value: N,
            min: r,
            max: i,
            onChange: (k) => {
              s?.(k), h(!1);
            },
            onDismiss: () => h(!1)
          }
        ) : null
      ]
    }
  );
}
function Ul({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r?.(e.value), disabled: a }), l = [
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
      className: l,
      "aria-checked": n,
      "aria-label": o("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(Ve, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function Yl({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: l } = U({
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
      "aria-label": i ? e : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: i ? /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t(Ve, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: ie({ text: e }) })
      ] }) : /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t(Yt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const jm = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Gl(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Ya(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${Gl(r)}`;
  return {
    text: `${l} ${o(i ? "time.am" : "time.pm")}`,
    spoken: `${l} ${o(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const zn = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Zm({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [b, h] = C(!1), x = n !== void 0 ? Ya(n) : void 0, N = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: f, id: u, style: p, className: N, "data-ds-check": "time-picker", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Xl,
      {
        label: e,
        formatted: x,
        disabled: l,
        error: d === "error",
        onOpen: () => h(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    b ? /* @__PURE__ */ t(
      Ql,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (y) => {
          s?.(y), h(!1);
        },
        onDismiss: () => h(!1)
      }
    ) : null
  ] });
}
function Xl({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = U({ onPress: i, disabled: a }), u = n ? o("timePicker.srName", { label: e, time: n.spoken }) : e, p = [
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
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(Gt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(we, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Je, { size: 20 }) }) : null
  ] });
}
function Ql({
  label: e,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = C(n), [u, p] = C(n !== void 0 && n >= 720 ? "pm" : "am"), f = d !== void 0 ? Ya(d) : void 0, g = u === "am", b = Kl(a), h = (v) => (r === void 0 || v >= r) && (i === void 0 || v <= i), x = (v) => b.some((k) => h(an(v, k, g))), N = (v) => zn.some((k) => h(an(k, v, g))), y = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ c(ve, { variant: "form", label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: f ? f.text : o("money.missing") }) }),
    /* @__PURE__ */ t(
      en,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: u,
        onChange: (v) => {
          if (p(v === "pm" ? "pm" : "am"), d === void 0) return;
          const k = Math.floor(d / 60), A = k % 12 === 0 ? 12 : k % 12, w = v === "pm" ? 12 : 0, B = A % 12 + w;
          m(B * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      Wn,
      {
        title: o("time.hour"),
        options: zn.map((v) => ({
          value: String(v),
          label: String(v),
          disabled: !x(v)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (v) => {
          const k = Number.parseInt(v, 10), A = d === void 0 ? 0 : d % 60;
          m(an(k, A, g));
        }
      }
    ),
    /* @__PURE__ */ t(
      Wn,
      {
        title: o("time.minutes"),
        options: b.map((v) => ({
          value: String(v),
          label: v < 10 ? `0${v}` : String(v),
          disabled: !N(v)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (v) => {
          const k = Number.parseInt(v, 10), A = d === void 0 ? 12 : Math.floor(d / 60);
          m(A * 60 + k);
        }
      }
    ),
    /* @__PURE__ */ t(Ye, { label: o("timePicker.apply"), onPress: y, disabled: d === void 0, leading: !0 })
  ] });
}
function an(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function Kl(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Wn({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((i) => /* @__PURE__ */ t(
      Jl,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Jl({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: () => a(e.value), disabled: e.disabled }), s = [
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
const Lm = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function ed(e) {
  return e === 1 ? o("duration.hourOne") : e === 2 ? o("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function td(e) {
  return e === 1 ? o("duration.minuteOne") : e === 2 ? o("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function vn(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(ed(a)), r === 30 && a > 0 ? i.push(o("duration.half")) : r > 0 && i.push(`${a > 0 ? o("duration.and") : ""}${td(r)}`), i.join(" ");
}
const nd = [15, 30, 45, 60, 90, 120, 180, 240];
function $m({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: l = !1,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C(!1), h = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: m, style: u, className: h, "data-ds-check": "duration-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      ad,
      {
        label: e,
        text: n !== void 0 ? vn(n) : void 0,
        disabled: l,
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ t(
      rd,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: i,
        onApply: (x) => {
          s?.(x), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function ad({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: l, pressProps: d } = U({ onPress: r, disabled: a }), m = n ? o("durationPicker.srName", { label: e, duration: n }) : e, u = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: u,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ t(we, { label: o("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(Je, { size: 20 }) }) : null
  ] });
}
function rd({
  label: e,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = C(n), u = d !== void 0 ? vn(d) : void 0;
  return /* @__PURE__ */ c(ve, { label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: u ?? o("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: nd.map((p) => /* @__PURE__ */ t(
      id,
      {
        label: vn(p),
        selected: d === p,
        onChange: () => m(p)
      },
      p
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ t(
        _a,
        {
          label: o("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (p) => m(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: u ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: u ?? "" })
    ] }),
    /* @__PURE__ */ t(
      Ye,
      {
        label: o("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function id({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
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
const Vm = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Tn({
  label: e,
  icon: n,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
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
const Im = ["default", "withIcon", "withAction"], sd = {
  done: Ha,
  waiting: Ri
};
function od(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Se({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = i === "done" || i === "waiting" ? sd[i] : null, [g, b] = C(
    r ? "loading" : "loaded"
  ), [h, x] = C(r);
  h !== r && (x(r), b(r ? "loading" : "loaded"));
  const N = !!r && g !== "failed", y = s ? void 0 : a ? od(a) : void 0, v = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: d, style: m, className: v, "aria-hidden": "true", "data-ds-check": "entity-mark", ...p, children: [
    N ? /* @__PURE__ */ t(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => b("loaded"),
        onError: () => b("failed")
      }
    ) : s ?? (y ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: y }) : null),
    f ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(f, { size: 14 }) }) : null
  ] });
}
const Em = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function ld(e, n) {
  if (n) return Ne.landed.reduced.hold + Ne.landed.reduced.fade;
  const a = Ne.landed[e];
  return a.hold + a.fade;
}
function dd(e, n, a) {
  const [r, i] = C(!1);
  G(() => {
    if (typeof window.matchMedia != "function") return;
    const l = window.matchMedia("(prefers-reduced-motion: reduce)"), d = () => i(Qt());
    return d(), l.addEventListener("change", d), () => l.removeEventListener("change", d);
  }, []);
  const s = H(() => {
  });
  G(() => {
    s.current = a;
  }, [a]), G(() => {
    if (!e) return;
    const l = ld(n, r), d = window.setTimeout(() => s.current(), l);
    return () => window.clearTimeout(d);
  }, [e, n, r]);
}
function nt(e, n) {
  dd(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
}
function at(e) {
  const n = {};
  return e.id && (n["data-flip-key"] = e.id), e.landed !== void 0 && e.landed !== !1 && (n["data-ds-landed"] = e.landed), e.presence !== void 0 && e.presence !== "present" && (n["data-ds-presence"] = e.presence), n;
}
function rt(e) {
  return (n) => {
    n.target === n.currentTarget && (n.animationName === "mds-presence-enter" || n.animationName === "mds-presence-leave") && e?.();
  };
}
function Un(e) {
  return e != null && typeof e != "string";
}
function Qe({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  highlight: s,
  trailing: l,
  selected: d = !1,
  onPress: m,
  landed: u = !1,
  onLandedEnd: p,
  presence: f,
  onPresenceEnd: g,
  disabled: b = !1,
  className: h,
  id: x,
  style: N,
  ref: y,
  ...v
}) {
  const { isPressed: k, pressProps: A } = U({ onPress: () => m?.(), disabled: b }), w = m !== void 0;
  nt(u, p);
  const B = [
    "mds-object-row",
    Un(e) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    u ? "mds-object-row--landed" : "",
    d ? "mds-object-row--current" : "",
    b ? "mds-object-row--disabled" : "",
    w ? "" : "mds-object-row--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    w ? "button" : "div",
    {
      ref: y,
      id: x,
      style: N,
      type: w ? "button" : void 0,
      className: B,
      disabled: w ? b : void 0,
      ...w ? A : {},
      "aria-current": d ? "true" : void 0,
      "data-ds-check": "object-row",
      ...at({ id: x, landed: u, presence: f }),
      onAnimationEnd: rt(g),
      ...v,
      children: [
        e === void 0 || e === !1 ? null : Un(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : (
          /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
             string leading = the letter) — an operational row never grows
             an EntityMark from its label by default. */
          /* @__PURE__ */ t(
            Se,
            {
              size: "md",
              tone: n,
              value: typeof e == "string" ? e : void 0
            }
          )
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && s && a.includes(s) ? a.split(s).flatMap((P, M, T) => [
            P,
            M < T.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: s }, M) : null
          ]) : a }),
          r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof r == "string" ? ie({ text: r }) : r }) : null
        ] }),
        i !== void 0 || l ? /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          i !== void 0 ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-object-row-value",
                "mds-type-amount-row",
                /* القرار 21 (#51): «والمجموع بلونه» — a plain-text value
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
          l ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof l == "string" ? ie({ text: l }) : l }) : null
        ] }) : null
      ]
    }
  );
}
const Rm = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function z({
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
const _m = ["body", "caption", "hero", "mark"], cd = [0, 1, 2];
function Dm({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [b, h] = C(!1), x = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), N = n !== void 0 ? o("party.srName", { label: e, name: n.label }) : o("party.srNone", { label: e });
  return /* @__PURE__ */ c("span", { ref: f, id: u, style: p, className: x, "data-ds-check": "party-picker", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      md,
      {
        name: N,
        party: n,
        disabled: l,
        error: d === "error",
        onOpen: () => h(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    b ? /* @__PURE__ */ t(
      ud,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (y) => {
          s?.(y), h(!1);
        },
        onDismiss: () => h(!1)
      }
    ) : null
  ] });
}
function md({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = U({ onPress: i, disabled: a }), u = [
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
        className: u,
        "aria-label": e,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t(Se, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(we, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Je, { size: 20 }) }) : null
  ] });
}
function ud({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: l
}) {
  const [d, m] = C(""), u = H(null);
  G(() => {
    u.current?.querySelector("input")?.focus();
  }, []);
  const p = d.trim().toLowerCase(), f = p ? a.filter((x) => x.label.toLowerCase().includes(p)) : a, g = p && a.some((x) => x.label.trim().toLowerCase() === p), b = d.trim(), h = b !== "" && !g;
  return /* @__PURE__ */ t(ve, { label: e, onDismiss: l, children: /* @__PURE__ */ c("div", { ref: u, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Ia,
      {
        label: e,
        placeholder: o("search.in", { area: e }),
        value: d,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: cd.map((x) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(z, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] })
    ] }, x)) }) : f.length === 0 && !h ? a.length === 0 ? /* @__PURE__ */ t(Tn, { label: o("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      h ? /* @__PURE__ */ t(
        pd,
        {
          name: b,
          role: r,
          onPick: () => s({ value: b, label: b })
        }
      ) : null,
      f.map((x) => /* @__PURE__ */ t(
        hd,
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
function hd({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    Qe,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(fe, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(Ve, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function pd({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = o("party.add", { name: e, role: o(l) }), m = o("party.srAdd", { name: e, role: o(l) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Rt, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const Fm = [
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
function Om({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C(!1), h = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: u, className: h, "data-count": n.length, "data-ds-check": "fund-picker", ...f, children: [
    n.length === 1 ? /* @__PURE__ */ t(fd, { fund: n[0], direction: r, disabled: s, onOpen: () => b(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      gd,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ t(Q, { children: /* @__PURE__ */ t(
      kd,
      {
        label: e,
        fund: n.find((x) => x.value === a),
        disabled: s,
        onOpen: () => b(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    g ? /* @__PURE__ */ t(
      vd,
      {
        label: e,
        items: n,
        value: a,
        onPick: (x) => {
          i?.(x), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function fd({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: l, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function gd({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = We();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((l) => /* @__PURE__ */ t(
      bd,
      {
        fund: l,
        selected: l.value === a,
        hidden: s,
        disabled: r,
        onChange: () => i?.(l.value)
      },
      l.value
    )) })
  ] });
}
function bd({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: l } = U({ onPress: i, disabled: r || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = e.label;
  if (e.balance !== void 0) {
    const u = Me(e.balance, { hidden: a, texts: me() });
    m = o("fund.srChip", { name: m, balance: u.aria });
  }
  return e.disabled && (m = o("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(fe, { value: e.balance }) }) : null
      ]
    }
  );
}
function kd({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: l, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ c(Q, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function vd({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ t(ve, { label: e, onDismiss: i, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const l = s.disabled;
    return /* @__PURE__ */ t(
      Qe,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(fe, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(Ve, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const qm = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function jn({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  onPress: i,
  onDismiss: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = H(null);
  return G(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: d,
      style: m,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...p,
      children: /* @__PURE__ */ c(
        ve,
        {
          label: e,
          header: null,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(Mn, {}) }) : null,
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                ke,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ t(
                ke,
                {
                  variant: r ? "danger" : "primary",
                  className: "mds-confirm-sheet-confirm",
                  onPress: i,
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
const zm = [
  "default",
  "focused",
  "pressed"
], xd = {
  done: Sa,
  waiting: Pa,
  problem: Bn,
  info: Bi,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: Ci
}, yd = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ye({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = xd[e], u = a !== void 0 ? a : m ? /* @__PURE__ */ t(m, { size: 14 }) : null, p = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: l, id: i, style: s, className: p, "data-ds-check": "status-badge", ...d, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    u,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? o(yd[e]) })
  ] }, e) });
}
const Wm = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], wd = 5 * 1024 * 1024, rn = "image/jpeg,image/png,image/webp", Nd = ["image/jpeg", "image/png", "image/webp"], Yn = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Um({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C([]), [h, x] = C(void 0), [N, y] = C(void 0), [v, k] = C(void 0), A = H(null), w = H(null), B = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", d].filter(Boolean).join(" "), S = H(""), [P, M] = C(""), T = (F) => {
    if (!F || F.length === 0) return;
    const V = [], O = [];
    for (const W of Array.from(F)) {
      if (W.size > wd) {
        V.includes("photo.tooBig") || V.push("photo.tooBig");
        continue;
      }
      if (!Nd.includes(W.type)) {
        V.includes("photo.badType") || V.push("photo.badType");
        continue;
      }
      if (!r && n.length + O.length >= a) {
        V.includes("photo.tooMany") || V.push("photo.tooMany");
        continue;
      }
      O.push({ value: `${W.name}-${W.size}`, url: URL.createObjectURL(W), state: "uploading" });
    }
    O.length > 0 ? (b(V.filter((W) => W !== "photo.tooMany" || O.length === 0)), S.current = o("photo.srUploading"), M(S.current), i?.(r ? [O[0]] : [...n, ...O]), V.length > 0 && b(V)) : b(V);
  }, R = (F, V) => {
    const O = n.findIndex((j) => j.value === F), W = O + V;
    if (O < 0 || W < 0 || W >= n.length) return n;
    const $ = [...n];
    return [$[O], $[W]] = [$[W], $[O]], $;
  }, I = n.find((F) => F.value === h);
  if (r) {
    const F = n[0], V = F && F.state !== "uploading" && F.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: p, id: m, style: u, className: B, ...f, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        F ? /* @__PURE__ */ t(
          Xn,
          {
            item: F,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => x(F.value),
            onRetry: () => i?.(
              n.map((O) => O.value === F.value ? { ...O, state: "uploading" } : O)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Gn, { disabled: s, onOpen: () => A.current?.click(), single: !0 }),
        V ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          ke,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => A.current?.click(),
            children: o("photo.changePhoto")
          }
        ) }) : F ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            ke,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => w.current?.click(),
              children: o("photo.shootNow")
            }
          ),
          /* @__PURE__ */ t(
            ke,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => A.current?.click(),
              children: o("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      g.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: g.map((O) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: o(Yn[O]) }, O)) }) : null,
      l === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: P }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: A,
          type: "file",
          accept: rn,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (O) => {
            T(O.target.files), O.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ t(
        "input",
        {
          ref: w,
          type: "file",
          accept: rn,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (O) => {
            T(O.target.files), O.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: u, className: B, ...f, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Gn,
        {
          disabled: s,
          onOpen: () => A.current?.click()
        }
      ) : null,
      n.map((F, V) => /* @__PURE__ */ t(
        Xn,
        {
          item: F,
          index: V,
          total: n.length,
          disabled: s,
          dragging: v === F.value,
          onMenu: () => x(F.value),
          onRetry: () => i?.(
            n.map((O) => O.value === F.value ? { ...O, state: "uploading" } : O)
          ),
          onDragStart: () => k(F.value),
          onDragOver: (O) => {
            if (O !== F.value) {
              const W = n.findIndex((j) => j.value === F.value), $ = n.findIndex((j) => j.value === O);
              if (W >= 0 && $ >= 0) {
                const j = [...n];
                [j[W], j[$]] = [j[$], j[W]], i?.(j);
              }
            }
          },
          onDragEnd: () => k(void 0)
        },
        F.value
      ))
    ] }),
    g.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: g.map((F) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: o(Yn[F]) }, F)) }) : null,
    l === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: P }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: A,
        type: "file",
        accept: rn,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (F) => {
          T(F.target.files), F.target.value = "";
        }
      }
    ),
    I ? /* @__PURE__ */ t(ve, { label: e, onDismiss: () => x(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      sn(I, n) > 0 ? /* @__PURE__ */ t(Mt, { label: o("photo.makeCover"), onPress: () => {
        i?.([I, ...n.filter((F) => F.value !== I.value)]), x(void 0);
      } }) : null,
      sn(I, n) > 0 ? /* @__PURE__ */ t(Mt, { label: o("photo.moveEarlier"), onPress: () => {
        i?.(R(I.value, -1)), x(void 0);
      } }) : null,
      sn(I, n) < n.length - 1 ? /* @__PURE__ */ t(Mt, { label: o("photo.moveLater"), onPress: () => {
        i?.(R(I.value, 1)), x(void 0);
      } }) : null,
      /* @__PURE__ */ t(Mt, { label: o("photo.delete"), danger: !0, onPress: () => {
        y(I.value), x(void 0);
      } })
    ] }) }) : null,
    N ? /* @__PURE__ */ t(
      jn,
      {
        label: o("photo.confirmTitle"),
        caption: o("photo.confirmCaption"),
        value: o("photo.delete"),
        onPress: () => {
          i?.(n.filter((F) => F.value !== N)), y(void 0);
        },
        onDismiss: () => y(void 0)
      }
    ) : null
  ] });
}
function sn(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Gn({ disabled: e, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = U({ onPress: n, disabled: e }), s = [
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
      "aria-label": o("photo.add"),
      disabled: e,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ t(Xt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function Xn({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: l,
  onRetry: d,
  onDragStart: m,
  onDragOver: u,
  onDragEnd: p
}) {
  const f = n === 0 && !s, g = e.state === "uploading", b = e.state === "failed", h = s ? o("photo.srSingle") : f ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: x } = U({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || g
  }), N = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    g ? "mds-photo-photo--uploading" : "",
    b ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return G(() => {
    if (b) {
      const y = document.createElement("span");
      y.className = "mds-visually-hidden", y.setAttribute("role", "alert"), y.textContent = o("photo.srFailed"), document.body.appendChild(y);
      const v = window.setTimeout(() => y.remove(), 100);
      return () => {
        window.clearTimeout(v), y.remove();
      };
    }
  }, [b]), /* @__PURE__ */ c(
    "div",
    {
      className: N,
      role: s ? void 0 : "listitem",
      "aria-label": b ? o("photo.srTileFailed", { name: h }) : h,
      onPointerOver: !s && i ? (y) => {
        const v = y.currentTarget.dataset.photo;
        v && u(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...i ? {} : x, onPointerUp: i ? p : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        f ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(ye, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !g && !b && !s ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(we, { label: o("photo.more"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ut, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        b ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(we, { label: o("photo.retry"), onPress: d, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ba, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Mt({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const Ym = [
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
], Qn = 60, Ad = 50, Sd = [0.4, 0.7, 1, 0.6, 0.35];
function Pd({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const [f, g] = C(!1), [b, h] = C(0), [x, N] = C(!0), [y, v] = C(void 0), k = H(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [w, B] = C("");
  G(() => {
    if (!f) return;
    const R = window.setInterval(() => {
      h((I) => I + 1 >= Qn ? (g(!1), v(o("voice.endedAtMinute")), B(o("voice.endedAtMinute")), Qn) : I + 1);
    }, 1e3);
    return () => window.clearInterval(R);
  }, [f]), G(() => {
    !f && b > 0 && k.current?.focus();
  }, [f, b]);
  const S = () => {
    h(0), N(!0), v(void 0), g(!0), B(o("voice.started"));
  }, P = () => {
    g(!1), (e === void 0 || e === "") && N(!1), B(o("voice.ended"));
  }, M = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`, T = b >= Ad;
  return /* @__PURE__ */ c("div", { ref: u, id: d, style: m, className: A, "data-ds-check": "voice-input", ...p, children: [
    f ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Sd.map((R, I) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": R }, I)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: T ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        M,
        T ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(we, { label: o("voice.stop"), onPress: P, children: /* @__PURE__ */ t(ja, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(we, { label: o("voice.start"), onPress: S, disabled: r || n === "loading", children: /* @__PURE__ */ t(Ta, { size: 24 }) }) : null,
      e !== void 0 || !x || b > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          St,
          {
            label: o("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: k
          }
        ),
        /* @__PURE__ */ t(ke, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: o("voice.send") })
      ] }) : null
    ] }),
    x ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    y ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: y }) : null,
    i ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: w })
  ] });
}
const Gm = [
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
], Kn = $e("quality.slide-confirm-ratio"), Bd = $e("motion.hold-confirm.ms"), Md = $e("motion.press-cancel-px");
function Cd() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Hd = { max: 0, direction: "rtl" };
function Xm({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const u = H(null), p = H(null), [f, g] = C(0), [b, h] = C(!1), [x, N] = C(!1), [y, v] = C(!1), [k, A] = C(Hd), [w, B] = C(!1), S = H({ x: 0, moved: !1 }), P = H(void 0), M = ue(() => {
    const ae = u.current?.getBoundingClientRect(), de = p.current?.getBoundingClientRect();
    if (!ae || !de || ae.width <= de.width) return k;
    const Pe = {
      max: ae.width - de.width,
      direction: window.getComputedStyle(u.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (Pe.max !== k.max || Pe.direction !== k.direction) && A(Pe), Pe;
  }, [k]);
  Ze(() => {
    M();
  }), Ze(() => {
    if (typeof ResizeObserver > "u") return;
    const ae = new ResizeObserver(() => M());
    return u.current && ae.observe(u.current), () => ae.disconnect();
  }, [M]);
  const T = r !== "idle", [R, I] = C(T);
  R !== T && (I(T), T || (g(0), B(!1))), G(
    () => () => window.clearTimeout(P.current),
    []
  );
  const F = () => {
    window.clearTimeout(P.current), N(!1), v(!1), B(!0), S.current.moved = !0;
    const ae = M();
    g(ae.max), n?.();
  }, V = () => {
    N(!0), P.current = window.setTimeout(() => {
      F();
    }, Bd);
  }, O = () => {
    window.clearTimeout(P.current), N(!1);
  }, W = (ae) => {
    a || r !== "idle" || (M(), S.current = { x: ae.clientX, moved: !1 }, B(!1), h(!0), ae.currentTarget.setPointerCapture?.(ae.pointerId), V());
  }, $ = (ae) => {
    if (!b) return;
    const de = ae.clientX - S.current.x;
    Math.abs(de) > Md && (S.current.moved = !0, O());
    const Pe = k.direction === "rtl" ? -de : de, Be = Math.min(Math.max(Pe, 0), k.max);
    g(Be);
  }, j = (ae, de) => {
    if (!b || (ae.currentTarget.releasePointerCapture?.(ae.pointerId), h(!1), O(), w)) return;
    const Pe = k.max > 0 ? f / k.max : 0;
    de && Pe >= Kn ? (g(k.max), F()) : (de || (S.current.moved = !1), g(0));
  }, E = () => {
    if (S.current.moved) {
      S.current.moved = !1;
      return;
    }
    a || r !== "idle" || b || w || (O(), v(!0));
  }, X = (ae) => {
    u.current = ae, typeof d == "function" ? d(ae) : d && (d.current = ae);
  }, re = T || w ? k.max : f, te = k.max > 0 ? re / k.max : 0, oe = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    b ? "mds-slide-confirm--dragging" : "",
    x ? "mds-slide-confirm--holding" : "",
    !T && !w && te >= Kn && k.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), ce = {
    transform: `translateX(${(k.direction === "rtl" ? -1 : 1) * re}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: b || Cd() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: X,
        type: "button",
        id: s,
        style: l,
        className: oe,
        disabled: a,
        "aria-disabled": T || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": o("slide.srName", { label: e }),
        onClick: E,
        "data-ds-check": "slide-to-confirm",
        ...m,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - te, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: ce,
              onPointerDown: W,
              onPointerMove: $,
              onPointerUp: (ae) => j(ae, !0),
              onPointerCancel: (ae) => j(ae, !1),
              children: [
                x ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 24 }) }) : /* @__PURE__ */ t(Ke, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ t(
      jn,
      {
        label: e,
        caption: o("slide.confirmCaption"),
        value: o("slide.confirmValue"),
        onPress: F,
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
const Qm = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Ce({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  flip: s = !1,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = H(null);
  Va(f);
  const g = (h) => {
    f.current = s ? h : null, typeof u == "function" ? u(h) : u && (u.current = h);
  }, b = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: s ? g : u, id: d, style: m, className: b, "data-ds-check": "surface", ...p, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Km = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function ut({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), h = u ? `${u}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: f, id: u, style: p, className: b, "data-ds-check": "text-field", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: h, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: h,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: l,
        placeholder: i,
        "aria-label": u ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (x) => r?.(x.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(Bn, { size: 14 }) : null,
      ie({ text: n })
    ] }) : null
  ] });
}
const Jm = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function on(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const Td = /\D+/g;
function jd(e) {
  const n = e.replace(Td, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const Zd = /^\d+(?:\.\d{1,3})?$/;
function Ld(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !Zd.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function Jn(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function eu({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  model: l = "range",
  firstFrom: d,
  minItems: m,
  maxItems: u,
  lockStructure: p = !1,
  unitForms: f,
  className: g,
  id: b,
  style: h,
  ref: x,
  ...N
}) {
  const y = l === "from", v = y ? a.map((_) => ({ ..._, to: void 0 })).sort((_, Z) => _.from - Z.from).map((_, Z) => Z === 0 && d !== void 0 ? { ..._, from: d } : _) : on(a), [k, A] = C(null), [w, B] = C(!1), [S, P] = C(""), [M, T] = C(""), [R, I] = C(""), [F, V] = C(void 0), [O, W] = C(void 0), [$, j] = C(void 0), E = H(0), X = u !== void 0 && v.length >= u, re = m !== void 0 && v.length > 0 && v.length < m, te = !y && (k === "new" || typeof k == "number" && k === v.length - 1), oe = k === "new" ? v.length > 0 && v[v.length - 1]?.to !== void 0 ? v[v.length - 1]?.to + 1 : 1 : typeof k == "number" ? v[k]?.from ?? 1 : 1, he = y && (k === 0 || k === "new" && v.length === 0), ce = (_) => {
    const Z = typeof _ == "number" ? v[_] : void 0;
    P(Z?.to !== void 0 ? String(Z.to) : ""), T(Z ? String(Z.from) : ""), I(Z && Z.price !== null && Z.price !== void 0 ? String(Z.price) : ""), V(void 0), W(void 0), j(void 0), B(!1), A(_);
  }, ae = () => {
    A(null), B(!1);
  }, de = o(k === "new" ? "tier.addRow" : "tier.editRow"), Pe = () => k === null || k === "new" ? {} : { prev: v[k - 1], next: v[k + 1] }, Be = () => {
    const _ = Ld(M);
    if (_ === void 0) {
      W(o("tier.errorNeedStart"));
      return;
    }
    const { prev: Z, next: Y } = Pe();
    if (Z && _ <= Z.from) {
      W(o("tier.errorAbovePrev", { n: Z.from }));
      return;
    }
    if (Y && _ >= Y.from) {
      W(o("tier.errorBelowNext", { n: Y.from }));
      return;
    }
    return W(void 0), _;
  }, He = () => {
    const _ = Number(R);
    if (R === "" || !Number.isFinite(_) || _ <= 0) {
      j(o("amount.biggerThanZero"));
      return;
    }
    const { prev: Z } = Pe();
    if (Z && _ > Number(Z.price)) {
      j(o("tier.errorPriceAbove", { price: Me(Z.price, { texts: me() }).display }));
      return;
    }
    return j(void 0), _;
  }, Le = () => {
    if (y) {
      const Z = Be(), Y = He();
      return { ok: Z !== void 0 && Y !== void 0 };
    }
    const _ = jd(S);
    return _ === void 0 ? (V(te ? void 0 : o("tier.errorNeedEnd")), j(R === "" || Number(R) <= 0 ? o("amount.biggerThanZero") : void 0), { ok: !1 }) : _ <= oe ? (V(o("tier.errorBelow", { min: oe })), j(R === "" || Number(R) <= 0 ? o("amount.biggerThanZero") : void 0), { ok: !1 }) : R === "" || Number(R) <= 0 ? (V(void 0), j(o("amount.biggerThanZero")), { ok: !1 }) : (V(void 0), j(void 0), { to: _, ok: !0 });
  }, q = () => {
    if (y) {
      const L = Be(), K = He();
      if (L === void 0 || K === void 0 || k === null) return;
      let ee;
      k === "new" ? (E.current += 1, ee = [...v, { value: `tier-${E.current}`, from: 1, price: K }]) : ee = v.map((se, xe) => xe === k ? { ...se, from: L, price: K } : se), ee = ee.sort((se, xe) => se.from - xe.from).map((se, xe) => xe === 0 && d !== void 0 ? { ...se, from: d } : se), r?.(ee), ae();
      return;
    }
    const { to: _, ok: Z } = Le();
    if (!Z || k === null) return;
    const Y = Number(R);
    let D;
    k === "new" ? (E.current += 1, D = [
      ...v,
      { value: `tier-${E.current}`, from: 1, to: _, price: Y }
    ]) : D = v.map((L, K) => K === k ? { ...L, to: _, price: Y } : L), r?.(on(D)), ae();
  }, ge = () => {
    if (k === null || k === "new" || y && k === 0) return;
    const _ = v.filter((Z, Y) => Y !== k);
    r?.(y ? _.sort((Z, Y) => Z.from - Y.from) : on(_)), ae();
  }, le = (_) => y ? o("tier.fromRow", { from: _.from, unit: Jn(_.from, n, f) }) : _.to === void 0 ? o("tier.rangeUp", { from: _.from }) : `${o("tier.range", { from: _.from, to: _.to })} ${n}`, ne = (_) => {
    if (y) {
      const D = o("tier.fromRow", { from: _.from, unit: Jn(_.from, n, f) }), L = Me(_.price, { texts: me() }).aria;
      return o("tier.srRow", { range: D, price: L });
    }
    const Z = _.to === void 0 ? o("tier.srRangeUp", { from: _.from }) : `${o("tier.srRange", { from: _.from, to: _.to })} ${n}`, Y = Me(_.price, { texts: me() }).aria;
    return o("tier.srRow", { range: Z, price: Y });
  }, J = (_) => {
    if (!y || _ === 0) return;
    const Z = v[_ - 1], Y = v[_];
    if (Z && Y && Y.from <= Z.from)
      return o("tier.errorAbovePrev", { n: Z.from });
  }, pe = !y && v.length > 0 && v[v.length - 1]?.to === void 0, be = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: b,
      style: h,
      className: be,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...N,
      children: [
        /* @__PURE__ */ t(hn, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((_) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }, _)) }) : v.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i || p,
            "aria-label": o("tier.addFirst"),
            onClick: () => ce("new"),
            children: [
              /* @__PURE__ */ t(Rt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: o("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(Ce, { children: v.map((_, Z) => /* @__PURE__ */ c("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: i,
              "aria-label": ne(_),
              "data-ds-check": Z === 0 ? "price-tier-row" : void 0,
              onClick: () => ce(Z),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: le(_) }),
                /* @__PURE__ */ t(fe, { value: _.price, mode: y ? "detailed" : void 0 })
              ]
            }
          ),
          J(Z) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: J(Z) }) : null
        ] }, _.value)) }) }),
        re ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: o("tier.minItemsHint", { count: Wt(m, Nn.tiers) }) }) : null,
        s === "idle" && !p && !pe && !X && v.length > 0 ? /* @__PURE__ */ t(
          ke,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ t(Rt, { size: 20 }),
            onPress: () => ce("new"),
            children: o("tier.addRow")
          }
        ) : null,
        k !== null ? /* @__PURE__ */ t(
          ve,
          {
            variant: "form",
            label: de,
            headerActions: k !== "new" && !p && !he && !(m !== void 0 && v.length <= m) ? /* @__PURE__ */ t(
              we,
              {
                label: o("tier.deleteRow"),
                onPress: () => B(!0),
                children: /* @__PURE__ */ t(fs, { size: 24 })
              }
            ) : void 0,
            onDismiss: ae,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: y ? He : void 0,
                  children: /* @__PURE__ */ t(
                    Ea,
                    {
                      label: y && f ? o("tier.priceOfUnit", { unit: f.defined }) : o("tier.price"),
                      value: R,
                      state: $ ? "error" : "idle",
                      caption: $,
                      onChange: (_) => {
                        I(_), j(void 0);
                      }
                    }
                  )
                }
              ),
              y ? /* @__PURE__ */ t(
                ut,
                {
                  label: o("tier.from"),
                  value: he && d !== void 0 ? String(d) : M,
                  disabled: he || p,
                  inputMode: "decimal",
                  state: O ? "error" : "idle",
                  caption: O ?? (he && d !== void 0 ? o("tier.firstFromCaption") : void 0),
                  onChange: (_) => {
                    T(_), W(void 0);
                  },
                  onBlur: Be
                }
              ) : /* @__PURE__ */ c(Q, { children: [
                /* @__PURE__ */ t(
                  ut,
                  {
                    label: o("tier.from"),
                    value: String(oe),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  ut,
                  {
                    label: o("tier.to"),
                    value: S,
                    state: F ? "error" : "idle",
                    caption: F ?? (te ? o("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (_) => {
                      P(_), V(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(Ye, { label: o("tier.saveRow"), onPress: q })
            ] })
          }
        ) : null,
        w ? /* @__PURE__ */ t(
          jn,
          {
            label: o("tier.confirmTitle"),
            caption: o("tier.confirmCaption"),
            value: o("tier.deleteRow"),
            onPress: ge,
            onDismiss: () => B(!1)
          }
        ) : null
      ]
    }
  );
}
const tu = [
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
], $d = "—", Vd = 3;
function Id({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      $d,
      e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
    ] });
  const n = typeof e.value == "string" || typeof e.value == "number" ? (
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
function Ed({
  items: e,
  variant: n = "default",
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = [
    "mds-key-value",
    n === "icon" ? "mds-key-value--icon" : "",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    a !== "idle" ? `mds-key-value--${a}` : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: l,
      id: i,
      style: s,
      className: m,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...d,
      children: a === "loading" ? Array.from({ length: Vd }, (u, p) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "body" }) })
      ] }, p)) : e.map((u, p) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": p === 0 ? n === "icon" ? "key-value-pair-icon" : "key-value-pair" : void 0,
          children: [
            n === "icon" && u.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: u.label })
            ) : /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: u.label }),
            n === "icon" && u.icon ? /* @__PURE__ */ t("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: u.icon }) : null,
            /* @__PURE__ */ t(Id, { item: u })
          ]
        },
        u.label
      ))
    }
  );
}
const nu = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Ga = "—", Rd = 3;
function Xa(e) {
  return typeof e == "number" ? !0 : ka(e) && e.type === fe;
}
function _d(e) {
  const n = e.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of e) {
      const l = s[r];
      if (!(l == null || l === "") && !Xa(l)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function Dd({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Ga }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function au({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const [m, u] = C(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), f = n.length > 0, g = f ? n[0] : [], b = a === "loading" || a === "empty" ? [] : n.slice(1), h = _d(b), x = a === "empty" || a === "idle" && n.length <= 1, N = Math.max(g.length, 3), y = g.length > 0 ? g.length : 1, v = b.length > 0 && b[0].every((k) => Xa(k));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ t(Ce, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (k) => u(k.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            f ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: g.map((k) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(k) }) }, String(k))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: Rd }, (k, A) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: N }, (w, B) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(z, { variant: "body" }) }, B)) }, A)) : x ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Ga
              }
            ) }) : b.map((k, A) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": A === 0 && v ? "data-table-row" : void 0,
                children: k.map((w, B) => /* @__PURE__ */ t(Dd, { cell: w, numeric: h[B] ?? !1 }, B))
              },
              `${A}-${k.map((w) => typeof w == "object" ? "" : String(w)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const ru = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function Fd({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = tt(), f = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: d, className: f, "data-ds-check": "disclosure", ...u, children: [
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
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(pt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: p, children: i }) : null
  ] });
}
const iu = [
  "default",
  "closed",
  "open",
  "open-with-count"
], ea = 5, Od = 3;
function Qa() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function ta({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of e)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ t(Q, { children: e.map((i, s) => /* @__PURE__ */ c(va, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: i.day ? ie({ text: i.day }) : null }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Qa, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: ie({ text: i.time }) })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function su({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const [d, m] = C(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const u = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : e.slice(0, ea), f = n === "loading" ? [] : e.slice(ea);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: u,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...l,
      children: [
        n === "loading" ? Array.from({ length: Od }, (g, b) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Qa, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(z, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
        ] }, b)) : /* @__PURE__ */ t(ta, { events: p, keyPrefix: "top" }),
        f.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          Fd,
          {
            label: o("activity.fullLog"),
            caption: String(f.length),
            selected: d,
            onChange: m,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(ta, { events: f, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const ou = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Ka({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = i == null, { isPressed: f, pressProps: g } = U({ onPress: () => r?.(), disabled: p }), b = !p && r !== void 0, h = Nt(At(n), {
    raw: n
  }), x = ["mds-section", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: l, style: d, className: x, "data-ds-check": "section", ...u, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: ie({ text: e }) }),
      n !== void 0 ? /* @__PURE__ */ c(
        "span",
        {
          className: ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : "", h.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
          ...h.attrs,
          children: [
            h.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: h.from ?? n }, `o${h.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: n }, `n${h.n ?? 0}`),
            h.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${h.n}`) : null
          ]
        }
      ) : null,
      b ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", f ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...g,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: o("button.all") }),
            /* @__PURE__ */ t(Ke, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const lu = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function ot(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(ot).join(" ") : ka(e) ? ot(e.props.children) : "";
}
function qd({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => a?.(e), disabled: n }), l = ["mds-linked-chip", i ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": ot(e.label),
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
function zd({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = U({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), l = ["mds-linked-row", i ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": ot(e.label),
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
function Wd({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, l] = C(e[0]?.value ?? ""), [d, m] = C(""), u = d.trim().toLowerCase(), p = n.filter((f) => e.length > 0 && s !== "" && f.mode !== void 0 && f.mode !== s ? !1 : u === "" || ot(f.label).toLowerCase().includes(u));
  return /* @__PURE__ */ t(ve, { label: o("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      en,
      {
        leading: e.map((f) => ({ value: f.value, label: f.label })),
        value: s,
        onChange: l,
        label: o("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Ia,
      {
        label: o("linked.add"),
        placeholder: o("search.in", { area: o("linked.section") }),
        value: d,
        onChange: m
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: o("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": o("linked.add"), children: p.map((f) => /* @__PURE__ */ t(va, { children: /* @__PURE__ */ t(
      Ud,
      {
        item: f,
        linked: a.some((g) => g.value === f.value),
        onPick: () => i(f)
      }
    ) }, f.value)) })
  ] }) });
}
function Ud({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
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
      "aria-label": ot(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: o("linked.linked") }) : null
      ]
    }
  );
}
function Yd({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(ve, { label: ot(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": o("linked.unlink"), children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: o("linked.unlink")
    }
  ) }) });
}
function du({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: l,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C(!1), [h, x] = C(null);
  if (n === "sm" && e.length === 0)
    return null;
  const N = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: N,
      "data-ds-check": "linked-objects",
      ...f,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": o("linked.section"), children: e.map((y, v) => /* @__PURE__ */ t(
        qd,
        {
          item: y,
          disabled: l,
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
      id: m,
      style: u,
      className: N,
      "data-ds-check": "linked-objects",
      ...f,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Ka, { label: o("linked.section"), caption: e.length, children: /* @__PURE__ */ t(Ce, { children: e.map((y) => /* @__PURE__ */ t(
          zd,
          {
            item: y,
            disabled: l,
            onPress: i,
            onLongPress: x
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          ke,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(Vs, { size: 20 }),
            disabled: l,
            "data-ds-exempt": l ? void 0 : "",
            onPress: () => b(!0),
            children: o("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ t(
          Wd,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => b(!1),
            onLink: (y) => {
              b(!1), s?.([...e, y]);
            }
          }
        ) : null,
        h ? /* @__PURE__ */ t(
          Yd,
          {
            item: h,
            onDismiss: () => x(null),
            onUnlink: () => {
              x(null), s?.(e.filter((y) => y.value !== h.value));
            }
          }
        ) : null
      ]
    }
  );
}
const cu = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Gd = {
  offline: Ma,
  locked: Et,
  info: Ca,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Gt,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: Mn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Ja({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = Gd[e];
  let f = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), f = r.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    f && f.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), b = p ? /* @__PURE__ */ t(p, {}) : null, h = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? ie({ text: n }) : n });
  return !f || f.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...u,
      children: [
        b,
        h,
        i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...u,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          b,
          h,
          i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: f.map((x, N) => /* @__PURE__ */ t(
          ke,
          {
            variant: N === 0 ? "secondary" : "text",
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
const mu = [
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
function Xd({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: p,
      "data-ds-check": "error-state",
      ...u,
      children: /* @__PURE__ */ t(
        Ja,
        {
          tone: "locked",
          label: `${o("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ t(
            ke,
            {
              variant: "text",
              size: "sm",
              loading: i === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: o("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...u,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(Ma, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? o("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          ke,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(Ba, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: o("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const uu = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function Qd({
  label: e,
  leading: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(Et, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? o("permissionNotice.sentence") })
      ]
    }
  );
}
const hu = [
  "default",
  "inSurface"
];
function pu({
  label: e,
  leading: n,
  value: a,
  trailing: r,
  state: i = "idle",
  onRetry: s,
  headerActions: l,
  onDismiss: d,
  onClosed: m,
  children: u,
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const x = H(null);
  G(() => {
    if (i !== "idle") return;
    const v = x.current;
    if (!v || typeof document > "u" || typeof v.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = document.activeElement?.querySelector(".mds-entity-mark");
    if (!w || w === v) return;
    const B = w.getBoundingClientRect(), S = v.getBoundingClientRect();
    if (B.width < 1 || B.height < 1 || S.width < 1 || S.height < 1) return;
    const P = B.left + B.width / 2 - (S.left + S.width / 2), M = B.top + B.height / 2 - (S.top + S.height / 2), T = B.width / S.width, R = B.height / S.height;
    if (Math.abs(P) < 1 && Math.abs(M) < 1 && Math.abs(T - 1) < 0.02) return;
    const I = getComputedStyle(document.documentElement), F = parseFloat(I.getPropertyValue("--mds-motion-duration-lg")) || 360, V = I.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    v.animate(
      [
        { transform: `translate(${P}px, ${M}px) scale(${T}, ${R})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: F, easing: V, fill: "backwards" }
    );
  }, [i]);
  const N = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ t(
    ve,
    {
      label: e,
      onDismiss: d,
      onClosed: m,
      className: N,
      id: f,
      style: g,
      ref: b,
      "data-ds-check": "object-sheet",
      ...h,
      children: /* @__PURE__ */ t(Xd, { onRetry: s })
    }
  ) : i === "loading" ? /* @__PURE__ */ c(
    ve,
    {
      label: e,
      onDismiss: d,
      onClosed: m,
      className: N,
      id: f,
      style: g,
      ref: b,
      "data-ds-check": "object-sheet",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(z, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(z, { variant: "body" }),
            /* @__PURE__ */ t(z, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(Ce, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(Ce, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    ve,
    {
      label: e,
      header: /* @__PURE__ */ c("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: x, children: n }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ c("div", { className: "mds-object-header-meta", children: [
          a,
          r
        ] })
      ] }),
      headerActions: l,
      onDismiss: d,
      onClosed: m,
      className: N,
      id: f,
      style: g,
      ref: b,
      "data-ds-check": "object-sheet",
      ...h,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(Ce, { children: /* @__PURE__ */ t(Qd, {}) })
      ) : u
    }
  );
}
const fu = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function er({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: m,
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
            /* @__PURE__ */ t(et, { size: 16 }),
            /* @__PURE__ */ t("span", { children: o("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(et, { size: 16 }),
            /* @__PURE__ */ t("span", { children: o("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const gu = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function bu({
  size: e = "md",
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = [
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
      className: l,
      role: "img",
      "aria-label": o("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(Et, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: l,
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
          /* @__PURE__ */ t(Et, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: o("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(er, {}) })
        ] })
      ]
    }
  );
}
const ku = [
  "default",
  "compact"
], na = ["today", "earlier"];
function aa() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(z, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(z, { variant: "body" }),
      /* @__PURE__ */ t(z, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
  ] });
}
function vu({
  items: e,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [u, p] = C(() => /* @__PURE__ */ new Set()), [f, g] = C(() => /* @__PURE__ */ new Set()), b = H(/* @__PURE__ */ new Set());
  G(
    () => () => {
      for (const v of b.current) clearTimeout(v);
    },
    []
  );
  const h = (v) => {
    if (v.unread === !0 && !u.has(v.value)) {
      const k = new Set(u);
      if (k.add(v.value), p(k), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const w = new Set(f);
        w.add(v.value), g(w);
        const B = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
        ) || 120, S = setTimeout(() => {
          b.current.delete(S), g((P) => {
            const M = new Set(P);
            return M.delete(v.value), M;
          });
        }, B);
        b.current.add(S);
      }
    }
    a?.(v);
  }, x = H(null);
  G(() => {
    if (n === "loading") return;
    const v = x.current;
    if (!v) return;
    const k = v.closest(".mds-sheet-body");
    if (!k) return;
    const A = () => {
      const w = k.getBoundingClientRect().top;
      for (const B of v.querySelectorAll(".mds-notification-head")) {
        const S = k.scrollTop > 0 && B.getBoundingClientRect().top <= w + 1;
        B.classList.toggle("mds-notification-head--stuck", S);
      }
    };
    return A(), k.addEventListener("scroll", A, { passive: !0 }), window.addEventListener("resize", A), () => {
      k.removeEventListener("scroll", A), window.removeEventListener("resize", A);
    };
  }, [n, e]);
  const N = ["mds-notification-center", i].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ t(
      ve,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: N,
        id: s,
        style: l,
        ref: d,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ t(Tn, { label: o("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ t(
      ve,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: N,
        id: s,
        style: l,
        ref: d,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: na.map((v) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "caption" }) }),
          /* @__PURE__ */ c(Ce, { "aria-hidden": "true", children: [
            /* @__PURE__ */ t(aa, {}),
            /* @__PURE__ */ t(aa, {})
          ] })
        ] }, v)) })
      }
    );
  const y = na.map((v) => ({
    key: v,
    items: e.filter((k) => (k.mode ?? "today") === v)
  })).filter((v) => v.items.length > 0);
  return /* @__PURE__ */ t(
    ve,
    {
      label: o("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: N,
      id: s,
      style: l,
      ref: d,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: x, children: y.map((v) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: o(v.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: v.items.length })
        ] }),
        /* @__PURE__ */ t(Ce, { children: v.items.map((k) => {
          const A = k.unread === !0 && !u.has(k.value), w = f.has(k.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              Qe,
              {
                leading: k.leading,
                label: A ? /* @__PURE__ */ c(Q, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    o("sr.unread"),
                    "، "
                  ] }),
                  k.label
                ] }) : k.label,
                value: A || w ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (w ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: k.time,
                className: "mds-notification-row" + (A ? "" : " mds-notification-row--read"),
                onPress: () => h(k)
              },
              k.value
            )
          );
        }) })
      ] }, v.key)) })
    }
  );
}
const xu = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], Ct = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function Kd() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: Ct, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: Ct, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: Ct, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: Ct, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function yu({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = H(null), [d, m] = C(!1);
  G(() => {
    const p = l.current;
    if (!p) return;
    const f = () => m(p.scrollTop > 0);
    return f(), p.addEventListener("scroll", f, { passive: !0 }), () => p.removeEventListener("scroll", f);
  }, []);
  const u = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: u,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (d ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(Kd, {}),
              /* @__PURE__ */ t(er, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: l, children: e })
      ]
    }
  );
}
const wu = [
  "default",
  "scrolled"
], Jd = je.quality["menu-max-options"];
function tr({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  layout: s,
  cells: l,
  allLabel: d,
  allFiltersLabel: m,
  appliedCount: u,
  onAllFilters: p,
  onCellOpen: f,
  className: g,
  id: b,
  style: h,
  ref: x,
  ...N
}) {
  if (s === "cells") {
    if (d === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      tc,
      {
        ref: x,
        cells: l ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: i,
        allLabel: d,
        allFiltersLabel: m,
        appliedCount: u,
        onAllFilters: p,
        onCellOpen: f,
        className: g,
        id: b,
        style: h,
        rest: N
      }
    );
  }
  const y = (v) => {
    const k = n.includes(v) ? n.filter((A) => A !== v) : [...n, v];
    a(k);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ref: x,
      id: b,
      style: h,
      className: ["mds-filter-chips", g].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips",
      ...N,
      children: e.map((v) => /* @__PURE__ */ t(
        ec,
        {
          chip: v,
          selected: n.includes(v.value),
          disabled: r || v.disabled === !0,
          onToggle: y
        },
        v.value
      ))
    }
  );
}
function ec({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r(e.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(Ve, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function tc({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: i,
  label: s,
  allLabel: l,
  allFiltersLabel: d,
  appliedCount: m,
  onAllFilters: u,
  onCellOpen: p,
  className: f,
  id: g,
  style: b,
  rest: h
}) {
  const x = n.length > 4, N = x ? n.slice(0, 3) : n, [y, v] = C(null), k = H(null), A = (w, B) => {
    B === "" ? (r(a.filter((S) => S !== w.value)), w.menu?.onClear?.()) : r([...a.filter((S) => S !== w.value), B]), v(null);
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (w) => {
        k.current = w, typeof e == "function" ? e(w) : e && (e.current = w);
      },
      id: g,
      style: b,
      className: ["mds-filter-cells", f].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips-cells",
      ...h,
      children: [
        N.map((w, B) => /* @__PURE__ */ t(
          nc,
          {
            cell: w,
            selectedValue: a.find((S) => S === w.value) ?? null,
            selectedLabel: w.selectedLabel,
            allLabel: l,
            disabled: i || w.disabled === !0,
            open: y === w.value,
            onOpenChange: (S) => v(S ? w.value : null),
            onChoose: (S) => A(w, S),
            onCellOpen: p
          },
          `cell-${B}`
        )),
        x && d ? /* @__PURE__ */ t(
          ic,
          {
            label: d,
            count: m ?? 0,
            allZeroLabel: l,
            disabled: i,
            onPress: u
          }
        ) : null
      ]
    }
  );
}
function nc({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: i,
  open: s,
  onOpenChange: l,
  onChoose: d,
  onCellOpen: m
}) {
  const { isPressed: u, pressProps: p } = U({
    onPress: () => {
      b ? l(!s) : m?.(e);
    },
    disabled: i
  }), f = H(null), g = e.menu, b = !i && g !== void 0 && g.options.length <= Jd, h = n !== null, x = e.label, N = h && a ? [x, a].join(o("sr.listSeparator")) : [x, r].join(o("sr.listSeparator")), y = [
    "mds-filter-cell",
    h ? "mds-filter-cell--selected" : "",
    u ? "mds-filter-cell--pressed" : "",
    s ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: f,
        type: "button",
        className: y,
        disabled: i,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": N,
        "data-ds-check": "filter-cell",
        ...p,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: x }),
            /* @__PURE__ */ t(pt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: h && a ? a : r })
        ]
      }
    ),
    b && s ? /* @__PURE__ */ t(
      ac,
      {
        cellRef: f,
        menu: g,
        selectedValue: n,
        onChoose: d,
        onClose: () => l(!1)
      }
    ) : null
  ] });
}
function ac({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: i
}) {
  const s = H(null), l = H(null), [d, m] = C(null), [u, p] = C(!1);
  Ze(() => {
    const h = e.current, x = s.current;
    if (!h || !x) return;
    const N = h.getBoundingClientRect(), y = window.innerWidth, v = window.innerHeight, k = je.layout["screen-margin-phone"], A = je.size["menu-min-width"], w = je.layout["chip-gap"];
    let B = N.left;
    const S = Math.max(N.width, A);
    B + S > y - k && (B = Math.max(k, y - k - S));
    const P = v - N.bottom, M = x.offsetHeight, T = P < M + w && N.top > M + w, R = T ? v - N.top + w : N.bottom + w;
    m({ inline: B, block: R, above: T }), p(M > v * 0.7);
  }, [e, n]), G(() => {
    d !== null && l.current && (l.current.querySelector('[aria-selected="true"]') ?? l.current.querySelector('[role="option"]'))?.focus();
  }, [d]), G(() => {
    const h = (x) => {
      x.key === "Escape" && i();
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [i]);
  const f = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], g = (h) => {
    r(h), e.current?.focus();
  }, b = /* @__PURE__ */ t(Q, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: l, role: "listbox", tabIndex: -1, children: f.map((h) => {
    const x = h.value !== "" && h.value === a;
    return /* @__PURE__ */ t(
      rc,
      {
        option: h,
        selected: x,
        onChoose: () => g(h.value)
      },
      h.value
    );
  }) }) });
  return u ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: s, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: b }) }) : /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (h) => {
          h.preventDefault(), h.stopPropagation(), i();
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
        style: d ? { insetInlineStart: d.inline, insetBlockStart: d.block } : void 0,
        children: b
      }
    )
  ] });
}
function rc({
  option: e,
  selected: n,
  onChoose: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a, disabled: e.disabled === !0 }), s = [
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
        n ? /* @__PURE__ */ t(Ve, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
      ]
    }
  );
}
function ic({
  label: e,
  count: n,
  allZeroLabel: a,
  disabled: r,
  onPress: i
}) {
  const { isPressed: s, pressProps: l } = U({ onPress: () => i?.(), disabled: r }), d = [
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
      ...l,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: e }),
          /* @__PURE__ */ t(pt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: n > 0 ? `· ${n}` : a })
      ]
    }
  );
}
const Nu = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function yt({ children: e, className: n, id: a, style: r, ref: i, ...s }) {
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
const Au = [
  "default",
  "inSurface"
], Ot = 80, nr = je.size["dot-signal"] / 2, sc = je.border["signal-line"], gt = nr + sc / 2;
function oc(e, n) {
  const a = e.length, r = Math.min(...e), s = Math.max(...e) - r, l = (u) => a === 1 ? Ot - gt : gt + u / (a - 1) * (Ot - 2 * gt), d = (u) => s === 0 ? n / 2 : gt + (1 - (u - r) / s) * (n - 2 * gt);
  return { points: e.map((u, p) => `${l(p).toFixed(2)},${d(u).toFixed(2)}`).join(" "), endX: l(a - 1), endY: d(e[a - 1]) };
}
function ar({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: l
}) {
  const d = i ?? je.size["sparkline-height"], m = !r && e.length >= 1 ? oc(e, d) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${Ot} ${d}`,
      width: s ? "100%" : Ot,
      height: d,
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
              strokeWidth: l ?? je.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: m.endX, cy: m.endY, r: nr }) : null
      ]
    }
  );
}
function Su({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: l,
  tone: d = "start",
  onPress: m,
  disabled: u = !1,
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const { isPressed: x, pressProps: N } = U({ onPress: () => m?.(), disabled: u }), { hidden: y } = We(), v = l !== void 0, k = i != null && typeof i != "string", A = i === void 0 ? me().missingGlyph : k ? i : y && v ? me().hiddenGlyph : i, w = Nt(At(typeof i == "string" ? i : void 0), {
    enabled: !k && !(y && v),
    raw: typeof i == "string" ? i : void 0
  }), B = (P) => P === void 0 ? me().missingGlyph : y && v ? me().hiddenGlyph : P, S = [
    "mds-tile",
    `mds-tile--${d}`,
    x ? "mds-tile--pressed" : "",
    u ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      id: f,
      style: g,
      type: "button",
      className: S,
      disabled: u,
      "data-ds-exempt": u ? void 0 : "",
      ...N,
      "data-ds-check": "tile",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            ar,
            {
              values: l,
              hidden: y,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-tile-value", w.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
              ...k ? {} : w.attrs,
              children: k ? A : /* @__PURE__ */ c(Q, { children: [
                w.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: B(w.from ?? void 0) }) }, `o${w.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: B(typeof i == "string" ? i : void 0) }) }, `n${w.n ?? 0}`),
                w.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${w.n}`) : null
              ] })
            }
          ),
          s ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: ie({ text: s }) }) : null
        ] })
      ]
    }
  );
}
const Pu = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function lc(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function ra({ value: e }) {
  const { hidden: n } = We(), r = e === void 0 ? me().missingGlyph : n ? me().hiddenGlyph : null, { whole: i, cents: s } = lc(e ?? me().missingGlyph), l = (e ?? "").length > 9, [d, m] = C(!1), u = H(null);
  return Ze(() => {
    const g = u.current, b = g?.closest(".mds-hero-amount") ?? g?.parentElement;
    if (!b || !g) return;
    const h = document.createElement("span");
    h.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", h.setAttribute("aria-hidden", "true"), h.dir = "ltr", h.textContent = r !== null ? r : `${i}${s}`;
    const x = g.parentElement?.querySelector(":scope > .mds-hero-unit");
    x && h.appendChild(x.cloneNode(!0)), g.appendChild(h);
    const N = h.offsetWidth > b.clientWidth + 1;
    h.remove(), m((y) => y === N ? y : N);
  }), /* @__PURE__ */ t("span", { ref: u, className: `mds-hero-value ${l || d ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function dc({ values: e }) {
  const { hidden: n } = We();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    ar,
    {
      values: e,
      hidden: n,
      height: je.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot",
      dotSize: je.size["chart-now-point"]
    }
  ) });
}
function Bu({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: l,
  draft: d,
  onDismiss: m,
  onChange: u,
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const { isPressed: x, pressProps: N } = U({ onPress: () => m?.() }), { hidden: y } = We(), v = a === "status", k = y && n !== void 0 && !v, A = Nt(At(n), {
    enabled: !v && !k && !r,
    raw: n,
    onAnchor: !0
  }), w = [
    "mds-hero-surface",
    v ? "mds-hero-surface--status" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "section",
    {
      ref: b,
      id: f,
      style: g,
      className: w,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...h,
      children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          v ? null : /* @__PURE__ */ t(ul, { className: "mds-hero-toggle", onChange: u })
        ] }),
        r ? (
          /* §2.2's states (ج5): the SAME surface, with a skeleton for the
              value (size.skeleton-hero) and for one line — the real value
              never joins the page while loading, and the region is
              aria-busy (23.17). */
          /* @__PURE__ */ c(Q, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(z, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
            v ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
                  on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ t("span", { className: "mds-hero-visual", children: /* @__PURE__ */ t("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": k || void 0, children: [
              /* @__PURE__ */ c(
                "span",
                {
                  className: ["mds-hero-value-swap", A.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
                  ...A.attrs,
                  children: [
                    A.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t(ra, { value: A.from ?? void 0 }) }, `o${A.n}`) : null,
                    /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t(ra, { value: n }) }, `n${A.n ?? 0}`),
                    A.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${A.n}`) : null
                  ]
                }
              ),
              i && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: i }) : null
            ] }, k ? "hidden" : "shown"),
            k ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: me().hidden }) : null
          ] }),
          s || l ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
                on-anchor-secondary), then « · », then the source link
                (caption-strong 13/20/600 on-anchor, underline) at the line's
                end. */
            /* @__PURE__ */ c("p", { className: "mds-hero-line", children: [
              s ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: s }) : null,
              s && l ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
              l ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: ["mds-hero-source", x ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...N,
                  children: l
                }
              ) : null
            ] })
          ) : null,
          d ? /* @__PURE__ */ t(dc, { values: d }) : null
        ] })
      ]
    }
  );
}
const Mu = [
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
function Cu({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: l,
  children: d,
  onPress: m,
  landed: u,
  onLandedEnd: p,
  presence: f,
  onPresenceEnd: g,
  disabled: b = !1,
  className: h,
  id: x,
  style: N,
  ref: y,
  ...v
}) {
  const { isPressed: k, pressProps: A } = U({ onPress: () => m?.(), disabled: b });
  nt(u, p);
  const w = m !== void 0 || l !== void 0, B = d != null, S = l ? "a" : w ? "button" : "div", P = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    b ? "mds-object-card--disabled" : "",
    B ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: y, id: x, style: N, className: ["mds-object-card-wrap", b ? "mds-object-card-wrap--disabled" : "", h].filter(Boolean).join(" "), "data-ds-check": "object-card", ...at({ id: x, landed: u, presence: f }), onAnimationEnd: rt(g), ...v, children: [
    /* @__PURE__ */ c(
      S,
      {
        className: P,
        href: l,
        type: S === "button" ? "button" : void 0,
        disabled: S === "button" ? b : void 0,
        ...w ? A : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Se, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? ie({ text: r }) : r }) : null,
            i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: i }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    B ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const Hu = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function cc(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function mc({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: l,
  loading: d = !1,
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const { isPressed: b, pressProps: h } = U({ onPress: () => l?.() }), { hidden: x } = We(), N = x && a !== void 0 && a !== null && !d, y = Nt(At(a), {
    enabled: !N && !d,
    raw: a
  }), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: u, style: p, className: v, "data-ds-check": "metric", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : N ? /* @__PURE__ */ c(Q, { children: [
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
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: me().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: me().hidden })
    ] }) : /* @__PURE__ */ c(Q, { children: [
      /* @__PURE__ */ c(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero",
            y.n !== null ? "mds-value-swap" : ""
          ].filter(Boolean).join(" "),
          ...y.attrs,
          children: [
            y.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: ia(y.from) }, `o${y.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: ia(a) }, `n${y.n ?? 0}`),
            y.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${y.n}`) : null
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
        className: ["mds-metric-source", b ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...h,
        children: s
      }
    ) : null
  ] });
}
function ia(e) {
  const { whole: n, cents: a } = cc(e ?? "—");
  return /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const Tu = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function uc({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    mc,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const ju = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], ln = /* @__PURE__ */ new Set(), rr = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    rr.seen = !0;
  },
  !0
);
const hc = $e("motion.press-cancel-px"), Ht = { current: null };
function Zu({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = H(null), g = H(null), b = H(null), [h, x] = C(e ? "shown" : "hidden"), [N, y] = C(e);
  e !== N && (y(e), e && h !== "shown" ? x("shown") : !e && h === "shown" && x("closing"));
  const v = h !== "hidden", k = h === "closing", [A, w] = C(!1), [B, S] = C(!1), [P, M] = C(!1), [T, R] = C(0), I = H(a);
  G(() => {
    I.current = a;
  }, [a]);
  const F = H(r);
  G(() => {
    F.current = r;
  }, [r]);
  const V = H(null), O = H(0), W = H(0), $ = H(!1), j = H(!1), [E] = C(() => /* @__PURE__ */ Symbol("side-panel")), X = ue(() => {
    const q = g.current;
    return !q || typeof window > "u" ? 1 : window.getComputedStyle(q).direction === "ltr" ? -1 : 1;
  }, []), re = ue((q) => {
    x("hidden"), w(!1), R(0), S(!1), M(!1), $.current = !1, V.current?.focus?.(), q && I.current?.(), F.current?.();
  }, []), te = H(!1), oe = ue(() => {
    j.current || (te.current = !0, x((q) => q === "shown" ? "closing" : q));
  }, []), he = H(() => {
  });
  G(() => {
    he.current = oe;
  }, [oe]);
  const ce = H(X);
  G(() => {
    ce.current = X;
  }, [X]), G(() => {
    if (h !== "closing") return;
    const q = te.current;
    te.current = !1;
    const ge = g.current, le = b.current;
    ge && (ge.style.transform = `translateX(${100 * ce.current()}%)`), le && (le.style.opacity = "0");
    let ne = !1, J = null, pe = null, be = null;
    const _ = () => {
      ne || Z || (Z = !0, J && pe && J.removeEventListener("transitionend", pe), be !== null && clearTimeout(be), re(q));
    };
    let Z = !1;
    const Y = typeof requestAnimationFrame == "function" ? (se) => requestAnimationFrame(se) : (se) => setTimeout(se, 0), L = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", K = parseFloat(L), ee = Number.isNaN(K) ? 0 : Math.ceil((L.includes("ms") ? K : K * 1e3) * 4) + 120;
    return be = setTimeout(_, ee), Y(() => {
      if (ne) return;
      if (J = g.current, !J) {
        _();
        return;
      }
      const xe = (typeof getComputedStyle == "function" ? getComputedStyle(J) : null)?.transitionDuration ?? "";
      if (!(xe && xe !== "0s" && xe !== "")) {
        _();
        return;
      }
      const Ge = String(xe).split(",");
      let Re = 0;
      for (const Xe of Ge) {
        const _e = parseFloat(Xe);
        Number.isNaN(_e) || (Re = Math.max(Re, Xe.includes("ms") ? _e : _e * 1e3));
      }
      pe = (Xe) => {
        Xe.target === J && _();
      }, be !== null && clearTimeout(be), be = setTimeout(_, Math.ceil(Re * 1.25) + 40), J.addEventListener("transitionend", pe);
    }), () => {
      ne = !0, J && pe && J.removeEventListener("transitionend", pe), be !== null && clearTimeout(be);
    };
  }, [h, re]), G(() => {
    if (!v) return;
    if (j.current = n, ln.add(E), n || xl(E), O.current = performance.now(), typeof document < "u") {
      const ne = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", J = parseFloat(ne);
      W.current = Number.isNaN(J) ? 0 : ne.includes("ms") ? J : J * 1e3;
    }
    let q = null;
    const ge = f.current;
    if (!n && ge && typeof window < "u" && typeof document < "u" && window.getComputedStyle(ge).position === "fixed") {
      q = [];
      let le = ge.parentElement;
      for (; le; ) {
        for (const ne of Array.from(le.parentElement?.children ?? []))
          ne !== le && ne instanceof HTMLElement && !ne.contains(ge) && (ne.setAttribute("inert", ""), q.push(ne));
        le = le.parentElement;
      }
    }
    return () => {
      if (ln.delete(E), n || yl(E), q) for (const le of q) le.removeAttribute("inert");
    };
  }, [v, E]), G(() => {
    if (!v || !e || h === "closing") return;
    const q = document.activeElement ?? null;
    q && f.current && !f.current.contains(q) && (V.current = q);
  }, [v]), G(() => {
    if (!v || h === "closing") return;
    const q = g.current, ge = b.current;
    q && (q.style.transform = ""), ge && (ge.style.opacity = "");
    const le = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (J) => setTimeout(() => J(performance.now()), 0), ne = le(() => {
      le(() => w(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ne);
    };
  }, [v, h]), G(() => {
    if (!A || !v || h === "closing" || j.current) return;
    const q = g.current;
    if (!q) return;
    const le = (i ? q.querySelector(
      `#${typeof CSS < "u" && CSS.escape ? CSS.escape(i) : i}`
    ) ?? document.getElementById?.(i) ?? null : null) ?? q;
    let ne = !1;
    const J = () => {
      ne || (ne = !0, q.removeEventListener("transitionend", pe), clearTimeout(Y), le.focus?.());
    }, pe = (L) => {
      L.target === q && J();
    }, _ = (typeof getComputedStyle == "function" ? getComputedStyle(q) : null)?.transitionDuration ?? "", Z = _ && _ !== "0s" && _ !== "";
    let Y = setTimeout(() => {
    }, 0);
    if (!Z)
      return J(), clearTimeout(Y), () => {
      };
    let D = 0;
    for (const L of String(_).split(",")) {
      const K = parseFloat(L);
      Number.isNaN(K) || (D = Math.max(D, L.includes("ms") ? K : K * 1e3));
    }
    return Y = setTimeout(J, Math.ceil(D * 1.25) + 40), q.addEventListener("transitionend", pe), () => {
      ne = !0, q.removeEventListener("transitionend", pe), clearTimeout(Y);
    };
  }, [A, k, v]), G(() => {
    if (!v || h === "closing") return;
    const q = g.current;
    if (!q) return;
    const ge = (le) => {
      if (le.key !== "Tab") return;
      const ne = Array.from(
        q.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (Z) => Z.getAttribute("aria-hidden") !== "true" && !Z.hasAttribute("inert") && window.getComputedStyle(Z).visibility !== "hidden"
      );
      if (!ne.length) return;
      const J = ne[0], pe = ne[ne.length - 1], be = document.activeElement, _ = be !== null && q.contains(be);
      le.shiftKey && (!_ || be === J) ? (le.preventDefault(), pe.focus()) : !le.shiftKey && (!_ || be === pe) && (le.preventDefault(), J.focus());
    };
    return q.addEventListener("keydown", ge), () => q.removeEventListener("keydown", ge);
  }, [v, h]), G(() => {
    const q = (ge) => {
      if (ge.key !== "Escape" || !v || h === "closing" || j.current) return;
      const le = g.current;
      if (!le) return;
      let ne = null;
      for (const pe of ln) ne = pe;
      if (ne !== E) return;
      const J = le.getBoundingClientRect();
      if (J.width > 0 && typeof document.elementFromPoint == "function") {
        const pe = J.left + J.width / 2, be = J.top + Math.min(J.height / 2, 400), _ = document.elementFromPoint(pe, be);
        if (_ && !le.contains(_) && !(f.current?.contains(_) ?? !1)) return;
      }
      oe();
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [v, h, E, oe]);
  const ae = H(null), de = () => g.current?.getBoundingClientRect().width ?? 0, Pe = (q) => {
    if (!j.current && !(q.pointerType === "mouse" && q.button !== 0) && (ae.current = {
      id: q.pointerId,
      startX: q.clientX,
      startY: q.clientY,
      lastX: q.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, h === "closing")) {
      const ge = g.current;
      ge && (ge.style.transform = T ? `translateX(${T}px)` : "");
      const le = b.current;
      le && (le.style.opacity = ""), te.current = !1, x("shown"), w(!0);
    }
  };
  G(() => {
    const q = (ne) => {
      const J = ae.current;
      if (!J || J.id !== ne.pointerId || h === "closing") return;
      const pe = ne.clientX - J.startX, be = ne.clientY - J.startY, _ = X();
      if (!J.locked)
        if (A && Math.abs(pe) >= hc && Math.abs(pe) > Math.abs(be))
          J.locked = !0, $.current = !0, S(!0);
        else
          return;
      const Z = performance.now(), Y = Z - J.lastT;
      Y > 0 && (J.velocity = _ * (ne.clientX - J.lastX) / Y), J.lastX = ne.clientX, J.lastT = Z;
      const D = _ * pe;
      let L;
      D >= 0 ? L = D : L = Math.max(-24, D * 0.25), R(L);
      const K = de(), ee = b.current;
      ee && K > 0 && (ee.style.opacity = String(Math.max(0, Math.min(1, 1 - L / K))));
    }, ge = () => {
      const ne = ae.current;
      if (!ne || (ae.current = null, !ne.locked)) return;
      S(!1);
      const J = de(), pe = T, be = J > 0 && pe > J * 0.3, _ = ne.velocity > 0.6;
      if (be || _)
        oe();
      else {
        R(0), M(!0);
        const Z = b.current;
        Z && (Z.style.opacity = "");
        const Y = g.current, D = () => {
          M(!1), Y && Y.removeEventListener("transitionend", L);
        }, L = (K) => {
          K.target === Y && D();
        };
        Y && typeof Y.addEventListener == "function" && (Y.addEventListener("transitionend", L), setTimeout(D, 400));
      }
    }, le = () => {
      const ne = ae.current;
      if (!ne || (ae.current = null, !ne.locked)) return;
      S(!1), R(0), M(!0);
      const J = b.current;
      J && (J.style.opacity = ""), setTimeout(() => M(!1), 400);
    };
    return window.addEventListener("pointermove", q), window.addEventListener("pointerup", ge), window.addEventListener("pointercancel", le), () => {
      window.removeEventListener("pointermove", q), window.removeEventListener("pointerup", ge), window.removeEventListener("pointercancel", le);
    };
  }, [h, A, T, X, oe]);
  const Be = (q) => {
    $.current && (q.preventDefault(), q.stopPropagation(), $.current = !1);
  }, { density: He } = An(), Le = [
    "mds-side-panel",
    He === "large" ? "mds-side-panel--driver" : "",
    A && !k ? "mds-side-panel--open" : "",
    k ? "mds-side-panel--closing" : "",
    B ? "mds-side-panel--dragging" : "",
    P ? "mds-side-panel--returning" : "",
    l
  ].filter(Boolean).join(" ");
  return v ? /* @__PURE__ */ c(
    "div",
    {
      ref: (q) => {
        f.current = q, q && (q.close = () => he.current()), typeof u == "function" ? u(q) : u && (u.current = q);
      },
      id: d,
      style: m,
      className: Le,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": i,
      "data-ds-check": "side-panel",
      ...p,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: b,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (q) => {
              Ht.current = q.pointerId;
            },
            onPointerUp: (q) => {
              Ht.current === q.pointerId && (Ht.current = null, !(performance.now() - O.current < W.current) && oe());
            },
            onPointerCancel: () => {
              Ht.current = null;
            },
            onClick: () => {
              rr.seen || performance.now() - O.current < W.current || oe();
            }
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            ref: g,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: T !== 0 ? { transform: `translateX(${T}px)` } : void 0,
            onPointerDown: Pe,
            onClickCapture: Be,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const Lu = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], pc = $e("motion.brand.invite.tip-ms"), fc = $e("quality.invite-tip-tap-guard-ms"), gc = $e("motion.press-cancel-px"), bc = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function sa() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of bc)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function kc(e, n) {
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
      const l = s;
      if (!(n && (s === n || n.contains(l))) && l.closest("[data-ds-ask-tip]") === null && (l.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null || l.closest(".mds-money, .mds-metric, [data-ds-value]") !== null))
        return !0;
    }
  return !1;
}
function $u({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: l,
  inviteTip: d,
  inviteTipAllowed: m,
  onInviteTipEnd: u,
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const x = H(null), [N, y] = C("idle"), [v, k] = C(null), A = H(null), w = H({ inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: u, onPress: n });
  G(() => {
    w.current = { inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: u, onPress: n };
  });
  const B = H([]), S = H(0), P = H(!0), M = H(!1), T = H(null), R = ue(() => {
    B.current.forEach((Z) => window.clearTimeout(Z)), B.current = [];
  }, []), I = ue(
    (Z) => {
      if (!(!M.current && Z !== "blocked") && (R(), !P.current)) {
        if (P.current = !0, M.current = !1, w.current.onInviteTipEnd?.(Z), Z === "opened" && w.current.onPress?.(), Z === "blocked") {
          y("idle"), k(null);
          return;
        }
        y((Y) => Y === "idle" ? Y : "leaving"), B.current.push(window.setTimeout(() => {
          y("idle"), k(null);
        }, Vt + 60));
      }
    },
    [R]
  ), F = ue(() => {
    const Z = w.current;
    if (Z.inviteTip && Z.inviteTipAllowed !== !1) {
      if (sa()) {
        Z.onInviteTipEnd?.("blocked");
        return;
      }
      P.current = !1, M.current = !0, k(null), y("measuring");
    }
  }, []);
  G(() => R, [R]);
  const [V, O] = C(!0);
  G(() => {
    const Z = () => {
      const Y = x.current?.closest(".mds-context-bar"), D = Y ? Y.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      O((L) => L === D >= 360 ? L : D >= 360);
    };
    return Z(), window.addEventListener("resize", Z), () => window.removeEventListener("resize", Z);
  }, []);
  const [W, $] = C(!1), j = H(r);
  G(() => {
    const Z = j.current;
    if (j.current = r, !Z || r) return;
    $(!0);
    const Y = window.setTimeout(() => $(!1), Vt);
    return () => window.clearTimeout(Y);
  }, [r]);
  const E = V && (r || W), [X, re] = C(!1), te = H(!1);
  G(() => {
    te.current = X;
  });
  const [oe, he] = C(!1), [ce, ae] = C(i);
  ce !== i && (ae(i), i || he(!1));
  const de = H(!1), Pe = !i || oe ? "idle" : X ? "playing" : "waiting", Be = H([]), He = ue(() => {
    Be.current.forEach((Z) => window.clearTimeout(Z)), Be.current = [];
  }, []), Le = ue(
    (Z) => {
      He();
      const Y = x.current?.querySelector("svg");
      if (Y)
        if (Z)
          Y.style.transition = "none", Y.style.transform = "";
        else {
          const D = getComputedStyle(Y).transform;
          Y.style.transition = "none", Y.style.transform = D === "none" ? "" : D, Y.getBoundingClientRect(), Y.style.transition = `transform ${Vt}ms var(--ds-motion-ease-move, ease)`, Y.style.transform = "rotate(0deg)";
        }
      re(!1), te.current = !1, de.current = !1, he(!0), s?.(Z), Z && F();
    },
    [He, s, F]
  );
  G(() => {
    if (!i) return;
    de.current = !0;
    let Z = 0;
    const Y = () => (Z = window.setTimeout(() => {
      if (l && !l()) {
        Be.current.push(Y());
        return;
      }
      D();
    }, ze.idle), Z), D = () => {
      re(!0), te.current = !0;
      const ee = x.current?.querySelector("svg");
      ee && (ee.style.transition = `transform ${ze.ms}ms var(--ds-motion-ease-move, ease)`, ee.style.transform = `rotate(${ze.turn}deg)`);
      const se = ze.ms + ze["signal-extra"];
      Be.current.push(window.setTimeout(() => Le(!0), se + 20));
    }, L = () => {
      !de.current || te.current || (window.clearTimeout(Z), Be.current.push(Y()));
    }, K = () => {
      de.current && document.hidden && Le(!1);
    };
    return Be.current.push(Y()), Be.current.push(
      window.setTimeout(() => {
        de.current && !te.current && Le(!1);
      }, ze["max-wait"])
    ), window.addEventListener("pointerdown", L, !0), window.addEventListener("scroll", L, !0), window.addEventListener("keydown", L, !0), document.addEventListener("visibilitychange", K), () => {
      window.removeEventListener("pointerdown", L, !0), window.removeEventListener("scroll", L, !0), window.removeEventListener("keydown", L, !0), document.removeEventListener("visibilitychange", K), He(), de.current = !1, te.current = !1;
    };
  }, [i]), Ze(() => {
    if (N !== "measuring") return;
    const Z = x.current, Y = A.current, D = Y?.querySelector(".mds-ask-tip-body");
    if (!Z || !Y || !D) {
      P.current = !0, M.current = !1, y("idle");
      return;
    }
    const L = Z.querySelector(".mds-ask-symbol"), ee = (Z.querySelector(".mds-ask-face") ?? Z).getBoundingClientRect(), se = L ? L.getBoundingClientRect() : ee, xe = document.documentElement.clientWidth || ee.right, Ee = getComputedStyle(Z), Ge = parseFloat(Ee.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, Re = D.offsetWidth, Xe = se.left + se.width / 2, _e = Math.max(Ge, Math.min(Xe - Re / 2, xe - Ge - Re)), lt = ee.bottom, or = Math.max(0, Xe - _e), lr = Y.offsetHeight || 24;
    if (kc({ left: _e, top: lt + 4, width: Math.max(Re, 1), height: Math.max(lr - 4, 1) }, Y)) {
      I("blocked");
      return;
    }
    k({ left: _e, top: lt, arrowX: or }), y("showing"), S.current = performance.now(), B.current.push(window.setTimeout(() => I("timeout"), pc));
  }, [N, I]), G(() => {
    if (N !== "showing") return;
    const Z = (ee) => {
      const se = ee.target;
      if (!se) return;
      const Ee = A.current?.querySelector(".mds-ask-tip-body");
      Ee instanceof Node && (Ee === se || Ee.contains(se)) || x.current?.contains(se) || I("dismissed");
    }, Y = () => I("dismissed"), D = () => I("dismissed"), L = (ee) => {
      const se = ee.target;
      se && (se.tagName === "INPUT" || se.tagName === "TEXTAREA" || se.tagName === "SELECT" || se.isContentEditable) && I("interrupted");
    }, K = window.setInterval(() => {
      sa() && I("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", Z, !0), window.addEventListener("scroll", Y, !0), window.addEventListener("keydown", D, !0), document.addEventListener("focusin", L, !0), () => {
      window.clearInterval(K), window.removeEventListener("pointerdown", Z, !0), window.removeEventListener("scroll", Y, !0), window.removeEventListener("keydown", D, !0), document.removeEventListener("focusin", L, !0);
    };
  }, [N, I]);
  const q = (Z) => {
    if (Z.stopPropagation(), T.current = { x: Z.clientX, y: Z.clientY }, performance.now() - S.current < fc) {
      I("dismissed");
      return;
    }
  }, ge = (Z) => {
    Z.stopPropagation();
    const Y = T.current;
    if (T.current = null, !Y) return;
    Math.hypot(Z.clientX - Y.x, Z.clientY - Y.y) < gc ? I("opened") : I("dismissed");
  }, le = ue(() => {
    if (M.current) {
      I("opened");
      return;
    }
    te.current && Le(!1), n?.();
  }, [Le, n, I]), { isPressed: ne, pressProps: J } = U({ onPress: le, onLongPress: a }), pe = ue(
    (Z) => {
      Z.key !== "Enter" && Z.key !== " " || (Z.preventDefault(), te.current && Le(!1), n?.());
    },
    [Le, n]
  ), be = o(e ? "sr.askUnread" : "sr.ask"), _ = ue(
    (Z) => {
      x.current = Z, typeof b == "function" ? b(Z) : b && (b.current = Z);
    },
    [b]
  );
  return /* @__PURE__ */ c(
    "button",
    {
      ref: _,
      id: f,
      type: "button",
      className: ["mds-ask-button", p].filter(Boolean).join(" "),
      "aria-label": be,
      "data-ds-check": "ask-button",
      "data-pressed": ne ? "" : void 0,
      "data-ds-invite": Pe === "idle" ? void 0 : Pe,
      "data-ds-ask-labeled": E ? "" : void 0,
      "data-ds-ask-label-fold": W ? "true" : void 0,
      style: { ...cl(), ...g },
      onKeyDown: pe,
      ...J,
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t(wt, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          E ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: o("ask.label") }) : null
        ] }),
        N !== "idle" ? /* @__PURE__ */ c(
          "span",
          {
            ref: A,
            "data-ds-ask-tip": "",
            "aria-hidden": "true",
            className: [
              "mds-ask-tip",
              N === "showing" ? "mds-ask-tip--in" : "",
              N === "leaving" ? "mds-ask-tip--out" : ""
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
                  onPointerDown: q,
                  onPointerUp: ge,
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
const Vu = [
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
function Iu({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { isPressed: m, pressProps: u } = U({ onPress: a }), p = Wt(e, Nn.unread), f = n ?? (e > 0 ? o("sr.notificationsCount", { counted: p }) : o("sr.notifications")), g = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      type: "button",
      className: g,
      "aria-label": f,
      "data-ds-check": "notifications-button",
      ...d,
      ...u,
      children: [
        /* @__PURE__ */ t(Wr, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Eu = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], vc = $e("size.bar-button");
function Ru({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: l = "default",
  unread: d = !1,
  expanded: m,
  onPress: u,
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const { isPressed: x, pressProps: N } = U({ onPress: u }), y = l === "bar", v = l === "panel", [k, A] = C(!1), w = H(null);
  Ze(() => {
    if (!y) return;
    const M = w.current;
    if (!M) return;
    const T = document.createElement("span");
    T.className = "mds-project-switcher-measure mds-project-switcher-text", T.setAttribute("aria-hidden", "true");
    const R = document.createElement("span");
    R.className = "mds-project-switcher-name mds-type-label-strong", R.textContent = e;
    const I = document.createElement("span");
    I.className = "mds-project-switcher-role", I.textContent = n ?? "", T.append(R, I), M.appendChild(T);
    const F = T.offsetHeight > vc + 1;
    T.remove(), A((V) => V === F ? V : F);
  });
  const B = [
    "mds-project-switcher",
    y ? "mds-project-switcher--bar" : "",
    v ? "mds-project-switcher--panel" : "",
    x ? "mds-project-switcher--pressed" : "",
    p
  ].filter(Boolean).join(" "), S = y ? !1 : s === "panel" || v ? !0 : !a, P = y ? d ? o("account.entryNameUnread", {
    name: o("account.entryName", { line1: e, line2: n ?? "" })
  }) : o("account.entryName", { line1: e, line2: n ?? "" }) : void 0;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      id: f,
      style: g,
      type: "button",
      className: B,
      "data-ds-check": "project-switcher",
      "aria-label": P,
      "aria-haspopup": y || s === "panel" ? "dialog" : void 0,
      "aria-expanded": m,
      ...h,
      ...N,
      children: [
        y ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-tile", "aria-hidden": "true", "data-ds-check": "project-switcher-bar" }) : null,
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-mark", children: [
          /* @__PURE__ */ t(
            Se,
            {
              size: "sm",
              variant: y ? "surface" : "canvas",
              value: e,
              src: r === "person" ? i : void 0
            }
          ),
          y && d ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-dot", "aria-hidden": "true", "data-ds-check": "project-switcher-bar-dot" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", ref: y ? w : void 0, children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-project-switcher-name",
                y ? "mds-type-label-strong" : v ? "mds-type-title-card" : "mds-type-body-strong"
              ].join(" "),
              children: e
            }
          ),
          n ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-project-switcher-role",
                y && k ? "mds-project-switcher-role--bar-compact" : ""
              ].filter(Boolean).join(" "),
              children: n
            }
          ) : null
        ] }),
        S ? /* @__PURE__ */ t(
          pt,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              v && m ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const _u = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel",
  "barAppearance",
  "barUnread",
  "barNoPhoto",
  "barFont200"
], xc = $e("quality.search-debounce-ms"), yc = $e("motion.exit.md");
function Du({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: l,
  results: d,
  recent: m,
  onRecentPress: u,
  onRecentRemove: p,
  searchState: f = "idle",
  applied: g,
  onClearApplied: b,
  onMore: h,
  className: x,
  id: N,
  style: y,
  ref: v,
  children: k,
  ...A
}) {
  const [w, B] = C(!1), [S, P] = C(""), [M, T] = C(null), R = H(null), I = H(null), F = H(null), V = H(null), O = H(null), W = H(null), $ = H({ L: 0, R: 0 }), j = H(null), E = H(!0), X = tt(), [re, te] = C(!1);
  Ze(() => {
    const L = I.current;
    if (!L || typeof ResizeObserver > "u") return;
    const K = $e("size.row-text-min-width"), ee = () => te(L.getBoundingClientRect().width < K);
    ee();
    const se = new ResizeObserver(ee);
    return se.observe(L), () => se.disconnect();
  }, [w, i]);
  const oe = ue(
    (L) => {
      B(!1), T(null), P(""), W.current !== null && clearTimeout(W.current), L && s?.onCancel?.();
    },
    [s]
  ), he = ue(() => {
    j.current !== null && (window.clearTimeout(j.current), j.current = null), oe(E.current);
  }, [oe]), ce = ue(
    (L) => {
      if (!w) return;
      if (E.current = L, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        oe(L);
        return;
      }
      const { L: ee, R: se } = $.current;
      T({ mode: "closing", L: ee, R: se }), j.current !== null && window.clearTimeout(j.current), j.current = window.setTimeout(he, yc + 120);
    },
    [w, oe, he]
  );
  G(
    () => () => {
      j.current !== null && window.clearTimeout(j.current);
    },
    []
  ), G(() => {
    if (!w) return;
    const L = (K) => {
      K.key === "Escape" && ce(!0);
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [w, ce]);
  const ae = () => {
    S && (W.current !== null && clearTimeout(W.current), s?.onQueryChange?.(S), s?.onSubmit?.(S));
  }, de = () => {
    if (w) return;
    let L = 0, K = 0;
    const ee = F.current?.getBoundingClientRect(), se = O.current;
    if (ee && se) {
      const xe = window.getComputedStyle(se), Ee = se.getBoundingClientRect(), Ge = parseFloat(xe.paddingLeft) || 0, Re = parseFloat(xe.paddingRight) || 0;
      L = Math.max(0, ee.left - (Ee.left + Ge)), K = Math.max(0, Ee.right - Re - ee.right);
    }
    $.current = { L, R: K }, P(l ?? ""), mr(() => {
      B(!0), T({ mode: "from", L, R: K });
    }), s?.onOpen?.(), R.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        T((xe) => xe && xe.mode === "from" ? { ...xe, mode: "open" } : xe);
      });
    });
  }, Pe = (L) => {
    P(L), W.current !== null && clearTimeout(W.current), W.current = setTimeout(() => s?.onQueryChange?.(L), xc);
  }, { isPressed: Be, pressProps: He } = U({ onPress: de }), { isPressed: Le, pressProps: q } = U({ onPress: () => ce(!0) }), { isPressed: ge, pressProps: le } = U({ onPress: h }), { pressProps: ne } = U({ onPress: () => ce(!0) }), { isPressed: J, pressProps: pe } = U({
    onPress: () => {
      P(""), W.current !== null && clearTimeout(W.current), s?.onQueryChange?.(""), R.current?.focus();
    }
  }), { pressProps: be } = U({ onPress: () => s?.onQueryChange?.(S) }), { pressProps: _ } = U({ onPress: () => b?.() }), Z = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    w ? "mds-context-bar--searching" : "",
    x
  ].filter(Boolean).join(" "), Y = w && (f !== "idle" || !!d), D = w && !S && !!m?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (L) => {
        O.current = L, typeof v == "function" ? v(L) : v && (v.current = L);
      },
      id: N,
      style: y,
      className: Z,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...A,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": w || void 0, children: e ?? k }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-center", children: [
          s ? /* @__PURE__ */ t(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                w ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ c(
                "button",
                {
                  ref: F,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    re ? "mds-context-bar-box--icon-hidden" : "",
                    Be ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": X,
                  "aria-hidden": w || void 0,
                  inert: w || void 0,
                  ...He,
                  children: [
                    re ? null : /* @__PURE__ */ t(Aa, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: I, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ t("span", { id: X, className: "mds-context-bar-hint", children: o("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: I, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          w ? /* @__PURE__ */ c(
            "div",
            {
              ref: V,
              role: "search",
              className: [
                "mds-context-bar-field",
                M?.mode === "open" ? "mds-context-bar-field--open" : "",
                M?.mode === "closing" ? "mds-context-bar-field--closing" : ""
              ].filter(Boolean).join(" "),
              style: M ? {
                /* K1.4: the from frame plants the box's own insets; the
                 * open frame eases the SAME property to the full row
                 * (the class carries the transition); closing eases it
                 * back to the insets. One property, three phases. */
                /* #72 (F12): unitless zeros — the gate bans the raw
                 * 0px literal in .tsx; inset() takes a bare 0. */
                clipPath: M.mode === "open" ? "inset(0 0 0 0)" : `inset(0 ${Math.round(M.R)}px 0 ${Math.round(M.L)}px)`
              } : void 0,
              onTransitionEnd: (L) => {
                L.propertyName === "clip-path" && M?.mode === "closing" && he();
              },
              children: [
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-back",
                      Le ? "mds-context-bar-back--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("button.back"),
                    ...q,
                    children: /* @__PURE__ */ t(ht, {})
                  }
                ),
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: R,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: o("search.placeholder", { screen: i }),
                    value: S,
                    onChange: (L) => Pe(L.target.value),
                    onKeyDown: (L) => {
                      L.key === "Enter" && ae();
                    },
                    "aria-label": o("search.placeholder", { screen: i })
                  }
                ),
                S ? /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      J ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("sr.clearSearch"),
                    ...pe,
                    children: /* @__PURE__ */ t(Je, {})
                  }
                ) : null
              ]
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": w || void 0, children: [
          n,
          a === "sub" && h ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                ge ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": o("sr.more"),
              ...le,
              children: /* @__PURE__ */ t(Ut, {})
            }
          ) : null
        ] }),
        w ? /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
          /* @__PURE__ */ t("div", { className: "mds-context-bar-scrim", ...ne }),
          D ? /* @__PURE__ */ t("div", { className: "mds-context-bar-recent", children: m.slice(0, 5).map((L) => /* @__PURE__ */ t(wc, { text: L, onPress: u, onRemove: p }, L)) }) : null,
          Y ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
            f === "loading" ? /* @__PURE__ */ t("p", { className: "mds-context-bar-state mds-type-caption", children: o("search.searching") }) : null,
            f === "empty" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ t("p", { className: "mds-type-body", children: o("search.empty", { query: S, screen: i }) }),
              /* @__PURE__ */ t("p", { className: "mds-type-caption", children: o("search.emptyHint") })
            ] }) : null,
            f === "error" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ t("p", { className: "mds-type-body", children: o("search.error") }),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: "mds-context-bar-retry",
                  ...be,
                  children: o("button.retry")
                }
              )
            ] }) : null,
            d
          ] }) : null
        ] }) : g ? /* @__PURE__ */ c("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ t("span", { className: "mds-context-bar-applied-text mds-type-caption", children: o("search.applied", { query: g }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": o("sr.clearSearch"),
              ..._,
              children: /* @__PURE__ */ t(Je, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function wc({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: () => n?.(e) }), { pressProps: s } = U({ onPress: () => a?.(e) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Za, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": o("sr.clearSearch"),
        ...s,
        children: /* @__PURE__ */ t(Je, { size: 20 })
      }
    ) : null
  ] });
}
const Fu = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function Nc({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function Ou({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: l,
  ref: d,
  ...m
}) {
  const { isPressed: u, pressProps: p } = U({ onPress: s }), f = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    u ? "mds-tab--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: d,
      type: "button",
      role: "tab",
      className: f,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && i ? i : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...m,
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(Nc, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function qu({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = cr.toArray(e), u = m.some(
    (f) => f && typeof f == "object" && "props" in f && f.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...d,
      children: m.map((f, g) => {
        if (f && typeof f == "object" && "props" in f) {
          const b = f.props, h = u ? b.selected === !0 : g === p;
          return {
            ...f,
            props: { ...b, selected: h, onPress: () => {
              b.onPress?.(), a?.(g);
            } }
          };
        }
        return f;
      })
    }
  );
}
const zu = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Wu({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const u = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: d, id: s, style: l, className: u, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Uu = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Ac = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function Yu({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = wa(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !l ? "mds-save-state--pending-delay" : "",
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
        e === "draft" ? /* @__PURE__ */ t(Ti, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Sa, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(Bn, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: Ac[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const Gu = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Xu({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = H(null), u = H(0), p = H(0), f = n ? 5e3 : 3e3;
  G(() => (u.current = f, p.current = Date.now(), m.current = window.setTimeout(() => a?.(), f), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [e, f]);
  const g = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, u.current -= Date.now() - p.current);
  }, b = () => {
    m.current || (p.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, u.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: b,
      "data-ds-check": "toast",
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Qu = ["default", "withAction", "focusedPaused"];
function Ku({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  time: l,
  onPress: d,
  onLongPress: m,
  landed: u,
  onLandedEnd: p,
  presence: f,
  onPresenceEnd: g,
  state: b = "idle",
  disabled: h = !1,
  trailing: x,
  className: N,
  id: y,
  style: v,
  ref: k,
  ...A
}) {
  const { isPressed: w, pressProps: B } = U({ onPress: d, onLongPress: m, disabled: h });
  if (nt(u, p), b === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: y, style: v, ref: k, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
    ] });
  const S = [
    "mds-movement-row",
    "mds-object-row",
    w ? "mds-object-row--pressed" : "",
    h ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    N
  ].filter(Boolean).join(" "), P = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    e,
    n,
    a == null ? o("money.ariaMissing") : "",
    s ? o("state.draft") : l ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      id: y,
      style: v,
      type: "button",
      className: S,
      disabled: h,
      "aria-label": P,
      "data-ds-check": "movement-row",
      ...B,
      ...at({ id: y, landed: u, presence: f }),
      onAnimationEnd: rt(g),
      ...A,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. */
          /* @__PURE__ */ t(Se, { value: i })
        ) : (
          /* C5 (owner decision 2026-12-13, DIAGNOSIS #62): the movement
             icon is INFORMATION — it rides bare, NO EntityMark around it,
             size 20 in text-secondary. The 24-in-a-mark build was the
             A7 default the owner's C5 ruling now replaces. */
          /* @__PURE__ */ t("span", { className: "mds-movement-row-icon", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(bs, { size: 20 }) : /* @__PURE__ */ t(vs, { size: 20 }) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: a, flow: r }) }),
          /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ t(ye, { tone: "waiting", label: o("state.draft") }) : typeof (x ?? l) == "string" ? ie({ text: x ?? l }) : x ?? l })
        ] })
      ]
    }
  );
}
const Ju = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function eh({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: l,
  onLongPress: d,
  landed: m,
  onLandedEnd: u,
  presence: p,
  onPresenceEnd: f,
  state: g = "idle",
  disabled: b = !1,
  className: h,
  id: x,
  style: N,
  ref: y,
  ...v
}) {
  const { isPressed: k, pressProps: A } = U({ onPress: l, onLongPress: d, disabled: b });
  if (nt(m, u), g === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: x, style: N, ref: y, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
    ] });
  const w = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    b ? "mds-object-row--disabled" : "",
    h
  ].filter(Boolean).join(" "), B = [
    o("sr.transferFrom", { from: e, to: n }),
    a,
    r == null ? o("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: x,
      style: N,
      className: w,
      disabled: b,
      "aria-label": B,
      "data-ds-check": "transfer-row",
      ...A,
      ...at({ id: x, landed: m, presence: p }),
      onAnimationEnd: rt(f),
      ...v,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(Se, { value: i })
        ) : (
          /* C5 (owner decision 2026-12-13, DIAGNOSIS #62): the transfer icon
             is information — bare, NO EntityMark, size 20, text-secondary. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Yi, { size: 20 }) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            e,
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: ie({ text: s }) }) : null
        ] })
      ]
    }
  );
}
const th = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Sc = {
  cash: Fi,
  bank: qi,
  wallet: Wi
};
function nh({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: l = "idle",
  landed: d,
  onLandedEnd: m,
  presence: u,
  onPresenceEnd: p,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  const { hidden: N } = We(), y = l === "loading", v = Sc[n], { isPressed: k, pressProps: A } = U({ onPress: s, disabled: y });
  nt(d, m);
  const w = [
    e,
    o("fund.balanceWord"),
    i ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), B = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    y ? "mds-fund-card--loading" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: h,
      type: "button",
      id: g,
      style: b,
      className: B,
      "aria-label": w,
      disabled: y,
      "data-ds-check": "fund-card",
      ...at({ id: g, landed: d, presence: u }),
      onAnimationEnd: rt(p),
      ...A,
      ...x,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(Se, { size: "sm", children: /* @__PURE__ */ t(v, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          i ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: y ? /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t(z, { variant: "hero" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }) : N ? /* @__PURE__ */ t(fe, { value: a, size: "lg" }) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t(fe, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ t("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const ah = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function oa(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Pc({
  value: e,
  total: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m } = We(), u = m && a !== "loading", p = a === "loading", f = oa(e), g = oa(n), b = g !== null && g > 0 && f !== null && f >= 0, h = b ? Math.min(f, g) : 0, x = b ? g : 1, N = Math.round(h / x * 1e3) / 10, y = Math.max(x - h, 0), v = H(null), k = H(null);
  Ze(() => {
    const w = v.current, B = k.current;
    if (k.current = N, !w || B === null || B === N || B <= 0 || N <= 0) {
      w && w.removeAttribute("data-fill-anim");
      return;
    }
    w.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(B / N * 1e4) / 1e4)
    ), w.setAttribute("data-fill-anim", "from");
    const S = () => w.setAttribute("data-fill-anim", "settled"), P = requestAnimationFrame(() => requestAnimationFrame(S));
    return () => cancelAnimationFrame(P);
  });
  const A = [
    "mds-payment-progress",
    u ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: l,
      id: i,
      style: s,
      className: A,
      role: u || p ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: Me(e, { texts: me() }).aria,
        total: Me(n, { texts: me() }).aria
      }),
      "aria-valuenow": u || p ? void 0 : N,
      "aria-valuemin": u || p ? void 0 : 0,
      "aria-valuemax": u || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...d,
      children: u ? /* @__PURE__ */ t("span", { className: "mds-payment-progress-hidden mds-type-caption", children: me().hidden }) : /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: v,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${N}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          o("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(fe, { value: h / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(fe, { value: y / 1e3 }) })
        ] })
      ] })
    }
  );
}
const rh = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function ih({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: l,
  markTone: d,
  mark: m = !0,
  action: u,
  onPress: p,
  state: f = "idle",
  landed: g,
  onLandedEnd: b,
  presence: h,
  onPresenceEnd: x,
  className: N,
  id: y,
  style: v,
  ref: k,
  ...A
}) {
  const { hidden: w } = We(), B = f === "loading", { isPressed: S, pressProps: P } = U({ onPress: p, disabled: B });
  nt(g, b);
  const M = a === "owed-to-you" ? "forYou" : "againstYou";
  if (B)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: y, style: v, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(Se, { children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
    ] }) });
  const T = [
    e,
    Me(n, { debt: M, texts: me() }).aria,
    r,
    i !== void 0 && s !== void 0 ? o("sr.debtProgress", {
      paid: Me(i, { texts: me() }).aria,
      total: Me(s, { texts: me() }).aria
    }) : "",
    l === "overdue" ? o("debt.overdue") : "",
    l === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), R = [
    "mds-card-shell",
    "mds-debt-card",
    S ? "mds-card-shell--pressed" : "",
    N
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: y,
      style: v,
      className: R,
      "aria-label": T,
      "data-ds-check": "debt-card",
      ...at({ id: y, landed: g, presence: h }),
      onAnimationEnd: rt(x),
      ...P,
      ...A,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ t(Se, { tone: d, value: e }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? ie({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: n, debt: M }) }),
            l === "overdue" ? /* @__PURE__ */ t(ye, { tone: "waiting", label: o("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ t(ye, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !w && i !== void 0 && s !== void 0 && l !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(Pc, { value: i, total: s }) }) : null,
        l !== "done" && u ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: u }) : null
      ]
    }
  );
}
const sh = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function la({
  label: e,
  counted: n,
  value: a,
  loading: r,
  compact: i,
  colRef: s
}) {
  return /* @__PURE__ */ c("span", { ref: s, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ t("span", { className: "mds-debt-summary-label mds-type-label", children: e }),
    r ? /* @__PURE__ */ t(z, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ t(fe, { value: a, size: i ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ t(z, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function oh({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = a === "loading", [u, p] = C([!1, !1]), f = H([null, null]), g = H(null), b = H(""), h = H(0), x = H(() => {
  }), N = ue(() => {
    const k = g.current;
    if (!k || m) return;
    const w = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(k.clientWidth)}`, B = w !== b.current;
    if (b.current = w, B) {
      h.current = 0, p([!1, !1]), h.current < 4 && (h.current += 1, requestAnimationFrame(() => x.current()));
      return;
    }
    let S = !1;
    const P = [!1, !1];
    f.current.forEach((M, T) => {
      M && M.getBoundingClientRect().width > k.clientWidth + 1 && (P[T] = !0, S = !0);
    }), p((M) => {
      const T = [M[0] || P[0], M[1] || P[1]];
      return T[0] === M[0] && T[1] === M[1] ? M : T;
    }), S && h.current < 4 ? (h.current += 1, requestAnimationFrame(() => x.current())) : h.current = 0;
  }, [m]);
  Ze(() => {
    x.current = N;
  }, [N]), Ze(() => {
    if (N(), typeof MutationObserver > "u") return;
    const k = new MutationObserver(() => x.current());
    return k.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => k.disconnect();
  }, [N]);
  const y = [
    o("debt.forYou"),
    Me(e.value, { texts: me() }).aria,
    e.counted
  ].join(" "), v = [
    o("debt.againstYou"),
    Me(n.value, { texts: me() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (k) => {
        g.current = k, typeof l == "function" ? l(k) : l && typeof l == "object" && (l.current = k);
      },
      id: i,
      style: s,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${y}. ${v}.`,
      "data-ds-check": "debt-summary",
      ...d,
      children: [
        /* @__PURE__ */ t(
          la,
          {
            label: o("debt.forYou"),
            counted: e.counted,
            value: e.value,
            loading: m,
            compact: u[0],
            colRef: (k) => {
              f.current[0] = k;
            }
          }
        ),
        /* @__PURE__ */ t(
          la,
          {
            label: o("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            loading: m,
            compact: u[1],
            colRef: (k) => {
              f.current[1] = k;
            }
          }
        )
      ]
    }
  );
}
const lh = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Bc(e) {
  return o(`badge.${e}`);
}
function dh({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: l = !1,
  action: d,
  onPress: m,
  state: u = "idle",
  landed: p,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: b,
  className: h,
  id: x,
  style: N,
  ref: y,
  ...v
}) {
  const k = u === "loading", A = k || l, { isPressed: w, pressProps: B } = U({ onPress: m, disabled: A });
  if (nt(p, f), k)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: x, style: N, ref: y, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(Se, { children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
    ] }) });
  const S = [
    e,
    n,
    a != null ? Me(a, { texts: me() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? Bc(i) : "",
    l ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), P = [
    "mds-card-shell",
    "mds-order-card",
    w ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: x,
      style: N,
      className: P,
      "aria-label": S,
      "data-ds-check": "order-card",
      ...at({ id: x, landed: p, presence: g }),
      onAnimationEnd: rt(b),
      disabled: A || void 0,
      ...B,
      ...v,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(Se, { value: e }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Gt, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? ie({ text: r }) : r }),
          s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(ye, { tone: i }) }) : null
        ] }) : null,
        !l && d ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const ch = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Mc(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Cc(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? e - 1 : e;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function mh({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: l = "idle",
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const g = l === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", d].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...f,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ t(
              we,
              {
                label: o("manage.srPrevWeek"),
                onPress: s.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ t(ht, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": s.monthSr ?? s.monthLabel,
                onClick: s.onMonthPress,
                children: ie({ text: s.monthLabel })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: s.isCurrentWeek,
                onClick: s.onToday,
                children: o("manage.today")
              }
            ),
            /* @__PURE__ */ t(
              we,
              {
                label: o("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ t(Ke, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((b) => {
          const h = Mc(b.date);
          if (!h) return null;
          const x = Cc(h.y, h.m, h.d), N = n === b.date, y = a === b.date, v = b.items ?? 0, k = o(`day.${x}`) ?? String(x), A = o(`month.${h.m}`) ?? String(h.m), w = [
            `${k} ${h.d} ${A}`,
            y ? o("sr.weekStripToday") : "",
            v > 0 ? o("sr.weekStripItems", { counted: v }) : ""
          ].filter(Boolean).join(o("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": N,
              "aria-label": w,
              className: [
                "mds-week-strip-day",
                N ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: g || void 0,
              onClick: () => i?.(b.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: k }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: h.d }),
                !g && v > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : v <= 3 ? Array.from({ length: v }, (B, S) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, S)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: v }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            b.date
          );
        })
      ]
    }
  );
}
const uh = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Hc(e) {
  const n = `badge.${e}`;
  return o(n);
}
const dt = 64;
function Tc(e) {
  return xr({ h: e, m: 0 });
}
function hh({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = i === "loading", f = Array.from({ length: Math.max(0, a - n) }, (x, N) => n + N), g = (x) => (x / 60 - n) * dt;
  if (!p && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: o("agenda.emptyDay") });
  const b = [...e].sort((x, N) => x.hour * 60 + (x.startMinutes ?? 0) - (N.hour * 60 + (N.startMinutes ?? 0))), h = [];
  return b.forEach((x, N) => {
    const y = x.hour * 60 + (x.startMinutes ?? 0), v = x.minutes ? y + x.minutes : y, k = h.find((A) => y < A.end && v > A.start);
    k ? (k.items.push(N), k.end = Math.max(k.end, v)) : h.push({ start: y, end: v, items: [N] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: f.map((x) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: ie({ text: Tc(x) }) }, x)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: f.length * dt },
            children: p ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: dt, insetInline: 0, height: dt * 1.5 }, children: /* @__PURE__ */ t(z, { variant: "body" }) }) : /* @__PURE__ */ c(Q, { children: [
              h.map((x) => {
                const N = 100 / x.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: g(x.start),
                      height: Math.max(x.end - x.start, 0) * (dt / 60)
                    },
                    children: x.items.map((y, v) => {
                      const k = b[y], A = k.hour * 60 + (k.startMinutes ?? 0), w = k.minutes ? A + k.minutes : A, B = [
                        k.time,
                        k.label,
                        k.tone && k.tone !== "neutral" ? Hc(k.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return k.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": B,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${k.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: g(A) - g(x.start),
                            insetInlineStart: `${v * N}%`,
                            width: `calc(${N}% - ${v === 0 ? 0 : 4}px)`,
                            height: Math.max((w - A) * (dt / 60), 32)
                          },
                          onClick: () => k.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: k.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: k.time ? ie({ text: k.time }) : null })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": B,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: g(A) - g(x.start),
                            insetInlineStart: `${v * N}%`,
                            maxWidth: `${N}%`
                          },
                          onClick: () => k.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip", children: [
                              k.time ? /* @__PURE__ */ t(Q, { children: ie({ text: `${k.time} · ` }) }) : null,
                              k.label
                            ] })
                          ]
                        },
                        y
                      );
                    })
                  },
                  x.start
                );
              }),
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ t("div", { className: "mds-day-timeline-now", style: { top: g(r) }, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const ph = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function fh({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  highlight: l,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = d === "loading", h = e.filter((k) => k.rows.length > 0), x = H(null), [N, y] = C(!1);
  Ze(() => {
    const k = x.current;
    if (!k) return;
    const A = () => {
      const B = k.scrollHeight > k.clientHeight + 1;
      y((S) => S === B ? S : B);
    };
    if (A(), typeof ResizeObserver > "u") return;
    const w = new ResizeObserver(A);
    return w.observe(k), Array.from(k.children).forEach((B) => w.observe(B)), () => w.disconnect();
  }, [h.length, b]), G(() => {
    if (!r || !x.current) return;
    const k = x.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    k instanceof HTMLElement && (x.current.scrollTop = k.offsetTop);
  }, [r]);
  const v = () => {
    !i || !x.current || x.current.scrollTop < x.current.clientHeight && i();
  };
  return b ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: u, style: p, ref: f, ...g, children: [0, 1].map((k) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(z, { variant: "caption" }) }),
    /* @__PURE__ */ c(Ce, { children: [
      /* @__PURE__ */ t(Qe, { label: "…", leading: /* @__PURE__ */ t(z, { variant: "mark" }), value: /* @__PURE__ */ t(z, { variant: "caption" }) }),
      /* @__PURE__ */ t(Qe, { label: "…", leading: /* @__PURE__ */ t(z, { variant: "mark" }), value: /* @__PURE__ */ t(z, { variant: "caption" }) })
    ] })
  ] }, k)) }) : h.length === 0 ? /* @__PURE__ */ t(
    Tn,
    {
      label: o("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(Yt, { size: 24 })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...g,
      children: [
        a,
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-agenda-list-scroll", N ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: x,
            onScroll: v,
            children: h.map((k) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": k.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ c("span", { children: [
                typeof k.label == "string" && l && k.label.startsWith(l) ? /* @__PURE__ */ c(Q, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: l }),
                  ie({ text: k.label.slice(l.length) })
                ] }) : ie({ text: k.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  o("sr.listSeparator"),
                  k.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(Ce, { children: k.rows.map((A) => /* @__PURE__ */ t(
                Qe,
                {
                  label: A.label,
                  caption: A.caption,
                  value: /* @__PURE__ */ t("bdi", { dir: "ltr", children: A.time }),
                  trailing: A.badge ?? (A.tone ? /* @__PURE__ */ t(ye, { tone: A.tone }) : void 0),
                  onPress: A.onPress,
                  leading: s === !1 ? !1 : A.label
                },
                `${A.label}-${A.time}`
              )) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const gh = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function bh({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = i === "loading", f = e.some((g) => g.slots.length > 0);
  return !p && !f ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: o("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...u,
      children: e.map((g) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: g.label }),
        p ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (b, h) => /* @__PURE__ */ t(z, { variant: "caption" }, h)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": g.label, children: g.slots.map((b) => {
          const h = g.disabled?.includes(b) ?? !1, x = n === b;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": x,
              "aria-label": h ? `${b} ${o("sr.slotUnavailable")}` : b,
              disabled: h,
              className: ["mds-slot-picker-slot", x ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(b),
              children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: b })
            },
            b
          );
        }) })
      ] }, g.label))
    }
  );
}
const kh = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], jc = Math.max(
  Ne.track.fill,
  Ne.track["dot-delay"] + Ne.track.dot,
  Ne.track["text-delay"] + Ne.track.text
), Zc = Ne.duration.sm;
function da({
  items: e,
  current: n,
  fillFrom: a
}) {
  return /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((r, i) => {
    const s = i === n ? "current" : i < n ? "done" : "", l = i === n && r.tone === "problem";
    return /* @__PURE__ */ c(
      "div",
      {
        className: [
          "mds-status-track-step",
          s ? `mds-status-track-step--${s}` : "",
          l ? "mds-status-track-step--problem" : ""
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
function Lc({
  items: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = Math.max(0, Math.min(n, e.length - 1)), m = e[d]?.label ?? "", u = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: d + 1, m: e.length }),
    m
  ].join(o("sr.listSeparator")), [p, f] = C(null), [g, b] = C(null), h = e[d]?.tone, x = `${d}|${h ?? ""}|${e.map((y) => `${y.label}|${y.tone ?? ""}`).join("§")}`;
  if (p === null || p.sig !== x) {
    const y = (g?.key ?? 0) + 1, v = p !== null && d > p.value && h !== "problem" && h !== "neutral", k = p === null ? null : v ? { kind: "advance", from: p.value, key: y } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: p.value, items: p.items, key: y }
    );
    f({ sig: x, value: d, tone: h, items: e }), k !== null ? b(k) : g !== null && b(null);
  }
  return G(() => {
    if (!g) return;
    const y = g.kind === "advance" ? jc : Zc, v = window.setTimeout(() => b(null), y + 80);
    return () => window.clearTimeout(v);
  }, [g]), /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": u,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": g ? g.kind === "advance" ? "advancing" : "settling" : void 0,
      ...l,
      children: [
        g?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(da, { items: g.items, current: g.from }) }) : null,
        /* @__PURE__ */ t(
          da,
          {
            items: e,
            current: d,
            fillFrom: g?.kind === "advance" ? g.from : void 0
          }
        )
      ]
    }
  );
}
const vh = ["early", "mid", "last", "problem"];
function $c(e) {
  const n = `badge.${e}`;
  return o(n);
}
function xh({
  label: e,
  caption: n,
  time: a,
  tone: r,
  badge: i,
  driver: s,
  action: l,
  onPress: d,
  state: m = "idle",
  className: u,
  id: p,
  style: f,
  ref: g,
  ...b
}) {
  const h = m === "loading", { isPressed: x, pressProps: N } = U({ onPress: d, disabled: h });
  if (h)
    return /* @__PURE__ */ t("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: f, ref: g, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ t(Se, { children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] })
    ] }) });
  const y = [
    `${o("delivery.to")} ${e}`,
    n,
    a,
    i ? i.props.label ?? "" : "",
    r && r !== "neutral" ? $c(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: g,
      type: "button",
      id: p,
      style: f,
      className: [
        "mds-card-shell",
        "mds-delivery-request-card",
        x ? "mds-card-shell--pressed" : "",
        u
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "delivery-request-card",
      ...N,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          s ? /* @__PURE__ */ t(Se, { value: s }) : /* @__PURE__ */ t(Se, { children: /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ t(Or, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${e}` }),
            n ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          i || (r ? /* @__PURE__ */ t(ye, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Gt, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: typeof a == "string" ? ie({ text: a }) : a })
        ] }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const yh = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function wh({
  label: e,
  caption: n,
  value: a,
  inList: r = !0,
  result: i,
  accept: s,
  reject: l,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = d === "rejected", h = d === "accepting", x = d === "loading", N = [
    o("quote.offerFrom", { label: e }),
    o("quote.approved"),
    Me(a, { texts: me() }).aria,
    o("quote.resultSentence"),
    b ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      role: "group",
      "aria-label": N,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        b ? "mds-quote-card--rejected" : "",
        x ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ t(Se, { tone: "done", value: e }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-quote-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            b ? /* @__PURE__ */ t(ye, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ t(fe, { value: a, size: "lg" }),
          /* @__PURE__ */ t("span", { className: "mds-quote-card-result mds-type-caption", children: i ?? o("quote.resultSentence") })
        ] }),
        r && !b ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ t("span", { "aria-hidden": h || void 0, className: h ? "mds-quote-card--await" : "", children: s }),
          l
        ] }) : null
      ]
    }
  );
}
const Nh = ["inList", "inSheet", "accepting", "rejected"];
function Vc({ className: e, ...n }) {
  return /* @__PURE__ */ t(
    Lc,
    {
      className: ["mds-job-track", e].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Ah = ["running", "problem"];
function Sh({
  label: e,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: i,
  result: s,
  decided: l,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = d === "loading", h = e ?? o("issue.title"), x = [
    h,
    ...n.map((N) => `${N.key}: ${N.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ t(
    Ce,
    {
      ref: f,
      id: u,
      style: p,
      role: "group",
      "aria-label": x,
      className: ["mds-issue-proposal-card", b ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...g,
      children: b ? /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(z, { variant: "body" }) }),
        /* @__PURE__ */ c(yt, { children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ki, { size: 20 }) }),
          /* @__PURE__ */ t("span", { children: h })
        ] }),
        /* @__PURE__ */ t(yt, { children: /* @__PURE__ */ t("dl", { className: "mds-issue-proposal-card-list", children: n.map((N) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ t("dt", { className: "mds-type-caption", children: N.key }),
          /* @__PURE__ */ t("dd", { className: "mds-type-body", children: N.value })
        ] }, N.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            i
          ] }),
          s ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: s }) : null
        ] }) : /* @__PURE__ */ t(ye, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const Ph = ["owner", "driver", "decided", "loading"];
function Tt(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function ca(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function ir({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: l,
  whatsAppLabel: d,
  channels: m = "both",
  canCall: u = !0,
  placement: p = "inline",
  primaryChannel: f,
  status: g,
  disabled: b = !1,
  numberLine: h = "top",
  onBeforeOpen: x,
  className: N,
  id: y,
  style: v,
  ref: k,
  ...A
}) {
  const w = Tt(e), [B, S] = C(!1), [P, M] = C(!1), [T, R] = C(null), [I, F] = C(null), [V, O] = C(!1), W = async () => {
    try {
      await navigator.clipboard.writeText(e.replace(/[^\d]/g, ""));
    } catch {
    }
    S(!0), window.setTimeout(() => S(!1), 2e3);
  };
  if (i)
    return /* @__PURE__ */ c(
      "div",
      {
        ref: k,
        id: y,
        style: v,
        className: ["mds-contact-bar", "mds-contact-bar--locked", N].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": o("contact.marketNote"),
        ...A,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
        ]
      }
    );
  const $ = I ? Tt(I) : w, j = T !== null, E = V ? { text: o("contact.numberError"), icon: null } : g ?? null, X = (oe) => (he) => {
    !x || I || (he.preventDefault(), R(oe), O(!1), x().then((ce) => {
      F(ce), R(null);
      const ae = oe === "call" ? `tel:${Tt(ce)}` : ca(Tt(ce), l);
      window.open(ae, oe === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      R(null), O(!0);
    }));
  }, re = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        f === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: u ? `tel:${$}` : void 0,
      role: u ? void 0 : "button",
      onClick: u ? X("call") : (oe) => {
        oe.preventDefault(), M(!0);
      },
      "aria-disabled": b || j ? "true" : void 0,
      "aria-busy": T === "call" ? "true" : void 0,
      "aria-label": o("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ys, { size: 20 }) }),
        o("contact.call")
      ]
    }
  ), te = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        f === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: ca($, l),
      target: "_blank",
      rel: "noreferrer",
      onClick: X("whatsapp"),
      "aria-disabled": b || j ? "true" : void 0,
      "aria-busy": T === "whatsapp" ? "true" : void 0,
      "aria-label": o("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ns, { size: 20 }) }),
        d || o("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: y,
      style: v,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        m === "call" ? "mds-contact-bar--call-only" : "",
        p === "sticky" ? "mds-contact-bar--sticky" : "",
        N
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...A,
      children: [
        E ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            E.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: E.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: E.text })
          ] })
        ) : null,
        s && h === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: ie({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: W,
              "aria-label": o("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: B ? /* @__PURE__ */ t(Ve, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t($n, { size: 20, "aria-hidden": "true" })
            }
          ),
          B ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: o("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: m === "call" ? re : f === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(Q, { children: [
            te,
            re
          ] })
        ) : f === "call" ? /* @__PURE__ */ c(Q, { children: [
          re,
          te
        ] }) : d ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(Q, { children: [
            te,
            re
          ] })
        ) : /* @__PURE__ */ c(Q, { children: [
          re,
          te
        ] }) }),
        s && h === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: I ?? e }),
            /* @__PURE__ */ c(
              ke,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": o("contact.copyNumber", { name: n }),
                onPress: W,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: B ? /* @__PURE__ */ t(Ve, { size: 16 }) : /* @__PURE__ */ t($n, { size: 16 }) }),
                  o("contact.copyNumberAction")
                ]
              }
            ),
            B ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: o("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null,
        P ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            ve,
            {
              label: o("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => M(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: o("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    ke,
                    {
                      variant: "primary",
                      onPress: W,
                      children: o(B ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    ke,
                    {
                      variant: "secondary",
                      onPress: () => M(!1),
                      children: o("contact.closeSheet")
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
const Bh = ["plain", "market", "driver", "locked"];
function Mh({
  mode: e,
  value: n,
  onChange: a,
  error: r,
  readOnly: i = !1,
  density: s = "regular",
  action: l,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = d === "loading", h = !!n, x = [
    o("evidence.title"),
    e === "photo" ? o(h ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    e === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    e === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      role: "group",
      "aria-label": x,
      className: [
        "mds-evidence-slot",
        s === "large" ? "mds-evidence-slot--large" : "",
        b ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...g,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        b ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "body" }) }) : e === "photo" ? h ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ t("img", { className: "mds-media-fill", src: n, alt: o("evidence.photoTaken") }),
          i ? null : /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": o("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ t(Ut, { size: 20 })
            }
          )
        ] }) : i ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Xt, { size: 24 }) }),
              /* @__PURE__ */ t("span", { children: o("evidence.takePhoto") })
            ]
          }
        ) : e === "code" ? i ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? o("evidence.entered") : "—" }) : /* @__PURE__ */ t(
          ut,
          {
            label: o("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (N) => a?.(N)
          }
        ) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !i && l ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const Ch = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function ma({
  label: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = !!(n && n.trim()), m = d ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ss, { size: 20 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-location-slot-key mds-type-label", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-location-slot-address", children: d ? n : "—" })
        ] }),
        m ? /* @__PURE__ */ c(
          "a",
          {
            className: "mds-location-slot-link",
            href: m,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": o("sr.openMaps"),
            children: [
              o("location.openMaps"),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Ke, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const Hh = ["origin", "destination", "empty"];
function Th({
  label: e,
  origin: n,
  destination: a,
  owner: r,
  phone: i,
  items: s,
  value: l,
  stage: d = "active",
  evidence: m = !1,
  action: u,
  quote: p,
  proposal: f,
  state: g = "idle",
  landed: b,
  onLandedEnd: h,
  presence: x,
  onPresenceEnd: N,
  className: y,
  id: v,
  style: k,
  ref: A,
  ...w
}) {
  return nt(b, h), g === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: v, style: k, ref: A, ...w, children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(z, { variant: "body" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(z, { variant: "caption" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(z, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: A,
      id: v,
      style: k,
      className: ["mds-driver-job", y].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...at({ id: v, landed: b, presence: x }),
      onAnimationEnd: rt(N),
      ...w,
      children: [
        /* @__PURE__ */ t("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${e}` }),
        /* @__PURE__ */ t(ma, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ t(ma, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ t(ir, { value: i, label: r, density: "large" }),
        /* @__PURE__ */ t(Vc, { items: s, value: l }),
        d === "awaiting-owner" && f ? /* @__PURE__ */ t("div", { className: "mds-driver-job-action", children: f }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          d === "quoting" ? p : null,
          d === "active" && m ? m : null,
          u
        ] })
      ]
    }
  );
}
const jh = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], Ic = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Ec = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Zh({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = o(Ic[e]), u = a ?? (e === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, u ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ t(ye, { tone: Ec[e], label: m }),
        u ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: u }) : null,
        e === "rejected" ? /* @__PURE__ */ t(yt, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const Lh = ["waiting", "approved", "rejected"];
function Rc(e) {
  return e.byRequest || e.amount === void 0 ? o("listing.priceOnRequest") : Me(e.amount, { texts: me() }).aria;
}
function $h({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  icon: l,
  unavailable: d = !1,
  locked: m = !1,
  onPress: u,
  state: p = "idle",
  aspect: f = "4:3",
  price: g,
  saved: b,
  onSave: h,
  verified: x = !1,
  tag: N,
  lines: y,
  postedAt: v,
  delivers: k = !1,
  stale: A = !1,
  notice: w,
  size: B = "md",
  onRemove: S,
  className: P,
  id: M,
  style: T,
  ref: R,
  ...I
}) {
  const F = p === "loading", V = p === "unavailable", O = p === "preview", W = B === "mini", $ = b ?? !1, j = !!(g || N || w || b !== void 0 || h || x || y !== void 0 || v !== void 0 || k || A || W || V || O), { isPressed: E, pressProps: X } = U({
    onPress: () => u?.(),
    disabled: F || O || V
  });
  if (F && !j)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: M, style: T, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(z, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] })
    ] });
  if (j) {
    const te = [
      "mds-listing-card",
      "mds-listing-card--market",
      f === "square" || W ? "mds-listing-card--square" : "",
      W ? "mds-listing-card--mini" : "",
      V ? "mds-listing-card--unavailable" : "",
      O ? "mds-listing-card--preview" : "",
      E ? "mds-listing-card--pressed" : "",
      P
    ].filter(Boolean).join(" ");
    if (F)
      return /* @__PURE__ */ c("div", { className: te, "aria-busy": "true", id: M, style: T, "data-ds-check": "listing-card", ...I, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(z, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] })
      ] });
    const oe = [
      e,
      V ? o("listing.noLonger") : g ? Rc(g) : "",
      ...V ? [] : y ?? [],
      V ? "" : v ?? "",
      N && !V ? N.fullLabel ?? N.label : "",
      x ? o("listing.verifiedWord") : "",
      k && !V ? o("listing.deliversWord") : ""
    ].filter(Boolean).join(o("sr.listSeparator")), he = !O && !W && !V && (h || $) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", $ ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": $,
        "aria-label": o("listing.saveOf", { name: e }),
        onClick: (ce) => {
          ce.stopPropagation(), h?.();
        },
        onPointerDown: (ce) => ce.stopPropagation(),
        onPointerUp: (ce) => ce.stopPropagation(),
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Vn, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(Vn, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: R,
        id: M,
        style: T,
        className: te,
        "data-ds-check": "listing-card",
        ...u && !V && !O ? {
          role: "link",
          tabIndex: 0,
          "aria-label": oe
        } : {},
        ...X,
        onKeyDown: (ce) => {
          ce.key === "Enter" && u && !V && !O && (ce.preventDefault(), u?.());
        },
        ...I,
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ c("span", { className: ["mds-listing-card-figure", f === "square" || W ? "mds-listing-card-figure--square" : ""].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t(_c, { image: s, categoryIcon: l }),
            he,
            x && !V && !O && !W ? (
              /* The entity-approved badge — the EntityMark badge shape
                 (white circle + Fill 14 + surface ring), not a button. */
              /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", "aria-hidden": "true", children: /* @__PURE__ */ t(Ha, { size: 14, weight: "fill" }) })
            ) : null,
            (N || V) && !O && !W ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              ye,
              {
                tone: "neutral",
                label: V ? o("listing.noLonger") : N.label,
                icon: V ? /* @__PURE__ */ t(ro, { size: 14 }) : N.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
            N && !V && !O && !W ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(ye, { tone: "neutral", label: N.label, icon: N.icon }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
            W ? (
              /* Mini: the prefix + amount alone (no unit) in label-strong. */
              /* @__PURE__ */ c("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                g?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: g.prefix }) : null,
                g?.amount !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-amount mds-type-label-strong", dir: "ltr", children: Me(g.amount, { texts: me() }).display }) : null
              ] })
            ) : V ? (
              /* The saved listing that is gone: the price/lines/time rows
                 disappear and «أزل» takes their place (concept §13.1) —
                 only with the app's action (#39). */
              S ? /* @__PURE__ */ t(ke, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: S, children: o("listing.remove") }) : null
            ) : g ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: g.byRequest || g.amount === void 0 ? (
              /* «السعر عند التواصل» replaces the whole line. */
              /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: o("listing.priceOnRequest") })
            ) : /* @__PURE__ */ c(Q, { children: [
              g.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: g.prefix }) : null,
              /* @__PURE__ */ t(hn, { hidden: !1, children: /* @__PURE__ */ t(fe, { value: g.amount, mode: "detailed", size: "md" }) }),
              g.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: o("listing.perUnit", { unit: g.unit }) }) : null
            ] }) }) : null,
            !W && !V && y ? y.map((ce, ae) => /* @__PURE__ */ t("span", { className: "mds-listing-card-line mds-type-caption", children: ce }, ae)) : null,
            !W && !V && v ? /* @__PURE__ */ c("span", { className: "mds-listing-card-time mds-type-caption", children: [
              ie({ text: v }),
              k ? /* @__PURE__ */ t(bo, { size: 16, className: "mds-listing-card-time-icon", "aria-hidden": "true" }) : null
            ] }) : null,
            !W && !V && A ? /* @__PURE__ */ c("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(Pa, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              o("listing.staleHint")
            ] }) : null,
            !W && !V && w ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(ye, { tone: w.tone, label: w.label, icon: w.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const re = [
    e,
    d ? o("listing.unavailable") : m ? "" : n !== void 0 ? Me(n, { texts: me() }).aria : "",
    d || m || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: R,
      type: "button",
      id: M,
      style: T,
      className: [
        "mds-listing-card",
        E ? "mds-listing-card--pressed" : "",
        P
      ].filter(Boolean).join(" "),
      "aria-label": re,
      "data-ds-check": "listing-card",
      ...X,
      ...I,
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
        ) : /* @__PURE__ */ t(Xt, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          d ? /* @__PURE__ */ t(ye, { tone: "neutral", label: o("listing.unavailable") }) : m ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ t(hn, { hidden: !1, children: /* @__PURE__ */ t(fe, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(Se, { value: i, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
function _c({ image: e, categoryIcon: n }) {
  const [a, r] = C(
    e ? "loading" : "failed"
  ), [i, s] = C(e);
  return i !== e && (s(e), r(e ? "loading" : "failed")), e && a !== "failed" ? /* @__PURE__ */ t(
    "img",
    {
      className: "mds-media-fill",
      src: e,
      alt: "",
      "aria-hidden": "true",
      loading: "lazy",
      onLoad: () => r("loaded"),
      onError: () => r("failed")
    }
  ) : /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(Xt, { size: 24, className: "mds-listing-card-figure-empty" }) });
}
const Vh = [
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
], Oe = 1, dn = 4, jt = 1.5, Dc = 2, Fc = 8, Zt = (e, n, a) => Math.min(a, Math.max(n, e));
function Ih({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: l,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const g = H(null), b = Math.max(0, Math.min(n ?? 0, e.length - 1)), h = e.length <= 1, x = H(!1);
  G(() => {
    const v = g.current;
    if (!v) return;
    const k = v.children[b];
    if (k && typeof v.scrollTo == "function") {
      x.current = !0;
      const A = v.children[0].offsetLeft;
      v.scrollTo({ left: k.offsetLeft - A, behavior: "smooth" }), window.setTimeout(() => {
        x.current = !1;
      }, 420);
    }
  }, [b]);
  const N = () => {
    const v = g.current;
    if (!v || !a || x.current) return;
    const k = Math.round(Math.abs(v.scrollLeft) / Math.max(v.clientWidth, 1));
    k !== b && k >= 0 && k < e.length && a(k);
  }, y = (v) => {
    const k = e.length, A = ((b + v) % k + k) % k;
    a?.(A);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    Oc,
    {
      items: e,
      current: b,
      onChange: a,
      onDismiss: l,
      className: d,
      id: m,
      style: u,
      ref: p,
      ...f
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: [
        "mds-gallery",
        h ? "mds-gallery--single" : "",
        i ? "mds-gallery--bleed" : "",
        d
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...f,
      children: [
        s && (s.start || s.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ c("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: s.start }),
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: s.end })
          ] })
        ) : null,
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: g, onScroll: h ? void 0 : N, children: e.map((v, k) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": o("gallery.imageOf", { current: k + 1, total: e.length }) + (v.caption ? `${o("sr.listSeparator")}${v.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: v.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${v.value}-${k}`
        )) }),
        h ? null : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((v, k) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", k === b ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${v.value}-dot-${k}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(-1), children: o("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(1), children: o("gallery.next") })
        ] })
      ]
    }
  );
}
function Oc({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [u, p] = C(Oe), [f, g] = C({ x: 0, y: 0 }), [b, h] = C("loading"), [x, N] = C(0), [y, v] = C(!1), k = H(null), A = H(null), w = H(/* @__PURE__ */ new Map()), B = H(0), S = H(Oe), P = H(0), M = H(null);
  G(() => (A.current = document.activeElement, k.current?.focus(), () => {
    const j = A.current;
    j instanceof HTMLElement && j.focus();
  }), []);
  const T = (j) => {
    if (u !== Oe) return;
    const E = n + j;
    E >= 0 && E < e.length && (a?.(E), h("loading"));
  }, R = (j) => {
    p((E) => {
      const X = Zt(E * j, Oe, dn);
      return X === Oe && g({ x: 0, y: 0 }), X;
    });
  }, I = () => {
    y || (v(!0), window.setTimeout(() => r?.(), 200));
  };
  G(() => {
    const j = (E) => {
      E.key === "Escape" ? (E.stopPropagation(), I()) : E.key === "+" || E.key === "=" ? R(jt) : E.key === "-" ? R(1 / jt) : E.key === "ArrowLeft" ? T(1) : E.key === "ArrowRight" && T(-1);
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [u, n]);
  const F = (j) => {
    if (w.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), w.current.size === 2) {
      const [E, X] = Array.from(w.current.values());
      B.current = Math.hypot(E.x - X.x, E.y - X.y), S.current = u, M.current = null;
    } else
      M.current = { x: j.clientX, y: j.clientY, zoom: u, pan: f, t: performance.now() };
  }, V = (j) => {
    if (!w.current.has(j.pointerId)) return;
    if (w.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), w.current.size >= 2 && B.current > Fc) {
      const [te, oe] = Array.from(w.current.values()), he = Math.hypot(te.x - oe.x, te.y - oe.y);
      p(Zt(S.current * he / B.current, Oe, dn));
      return;
    }
    const E = M.current;
    if (!E) return;
    const X = j.clientX - E.x, re = j.clientY - E.y;
    if (E.zoom > Oe) {
      const te = (E.zoom - 1) * 160, oe = (E.zoom - 1) * 120;
      g({ x: Zt(E.pan.x + X, -te, te), y: Zt(E.pan.y + re, -oe, oe) });
      return;
    }
    Math.abs(re) > Math.abs(X) && N(Math.max(0, re));
  }, O = (j) => {
    const E = w.current.delete(j.pointerId);
    if (w.current.size > 0) return;
    const X = M.current;
    if (M.current = null, !E || !X) return;
    const re = j.clientX - X.x, te = j.clientY - X.y;
    if (X.zoom > Oe) return;
    if (Math.abs(te) > Math.abs(re)) {
      const he = Math.max(1, performance.now() - X.t), ce = te > 0 && te / he >= 0.6;
      te > 0 && (te > 234 || ce) && I(), N(0);
      return;
    }
    if (Math.abs(re) > 40) {
      T(re > 0 ? 1 : -1);
      return;
    }
    const oe = performance.now();
    if (oe - P.current < 300) {
      const he = u === Oe ? Dc : Oe;
      p(he), g(he === Oe ? { x: 0, y: 0 } : f), P.current = 0;
    } else
      P.current = oe;
  }, W = e[n], $ = x > 0 ? `translateY(${x}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": o("editor.photos"),
      className: [
        "mds-gallery-viewer",
        y ? "mds-gallery-viewer--closing" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(x / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: $ },
            onPointerDown: F,
            onPointerMove: V,
            onPointerUp: O,
            onPointerCancel: O,
            children: [
              b === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(Mn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: W?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: e.length }) + (W?.caption ? `${o("sr.listSeparator")}${W.caption}` : ""),
                  style: { transform: `translate(${f.x}px, ${f.y}px) scale(${u})` },
                  onLoad: () => h("loaded"),
                  onError: () => h("failed")
                }
              ),
              b === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(we, { label: o("gallery.close"), onPress: I, className: "mds-gallery-viewer-close", ref: k, children: /* @__PURE__ */ t(Pn, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            we,
            {
              label: o("gallery.zoomOut"),
              disabled: u <= Oe,
              onPress: () => R(1 / jt),
              children: /* @__PURE__ */ t(Zs, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            we,
            {
              label: o("gallery.zoomIn"),
              disabled: u >= dn,
              onPress: () => R(jt),
              children: /* @__PURE__ */ t(Ts, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const Eh = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function Rh({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  return i ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      "aria-label": o("tier.tableName"),
      className: ["mds-price-tier-table-locked", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...u,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "table",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...u,
      children: [
        /* @__PURE__ */ t("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.unitPrice") })
        ] }) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((p, f) => {
          const g = f === e.length - 1, b = r === f;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: b ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": b ? o("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ c(Q, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  b ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: o("tier.fromQty", { n: p.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(fe, { value: p.price, mode: "detailed" }) })
              ] }) : /* @__PURE__ */ c(Q, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  b ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: p.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: g || p.to === void 0 ? o("tier.andAbove") : p.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(fe, { value: p.price }) })
              ] })
            },
            `${p.from}-${f}`
          );
        }) })
      ]
    }
  );
}
const _h = ["plain", "locked"];
function cn(e) {
  return e === 1 ? o("supplier.oneOffer") : e === 2 ? o("supplier.twoOffers") : e >= 3 && e <= 10 ? o("supplier.offers", { n: e }) : o("supplier.offersMany", { n: e });
}
function Dh({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: l,
  state: d = "idle",
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const b = d === "loading", h = [
    e,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? cn(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      "aria-label": h,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        b ? "mds-supplier-header--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...g,
      children: b ? /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t(Se, { children: /* @__PURE__ */ t(z, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(Q, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t(Se, { value: e, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: o("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ie({
              text: [n, a !== void 0 ? cn(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `)
            }) }) : null,
            l ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: l.href, children: [
              l.label,
              /* @__PURE__ */ t(Ke, { size: 16 })
            ] }) : null
          ] })
        ] })
      ) : /* @__PURE__ */ c(Q, { children: [
        /* @__PURE__ */ t(Se, { value: e, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ie({
            text: [n, a !== void 0 ? cn(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `)
          }) }) : null,
          l ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: l.href, children: [
            l.label,
            /* @__PURE__ */ t(Ke, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const Fh = ["plain", "approved", "loading"];
function Oh({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: l,
  save: d,
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [b, h] = C(n ?? -1), [x, N] = C(a ?? ""), [y, v] = C(!1), [k, A] = C(!1), [w, B] = C("idle"), S = i !== void 0 && b >= 0 && e[b] === i, P = () => {
    if (b < 0) {
      v(!0);
      return;
    }
    if (S && x.trim() === "") {
      A(!0);
      return;
    }
    if (r === "button") {
      l?.(b, x), B("saved");
      return;
    }
    l?.(b, x);
  };
  return /* @__PURE__ */ t(
    ve,
    {
      label: o("report.title"),
      onDismiss: s,
      className: m,
      id: u,
      style: p,
      ref: f,
      "data-ds-check": "report-sheet",
      ...g,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": o("report.title"),
            children: e.map((M, T) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": b === T,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  h(T), v(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: M }),
                  b === T ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 20 }) }) : null
                ]
              },
              M
            ))
          }
        ),
        y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: o("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          St,
          {
            label: o("report.details"),
            caption: k ? o("report.detailsRequired") : S ? void 0 : o("report.detailsOptional"),
            value: x,
            state: k ? "error" : void 0,
            onChange: (M) => {
              N(M), k && M.trim() !== "" && A(!1);
            }
          }
        ),
        d,
        /* @__PURE__ */ t(
          Ye,
          {
            label: o("report.send"),
            onPress: P,
            saveState: w,
            onSaveShown: r === "button" ? s : void 0
          }
        )
      ] })
    }
  );
}
const qh = ["idle", "chosen", "error"];
function zh({
  editing: e = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: i,
  tiers: s,
  save: l,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const [g, b] = C(n?.label ?? ""), [h, x] = C(n?.unit ?? ""), [N, y] = C(String(n?.price ?? "")), [v, k] = C(n?.mode ?? "single"), [A, w] = C(n?.available ?? !0), [B, S] = C(n?.caption ?? ""), [P, M] = C({}), T = H(null), R = () => {
    const I = {};
    if (g.trim() || (I.name = o("editor.nameRequired")), h.trim() || (I.unit = o("editor.unitRequired")), v === "single" && !N.trim() && (I.price = o("editor.priceRequired")), M(I), Object.keys(I).length > 0) {
      T.current?.focus();
      return;
    }
    r?.({
      label: g.trim(),
      unit: h.trim(),
      mode: v,
      price: v === "single" ? Number(N) : void 0,
      items: n?.items,
      available: A,
      caption: B
    });
  };
  return /* @__PURE__ */ t(
    ve,
    {
      label: o(e ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: d,
      id: m,
      style: u,
      ref: p,
      "data-ds-check": "listing-editor",
      ...f,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        i,
        /* @__PURE__ */ t(
          ut,
          {
            label: o("editor.listingName"),
            value: g,
            state: P.name ? "error" : "idle",
            caption: P.name,
            onChange: b
          }
        ),
        /* @__PURE__ */ t(
          ut,
          {
            label: o("editor.unit"),
            value: h,
            placeholder: o("editor.unitHint"),
            state: P.unit ? "error" : "idle",
            caption: P.unit,
            onChange: x
          }
        ),
        /* @__PURE__ */ t(
          en,
          {
            label: o("editor.priceMode"),
            leading: [
              { value: "single", label: o("editor.singlePrice") },
              { value: "tiers", label: o("editor.tiers") }
            ],
            value: v,
            onChange: (I) => k(I)
          }
        ),
        v === "single" ? /* @__PURE__ */ t(
          Ea,
          {
            label: o("editor.pricePerUnit"),
            value: N,
            state: P.price ? "error" : "idle",
            caption: P.price,
            onChange: y
          }
        ) : s,
        /* @__PURE__ */ t(fl, { label: o("editor.available"), selected: A, onChange: w }),
        /* @__PURE__ */ t(
          St,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: B,
            onChange: S
          }
        ),
        l,
        /* @__PURE__ */ t(
          Ye,
          {
            label: o(e ? "editor.sendEdit" : "editor.sendReview"),
            onPress: R
          }
        )
      ] })
    }
  );
}
const Wh = ["new", "editing", "tiers", "errors"], qc = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, zc = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, ua = {
  draft: { tone: "neutral", icon: zo },
  inReview: { tone: "info", icon: Uo },
  needsEdits: { tone: "waiting", icon: Go },
  rejected: { tone: "problem", icon: Qo },
  published: { tone: "done", icon: Jo },
  needsAvailability: { tone: "waiting", icon: tl },
  hiddenUnconfirmed: { tone: "waiting", icon: al },
  paused: { tone: "neutral", icon: il },
  pausedByAdmin: { tone: "problem", icon: ol }
}, Wc = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function Uh({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? Wc.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const u = n ? a ?? "" : o(qc[e]), p = n ? ua[n].tone : zc[e], f = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      role: "status",
      "aria-label": [u, f ?? ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...m,
      children: [
        n ? /* @__PURE__ */ t(ye, { tone: p, label: u, icon: (() => {
          const g = ua[n].icon;
          return /* @__PURE__ */ t(g, {});
        })() }) : /* @__PURE__ */ t(ye, { tone: p, label: u }),
        f ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: f }) : null
      ]
    }
  );
}
const Yh = ["waiting", "done", "rejected"];
function Gh({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  landed: s,
  onLandedEnd: l,
  presence: d,
  onPresenceEnd: m,
  onPress: u,
  disabled: p,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  const N = [
    r ? o("sr.unread") : "",
    e,
    n,
    a ? o("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    Qe,
    {
      label: e,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: u,
      disabled: p,
      landed: s,
      onLandedEnd: l,
      presence: d,
      onPresenceEnd: m,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", f].filter(Boolean).join(" "),
      id: g,
      style: b,
      ref: h,
      "data-ds-check": "review-queue-item",
      "aria-label": N,
      ...x
    }
  );
}
const Xh = ["unread", "opened", "no-age"];
function Qh({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const [f, g] = C(() => e.checks.map(() => !1)), [b, h] = C("review"), [x, N] = C([]), [y, v] = C(""), [k, A] = C(!1), w = tt(), B = f.length > 0 && f.every(Boolean), S = () => {
    s?.("approve", { reasons: [], text: "" });
  }, P = () => {
    if (x.length === 0 && !y.trim()) {
      A(!0);
      return;
    }
    A(!1), s?.("reject", { reasons: x, text: y });
  };
  return /* @__PURE__ */ t(
    ve,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: l,
      id: d,
      style: m,
      ref: u,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Ka, { label: o("decision.before"), children: /* @__PURE__ */ t(Ce, { children: e.checks.map((M, T) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": f[T] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              g((R) => R.map((I, F) => F === T ? !I : I));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: M }),
              f[T] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 20 }) }) : null
            ]
          },
          M
        )) }) }),
        B ? null : /* @__PURE__ */ t("span", { id: w, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          Ye,
          {
            label: o("review.approve"),
            onPress: S,
            disabled: !B,
            loading: a === "sending",
            describedBy: B ? void 0 : w,
            caption: o("review.reject"),
            onRetry: () => {
              i?.(), h("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          tr,
          {
            label: o("review.reject"),
            leading: e.reasons.map((M) => ({ value: M, label: M })),
            value: x,
            onChange: (M) => {
              N(M), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          St,
          {
            label: o("decision.reason"),
            caption: o(k ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: k ? "error" : "idle",
            onChange: (M) => {
              v(M), M.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          Ye,
          {
            label: o("review.sendRejection"),
            onPress: P,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Kh = ["fresh", "all-checked", "reject", "reject-error"];
function Jh({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: l,
  onRetry: d,
  onChange: m,
  className: u,
  id: p,
  style: f,
  ref: g,
  ...b
}) {
  const [h, x] = C("review"), [N, y] = C([]), [v, k] = C(""), [A, w] = C(!1), B = () => {
    m?.("approve", { reasons: [], text: "" });
  }, S = () => {
    if (N.length === 0 && !v.trim()) {
      w(!0);
      return;
    }
    w(!1), m?.("reject", { reasons: N, text: v });
  };
  return /* @__PURE__ */ t(
    ve,
    {
      label: o("driver.title"),
      onDismiss: l,
      className: u,
      id: p,
      style: f,
      ref: g,
      "data-ds-check": "driver-approval-card",
      ...b,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: h === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(Se, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(Ce, { children: r }) : null,
        /* @__PURE__ */ t(
          Ye,
          {
            label: o("driverReview.approve"),
            onPress: B,
            loading: s === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => {
              d?.(), x("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          tr,
          {
            label: o("review.reject"),
            leading: e.reasons.map((P) => ({ value: P, label: P })),
            value: N,
            onChange: (P) => {
              y(P), w(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          St,
          {
            label: o("decision.reason"),
            caption: o(A ? "review.writeReason" : "decision.reasonOptional"),
            value: v,
            state: A ? "error" : "idle",
            onChange: (P) => {
              k(P), P.trim() && w(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          Ye,
          {
            label: o("review.sendRejection"),
            onPress: S,
            loading: s === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const ep = ["review", "reject"];
function tp({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const f = Wt(a, hr.reports), g = a >= 3 ? /* @__PURE__ */ t(ye, { tone: "waiting" }) : null, b = [e, `${o("report.reasonPrefix")}${n}`, f].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    Qe,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: f }),
      trailing: g,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: d,
      style: m,
      ref: u,
      "data-ds-check": "report-item",
      "aria-label": b,
      ...p
    }
  );
}
const np = ["one", "two", "three"];
function Uc({
  label: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-ask-context-chip", n].filter(Boolean).join(" "),
      "data-ds-check": "ask-context-chip",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-text mds-type-caption-strong", children: o("ask.contextPrefix", { context: e }) })
    }
  );
}
const ap = ["idle"];
function Yc({ ref: e }) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: e,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": o("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(wt, { size: 16 }) })
    }
  );
}
const rp = ["idle"];
function ip({
  label: e,
  value: n,
  state: a = "idle",
  presentation: r = "sheet",
  busy: i = !1,
  onHistory: s,
  onStop: l,
  children: d,
  onChange: m,
  onSend: u,
  onDismiss: p,
  onClosed: f,
  className: g,
  id: b,
  style: h,
  ref: x,
  ...N
}) {
  const [y, v] = C(n ?? ""), k = H(n ?? ""), A = H(null), w = r === "screen", [B, S] = C(!w), P = H(null), [M, T] = C(!1);
  G(() => {
    T(!!P.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const R = Qt() || M;
  G(() => {
    const V = n ?? "";
    V !== k.current && (k.current = V, v(V));
  }, [n]), G(() => {
    A.current?.focus();
  }, []);
  const I = (V) => {
    k.current = V, v(V), m?.(V);
  }, F = () => {
    !y.trim() || a === "offline" || (u?.(y), v(""), k.current = "", m?.(""));
  };
  return /* @__PURE__ */ t(
    ve,
    {
      label: o("ask.title"),
      className: r === "screen" ? ["mds-ask-panel-sheet--screen", g].filter(Boolean).join(" ") : g,
      hideClose: !0,
      onDismiss: p,
      onClosed: f,
      id: b,
      style: h,
      ref: x,
      "data-ds-check": "ask-panel",
      ...N,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: ["mds-ask-panel-header", i ? "mds-ask-panel-header--busy" : ""].filter(Boolean).join(" "), children: [
          /* @__PURE__ */ c("div", { className: "mds-ask-panel-header-lead", children: [
            w ? /* @__PURE__ */ t(
              "span",
              {
                ref: P,
                className: [
                  /* K2.2 — busy: AskThinking's OWN class, no second copy.
                     FIRST in the list — the probe tools read the class
                     string's start (ds-motion's exemption is keyed to
                     this class by name; its steps land only on quarter
                     multiples at every instant, so busy ending never
                     cuts a step mid-flight: the 4-fold symmetric body
                     rests looking exactly like 0 — «لا قفز»). The class
                     waits for the welcome to land: swapping mid-cycle
                     would jump the rotation. */
                  i && (B || R) ? "mds-ask-thinking-symbol" : "",
                  "mds-ask-panel-symbol",
                  /* K2.2 — the open's ONE welcome cycle (off the class on
                     animationend; never applied under reduce). */
                  !B && !R ? "mds-ask-panel-symbol--welcome" : ""
                ].filter(Boolean).join(" "),
                "aria-hidden": "true",
                onAnimationEnd: (V) => {
                  V.animationName === "mds-ask-symbol-welcome" && S(!0);
                },
                children: /* @__PURE__ */ t(wt, { size: 28 })
              }
            ) : null,
            /* @__PURE__ */ t(Uc, { label: e })
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-ask-panel-header-trail", children: [
            s ? /* @__PURE__ */ t(we, { label: o("ask.historyTitle"), onPress: s, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(Za, { size: 20 }) }) : null,
            /* @__PURE__ */ t(we, { label: o("ask.close"), onPress: p, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(Pn, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ t(Ja, { tone: "offline", label: o("ask.offline") }) : null,
          d
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-ask-panel-writing", children: /* @__PURE__ */ c("div", { className: "mds-ask-panel-box", children: [
          /* @__PURE__ */ t(
            "textarea",
            {
              ref: A,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": o("ask.askMicro"),
              placeholder: o("ask.fieldPlaceholder"),
              value: y,
              enterKeyHint: "send",
              rows: 1,
              onChange: (V) => I(V.target.value)
            }
          ),
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: i && l ? /* @__PURE__ */ t(
            we,
            {
              label: o("ask.stopAnswer"),
              onPress: l,
              className: "mds-ask-panel-stop",
              children: /* @__PURE__ */ t(ja, { size: 24 })
            }
          ) : y.trim() === "" ? /* @__PURE__ */ t(Pd, { value: void 0, onChange: I, disabled: a === "offline" }) : /* @__PURE__ */ t(
            we,
            {
              label: o("ask.send"),
              onPress: F,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ t(Bs, { size: 24 })
            }
          ) })
        ] }) })
      ] })
    }
  );
}
const sp = ["first-open", "conversation", "offline"];
function op({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${o("ask.you")} ${e}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ t(yt, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(Ta, { size: 16 }) }) : null,
          e
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: o("ask.notSent") }),
          /* @__PURE__ */ t(ke, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: o("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const lp = ["sent", "voice", "error"];
function dp({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  onRetry: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  const p = tt();
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, s].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...u,
      children: [
        n === "loading" ? /* @__PURE__ */ t(Yc, {}) : /* @__PURE__ */ c(Q, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(wt, { size: 16 }) }) }),
          /* @__PURE__ */ t("span", { id: p, className: "mds-ask-answer-body", children: e }),
          n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-ask-answer-error-text mds-type-caption", children: o("ask.incomplete") }),
            /* @__PURE__ */ t(ke, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: i, children: o("ask.retry") })
          ] }) : null
        ] }),
        n !== "loading" && a && a.length ? /* @__PURE__ */ t("div", { className: "mds-ask-suggestions", role: "group", "aria-label": o("ask.suggestions"), children: a.slice(0, 4).map((f) => /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "mds-ask-suggestion mds-button mds-button--secondary mds-button--sm",
            onClick: () => r?.(f),
            children: f
          },
          f
        )) }) : null
      ]
    }
  );
}
const cp = ["idle", "loading", "error"];
function mp({
  label: e,
  value: n,
  items: a,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [u, p] = C(!1);
  return a ? /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ c(
      Ce,
      {
        ref: d,
        id: s,
        style: l,
        className: ["mds-ask-computed", i].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ t(uc, { label: e, value: n, trailing: r }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-ask-computed-link mds-type-caption-strong",
              "aria-label": o("sr.howCalculated", { label: e }),
              onClick: () => p(!0),
              children: o("ask.howCalculated")
            }
          )
        ]
      }
    ),
    u ? /* @__PURE__ */ t(ve, { label: o("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ t(Ce, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const up = ["idle", "source-open"];
function hp({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const { isPressed: u, pressProps: p } = U({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? o("manage.gonePair", { label: e, gone: o("ask.gone") }) : e,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        u ? "mds-ask-nav-result--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...p,
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: o("ask.gone") }) : null
      ]
    }
  );
}
const pp = ["live", "gone"];
function fp({
  tone: e = "neutral",
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-ask-limit", `mds-ask-limit--${e}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${o("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ca, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const gp = ["permission", "data"];
function Gc({
  label: e,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  return /* @__PURE__ */ t(
    we,
    {
      ref: l,
      id: i,
      style: s,
      label: o("sr.askAbout", { label: e }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...d,
      children: /* @__PURE__ */ t(wt, { size: 16 })
    }
  );
}
const bp = ["idle"];
function kp({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...u
}) {
  return /* @__PURE__ */ c(
    Ce,
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-chart-card", `mds-chart-card--${a}`, s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? ie({ text: e }) : e }),
          r ? /* @__PURE__ */ t(Gc, { label: i ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(z, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: o("chart.empty") }) : n })
      ]
    }
  );
}
const vp = ["idle", "loading", "empty"];
function ha(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function xp({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, u] = C(null), [p, f] = C("all"), g = H(() => {
  }), b = e.map((S) => S.value), h = Math.min(0, ...b), x = Math.max(0, ...b), N = Math.max(x - h, 1), y = h < 0 ? `${(x - 0) / N * 100}%` : "100%", v = h < 0, k = e.length - 1, A = e.some((S) => S.incomplete);
  Ze(() => {
    const S = d.current;
    if (!S || e.length < 2 || S.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const M = () => {
      const R = d.current;
      if (!R) return;
      const F = R.querySelectorAll(".mds-chart-bars-label")[0], V = F?.querySelector(".mds-chart-bars-label-text");
      !F || !V || f(V.scrollWidth > F.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = M, M(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const T = new MutationObserver(M);
    return T.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => T.disconnect();
  }, [e]);
  const w = (S) => {
    g.current();
    const P = d.current;
    if (!P) return;
    const M = P.getBoundingClientRect(), T = (S - M.left) / M.width, R = Math.min(e.length - 1, Math.max(0, Math.floor(T * e.length)));
    u(R);
  }, B = e.map(
    (S) => [S.label, String(S.value), S.incomplete ? o("chart.incompleteSr") : ""].filter(Boolean).join(o("sr.listSeparator"))
  ).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-bars", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: d,
            className: "mds-chart-bars-plot",
            onPointerDown: (S) => {
              S.currentTarget.setPointerCapture?.(S.pointerId), w(S.clientX);
            },
            onPointerMove: (S) => {
              m !== null && w(S.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: [
              v ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: y }, "aria-hidden": "true" }) : null,
              e.map((S, P) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === P || void 0, children: [
                S.value < 0 ? (
                  /* §8.2: the negative bar hangs FROM the zero line downward —
                     its zone starts at the zero line (insetBlockStart =
                     zeroOffset) and spans to the plot bottom; the bar grows
                     from the zone's top (transform-origin: top). The zone is
                     the full slot, so barHeight's % resolves against the slot
                     and the proportions match the positive bars. */
                  /* @__PURE__ */ t("span", { className: "mds-chart-bars-barzone", children: /* @__PURE__ */ t(
                    "span",
                    {
                      className: [
                        "mds-chart-bars-bar",
                        "mds-chart-bars-bar--negative",
                        P === k ? "mds-chart-bars-bar--latest-negative" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: ha(S.value, h, x), insetBlockStart: y }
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
                        P === k ? v ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        S.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: ha(S.value, h, x),
                        insetBlockEnd: v ? `calc(100% - ${y})` : "0%"
                      }
                    }
                  ) })
                ),
                m === P && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ t(fe, { value: Math.abs(S.value), flow: S.value < 0 ? "out" : "in", size: "md" }) }) : null,
                S.value < 0 && !n ? /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value mds-type-caption",
                    style: { insetBlockEnd: `calc(100% - ${y} + var(--mds-space-4))` },
                    children: [
                      "−",
                      Math.abs(S.value)
                    ]
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: p === "ends" && P !== 0 && P !== k ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: ie({ text: S.label }) }) })
              ] }, S.label))
            ]
          }
        ),
        A ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: o("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const yp = ["positive", "negative", "incomplete"], Xc = 5;
function wp({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = e.slice(0, Xc), u = e.length - m.length, p = Math.max(...e.map((g) => g.value), 1), f = e.map((g) => [g.label, String(g.value)].filter(Boolean).join(o("sr.listSeparator"))).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": f,
      "data-ds-check": "chart-ranked",
      ...d,
      children: [
        m.map((g, b) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: ie({ text: g.label }) }),
            n ? null : /* @__PURE__ */ t("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: g.value }) })
          ] }),
          g.caption ? /* @__PURE__ */ t("span", { className: "mds-chart-ranked-caption mds-type-caption", children: g.caption }) : null,
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                b === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(g.value / p * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, g.label)),
        u > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: o("chart.all") }) : null
      ]
    }
  );
}
const Np = ["plain", "captions"], bt = 320, Lt = 160, xn = je.size["dot-signal"] / 2, Qc = je.border["signal-line"], ct = xn + Qc;
function Ap({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, u] = C(null);
  if (e.length < 12) return null;
  const p = e.map((S) => S.value), f = e.length, g = Math.min(...p), b = Math.max(...p), h = Math.max(b - g, 1), x = (S) => bt - ct - S / (f - 1) * (bt - 2 * ct), N = (S) => ct + (1 - (S - g) / h) * (Lt - 2 * ct), y = e.map((S, P) => `${x(P).toFixed(2)},${N(S.value).toFixed(2)}`).join(" "), v = `M ${x(f - 1).toFixed(2)},${(Lt - ct).toFixed(2)} L ${e.map((S, P) => `${x(P).toFixed(2)},${N(S.value).toFixed(2)}`).join(" L ")} L ${x(0).toFixed(2)},${(Lt - ct).toFixed(2)} Z`, k = Math.round((f - 1) / 2), A = (f > 7 ? [f - 1, k, 0] : [f - 1, f - 1 - Math.round((f - 1) / 3), f - 1 - Math.round(2 * (f - 1) / 3), 0]).filter((S) => S >= 0 && S < f).filter((S, P, M) => M.indexOf(S) === P), w = (S) => {
    const P = d.current;
    if (!P) return;
    const M = P.getBoundingClientRect(), T = 1 - (S - M.left) / M.width, R = Math.min(f - 1, Math.max(0, Math.round(T * (f - 1))));
    u(R);
  }, B = [e[f - 1].label, String(e[f - 1].value), "…", e[0].label, String(e[0].value)].join(o("manage.arrowSr"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-line",
      ...l,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: d,
          className: "mds-chart-line-plot",
          onPointerDown: (S) => {
            S.currentTarget.setPointerCapture?.(S.pointerId), w(S.clientX);
          },
          onPointerMove: (S) => {
            m !== null && w(S.clientX);
          },
          onPointerUp: () => u(null),
          onPointerCancel: () => u(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${bt} ${Lt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: v }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: x(f - 1), cy: N(p[f - 1]), r: xn }),
              m !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: x(m), cy: N(p[m]), r: xn }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${x(m) / bt * 100}%` }, children: /* @__PURE__ */ t(fe, { value: p[m], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: A.map((S) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  S === 0 ? "mds-chart-line-label--start" : "",
                  S === f - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: S === 0 ? { insetInlineStart: "0" } : S === f - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${x(S) / bt * 100}%` },
                children: ie({ text: e[S].label })
              },
              S
            )) })
          ]
        }
      )
    }
  );
}
const Sp = ["year", "scrub"], Kc = 4;
function Pp({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = e.slice(0, Kc), m = Math.max(d.reduce((p, f) => p + f.value, 0), 1), u = d.map((p) => `${p.label} ${p.percent}%`).join(o("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-stacked",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: d.map((p, f) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${f + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / m * 100).toFixed(2)}%` }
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
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: ie({ text: p.label }) }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ t(fe, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const Bp = ["idle", "hidden"];
function Mp({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, u] = C(null), p = e.flatMap((x) => [x.value, x.previous]), f = Math.max(...p, 1), g = e.length - 1, b = (x) => {
    const N = d.current;
    if (!N) return;
    const y = N.getBoundingClientRect(), v = (x - y.left) / y.width, k = Math.min(e.length - 1, Math.max(0, Math.floor(v * e.length)));
    u(k);
  }, h = e.map((x) => o("manage.compareSlot", {
    label: x.label,
    current: o("chart.thisWeek"),
    value: String(x.value),
    previous: o("chart.lastWeek"),
    prev: String(x.previous)
  })).join(o("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-compare",
      ...l,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: d,
            className: "mds-chart-compare-plot",
            onPointerDown: (x) => {
              x.currentTarget.setPointerCapture?.(x.pointerId), b(x.clientX);
            },
            onPointerMove: (x) => {
              m !== null && b(x.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: e.map((x, N) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      N === g ? "mds-chart-compare-bar--latest" : "",
                      m === N ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(x.value / f).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(x.previous / f).toFixed(3)})` }
                  }
                )
              ] }),
              m === N && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(fe, { value: x.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: x.label }) })
            ] }, x.label))
          }
        )
      ]
    }
  );
}
const Cp = ["idle", "scrub"], Jc = "https://www.google.com/maps/search/?api=1&query=", e0 = "https://www.google.com/maps/search/?api=1&query=";
function yn(e) {
  return typeof e == "string" ? { title: e } : e;
}
function mt(e) {
  return e ? yn(e).title : "";
}
function t0(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${e0}${n},${a}`;
  }
  return `${Jc}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function n0({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: l,
  className: d,
  id: m,
  style: u,
  ref: p,
  ...f
}) {
  const g = yn(n), b = a ? yn(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: m,
        style: u,
        className: ["mds-route-line", "mds-route-line--fullday", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...f,
        children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-fullday-label mds-type-body", children: l || o("route.fullDay") })
        ]
      }
    );
  if (e === "provinces")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: p,
        id: m,
        style: u,
        className: ["mds-route-line", "mds-route-line--provinces", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...f,
        children: /* @__PURE__ */ c("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-from mds-one-line", children: mt(n) }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-to mds-one-line", children: mt(a) })
        ] })
      }
    );
  if (e === "compact")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: m,
        style: u,
        className: ["mds-route-line", "mds-route-line--compact", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...f,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: mt(n) }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: mt(a) })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: `${o("route.srFrom")} ${mt(n)} ${o("route.srTo")} ${mt(a)}` })
        ]
      }
    );
  const h = i === "problem", x = r === "carrying" || r === "delivered", N = r === "delivered", y = r === "before" ? "mds-route-line-dot--ring-draft" : h ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", v = o("common.comma"), k = [
    `${o("route.srFrom")} ${g.title}${g.address ? `${v} ${g.address}` : ""}`,
    b ? `${o("route.srTo")} ${b.title}${b.address ? `${v} ${b.address}` : ""}` : "",
    o(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(v), A = (w, B) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: w.title }),
    w.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: w.address }) : null,
    w.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: w.contactLabel }) : null,
    w.contact && w.phone && w.name ? /* @__PURE__ */ t(ir, { value: w.phone, label: w.name, ...w.contact }) : null,
    s && (w.mapQuery || w.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: t0(w),
        target: "_blank",
        rel: "noopener noreferrer",
        children: o("route.openMaps", { area: w.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: ["mds-route-line", "mds-route-line--full", d].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...f,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: k }),
        /* @__PURE__ */ c("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ c("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  x ? "mds-route-line-dot--filled" : "mds-route-line-dot--ring"
                ].filter(Boolean).join(" ")
              }
            ),
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-track",
                  x ? "mds-route-line-track--active" : ""
                ].filter(Boolean).join(" ")
              }
            ),
            b ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  N ? "mds-route-line-dot--filled" : y
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-route-line-stops", children: [
            A(g, !1),
            b ? A(b, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const kt = 96, a0 = 0.5, mn = /* @__PURE__ */ new Set();
function Hp({
  label: e,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  leading: s,
  meta: l,
  more: d,
  extraStatus: m,
  action: u,
  swipeAction: p,
  mode: f = "compact",
  onPress: g,
  className: b,
  id: h,
  style: x,
  ref: N,
  ...y
}) {
  const { isPressed: v, pressProps: k } = U({ onPress: () => g?.(), disabled: !1 }), [A, w] = C(0), [B, S] = C(!1), P = H(() => S(!1));
  G(() => {
    const $ = () => S(!1);
    return P.current = $, mn.add($), () => {
      mn.delete($);
    };
  }, []);
  const M = H(null), T = H(null), R = H(!1), I = ($) => {
    p && (M.current = $.clientX, T.current = $.clientY, R.current = !1);
  }, F = ($) => {
    if (M.current === null || T.current === null) return;
    const j = M.current - $.clientX, E = $.clientY - T.current;
    if (!R.current && Math.abs(j) > 8 && Math.abs(j) >= 1.5 * Math.abs(E)) {
      R.current = !0;
      try {
        $.currentTarget.setPointerCapture?.($.pointerId);
      } catch {
      }
    }
    R.current && w(Math.max(0, Math.min(kt, (B ? kt : 0) + j)));
  }, V = ($) => {
    if (!R.current) {
      M.current = null;
      return;
    }
    R.current = !1, M.current = null;
    const j = A >= kt * a0;
    if (j && !B)
      for (const E of mn)
        E !== P.current && E();
    S(j), w(0);
  }, O = [
    r ? o("order.attentionSr") : "",
    e,
    i?.label,
    a ? `${a.from} ${o("order.routeArrow")} ${a.to}` : "",
    n.map(i0).filter(Boolean).join(" · ")
  ].filter(Boolean).join(o("manage.arrowSr")), W = B ? kt : A;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: N,
      id: h,
      style: x,
      className: ["mds-order-row", v ? "mds-order-row--pressed" : "", b].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...y,
      children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${W}px)` },
            onPointerDown: ($) => {
              I($), k.onPointerDown($);
            },
            onPointerMove: ($) => {
              F($), k.onPointerMove($);
            },
            onPointerUp: ($) => {
              V(), k.onPointerUp($);
            },
            onPointerCancel: ($) => {
              V(), k.onPointerCancel($);
            },
            children: [
              s ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: s }) : null,
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }),
                  i ? /* @__PURE__ */ t(ye, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  m ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(ye, { tone: m.tone, label: m.label, icon: m.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ t(n0, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ t("span", { className: "mds-order-row-caption mds-type-caption", children: n.map(($, j) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  j > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                  r0($, f)
                ] }, j)) }),
                l && l.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp (the app's own words decide where it wraps). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: l.map(($, j) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: $ }, j)) })
                ) : null
              ] }),
              u || d ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: ($) => $.stopPropagation(),
                    onPointerDown: ($) => $.stopPropagation(),
                    onPointerUp: ($) => $.stopPropagation(),
                    onPointerCancel: ($) => $.stopPropagation(),
                    children: [
                      u ? /* @__PURE__ */ t(
                        ke,
                        {
                          variant: "secondary",
                          "data-ds-exempt": "",
                          size: "sm",
                          className: "mds-order-row-action",
                          "aria-label": o("manage.actionPair", { action: u.label, name: e }),
                          onPress: u.onPress,
                          children: u.label
                        }
                      ) : null,
                      d ? (
                        /* MARKET 2.1.9: the «⋯» options at the action line's END —
                            the row is its 48 zone as the sm button's own note
                            above (the same documented exemption). */
                        /* @__PURE__ */ t(
                          ke,
                          {
                            variant: "text",
                            "data-ds-exempt": "",
                            size: "sm",
                            className: "mds-order-row-more",
                            "aria-label": o("manage.morePair", { action: d.label, name: e }),
                            onPress: d.onPress,
                            children: /* @__PURE__ */ t(Ut, { size: 20 })
                          }
                        )
                      ) : null
                    ]
                  }
                )
              ) : null
            ]
          }
        ),
        p && (B || A > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${kt}px` },
            "aria-label": o("manage.actionPair", { action: p.label, name: e }),
            tabIndex: -1,
            onClick: () => p.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: p.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: ie({ text: O }) })
      ]
    }
  );
}
function r0(e, n) {
  return typeof e == "string" ? ie({ text: e }) : /* @__PURE__ */ c(Q, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(fe, { value: e.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function i0(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Tp = ["now", "tracker", "cancelled"];
function pa(e, n) {
  return e[`w${n}`] ?? "";
}
const s0 = {
  w1: o("rating.w1"),
  w2: o("rating.w2"),
  w3: o("rating.w3"),
  w4: o("rating.w4"),
  w5: o("rating.w5")
};
function jp({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = s0,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const { isPressed: u, pressProps: p } = U({ onPress: () => {
  }, disabled: !1 }), f = [1, 2, 3, 4, 5];
  if (e === "display")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: d,
        id: s,
        style: l,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": o("rating.displayOf", { value: String(n) }),
        ...m,
        children: f.map((b) => /* @__PURE__ */ t(bn, { size: 14, weight: b <= n ? "fill" : "bold", "aria-hidden": "true" }, b))
      }
    );
  const g = n >= 1 && n <= 5 ? pa(r, n) : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": o("rating.groupName"),
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-rating-stars-row", children: f.map((b) => {
          const h = b <= n;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === b,
              className: ["mds-rating-stars-star", u ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": o("rating.starOf", { value: String(b), label: pa(r, b) }),
              onClick: () => a?.(b),
              ...p,
              children: /* @__PURE__ */ t(
                bn,
                {
                  size: 32,
                  weight: h ? "fill" : "regular",
                  "aria-hidden": "true"
                }
              )
            },
            b
          );
        }) }),
        /* @__PURE__ */ t("span", { className: "mds-rating-stars-word mds-type-label-strong", role: "status", children: g || "‏" })
      ]
    }
  );
}
function Zp({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: l = !1,
  onFavorite: d,
  isSelf: m = !1,
  preview: u = !1,
  onPress: p,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  const { isPressed: N, pressProps: y } = U({ onPress: () => p?.(), disabled: u }), [v, k] = C(
    n ? "loading" : "failed"
  ), A = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", l ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": l,
      "aria-label": o("driver.favoriteOf", { name: e }),
      onClick: (w) => {
        w.stopPropagation(), d?.();
      },
      ...d ? {
        onPointerDown: (w) => w.stopPropagation(),
        onPointerUp: (w) => w.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t(Ds, { size: 20, weight: l ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: g,
      style: b,
      className: [
        "mds-driver-card",
        N ? "mds-driver-card--pressed" : "",
        u ? "mds-driver-card--preview" : "",
        f
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...x,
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
              onLoad: () => k("loaded"),
              onError: () => k("failed")
            }
          ) : a ? /* @__PURE__ */ t("span", { className: "mds-driver-card-photo-initial mds-type-title-section", "aria-hidden": "true", children: a }) : null,
          m ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(ye, { tone: "neutral", label: o("driver.self") }) }) : !u && (d || l) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            A
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(ye, { tone: "info", label: o("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(Q, { children: [
            /* @__PURE__ */ t(bn, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(ye, { tone: "info", label: o("driver.fixedRoute"), icon: /* @__PURE__ */ t(zs, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: ie({ text: `${s.day} ${s.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function un(e, n, a = !1) {
  const r = e.variant || "primary";
  return /* @__PURE__ */ t(
    ke,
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
function Lp({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: l,
  deadline: d,
  density: m = "regular",
  saving: u = !1,
  loading: p = !1,
  className: f,
  id: g,
  style: b,
  ref: h,
  ...x
}) {
  return p ? /* @__PURE__ */ c(
    "section",
    {
      ref: h,
      id: g,
      style: b,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", f].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...x,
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
      ref: h,
      id: g,
      style: b,
      role: "region",
      "aria-label": o("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", f].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...x,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(ye, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: ie({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: ie({ text: r }) }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          un(s, m, u),
          l ? un(l, m) : null
        ] }) : l ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: un(l, m) }) : null,
        d ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: d }) : null
      ]
    }
  );
}
function $p({ section: e }) {
  return /* @__PURE__ */ c(yt, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      Ed,
      {
        items: e.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    e.approve ? /* @__PURE__ */ t(
      ke,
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
function Vp({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: l,
  id: d,
  style: m,
  ref: u,
  ...p
}) {
  const { isPressed: f, pressProps: g } = U({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: d,
      style: m,
      className: [
        "mds-ledger-row",
        r !== void 0 ? "mds-ledger-row--with-mark" : "",
        f ? "mds-ledger-row--pressed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...p,
      ...g,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(Se, { value: r }) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong", children: e }),
            i ? /* @__PURE__ */ t(ye, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((b, h) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            h > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            o0(b)
          ] }, h)) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          fe,
          {
            value: a.value,
            flow: a.direction === "in" ? "in" : a.direction === "out" ? "out" : void 0,
            disabled: a.muted || i !== void 0
          }
        ) })
      ]
    }
  );
}
function o0(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(Q, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(fe, { value: e.money })
  ] });
}
const Ip = ["active", "cancelled", "reversal"];
function l0(e) {
  return e <= 0 ? o("manage.ageToday") : e === 1 ? o("manage.ageYesterday") : e === 2 ? o("manage.ageTwoDays") : e < 11 ? o("manage.ageDays", { days: String(e) }) : o("manage.ageDaysAcc", { days: String(e) });
}
function d0(e) {
  return e <= 0 ? o("manage.ageToday") : e === 1 ? o("manage.ageYesterday") : e === 2 ? o("manage.ageBeforeTwoDays") : e < 11 ? o("manage.ageBeforeDays", { days: String(e) }) : o("manage.ageBeforeDaysAcc", { days: String(e) });
}
function Ep({
  label: e,
  caption: n,
  amount: a,
  ageDays: r,
  mode: i = "compact",
  layout: s = "row",
  mark: l,
  onPress: d,
  className: m,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const { isPressed: b, pressProps: h } = U({ onPress: () => d?.(), disabled: !1 });
  return s === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: ["mds-balance-row", "mds-balance-row--sentence", b ? "mds-balance-row--pressed" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...h,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(fe, { value: a }),
        " ",
        r !== void 0 ? d0(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: [
        "mds-balance-row",
        s === "row" && l !== void 0 ? "mds-balance-row--with-mark" : "",
        b ? "mds-balance-row--pressed" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...h,
      children: [
        s === "row" && l !== void 0 ? /* @__PURE__ */ t(Se, { value: l }) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? l0(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(fe, { value: a, size: i === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const Rp = ["row", "sentence", "hidden"];
function _p({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: l,
  onNavigate: d,
  children: m,
  state: u = "idle",
  className: p,
  id: f,
  style: g,
  ref: b,
  ...h
}) {
  const [x, N] = C(!1), y = s ?? x, v = H(null), { phase: k, clipStyle: A, holding: w } = Kt({
    open: y,
    containerRef: v,
    clipRadiusVar: "--mds-radius-lg"
  }), B = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [e, a.map(c0).join("")].filter(Boolean).join(o("manage.arrowSr")),
    onClick: () => {
      l?.(), N((S) => !S);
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
      ref: b,
      id: f,
      style: g,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...B,
      ...h,
      children: /* @__PURE__ */ c(
        Ce,
        {
          ref: v,
          "data-ds-expand": k,
          style: A,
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
                  children: /* @__PURE__ */ t(ht, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(Ke, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: u === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(z, { variant: "body" }),
              /* @__PURE__ */ t(z, { variant: "caption" })
            ] }) : a.map((S, P) => /* @__PURE__ */ t("span", { children: fa(S) }, P)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((S, P) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${S.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              S.tone === "waiting" && S.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: S.icon }) : null,
              S.parts.map((M, T) => /* @__PURE__ */ t("span", { children: typeof M == "string" ? M : fa(M) }, T))
            ] }, P)) }) : null,
            i === "inline" && (y || w) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: m }) : null
          ]
        }
      )
    }
  );
}
function fa(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(Q, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(fe, { value: e.money })
  ] });
}
function c0(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Dp = ["plain", "expandable", "loading"];
function Fp({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return n === "loading" ? /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...l,
      children: /* @__PURE__ */ t(Ce, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "body" })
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
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-statement-empty mds-type-body", children: o("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...l,
      children: e.map((d, m) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": d.title, children: /* @__PURE__ */ c(Ce, { children: [
        d.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: d.title }) : null,
        d.rows.map((u, p) => /* @__PURE__ */ t(m0, { row: u }, p))
      ] }) }, m))
    }
  );
}
function m0({ row: e }) {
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
              n ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("manage.srTotal") }) : null,
              e.label
            ]
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: e.amount?.unknown ? /* @__PURE__ */ t("span", { className: "mds-statement-unknown mds-type-caption", children: o("manage.unknownBalance") }) : /* @__PURE__ */ t(fe, { value: e.amount?.value ?? 0 }) })
      ]
    }
  );
}
const Op = ["income", "loading", "empty"];
function u0(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((l) => !l.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), e.preventDefault();
}
function h0({ item: e, onPress: n }) {
  const { pressProps: a } = U({ disabled: e.disabled });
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
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      ...a,
      children: [
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-quick-actions-chip-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-quick-actions-chip-label mds-type-label-strong mds-truncate", children: e.label })
      ]
    }
  );
}
function ga({
  item: e,
  onPress: n,
  more: a,
  moreHref: r,
  categorized: i
}) {
  const { pressProps: s } = U({ disabled: e.disabled }), l = a ? r ? o("qa.all_categories_count", { count: a.count }) : o("qa.all_operations_count", { label: o("qa.all_operations"), count: a.count }) : e.fullLabel ?? e.label, d = [
    "mds-quick-actions-tile",
    e.featured ? "mds-quick-actions-tile--featured" : "",
    e.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), m = /* @__PURE__ */ c(Q, { children: [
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
      "aria-label": l,
      children: m
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      "aria-label": l,
      disabled: e.disabled,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      ...s,
      children: m
    }
  );
}
function p0({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: l,
  className: d,
  id: m,
  style: u,
  ref: p
}) {
  const f = e.findIndex((P) => P.featured), g = f >= 0 ? [
    e[f],
    ...e.filter((P, M) => M !== f).map((P) => ({ ...P, featured: !1 }))
  ] : e, b = i === 2 ? 8 : a, h = g.length > b, x = h ? b - 1 : g.length, N = h ? g.slice(0, x) : g, [y, v] = C(!1), k = r ?? o("qa.more"), A = H(null), [w, B] = C(!1);
  Ze(() => {
    const P = A.current;
    if (!P || typeof ResizeObserver > "u") return;
    const M = 8, T = h ? N.length + 1 : N.length, R = () => {
      const V = P.querySelector(".mds-quick-actions-grid-track"), O = P.querySelector(".mds-quick-actions-tile-label");
      if (!V) return;
      const W = V.parentElement?.clientWidth ?? V.clientWidth, j = 4.5 * parseFloat(getComputedStyle(O ?? V).fontSize), E = (re) => (W - (re - 1) * M) / re;
      let X;
      T <= 2 ? X = !1 : X = E(T) < j, B(X);
    }, I = new ResizeObserver(R);
    I.observe(P);
    const F = P.querySelector(".mds-quick-actions-grid-track");
    return F && I.observe(F), window.addEventListener("resize", R), R(), () => {
      I.disconnect(), window.removeEventListener("resize", R);
    };
  }, [N.length, h]);
  const S = w ? 2 : N.length + (h ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (P) => {
        A.current = P, typeof p == "function" ? p(P) : p && typeof p == "object" && (p.current = P);
      },
      id: m,
      style: u,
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
            style: { gridTemplateColumns: `repeat(${S}, minmax(0, 1fr))` },
            children: [
              N.map((P) => /* @__PURE__ */ t(ga, { item: P, onPress: l, categorized: i === 2 }, P.value)),
              h ? /* @__PURE__ */ t(
                ga,
                {
                  item: { value: "__more", label: k, icon: null },
                  more: { count: g.length, label: k },
                  moreHref: s,
                  categorized: i === 2,
                  onPress: () => v(!0)
                }
              ) : null
            ]
          }
        ),
        y && !s ? /* @__PURE__ */ t(ve, { label: o("qa.all_operations"), size: "auto", onDismiss: () => v(!1), children: /* @__PURE__ */ t(g0, { items: g, layout: "list", label: n, onPress: l }) }) : null
      ]
    }
  );
}
function f0({ item: e, onPress: n }) {
  const { pressProps: a } = U({ disabled: e.disabled });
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
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      ...a,
      children: [
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-quick-actions-row-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-quick-actions-row-label", children: e.fullLabel ?? e.label })
      ]
    }
  ) });
}
function g0({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: l,
  onPress: d,
  className: m,
  id: u,
  style: p,
  ref: f
}) {
  const g = H(null);
  if (!e || e.length === 0)
    return null;
  const b = a ?? o("s.quick_actions");
  return n === "grid" ? /* @__PURE__ */ t(
    p0,
    {
      items: e,
      groupName: b,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: l,
      onPress: d,
      className: m,
      id: u,
      style: p,
      ref: f
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: ["mds-quick-actions-list", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(Ce, { label: b, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": b, children: e.map((h) => /* @__PURE__ */ t(f0, { item: h, onPress: d }, h.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: f,
      id: u,
      style: p,
      className: ["mds-quick-actions", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: g,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": b,
          "aria-orientation": "horizontal",
          onKeyDown: u0,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((h) => /* @__PURE__ */ t(h0, { item: h, onPress: d }, h.value)) })
        }
      )
    }
  );
}
function b0({
  item: e,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = U({ disabled: a });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "choice-grid",
      type: "button",
      role: "radio",
      "aria-checked": n,
      "aria-label": e.label,
      disabled: a,
      onClick: a ? void 0 : () => r?.(e.value),
      className: [
        "mds-choice-cell",
        n ? "mds-choice-cell--selected" : ""
      ].join(" "),
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ t(Ve, { size: 14, weight: "bold" }) }),
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-label", children: e.label })
      ]
    }
  );
}
function qp({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: l,
  id: d,
  style: m,
  ref: u
}) {
  const p = H(null), f = (g) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g.key)) return;
    const h = Array.from(
      (p.current ?? g.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((v) => !v.disabled);
    if (h.length === 0) return;
    const x = h.indexOf(document.activeElement), N = g.key === "ArrowLeft" || g.key === "ArrowDown" ? 1 : -1;
    h[(x + N + h.length) % h.length]?.focus(), g.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: d,
      style: m,
      className: ["mds-choice-grid", l].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-choice-grid-label", children: e }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: p,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": e,
            onKeyDown: f,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((g) => /* @__PURE__ */ t(
              b0,
              {
                item: g,
                selected: a === g.value,
                disabled: i || g.disabled === !0,
                onSelect: r
              },
              g.value
            )) })
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(et, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function k0(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function sr(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (/[\u064B-\u0650\u0670]/.test(l)) continue;
    const d = l.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of d)
      r += m, a.push(s);
  }
  const i = r.indexOf(k0(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function v0({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = sr(e.value, n);
  let l = e.value;
  return s > 0 ? l = /* @__PURE__ */ c(Q, { children: [
    /* @__PURE__ */ t("span", { children: e.value.slice(0, s) }),
    /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value.slice(s) })
  ] }) : s === 0 && (l = /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value })), /* @__PURE__ */ c(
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
        /* @__PURE__ */ t("span", { className: "mds-name-field-row-value mds-type-body", children: l }),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-name-field-row-caption", children: e.caption }) : null
      ]
    }
  );
}
const x0 = 5;
function zp({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: l,
  className: d,
  id: m,
  style: u,
  ref: p
}) {
  const f = tt(), g = H(null), [b, h] = C(!1), [x, N] = C(0), [y, v] = C(!1), k = b && !i && !r && !y, w = (n ? s.filter((M) => sr(M.value, n) >= 0) : s).slice(0, x0), B = k && w.length > 0, S = (M) => {
    a(M.value), l?.(M.value), v(!0), g.current?.focus();
  }, P = (M) => {
    B && (M.key === "ArrowDown" || M.key === "ArrowLeft" ? (N((T) => (T + 1) % w.length), M.preventDefault()) : M.key === "ArrowUp" || M.key === "ArrowRight" ? (N((T) => (T - 1 + w.length) % w.length), M.preventDefault()) : M.key === "Enter" && (S(w[x] ?? w[0]), M.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: p,
      id: m,
      style: u,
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
            ref: g,
            type: "text",
            className: "mds-name-field-input",
            value: n,
            disabled: r,
            role: "combobox",
            "aria-expanded": B,
            "aria-controls": B ? f : void 0,
            "aria-autocomplete": "list",
            "aria-label": e,
            "aria-invalid": i ? !0 : void 0,
            onChange: (M) => {
              a(M.target.value), N(0), v(!1);
            },
            onFocus: () => h(!0),
            onBlur: () => h(!1),
            onKeyDown: P
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(et, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        B ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: f, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: o("sr.suggestions", { n: w.length }) }),
          w.map((M, T) => /* @__PURE__ */ t(
            v0,
            {
              suggestion: M,
              query: n,
              active: T === x,
              onPick: () => S(M),
              onHover: () => N(T)
            },
            M.value
          ))
        ] }) : null
      ]
    }
  );
}
function ba(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), l = Number.parseInt(r, 10), d = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(l) || !Number.isFinite(d)))
    return { year: s, month: l, day: d };
}
function Wp({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: l,
  id: d,
  style: m,
  ref: u
}) {
  const [p, f] = C(!1), g = H(null), { phase: b, clipStyle: h, holding: x } = Kt({ open: p, containerRef: g }), N = (P) => {
    g.current = P, typeof u == "function" ? u(P) : u && (u.current = P);
  };
  if (r)
    return null;
  const y = e === n, v = ba(e), k = y ? o("t.date_today") : o("t.date_value", { date: v ? Ae(v) : e }), A = v ? Ae(v) : e, w = (() => {
    const P = ba(n);
    return P ? Ae(P) : n;
  })(), B = v ? o(`sr.month.${v.month}`) : "", S = v ? `${v.day} ${B} ${v.year}` : e;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: N,
      id: d,
      style: { ...m, ...h },
      "data-ds-expand": b,
      className: [
        "mds-date-line",
        s ? "mds-date-line--error" : "",
        l ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", i ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": p,
            "aria-label": [k, S].filter(Boolean).join(o("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && f((P) => !P),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Yt, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: ie({ text: k }) }),
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-date-line-chevron",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(pt, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(et, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        p || x ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          za,
          {
            mode: "single",
            month: v ? `${String(v.month).padStart(2, "0")}/${v.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: A,
            max: w,
            onChange: (P) => {
              typeof P == "string" && (a?.(P), f(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function $t(e) {
  e.stopPropagation();
}
function Up({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: l = !1,
  onLockedPress: d,
  error: m,
  className: u,
  id: p,
  style: f,
  ref: g
}) {
  const { pressProps: b } = U({
    disabled: l ? !d : !s,
    onPress: l ? d : s
  }), h = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      ref: g,
      id: p,
      style: f,
      className: [
        "mds-line-item-row",
        l ? "mds-line-item-row--locked" : "",
        u ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...b, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !l && s ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: $t, onClick: $t, children: /* @__PURE__ */ t(
              we,
              {
                label: [o("manage.aEdit"), e].filter(Boolean).join(o("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ t(xi, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            l ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${o("lineItem.quantity")} ${h}`, o("sr.read_only")].filter(Boolean).join(o("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: $t, onClick: $t, children: [
              /* @__PURE__ */ t(
                _a,
                {
                  label: o("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            i && !l ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-caption", children: i }) : null
          ] })
        ] }),
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(et, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function Yp({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: l,
  onReopen: d,
  saveState: m = "idle",
  className: u,
  id: p,
  style: f,
  ref: g
}) {
  const { pressProps: b } = U({}), h = i !== null, x = m === "sending", N = H(null), { phase: y, clipStyle: v, holding: k } = Kt({
    open: !h,
    containerRef: N,
    clipRadiusVar: "--mds-radius-lg"
  }), A = !h || k;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: p,
      style: f,
      className: ["mds-review-card", u ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: N,
          "data-ds-expand": y,
          style: v,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: h && !k ? /* @__PURE__ */ c(
            "div",
            {
              className: [
                "mds-review-card-collapsed",
                d ? "mds-review-card-collapsed--pressable" : ""
              ].join(" "),
              role: d ? "button" : void 0,
              "aria-label": [e, s].filter(Boolean).join(o("sr.listSeparator")),
              "aria-disabled": !d || void 0,
              ...d ? b : {},
              onClick: d,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-label", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-result", children: s }),
                /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [e, s].filter(Boolean).join(o("sr.listSeparator")) })
              ]
            }
          ) : A ? /* @__PURE__ */ c(Q, { children: [
            /* @__PURE__ */ c("div", { className: "mds-review-card-header", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t("span", { className: "mds-review-card-title", children: e }),
              a ? /* @__PURE__ */ t(fe, { value: a.value, className: "mds-review-card-amount" }) : null
            ] }),
            n ? /* @__PURE__ */ t("div", { className: "mds-review-card-caption", "data-ds-expand-content": "", children: n }) : null,
            /* @__PURE__ */ t("div", { className: "mds-review-card-buttons", role: "group", "data-ds-expand-content": "", children: r.map((w) => {
              const B = x && w.value === i;
              return /* @__PURE__ */ t(
                ke,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: B || void 0,
                  disabled: x || void 0,
                  onPress: x ? void 0 : () => l?.(w.value),
                  children: w.label
                },
                w.value
              );
            }) }),
            m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(et, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: o("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const y0 = Ne.presence["enter-delay"] + Ne.presence.enter, w0 = Ne.presence.leave;
function Gp(e, n) {
  const [a, r] = C(null), [i, s] = C(/* @__PURE__ */ new Map()), l = Ie(() => e.map((A) => A.id), [e]);
  if (!(a !== null && a.ids.length === l.length && a.ids.every((A, w) => A === l[w]))) {
    const A = a?.index ?? /* @__PURE__ */ new Map(), w = a ? l.filter((P) => !a.ids.includes(P)) : [], B = a ? a.ids.filter((P) => !l.includes(P)) : [], S = new Map(i);
    for (const P of w)
      S.set(P, { state: "entering", index: l.indexOf(P) });
    for (const P of B)
      S.set(P, {
        state: "leaving",
        index: A.get(P) ?? 0,
        item: a?.items.get(P)
      });
    s(S), r({
      ids: [...l],
      items: new Map(e.map((P) => [P.id, P])),
      index: new Map(l.map((P, M) => [P, M]))
    });
  }
  const m = H(n?.onLeaveEnd), u = H(i);
  G(() => {
    m.current = n?.onLeaveEnd, u.current = i;
  });
  const p = H(/* @__PURE__ */ new Set()), f = ue((A) => {
    if (p.current.has(A)) return;
    p.current.add(A);
    const w = u.current.get(A)?.index ?? 0;
    m.current?.(A, w);
  }, []), g = ue(
    (A) => {
      const w = u.current.get(A)?.state === "leaving";
      s((B) => {
        const S = B.get(A);
        if (!S) return B;
        const P = new Map(B);
        return S.state === "leaving" ? P.delete(A) : P.set(A, { ...S, state: "present" }), P;
      }), w && f(A);
    },
    [f]
  ), b = Ie(() => [...i].filter(([, A]) => A.state === "leaving").map(([A]) => A), [i]), h = Ie(() => [...i].filter(([, A]) => A.state === "entering").map(([A]) => A), [i]), x = `${b.join(",")}|${h.join(",")}`;
  G(() => {
    if (!b.length && !h.length) return;
    const A = window.setTimeout(() => {
      const w = b.filter((B) => !p.current.has(B));
      s((B) => {
        const S = new Map(B);
        return b.forEach((P) => S.delete(P)), h.forEach((P) => {
          const M = S.get(P);
          M && M.state === "entering" && S.set(P, { ...M, state: "present" });
        }), S;
      }), w.forEach((B) => f(B));
    }, Math.max(w0, y0) + 60);
    return () => window.clearTimeout(A);
  }, [x]);
  const N = Ie(() => {
    const A = /* @__PURE__ */ new Map();
    for (const [P, M] of i)
      M.state === "leaving" && !l.includes(P) && M.item !== void 0 && A.set(P, M.item);
    const w = [];
    e.forEach((P, M) => w.push({ id: P.id, item: P, pos: M, leaving: !1 })), A.forEach((P, M) => w.push({ id: M, item: P, pos: i.get(M)?.index ?? 0, leaving: !0 })), w.sort((P, M) => P.pos - M.pos || (P.leaving ? -1 : 1) - (M.leaving ? -1 : 1));
    const B = [], S = /* @__PURE__ */ new Set();
    for (const P of w)
      S.has(P.id) || P.leaving && l.includes(P.id) || (B.push(P.item), S.add(P.id));
    return B;
  }, [e, i, l]), y = ue(
    (A) => {
      const w = i.get(A);
      return w && (w.state === "entering" || w.state === "leaving") ? w.state : l.includes(A) ? "present" : void 0;
    },
    [i, l]
  ), v = b.length, k = h.length;
  return { held: N, presenceOf: y, onPresenceEnd: g, leavingCount: v, enteringCount: k };
}
export {
  Ye as ActionBar,
  Pm as ActionBarStates,
  su as ActivityLog,
  ou as ActivityLogStates,
  j1 as AddIcon,
  fh as AgendaList,
  gh as AgendaListStates,
  Ea as AmountField,
  bm as AmountFieldStates,
  kl as AmountKeypad,
  km as AmountKeypadStates,
  hn as AmountVisibilityProvider,
  ul as AmountVisibilityToggle,
  dm as AmountVisibilityToggleStates,
  Xr as AmountsHiddenIcon,
  Yr as AmountsShownIcon,
  s1 as AppointmentIcon,
  Gc as AskAboutThis,
  bp as AskAboutThisStates,
  dp as AskAnswer,
  cp as AskAnswerStates,
  $u as AskButton,
  Vu as AskButtonStates,
  mp as AskComputedResult,
  up as AskComputedResultStates,
  Uc as AskContextChip,
  ap as AskContextChipStates,
  fp as AskLimit,
  gp as AskLimitStates,
  hp as AskNavResult,
  pp as AskNavResultStates,
  ip as AskPanel,
  sp as AskPanelStates,
  wt as AskSymbolIcon,
  Yc as AskThinking,
  rp as AskThinkingStates,
  op as AskUserMessage,
  lp as AskUserMessageStates,
  L1 as AvailabilityIcon,
  ht as BackIcon,
  is as BackspaceIcon,
  Ep as BalanceRow,
  Rp as BalanceRowStates,
  ke as Button,
  wm as ButtonStates,
  Yt as CalendarIcon,
  Xt as CameraIcon,
  X0 as CatAdsIcon,
  K0 as CatEquipmentIcon,
  U0 as CatGasIcon,
  z0 as CatMaterialsIcon,
  J0 as CatOtherIcon,
  Y0 as CatRentIcon,
  Q0 as CatToolsIcon,
  G0 as CatTransportIcon,
  W0 as CatUtilitiesIcon,
  im as CategoryBusinessIcon,
  Y1 as CategoryCleaningIcon,
  W1 as CategoryConstructionIcon,
  rm as CategoryContractingIcon,
  G1 as CategoryCosmeticsIcon,
  F1 as CategoryFoodIcon,
  K1 as CategoryIndustrialIcon,
  nm as CategoryMaintenanceIcon,
  sm as CategoryOtherIcon,
  D1 as CategoryPackagingIcon,
  U1 as CategoryPrintingIcon,
  O1 as CategoryProduceIcon,
  Q1 as CategoryRestaurantIcon,
  em as CategorySalonIcon,
  J1 as CategoryStoreIcon,
  tm as CategoryTechIcon,
  q1 as CategoryTextilesIcon,
  X1 as CategoryToolsIcon,
  am as CategoryTransportIcon,
  z1 as CategoryWoodIcon,
  xp as ChartBars,
  yp as ChartBarsStates,
  kp as ChartCard,
  vp as ChartCardStates,
  Mp as ChartCompare,
  Cp as ChartCompareStates,
  m1 as ChartIcon,
  Ap as ChartLine,
  Sp as ChartLineStates,
  wp as ChartRanked,
  Np as ChartRankedStates,
  Pp as ChartStacked,
  Bp as ChartStackedStates,
  cm as Checkbox,
  mm as CheckboxStates,
  qp as ChoiceGrid,
  Je as ClearIcon,
  Gt as ClockIcon,
  Pn as CloseIcon,
  jn as ConfirmSheet,
  zm as ConfirmSheetStates,
  ir as ContactBar,
  Bh as ContactBarStates,
  Du as ContextBar,
  Fu as ContextBarStates,
  $n as CopyIcon,
  Mn as DangerIcon,
  au as DataTable,
  ru as DataTableStates,
  Wp as DateLine,
  Cm as DatePicker,
  Hm as DatePickerStates,
  Tm as DateQuickChips,
  jm as DateQuickChipsStates,
  hh as DayTimeline,
  ph as DayTimelineStates,
  ih as DebtCard,
  sh as DebtCardStates,
  a1 as DebtIcon,
  oh as DebtSummary,
  lh as DebtSummaryStates,
  Qh as DecisionCard,
  Kh as DecisionCardStates,
  bo as DeliveryIcon,
  xh as DeliveryRequestCard,
  yh as DeliveryRequestCardStates,
  n1 as DeltaDownIcon,
  t1 as DeltaUpIcon,
  C0 as DensityProvider,
  Fd as Disclosure,
  iu as DisclosureStates,
  Ti as DraftIcon,
  Jh as DriverApprovalCard,
  ep as DriverApprovalCardStates,
  Zh as DriverApprovalStatus,
  Lh as DriverApprovalStatusStates,
  Zp as DriverCard,
  N1 as DriverIcon,
  Th as DriverJobCard,
  jh as DriverJobCardStates,
  $m as DurationPicker,
  Vm as DurationPickerStates,
  xi as EditIcon,
  Tn as EmptyState,
  Im as EmptyStateStates,
  Ha as EntityApprovedIcon,
  Se as EntityMark,
  Em as EntityMarkStates,
  Ri as EntityPendingIcon,
  Xd as ErrorState,
  uu as ErrorStatesStates,
  Mh as EvidenceSlot,
  Ch as EvidenceSlotStates,
  pt as ExpandIcon,
  Ds as FavoriteIcon,
  et as FieldErrorIcon,
  u1 as FileIcon,
  tr as FilterChips,
  Nu as FilterChipsStates,
  M1 as FiltersIcon,
  Ke as ForwardIcon,
  qi as FundBankIcon,
  nh as FundCard,
  ah as FundCardStates,
  Fi as FundCashIcon,
  Om as FundPicker,
  qm as FundPickerStates,
  Wi as FundWalletIcon,
  Ih as Gallery,
  Eh as GalleryStates,
  er as GoogleSignInSlot,
  gu as GoogleSignInSlotStates,
  yu as GuestShell,
  wu as GuestShellStates,
  v1 as HelpIcon,
  Bu as HeroSurface,
  Mu as HeroSurfaceStates,
  Za as HistoryIcon,
  we as IconButton,
  ym as IconButtonStates,
  Ca as InfoIcon,
  Ja as InlineBanner,
  mu as InlineBannerStates,
  _p as InsightCard,
  Dp as InsightCardStates,
  I1 as InstallIcon,
  ie as IsolatedText,
  Sh as IssueProposalCard,
  Ph as IssueProposalCardStates,
  Ki as JobFailedIcon,
  Vc as JobTrack,
  Ah as JobTrackStates,
  Ed as KeyValueList,
  nu as KeyValueListStates,
  Sr as LONG_PRESS_MS,
  H0 as LayersProvider,
  Vp as LedgerRow,
  Ip as LedgerRowStates,
  Up as LineItemRow,
  Vs as LinkIcon,
  du as LinkedObjects,
  cu as LinkedObjectsStates,
  $h as ListingCard,
  Vh as ListingCardStates,
  zo as ListingDraftIcon,
  zh as ListingEditor,
  Wh as ListingEditorStates,
  al as ListingHiddenIcon,
  Uo as ListingInReviewIcon,
  tl as ListingNeedsAvailabilityIcon,
  Go as ListingNeedsEditsIcon,
  ol as ListingPausedAdminIcon,
  il as ListingPausedIcon,
  Jo as ListingPublishedIcon,
  Qo as ListingRejectedIcon,
  Uh as ListingStatusBadge,
  Yh as ListingStatusBadgeStates,
  S1 as ListingsIcon,
  ma as LocationSlot,
  Hh as LocationSlotStates,
  bu as LockedDetails,
  ku as LockedDetailsStates,
  Et as LockedIcon,
  R1 as MadeInJordanIcon,
  Ss as MapPinIcon,
  w1 as MenuIcon,
  mc as Metric,
  uc as MetricSmall,
  ju as MetricSmallStates,
  Tu as MetricStates,
  Ta as MicIcon,
  Z1 as MinOrderIcon,
  ls as MinusIcon,
  fe as Money,
  lm as MoneyStates,
  za as MonthGrid,
  Sm as MonthGridStates,
  Ua as MonthSheet,
  Ut as MoreIcon,
  bs as MovementInIcon,
  vs as MovementOutIcon,
  Ku as MovementRow,
  Ju as MovementRowStates,
  vm as MovementTypeControl,
  xm as MovementTypeControlStates,
  zp as NameField,
  Or as NavDeliveryIcon,
  E0 as NavFinanceIcon,
  _0 as NavMarketIcon,
  R0 as NavOrdersIcon,
  I0 as NavTodayIcon,
  Lp as NextActionCard,
  h1 as NoteIcon,
  vu as NotificationCenter,
  xu as NotificationCenterStates,
  Iu as NotificationsButton,
  Eu as NotificationsButtonStates,
  Wr as NotificationsIcon,
  Cu as ObjectCard,
  Hu as ObjectCardStates,
  Qe as ObjectRow,
  Rm as ObjectRowStates,
  pu as ObjectSheet,
  fu as ObjectSheetStates,
  Ma as OfflineIcon,
  F0 as OpCollectPayIcon,
  O0 as OpExpenseIcon,
  q0 as OpOwnerIcon,
  D0 as OpSaleIcon,
  dh as OrderCard,
  ch as OrderCardStates,
  i1 as OrderIcon,
  Hp as OrderRow,
  Tp as OrderRowStates,
  y0 as PRESENCE_ENTER_TOTAL,
  w0 as PRESENCE_LEAVE_MS,
  Wu as PageHeader,
  Uu as PageHeaderStates,
  Dm as PartyPicker,
  Fm as PartyPickerStates,
  f1 as PauseIcon,
  V1 as PaymentIcon,
  Pc as PaymentProgress,
  rh as PaymentProgressStates,
  El as PeriodSwitcher,
  Mm as PeriodSwitcherStates,
  Qd as PermissionNotice,
  hu as PermissionNoticeStates,
  ys as PhoneIcon,
  Um as PhotoUploader,
  Ym as PhotoUploaderStates,
  Rt as PlusIcon,
  eu as PriceTierBuilder,
  tu as PriceTierBuilderStates,
  o1 as PriceTierIcon,
  Rh as PriceTierTable,
  _h as PriceTierTableStates,
  P1 as ProfileIcon,
  ro as ProhibitIcon,
  Ru as ProjectSwitcher,
  _u as ProjectSwitcherStates,
  _a as QuantityStepper,
  Am as QuantityStepperStates,
  g0 as QuickActions,
  wh as QuoteCard,
  Nh as QuoteCardStates,
  r1 as QuoteIcon,
  om as RTL_FLIP_ICONS,
  um as Radio,
  hm as RadioStates,
  bn as RatingIcon,
  jp as RatingStars,
  d1 as ReportIcon,
  tp as ReportItem,
  np as ReportItemStates,
  Oh as ReportSheet,
  qh as ReportSheetStates,
  Ba as RetryIcon,
  Yp as ReviewCard,
  l1 as ReviewIcon,
  Gh as ReviewQueueItem,
  Xh as ReviewQueueItemStates,
  zs as RouteIcon,
  n0 as RouteLine,
  H1 as SafetyIcon,
  Vn as SaveIcon,
  Yu as SaveState,
  Gu as SaveStateStates,
  Ia as SearchField,
  fm as SearchFieldStates,
  Aa as SearchIcon,
  Ka as Section,
  lu as SectionStates,
  en as SegmentedControl,
  Bm as SegmentedControlStates,
  Ve as SelectedIcon,
  Bs as SendIcon,
  $1 as ServiceAreaIcon,
  k1 as SettingsAccountIcon,
  b1 as SettingsAppIcon,
  g1 as SettingsProjectIcon,
  B1 as ShareIcon,
  ve as Sheet,
  Nm as SheetStates,
  Zu as SidePanel,
  Lu as SidePanelStates,
  x1 as SignOutIcon,
  z as Skeleton,
  _m as SkeletonStates,
  Xm as SlideToConfirm,
  Qm as SlideToConfirmStates,
  p1 as SlidersIcon,
  bh as SlotPicker,
  kh as SlotPickerStates,
  C1 as SortIcon,
  Fp as Statement,
  Op as StatementStates,
  ye as StatusBadge,
  Wm as StatusBadgeStates,
  e1 as StatusScheduledIcon,
  Lc as StatusTrack,
  vh as StatusTrackStates,
  ja as StopIcon,
  $p as SuggestionWell,
  Dh as SupplierHeader,
  Fh as SupplierHeaderStates,
  Ce as Surface,
  Km as SurfaceStates,
  qu as TabBar,
  zu as TabBarStates,
  Ou as TabBarTab,
  c1 as TableIcon,
  A1 as TasksIcon,
  St as TextArea,
  gm as TextAreaStates,
  ut as TextField,
  Jm as TextFieldStates,
  Su as Tile,
  Pu as TileStates,
  Zm as TimePicker,
  Lm as TimePickerStates,
  Xu as Toast,
  Qu as ToastStates,
  fl as Toggle,
  pm as ToggleStates,
  Sa as ToneDoneIcon,
  Bi as ToneInfoIcon,
  Ci as ToneNeutralIcon,
  Bn as ToneProblemIcon,
  Pa as ToneWaitingIcon,
  Yi as TransferIcon,
  eh as TransferRow,
  th as TransferRowStates,
  fs as TrashIcon,
  E1 as UsedIcon,
  T1 as VerifiedIcon,
  y1 as ViewListIcon,
  _1 as ViewsIcon,
  Pd as VoiceInput,
  Gm as VoiceInputStates,
  mh as WeekStrip,
  uh as WeekStripStates,
  yt as Well,
  Au as WellStates,
  Ns as WhatsappIcon,
  Ts as ZoomInIcon,
  Zs as ZoomOutIcon,
  l0 as ageWords,
  fr as ar,
  pr as arBase,
  Ml as currentPeriod,
  qe as dateKey,
  Hn as daysInMonth,
  Te as epochDays,
  Ae as formatDateParts,
  vn as formatDuration,
  V0 as formatManageAge,
  Ln as formatManageDate,
  L0 as formatManageMoney,
  $0 as formatManagePeriod,
  Me as formatMoney,
  Oa as formatPeriod,
  xr as formatTime12,
  Ya as formatTimeValue,
  st as fromEpochDays,
  me as getMoneyTexts,
  $e as getToken,
  Cl as isSamePeriod,
  Z0 as manageAgeText,
  t0 as mapsHref,
  Bl as monthEndOf,
  Fa as monthStartOf,
  La as normalizeAmount,
  Jt as normalizePeriod,
  cn as offersCountWord,
  M0 as overriddenText,
  P0 as overrideTexts,
  Ue as parseDateParts,
  _t as periodEnd,
  Wt as pluralAr,
  Nn as pluralNouns,
  B0 as resetTextOverrides,
  Mr as splitIsolatedRuns,
  Pt as startOfToday,
  _n as stepPeriod,
  o as t,
  Tt as toInternational,
  je as tokens,
  We as useAmountVisibility,
  An as useDensity,
  j0 as useOpenSheetCount,
  wa as usePendingDelay,
  Gp as usePresence,
  U as usePress,
  T0 as useSheetLayer,
  Zr as useVisualViewport,
  Da as weekStartOf
};
