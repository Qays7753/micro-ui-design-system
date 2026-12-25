import { useMemo as Oe, useContext as pn, createContext as ea, useState as j, useRef as B, useCallback as he, useEffect as X, useReducer as Yr, useId as mt, useLayoutEffect as He, useImperativeHandle as Gr, Children as or, isValidElement as fn, Fragment as ta } from "react";
import { jsx as t, Fragment as ee, jsxs as c } from "react/jsx-runtime";
import { flushSync as Xr } from "react-dom";
const Te = {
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
    },
    "money-tile-name": {
      font: "text",
      size: 15,
      line: 24,
      weight: 500
    },
    "money-tile-amount-a": {
      font: "display",
      size: 26,
      line: 34,
      weight: 600
    },
    "money-tile-amount-b": {
      font: "display",
      size: 23,
      line: 34,
      weight: 600
    },
    "money-tile-amount-c": {
      font: "display",
      size: 19,
      line: 34,
      weight: 600
    },
    "money-tile-amount-a-compact": {
      font: "display",
      size: 22,
      line: 34,
      weight: 600
    },
    "money-tile-amount-b-compact": {
      font: "display",
      size: 19,
      line: 34,
      weight: 600
    },
    "money-tile-amount-c-compact": {
      font: "display",
      size: 16,
      line: 34,
      weight: 600
    },
    "money-tile-unknown": {
      font: "text",
      size: 18,
      line: 34,
      weight: 500
    },
    "money-tile-ghost": {
      font: "text",
      size: 15,
      line: 22,
      weight: 600
    },
    "money-fils-small-size": "68%",
    "money-fils-small-weight": "500",
    "money-fils-small-opacity": "0.9",
    "welcome-title": {
      font: "display",
      size: 32,
      line: 42,
      weight: 600
    },
    "notification-line": {
      font: "text",
      size: 15,
      line: 24,
      weight: 400
    },
    "notification-line-strong": {
      font: "text",
      size: 15,
      line: 24,
      weight: 500
    },
    "notification-name": {
      font: "text",
      size: 15,
      line: 24,
      weight: 700
    },
    "notification-name-read": {
      font: "text",
      size: 15,
      line: 24,
      weight: 600
    },
    "notification-time": {
      font: "text",
      size: 12,
      line: 16,
      weight: 400
    },
    "tool-row-month": {
      font: "display",
      size: 16,
      line: 24,
      weight: 600
    },
    "chart-balance-amount-size": 20,
    "chart-balance-line": 28,
    "chart-detail-line": 18,
    "chart-quad-number-medium-2-size": 20,
    "chart-ring-total-2-size": 20,
    "chart-ring-total-line": 32,
    "chart-ring-total-size": 24,
    "number-17-size": 17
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
    "ask-bubble-padding-block": 10,
    "money-tile-padding": 14,
    "money-tile-padding-compact-block": 12,
    "money-tile-padding-compact-inline": 10,
    "money-tile-padding-compact-end": 10,
    "money-tile-word-height": 24,
    "chart-card-padding-block": 18,
    "chart-balance-empty-gap": 14,
    "chart-change-gap": 3,
    "chart-detail-padding-block": 5,
    "chart-detail-padding-inline": 9,
    "chart-legend-gap": 6,
    "chart-quad-gap-top": 10,
    "chart-quad-padding-top": 14,
    "chart-tanks-gap": 10,
    "chart-title-gap": 14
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
    "nested-min": 4,
    "money-tile": 20,
    "photo-crop-square": "22%",
    "notification-card": 20,
    "chart-detail": 9,
    "chart-swatch": 3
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
    "track-line": 2,
    "money-tile-empty": 2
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
    brand: 80,
    topmost: 90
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
      22,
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
    "money-tile-height": 136,
    "money-tile-icon": 22,
    "money-tile-compact-max": "310px",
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
    "ask-landing-symbol": 64,
    "circle-step": 32,
    "step-state-circle": 28,
    "start-choice-min-h": 104,
    "start-tile-min-h": 172,
    "start-card-art": 60,
    "start-art-welcome-h": 500,
    "start-art-h": 236,
    "start-art-welcome-short-h": 316,
    "start-art-welcome-banner-short-h": 304,
    "start-art-short-h": 160,
    "start-art-keyboard-short-h": 148,
    "start-art-three-cards-short-h": 116,
    "start-choice-short-h": 76,
    "start-short-viewport": 700,
    "start-short-viewport-floor": 600,
    "menu-width": 216,
    "menu-width-wide": 288,
    "notification-media": 44,
    "notification-stamp": 22,
    "notification-stamp-icon": 12,
    "notification-count": 18,
    "notification-dot": 10,
    "photo-crop-frame": 296,
    "photo-crop-frame-short": 48,
    "photo-crop-move": 8,
    "notification-action": 40,
    "tool-row-month-min": 64,
    "chart-balance": 220,
    "chart-balance-empty": 84,
    "chart-balance-swatch": 10,
    "chart-quad-cell": 124,
    "chart-quad-center": 47,
    "chart-quad-center-small": 40,
    "chart-quad-name": 38,
    "chart-ring": 160,
    "chart-ring-amount": 70,
    "chart-tank-height": 50,
    "chart-tank-height-small": 46,
    "chart-tank-wave": 6,
    "chart-tank-width-small": 50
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
      linear: "linear",
      "chart-balance": "cubic-bezier(.2, 0, 0, 1)",
      "chart-draw": "cubic-bezier(.5, 0, .2, 1)",
      "chart-grow": "cubic-bezier(.3, .9, .4, 1)"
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
      "labels-in": 120,
      balance: 480,
      change: 600,
      detail: 150,
      grow: 900,
      ring: 1e3,
      step: 80,
      wave: 6e3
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
    },
    "bell-swing": {
      ms: 480,
      "from-deg": 14
    },
    "start-art-welcome-cycle": 1e4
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
  let n = Te;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const Kr = {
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
  // القرار 88 (بطاقات المال §3/M02 — كلمات المربعات معفية من دفعة
  // الكلمات): «رصيدك» في «مشروعي الآن» بلاطتان — «معك الآن» تفتح
  // «المالية» و«لك» تفتح «مين عليه لك»، والسطر تحت الرقم من البيانات.
  "balance.withYouNow": { kind: "badge", text: "معك الآن" },
  "balance.inFundsCounted": { kind: "caption", text: "في {counted} صناديق" },
  "debt.oneOverdue": { kind: "badge", text: "متأخر واحد" },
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
  "contact.marketNote": { kind: "help", text: "الشراء والتواصل خارج مايكرو." },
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
  "market.bridgeNote": { kind: "sentence", text: "مايكرو يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع." },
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
  "ask.microPrefix": { kind: "screen-reader", text: "مايكرو:" },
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
  "ask.thinkingSr": { kind: "screen-reader", text: "يعمل مايكرو على الجواب" },
  "sr.howCalculated": { kind: "screen-reader", text: "كيف حُسبت {label}" },
  "sr.askAbout": { kind: "screen-reader", text: "اسأل مايكرو عن {label}" },
  "lab.h.askPanel": { kind: "title", text: "لوحة المساعد Ask" },
  "lab.h.askContextChip": { kind: "title", text: "رقاقة سياق السؤال" },
  // MICRO-ASK-CHAT-1.0 §2.1 — the caption sample's row label (the
  //  two-line header mode).
  "lab.h.askContextChipCaption": { kind: "title", text: "سطران: المشروع والتعليق" },
  "lab.h.askUserMessage": { kind: "title", text: "رسالة المستخدم" },
  "lab.h.askAnswer": { kind: "title", text: "جواب مايكرو النصي" },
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
}, Qr = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Jr = {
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
  "sheet.askTitle": { kind: "title", text: "اسأل مايكرو" },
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
  /* micro-r4/1-notifications §3/§7 (دفعة 0.21.0): صفحة الإشعارات. */
  "notify.yesterday": { kind: "title", text: "أمس" },
  "notify.markAllRead": { kind: "button", text: "اجعل الكل مقروءاً" },
  "notify.emptyPage": { kind: "empty", text: "لا إشعارات بعد" },
  "notifications.countBell": { kind: "badge", text: "جرس العدّ — الدائرة 18 والرنّة" },
  "notifications.arrive": { kind: "button", text: "وصل إشعار" },
  "toast.topCard": { kind: "badge", text: "البطاقة النازلة من الأعلى (§6)" },
  "notify.emptyOwnerHint": { kind: "help", text: "ما يصير من طلبات ودفعات يصلك هنا أولاً." },
  "notify.pageDemo": { kind: "badge", text: "الصفحة — بلا ورقة (دفعة 0.21.0)" },
  "notify.pageReset": { kind: "button", text: "أعد العينة" },
  "notify.pageApproved": { kind: "sentence", text: "وافقت. تأكد الحجز." },
  "notify.pageAllFine": { kind: "sentence", text: "كل شيء سليم." },
  "notify.approveAt": { kind: "button", text: "وافق بـ {price} د" },
  "notify.reject": { kind: "button", text: "ارفض" },
  "notify.allFine": { kind: "button", text: "كل شيء سليم" },
  "notify.problem": { kind: "button", text: "فيه مشكلة" },
  "notify.dueIn": { kind: "badge", text: "ينتهي بعد {minutes} دقيقة" },
  "notify.empty": { kind: "empty", text: "الإشعارات تظهر هنا." },
  "ask.placeholder": { kind: "placeholder", text: "اسأل مايكرو" },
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
  "voice.permission": { kind: "error", text: "الميكروفون غير مسموح لمايكرو. فعّله من إعدادات المتصفح." },
  // MICRO-ASK-VOICE-1.0 §4 حالة 11: المتصفح لا يدعم التسجيل — المحادثة
  // للكتابة، ولا زر mic أصلاً، وهذا السطر يقول لماذا.
  "voice.unsupported": { kind: "error", text: "التسجيل غير متاح في هذا المتصفح. اكتب طلبك." },
  // §4 حالة 9: سمح والمتصفح لم يبدأ وحده — mic ظاهر والسطر يدعو إليه
  // (الضغطة الطويلة فتحت بلا تسجيل).
  "voice.pressToRecord": { kind: "help", text: "اضغط الميكروفون للتسجيل." },
  // §5: التلميح مرة واحدة في العمر — بعد أول رسالة صوتية تُرسل من mic،
  // سطر فوق مربع الكتابة يختفي مع أول لمسة (من استعمل الاختصار قبلها لا
  // يراه). المضيف يحفظ أنه ظهر؛ المكتبة ترسمه فقط.
  "ask.voiceHint": { kind: "sentence", text: "المرة القادمة: اضغط مطولاً على شعار مايكرو لتسجّل مباشرة." },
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
  // القرار 89 (MICRO-R3-2 4-edit-movement §3 — BeforeAfter): جدول أثر
  // التعديل تحت النموذج — سطر الخمول حين لم يتغير شيء، وشارة العبور
  // تحت الصفر بجانب الرقم الآتي (V04). العنوان «بعد الحفظ»/«بعد
  // الإلغاء» من التطبيق (heading).
  "beforeAfter.idle": { kind: "sentence", text: "لم تغيّر شيئاً بعد." },
  "beforeAfter.belowZero": { kind: "badge", text: "تحت الصفر" },
  "lab.money85Zero": { kind: "badge", text: "صفر باتجاه" },
  "lab.money85Hero": { kind: "badge", text: "مقاس 40" },
  "lab.money85Long": { kind: "badge", text: "رقم طويل" },
  "lab.money85Circles": { kind: "badge", text: "الدوائر الثلاث" },
  "lab.moneyUnitNone": { kind: "help", text: "بلا «د» — رأس اليوم" },
  // القرار 89 (MICRO-FINANCE-WEEK-1.0 §2.1): رأس البطاقة للمبدّل.
  "lab.periodCardRow": { kind: "help", text: "رأس البطاقة — الأسبوع الحالي" },
  "lab.periodCardFarRow": { kind: "help", text: "رأس البطاقة — قبل أسبوعين" },
  "lab.periodCardFarRowSub": { kind: "help", text: "قبل أسبوعين" },
  // القرار 89 (MICRO-EDIT-MOVEMENT-1.0 §3): جدول أثر التعديل.
  "lab.h.beforeAfter": { kind: "title", text: "جدول «بعد الحفظ»" },
  "lab.beforeAfterHint": { kind: "help", text: "ما الآن، ثم ما يصير بعد الحفظ." },
  "lab.beforeAfterChanges": { kind: "help", text: "تغيّر الصندوقان" },
  "lab.beforeAfterBelow": { kind: "help", text: "عبور تحت الصفر" },
  "lab.beforeAfterIdle": { kind: "help", text: "لم يتغير شيء" },
  "lab.beforeAfterHidden": { kind: "help", text: "أرصدة مخفية" },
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
  // القرار 88 (بطاقات المال — MICRO-MONEY-TILES-1.0): حديقة البطاقات
  // في صفحة Tile بحالات القسم 5 كلها. أسطر الوصف kind 'help' (سقف
  // 8 كلمات — ليست عناوين أقسام)، وأسطر «عند …» من المفاتيح القائمة
  // حتى دفعة الكلمات (القرار 88 §3.1: كلمة «زبون» تدخل مع دفعة
  // 0.21.0 واحدة، وقائمة الممنوعات تحكم حتى حين).
  "lab.moneyTilesGrid": { kind: "help", text: "بطاقات المال 88 — «فلوسك» الأربع" },
  "lab.moneyTilesBalance": { kind: "help", text: "«رصيدك» — بلاطتان" },
  "lab.moneyTilesBelowZero": { kind: "help", text: "تحت الصفر — الشارة مكان الكلمة" },
  "lab.moneyTilesHidden": { kind: "help", text: "المبالغ مخفية — الدائرتان رماديتان بشكلهما" },
  "lab.moneyTilesUnknown": { kind: "help", text: "رصيد غير معروف — لا صفر" },
  "lab.moneyTilesZero": { kind: "help", text: "صفر معروف ولا أحد عليه لك" },
  "lab.moneyTilesLoading": { kind: "help", text: "تحميل — هيكل للمبلغ والاسم والأيقونة ظاهران" },
  "lab.moneyTilesBig": { kind: "help", text: "أرقام كبيرة — الشريط c" },
  "lab.moneyTilesEmpty": { kind: "help", text: "صندوق واحد (89) — مكان الثاني إطار متقطع" },
  "lab.fundsGhostWord": { kind: "button", text: "أضف الحساب" },
  "lab.fundsGhostSub": { kind: "help", text: "بنك أو محفظة" },
  "lab.moneyTilesNoOne": { kind: "caption", text: "لا أحد" },
  "lab.moneyTilesWriteBalance": { kind: "caption", text: "اكتب رصيدك" },
  "lab.moneyTilesUnsaved": { kind: "caption", text: "حركة لم تُحفظ" },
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
  "lab.h.askButton": { kind: "title", text: "زر المساعد مايكرو" },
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
  "account.versionLine": { kind: "help", text: "مايكرو، الإصدار {version}" },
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
  /* صف الأدوات (micro-r3-2/1-orders §1 + micro-r3-2/3-market §1.3،
     دفعة 0.21.0): كلمات مختبر المكوّن وصف السوق. */
  "toolRow.group": { kind: "title", text: "أدوات الطلبات" },
  "toolRow.marketGroup": { kind: "title", text: "أدوات السوق" },
  "toolRow.calendarMode": { kind: "badge", text: "وضع التقويم" },
  "toolRow.listMode": { kind: "badge", text: "وضع القائمة" },
  "toolRow.marketRow": { kind: "badge", text: "صف السوق" },
  "toolRow.location": { kind: "button", text: "كل الأردن" },
  "toolRow.saved": { kind: "button", text: "المحفوظة" },
  "toolRow.myAds": { kind: "button", text: "إعلاناتي" },
  "toolRow.products": { kind: "button", text: "المنتجات" },
  "toolRow.addOrder": { kind: "button", text: "أضف طلباً" },
  /* 0.21.0 (MICRO-CARS-1.0 + §2.2): كلمات مختبر خلايا الفلاتر. */
  "filter.carTypes": { kind: "sentence", text: "أنواع السيارات السبع — القائمة 288 والاسم القصير في الخلية" },
  "filter.marketCells": { kind: "sentence", text: "فلاتر السوق — القائمة 216" },
  "filter.branch": { kind: "caption", text: "الفرع" },
  "filter.clearBranch": { kind: "option", text: "أي فرع" },
  "lab.h.objectRow": { kind: "title", text: "صف في قائمة" },
  "lab.h.objectCard": { kind: "title", text: "بطاقة كائن موسّعة" },
  "lab.h.metric": { kind: "title", text: "الرقم البطل" },
  "lab.h.metricSmall": { kind: "title", text: "رقم مصغّر بعنوانه" },
  "lab.h.tile": { kind: "title", text: "بلاطات اليوم الأربع" },
  "lab.fontScale": { kind: "badge", text: "حجم الخط" },
  "lab.scale100": { kind: "button", text: "100%" },
  "lab.scale200": { kind: "button", text: "200%" },
  "title.money": { kind: "title", text: "المبلغ" },
  "title.beforeAfter": { kind: "title", text: "BeforeAfter" },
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
  "sr.askThinking": { kind: "screen-reader", text: "يعمل مايكرو على الجواب" },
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
  "title.checkbox": { kind: "title", text: "مربع الاختيار" },
  "steps-count": { kind: "screen-reader", text: "{n} خطوات" },
  "start.stepBrowser": { kind: "sentence", text: "افتح متصفحك واكتب العنوان" },
  "start.stepGoogle": { kind: "sentence", text: "اضغط زر Google" },
  "start.stepEmail": { kind: "sentence", text: "اكتب بريدك" },
  "startCard.selectedSr": { kind: "screen-reader", text: "{label}. مختار" },
  "photo.crop.hint": { kind: "screen-reader", text: "حرّك الصورة بإصبعك، والأسهم تحرّك، وزرا زائد وناقص يكبّران" },
  "photo.crop.zoom": { kind: "screen-reader", text: "التكبير" },
  "photo.crop.zoomIn": { kind: "screen-reader", text: "كبّر" },
  "photo.crop.zoomOut": { kind: "screen-reader", text: "صغّر" }
}, ei = { ...Jr, ...Kr };
let gn = {};
function sm(e) {
  gn = { ...e };
}
function om() {
  gn = {};
}
function lm(e) {
  return gn[e];
}
function l(e, n) {
  let a = gn[e] ?? ei[e].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const Lt = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // micro-r4/1-notifications §2 (دفعة 0.21.0): «الإشعارات، 3 جديدة» —
  // الجدد منذ آخر فتح، لا غير المقروء.
  newNotifications: { zero: "لا جديدة", one: "واحد جديد", two: "اثنان جديدان", few: "جديدة", many: "جديدة" },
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
const ti = new Intl.PluralRules("ar");
function St(e, n) {
  switch (ti.select(e)) {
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
const ni = "ص", ai = "م";
function ga(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function ri(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function ii(e) {
  const { h: n, m: a } = ri(e), r = n < 12 ? ni : ai, i = n % 12 === 0 ? 12 : n % 12;
  return `${ga(i)}:${ga(a)} ${r}`;
}
const $t = "−", Vt = 3;
function si(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith($t), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), o = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, Vt), m = BigInt(o) * 10n ** BigInt(Vt) + BigInt(d || "0");
  return { negative: a, fils: m };
}
function lr(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function dm(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith($t), r = n.replace(/[^0-9]/g, "") || "0";
  return `${a ? $t : ""}${lr(r)}`;
}
function oi(e) {
  const n = 10n ** BigInt(Vt), a = e / n, i = `.${(e % n).toString().padStart(Vt, "0")}`;
  return { int: lr(a.toString()), frac: i };
}
function ht(e, n) {
  const a = 10n ** BigInt(Vt), r = e / a, i = e % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Ze(e, n) {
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", v = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: v,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = si(e), o = oi(s), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = n.direction ?? n.flow ?? null, p = d || m ? "" : i ? $t : "", u = `${p}${o.int}${o.frac}`, h = d ? `${d} ${u} ${a.unit}` : `${u} ${a.unit}`;
  let f;
  return d ? f = `${d} ${ht(s, a)}` : m === "in" ? f = `${a.inWord} ${ht(s, a)}` : m === "out" ? f = `${a.outWord} ${ht(s, a)}` : m === "transfer" ? f = `${a.transferWord} ${ht(s, a)}` : m === "loss" ? f = ht(s, a) : p === $t ? f = `${a.belowZero}${ht(s, a)}` : f = ht(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: p,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: h,
    aria: f
  };
}
const dr = ea({ hidden: !1 });
function on({ children: e, hidden: n = !1 }) {
  const a = Oe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(dr.Provider, { value: a, children: e });
}
function Ie() {
  const { hidden: e } = pn(dr);
  return { hidden: e, visible: !e };
}
const cr = ea({ density: "regular" });
function cm({ children: e, density: n = "regular" }) {
  const a = Oe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(cr.Provider, { value: a, children: e });
}
function na() {
  return pn(cr);
}
const li = 500, di = 100, ci = Le("motion.press-cancel-px");
function Q(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [i, s] = j(!1), o = B(null), d = B(null), m = B(!1), p = B(-1 / 0), u = he(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), h = he(() => {
    u(), o.current = null, m.current = !1, s(!1);
  }, [u]), f = he(
    (w) => {
      if (!r && !(w.pointerType === "mouse" && w.button !== 0)) {
        if (w.pointerType !== "touch" && typeof w.currentTarget.setPointerCapture == "function")
          try {
            w.currentTarget.setPointerCapture(w.pointerId);
          } catch {
          }
        o.current = { x: w.clientX, y: w.clientY }, m.current = !1, s(!0), a && (d.current = setTimeout(() => {
          m.current = !0, a();
        }, li));
      }
    },
    [r, a]
  ), g = he(
    (w) => {
      if (!i || o.current === null) return;
      const b = w.clientX - o.current.x, x = w.clientY - o.current.y;
      Math.hypot(b, x) > ci && h();
    },
    [i, h]
  ), v = he(
    (w) => {
      if (p.current = Date.now(), !i) return;
      const b = m.current;
      h(), !b && !r && n?.();
    },
    [i, r, n, h]
  ), k = he(
    (w) => {
      p.current = Date.now(), h();
    },
    [h]
  ), N = he(
    (w) => {
      r || w.detail === 0 && (Date.now() - p.current < di || n?.());
    },
    [r, n]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: v,
      onPointerCancel: k,
      onClick: N
    }
  };
}
const mi = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function ui(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(mi)) {
    const i = r.index ?? 0;
    i > a && n.push({ text: e.slice(a, i), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = i + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function pe({ text: e }) {
  const n = ui(e);
  let a = !1;
  for (const r of n)
    if (r.isolated) {
      a = !0;
      break;
    }
  return a ? /* @__PURE__ */ t(ee, { children: n.map(
    (r, i) => r.isolated ? /* @__PURE__ */ t("bdi", { className: "mds-isolated-value", dir: "ltr", children: r.text }, i) : r.text
  ) }) : e;
}
const hi = 3, pi = 10, fi = 150, gi = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : _n(window.visualViewport);
function _n(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function mr() {
  const [e, n] = j(gi);
  return X(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(_n(a));
    let i = 0, s = 0, o = 0, d = null, m = null;
    const p = () => {
      const u = _n(a);
      (!m || u.height !== m.height || u.offsetTop !== m.offsetTop || u.keyboardHeight !== m.keyboardHeight || u.scale !== m.scale) && (m = u, n(u));
      const h = `${u.height}|${u.offsetTop}|${u.keyboardHeight}`;
      s = h === d ? s + 1 : 0, d = h, o += 1;
      const f = window.innerHeight === u.height + u.offsetTop;
      !(u.keyboardHeight > 0 ? s >= pi : f && s >= hi) && o < fi && (i = requestAnimationFrame(p));
    };
    return i = requestAnimationFrame(p), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function ur(e) {
  const [n, a] = j(!1);
  return X(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), Te.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const aa = ea({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function bi(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function mm({ children: e }) {
  const [n, a] = Yr(bi, []), r = he((o) => a({ type: "register", id: o }), []), i = he((o) => a({ type: "unregister", id: o }), []), s = Oe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ t(aa.Provider, { value: s, children: e });
}
function um() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = pn(aa), r = mt();
  He(() => (n(r), () => a(r)), [r, n, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function hm() {
  const { sheetIds: e } = pn(aa);
  return e.length;
}
function pm(e) {
  return l(e.key, e.vars);
}
const ki = "–";
function Fn(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const On = (e) => e < 10 ? `0${e}` : String(e);
function ba(e) {
  const n = Fn(e);
  return n ? `${On(n.day)}/${On(n.month)}/${n.year}` : e;
}
function fm(e) {
  const n = ba(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${ki} ${ba(e.end ?? e.start)}`;
    case "month": {
      const a = Fn(e.start);
      return a ? `${On(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Fn(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function gm(e) {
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
const vi = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Et({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: vi
    }
  );
}
const xi = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xi[n]
    }
  );
}
const yi = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      children: yi[n]
    }
  );
}
const wi = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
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
      children: wi[n]
    }
  );
}
const Ni = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ni[n]
    }
  );
}
const Ai = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: Ai[n]
    }
  );
}
const Si = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function qn({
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
      children: Si[n]
    }
  );
}
const Pi = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Mi({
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
      children: Pi[n]
    }
  );
}
const Hi = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Ci({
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
      children: Hi[n]
    }
  );
}
const Bi = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Pt({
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
      children: Bi[n]
    }
  );
}
const Ti = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Je({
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
      children: Ti[n]
    }
  );
}
const ji = {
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
      children: ji[n]
    }
  );
}
const Zi = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Mt({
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
      children: Li[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function hr({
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
      children: Vi[n]
    }
  );
}
const Ri = {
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
      children: Ri[n]
    }
  );
}
const Ei = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM128,160a48.05,48.05,0,0,1-48-48,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,160ZM40,72V56H216V72Z" })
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
      children: Ei[n]
    }
  );
}
const Ii = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: Ii[n]
    }
  );
}
const Di = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      children: Di[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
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
      children: _i[n]
    }
  );
}
const Fi = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      children: Fi[n]
    }
  );
}
const Oi = {
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      children: Oi[n]
    }
  );
}
const qi = {
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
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
      children: qi[n]
    }
  );
}
const zi = {
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: zi[n]
    }
  );
}
const Wi = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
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
      children: Wi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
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
      children: Ui[n]
    }
  );
}
const Yi = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: Yi[n]
    }
  );
}
const Gi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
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
      children: Gi[n]
    }
  );
}
const Xi = {
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function Lm({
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
const Ki = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function $m({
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
      children: Ki[n]
    }
  );
}
const Qi = {
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function Ji({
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
      children: Qi[n]
    }
  );
}
const es = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Vm({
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
      children: es[n]
    }
  );
}
const ts = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function Rm({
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
      children: ts[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Em({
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
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Im({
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
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ra({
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
      children: rs[n]
    }
  );
}
const is = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function pr({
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
      children: is[n]
    }
  );
}
const ss = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Rt({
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
      children: ss[n]
    }
  );
}
const os = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function ls({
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
      children: os[n]
    }
  );
}
const ds = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function cs({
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
      children: ds[n]
    }
  );
}
const ms = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function us({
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
      children: ms[n]
    }
  );
}
const hs = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function ia({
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
      children: hs[n]
    }
  );
}
const ps = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function fr({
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
      children: ps[n]
    }
  );
}
const fs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function ln({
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
      children: fs[n]
    }
  );
}
const gs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function gr({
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
      children: gs[n]
    }
  );
}
const bs = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function sa({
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
const ks = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function vs({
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
      children: ks[n]
    }
  );
}
const xs = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ys({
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
      children: xs[n]
    }
  );
}
const ws = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function bn({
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
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function br({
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
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Ss({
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
const Ps = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ms({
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
const Hs = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Dm({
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
      children: Hs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function _m({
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
      children: Ts[n]
    }
  );
}
const js = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Fm({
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
const Zs = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Om({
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
      children: Zs[n]
    }
  );
}
const Ls = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function qm({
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
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function zm({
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
      children: $s[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Wm({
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
const Rs = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
};
function Um({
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
      children: Rs[n]
    }
  );
}
const Es = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Is({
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
const Ds = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function dn({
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
      children: Ds[n]
    }
  );
}
const _s = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Fs({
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
const Os = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function It({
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
      children: Os[n]
    }
  );
}
const qs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function kn({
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
const zs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function oa({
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
      children: zs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function kr({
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
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Ys({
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
const Gs = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Xs({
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
const Ks = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Ym({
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
      children: Ks[n]
    }
  );
}
const Qs = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Gm({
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
      children: Qs[n]
    }
  );
}
const Js = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function eo({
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
      children: Js[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function no({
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
      children: to[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Xm({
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
      children: ao[n]
    }
  );
}
const ro = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function ka({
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
      children: ro[n]
    }
  );
}
const io = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Km({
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
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function co({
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
const mo = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function uo({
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
const ho = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Qm({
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
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function fo({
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
const go = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function bo({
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
      children: go[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Jm({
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
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function eu({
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
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function yo({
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
      children: xo[n]
    }
  );
}
const wo = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function zn({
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
      children: wo[n]
    }
  );
}
const No = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function va({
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
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function So({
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
      children: Ao[n]
    }
  );
}
const Po = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Po[n]
    }
  );
}
const Mo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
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
      children: Mo[n]
    }
  );
}
const Ho = {
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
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
      children: Ho[n]
    }
  );
}
const Co = {
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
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
      children: Co[n]
    }
  );
}
const Bo = {
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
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
      children: Bo[n]
    }
  );
}
const To = {
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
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
      children: To[n]
    }
  );
}
const jo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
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
      children: jo[n]
    }
  );
}
const Zo = {
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zo[n]
    }
  );
}
const Lo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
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
      children: Lo[n]
    }
  );
}
const $o = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: $o[n]
    }
  );
}
const Vo = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function xa({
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
const Ro = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function Eo({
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
const Io = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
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
      children: Io[n]
    }
  );
}
const Do = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
};
function mu({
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
const _o = {
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function uu({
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
      children: _o[n]
    }
  );
}
const Fo = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Oo({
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
      children: Fo[n]
    }
  );
}
const qo = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function hu({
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
      children: qo[n]
    }
  );
}
const zo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" })
};
function Wo({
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
      children: zo[n]
    }
  );
}
const Uo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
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
      children: Uo[n]
    }
  );
}
const Yo = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Go({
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
      children: Yo[n]
    }
  );
}
const Xo = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function fu({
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
      children: Xo[n]
    }
  );
}
const Ko = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function gu({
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
      children: Ko[n]
    }
  );
}
const Qo = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function bu({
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
      children: Qo[n]
    }
  );
}
const Jo = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function ku({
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
      children: Jo[n]
    }
  );
}
const el = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function vu({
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
      children: el[n]
    }
  );
}
const tl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function xu({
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
      children: tl[n]
    }
  );
}
const nl = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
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
      children: nl[n]
    }
  );
}
const al = {
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
};
function wu({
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
      children: al[n]
    }
  );
}
const rl = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function Nu({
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
      children: rl[n]
    }
  );
}
const il = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Au({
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
      children: il[n]
    }
  );
}
const sl = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: sl[n]
    }
  );
}
const ol = {
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function Pu({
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
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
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
      children: ll[n]
    }
  );
}
const dl = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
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
      children: dl[n]
    }
  );
}
const cl = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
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
      children: cl[n]
    }
  );
}
const ml = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function Bu({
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
const ul = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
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
      children: ul[n]
    }
  );
}
const hl = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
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
      children: hl[n]
    }
  );
}
const pl = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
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
      children: pl[n]
    }
  );
}
const fl = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: fl[n]
    }
  );
}
const gl = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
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
      children: gl[n]
    }
  );
}
const bl = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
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
      children: bl[n]
    }
  );
}
const kl = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: kl[n]
    }
  );
}
const vl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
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
      children: vl[n]
    }
  );
}
const xl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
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
      children: xl[n]
    }
  );
}
const yl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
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
      children: yl[n]
    }
  );
}
const wl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: wl[n]
    }
  );
}
const Nl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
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
      children: Nl[n]
    }
  );
}
const Al = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
};
function Ou({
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
      children: Al[n]
    }
  );
}
const Sl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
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
      children: Sl[n]
    }
  );
}
const Pl = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Ml({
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
      children: Pl[n]
    }
  );
}
const Hl = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Cl({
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
      children: Hl[n]
    }
  );
}
const Bl = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function Tl({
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
      children: Bl[n]
    }
  );
}
const jl = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Zl({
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
      children: jl[n]
    }
  );
}
const Ll = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function $l({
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
      children: Ll[n]
    }
  );
}
const Vl = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function Rl({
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
      children: Vl[n]
    }
  );
}
const El = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Il({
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
      children: El[n]
    }
  );
}
const Dl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function _l({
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
      children: Dl[n]
    }
  );
}
const Fl = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function Ol({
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
      children: Fl[n]
    }
  );
}
const ql = {
  regular: /* @__PURE__ */ t("path", { d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z" })
};
function zu({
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
      children: ql[n]
    }
  );
}
const zl = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Wu({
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
const Wl = {
  regular: /* @__PURE__ */ t("path", { d: "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z" })
};
function Uu({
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
      children: Wl[n]
    }
  );
}
const Ul = {
  regular: /* @__PURE__ */ t("path", { d: "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z" })
};
function Yu({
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
      children: Ul[n]
    }
  );
}
const Yl = {
  regular: /* @__PURE__ */ t("path", { d: "M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z" })
};
function Gu({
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
      children: Yl[n]
    }
  );
}
const Gl = {
  regular: /* @__PURE__ */ t("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" })
};
function Xu({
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
      children: Gl[n]
    }
  );
}
const Xl = {
  regular: /* @__PURE__ */ t("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" })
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
      children: Xl[n]
    }
  );
}
const Kl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z" })
};
function Qu({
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
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function Ju({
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
const Jl = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h16V32a8,8,0,0,1,16,0V48h16a8,8,0,0,1,0,16H208V80a8,8,0,0,1-16,0V64H176A8,8,0,0,1,168,56Zm62.56,54.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function eh({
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
      children: Jl[n]
    }
  );
}
const ed = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" })
};
function th({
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
      children: ed[n]
    }
  );
}
const td = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function vr({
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
      children: td[n]
    }
  );
}
const nd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z" })
};
function ad({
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
      children: nd[n]
    }
  );
}
const rd = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,77.66L115.31,152H144a8,8,0,0,1,0,16H96a8,8,0,0,1-8-8V112a8,8,0,0,1,16,0v28.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Ht({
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
      children: rd[n]
    }
  );
}
const id = {
  regular: /* @__PURE__ */ t("path", { d: "M168,96v48a8,8,0,0,1-16,0V115.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L140.69,104H112a8,8,0,0,1,0-16h48A8,8,0,0,1,168,96Zm64,32A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function Ct({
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
      children: id[n]
    }
  );
}
const sd = /* @__PURE__ */ t("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }), od = /* @__PURE__ */ t("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" });
function xr({ size: e = 28, className: n, ...a }) {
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
        /* @__PURE__ */ t("g", { fill: "currentColor", children: sd }),
        /* @__PURE__ */ t("g", { fill: "var(--mds-color-on-dark)", children: od })
      ]
    }
  );
}
const ld = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.4,24.4,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,77.66a8,8,0,0,1,11.32-11.32L184,84.69V24a8,8,0,0,1,16,0V84.69l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0Z" })
};
function nh({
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
      children: ld[n]
    }
  );
}
const dd = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a7.35,7.35,0,0,0,1.2-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM40,200H16V160H40Zm179.43-31.79-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L200,43.31V104a8,8,0,0,1-16,0V43.31L165.66,61.66A8,8,0,0,1,154.34,61.66Z" })
};
function ah({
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
      children: dd[n]
    }
  );
}
const cd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z" })
};
function rh({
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
      children: cd[n]
    }
  );
}
const md = {
  regular: /* @__PURE__ */ t("path", { d: "M240,112H211.31L168,68.69A15.86,15.86,0,0,0,156.69,64H44.28A16,16,0,0,0,31,71.12L1.34,115.56A8.07,8.07,0,0,0,0,120v48a16,16,0,0,0,16,16H33a32,32,0,0,0,62,0h66a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V128A16,16,0,0,0,240,112ZM44.28,80H156.69l32,32H23ZM64,192a16,16,0,1,1,16-16A16,16,0,0,1,64,192Zm128,0a16,16,0,1,1,16-16A16,16,0,0,1,192,192Zm48-24H223a32,32,0,0,0-62,0H95a32,32,0,0,0-62,0H16V128H240Z" })
};
function ih({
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
      children: md[n]
    }
  );
}
const ud = {
  regular: /* @__PURE__ */ t("path", { d: "M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z" })
};
function sh({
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
      children: ud[n]
    }
  );
}
const hd = {
  regular: /* @__PURE__ */ t("path", { d: "M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" })
};
function oh({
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
      children: hd[n]
    }
  );
}
const pd = {
  regular: /* @__PURE__ */ t("path", { d: "M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z" })
};
function lh({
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
      children: pd[n]
    }
  );
}
const fd = {
  regular: /* @__PURE__ */ t("path", { d: "M253.66,133.66l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L216,132.69V128A88,88,0,0,0,56.49,76.67a8,8,0,0,1-13-9.34A104,104,0,0,1,232,128v4.69l10.34-10.35a8,8,0,0,1,11.32,11.32Zm-41.18,55A104,104,0,0,1,24,128v-4.69L13.66,133.66A8,8,0,0,1,2.34,122.34l24-24a8,8,0,0,1,11.32,0l24,24a8,8,0,0,1-11.32,11.32L40,123.31V128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.59,79.59,0,0,1,36.08,28.78,89.68,89.68,0,0,0,5.71-7.11,8,8,0,0,1,13,9.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a88.2,88.2,0,0,0,53.92-18.49,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function dh({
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
      children: fd[n]
    }
  );
}
const ch = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport", "money-review"], ya = 1632, gd = 1641, bd = 1643;
function Zt(e) {
  let n = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= ya && s <= gd) {
      const o = String(s - ya);
      n = r(n, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === bd || i === "." || i === ",") && !a) {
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
}, nt = we.brand.invite, an = we.exit.sm;
function kd() {
  return {
    "--ds-motion-invite-idle": `${nt.idle}ms`,
    "--ds-motion-invite-max-wait": `${nt["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${nt.ms}ms`,
    "--ds-motion-invite-signal-extra": `${nt["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${nt.offset}px`,
    "--ds-motion-exit-sm": `${an}ms`
  };
}
function Dt(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: i } = n, [s, o] = j(e), [d, m] = j(i), [p, u] = j(null);
  if (s !== e) {
    if (r) {
      const f = e != null && s !== null && s !== void 0 ? e > s ? "up" : "down" : "up", g = d ?? null;
      u((v) => ({ n: (v?.n ?? 0) + 1, dir: f, from: g }));
    }
    o(e), m(i);
  }
  const h = p?.n ?? null;
  return X(() => {
    if (h === null) return;
    const f = window.setTimeout(() => u(null), we.value.flash + 240);
    return () => window.clearTimeout(f);
  }, [h]), p ? {
    n: p.n,
    dir: p.dir,
    from: p.from,
    attrs: {
      "data-ds-value-swap": p.dir,
      "data-ds-value-n": String(p.n),
      ...a ? { "data-ds-value-flash": "anchor" } : null
    }
  } : { n: null, dir: "up", from: null, attrs: {} };
}
function _t(e) {
  if (typeof e == "number" || e == null) return e;
  const n = Zt(e);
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
  unit: m = "shown",
  fils: p = "default",
  state: u = "idle",
  disabled: h = !1,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...N
}) {
  const { hidden: w } = Ie(), b = w && e !== null && e !== void 0, x = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let P = i !== "none" ? i : n ?? "none";
  P !== "none" && (x || b) && (x && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0)."), P = "none");
  const A = P !== "none" ? P : void 0, H = Ze(e, { direction: A, debt: a, hidden: b, texts: xe() }), M = r ? Ze(e, { debt: r, hidden: b, texts: xe() }).aria : H.aria, y = !H.missing && !H.hidden && H.sign === "" && H.int === "0", S = d !== "inherit" && !H.missing && !H.hidden && (H.int + H.frac).length > 7, C = Dt(_t(e), {
    enabled: !b && u !== "loading",
    raw: e
  }), Z = [
    "mds-money",
    `mds-money--${d}`,
    d === "lg" ? "mds-number-lg" : "",
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    P === "in" && !y ? "mds-money--in" : "",
    P === "out" && !y ? "mds-money--out" : "",
    P === "transfer" && !y ? "mds-money--transfer" : "",
    P === "loss" && !y ? "mds-money--loss" : "",
    H.sign === "−" ? "mds-money--below" : "",
    b ? "mds-money--hidden" : "",
    /* القرار 88 (بطاقات المال §6): the small fils ride their own class —
     * CSS owns the 68%/500/0.9 and the one-color rest (§5's ordinary
     * text-secondary steps aside; «جزء من المبلغ»). */
    p === "small" ? "mds-money--fils-small" : "",
    /* §8-1: the step-down rides EVERY size now — md 16→14 (label-strong)
       joins lg 28→22 and hero 40→28: «1,472.000 د» never leaves its tile
       nor drops below the name (the §8-2 200% row measurement). */
    S ? "mds-money--shrunk" : "",
    s ? "mds-money--muted" : "",
    o ? "mds-money--unknown" : "",
    h ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  if (X(() => {
    if (P === "none" || !k || typeof k == "function") return;
    k.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).");
  }, [P, k]), u === "loading")
    return /* @__PURE__ */ t("span", { ref: k, id: g, style: v, className: Z, "aria-busy": "true", "data-ds-check": "money", ...N, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const V = (T) => {
    const R = T === e ? H : Ze(T, { direction: A, debt: a, hidden: b, texts: xe() });
    return vd(R, { hidden: b, unknown: o, unitShown: m !== "none" });
  };
  return /* @__PURE__ */ c("span", { ref: k, id: g, style: v, className: Z, "data-ds-check": "money", ...N, children: [
    /* @__PURE__ */ c(
      "span",
      {
        className: ["mds-money-visual", C.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...C.attrs,
        children: [
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: V(C.from ?? null) }, `o${C.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: V(e) }, `n${C.n ?? 0}`),
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${C.n}`) : null
        ]
      },
      b ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: b || !o ? M : l("l.unknown_balance") })
  ] });
}
function vd(e, n) {
  const a = n.unitShown !== !1;
  return /* @__PURE__ */ c(ee, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: l("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: xe().missingGlyph }) : /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: e.hidden ? xe().hiddenGlyph : /* @__PURE__ */ c(ee, { children: [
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
const mh = [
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
function wa({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: m, visible: p } = Ie(), u = m ? Ci : Mi, h = l(m ? "button.showAmounts" : "button.hideAmounts"), f = [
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
      onClick: () => e?.(!p),
      children: /* @__PURE__ */ t(u, { size: 24 })
    }
  );
}
const uh = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function hh({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: m,
  ref: p,
  "aria-label": u,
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
  return /* @__PURE__ */ c("label", { ref: p, id: d, style: m, className: f, "data-ds-check": "checkbox", ...h, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (g) => r?.(g.target.checked),
        "aria-label": u,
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
const ph = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function vn() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function yr() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function wr(e) {
  const n = B(/* @__PURE__ */ new Map());
  He(() => {
    const a = e.current;
    if (!a) return;
    if (vn() || yr()) {
      const o = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((d) => {
        const m = d.getAttribute("data-flip-key");
        m && o.set(m, d.getBoundingClientRect().top);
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
      const m = s.get(d), p = r.get(d);
      if (m === void 0 || p === void 0) return;
      const u = m - p;
      if (Math.abs(u) < 0.5) return;
      o.style.transition = "none", o.style.transform = `translateY(${u}px)`, (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (g) => window.setTimeout(() => g(performance.now()), 0))(() => {
        o.style.transition = "transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)", o.style.transform = "";
      });
      const f = (g) => {
        g.propertyName === "transform" && (o.style.transition = "", o.style.transform = "", o.removeEventListener("transitionend", f));
      };
      o.addEventListener("transitionend", f);
    }), n.current = r;
  });
}
const xd = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function Na(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function xn({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [i, s] = j(null), [o, d] = j(null), [m, p] = j(null), u = B(null), h = B(null);
  if (o !== e) {
    const v = o === null;
    d(e), v || s(e ? "grow" : a ? "shrink" : null);
  }
  He(() => {
    if (i === null) {
      const v = n.current;
      v && (u.current = v.getBoundingClientRect().height);
    }
  }), He(() => {
    if (i === null) return;
    const v = n.current, k = vn() || yr(), N = (y, S) => `inset(0 0 ${Math.max(Math.round(S), 0)}px 0${y})`;
    if (k) {
      const y = window.setTimeout(() => s(null), we.duration.xs + 80);
      return () => window.clearTimeout(y);
    }
    if (!v) {
      const y = window.setTimeout(() => s(null), we.duration.sm + 60);
      return () => window.clearTimeout(y);
    }
    if (i === "grow") {
      const y = u.current ?? v.getBoundingClientRect().height, S = v.getBoundingClientRect().height;
      h.current = { h0: y, h1: S };
      const C = Math.max(S - y, 0), Z = r ? ` round var(${r})` : "";
      if (C < 1) {
        const R = window.setTimeout(() => s(null), we.duration.sm + 80);
        return () => window.clearTimeout(R);
      }
      p({ inset: N(Z, C), animate: !1 });
      let V = () => {
      }, T = 0;
      return V = Na(() => {
        p({ inset: N(Z, 0), animate: !0 }), T = window.setTimeout(() => {
          p(null), s(null);
        }, we.duration.md + 40);
      }), () => {
        V(), window.clearTimeout(T);
      };
    }
    const w = v.getBoundingClientRect().height, b = h.current?.h0 ?? w, x = Math.max(w - b, 0), P = r ? ` round var(${r})` : "";
    let A = () => {
    }, H = 0, M = 0;
    return x < 1 ? (H = window.setTimeout(() => {
      p(null), s(null);
    }, we.exit.sm + 40), () => window.clearTimeout(H)) : (H = window.setTimeout(() => {
      p({ inset: N(P, 0), animate: !1 }), A = Na(() => {
        p({ inset: N(P, x), animate: !0 }), M = window.setTimeout(() => {
          p(null), s(null);
        }, we.duration.md + 40);
      });
    }, we.exit.sm), () => {
      window.clearTimeout(H), A(), window.clearTimeout(M);
    });
  }, [i, n, r]);
  const f = m ? {
    clipPath: m.inset,
    ...m.animate ? { transition: xd } : { transition: "none" }
  } : void 0;
  return { phase: i === "grow" ? "growing" : i === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: f, holding: i === "shrink" };
}
function yd({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: i
}) {
  const s = B(null), o = n && e.reveal !== void 0, { phase: d, clipStyle: m } = xn({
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
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: pe({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        o ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function fh({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = mt(), f = B(null);
  wr(f);
  const g = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: d, style: m, className: g, "data-ds-check": "radio", ...u, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: pe({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: f, children: n.map((v) => /* @__PURE__ */ t(
      yd,
      {
        item: v,
        selected: v.value === a,
        disabled: i,
        groupName: h,
        onChange: r
      },
      v.value
    )) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: l("radio.choose").replace("{label}", e) }) : null
  ] });
}
const gh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function bh({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: o, style: d, className: u, "data-ds-check": "toggle", ...p, children: [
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
const kh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Nr({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = a.length > 0, h = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: d, className: h, "data-ds-check": "search-field", ...p, children: [
    /* @__PURE__ */ t(hr, { size: 20 }),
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
    u ? /* @__PURE__ */ t(
      wd,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function wd({ onClear: e }) {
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
const vh = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function yn({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const g = mt(), v = Oe(() => `${g}-error`, [g]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: p, style: u, className: k, "data-ds-check": "text-area", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: p ?? g, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: h,
        id: p ?? g,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? v : void 0,
        enterKeyHint: "enter",
        onChange: (N) => r?.(N.target.value),
        onInput: (N) => {
          const w = N.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ c("span", { id: v, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(ct, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? pe({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: pe({ text: n }) }) }) : null
  ] });
}
const xh = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function Ar({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: m,
  style: p,
  ref: u,
  useSystemKeyboard: h = !0,
  allowZero: f = !1,
  ...g
}) {
  const [v, k] = j(!1), N = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), w = v || a === "" ? a : (() => {
    const P = Ze(a, { texts: xe() });
    return P.int + P.frac;
  })(), b = (P) => P === "" || !/^[0.]+$/.test(P) ? !1 : !f, x = (P) => {
    if (P.includes("-") || P.includes("−")) return;
    const A = Zt(P);
    b(A) || r?.(A);
  };
  return /* @__PURE__ */ c("div", { id: m, style: p, className: N, "data-ds-check": "amount-field", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ c("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
        "input",
        {
          ref: u,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            w.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: h ? "decimal" : "none",
          enterKeyHint: "next",
          value: w,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => k(!0),
          onBlur: () => k(!1),
          "data-long": w.length > 13 ? "true" : void 0,
          onChange: (P) => x(P.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: xe().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const yh = [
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
function Nd({ style: e, disabled: n, onPress: a, onLongPress: r }) {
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
      children: /* @__PURE__ */ t(Is, { size: 24 })
    }
  );
}
function Sr({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const p = e.includes("."), u = p ? (e.split(".")[1] ?? "").length : 0, h = p && u >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), g = (v) => r || v === "." && p || v !== "." && h;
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
      ...m,
      children: [
        /* @__PURE__ */ t(Ge, { value: "1", label: Ye[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: g("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(Ge, { value: "2", label: Ye[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: g("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(Ge, { value: "3", label: Ye[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: g("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          Nd,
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
const wh = [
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
function Nh({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const p = [
    "mds-movement-type",
    i
  ].filter(Boolean).join(" "), u = (h, f) => {
    const g = h === void 0 ? -1 : pt.findIndex((v) => v.value === h);
    return pt[(g + f + pt.length) % pt.length] ?? pt[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: p,
      role: "radiogroup",
      "aria-label": l("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: pt.map((h) => /* @__PURE__ */ t(
          Ad,
          {
            segment: h,
            selected: h.value === e,
            disabled: a,
            onChange: n,
            walk: u
          },
          h.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: l("movementType.choose") }) : null
      ]
    }
  );
}
function Ad({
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
      onKeyDown: (m) => {
        const p = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (p === 0) return;
        m.preventDefault();
        const u = i(e.value, p);
        r?.(u.value);
        const h = m.currentTarget.parentElement;
        (h ? Array.from(h.querySelectorAll('[role="radio"]')) : [])[pt.findIndex((g) => g.value === u.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: l(e.word) })
    }
  );
}
const Ah = [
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
  style: m,
  ref: p,
  children: u,
  ...h
}) {
  const { isPressed: f, pressProps: g } = Q({ onPress: n, onLongPress: a, disabled: r }), { density: v } = na(), N = [
    "mds-icon-button",
    (i ?? v) === "large" ? "mds-icon-button--large" : "",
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
        ref: p,
        id: d,
        style: m,
        "data-ds-check": "icon-button",
        ...g,
        ...h,
        type: "button",
        className: N,
        "aria-label": e,
        disabled: r,
        children: [
          s === "secondary" || s === "primary" ? /* @__PURE__ */ t("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
          u
        ]
      }
    )
  );
}
const Sh = [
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
  leading: m,
  trailing: p,
  onPress: u,
  onLongPress: h,
  disabled: f = !1,
  className: g,
  id: v,
  style: k,
  ref: N,
  children: w,
  ...b
}) {
  const x = o === "sending", P = s || x, { isPressed: A, pressProps: H } = Q({
    onPress: u,
    onLongPress: h,
    disabled: f || P
  }), M = ur(P), y = o === "saved", S = B(d);
  X(() => {
    S.current = d;
  }, [d]);
  const C = B({ timer: null, fired: !0 });
  X(() => {
    if (!y || C.current.timer !== null && !C.current.fired) return;
    const R = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, $ = R ? Te.motion["save-hold-reduced"] : Te.motion["save-hold"], _ = R ? $ : Te.motion["check-draw"] + $, G = { timer: null, fired: !1 };
    G.timer = window.setTimeout(() => {
      G.fired = !0, C.current = { timer: null, fired: !0 }, S.current?.();
    }, _), C.current = G;
  }, [y]), X(() => {
    o === "failed" && C.current.timer !== null && !C.current.fired && (window.clearTimeout(C.current.timer), C.current = { timer: null, fired: !0 });
  }, [o]);
  const Z = na().density, V = i ?? Z, T = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    V === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    A ? "mds-button--pressed" : "",
    x ? "mds-button--saving" : "",
    y ? "mds-button--saved" : "",
    g
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) is
       the single activation path for that instance and must win over the
       hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ c(
      "button",
      {
        ref: N,
        id: v,
        style: k,
        "data-ds-check": "button",
        ...H,
        ...b,
        type: "button",
        className: T,
        disabled: f,
        "aria-busy": P || void 0,
        children: [
          M && !x ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : m ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: m }) : null,
          /* @__PURE__ */ t("span", { className: "mds-button-label", children: w }),
          p ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: p }) : null,
          x && M ? (
            /* ح24: the spinner replaces the LABEL — the label keeps its box
                (hidden) so the width never moves (criterion 1). */
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
          ) : null,
          y ? (
            /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
                revealed by the check-draw clip — left to right, never
                mirrored; reduced motion lands it complete. The polite
                announcement rides sr.saved. */
            /* @__PURE__ */ c(ee, { children: [
              /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20, className: "mds-button-check" }) }),
              /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: l("sr.saved") })
            ] })
          ) : null
        ]
      }
    )
  );
}
const Ph = [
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
], da = /* @__PURE__ */ new Set();
function Sd(e) {
  da.add(e);
}
function Pd(e) {
  da.delete(e);
}
function Md() {
  return da.size;
}
const Bt = /* @__PURE__ */ new Set(), Pr = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Pr.seen = !0;
  },
  !0
);
const rn = { until: 0 }, Hd = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    rn.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > rn.until || (rn.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function Ce({
  label: e,
  accessibilityLabel: n,
  variant: a = "detail",
  size: r = "auto",
  children: i,
  pages: s,
  onPageChange: o,
  header: d,
  headerActions: m,
  hideClose: p = !1,
  onDismiss: u,
  onClosed: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...N
}) {
  const w = r === "full", b = B(null), x = B(null), [P, A] = j(0), [H, M] = j(!1), [y, S] = j(!1), [C, Z] = j(!1), V = B(0), T = B(0), R = B(0), $ = B(null), _ = B(null), G = B(null), {
    onPointerDownCapture: L,
    onPointerUpCapture: I,
    ...Y
  } = N, O = B(u);
  X(() => {
    O.current = u;
  }, [u]);
  const K = B(h);
  X(() => {
    K.current = h;
  }, [h]);
  const ie = he(() => {
    $.current?.focus?.(), O.current(), K.current?.();
  }, []), ge = he(() => {
    w && ($.current = document.activeElement ?? null);
  }, [w]), [ce] = j(() => /* @__PURE__ */ Symbol("sheet")), [re] = j(() => (Bt.add(ce), Bt.size >= 2 || Md() > 0 ? 2 : 1));
  X(
    () => (Bt.add(ce), () => {
      Bt.delete(ce);
    }),
    [ce]
  );
  const be = () => {
    const F = b.current?.querySelector(".mds-sheet-panel");
    return F ? F.getBoundingClientRect().height * Le("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [ke, Ae] = j(0), Be = B(0), ue = s !== void 0 && s.length > 0;
  X(() => {
    Be.current = ke, o?.(ke);
  }, [ke, o]);
  const W = he(() => {
    if (y) return;
    w || ($.current = document.activeElement ?? null), S(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (ae) => setTimeout(() => ae(performance.now()), 0))(() => {
      const ae = b.current?.querySelector(".mds-sheet-panel");
      if (!ae) {
        ie();
        return;
      }
      const me = getComputedStyle(ae).transitionDuration, se = me && me !== "0s" && me !== "";
      if (ae.style.transform = "translateY(100%)", !se) {
        ie();
        return;
      }
      const Me = String(me).split(",");
      let De = 0;
      for (const it of Me) {
        const ut = parseFloat(it);
        Number.isNaN(ut) || (De = Math.max(De, it.includes("ms") ? ut : ut * 1e3));
      }
      let et = !1;
      const qe = () => {
        et || (et = !0, ae.removeEventListener("transitionend", ze), clearTimeout(We), ie());
      }, ze = (it) => {
        it.target === ae && qe();
      }, We = setTimeout(qe, Math.ceil(De * 1.25) + 40);
      ae.addEventListener("transitionend", ze);
    });
  }, [y, ie, w]), fe = he(() => {
    if (ue && Be.current > 0) {
      Ae((F) => Math.max(0, F - 1));
      return;
    }
    W();
  }, [ue, W]), de = B(() => {
  });
  X(() => {
    de.current = fe;
  }, [fe]);
  const le = (F) => {
    if (!H) return;
    const ae = performance.now(), me = ae - R.current;
    me > 0 && (V.current = (F.clientY - T.current) / me), T.current = F.clientY, R.current = ae, A(Math.max(0, F.clientY - E.current));
  }, E = B(0), te = (F) => {
    const ae = F.target, me = b.current?.querySelector(".mds-sheet-body");
    if (!(me?.contains(ae) && me && me.scrollTop > 0)) {
      if (y) {
        const Me = b.current?.querySelector(".mds-sheet-panel");
        Me && (Me.style.transform = P ? `translateY(${P}px)` : ""), S(!1);
      }
      V.current = 0, T.current = F.clientY, R.current = performance.now(), M(!0), F.currentTarget.setPointerCapture?.(F.pointerId);
    }
  }, oe = () => {
    if (!H) return;
    M(!1);
    const F = P > be(), ae = V.current > Le("motion.gesture.sheet-dismiss-velocity");
    F || ae ? fe() : A(0);
  };
  X(() => {
    const F = (ae) => {
      if (ae.key !== "Escape") return;
      let me = null;
      for (const se of Bt) me = se;
      me === ce && fe();
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [fe, ce]), X(() => {
    if (!w) return;
    const F = b.current?.querySelector(".mds-sheet-body");
    if (!F) return;
    const ae = () => Z(F.scrollTop > 0);
    return F.addEventListener("scroll", ae, { passive: !0 }), () => F.removeEventListener("scroll", ae);
  }, [w]), X(() => {
    if (!w) return;
    ge();
    const F = typeof requestAnimationFrame == "function" ? (se) => requestAnimationFrame(() => se()) : (se) => setTimeout(se, 0), ae = typeof cancelAnimationFrame == "function" ? (se) => cancelAnimationFrame(se) : (se) => clearTimeout(se), me = F(() => G.current?.focus());
    return () => ae(me);
  }, []), X(() => {
    if (!w) return;
    const F = b.current;
    if (!F || typeof window > "u" || typeof document > "u" || getComputedStyle(F).position !== "fixed") return;
    const ae = [];
    let me = F.parentElement;
    for (; me; ) {
      for (const se of Array.from(me.parentElement?.children ?? []))
        se !== me && se instanceof HTMLElement && !se.contains(F) && (se.setAttribute("inert", ""), ae.push(se));
      me = me.parentElement;
    }
    return () => {
      for (const se of ae) se.removeAttribute("inert");
    };
  }, []);
  const q = B(null), D = B(0), U = B(0);
  X(() => {
    if (D.current = performance.now(), typeof document > "u") return;
    const F = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", ae = parseFloat(F);
    U.current = Number.isNaN(ae) ? 0 : F.includes("ms") ? ae : ae * 1e3;
  }, []);
  const J = [
    "mds-sheet",
    a === "form" ? "mds-sheet--form" : "",
    a === "full" ? "mds-sheet--full" : "",
    w ? "mds-sheet--size-full" : "",
    re === 2 ? "mds-sheet--stacked" : "",
    H ? "mds-sheet--dragging" : "",
    y ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (F) => {
        b.current = F, F && (F.close = () => de.current()), typeof k == "function" ? k(F) : k && (k.current = F);
      },
      id: g,
      style: v,
      className: J,
      "data-ds-sheet-level": String(re),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": ue ? s[ke].title : n ?? e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (F) => {
        _.current = G.current?.contains(F.target) ? F.pointerId : null, L?.(F);
      },
      onPointerUpCapture: (F) => {
        _.current === F.pointerId && (rn.until = performance.now() + Hd), _.current = null, I?.(F);
      },
      ...Y,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (F) => {
              q.current = F.pointerId;
            },
            onPointerUp: (F) => {
              q.current === F.pointerId && (q.current = null, !(performance.now() - D.current < U.current) && fe());
            },
            onPointerCancel: () => {
              q.current = null;
            },
            onClick: () => {
              Pr.seen || performance.now() - D.current < U.current || fe();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: G,
            className: "mds-sheet-panel",
            tabIndex: -1,
            style: P ? { transform: `translateY(${P}px)` } : void 0,
            children: [
              w ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: C ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(Ne, { variant: "text", className: "mds-sheet-back", onPress: fe, children: [
                    /* @__PURE__ */ t(Pt, {}),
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
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (F) => {
                      E.current = F.clientY - P, te(F);
                    },
                    onPointerMove: le,
                    onPointerUp: oe,
                    onPointerCancel: oe,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ c("header", { className: "mds-sheet-header", children: [
                        ue && ke > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ c(
                            Ne,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: fe,
                              children: [
                                /* @__PURE__ */ t(Pt, {}),
                                l("a.back")
                              ]
                            }
                          )
                        ) : null,
                        d !== void 0 ? d : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: ue ? s[ke].title : e })
                      ] })
                    ]
                  }
                ),
                p ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Pe, { label: l("sheet.close"), onPress: fe, children: /* @__PURE__ */ t(Mt, {}) }) }),
                m ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: m }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: ue ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(ke),
                  children: s.map((F, ae) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        ae === ke ? "mds-sheet-page--current" : "",
                        ae < ke ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(ae - ke) },
                      "aria-label": F.title,
                      "aria-hidden": ae === ke ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: F.content
                    },
                    F.title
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
const Mh = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Cd = Le("motion.response-max-ms");
function Mr({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: o = !1,
  unit: d,
  disabled: m = !1,
  className: p,
  id: u,
  style: h,
  ref: f,
  ...g
}) {
  const v = r ?? (o ? 1 : 0), k = n ?? v, N = m || (o ? k - 1 < v : k <= v), w = m || i !== void 0 && k >= i, b = () => String(o ? parseFloat(k.toFixed(3)) : k), [x, P] = j(!1), [A, H] = j(null), M = (L) => {
    const I = A ?? String(parseFloat(k.toFixed(3)));
    let Y;
    if (L === "backspace")
      Y = I.slice(0, -1);
    else {
      Y = I + L;
      const K = Y.split(".");
      if (K.length > 2 || K[1] !== void 0 && K[1].length > 3) return;
    }
    H(Y);
    const O = Number.parseFloat(Y);
    Number.isFinite(O) && (O < v || i !== void 0 && O > i || a?.(parseFloat(O.toFixed(3))));
  }, [y, S] = j(null), C = y ?? String(k), Z = B(null), V = B(() => {
  }), T = B(n), R = he(() => {
    Z.current !== null && (clearInterval(Z.current), Z.current = null);
  }, []), $ = he(
    (L) => {
      S(null);
      const I = T.current ?? v, Y = o ? I + L : I + L * s;
      Y < v || i !== void 0 && Y > i || a?.(Number.isInteger(Y) ? Y : Number(Y.toFixed(3)));
    },
    [v, i, s, a, o]
  );
  X(() => {
    V.current = $, T.current = n;
  });
  const _ = he((L) => {
    R(), V.current(L), Z.current = setInterval(() => V.current(L), Cd);
  }, [R]);
  X(() => R, [R]);
  const G = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", p].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: h,
      className: G,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": k,
      "data-ds-check": "quantity-stepper",
      ...g,
      children: [
        /* @__PURE__ */ t(
          Aa,
          {
            icon: /* @__PURE__ */ t(Fs, { size: 20 }),
            name: l("quantity.decrease"),
            disabled: N,
            step: () => $(-1),
            startRepeat: () => _(-1),
            stopRepeat: R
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
                disabled: m,
                "aria-label": d ? `${e} ${b()} ${d}` : `${e} ${b()}`,
                "data-ds-check": "quantity-value",
                onClick: () => P(!0),
                children: b()
              }
            ),
            d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: C,
              disabled: m,
              onFocus: () => S(String(k)),
              onChange: (L) => {
                const I = L.currentTarget.value;
                S(I);
                const Y = Number.parseInt(I, 10);
                Number.isFinite(Y) && Y >= v && (i === void 0 || Y <= i) && a?.(Y);
              },
              onBlur: () => {
                const L = Number.parseInt(y ?? "", 10), I = Number.isFinite(L) ? Math.min(Math.max(L, v), i ?? Number.MAX_SAFE_INTEGER) : k, Y = Math.round(I / s) * s, O = Math.min(Math.max(Y, v), i ?? Number.MAX_SAFE_INTEGER);
                O !== k && a?.(O), S(null);
              }
            }
          ),
          d ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
        ] }),
        /* @__PURE__ */ t(
          Aa,
          {
            icon: /* @__PURE__ */ t(dn, { size: 20 }),
            name: l("quantity.increase"),
            disabled: w,
            step: () => $(1),
            startRepeat: () => _(1),
            stopRepeat: R
          }
        ),
        o && x ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            Ce,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                P(!1), H(null);
              },
              children: /* @__PURE__ */ t(
                Sr,
                {
                  value: A ?? String(parseFloat(k.toFixed(3))),
                  onChange: M,
                  onLongPress: () => {
                    H(null), a?.(v);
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
function Aa({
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
  }), m = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: m,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (p) => {
        (p.key === " " || p.key === "Enter") && !p.repeat && (p.preventDefault(), i());
      },
      onKeyUp: (p) => {
        (p.key === " " || p.key === "Enter") && s();
      },
      ...d,
      onPointerUp: (p) => {
        s(), d.onPointerUp(p);
      },
      onPointerCancel: (p) => {
        s(), d.onPointerCancel(p);
      },
      children: e
    }
  );
}
const Hh = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Bd = {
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
function at(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > ca(i, r)))
    return { year: i, month: r, day: a };
}
function ca(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function je(e) {
  return `${Wn(e.day)}/${Wn(e.month)}/${e.year}`;
}
function Ve(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function ft(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function Qe(e) {
  const n = at(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Wn(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Td(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Hr(e, n) {
  const a = (Td(e) - n + 7) % 7;
  return ft(Ve(e) - a);
}
function Cr(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function jd(e) {
  return { year: e.year, month: e.month, day: ca(e.year, e.month) };
}
function wn(e, n) {
  const a = at(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: je(Hr(a, n)) };
  if (e.size === "month")
    return { ...e, start: je(Cr(a)) };
  if (e.size === "custom") {
    const r = at(e.end ?? e.start) ?? a, [i, s] = Ve(a) <= Ve(r) ? [a, r] : [r, a];
    return { size: "custom", start: je(i), end: je(s) };
  }
  return { ...e, start: je(a) };
}
function cn(e) {
  const n = at(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? ft(Ve(n) + 6) : e.size === "month" ? jd(n) : at(e.end ?? e.start) ?? n : Ft();
}
function Sn(e, n, a) {
  const r = wn(e, n), i = at(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: je(o) };
  }
  if (r.size === "week")
    return { size: "week", start: je(ft(Ve(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Ve(cn(r)) - Ve(i) + 1, o = a * s;
    return {
      size: "custom",
      start: je(ft(Ve(i) + o)),
      end: je(ft(Ve(cn(r)) + o))
    };
  }
  return { size: "day", start: je(ft(Ve(i) + a)) };
}
function Zd(e, n, a) {
  return e === "month" ? { size: "month", start: je(Cr(a)) } : e === "week" ? { size: "week", start: je(Hr(a, n)) } : { size: "day", start: je(a) };
}
function Ld(e, n) {
  return Qe(e.start) === Qe(n.start) && e.size === n.size;
}
function Ft() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function mn(e) {
  return l(Bd[e]);
}
function un(e) {
  return `${e.day} ${mn(e.month)}`;
}
function Br(e, n, a = Ft()) {
  const r = wn(e, n), i = at(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = cn(r);
  return r.size === "month" ? {
    text: `${Wn(i.month)}/${i.year}`,
    spoken: `${mn(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${je(i)} – ${je(s)}`,
    spoken: `${un(i)} ${l("period.spokenTo")} ${Sa(s, i)}`
  } : r.size === "custom" ? {
    text: `${je(i)} – ${je(s)}`,
    spoken: `${un(i)} ${l("period.spokenTo")} ${Sa(s, i)}`
  } : {
    text: Ve(i) === Ve(a) ? l("dateWord.today") : je(i),
    spoken: `${i.day} ${mn(i.month)} ${i.year}`
  };
}
function Sa(e, n) {
  return e.year !== n.year ? `${un(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${un(e)} ${e.year}` : `${e.day} ${mn(e.month)} ${e.year}`;
}
const Un = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Tr = {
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
function Pa(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: e.count ?? 1, attention: e.attention === !0 };
}
function jr({
  month: e,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  cellShape: d = "circle",
  today: m,
  collapsible: p = !1,
  collapsed: u,
  onCollapsedChange: h,
  collapseProgress: f,
  foldRef: g,
  onToggle: v,
  onChange: k,
  className: N,
  id: w,
  style: b,
  ref: x,
  ...P
}) {
  const A = Oe(() => {
    if (m !== void 0) {
      const E = /^(\d{4})-(\d{2})-(\d{2})$/.exec(m);
      if (E) return { year: +E[1], month: +E[2], day: +E[3] };
    }
    return Ft();
  }, [m]), H = Oe(() => {
    const E = e.split("/");
    if (E.length === 2) {
      const te = Number.parseInt(E[1], 10), oe = Number.parseInt(E[0], 10);
      if (Number.isFinite(te) && Number.isFinite(oe) && oe >= 1 && oe <= 12)
        return { year: te, month: oe };
    }
    return { year: A.year, month: A.month };
  }, [e, A.year, A.month]), M = Oe(
    () => Ed(H.year, H.month, s),
    [H.year, H.month, s]
  ), y = o === "single" && typeof n == "string" ? n : void 0, S = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [C, Z] = j(!1), V = u ?? C, T = (E) => {
    u === void 0 && Z(E), h?.(E);
  }, R = f === void 0 ? void 0 : Math.min(1, Math.max(0, f)), $ = R !== void 0 && R > 0 && R < 1, _ = R !== void 0 ? R >= 1 : V, G = y ?? S?.start ?? void 0, L = Oe(() => {
    const E = G ?? je(A);
    return M.findIndex((te) => te.some((oe) => oe.date === E));
  }, [M, G, A]), I = d === "tile", Y = B(null), O = B(0), K = B(0), ie = B(null);
  X(() => {
    if (!I) return;
    const E = Y.current;
    if (!E) return;
    const te = () => {
      const q = E.querySelector(".mds-month-week");
      if (!q) return;
      const D = q.offsetHeight;
      D !== O.current && (O.current = D, ie.current?.(K.current));
    };
    if (te(), typeof ResizeObserver > "u") return;
    const oe = new ResizeObserver(te);
    return oe.observe(E), () => oe.disconnect();
  }, [I, M.length]);
  const ge = () => Math.max(0, M.length - 1) * O.current, ce = (E) => {
    const te = Y.current;
    if (!te) return;
    const oe = ge(), q = Math.max(0, Math.min(E, oe));
    K.current = q;
    const D = oe > 0 ? q / oe : 0, U = D >= 0.99, J = D * Math.max(0, L) * O.current;
    te.style.setProperty("--mds-month-clip", `${Math.round(q * 100) / 100}px`), te.style.setProperty("--mds-month-p", String(Math.round(D * 1e4) / 1e4)), te.style.setProperty("--mds-month-shift", `${-Math.round(J * 100) / 100}px`), te.style.setProperty("--mds-month-handle-shift", `${-Math.round(q * 100) / 100}px`), U ? te.setAttribute("data-fold-week", "1") : te.removeAttribute("data-fold-week");
    const F = te.querySelector(".mds-month-collapse");
    F && (F.setAttribute("aria-expanded", String(!U)), F.setAttribute("aria-label", l(U ? "month.expandToMonth" : "month.collapseToWeek")));
  };
  He(() => {
    ie.current = ce;
  }), He(() => {
    I && ce(K.current);
  }, [I, M.length, L]);
  const re = Oe(() => ({
    setFold: (E) => ce(E),
    foldDistance: ge,
    isFolded: () => Y.current?.hasAttribute("data-fold-week") === !0,
    root: () => Y.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [M.length, L]);
  Gr(g, () => re, [re]);
  const be = $ ? L >= 0 ? L : 0 : -1, ke = $ ? Math.max(be, M.length - 1 - be) : 0, Ae = (E) => {
    if (!$ || E === be) return 0;
    const te = ke - Math.abs(E - be);
    return Math.min(1, Math.max(0, (R ?? 0) * ke - te));
  }, Be = (E) => String(Math.round(E * 1e6) / 1e6), ue = M.flat().find((E) => E.month === H.month)?.date, W = [
    "mds-month-grid",
    `mds-month-grid--${o}`,
    `mds-month-grid--${d}`,
    p ? "mds-month-grid--collapsible" : "",
    _ ? "mds-month-grid--collapsed" : "",
    $ ? "mds-month-grid--collapsing" : "",
    N
  ].filter(Boolean).join(" "), fe = l("month.srGrid", { month: l(Tr[H.month]), year: H.year }), de = $ ? { ...b, "--mds-month-progress": Be(R ?? 0) } : b, le = (E) => {
    if (o === "single") {
      k?.(E.date);
      return;
    }
    if (o === "range") {
      if (S === void 0 || S.start === void 0 || S.end !== void 0) {
        k?.({ start: E.date });
        return;
      }
      if (Qe(E.date) <= Qe(S.start)) {
        k?.({ start: E.date });
        return;
      }
      k?.({ start: S.start, end: E.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (E) => {
        Y.current = E, typeof x == "function" ? x(E) : x && (x.current = E);
      },
      id: w,
      style: de,
      className: W,
      role: "grid",
      "aria-label": fe,
      "data-month": `${String(H.month).padStart(2, "0")}/${H.year}`,
      "data-collapse-progress": R !== void 0 ? Be(R) : void 0,
      onKeyDown: o === "view" ? void 0 : (E) => _d(E),
      "data-ds-check": "month-grid",
      ...P,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: Un.map((E, te) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: l(Un[(te + s) % 7]) }, te)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-month-body", I ? "mds-month-body--fold" : ""].filter(Boolean).join(" "),
            ..._ ? { "data-collapsed-week": L } : {},
            children: (_ ? [M[L >= 0 ? L : 0]] : M).map(
              (E, te) => {
                const oe = $ ? Ae(te) : 0, q = [
                  "mds-month-week",
                  _ ? "mds-month-week--collapsed" : "",
                  $ && te === be ? "mds-month-week--anchor" : "",
                  $ && oe >= 1 ? "mds-month-week--folded" : "",
                  $ && oe > 0 && oe < 1 ? "mds-month-week--folding" : ""
                ].filter(Boolean).join(" "), D = $ && oe > 0 && oe < 1 ? { "--mds-month-fold": Be(oe) } : _ && te === 0 && L > 0 ? { transform: "translateY(0)" } : void 0;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: q,
                    role: "row",
                    style: D,
                    children: E.map((U, J) => {
                      const F = U.month !== H.month;
                      if (F && (!I || te !== L))
                        return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, J);
                      const ae = U.date === ue;
                      return /* @__PURE__ */ t(
                        Rd,
                        {
                          day: U,
                          selected: y === U.date,
                          rangeStart: S?.start === U.date,
                          rangeEnd: S?.end === U.date,
                          inRange: S?.start !== void 0 && S?.end !== void 0 && Qe(S.start) <= Qe(U.date) && Qe(U.date) <= Qe(S.end),
                          count: Pa(a?.[U.date]).count,
                          attention: Pa(a?.[U.date]).attention,
                          cellShape: d,
                          adjacent: I && F,
                          collapsed: _,
                          disabled: r !== void 0 && Qe(U.date) < Qe(r) || i !== void 0 && Qe(U.date) > Qe(i),
                          focusable: ae,
                          mode: o,
                          isToday: Ve(U) === Ve(A),
                          onPick: le
                        },
                        U.date
                      );
                    })
                  },
                  te
                );
              }
            )
          }
        ),
        I ? /* @__PURE__ */ t($d, { onPress: () => v?.() }) : p ? /* @__PURE__ */ t(Vd, { collapsed: V, onToggle: () => T(!V) }) : null
      ]
    }
  );
}
function $d({ onPress: e }) {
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
function Vd({ collapsed: e, onToggle: n }) {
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
function Rd({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: o,
  cellShape: d,
  adjacent: m,
  collapsed: p,
  disabled: u,
  focusable: h,
  mode: f,
  isToday: g,
  onPick: v
}) {
  const k = f !== "view" && !u, { isPressed: N, pressProps: w } = Q({
    onPress: () => v(e),
    disabled: !k
  }), b = d === "square", x = d === "plain", P = d === "tile", A = b ? 1 : P ? s > 0 ? 1 : 0 : s, H = Id(e, g, s, o, b, n, P), M = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--adjacent" : "",
    p ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    N ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), y = x && A < 1 ? null : /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-month-dots",
        A >= 1 ? "" : "mds-month-dots--empty",
        (b || P) && o ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        A >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), S = P ? /* @__PURE__ */ c("span", { className: "mds-month-tile", children: [
    /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }),
    y
  ] }) : b ? /* @__PURE__ */ c("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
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
    y
  ] }) : x ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    S,
    b || P ? null : y
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: M,
      "aria-label": H,
      disabled: u,
      tabIndex: h ? 0 : -1,
      "data-day": e.date,
      ...k ? w : {},
      children: [
        S,
        b || P ? null : y
      ]
    }
  ) });
}
function Ed(e, n, a) {
  const r = ca(e, n), i = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = Date.UTC(e, n - 1, 1 - i), o = Math.ceil((i + r) / 7) * 7, d = [];
  for (let m = 0; m < o; m += 7)
    d.push(
      Array.from({ length: 7 }, (p, u) => {
        const h = new Date(s + (m + u) * 864e5), f = { year: h.getUTCFullYear(), month: h.getUTCMonth() + 1, day: h.getUTCDate() };
        return { ...f, date: je(f) };
      })
    );
  return d;
}
function Id(e, n, a, r = !1, i = !1, s = !1, o = !1) {
  let d = l("month.srCell", {
    day: e.day,
    month: l(Tr[e.month]),
    weekday: l(Un[Dd(e)])
  });
  return n && (d = l("month.srCellToday", { name: d, today: l("dateWord.today") })), o ? (s && (d = l("month.srCellSelected", { name: d })), a > 0 && (d = l("month.srCellCount", { name: d, counted: St(a, Lt.dayOrders) })), r && (d = l("month.srCellAttention", { name: d })), d) : i && r ? l("month.srCellAttention", { name: d }) : (a > 0 && (d = l("month.srCellCount", { name: d, counted: St(a, Lt.dayItems) })), d);
}
function Dd(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function _d(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Od(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = je(ft(Ve(a) + r)), s = e.currentTarget, o = s.querySelector(`button[data-day="${i}"]`);
  o && !o.disabled && Fd(o, s) && o.focus();
}
function Fd(e, n) {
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
function Od(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const Ch = [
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
], qd = 90, Ma = 10, zd = 48, Wd = 2, Ud = 0.99;
function Ha(e, n) {
  if (typeof document > "u") return n;
  const a = getComputedStyle(document.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(a);
  return Number.isFinite(r) ? r : n;
}
function Ca(e, n) {
  const a = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(e);
  if (!a) return n;
  const [, r, i, s, o] = a, d = Number.parseFloat(r ?? "0"), m = Number.parseFloat(i ?? "0"), p = Number.parseFloat(s ?? "1"), u = Number.parseFloat(o ?? "1");
  let h = 0, f = 1;
  for (let v = 0; v < 24; v += 1) {
    const k = (h + f) / 2;
    3 * k * (1 - k) * (1 - k) * d + 3 * k * k * (1 - k) * p + k * k * k < n ? h = k : f = k;
  }
  const g = (h + f) / 2;
  return 3 * g * (1 - g) * (1 - g) * m + 3 * g * g * (1 - g) * u + g * g * g;
}
function Ba() {
  return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Yd(e, n) {
  const a = e.current;
  if (!a) return !1;
  const r = a.foldDistance(), i = n(), s = Math.max(0, Math.min(i, r));
  return a.setFold(s), r > 0 && s / r >= Ud;
}
function Gd(e) {
  const n = e.current;
  return n ? n.isFolded() ? 0 : n.foldDistance() : null;
}
function Xd(e, n) {
  const a = e.current;
  return a ? n === "week" ? a.foldDistance() : 0 : null;
}
function Bh(e) {
  const { grid: n, onMonthStep: a, onWeekStep: r, scroller: i } = e, [s, o] = j(!1), d = he(() => i ? (i() ?? { scrollTop: 0 }).scrollTop : (document.scrollingElement ?? document.documentElement).scrollTop, [i]), m = he((y) => {
    if (i) {
      const C = i();
      C && (C.scrollTop = y);
      return;
    }
    const S = document.scrollingElement;
    S ? S.scrollTop = y : document.documentElement.scrollTop = y;
  }, [i]), p = B(1), u = B(0), h = B(!1), f = B(null), g = B(null), v = B(null), k = B(null), N = he(() => {
    const y = Yd(n, d);
    o((S) => S === y ? S : y);
  }, [n, d]), w = he(() => {
    const y = n.current;
    if (!y || h.current) return;
    const S = y.foldDistance(), C = d();
    if (C <= 0 || C >= S) return;
    const Z = p.current > 0 ? S : 0;
    if (Ba()) {
      m(Z);
      return;
    }
    const V = Ha("--mds-motion-duration-lg", 360), T = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", R = C, $ = performance.now();
    k.current?.();
    const _ = (G) => {
      const L = Math.min(1, (G - $) / V), I = Ca(T, L);
      m(R + (Z - R) * I), L < 1 ? v.current = requestAnimationFrame(_) : k.current = null;
    };
    k.current = () => {
      v.current !== null && cancelAnimationFrame(v.current), v.current = null, k.current = null;
    }, v.current = requestAnimationFrame(_);
  }, [n, d, m]), b = he(() => {
    k.current?.(), k.current = null;
  }, []), x = he(() => {
    f.current !== null && window.clearTimeout(f.current), f.current = window.setTimeout(() => {
      f.current = null, w();
    }, qd);
  }, [w]);
  X(() => {
    const y = i?.() ?? window, S = () => {
      const C = d();
      C !== u.current && (p.current = C > u.current ? 1 : -1, u.current = C), g.current === null && (g.current = requestAnimationFrame(() => {
        g.current = null, N();
      })), x();
    };
    return y.addEventListener("scroll", S, { passive: !0 }), g.current = requestAnimationFrame(() => {
      g.current = null, N();
    }), () => {
      y.removeEventListener("scroll", S), g.current !== null && cancelAnimationFrame(g.current), f.current !== null && window.clearTimeout(f.current), b();
    };
  }, [N, x, d, b, i]), X(() => {
    const y = () => {
      h.current = !0, b(), f.current !== null && window.clearTimeout(f.current);
    }, S = () => {
      h.current = !1, x();
    };
    window.addEventListener("touchstart", y, { passive: !0 }), window.addEventListener("touchend", S, { passive: !0 }), window.addEventListener("touchcancel", S, { passive: !0 });
    const C = () => b();
    return window.addEventListener("wheel", C, { passive: !0 }), () => {
      window.removeEventListener("touchstart", y), window.removeEventListener("touchend", S), window.removeEventListener("touchcancel", S), window.removeEventListener("wheel", C);
    };
  }, [b, x]);
  const P = B(null);
  X(() => {
    const y = n.current?.root() ?? null, S = y !== P.current;
    if (P.current = y, S && y && N(), !y) return;
    let C = null, Z = null;
    const V = ($) => {
      const _ = $.touches[0];
      _ && (C = { x: _.clientX, y: _.clientY }, Z = null);
    }, T = ($) => {
      if (!C || Z) return;
      const _ = $.touches[0];
      if (!_) return;
      const G = Math.abs(_.clientX - C.x), L = Math.abs(_.clientY - C.y);
      G < Ma && L < Ma || (Z = L > G ? "v" : "h");
    }, R = ($) => {
      const _ = C;
      C = null;
      const G = Z;
      if (Z = null, !_ || G !== "h") return;
      const L = $.changedTouches[0];
      if (!L) return;
      const I = L.clientX - _.x, Y = Math.abs(L.clientY - _.y);
      if (Math.abs(I) < zd || Math.abs(I) <= Wd * Y) return;
      const O = I > 0 ? 1 : -1;
      n.current?.isFolded() ? r?.(O) : a?.(O);
    };
    return y.addEventListener("touchstart", V, { passive: !0 }), y.addEventListener("touchmove", T, { passive: !0 }), y.addEventListener("touchend", R, { passive: !0 }), () => {
      y.removeEventListener("touchstart", V), y.removeEventListener("touchmove", T), y.removeEventListener("touchend", R);
    };
  });
  const A = he((y) => {
    if (Ba()) {
      m(y), N();
      return;
    }
    b();
    const S = Ha("--mds-motion-duration-lg", 360), C = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", Z = d(), V = performance.now(), T = (R) => {
      const $ = Math.min(1, (R - V) / S), _ = Ca(C, $);
      m(Z + (y - Z) * _), $ < 1 ? v.current = requestAnimationFrame(T) : k.current = null;
    };
    k.current = () => {
      v.current !== null && cancelAnimationFrame(v.current), v.current = null, k.current = null;
    }, v.current = requestAnimationFrame(T);
  }, [d, m, b, N]), H = he(() => {
    const y = Gd(n);
    y !== null && A(y);
  }, [n, A]), M = he((y, S = "auto") => {
    const C = Xd(n, y);
    if (C !== null) {
      if (S === "animated") {
        A(C);
        return;
      }
      b(), m(C), N();
    }
  }, [n, m, N, b, A]);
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
  caption: m,
  onRetry: p,
  leadingContent: u,
  leading: h = !0,
  trailing: f,
  className: g,
  id: v,
  style: k,
  ref: N,
  ...w
}) {
  const b = mr(), x = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, P = ["mds-action-bar", h ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: N,
      id: v,
      style: { ...x, ...k },
      className: P,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...w,
      children: [
        u ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: u }) : null,
        m ? p ? /* @__PURE__ */ t(Ne, { variant: "text", onPress: p, className: "mds-action-bar-secondary", children: m }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: m })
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
const Th = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function ma({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  let u = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), u = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...p,
      children: u.map((h) => /* @__PURE__ */ t(
        Kd,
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
function Kd({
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
const jh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Zr = ["day", "week", "month"];
function Qd({
  value: e,
  items: n = Zr,
  max: a,
  weekStart: r = 0,
  today: i,
  hideJump: s = !1,
  weekArrows: o,
  trailing: d,
  placement: m = "inline",
  cardTitle: p,
  cardSubtitle: u,
  onChange: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...N
}) {
  const [w, b] = j(!1), x = wn(e, r), P = Oe(() => {
    if (i !== void 0) {
      const T = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (T) return { year: +T[1], month: +T[2], day: +T[3] };
    }
    return Ft();
  }, [i]), A = Br(x, r, P), H = Sn(x, r, 1), M = at(a), y = (() => {
    if (!o || M === void 0) return !1;
    const T = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.from);
    return T ? Ve({ year: Number.parseInt(T[1] ?? "0", 10), month: Number.parseInt(T[2] ?? "0", 10), day: Number.parseInt(T[3] ?? "0", 10) }) + 7 > Ve(M) : !1;
  })(), S = o ? y : M !== void 0 && Ve(cn(H)) > Ve(M), C = x.size === "day" || x.size === "week" || x.size === "month" ? Zd(x.size, r, P) : void 0, Z = m === "inline" && !s && C !== void 0 && !Ld(x, C), V = ["mds-period-switcher", m === "card" ? "mds-period-switcher--card" : "", f].filter(Boolean).join(" ");
  return m === "card" ? /* @__PURE__ */ c("div", { ref: k, id: g, style: v, className: V, "data-size": x.size, "data-ds-check": "period-switcher", ...N, children: [
    /* @__PURE__ */ c("div", { className: "mds-period-card-head", children: [
      p !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-title mds-type-title-card mds-truncate", children: p }, p) : null,
      u !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-sub mds-type-label mds-truncate", children: pe({ text: u }) }, u) : null
    ] }),
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekPrev" : Wt(x.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : h?.(Sn(x, r, -1));
        },
        children: /* @__PURE__ */ t(Pt, {})
      }
    ),
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekNext" : Wt(x.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : h?.(H);
        },
        disabled: S,
        children: /* @__PURE__ */ t(Je, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken })
  ] }) : /* @__PURE__ */ c("div", { ref: k, id: g, style: v, className: V, "data-size": x.size, "data-ds-check": "period-switcher", ...N, children: [
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekPrev" : Wt(x.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : h?.(Sn(x, r, -1));
        },
        children: /* @__PURE__ */ t(Pt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(ec, { text: A.text }) : /* @__PURE__ */ t(
      Jd,
      {
        name: l("period.srName", { spoken: A.spoken }),
        text: A.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      Pe,
      {
        label: l(o ? "period.srWeekNext" : Wt(x.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : h?.(H);
        },
        disabled: S,
        children: /* @__PURE__ */ t(Je, { size: 24 })
      }
    ),
    Z && C ? /* @__PURE__ */ t(
      Ne,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => h?.(C),
        children: l(rc(x.size))
      }
    ) : null,
    d,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken }),
    w && n.length > 1 ? /* @__PURE__ */ t(
      tc,
      {
        value: x,
        items: n,
        weekStart: r,
        onResize: (T) => {
          h?.(T), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Jd({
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
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: pe({ text: n }) }, n),
    /* @__PURE__ */ t(ot, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function ec({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: pe({ text: e }) }, e) });
}
function tc({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, o] = j(!1), d = Zr.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: l(ac(m))
  }));
  return /* @__PURE__ */ c(Ce, { label: l("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      ma,
      {
        label: l("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r(wn({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(nc, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ t(st, { label: l("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function nc({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = Q({ onPress: n }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: i, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: l("period.custom") }) });
}
function ac(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function Wt(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function rc(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Zh = [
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
function Lr({ label: e, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [o, d] = j(() => {
    const p = at(n) ?? Ft();
    return { size: "month", start: `01/${String(p.month).padStart(2, "0")}/${p.year}` };
  }), m = o.start.slice(3);
  return /* @__PURE__ */ c(Ce, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(Qd, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ t(
      jr,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: ic(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (p) => typeof p == "string" && i?.(p)
      },
      m
    )
  ] });
}
function ic(e, n) {
  const a = at(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function Lh({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const [g, v] = j(!1), k = [
    "mds-date-field",
    o ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), N = n !== void 0 ? Br({ size: "day", start: n }, 0).spoken : void 0, w = N !== void 0 ? l("datePicker.srName", { label: e, date: N }) : e;
  return /* @__PURE__ */ c("span", { ref: h, id: p, style: u, className: k, "data-ds-check": "date-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      sc,
      {
        name: w,
        text: n,
        disabled: o,
        error: d === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: l("dateQuick.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Lr,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (b) => {
          i?.(b), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function sc({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: m, pressProps: p } = Q({ onPress: i, disabled: a }), u = [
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
        className: u,
        "aria-label": e,
        disabled: a,
        ...p,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: pe({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(It, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
const $h = [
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
function Pn(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function Vh({
  label: e,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const [g, v] = j(!1), k = a.some((x) => x.value === n), N = n !== void 0 && !k ? n : void 0, w = (x) => {
    const P = Pn(x), A = Pn(r), H = Pn(i);
    return !!(Number.isFinite(P) && Number.isFinite(A) && P < A || Number.isFinite(P) && Number.isFinite(H) && P > H);
  }, b = [
    "mds-date-quick",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: p,
      style: u,
      className: b,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...f,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((x) => /* @__PURE__ */ t(
            oc,
            {
              item: x,
              selected: x.value === n,
              disabled: o || w(x.value),
              onChange: s
            },
            x.value
          )),
          /* @__PURE__ */ t(
            lc,
            {
              customDate: N,
              disabled: o,
              onChange: s,
              onOpenSheet: () => v(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: l("dateQuick.choose") }) : null,
        g ? /* @__PURE__ */ t(
          Lr,
          {
            label: l("dateQuick.other"),
            value: N,
            min: r,
            max: i,
            onChange: (x) => {
              s?.(x), v(!1);
            },
            onDismiss: () => v(!1)
          }
        ) : null
      ]
    }
  );
}
function oc({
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
function lc({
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
      children: i ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(_e, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: pe({ text: e }) })
      ] }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(It, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: l("dateQuick.other") })
      ] })
    }
  );
}
const Rh = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function dc(e) {
  return e < 10 ? `0${e}` : String(e);
}
function $r(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${dc(r)}`;
  return {
    text: `${o} ${l(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${l(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Ta = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Eh({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const [g, v] = j(!1), k = n !== void 0 ? $r(n) : void 0, N = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: p, style: u, className: N, "data-ds-check": "time-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      cc,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: d === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: l("timePicker.choose") }) : null,
    g ? /* @__PURE__ */ t(
      mc,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (w) => {
          s?.(w), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function cc({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: m } = Q({ onPress: i, disabled: a }), p = n ? l("timePicker.srName", { label: e, time: n.spoken }) : e, u = [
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
        className: u,
        "aria-label": p,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? (
            /* ع4: العزل للأرقام وحدها (bdi dir="ltr" عبر IsolatedText) — الحرف
              ص/م خارجه في سياق RTL فيقع على يسار الرقم؛ عزل السطر كله بـltr
                كان يقلب الصيغة «ص 4:00». */
            /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: pe({ text: n.text }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(kn, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function mc({
  label: e,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, m] = j(n), [p, u] = j(n !== void 0 && n >= 720 ? "pm" : "am"), h = d !== void 0 ? $r(d) : void 0, f = p === "am", g = uc(a), v = (b) => (r === void 0 || b >= r) && (i === void 0 || b <= i), k = (b) => g.some((x) => v(Mn(b, x, f))), N = (b) => Ta.some((x) => v(Mn(x, b, f))), w = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ c(Ce, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: h ? pe({ text: h.text }) : l("money.missing") }) }),
    /* @__PURE__ */ t(
      ma,
      {
        label: l("time.periodGroup"),
        leading: [
          { value: "am", label: l("time.am") },
          { value: "pm", label: l("time.pm") }
        ],
        value: p,
        onChange: (b) => {
          if (u(b === "pm" ? "pm" : "am"), d === void 0) return;
          const x = Math.floor(d / 60), P = x % 12 === 0 ? 12 : x % 12, A = b === "pm" ? 12 : 0, H = P % 12 + A;
          m(H * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      ja,
      {
        title: l("time.hour"),
        options: Ta.map((b) => ({
          value: String(b),
          label: String(b),
          disabled: !k(b)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (b) => {
          const x = Number.parseInt(b, 10), P = d === void 0 ? 0 : d % 60;
          m(Mn(x, P, f));
        }
      }
    ),
    /* @__PURE__ */ t(
      ja,
      {
        title: l("time.minutes"),
        options: g.map((b) => ({
          value: String(b),
          label: b < 10 ? `0${b}` : String(b),
          disabled: !N(b)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (b) => {
          const x = Number.parseInt(b, 10), P = d === void 0 ? 12 : Math.floor(d / 60);
          m(P * 60 + x);
        }
      }
    ),
    /* @__PURE__ */ t(st, { label: l("timePicker.apply"), onPress: w, disabled: d === void 0, leading: !0 })
  ] });
}
function Mn(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function uc(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function ja({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((i) => /* @__PURE__ */ t(
      hc,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function hc({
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
const Ih = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function pc(e) {
  return e === 1 ? l("duration.hourOne") : e === 2 ? l("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.hourFew") : l("duration.hourMany")}`;
}
function fc(e) {
  return e === 1 ? l("duration.minuteOne") : e === 2 ? l("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.minuteFew") : l("duration.minuteMany")}`;
}
function Yn(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(pc(a)), r === 30 && a > 0 ? i.push(l("duration.half")) : r > 0 && i.push(`${a > 0 ? l("duration.and") : ""}${fc(r)}`), i.join(" ");
}
const gc = [15, 30, 45, 60, 90, 120, 180, 240];
function Dh({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = j(!1), v = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: m, style: p, className: v, "data-ds-check": "duration-picker", ...h, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      bc,
      {
        label: e,
        text: n !== void 0 ? Yn(n) : void 0,
        disabled: o,
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ t(
      kc,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: i,
        onApply: (k) => {
          s?.(k), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function bc({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = Q({ onPress: r, disabled: a }), m = n ? l("durationPicker.srName", { label: e, duration: n }) : e, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function kc({
  label: e,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, m] = j(n), p = d !== void 0 ? Yn(d) : void 0;
  return /* @__PURE__ */ c(Ce, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: p ?? l("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": l("duration.common"), children: gc.map((u) => /* @__PURE__ */ t(
      vc,
      {
        label: Yn(u),
        selected: d === u,
        onChange: () => m(u)
      },
      u
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: l("duration.other") }),
      /* @__PURE__ */ t(
        Mr,
        {
          label: l("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (u) => m(Math.min(Math.max(u, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: p ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: p ?? "" })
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
function vc({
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
const _h = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function ua({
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
const Fh = ["default", "withIcon", "withAction"], xc = {
  done: vs,
  waiting: ys
};
function yc(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Re({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = i === "done" || i === "waiting" ? xc[i] : null, [f, g] = j(
    r ? "loading" : "loaded"
  ), [v, k] = j(r);
  v !== r && (k(r), g(r ? "loading" : "loaded"));
  const N = !!r && f !== "failed", w = s ? void 0 : a ? yc(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: d, style: m, className: b, "aria-hidden": "true", "data-ds-check": "entity-mark", ...u, children: [
    N ? /* @__PURE__ */ t(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => g("loaded"),
        onError: () => g("failed")
      }
    ) : s ?? (w ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: w }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const Oh = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function wc(e, n) {
  if (n) return we.landed.reduced.hold + we.landed.reduced.fade;
  const a = we.landed[e];
  return a.hold + a.fade;
}
function Nc(e, n, a) {
  const [r, i] = j(!1);
  X(() => {
    if (typeof window.matchMedia != "function") return;
    const o = window.matchMedia("(prefers-reduced-motion: reduce)"), d = () => i(vn());
    return d(), o.addEventListener("change", d), () => o.removeEventListener("change", d);
  }, []);
  const s = B(() => {
  });
  X(() => {
    s.current = a;
  }, [a]), X(() => {
    if (!e) return;
    const o = wc(n, r), d = window.setTimeout(() => s.current(), o);
    return () => window.clearTimeout(d);
  }, [e, n, r]);
}
function lt(e, n) {
  Nc(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
}
function rt(e) {
  const n = {};
  return e.id && (n["data-flip-key"] = e.id), e.landed !== void 0 && e.landed !== !1 && (n["data-ds-landed"] = e.landed), e.presence !== void 0 && e.presence !== "present" && (n["data-ds-presence"] = e.presence), n;
}
function kt(e) {
  return (n) => {
    n.target === n.currentTarget && (n.animationName === "mds-presence-enter" || n.animationName === "mds-presence-leave") && e?.();
  };
}
function Za(e) {
  return e != null && typeof e != "string";
}
function La(e) {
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
  danger: m = !1,
  layout: p = "wrap",
  onPress: u,
  landed: h = !1,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: v,
  disabled: k = !1,
  className: N,
  id: w,
  style: b,
  ref: x,
  ...P
}) {
  const { isPressed: A, pressProps: H } = Q({ onPress: () => u?.(), disabled: k }), M = u !== void 0, y = o != null && typeof o == "object" && (Array.isArray(o) ? o.some(La) : La(o));
  lt(h, f);
  const S = [
    "mds-object-row",
    Za(e) ? "mds-object-row--icon" : "",
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof e == "string" ? "mds-object-row--mark" : "",
    A ? "mds-object-row--pressed" : "",
    h ? "mds-object-row--landed" : "",
    d ? "mds-object-row--current" : "",
    k ? "mds-object-row--disabled" : "",
    M ? "" : "mds-object-row--passive",
    p === "share" ? "mds-object-row--share" : "",
    /* ع5 (COMPONENTS-AUDIT-20261225): الصف التدميري — العنوان
       بلون problem-fg (نُقل من قواعد المحاكاة الجانبية). */
    m ? "mds-object-row--danger" : "",
    N
  ].filter(Boolean).join(" "), C = M && !y ? "button" : "div", Z = /* @__PURE__ */ c(ee, { children: [
    e === void 0 || e === !1 ? null : Za(e) ? (
      /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
         icon 20 in text-secondary — no 44 mark box, a row-plain height. */
      /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
    ) : (
      /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
         string leading = the letter) — an operational row never grows
         an EntityMark from its label by default. */
      /* @__PURE__ */ t(
        Re,
        {
          size: "md",
          tone: n,
          value: typeof e == "string" ? e : void 0
        }
      )
    ),
    /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && s && a.includes(s) ? a.split(s).flatMap((R, $, _) => [
        R,
        $ < _.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: s }, $) : null
      ]) : a }),
      r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof r == "string" ? pe({ text: r }) : r }) : null
    ] })
  ] }), V = /* @__PURE__ */ c(ee, { children: [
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
        children: typeof i == "string" ? (
          /* ع4: أرقام القيمة وحدها في العزل المشترك (IsolatedText) والحرف
              ص/م أو الكلمة العربية خارجه — عزل السطر كله بـbdi ltr كان
              يقلب «11:00 ص» إلى «ص 11:00» ويعكس ترتيب أي قيمة تحمل
              كلمة عربية. */
          pe({ text: i })
        ) : (
          /* A Money node renders itself (its own LTR isolation, sign,
             unit and hidden-amounts behaviour) — never re-wrapped. */
          i
        )
      }
    ) : null,
    o ? (
      /* conf97 ب1-1: مصفوفة trailing — كل عنصر في span مستقل
       *  داخل span العمود (.mds-object-row-end بalign-items:
       *  flex-end) فتصفّ حواف كل العناصر على خط واحد من
       *  جهة نهاية الصف (المبلغ والشارة وزر «دفعت» في
       *  مواعيد الدفع). الرسم القديم كان يلفّ المصفوفة
       *  كلها داخل .mds-object-row-time واحد — بلوك نص،
       *  سطوره منسّقة لجهة بداية السطر فتفاوتت البدايات.
       *  السلسلة الواحدة تبقى كما كانت تمامًا. */
      Array.isArray(o) ? o.filter((R) => R != null && R !== !1).map((R, $) => /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof R == "string" ? pe({ text: R }) : R }, $)) : /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof o == "string" ? pe({ text: o }) : o })
    ) : null
  ] }), T = y && M ? /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: (
        /* 204: منطقة الصف تحمل شكل ضغطها الخاص — صنف الضغط على الزر
            نفسه فيرى الفاحص تغير أسلوبه المحسوب (خلفية surface-pressed
            فوق رسم الجذر نفسه فلا يتغير الشكل المرئي). */
        "mds-object-row-area" + (A ? " mds-object-row-area--pressed" : "")
      ),
      disabled: k,
      ...H,
      children: Z
    }
  ) : /* @__PURE__ */ t(ee, { children: Z });
  return /* @__PURE__ */ c(
    C,
    {
      ref: x,
      id: w,
      style: b,
      type: C === "button" ? "button" : void 0,
      className: S,
      disabled: C === "button" ? k : void 0,
      ...M && !y ? H : {},
      "aria-current": d ? "true" : void 0,
      "data-ds-check": "object-row",
      "data-ds-row": "",
      ...rt({ id: w, landed: h, presence: g }),
      onAnimationEnd: kt(v),
      ...P,
      children: [
        T,
        i !== void 0 || o ? /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: V }) : null
      ]
    }
  );
}
const qh = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function ne({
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
const zh = ["body", "caption", "hero", "mark"], Ac = [0, 1, 2];
function Wh({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const [g, v] = j(!1), k = [
    "mds-party-field",
    o ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), N = n !== void 0 ? l("party.srName", { label: e, name: n.label }) : l("party.srNone", { label: e });
  return /* @__PURE__ */ c("span", { ref: h, id: p, style: u, className: k, "data-ds-check": "party-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Sc,
      {
        name: N,
        party: n,
        disabled: o,
        error: d === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: l("party.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Pc,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (w) => {
          s?.(w), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function Sc({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: m } = Q({ onPress: i, disabled: a }), p = [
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
        className: p,
        "aria-label": e,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(Re, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(Pe, { label: l("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(gt, { size: 20 }) }) : null
  ] });
}
function Pc({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [d, m] = j(""), p = B(null);
  X(() => {
    p.current?.querySelector("input")?.focus();
  }, []);
  const u = d.trim().toLowerCase(), h = u ? a.filter((k) => k.label.toLowerCase().includes(u)) : a, f = u && a.some((k) => k.label.trim().toLowerCase() === u), g = d.trim(), v = g !== "" && !f;
  return /* @__PURE__ */ t(Ce, { label: e, onDismiss: o, children: /* @__PURE__ */ c("div", { ref: p, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Nr,
      {
        label: e,
        placeholder: l("search.in", { area: e }),
        value: d,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Ac.map((k) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(ne, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] })
    ] }, k)) }) : h.length === 0 && !v ? a.length === 0 ? /* @__PURE__ */ t(ua, { label: l("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      v ? /* @__PURE__ */ t(
        Hc,
        {
          name: g,
          role: r,
          onPick: () => s({ value: g, label: g })
        }
      ) : null,
      h.map((k) => /* @__PURE__ */ t(
        Mc,
        {
          party: k,
          selected: n?.value === k.value,
          onPick: () => s(k)
        },
        k.value
      ))
    ] })
  ] }) });
}
function Mc({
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
function Hc({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = l("party.add", { name: e, role: l(o) }), m = l("party.srAdd", { name: e, role: l(o) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(dn, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const Uh = [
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
function Yh({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = j(!1), v = [
    "mds-fund-picker",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: m, style: p, className: v, "data-count": n.length, "data-ds-check": "fund-picker", ...h, children: [
    n.length === 1 ? /* @__PURE__ */ t(Cc, { fund: n[0], direction: r, disabled: s, onOpen: () => g(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      Bc,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t(
      jc,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => g(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: l("fund.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Zc,
      {
        label: e,
        items: n,
        value: a,
        onPick: (k) => {
          i?.(k), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Cc({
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
function Bc({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = Ie();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      "div",
      {
        className: n.length === 2 ? "mds-fund-chips mds-fund-chips--pair" : "mds-fund-chips",
        role: "radiogroup",
        "aria-label": e,
        children: n.map((o) => /* @__PURE__ */ t(
          Tc,
          {
            fund: o,
            selected: o.value === a,
            hidden: s,
            disabled: r,
            onChange: () => i?.(o.value)
          },
          o.value
        ))
      }
    )
  ] });
}
function Tc({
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
  let m = e.label;
  if (e.balance !== void 0) {
    const p = Ze(e.balance, { hidden: a, texts: xe() });
    m = l("fund.srChip", { name: m, balance: p.aria });
  }
  return e.disabled && (m = l("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        e.leading !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ c("span", { className: "mds-fund-chip-stack", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
          e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(ye, { value: e.balance }) }) : null
        ] })
      ]
    }
  );
}
function jc({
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
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Zc({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ t(Ce, { label: e, onDismiss: i, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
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
const Gh = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Nn({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  dismissLabel: i,
  onPress: s,
  onDismiss: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const f = B(null);
  return X(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: m,
      style: p,
      className: ["mds-confirm-sheet", d].filter(Boolean).join(" "),
      ...h,
      children: /* @__PURE__ */ c(
        Ce,
        {
          label: e,
          header: null,
          onDismiss: o,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(bn, {}) }) : null,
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
const Xh = [
  "default",
  "focused",
  "pressed"
], Lc = {
  done: ra,
  waiting: pr,
  problem: Rt,
  info: ls,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: cs
}, $c = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Se({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  children: d,
  ...m
}) {
  const p = Lc[e], u = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  let h, f;
  if (n === void 0 && d !== null && d !== void 0) {
    const k = [];
    let N;
    or.forEach(d, (w) => {
      if (typeof w == "string" || typeof w == "number") {
        const b = String(w).trim();
        b && k.push(b);
      } else N === void 0 && fn(w) && (N = w);
    }), k.length && (h = k.join(" "), f = N);
  }
  const g = n ?? h ?? l($c[e]);
  return /* @__PURE__ */ t("span", { ref: o, id: i, style: s, className: u, "data-ds-check": "status-badge", ...m, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    a !== void 0 ? a : f !== void 0 ? f : p ? /* @__PURE__ */ t(p, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: g })
  ] }, e) });
}
const Kh = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Vc = 5 * 1024 * 1024, Hn = "image/jpeg,image/png,image/webp", Rc = ["image/jpeg", "image/png", "image/webp"], $a = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Qh({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = j([]), [v, k] = j(void 0), [N, w] = j(void 0), [b, x] = j(void 0), P = B(null), A = B(null), H = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", d].filter(Boolean).join(" "), M = B(""), [y, S] = j(""), C = (T) => {
    if (!T || T.length === 0) return;
    const R = [], $ = [];
    for (const _ of Array.from(T)) {
      if (_.size > Vc) {
        R.includes("photo.tooBig") || R.push("photo.tooBig");
        continue;
      }
      if (!Rc.includes(_.type)) {
        R.includes("photo.badType") || R.push("photo.badType");
        continue;
      }
      if (!r && n.length + $.length >= a) {
        R.includes("photo.tooMany") || R.push("photo.tooMany");
        continue;
      }
      $.push({ value: `${_.name}-${_.size}`, url: URL.createObjectURL(_), state: "uploading" });
    }
    $.length > 0 ? (g(R.filter((_) => _ !== "photo.tooMany" || $.length === 0)), M.current = l("photo.srUploading"), S(M.current), i?.(r ? [$[0]] : [...n, ...$]), R.length > 0 && g(R)) : g(R);
  }, Z = (T, R) => {
    const $ = n.findIndex((L) => L.value === T), _ = $ + R;
    if ($ < 0 || _ < 0 || _ >= n.length) return n;
    const G = [...n];
    return [G[$], G[_]] = [G[_], G[$]], G;
  }, V = n.find((T) => T.value === v);
  if (r) {
    const T = n[0], R = T && T.state !== "uploading" && T.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: u, id: m, style: p, className: H, ...h, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        T ? /* @__PURE__ */ t(
          Ra,
          {
            item: T,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => k(T.value),
            onRetry: () => i?.(
              n.map(($) => $.value === T.value ? { ...$, state: "uploading" } : $)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Va, { disabled: s, onOpen: () => P.current?.click(), single: !0 }),
        R ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => P.current?.click(),
            children: l("photo.changePhoto")
          }
        ) }) : T ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            Ne,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => A.current?.click(),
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
              onPress: () => P.current?.click(),
              children: l("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map(($) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: l($a[$]) }, $)) }) : null,
      o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: l("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: y }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: P,
          type: "file",
          accept: Hn,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: ($) => {
            C($.target.files), $.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ t(
        "input",
        {
          ref: A,
          type: "file",
          accept: Hn,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: ($) => {
            C($.target.files), $.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ c("div", { ref: u, id: m, style: p, className: H, ...h, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Va,
        {
          disabled: s,
          onOpen: () => P.current?.click()
        }
      ) : null,
      n.map((T, R) => /* @__PURE__ */ t(
        Ra,
        {
          item: T,
          index: R,
          total: n.length,
          disabled: s,
          dragging: b === T.value,
          onMenu: () => k(T.value),
          onRetry: () => i?.(
            n.map(($) => $.value === T.value ? { ...$, state: "uploading" } : $)
          ),
          onDragStart: () => x(T.value),
          onDragOver: ($) => {
            if ($ !== T.value) {
              const _ = n.findIndex((L) => L.value === T.value), G = n.findIndex((L) => L.value === $);
              if (_ >= 0 && G >= 0) {
                const L = [...n];
                [L[_], L[G]] = [L[G], L[_]], i?.(L);
              }
            }
          },
          onDragEnd: () => x(void 0)
        },
        T.value
      ))
    ] }),
    f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((T) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: l($a[T]) }, T)) }) : null,
    o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: l("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: y }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: P,
        type: "file",
        accept: Hn,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (T) => {
          C(T.target.files), T.target.value = "";
        }
      }
    ),
    V ? /* @__PURE__ */ t(Ce, { label: e, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Cn(V, n) > 0 ? /* @__PURE__ */ t(Ut, { label: l("photo.makeCover"), onPress: () => {
        i?.([V, ...n.filter((T) => T.value !== V.value)]), k(void 0);
      } }) : null,
      Cn(V, n) > 0 ? /* @__PURE__ */ t(Ut, { label: l("photo.moveEarlier"), onPress: () => {
        i?.(Z(V.value, -1)), k(void 0);
      } }) : null,
      Cn(V, n) < n.length - 1 ? /* @__PURE__ */ t(Ut, { label: l("photo.moveLater"), onPress: () => {
        i?.(Z(V.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ t(Ut, { label: l("photo.delete"), danger: !0, onPress: () => {
        w(V.value), k(void 0);
      } })
    ] }) }) : null,
    N ? /* @__PURE__ */ t(
      Nn,
      {
        label: l("photo.confirmTitle"),
        caption: l("photo.confirmCaption"),
        value: l("photo.delete"),
        onPress: () => {
          i?.(n.filter((T) => T.value !== N)), w(void 0);
        },
        onDismiss: () => w(void 0)
      }
    ) : null
  ] });
}
function Cn(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Va({ disabled: e, onOpen: n, single: a }) {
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
        /* @__PURE__ */ t(oa, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: l("photo.add") })
      ]
    }
  );
}
function Ra({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: o,
  onRetry: d,
  onDragStart: m,
  onDragOver: p,
  onDragEnd: u
}) {
  const h = n === 0 && !s, f = e.state === "uploading", g = e.state === "failed", v = s ? l("photo.srSingle") : h ? l("photo.srTileCover", { index: n + 1, total: a, cover: l("photo.cover") }) : l("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = Q({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || f
  }), N = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    f ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return X(() => {
    if (g) {
      const w = document.createElement("span");
      w.className = "mds-visually-hidden", w.setAttribute("role", "alert"), w.textContent = l("photo.srFailed"), document.body.appendChild(w);
      const b = window.setTimeout(() => w.remove(), 100);
      return () => {
        window.clearTimeout(b), w.remove();
      };
    }
  }, [g]), /* @__PURE__ */ c(
    "div",
    {
      className: N,
      role: s ? void 0 : "listitem",
      "aria-label": g ? l("photo.srTileFailed", { name: v }) : v,
      onPointerOver: !s && i ? (w) => {
        const b = w.currentTarget.dataset.photo;
        b && p(b);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...i ? {} : k, onPointerUp: i ? u : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Se, { tone: "neutral", label: l("photo.cover") }) }) : null,
        !f && !g && !s ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Pe, { label: l("photo.more"), onPress: o, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(sa, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Pe, { label: l("photo.retry"), onPress: d, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(ia, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Ut({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = Q({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const Jh = [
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
], Ea = 60, Ec = 50, Ic = 10, Dc = [0.4, 0.7, 1, 0.6, 0.35];
function Yt({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  presentation: o = "bar",
  recording: d,
  capture: m,
  transcript: p,
  onRecordingChange: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const [N, w] = j("off"), [b, x] = j(!1), [P, A] = j(0), [H, M] = j(!0), [y, S] = j(void 0), [C, Z] = j(""), V = B(null), T = B(null), R = B(null), $ = B(null), _ = B(!1), G = d === !0 && !b, L = N !== "off" || G, I = N === "live" || G && m === !0, Y = (p ?? "").trim(), O = [
    "mds-voice-input",
    r ? "mds-voice-input--disabled" : "",
    o === "inline" ? "mds-voice-input--inline" : "",
    L ? "mds-voice-input--recording" : "",
    h
  ].filter(Boolean).join(" ");
  X(() => {
    if (d === !0)
      return () => {
        x(!1);
      };
  }, [d]), X(() => {
    if (!L) return;
    const E = window.setTimeout(() => A(0), 0);
    return () => window.clearTimeout(E);
  }, [L]);
  const K = B(!1);
  X(() => {
    const E = L && !K.current, te = !L && K.current;
    K.current = L, E ? (_.current = !1, u?.(!0), I || requestAnimationFrame(() => T.current?.focus())) : te && !_.current && u?.(!1, "cancelled");
  }, [L]);
  const ie = B(!1);
  X(() => {
    const E = I && !ie.current;
    ie.current = I, E && (u?.(!0, "started"), requestAnimationFrame(() => R.current?.focus()));
  }, [I]);
  const ge = B(!1);
  X(() => {
    ge.current || (ge.current = !0, L || u?.(!1));
  }, []), X(() => {
    if (!I) return;
    const E = window.setInterval(() => {
      A((te) => Math.min(te + 1, Ea));
    }, 1e3);
    return () => window.clearInterval(E);
  }, [I]);
  const ce = () => {
    const E = e ?? "";
    return E === "" ? Y : `${E} ${Y}`;
  }, re = (E = !1) => {
    if (w("off"), x(!0), A(0), E && S(l("voice.endedAtMinute")), Y === "")
      M(!1);
    else {
      const te = ce();
      a?.(te), M(!0), Z(l("voice.reviewAnnouncement").replace("{text}", te)), o === "bar" && requestAnimationFrame(() => $.current?.focus());
    }
    _.current = !0, u?.(!1, "ended");
  };
  X(() => {
    if (I) {
      if (P >= Ea) {
        const E = window.setTimeout(() => re(!0), 0);
        return () => window.clearTimeout(E);
      }
      if (P >= Ic && Y === "") {
        const E = window.setTimeout(() => {
          w("off"), x(!0), A(0), M(!1), _.current = !0, u?.(!1, "ended");
        }, 0);
        return () => window.clearTimeout(E);
      }
    }
  }, [P, I, Y]);
  const be = B(!1);
  X(() => {
    const E = r && !be.current;
    if (be.current = r, !E || !I || G) return;
    const te = window.setTimeout(() => {
      w("off"), x(!0), A(0), _.current = !0, u?.(!1, "cancelled");
    }, 0);
    return () => window.clearTimeout(te);
  }, [r, I]);
  const ke = () => {
    w("off"), x(!0), A(0), _.current = !0, u?.(!1, "cancelled");
  }, Ae = () => {
    M(!0), S(void 0), Z(""), w("live");
  }, Be = `${Math.floor(P / 60)}:${String(P % 60).padStart(2, "0")}`, ue = P >= Ec, W = Y !== "" ? p : l("voice.recordingWord"), fe = l(I ? "voice.recording" : "voice.moment"), de = I ? l("voice.started") : L ? "" : C, le = (E) => /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t(
      Pe,
      {
        ref: T,
        label: l("voice.cancel"),
        onPress: ke,
        disabled: r,
        className: "mds-voice-cancel",
        children: /* @__PURE__ */ t(Mt, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("div", { className: E ? "mds-voice-inline" : "mds-voice-bar-body", role: "status", "aria-label": fe, children: I ? /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Dc.map((te, oe) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": te }, oe)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: W }),
      /* @__PURE__ */ c(
        "span",
        {
          className: ue ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption",
          "aria-hidden": "true",
          children: [
            Be,
            ue ? ` ${l("voice.tenLeft")}` : ""
          ]
        }
      )
    ] }) : /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: l("voice.moment") }) }),
    I ? /* @__PURE__ */ t(
      Pe,
      {
        ref: R,
        label: l("voice.stop"),
        onPress: () => re(!1),
        disabled: r,
        className: "mds-voice-finish",
        children: /* @__PURE__ */ t(vr, { size: 24 })
      }
    ) : null
  ] });
  return /* @__PURE__ */ c("div", { ref: v, id: f, style: g, className: O, "data-ds-check": "voice-input", ...k, children: [
    L ? o === "inline" ? (
      /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
       * place — the host's box is the surface (no bar floor). */
      le(!0)
    ) : /* @__PURE__ */ t("div", { className: "mds-voice-bar", role: "status", "aria-label": fe, children: le(!1) }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(Pe, { label: l("voice.start"), onPress: Ae, disabled: r || i || n === "loading", children: /* @__PURE__ */ t(kr, { size: 24 }) }) : null,
      o === "bar" && (e !== void 0 || !H || P > 0) ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          yn,
          {
            label: l("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: V
          }
        ),
        /* @__PURE__ */ t(Ne, { variant: "primary", ref: $, onPress: () => {
        }, disabled: e === void 0 || e === "", children: l("voice.send") })
      ] }) : null
    ] }),
    H ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.heardNothing") }),
    y ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: y }) : null,
    i ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.permission") }) : null,
    s ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.unsupported") }),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: de })
  ] });
}
const ep = [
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
], Ia = Le("quality.slide-confirm-ratio"), _c = Le("motion.hold-confirm.ms"), Fc = Le("motion.press-cancel-px");
function Oc() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const qc = { max: 0, direction: "rtl" };
function tp({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const p = B(null), u = B(null), [h, f] = j(0), [g, v] = j(!1), [k, N] = j(!1), [w, b] = j(!1), [x, P] = j(qc), [A, H] = j(!1), M = B({ x: 0, moved: !1 }), y = B(void 0), S = he(() => {
    const re = p.current?.getBoundingClientRect(), be = u.current?.getBoundingClientRect();
    if (!re || !be || re.width <= be.width) return x;
    const ke = {
      max: re.width - be.width,
      direction: window.getComputedStyle(p.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ke.max !== x.max || ke.direction !== x.direction) && P(ke), ke;
  }, [x]);
  He(() => {
    S();
  }), He(() => {
    if (typeof ResizeObserver > "u") return;
    const re = new ResizeObserver(() => S());
    return p.current && re.observe(p.current), () => re.disconnect();
  }, [S]);
  const C = r !== "idle", [Z, V] = j(C);
  Z !== C && (V(C), C || (f(0), H(!1))), X(
    () => () => window.clearTimeout(y.current),
    []
  );
  const T = () => {
    window.clearTimeout(y.current), N(!1), b(!1), H(!0), M.current.moved = !0;
    const re = S();
    f(re.max), n?.();
  }, R = () => {
    N(!0), y.current = window.setTimeout(() => {
      T();
    }, _c);
  }, $ = () => {
    window.clearTimeout(y.current), N(!1);
  }, _ = (re) => {
    a || r !== "idle" || (S(), M.current = { x: re.clientX, moved: !1 }, H(!1), v(!0), re.currentTarget.setPointerCapture?.(re.pointerId), R());
  }, G = (re) => {
    if (!g) return;
    const be = re.clientX - M.current.x;
    Math.abs(be) > Fc && (M.current.moved = !0, $());
    const ke = x.direction === "rtl" ? -be : be, Ae = Math.min(Math.max(ke, 0), x.max);
    f(Ae);
  }, L = (re, be) => {
    if (!g || (re.currentTarget.releasePointerCapture?.(re.pointerId), v(!1), $(), A)) return;
    const ke = x.max > 0 ? h / x.max : 0;
    be && ke >= Ia ? (f(x.max), T()) : (be || (M.current.moved = !1), f(0));
  }, I = () => {
    if (M.current.moved) {
      M.current.moved = !1;
      return;
    }
    a || r !== "idle" || g || A || ($(), b(!0));
  }, Y = (re) => {
    p.current = re, typeof d == "function" ? d(re) : d && (d.current = re);
  }, O = C || A ? x.max : h, K = x.max > 0 ? O / x.max : 0, ie = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    g ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !A && K >= Ia && x.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), ce = {
    transform: `translateX(${(x.direction === "rtl" ? -1 : 1) * O}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: g || Oc() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ c(ee, { children: [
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
        onClick: I,
        "data-ds-check": "slide-to-confirm",
        ...m,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - K, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: u,
              className: "mds-slide-confirm-handle",
              style: ce,
              onPointerDown: _,
              onPointerMove: G,
              onPointerUp: (re) => L(re, !0),
              onPointerCancel: (re) => L(re, !1),
              children: [
                k ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 24 }) }) : /* @__PURE__ */ t(Je, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ t(
      Nn,
      {
        label: e,
        caption: l("slide.confirmCaption"),
        value: l("slide.confirmValue"),
        onPress: T,
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
const np = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Ee({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  flip: s = !1,
  onPress: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const f = B(null);
  wr(f);
  const g = o !== void 0, { isPressed: v, pressProps: k } = Q({ onPress: o, disabled: !1 }), N = 'button, a, input, select, textarea, [role="button"]', w = (H) => {
    const M = H.target, y = H.currentTarget;
    if (!M || !y || M === y) return !1;
    for (let S = M; S && S !== y; S = S.parentElement)
      if (S.matches(N)) return !0;
    return !1;
  }, b = g ? {
    onPointerDown: (H) => {
      w(H) || k.onPointerDown(H);
    },
    onPointerMove: k.onPointerMove,
    onPointerUp: k.onPointerUp,
    onPointerCancel: k.onPointerCancel
  } : {}, x = g ? (H) => {
    (H.key === "Enter" || H.key === " ") && (H.preventDefault(), o?.());
  } : void 0, P = (H) => {
    f.current = s ? H : null, typeof u == "function" ? u(H) : u && (u.current = H);
  }, A = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    g ? "mds-surface--pressable" : "",
    v ? "mds-surface--pressed" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s ? P : u,
      id: m,
      style: p,
      className: A,
      "data-ds-check": "surface",
      role: g ? "button" : void 0,
      tabIndex: g ? 0 : void 0,
      onKeyDown: x,
      ...b,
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
const ap = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function Bn({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const g = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = p ? `${p}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: h, id: p, style: u, className: g, "data-ds-check": "text-field", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: v, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: v,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: i,
        "aria-label": p ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(Rt, { size: 14 }) : null,
      pe({ text: n })
    ] }) : null
  ] });
}
const rp = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Tn(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const zc = /\D+/g;
function Wc(e) {
  const n = e.replace(zc, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const Uc = /^\d+(?:\.\d{1,3})?$/;
function Yc(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !Uc.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function Da(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function ip({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  model: o = "range",
  firstFrom: d,
  minItems: m,
  maxItems: p,
  lockStructure: u = !1,
  unitForms: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...N
}) {
  const w = o === "from", b = w ? a.map((q) => ({ ...q, to: void 0 })).sort((q, D) => q.from - D.from).map((q, D) => D === 0 && d !== void 0 ? { ...q, from: d } : q) : Tn(a), [x, P] = j(null), [A, H] = j(!1), [M, y] = j(""), [S, C] = j(""), [Z, V] = j(""), [T, R] = j(void 0), [$, _] = j(void 0), [G, L] = j(void 0), I = B(0), Y = p !== void 0 && b.length >= p, O = m !== void 0 && b.length > 0 && b.length < m, K = !w && (x === "new" || typeof x == "number" && x === b.length - 1), ie = x === "new" ? b.length > 0 && b[b.length - 1]?.to !== void 0 ? b[b.length - 1]?.to + 1 : 1 : typeof x == "number" ? b[x]?.from ?? 1 : 1, ge = w && (x === 0 || x === "new" && b.length === 0), ce = (q) => {
    const D = typeof q == "number" ? b[q] : void 0;
    y(D?.to !== void 0 ? String(D.to) : ""), C(D ? String(D.from) : ""), V(D && D.price !== null && D.price !== void 0 ? String(D.price) : ""), R(void 0), _(void 0), L(void 0), H(!1), P(q);
  }, re = () => {
    P(null), H(!1);
  }, be = l(x === "new" ? "tier.addRow" : "tier.editRow"), ke = () => x === null || x === "new" ? {} : { prev: b[x - 1], next: b[x + 1] }, Ae = () => {
    const q = Yc(S);
    if (q === void 0) {
      _(l("tier.errorNeedStart"));
      return;
    }
    const { prev: D, next: U } = ke();
    if (D && q <= D.from) {
      _(l("tier.errorAbovePrev", { n: D.from }));
      return;
    }
    if (U && q >= U.from) {
      _(l("tier.errorBelowNext", { n: U.from }));
      return;
    }
    return _(void 0), q;
  }, Be = () => {
    const q = Number(Z);
    if (Z === "" || !Number.isFinite(q) || q <= 0) {
      L(l("amount.biggerThanZero"));
      return;
    }
    const { prev: D } = ke();
    if (D && q > Number(D.price)) {
      L(l("tier.errorPriceAbove", { price: Ze(D.price, { texts: xe() }).display }));
      return;
    }
    return L(void 0), q;
  }, ue = () => {
    if (w) {
      const D = Ae(), U = Be();
      return { ok: D !== void 0 && U !== void 0 };
    }
    const q = Wc(M);
    return q === void 0 ? (R(K ? void 0 : l("tier.errorNeedEnd")), L(Z === "" || Number(Z) <= 0 ? l("amount.biggerThanZero") : void 0), { ok: !1 }) : q <= ie ? (R(l("tier.errorBelow", { min: ie })), L(Z === "" || Number(Z) <= 0 ? l("amount.biggerThanZero") : void 0), { ok: !1 }) : Z === "" || Number(Z) <= 0 ? (R(void 0), L(l("amount.biggerThanZero")), { ok: !1 }) : (R(void 0), L(void 0), { to: q, ok: !0 });
  }, W = () => {
    if (w) {
      const F = Ae(), ae = Be();
      if (F === void 0 || ae === void 0 || x === null) return;
      let me;
      x === "new" ? (I.current += 1, me = [...b, { value: `tier-${I.current}`, from: 1, price: ae }]) : me = b.map((se, Me) => Me === x ? { ...se, from: F, price: ae } : se), me = me.sort((se, Me) => se.from - Me.from).map((se, Me) => Me === 0 && d !== void 0 ? { ...se, from: d } : se), r?.(me), re();
      return;
    }
    const { to: q, ok: D } = ue();
    if (!D || x === null) return;
    const U = Number(Z);
    let J;
    x === "new" ? (I.current += 1, J = [
      ...b,
      { value: `tier-${I.current}`, from: 1, to: q, price: U }
    ]) : J = b.map((F, ae) => ae === x ? { ...F, to: q, price: U } : F), r?.(Tn(J)), re();
  }, fe = () => {
    if (x === null || x === "new" || w && x === 0) return;
    const q = b.filter((D, U) => U !== x);
    r?.(w ? q.sort((D, U) => D.from - U.from) : Tn(q)), re();
  }, de = (q) => w ? l("tier.fromRow", { from: q.from, unit: Da(q.from, n, h) }) : q.to === void 0 ? l("tier.rangeUp", { from: q.from }) : `${l("tier.range", { from: q.from, to: q.to })} ${n}`, le = (q) => {
    if (w) {
      const J = l("tier.fromRow", { from: q.from, unit: Da(q.from, n, h) }), F = Ze(q.price, { texts: xe() }).aria;
      return l("tier.srRow", { range: J, price: F });
    }
    const D = q.to === void 0 ? l("tier.srRangeUp", { from: q.from }) : `${l("tier.srRange", { from: q.from, to: q.to })} ${n}`, U = Ze(q.price, { texts: xe() }).aria;
    return l("tier.srRow", { range: D, price: U });
  }, E = (q) => {
    if (!w || q === 0) return;
    const D = b[q - 1], U = b[q];
    if (D && U && U.from <= D.from)
      return l("tier.errorAbovePrev", { n: D.from });
  }, te = !w && b.length > 0 && b[b.length - 1]?.to === void 0, oe = [
    "mds-price-tier",
    /* الحارس (فحص المكوّنات 25/12/2026): صنفا الحالة والتعطيل على الجذر
     * كانا ميتين — لا قاعدة لهما في CSS قط (الأشكال الحية على الأبناء:
     * price-tier-loading/-skeleton عند التحميل) — فحُذفا. */
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: g,
      style: v,
      className: oe,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...N,
      children: [
        /* @__PURE__ */ t(on, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((q) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] }, q)) }) : b.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i || u,
            "aria-label": l("tier.addFirst"),
            onClick: () => ce("new"),
            children: [
              /* @__PURE__ */ t(dn, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: l("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(Ee, { children: b.map((q, D) => /* @__PURE__ */ c("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: i,
              "aria-label": le(q),
              "data-ds-check": D === 0 ? "price-tier-row" : void 0,
              onClick: () => ce(D),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: de(q) }),
                /* @__PURE__ */ t(ye, { value: q.price })
              ]
            }
          ),
          E(D) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: E(D) }) : null
        ] }, q.value)) }) }),
        O ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: l("tier.minItemsHint", { count: St(m, Lt.tiers) }) }) : null,
        s === "idle" && !u && !te && !Y && b.length > 0 ? /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ t(dn, { size: 20 }),
            onPress: () => ce("new"),
            children: l("tier.addRow")
          }
        ) : null,
        x !== null ? /* @__PURE__ */ t(
          Ce,
          {
            variant: "form",
            label: be,
            headerActions: x !== "new" && !u && !ge && !(m !== void 0 && b.length <= m) ? /* @__PURE__ */ t(
              Pe,
              {
                label: l("tier.deleteRow"),
                onPress: () => H(!0),
                children: /* @__PURE__ */ t(Xs, { size: 24 })
              }
            ) : void 0,
            onDismiss: re,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: w ? Be : void 0,
                  children: /* @__PURE__ */ t(
                    Ar,
                    {
                      label: w && h ? l("tier.priceOfUnit", { unit: h.defined }) : l("tier.price"),
                      value: Z,
                      state: G ? "error" : "idle",
                      caption: G,
                      onChange: (q) => {
                        V(q), L(void 0);
                      }
                    }
                  )
                }
              ),
              w ? /* @__PURE__ */ t(
                Bn,
                {
                  label: l("tier.from"),
                  value: ge && d !== void 0 ? String(d) : S,
                  disabled: ge || u,
                  inputMode: "decimal",
                  state: $ ? "error" : "idle",
                  caption: $ ?? (ge && d !== void 0 ? l("tier.firstFromCaption") : void 0),
                  onChange: (q) => {
                    C(q), _(void 0);
                  },
                  onBlur: Ae
                }
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t(
                  Bn,
                  {
                    label: l("tier.from"),
                    value: String(ie),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  Bn,
                  {
                    label: l("tier.to"),
                    value: M,
                    state: T ? "error" : "idle",
                    caption: T ?? (K ? l("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (q) => {
                      y(q), R(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(st, { label: l("tier.saveRow"), onPress: W })
            ] })
          }
        ) : null,
        A ? /* @__PURE__ */ t(
          Nn,
          {
            label: l("tier.confirmTitle"),
            caption: l("tier.confirmCaption"),
            value: l("tier.deleteRow"),
            onPress: fe,
            onDismiss: () => H(!1)
          }
        ) : null
      ]
    }
  );
}
const sp = [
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
], Gc = "—", Xc = 3;
function Kc({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      Gc,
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
function Qc({
  items: e,
  variant: n = "default",
  columns: a = 1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const p = [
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
      className: p,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...m,
      children: r === "loading" ? Array.from({ length: Xc }, (u, h) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "body" }) })
      ] }, h)) : e.map((u, h) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? n === "icon" ? "key-value-pair-icon" : "key-value-pair" : void 0,
          children: [
            n === "icon" && u.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: u.label })
            ) : /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: u.label }),
            n === "icon" && u.icon ? /* @__PURE__ */ t("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: u.icon }) : null,
            /* @__PURE__ */ t(Kc, { item: u })
          ]
        },
        u.label
      ))
    }
  );
}
const op = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
];
function lp({
  heading: e,
  items: n,
  balancesHidden: a = !1,
  belowZeroHint: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const { hidden: u } = Ie(), h = a || u, f = n.length === 0, g = i === "idle" && !h && n.some((v) => (Number(v.after) || 0) < 0);
  return /* @__PURE__ */ c(
    "dl",
    {
      ref: m,
      id: o,
      style: d,
      className: ["mds-before-after", s].filter(Boolean).join(" "),
      "data-ds-check": "before-after",
      "aria-busy": i === "loading" || void 0,
      ...p,
      children: [
        /* @__PURE__ */ t("dt", { className: "mds-before-after-heading mds-type-label-strong", children: e }),
        i === "loading" ? /* @__PURE__ */ c("dd", { className: "mds-before-after-loading", children: [
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] }) : f ? (
          /* §3: «لم تغيّر شيئاً بعد.» — the idle line under the heading. */
          /* @__PURE__ */ t("dd", { className: "mds-before-after-idle mds-type-body", children: l("beforeAfter.idle") })
        ) : /* @__PURE__ */ t("dd", { className: "mds-before-after-rows", children: h ? /* @__PURE__ */ t(on, { hidden: !0, children: n.map((v) => /* @__PURE__ */ t(_a, { row: v, hidden: !0 }, v.label)) }) : n.map((v) => /* @__PURE__ */ t(_a, { row: v, hidden: !1 }, v.label)) }),
        g && r ? /* @__PURE__ */ t("dd", { className: "mds-before-after-hint mds-type-caption", children: r }) : null
      ]
    }
  );
}
function _a({ row: e, hidden: n }) {
  const a = Number(e.after), r = !n && Number.isFinite(a) && a < 0;
  return /* @__PURE__ */ c("div", { className: "mds-before-after-row", "data-below": r ? "" : void 0, children: [
    /* @__PURE__ */ t("dt", { className: "mds-before-after-name mds-type-label", children: e.label }),
    /* @__PURE__ */ c("dd", { className: "mds-before-after-values", children: [
      /* @__PURE__ */ t(ye, { value: e.now, muted: !0, size: "md", className: "mds-before-after-now" }),
      /* @__PURE__ */ t(Wo, { size: 16, className: "mds-before-after-arrow" }),
      /* @__PURE__ */ c("span", { className: "mds-before-after-after", children: [
        /* @__PURE__ */ t(ye, { value: e.after, size: "md", className: "mds-before-after-after-money" }),
        r ? /* @__PURE__ */ t(Se, { tone: "problem", label: l("beforeAfter.belowZero") }) : null
      ] })
    ] })
  ] });
}
const dp = [
  "changes",
  "idle",
  "belowZero",
  "hiddenBalances",
  "loading"
], Vr = "—", Jc = 3;
function Rr(e) {
  return typeof e == "number" ? !0 : fn(e) && e.type === ye;
}
function e0(e) {
  const n = e.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of e) {
      const o = s[r];
      if (!(o == null || o === "") && !Rr(o)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function t0({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Vr }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : typeof e == "object" && e !== null && "money" in e ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function cp({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const [m, p] = j(!1), u = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), h = n.length > 0, f = h ? n[0] : [], g = a === "loading" || a === "empty" ? [] : n.slice(1), v = e0(g), k = a === "empty" || a === "idle" && n.length <= 1, N = Math.max(f.length, 3), w = f.length > 0 ? f.length : 1, b = g.length > 0 && g[0].every((x) => Rr(x));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: u,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ t(Ee, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (x) => p(x.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            h ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: f.map((x) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(x) }) }, String(x))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: Jc }, (x, P) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: N }, (A, H) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(ne, { variant: "body" }) }, H)) }, P)) : k ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Vr
              }
            ) }) : g.map((x, P) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": P === 0 && b ? "data-table-row" : void 0,
                children: x.map((A, H) => /* @__PURE__ */ t(t0, { cell: A, numeric: v[H] ?? !1 }, H))
              },
              `${P}-${x.map((A) => typeof A == "object" ? "" : String(A)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const mp = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function n0({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = mt(), h = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: d, className: h, "data-ds-check": "disclosure", ...p, children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": u,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ t("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: u, children: i }) : null
  ] });
}
const up = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Fa = 5, a0 = 3;
function Er() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Oa({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of e)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ t(ee, { children: e.map((i, s) => /* @__PURE__ */ c(ta, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: i.day ? pe({ text: i.day }) : null }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Er, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: pe({ text: i.time }) })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function hp({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const [d, m] = j(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const p = ["mds-activity-log", a].filter(Boolean).join(" "), u = n === "loading" ? [] : e.slice(0, Fa), h = n === "loading" ? [] : e.slice(Fa);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: p,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: a0 }, (f, g) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Er, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(ne, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
        ] }, g)) : /* @__PURE__ */ t(Oa, { events: u, keyPrefix: "top" }),
        h.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          n0,
          {
            label: l("activity.fullLog"),
            caption: String(h.length),
            selected: d,
            onChange: m,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(Oa, { events: h, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const pp = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Ir({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  action: i,
  children: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = s == null, f = i, { isPressed: g, pressProps: v } = Q({ onPress: () => f ? f.onPress() : r?.(), disabled: h }), k = f !== void 0 || !h && r !== void 0, N = Dt(_t(n), {
    raw: n
  }), w = ["mds-section", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: p, id: d, style: m, className: w, "data-ds-check": "section", ...u, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: pe({ text: e }) }),
      n !== void 0 ? /* @__PURE__ */ c(
        "span",
        {
          className: ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : "", N.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
          ...N.attrs,
          children: [
            N.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: N.from ?? n }, `o${N.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: n }, `n${N.n ?? 0}`),
            N.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${N.n}`) : null
          ]
        }
      ) : null,
      k ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", g ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...v,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: f ? f.label : l("button.all") }),
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-icon", children: f?.icon ?? /* @__PURE__ */ t(Je, { size: 16 }) })
          ]
        }
      ) : null
    ] }),
    s
  ] });
}
const fp = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "withAction",
  "empty"
];
function bt(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(bt).join(" ") : fn(e) ? bt(e.props.children) : "";
}
function r0({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: () => a?.(e), disabled: n }), { hidden: o } = Ie(), d = [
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
function i0({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = Q({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), { hidden: o } = Ie(), d = [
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
function s0({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, o] = j(e[0]?.value ?? ""), [d, m] = j(""), p = d.trim().toLowerCase(), u = n.filter((h) => e.length > 0 && s !== "" && h.mode !== void 0 && h.mode !== s ? !1 : p === "" || bt(h.label).toLowerCase().includes(p));
  return /* @__PURE__ */ t(Ce, { label: l("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      ma,
      {
        leading: e.map((h) => ({ value: h.value, label: h.label })),
        value: s,
        onChange: o,
        label: l("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Nr,
      {
        label: l("linked.add"),
        placeholder: l("search.in", { area: l("linked.section") }),
        value: d,
        onChange: m
      }
    ) : null,
    u.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: l("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": l("linked.add"), children: u.map((h) => /* @__PURE__ */ t(ta, { children: /* @__PURE__ */ t(
      o0,
      {
        item: h,
        linked: a.some((f) => f.value === h.value),
        onPick: () => i(h)
      }
    ) }, h.value)) })
  ] }) });
}
function o0({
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
function l0({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(Ce, { label: bt(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": l("linked.unlink"), children: /* @__PURE__ */ t(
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
function gp({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = j(!1), [v, k] = j(null);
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
      ref: u,
      id: m,
      style: p,
      className: N,
      "data-ds-check": "linked-objects",
      ...h,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": l("linked.section"), children: e.map((w, b) => /* @__PURE__ */ t(
        r0,
        {
          item: w,
          disabled: o,
          onPress: i,
          probe: b === 0
        },
        w.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: p,
      className: N,
      "data-ds-check": "linked-objects",
      ...h,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Ir, { label: l("linked.section"), caption: e.length, children: /* @__PURE__ */ t(Ee, { children: e.map((w) => /* @__PURE__ */ t(
          i0,
          {
            item: w,
            disabled: o,
            onPress: i,
            onLongPress: k
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(fo, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => g(!0),
            children: l("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ t(
          s0,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => g(!1),
            onLink: (w) => {
              g(!1), s?.([...e, w]);
            }
          }
        ) : null,
        v ? /* @__PURE__ */ t(
          l0,
          {
            item: v,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), s?.(e.filter((w) => w.value !== v.value));
            }
          }
        ) : null
      ]
    }
  );
}
const bp = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], d0 = {
  offline: fr,
  locked: ln,
  info: gr,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: kn,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: bn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Dr({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = d0[e];
  let h = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), h = r.slice(0, 2));
  const f = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    h && h.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), g = u ? /* @__PURE__ */ t(u, {}) : null, v = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? pe({ text: n }) : n });
  return !h || h.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...p,
      children: [
        g,
        v,
        i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...p,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          g,
          v,
          i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: h.map((k, N) => /* @__PURE__ */ t(
          Ne,
          {
            variant: N === 0 ? "secondary" : "text",
            size: "sm",
            onPress: k.onPress,
            "data-ds-exempt": "",
            children: k.label
          },
          k.label
        )) })
      ]
    }
  );
}
const kp = [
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
function c0({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: u,
      "data-ds-check": "error-state",
      ...p,
      children: /* @__PURE__ */ t(
        Dr,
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
      ref: m,
      id: o,
      style: d,
      className: u,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...p,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(fr, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? l("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          Ne,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(ia, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: l("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const vp = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function m0({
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
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(ln, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? l("permissionNotice.sentence") })
      ]
    }
  );
}
const xp = [
  "default",
  "inSurface"
];
function yp({
  label: e,
  accessibilityLabel: n,
  leading: a,
  value: r,
  trailing: i,
  state: s = "idle",
  onRetry: o,
  headerActions: d,
  onDismiss: m,
  onClosed: p,
  children: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const N = B(null);
  X(() => {
    if (s !== "idle") return;
    const x = N.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const H = document.activeElement?.querySelector(".mds-entity-mark");
    if (!H || H === x) return;
    const M = H.getBoundingClientRect(), y = x.getBoundingClientRect();
    if (M.width < 1 || M.height < 1 || y.width < 1 || y.height < 1) return;
    const S = M.left + M.width / 2 - (y.left + y.width / 2), C = M.top + M.height / 2 - (y.top + y.height / 2), Z = M.width / y.width, V = M.height / y.height;
    if (Math.abs(S) < 1 && Math.abs(C) < 1 && Math.abs(Z - 1) < 0.02) return;
    const T = getComputedStyle(document.documentElement), R = parseFloat(T.getPropertyValue("--mds-motion-duration-lg")) || 360, $ = T.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${S}px, ${C}px) scale(${Z}, ${V})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: R, easing: $, fill: "backwards" }
    );
  }, [s]);
  const w = ["mds-object-sheet", h].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ t(
    Ce,
    {
      label: e,
      onDismiss: m,
      onClosed: p,
      className: w,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: /* @__PURE__ */ t(c0, { onRetry: o })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    Ce,
    {
      label: e,
      onDismiss: m,
      onClosed: p,
      className: w,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(ne, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(ne, { variant: "body" }),
            /* @__PURE__ */ t(ne, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(Ee, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(Ee, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    Ce,
    {
      label: e,
      accessibilityLabel: n ?? e,
      header: /* @__PURE__ */ c("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: N, children: a }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ c("div", { className: "mds-object-header-meta", children: [
          r,
          i
        ] })
      ] }),
      headerActions: d,
      onDismiss: m,
      onClosed: p,
      className: w,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(Ee, { children: /* @__PURE__ */ t(m0, {}) })
      ) : u
    }
  );
}
const wp = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function _r({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: o,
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
      ref: o,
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
const Np = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Ap({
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
        /* @__PURE__ */ t(ln, { size: 16, className: "mds-locked-icon" })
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
          /* @__PURE__ */ t(ln, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: l("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(_r, {}) })
        ] })
      ]
    }
  );
}
const Sp = [
  "default",
  "compact"
], qa = ["today", "earlier"], u0 = ["today", "yesterday", "earlier"];
function jn() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(ne, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(ne, { variant: "body" }),
      /* @__PURE__ */ t(ne, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
  ] });
}
function h0({
  title: e,
  showMarkAll: n,
  onMarkAllRead: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: () => a?.() });
  return /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
    /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: e }),
    n ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-notification-mark-all" + (r ? " mds-notification-mark-all--pressed" : ""),
        "data-ds-check": "notification-mark-all",
        ...i,
        children: l("notify.markAllRead")
      }
    ) : null
  ] });
}
function p0({
  action: e,
  filled: n,
  onFire: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: () => a(e) }), s = [
    "mds-notification-action",
    n ? "mds-notification-action--filled" : "mds-notification-action--gray",
    r ? "mds-notification-action--pressed" : ""
  ].filter(Boolean).join(" ");
  return (
    /* §4: 40 high inside its 48 touch — IconButton's own tile pattern:
        the button IS the touch ground, the pill inside is the visual. */
    /* @__PURE__ */ t("button", { type: "button", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-notification-action-pill", children: e.label }) })
  );
}
function f0({
  item: e,
  unread: n,
  onOpen: a,
  onAction: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: () => a(e) }), o = e.media !== void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      className: "mds-notification-page-row" + (n ? "" : " mds-notification-page-row--read") + (i ? " mds-notification-page-row--pressed" : ""),
      "data-ds-row": "",
      role: "button",
      tabIndex: 0,
      onKeyDown: (d) => {
        (d.key === "Enter" || d.key === " ") && (d.preventDefault(), a(e));
      },
      ...s,
      children: [
        o ? /* @__PURE__ */ c("span", { className: "mds-notification-media", children: [
          e.media,
          e.stamp ? /* @__PURE__ */ t("span", { className: "mds-notification-stamp", "aria-hidden": "true", children: e.stamp }) : null
        ] }) : null,
        /* @__PURE__ */ c("span", { className: "mds-notification-page-body", children: [
          /* @__PURE__ */ c(
            "span",
            {
              className: "mds-notification-line" + (n ? " mds-type-notification-line-strong" : " mds-type-notification-line"),
              children: [
                n ? /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                  l("sr.unread"),
                  "، "
                ] }) : null,
                e.label
              ]
            }
          ),
          e.context ? /* @__PURE__ */ t("span", { className: "mds-notification-context", children: e.context }) : null
        ] }),
        e.time ? /* @__PURE__ */ t("span", { className: "mds-notification-time mds-type-notification-time", children: e.time }) : null,
        n ? /* @__PURE__ */ t("span", { className: "mds-notification-page-dot", "aria-hidden": "true" }) : null,
        e.due ? /* @__PURE__ */ t("span", { className: "mds-notification-due", children: e.due }) : null,
        e.result ? /* @__PURE__ */ t("span", { className: "mds-notification-result", children: e.result }) : e.actions && e.actions.length > 0 ? (
          /* §4: a button's press is the DECISION itself — it never
             opens the row's screen, so the pointer events stay inside
             the actions and never reach the row's own press ground. */
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-notification-actions",
              onPointerDown: (d) => d.stopPropagation(),
              onPointerUp: (d) => d.stopPropagation(),
              onPointerCancel: (d) => d.stopPropagation(),
              children: e.actions.slice(0, 2).map((d, m) => /* @__PURE__ */ t(
                p0,
                {
                  action: d,
                  filled: m === 0,
                  onFire: (p) => r(e, p)
                },
                m
              ))
            }
          )
        ) : null
      ]
    }
  );
}
function Pp({
  items: e,
  state: n = "idle",
  variant: a = "sheet",
  onPress: r,
  onMarkAllRead: i,
  emptyHint: s,
  onDismiss: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = j(() => /* @__PURE__ */ new Set()), [v, k] = j(() => /* @__PURE__ */ new Set()), N = B(/* @__PURE__ */ new Set());
  X(
    () => () => {
      for (const y of N.current) clearTimeout(y);
    },
    []
  );
  const w = (y) => {
    if (f.has(y)) return;
    const S = new Set(f);
    if (S.add(y), g(S), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const Z = new Set(v);
      Z.add(y), k(Z);
      const V = typeof document < "u" && parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
      ) || 120, T = setTimeout(() => {
        N.current.delete(T), k((R) => {
          const $ = new Set(R);
          return $.delete(y), $;
        });
      }, V);
      N.current.add(T);
    }
  }, b = (y) => {
    y.unread === !0 && w(y.value), r?.(y);
  }, x = (y, S) => {
    y.unread === !0 && w(y.value), S.onPress();
  }, P = () => {
    const y = e.filter((S) => S.unread === !0).map((S) => S.value);
    y.length !== 0 && (g((S) => {
      const C = new Set(S);
      for (const Z of y) C.add(Z);
      return C;
    }), i?.());
  }, A = B(null);
  He(() => {
    if (n === "loading") return;
    const y = A.current;
    if (!y) return;
    const S = y.closest(".mds-sheet-body") ?? (() => {
      let V = y.parentElement;
      for (; V; ) {
        const T = getComputedStyle(V).overflowY;
        if (T === "auto" || T === "scroll") return V;
        V = V.parentElement;
      }
      return null;
    })(), C = () => {
      const V = S ? S.getBoundingClientRect().top : 0;
      for (const T of y.querySelectorAll(".mds-notification-head")) {
        const R = S ? S.scrollTop > 0 && T.getBoundingClientRect().top <= V + 1 : T.getBoundingClientRect().top <= 1;
        T.classList.toggle("mds-notification-head--stuck", R);
      }
    };
    C();
    const Z = S ?? window;
    return Z.addEventListener("scroll", C, { passive: !0 }), window.addEventListener("resize", C), () => {
      Z.removeEventListener("scroll", C), window.removeEventListener("resize", C);
    };
  }, [n, e, a]);
  const H = [
    "mds-notification-center",
    a === "page" ? "mds-notification-center--page" : "",
    d
  ].filter(Boolean).join(" ");
  if (a === "page" && n === "empty")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: u,
        id: m,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ c("div", { className: "mds-notification-page-empty", children: [
          /* @__PURE__ */ t(qn, { className: "mds-notification-page-empty-mark", "aria-hidden": "true" }),
          /* @__PURE__ */ t("p", { className: "mds-type-label-strong", children: l("notify.emptyPage") }),
          s ? /* @__PURE__ */ t("p", { className: "mds-notification-page-empty-hint", children: s }) : null
        ] })
      }
    );
  if (a === "page" && n === "loading")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: u,
        id: m,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", ref: A, children: /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "caption" }) }),
          /* @__PURE__ */ t("div", { className: "mds-notification-page-card", "aria-hidden": "true", children: [0, 1, 2, 3, 4].map((y) => /* @__PURE__ */ t(jn, {}, y)) })
        ] }) })
      }
    );
  if (a === "page") {
    const y = u0.map((C) => ({
      key: C,
      items: e.filter((Z) => (Z.mode ?? "today") === C)
    })).filter((C) => C.items.length > 0), S = e.filter((C) => C.unread === !0 && !f.has(C.value)).length;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: u,
        id: m,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: A, children: y.map((C, Z) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t(
            h0,
            {
              title: l(
                C.key === "today" ? "title.today" : C.key === "yesterday" ? "notify.yesterday" : "notify.earlier"
              ),
              showMarkAll: Z === 0 && S >= 2,
              onMarkAllRead: P
            }
          ),
          /* @__PURE__ */ t("div", { className: "mds-notification-page-card", children: C.items.map((V) => {
            const T = V.unread === !0 && !f.has(V.value);
            return /* @__PURE__ */ t(
              f0,
              {
                item: V,
                unread: T,
                onOpen: b,
                onAction: x
              },
              V.value
            );
          }) })
        ] }, C.key)) })
      }
    );
  }
  const M = qa.map((y) => ({
    key: y,
    items: e.filter(
      (S) => (S.mode === "yesterday" ? "earlier" : S.mode ?? "today") === y
    )
  })).filter((y) => y.items.length > 0);
  return n === "empty" ? /* @__PURE__ */ t(
    Ce,
    {
      label: l("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: m,
      style: p,
      ref: u,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t(ua, { label: l("notify.empty") })
    }
  ) : n === "loading" ? /* @__PURE__ */ t(
    Ce,
    {
      label: l("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: m,
      style: p,
      ref: u,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: qa.map((y) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
        /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "caption" }) }),
        /* @__PURE__ */ c(Ee, { "aria-hidden": "true", children: [
          /* @__PURE__ */ t(jn, {}),
          /* @__PURE__ */ t(jn, {})
        ] })
      ] }, y)) })
    }
  ) : /* @__PURE__ */ t(
    Ce,
    {
      label: l("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: m,
      style: p,
      ref: u,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: A, children: M.map((y) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: l(y.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: y.items.length })
        ] }),
        /* @__PURE__ */ t(Ee, { children: y.items.map((S) => {
          const C = S.unread === !0 && !f.has(S.value), Z = v.has(S.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              dt,
              {
                leading: S.leading,
                label: C ? /* @__PURE__ */ c(ee, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    l("sr.unread"),
                    "، "
                  ] }),
                  S.label
                ] }) : S.label,
                value: C || Z ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (Z ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: S.time,
                className: "mds-notification-row" + (C ? "" : " mds-notification-row--read"),
                onPress: () => b(S)
              },
              S.value
            )
          );
        }) })
      ] }, y.key)) })
    }
  );
}
const Mp = [
  "default",
  "loading",
  "empty",
  "pressedRead",
  "page",
  "pageWithActions",
  "pageResult",
  "pageMarkAllRead",
  "pageEmpty"
], Gt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function g0() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: Gt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: Gt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: Gt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: Gt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Hp({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = B(null), [d, m] = j(!1);
  X(() => {
    const u = o.current;
    if (!u) return;
    const h = () => m(u.scrollTop > 0);
    return h(), u.addEventListener("scroll", h, { passive: !0 }), () => u.removeEventListener("scroll", h);
  }, []);
  const p = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: p,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (d ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(g0, {}),
              /* @__PURE__ */ t(_r, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: o, children: e })
      ]
    }
  );
}
const Cp = [
  "default",
  "scrolled"
];
function b0(e) {
  return e.state ?? "next";
}
function Bp({ items: e, label: n, ref: a, ...r }) {
  return /* @__PURE__ */ t(
    "ol",
    {
      ref: a,
      className: "mds-step-list",
      "aria-label": `${n} · ${l("steps-count", { n: e.length })}`,
      ...r,
      children: e.map((i, s) => {
        const o = b0(i);
        return /* @__PURE__ */ c(
          "li",
          {
            className: `mds-step-list-item mds-step-list-item--${o}`,
            "aria-current": o === "now" ? "step" : void 0,
            children: [
              /* @__PURE__ */ t("span", { className: "mds-step-list-circle", "aria-hidden": "true", children: s + 1 }),
              /* @__PURE__ */ t("span", { className: "mds-step-list-label", children: i.label })
            ]
          },
          s
        );
      })
    }
  );
}
const Zn = l("start.stepBrowser"), Ln = l("start.stepGoogle"), za = l("start.stepEmail"), Tp = ["early", "mid", "last", "single"], jp = {
  early: [{ label: Zn }],
  mid: [
    { label: Zn, state: "done" },
    { label: Ln, state: "now" },
    { label: za, state: "next" }
  ],
  last: [
    { label: Zn, state: "done" },
    { label: Ln, state: "done" },
    { label: za, state: "done" }
  ],
  single: [{ label: Ln, state: "now" }]
};
function Zp({
  variant: e = "choice",
  label: n,
  line: a,
  art: r,
  selected: i = !1,
  ref: s,
  type: o = "button",
  onPress: d,
  ...m
}) {
  const { isPressed: p, pressProps: u } = Q({ onPress: d }), h = [
    "mds-start-card",
    `mds-start-card--${e}`,
    i ? "mds-start-card--selected" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: s,
      type: o,
      className: h + (p ? " mds-start-card--pressed" : ""),
      "aria-pressed": e === "choice" ? i : void 0,
      "aria-label": e === "choice" && i ? l("startCard.selectedSr", { label: n }) : void 0,
      ...u,
      ...m,
      children: [
        /* @__PURE__ */ t("span", { className: `mds-start-card-art mds-start-card-art--${e}${e === "tile" ? " mds-art-fill" : ""}`, "aria-hidden": "true", children: r }),
        /* @__PURE__ */ c("span", { className: "mds-start-card-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-start-card-label mds-type-title-card", children: n }),
          /* @__PURE__ */ t("span", { className: "mds-start-card-line", children: a })
        ] }),
        e === "choice" ? /* @__PURE__ */ t("span", { className: "mds-start-card-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, {}) }) : null
      ]
    }
  );
}
function Lp({
  variant: e = "band",
  art: n,
  label: a,
  paused: r = !1,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      className: `mds-start-art mds-start-art--${e}`,
      "data-paused": r ? "true" : "false",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-start-art-frame mds-art-fill", role: "img", "aria-label": a, children: n })
    }
  );
}
const sn = 1, Gn = 3;
function k0(e, n, a) {
  const r = (a - 1) / 2, i = (s) => Math.min(r, Math.max(-r, s));
  return { x: i(e), y: i(n) };
}
function v0(e) {
  return Math.min(Gn, Math.max(sn, e));
}
function $p({
  shape: e = "square",
  label: n,
  src: a,
  alt: r,
  value: i,
  onChange: s,
  ref: o,
  ...d
}) {
  const [m, p] = j({ x: 0, y: 0, scale: 1 }), u = i ?? m, h = B(null), f = B(null), g = he(
    (b) => {
      const x = { ...k0(b.x, b.y, b.scale), scale: v0(b.scale) };
      i || p(x), s?.(x);
    },
    [s, i]
  ), v = (b) => {
    b.pointerType === "mouse" && b.button !== 0 || (f.current = { id: b.pointerId, lastX: b.clientX, lastY: b.clientY }, b.target.setPointerCapture?.(b.pointerId));
  }, k = (b) => {
    const x = f.current;
    if (!x || x.id !== b.pointerId || !h.current) return;
    const A = h.current.getBoundingClientRect().width || 1;
    g({
      ...u,
      x: u.x - (b.clientX - x.lastX) / A,
      y: u.y - (b.clientY - x.lastY) / A
    }), x.lastX = b.clientX, x.lastY = b.clientY;
  }, N = (b) => {
    f.current?.id === b.pointerId && (f.current = null);
  }, w = (b) => {
    const x = 8 / (h.current?.getBoundingClientRect().width || 296);
    b.key === "ArrowUp" ? (g({ ...u, y: u.y - x }), b.preventDefault()) : b.key === "ArrowDown" ? (g({ ...u, y: u.y + x }), b.preventDefault()) : b.key === "ArrowRight" ? (g({ ...u, x: u.x + x }), b.preventDefault()) : b.key === "ArrowLeft" ? (g({ ...u, x: u.x - x }), b.preventDefault()) : b.key === "+" || b.key === "=" ? (g({ ...u, scale: u.scale + 0.1 }), b.preventDefault()) : b.key === "-" && (g({ ...u, scale: u.scale - 0.1 }), b.preventDefault());
  };
  return X(() => () => {
    f.current = null;
  }, []), /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      className: `mds-photo-crop mds-photo-crop--${e}`,
      ...d,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: h,
            className: "mds-photo-crop-stage",
            role: "application",
            "aria-label": `${n} · ${l("photo.crop.hint")}`,
            tabIndex: 0,
            onKeyDown: w,
            onPointerDown: v,
            onPointerMove: k,
            onPointerUp: N,
            onPointerCancel: N,
            children: [
              /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-photo-crop-photo",
                  src: a,
                  alt: r,
                  draggable: !1,
                  style: {
                    /* الإزاحة بنِسَب من ضلع المسرح (الوحدة = ضلع الإطار) —
                       نسب الصورة نفسها لا تصلح لأن أبعادها مستقلة. */
                    transform: `translate(${(-u.x * 100).toFixed(3)}cqw, ${(-u.y * 100).toFixed(3)}cqh) scale(${u.scale.toFixed(3)})`
                  }
                }
              ),
              /* @__PURE__ */ t("span", { className: "mds-photo-crop-frame", "aria-hidden": "true" })
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-photo-crop-zoom", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": l("photo.crop.zoomOut"),
              onClick: () => g({ ...u, scale: u.scale - 0.2 }),
              children: "−"
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-photo-crop-track",
              role: "slider",
              "aria-label": l("photo.crop.zoom"),
              "aria-valuemin": sn,
              "aria-valuemax": Gn,
              "aria-valuenow": Number(u.scale.toFixed(2)),
              tabIndex: 0,
              onKeyDown: w,
              children: /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-photo-crop-track-fill",
                  style: { inlineSize: `${(u.scale - sn) / (Gn - sn) * 100}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": l("photo.crop.zoomIn"),
              onClick: () => g({ ...u, scale: u.scale + 0.2 }),
              children: "+"
            }
          )
        ] })
      ]
    }
  );
}
const x0 = Te.quality["menu-max-options"];
function Fr({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  layout: s,
  cells: o,
  allLabel: d,
  allFiltersLabel: m,
  appliedCount: p,
  onAllFilters: u,
  onCellOpen: h,
  onChipOpen: f,
  counter: g,
  className: v,
  id: k,
  style: N,
  ref: w,
  ...b
}) {
  if (s === "cells") {
    if (d === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      A0,
      {
        ref: w,
        cells: o ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: i,
        allLabel: d,
        allFiltersLabel: m,
        appliedCount: p,
        onAllFilters: u,
        onCellOpen: h,
        className: v,
        id: k,
        style: N,
        rest: b
      }
    );
  }
  if (s === "links" && e.length > 6)
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  return /* @__PURE__ */ t(
    y0,
    {
      ref: w,
      leading: e,
      value: n,
      disabled: r,
      label: i,
      toggle: (P) => {
        const A = n.includes(P) ? n.filter((H) => H !== P) : [...n, P];
        a(A);
      },
      links: s === "links",
      counter: s === "links" ? void 0 : g,
      appliedCount: p,
      onAllFilters: u,
      onChipOpen: f,
      className: v,
      id: k,
      style: N,
      rest: b
    }
  );
}
function y0({
  leading: e,
  value: n,
  disabled: a,
  label: r,
  toggle: i,
  links: s,
  counter: o,
  appliedCount: d,
  onAllFilters: m,
  onChipOpen: p,
  className: u,
  id: h,
  style: f,
  rest: g,
  ref: v
}) {
  const k = B(null), N = (b) => {
    k.current = b, typeof v == "function" ? v(b) : v && typeof v == "object" && (v.current = b);
  }, w = () => {
    const b = k.current;
    if (!b) return;
    const x = Te.layout["scroll-peek-min"], P = Te.layout["chip-gap"], A = b.querySelector(":scope > .mds-filter-chip");
    if (!A || b.scrollWidth <= b.clientWidth + 1) {
      A && A.classList.remove("mds-filter-chip--peek-lead"), b.scrollLeft = 0;
      return;
    }
    A.classList.add("mds-filter-chip--peek-lead");
    const H = b.getBoundingClientRect(), M = getComputedStyle(b).direction === "rtl", y = [...b.querySelectorAll(":scope > .mds-filter-chip")].map((C) => C.getBoundingClientRect()), S = y.filter((C) => M ? C.left < H.left - 1 && C.right > H.left : C.right > H.right + 1 && C.left < H.right)[0];
    if (S) {
      const C = M ? S.right - H.left : H.right - S.left;
      if (C >= x - 0.5) return;
      const Z = Math.ceil(x - C);
      b.scrollLeft = b.scrollLeft + (M ? -Z : Z);
    } else {
      const C = y.filter((R) => R.left >= H.left && R.right <= H.right), Z = C[C.length - 1], V = Z ? M ? Z.left - H.left : H.right - Z.right : 0, T = Math.ceil(Math.min(x + V, x + P));
      b.scrollLeft = b.scrollLeft + (M ? -T : T);
    }
  };
  return He(w, [e, n]), X(() => {
    const b = k.current;
    if (!b || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => requestAnimationFrame(w));
    x.observe(b);
    for (const A of b.querySelectorAll(":scope > .mds-filter-chip"))
      x.observe(A);
    const P = document.fonts;
    return P && P.ready.then(() => w()), () => x.disconnect();
  }, []), /* @__PURE__ */ c(
    "div",
    {
      ref: N,
      id: h,
      style: f,
      className: ["mds-filter-chips", s ? "mds-filter-chips--links" : "", u].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      "data-ds-check": "filter-chips",
      ...g,
      children: [
        e.map((b) => /* @__PURE__ */ t(
          w0,
          {
            chip: b,
            selected: n.includes(b.value),
            disabled: a || b.disabled === !0,
            onToggle: i,
            onChipOpen: p
          },
          b.value
        )),
        o ? /* @__PURE__ */ t(
          N0,
          {
            label: o.label,
            count: d ?? 0,
            disabled: a === !0,
            onPress: m
          }
        ) : null
      ]
    }
  );
}
function w0({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r,
  onChipOpen: i
}) {
  const s = e.variant === "select", o = s && e.selectedLabel !== void 0, d = s ? o === !0 : n, { isPressed: m, pressProps: p } = Q({
    onPress: () => {
      s ? i?.(e) : r(e.value);
    },
    disabled: a
  }), u = [
    "mds-filter-chip",
    d ? "mds-filter-chip--selected" : "",
    m ? "mds-filter-chip--pressed" : "",
    s && e.open ? "mds-filter-chip--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: u,
      "aria-pressed": s ? void 0 : n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...p,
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
function N0({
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
        /* @__PURE__ */ t(Oo, { size: 16, className: "mds-filter-chip-counter-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: i ? `${e} · ${n}` : e })
      ]
    }
  );
}
function A0({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: i,
  label: s,
  allLabel: o,
  allFiltersLabel: d,
  appliedCount: m,
  onAllFilters: p,
  onCellOpen: u,
  className: h,
  id: f,
  style: g,
  rest: v
}) {
  const k = n.length > 4, N = k ? n.slice(0, 3) : n, [w, b] = j(null), x = B(null), P = (A, H) => {
    H === "" ? (r(a.filter((M) => M !== A.value)), A.menu?.onClear?.()) : r([...a.filter((M) => M !== A.value), H]), b(null);
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (A) => {
        x.current = A, typeof e == "function" ? e(A) : e && (e.current = A);
      },
      id: f,
      style: g,
      className: ["mds-filter-cells", h].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips-cells",
      ...v,
      children: [
        N.map((A, H) => /* @__PURE__ */ t(
          S0,
          {
            cell: A,
            selectedValue: a.find((M) => M === A.value) ?? null,
            selectedLabel: A.selectedLabel,
            allLabel: o,
            disabled: i || A.disabled === !0,
            open: w === A.value,
            onOpenChange: (M) => b(M ? A.value : null),
            onChoose: (M) => P(A, M),
            onCellOpen: u
          },
          `cell-${H}`
        )),
        k && d ? /* @__PURE__ */ t(
          H0,
          {
            label: d,
            count: m ?? 0,
            allZeroLabel: o,
            disabled: i,
            onPress: p
          }
        ) : null
      ]
    }
  );
}
function S0({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: i,
  open: s,
  onOpenChange: o,
  onChoose: d,
  onCellOpen: m
}) {
  const { isPressed: p, pressProps: u } = Q({
    onPress: () => {
      g ? o(!s) : m?.(e);
    },
    disabled: i
  }), h = B(null), f = e.menu, g = !i && f !== void 0 && f.options.length <= x0, v = n !== null;
  if (e.shortLabel !== void 0 && e.selectedLabel === void 0)
    throw new Error("FilterChips: shortLabel needs its full name — set selectedLabel too (the reader hears it).");
  const k = e.label, N = v && a ? [k, a].join(l("sr.listSeparator")) : [k, r].join(l("sr.listSeparator")), w = [
    "mds-filter-cell",
    v ? "mds-filter-cell--selected" : "",
    p ? "mds-filter-cell--pressed" : "",
    s ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: h,
        type: "button",
        className: w,
        disabled: i,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": N,
        "data-ds-check": "filter-cell",
        ...u,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: k }),
            g ? /* @__PURE__ */ t(ot, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: v && e.shortLabel ? e.shortLabel : v && a ? a : r })
        ]
      }
    ),
    g && s ? /* @__PURE__ */ t(
      P0,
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
function P0({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: i
}) {
  const s = B(null), o = B(null), [d, m] = j(null), [p, u] = j(!1), h = n.size, f = h === "wide" ? Te.size["menu-width-wide"] : h === "standard" ? Te.size["menu-width"] : null;
  He(() => {
    const N = e.current, w = s.current;
    if (!N || !w) return;
    const b = N.getBoundingClientRect(), x = window.innerWidth, P = window.innerHeight, A = Te.layout["screen-margin-phone"], H = Te.size["menu-min-width"], M = Te.layout["chip-gap"], y = f ?? Math.max(b.width, H, w.offsetWidth), S = (N.ownerDocument.documentElement.dir || "ltr") === "rtl";
    let C;
    if (S) {
      let $ = Math.min(b.right, x - A);
      $ - y < A && ($ = Math.min(x - A, A + y)), C = $ - y;
    } else
      C = b.left, C + y > x - A && (C = Math.max(A, x - A - y));
    const Z = P - b.bottom, V = w.offsetHeight, T = Z < V + M && b.top > V + M, R = T ? P - b.top + M : b.bottom + M;
    if (m({ left: C, block: R, above: T }), u(f === null && V > P * 0.7), f !== null && o.current) {
      const $ = Math.max(0, P - b.bottom - M - A);
      o.current.style.maxHeight = `${Math.min(
        $,
        parseFloat(getComputedStyle(o.current).maxHeight) || $
      )}px`;
    }
  }, [e, n, f]), X(() => {
    d !== null && o.current && (o.current.querySelector('[aria-selected="true"]') ?? o.current.querySelector('[role="option"]'))?.focus();
  }, [d]), X(() => {
    const N = (w) => {
      w.key === "Escape" && i();
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [i]);
  const g = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], v = (N) => {
    r(N), e.current?.focus();
  }, k = /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: o, role: "listbox", tabIndex: -1, children: g.map((N) => {
    const w = N.value !== "" && N.value === a;
    return /* @__PURE__ */ t(
      M0,
      {
        option: N,
        selected: w,
        stacked: f !== null,
        onChoose: () => v(N.value)
      },
      N.value
    );
  }) }) });
  return p ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: s, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: k }) }) : /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (N) => {
          N.preventDefault(), N.stopPropagation(), i();
        }
      }
    ),
    /* @__PURE__ */ t(
      "div",
      {
        className: [
          "mds-filter-menu",
          d ? "" : "mds-filter-menu--placing",
          d?.above ? "mds-filter-menu--above" : "",
          f !== null ? "mds-filter-menu--fixed" : "",
          h === "standard" ? "mds-filter-menu--width-standard" : "",
          h === "wide" ? "mds-filter-menu--width-wide" : ""
        ].filter(Boolean).join(" "),
        ref: s,
        role: "presentation",
        style: d ? { left: d.left, insetBlockStart: d.block } : void 0,
        children: k
      }
    )
  ] });
}
function M0({
  option: e,
  selected: n,
  stacked: a,
  onChoose: r
}) {
  const { isPressed: i, pressProps: s } = Q({ onPress: r, disabled: e.disabled === !0 }), o = [
    "mds-filter-menu-option",
    n ? "mds-filter-menu-option--selected" : "",
    i ? "mds-filter-menu-option--pressed" : "",
    a ? "mds-filter-menu-option--stacked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      role: "option",
      "aria-selected": n === !0,
      "aria-disabled": e.disabled === !0 || void 0,
      tabIndex: -1,
      className: o,
      ...s,
      children: a ? (
        /* §2.2: الاسم، وتحته الشرح — the name's line carries the chosen
           mark at its end, the explanation spans under it. */
        /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c("span", { className: "mds-filter-menu-option-line", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-filter-menu-option-value",
                  n ? "mds-strong-line" : ""
                ].filter(Boolean).join(" "),
                children: e.label
              }
            ),
            n ? /* @__PURE__ */ t(_e, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
          ] }),
          e.caption ? /* @__PURE__ */ t("span", { className: "mds-filter-menu-option-caption", children: e.caption }) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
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
      ] })
    }
  );
}
function H0({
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
const Vp = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips",
  "selectChips",
  "counterChip"
];
function ha({ children: e, className: n, id: a, style: r, ref: i, ...s }) {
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
const Rp = [
  "default",
  "inSurface"
], hn = 80, Or = Te.size["dot-signal"] / 2, C0 = Te.border["signal-line"], yt = Or + C0 / 2;
function B0(e, n, a = "period") {
  const r = e.length, i = Math.min(...e), s = Math.max(...e), o = a === "zero" ? 0 : i, d = s - o, m = (h) => r === 1 ? hn - yt : yt + h / (r - 1) * (hn - 2 * yt), p = (h) => d === 0 ? a === "zero" ? n - yt : n / 2 : yt + (1 - (h - o) / d) * (n - 2 * yt);
  return { points: e.map((h, f) => `${m(f).toFixed(2)},${p(h).toFixed(2)}`).join(" "), endX: m(r - 1), endY: p(e[r - 1]) };
}
function qr({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: o,
  baseline: d = "period"
}) {
  const m = i ?? Te.size["sparkline-height"], p = !r && e.length >= 1 ? B0(e, m, d) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${hn} ${m}`,
      width: s ? "100%" : hn,
      height: m,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        p && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: p.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        p ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${p.endX.toFixed(2)} ${p.endY.toFixed(2)} L ${p.endX.toFixed(2)} ${p.endY.toFixed(2)}`,
              strokeWidth: o ?? Te.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: p.endX, cy: p.endY, r: Or }) : null
      ]
    }
  );
}
function Ep({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  valueVariant: s = "number-lg",
  valueTone: o = "neutral",
  valueSlot: d = "number",
  trailing: m,
  draft: p,
  tone: u = "start",
  corner: h,
  contentHeight: f = !1,
  align: g = "start",
  direction: v,
  status: k,
  amountBand: N,
  empty: w = !1,
  landed: b,
  onLandedEnd: x,
  onPress: P,
  disabled: A = !1,
  className: H,
  id: M,
  style: y,
  ref: S,
  ...C
}) {
  const { isPressed: Z, pressProps: V } = Q({ onPress: () => P?.(), disabled: A });
  lt(b, x);
  const T = d !== "none", { hidden: R } = Ie(), $ = p !== void 0, _ = i != null && typeof i != "string", G = i === void 0 ? xe().missingGlyph : _ ? i : R && $ ? xe().hiddenGlyph : i, L = Dt(_t(typeof i == "string" ? i : void 0), {
    enabled: !_ && !(R && $),
    raw: typeof i == "string" ? i : void 0
  }), I = (K) => K === void 0 ? xe().missingGlyph : R && $ ? xe().hiddenGlyph : K, Y = [
    "mds-tile",
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched. */
    h === void 0 ? `mds-tile--${u}` : "",
    /* القرار 79(أ) / ف8: contentHeight drops the fixed 152 floor —
     * the height follows the content and the row squares stretch to
     * the tallest (the grid's written align-items: stretch). */
    f ? "mds-tile--height-content" : "",
    /* القرار 88 (بطاقات المال §6): the money-tile variant + the
     * amount band (§2) — both classes carry CSS anatomy only; the
     * value itself is the host's Money node (size="inherit"). */
    g === "center" ? "mds-tile--center" : "",
    N ? `mds-tile--amount-${N}` : "",
    /* القرار 89 (micro-r3-2/5-funds §2/§8 — MICRO-FUNDS-1.0): the
     * EMPTY ghost — the dashed frame that keeps the second fund's
     * place («أضف الحساب»/«افصل الحساب»). CSS anatomy only; the word
     * and the sub-line are the label and the trailing. */
    w ? "mds-tile--empty" : "",
    Z ? "mds-tile--pressed" : "",
    A ? "mds-tile--disabled" : "",
    H
  ].filter(Boolean).join(" "), O = e ?? (v ? /* @__PURE__ */ t(
    "span",
    {
      className: [
        "mds-tile-money-circle",
        v === "in" ? "mds-tile-money-circle--in" : "mds-tile-money-circle--out",
        R ? "mds-tile-money-circle--hidden" : ""
      ].filter(Boolean).join(" "),
      children: v === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {})
    }
  ) : null);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: S,
      id: M,
      style: y,
      type: "button",
      className: Y,
      disabled: A,
      "data-ds-exempt": A ? void 0 : "",
      ...h !== void 0 ? { "data-ds-corner": h } : {},
      ...V,
      "data-ds-check": "tile",
      ...rt({ landed: b }),
      ...C,
      children: w ? (
        /* القرار 89 (micro-r3-2/5-funds §2 — MICRO-FUNDS-1.0): the ghost
         * card — the icon and the word (label) on one centered row, the
         * sub-line (trailing) under it, all inside the dashed frame; NO
         * name row, NO value slot, NO word-line reservation (the ghost
         * reads nothing — it IS the action: «أضف الحساب»/«افصل الحساب»). */
        /* @__PURE__ */ c("span", { className: "mds-tile-ghost", children: [
          /* @__PURE__ */ c("span", { className: "mds-tile-ghost-main", children: [
            e ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-icon", "aria-hidden": "true", children: e }) : null,
            /* @__PURE__ */ t("span", { className: "mds-tile-ghost-word", children: n })
          ] }),
          m ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-sub mds-type-caption", children: pe({ text: m }) }) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          O ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: O }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          p ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            qr,
            {
              values: p,
              hidden: R,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          T ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-tile-value",
                /* القرار 75(ج): the fund tile's Money line + the negative
                 * balance's problem tone (text color only — never a
                 * background). */
                s === "amount-row" ? "mds-tile-value--amount-row" : "",
                o === "problem" ? "mds-tile-value--problem" : "",
                L.n !== null ? "mds-value-swap" : ""
              ].filter(Boolean).join(" "),
              ..._ ? {} : L.attrs,
              children: _ ? G : /* @__PURE__ */ c(ee, { children: [
                L.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: I(L.from ?? void 0) }) }, `o${L.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: I(typeof i == "string" ? i : void 0) }) }, `n${L.n ?? 0}`),
                L.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${L.n}`) : null
              ] })
            }
          ) : null,
          g === "center" || m ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: k ?? (m ? pe({ text: m }) : null) }) : null
        ] })
      ] })
    }
  );
}
const Ip = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled",
  "contentHeight",
  "moneyCenter",
  "moneyWithStatus",
  "moneyEmpty"
];
function T0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Xt({ value: e }) {
  const { hidden: n } = Ie(), r = e === void 0 ? xe().missingGlyph : n ? xe().hiddenGlyph : null, { whole: i, cents: s } = T0(e ?? xe().missingGlyph), o = (e ?? "").length > 9, [d, m] = j(!1), p = B(null);
  return He(() => {
    const f = p.current, g = f?.closest(".mds-hero-amount") ?? f?.parentElement;
    if (!g || !f) return;
    const v = document.createElement("span");
    v.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", v.setAttribute("aria-hidden", "true"), v.dir = "ltr", v.textContent = r !== null ? r : `${i}${s}`;
    const k = f.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && v.appendChild(k.cloneNode(!0)), f.appendChild(v);
    const N = v.offsetWidth > g.clientWidth + 1;
    v.remove(), m((w) => w === N ? w : N);
  }), /* @__PURE__ */ t("span", { ref: p, className: `mds-hero-value ${o || d ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Wa({
  values: e,
  fill: n = !1,
  baseline: a
}) {
  const { hidden: r } = Ie(), i = B(null), [s, o] = j(
    Te.size["hero-sparkline-height"]
  );
  return He(() => {
    if (!n) return;
    const d = i.current;
    if (!d) return;
    const m = () => {
      const u = d.getBoundingClientRect().height;
      u > 0 && o((h) => Math.abs(h - u) < 1 ? h : u);
    };
    if (m(), typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(m);
    return p.observe(d), () => p.disconnect();
  }, [n]), /* @__PURE__ */ t(
    "span",
    {
      ref: i,
      className: "mds-hero-sparkline" + (n ? " mds-hero-headline-spark" : ""),
      "aria-hidden": "true",
      children: /* @__PURE__ */ t(
        qr,
        {
          values: e,
          hidden: r,
          height: n ? s : Te.size["hero-sparkline-height"],
          fullWidth: !0,
          baseline: a,
          lineClassName: "mds-hero-sparkline-line",
          dotClassName: "mds-hero-sparkline-dot",
          dotSize: Te.size["chart-now-point"]
        }
      )
    }
  );
}
function j0({ action: e }) {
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
function Dp({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: o,
  draft: d,
  draftScale: m,
  layout: p = "stack",
  actions: u,
  onDismiss: h,
  onChange: f,
  className: g,
  id: v,
  style: k,
  ref: N,
  ...w
}) {
  const { isPressed: b, pressProps: x } = Q({ onPress: () => h?.() }), { hidden: P } = Ie(), A = a === "status", H = P && n !== void 0 && !A, M = Dt(_t(n), {
    enabled: !A && !H && !r,
    raw: n,
    onAnchor: !0
  }), y = p === "headline", S = y ? (u ?? []).slice(0, 2) : [], C = B(null), [Z, V] = j(!1);
  He(() => {
    if (!y || !s) return;
    const $ = C.current;
    if (!$) return;
    const _ = () => {
      const I = C.current;
      if (!I) return;
      const Y = I.querySelector(".mds-hero-headline-name"), O = I.querySelector(".mds-hero-headline-diff");
      if (!Y || !O) {
        V((re) => re === !1 ? re : !1);
        return;
      }
      const K = O.style.flexBasis;
      O.style.flexBasis = "auto";
      const ie = Y.getBoundingClientRect(), ge = O.getBoundingClientRect(), ce = ie.height === 0 && ge.height === 0 ? !1 : ge.top >= ie.bottom - 2 || ge.bottom <= ie.top + 2;
      O.style.flexBasis = K, V((re) => re === ce ? re : ce);
    };
    if (_(), document.fonts?.ready?.then(() => _()).catch(() => {
    }), typeof ResizeObserver > "u") return;
    const G = new ResizeObserver(_);
    if (G.observe($), typeof MutationObserver > "u") return;
    const L = new MutationObserver(_);
    return L.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["style"]
    }), () => {
      G.disconnect(), L.disconnect();
    };
  }, [y, s, e]);
  const T = !A && !P && typeof n == "string" && (n.trim().startsWith("-") || n.trim().startsWith("−")), R = [
    "mds-hero-surface",
    A ? "mds-hero-surface--status" : "",
    y ? "mds-hero-surface--headline" : "",
    y && !S.length ? "mds-hero-surface--no-actions" : "",
    y && s ? "mds-hero-surface--with-diff" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "section",
    {
      ref: N,
      id: v,
      style: k,
      className: R,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...w,
      children: y ? (
        /* ============================================================
         * لوحة المؤشرات §2.1/§2.4 — ترتيب القسم 2 حرفياً: الاسم والفرق
         * والعين، فالرقم والمصدر، فخط التراكوتا (ما يبقى من الارتفاع)،
         * فالفاصل، فالزران (إن وجدا). التحميل (§2.2): الاسم ظاهر
         * والفرق والمصدر غائبان ومكان التراكوتا محجوز والفاصل ظاهر
         * والزران يعملان — فلا شيء يتحرك.
         * ========================================================== */
        /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c(
            "div",
            {
              className: "mds-hero-headline",
              ref: C,
              "data-diff-below": Z ? "on" : void 0,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-hero-headline-name mds-type-title-section", children: e }),
                r || !s ? null : /* @__PURE__ */ t("span", { className: "mds-hero-headline-diff mds-type-caption", children: s }),
                A ? null : /* @__PURE__ */ t(
                  wa,
                  {
                    className: "mds-hero-toggle",
                    onChange: f
                  }
                )
              ]
            }
          ),
          r ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount mds-hero-amount--headline", children: /* @__PURE__ */ t(ne, { variant: "hero" }) }),
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-hero-headline-spark mds-hero-headline-spark--placeholder",
                "aria-hidden": "true"
              }
            )
          ] }) : /* @__PURE__ */ c(ee, { children: [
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
                              children: /* @__PURE__ */ t(Xt, { value: M.from ?? void 0 })
                            },
                            `o${M.n}`
                          ) : null,
                          /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-new",
                              children: /* @__PURE__ */ t(Xt, { value: n })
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
                    b ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...x,
                  children: o
                }
              ) : null,
              H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden }) : null
            ] }),
            d ? /* @__PURE__ */ t(Wa, { values: d, fill: !0, baseline: m }) : /* @__PURE__ */ t("span", { className: "mds-hero-headline-spark", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-hero-divider", "aria-hidden": "true" }),
          S.length ? /* @__PURE__ */ t(
            "div",
            {
              className: "mds-hero-actions",
              role: "group",
              "aria-label": l("hero.shortcutsSr"),
              children: S.map(($) => /* @__PURE__ */ t(j0, { action: $ }, $.label))
            }
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          T ? /* @__PURE__ */ t(Se, { tone: "problem", label: l("money.badgeBelowZero") }) : null,
          A ? null : /* @__PURE__ */ t(
            wa,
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
          /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(ne, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
            A ? (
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
                            children: /* @__PURE__ */ t(Xt, { value: M.from ?? void 0 })
                          },
                          `o${M.n}`
                        ) : null,
                        /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-new",
                            children: /* @__PURE__ */ t(Xt, { value: n })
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
                    b ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...x,
                  children: o
                }
              ) : null
            ] })
          ) : null,
          d ? /* @__PURE__ */ t(Wa, { values: d, baseline: m }) : null
        ] })
      ] })
    }
  );
}
const _p = [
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
function Fp({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: o,
  children: d,
  onPress: m,
  landed: p,
  onLandedEnd: u,
  presence: h,
  onPresenceEnd: f,
  disabled: g = !1,
  className: v,
  id: k,
  style: N,
  ref: w,
  ...b
}) {
  const { isPressed: x, pressProps: P } = Q({ onPress: () => m?.(), disabled: g });
  lt(p, u);
  const A = m !== void 0 || o !== void 0, H = d != null, M = o ? "a" : A ? "button" : "div", y = [
    "mds-object-card",
    x ? "mds-object-card--pressed" : "",
    g ? "mds-object-card--disabled" : "",
    H ? "mds-object-card--with-action" : "",
    A ? "" : "mds-object-card--passive",
    v
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: w, id: k, style: N, className: ["mds-object-card-wrap", g ? "mds-object-card-wrap--disabled" : "", v].filter(Boolean).join(" "), "data-ds-check": "object-card", ...rt({ id: k, landed: p, presence: h }), onAnimationEnd: kt(f), ...b, children: [
    /* @__PURE__ */ c(
      M,
      {
        className: y,
        href: o,
        type: M === "button" ? "button" : void 0,
        disabled: M === "button" ? g : void 0,
        ...A ? P : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Re, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? pe({ text: r }) : r }) : null,
            i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? (
              /* ع4: أرقام القيمة وحدها في العزل المشترك والحرف خارجه —
                 عزل السطر كله بـbdi ltr كان يقلب «11:00 ص» إلى «ص 11:00». */
              pe({ text: i })
            ) : (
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
const Op = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Z0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function L0({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const { isPressed: g, pressProps: v } = Q({ onPress: () => o?.() }), { hidden: k } = Ie(), N = fn(a), w = k && !N && a !== void 0 && a !== null && !d, b = N ? null : a, x = Dt(_t(b), {
    enabled: !w && !d && !N,
    raw: b
  }), P = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: p, style: u, className: P, "data-ds-check": "metric", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : w ? /* @__PURE__ */ c(ee, { children: [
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
    ] }) : N ? /* @__PURE__ */ c(ee, { children: [
      a,
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) : /* @__PURE__ */ c(ee, { children: [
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
            x.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: Ua(x.from) }, `o${x.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: Ua(b) }, `n${x.n ?? 0}`),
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
        ...v,
        children: s
      }
    ) : null
  ] });
}
function Ua(e) {
  const { whole: n, cents: a } = Z0(e ?? "—");
  return /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const qp = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function zp({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    L0,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const Wp = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], $n = /* @__PURE__ */ new Set(), zr = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    zr.seen = !0;
  },
  !0
);
const $0 = Le("motion.press-cancel-px"), Kt = { current: null };
function Up({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = B(null), f = B(null), g = B(null), [v, k] = j(e ? "shown" : "hidden"), [N, w] = j(e);
  e !== N && (w(e), e && v !== "shown" ? k("shown") : !e && v === "shown" && k("closing"));
  const b = v !== "hidden", x = v === "closing", [P, A] = j(!1), [H, M] = j(!1), [y, S] = j(!1), [C, Z] = j(0), V = B(a);
  X(() => {
    V.current = a;
  }, [a]);
  const T = B(r);
  X(() => {
    T.current = r;
  }, [r]);
  const R = B(null), $ = B(0), _ = B(0), G = B(!1), L = B(!1), [I] = j(() => /* @__PURE__ */ Symbol("side-panel")), Y = he(() => {
    const W = f.current;
    return !W || typeof window > "u" ? 1 : window.getComputedStyle(W).direction === "ltr" ? -1 : 1;
  }, []), O = he((W) => {
    k("hidden"), A(!1), Z(0), M(!1), S(!1), G.current = !1, R.current?.focus?.(), W && V.current?.(), T.current?.();
  }, []), K = B(!1), ie = he(() => {
    L.current || (K.current = !0, k((W) => W === "shown" ? "closing" : W));
  }, []), ge = B(() => {
  });
  X(() => {
    ge.current = ie;
  }, [ie]);
  const ce = B(Y);
  X(() => {
    ce.current = Y;
  }, [Y]), X(() => {
    if (v !== "closing") return;
    const W = K.current;
    K.current = !1;
    const fe = f.current, de = g.current;
    fe && (fe.style.transform = `translateX(${100 * ce.current()}%)`), de && (de.style.opacity = "0");
    let le = !1, E = null, te = null, oe = null;
    const q = () => {
      le || D || (D = !0, E && te && E.removeEventListener("transitionend", te), oe !== null && clearTimeout(oe), O(W));
    };
    let D = !1;
    const U = typeof requestAnimationFrame == "function" ? (se) => requestAnimationFrame(se) : (se) => setTimeout(se, 0), F = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", ae = parseFloat(F), me = Number.isNaN(ae) ? 0 : Math.ceil((F.includes("ms") ? ae : ae * 1e3) * 4) + 120;
    return oe = setTimeout(q, me), U(() => {
      if (le) return;
      if (E = f.current, !E) {
        q();
        return;
      }
      const Me = (typeof getComputedStyle == "function" ? getComputedStyle(E) : null)?.transitionDuration ?? "";
      if (!(Me && Me !== "0s" && Me !== "")) {
        q();
        return;
      }
      const et = String(Me).split(",");
      let qe = 0;
      for (const ze of et) {
        const We = parseFloat(ze);
        Number.isNaN(We) || (qe = Math.max(qe, ze.includes("ms") ? We : We * 1e3));
      }
      te = (ze) => {
        ze.target === E && q();
      }, oe !== null && clearTimeout(oe), oe = setTimeout(q, Math.ceil(qe * 1.25) + 40), E.addEventListener("transitionend", te);
    }), () => {
      le = !0, E && te && E.removeEventListener("transitionend", te), oe !== null && clearTimeout(oe);
    };
  }, [v, O]), X(() => {
    if (!b) return;
    if (L.current = n, $n.add(I), n || Sd(I), $.current = performance.now(), typeof document < "u") {
      const le = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", E = parseFloat(le);
      _.current = Number.isNaN(E) ? 0 : le.includes("ms") ? E : E * 1e3;
    }
    let W = null;
    const fe = h.current;
    if (!n && fe && typeof window < "u" && typeof document < "u" && window.getComputedStyle(fe).position === "fixed") {
      W = [];
      let de = fe.parentElement;
      for (; de; ) {
        for (const le of Array.from(de.parentElement?.children ?? []))
          le !== de && le instanceof HTMLElement && !le.contains(fe) && (le.setAttribute("inert", ""), W.push(le));
        de = de.parentElement;
      }
    }
    return () => {
      if ($n.delete(I), n || Pd(I), W) for (const de of W) de.removeAttribute("inert");
    };
  }, [b, I]), X(() => {
    if (!b || !e || v === "closing") return;
    const W = document.activeElement ?? null;
    W && h.current && !h.current.contains(W) && (R.current = W);
  }, [b]), X(() => {
    if (!b || v === "closing") return;
    const W = f.current, fe = g.current;
    W && (W.style.transform = ""), fe && (fe.style.opacity = "");
    const de = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (E) => setTimeout(() => E(performance.now()), 0), le = de(() => {
      de(() => A(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(le);
    };
  }, [b, v]), X(() => {
    if (!P || !b || v === "closing" || L.current) return;
    const W = f.current;
    if (!W) return;
    const fe = W;
    let de = !1;
    const le = () => {
      de || (de = !0, W.removeEventListener("transitionend", E), clearTimeout(D), fe.focus?.());
    }, E = (J) => {
      J.target === W && le();
    }, oe = (typeof getComputedStyle == "function" ? getComputedStyle(W) : null)?.transitionDuration ?? "", q = oe && oe !== "0s" && oe !== "";
    let D = setTimeout(() => {
    }, 0);
    if (!q)
      return le(), clearTimeout(D), () => {
      };
    let U = 0;
    for (const J of String(oe).split(",")) {
      const F = parseFloat(J);
      Number.isNaN(F) || (U = Math.max(U, J.includes("ms") ? F : F * 1e3));
    }
    return D = setTimeout(le, Math.ceil(U * 1.25) + 40), W.addEventListener("transitionend", E), () => {
      de = !0, W.removeEventListener("transitionend", E), clearTimeout(D);
    };
  }, [P, x, b]), X(() => {
    if (!b || v === "closing") return;
    const W = f.current;
    if (!W) return;
    const fe = (de) => {
      if (de.key !== "Tab") return;
      const le = Array.from(
        W.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (D) => D.getAttribute("aria-hidden") !== "true" && !D.hasAttribute("inert") && window.getComputedStyle(D).visibility !== "hidden"
      );
      if (!le.length) return;
      const E = le[0], te = le[le.length - 1], oe = document.activeElement, q = oe !== null && W.contains(oe);
      de.shiftKey && (!q || oe === E) ? (de.preventDefault(), te.focus()) : !de.shiftKey && (!q || oe === te) && (de.preventDefault(), E.focus());
    };
    return W.addEventListener("keydown", fe), () => W.removeEventListener("keydown", fe);
  }, [b, v]), X(() => {
    const W = (fe) => {
      if (fe.key !== "Escape" || !b || v === "closing" || L.current) return;
      const de = f.current;
      if (!de) return;
      let le = null;
      for (const te of $n) le = te;
      if (le !== I) return;
      const E = de.getBoundingClientRect();
      if (E.width > 0 && typeof document.elementFromPoint == "function") {
        const te = E.left + E.width / 2, oe = E.top + Math.min(E.height / 2, 400), q = document.elementFromPoint(te, oe);
        if (q && !de.contains(q) && !(h.current?.contains(q) ?? !1)) return;
      }
      ie();
    };
    return window.addEventListener("keydown", W), () => window.removeEventListener("keydown", W);
  }, [b, v, I, ie]);
  const re = B(null), be = () => f.current?.getBoundingClientRect().width ?? 0, ke = (W) => {
    if (!L.current && !(W.pointerType === "mouse" && W.button !== 0) && (re.current = {
      id: W.pointerId,
      startX: W.clientX,
      startY: W.clientY,
      lastX: W.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, v === "closing")) {
      const fe = f.current;
      fe && (fe.style.transform = C ? `translateX(${C}px)` : "");
      const de = g.current;
      de && (de.style.opacity = ""), K.current = !1, k("shown"), A(!0);
    }
  };
  X(() => {
    const W = (le) => {
      const E = re.current;
      if (!E || E.id !== le.pointerId || v === "closing") return;
      const te = le.clientX - E.startX, oe = le.clientY - E.startY, q = Y();
      if (!E.locked)
        if (P && Math.abs(te) >= $0 && Math.abs(te) > Math.abs(oe))
          E.locked = !0, G.current = !0, M(!0);
        else
          return;
      const D = performance.now(), U = D - E.lastT;
      U > 0 && (E.velocity = q * (le.clientX - E.lastX) / U), E.lastX = le.clientX, E.lastT = D;
      const J = q * te;
      let F;
      J >= 0 ? F = J : F = Math.max(-24, J * 0.25), Z(F);
      const ae = be(), me = g.current;
      me && ae > 0 && (me.style.opacity = String(Math.max(0, Math.min(1, 1 - F / ae))));
    }, fe = () => {
      const le = re.current;
      if (!le || (re.current = null, !le.locked)) return;
      M(!1);
      const E = be(), te = C, oe = E > 0 && te > E * 0.3, q = le.velocity > 0.6;
      if (oe || q)
        ie();
      else {
        Z(0), S(!0);
        const D = g.current;
        D && (D.style.opacity = "");
        const U = f.current, J = () => {
          S(!1), U && U.removeEventListener("transitionend", F);
        }, F = (ae) => {
          ae.target === U && J();
        };
        U && typeof U.addEventListener == "function" && (U.addEventListener("transitionend", F), setTimeout(J, 400));
      }
    }, de = () => {
      const le = re.current;
      if (!le || (re.current = null, !le.locked)) return;
      M(!1), Z(0), S(!0);
      const E = g.current;
      E && (E.style.opacity = ""), setTimeout(() => S(!1), 400);
    };
    return window.addEventListener("pointermove", W), window.addEventListener("pointerup", fe), window.addEventListener("pointercancel", de), () => {
      window.removeEventListener("pointermove", W), window.removeEventListener("pointerup", fe), window.removeEventListener("pointercancel", de);
    };
  }, [v, P, C, Y, ie]);
  const Ae = (W) => {
    G.current && (W.preventDefault(), W.stopPropagation(), G.current = !1);
  }, { density: Be } = na(), ue = [
    "mds-side-panel",
    Be === "large" ? "mds-side-panel--driver" : "",
    P && !x ? "mds-side-panel--open" : "",
    x ? "mds-side-panel--closing" : "",
    H ? "mds-side-panel--dragging" : "",
    y ? "mds-side-panel--returning" : "",
    o
  ].filter(Boolean).join(" ");
  return b ? /* @__PURE__ */ c(
    "div",
    {
      ref: (W) => {
        h.current = W, W && (W.close = () => ge.current()), typeof p == "function" ? p(W) : p && (p.current = W);
      },
      id: d,
      style: m,
      className: ue,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": i,
      "data-ds-check": "side-panel",
      ...u,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: g,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (W) => {
              Kt.current = W.pointerId;
            },
            onPointerUp: (W) => {
              Kt.current === W.pointerId && (Kt.current = null, !(performance.now() - $.current < _.current) && ie());
            },
            onPointerCancel: () => {
              Kt.current = null;
            },
            onClick: () => {
              zr.seen || performance.now() - $.current < _.current || ie();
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
            onPointerDown: ke,
            onClickCapture: Ae,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const Yp = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], V0 = Le("motion.brand.invite.tip-ms"), R0 = Le("quality.invite-tip-tap-guard-ms"), E0 = Le("motion.press-cancel-px"), I0 = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function Ya() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of I0)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function D0(e, n) {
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
function Gp({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: o,
  inviteTip: d,
  inviteTipAllowed: m,
  onInviteTipEnd: p,
  className: u,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const k = B(null), [N, w] = j("idle"), [b, x] = j(null), P = B(null), A = B({ inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: p, onPress: n });
  X(() => {
    A.current = { inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: p, onPress: n };
  });
  const H = B([]), M = B(0), y = B(!0), S = B(!1), C = B(null), Z = he(() => {
    H.current.forEach((D) => window.clearTimeout(D)), H.current = [];
  }, []), V = he(
    (D) => {
      if (!(!S.current && D !== "blocked") && (Z(), !y.current)) {
        if (y.current = !0, S.current = !1, A.current.onInviteTipEnd?.(D), D === "opened" && A.current.onPress?.(), D === "blocked") {
          w("idle"), x(null);
          return;
        }
        w((U) => U === "idle" ? U : "leaving"), H.current.push(window.setTimeout(() => {
          w("idle"), x(null);
        }, an + 60));
      }
    },
    [Z]
  ), T = he(() => {
    const D = A.current;
    if (D.inviteTip && D.inviteTipAllowed !== !1) {
      if (Ya()) {
        D.onInviteTipEnd?.("blocked");
        return;
      }
      y.current = !1, S.current = !0, x(null), w("measuring");
    }
  }, []);
  X(() => Z, [Z]);
  const [R, $] = j(!0);
  X(() => {
    const D = () => {
      const U = k.current?.closest(".mds-context-bar"), J = U ? U.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      $((F) => F === J >= 360 ? F : J >= 360);
    };
    return D(), window.addEventListener("resize", D), () => window.removeEventListener("resize", D);
  }, []);
  const [_, G] = j(!1), L = B(r);
  X(() => {
    const D = L.current;
    if (L.current = r, !D || r) return;
    G(!0);
    const U = window.setTimeout(() => G(!1), an);
    return () => window.clearTimeout(U);
  }, [r]);
  const I = R && (r || _), [Y, O] = j(!1), K = B(!1);
  X(() => {
    K.current = Y;
  });
  const [ie, ge] = j(!1), [ce, re] = j(i);
  ce !== i && (re(i), i || ge(!1));
  const be = B(!1), ke = !i || ie ? "idle" : Y ? "playing" : "waiting", Ae = B([]), Be = he(() => {
    Ae.current.forEach((D) => window.clearTimeout(D)), Ae.current = [];
  }, []), ue = he(
    (D) => {
      Be();
      const U = k.current?.querySelector("svg");
      if (U)
        if (D)
          U.style.transition = "none", U.style.transform = "";
        else {
          const J = getComputedStyle(U).transform;
          U.style.transition = "none", U.style.transform = J === "none" ? "" : J, U.getBoundingClientRect(), U.style.transition = `transform ${an}ms var(--ds-motion-ease-move, ease)`, U.style.transform = "rotate(0deg)";
        }
      O(!1), K.current = !1, be.current = !1, ge(!0), s?.(D), D && T();
    },
    [Be, s, T]
  );
  X(() => {
    if (!i) return;
    be.current = !0;
    let D = 0;
    const U = () => (D = window.setTimeout(() => {
      if (o && !o()) {
        Ae.current.push(U());
        return;
      }
      J();
    }, nt.idle), D), J = () => {
      O(!0), K.current = !0;
      const me = k.current?.querySelector("svg");
      me && (me.style.transition = `transform ${nt.ms}ms var(--ds-motion-ease-move, ease)`, me.style.transform = `rotate(${nt.turn}deg)`);
      const se = nt.ms + nt["signal-extra"];
      Ae.current.push(window.setTimeout(() => ue(!0), se + 20));
    }, F = () => {
      !be.current || K.current || (window.clearTimeout(D), Ae.current.push(U()));
    }, ae = () => {
      be.current && document.hidden && ue(!1);
    };
    return Ae.current.push(U()), Ae.current.push(
      window.setTimeout(() => {
        be.current && !K.current && ue(!1);
      }, nt["max-wait"])
    ), window.addEventListener("pointerdown", F, !0), window.addEventListener("scroll", F, !0), window.addEventListener("keydown", F, !0), document.addEventListener("visibilitychange", ae), () => {
      window.removeEventListener("pointerdown", F, !0), window.removeEventListener("scroll", F, !0), window.removeEventListener("keydown", F, !0), document.removeEventListener("visibilitychange", ae), Be(), be.current = !1, K.current = !1;
    };
  }, [i]), He(() => {
    if (N !== "measuring") return;
    const D = k.current, U = P.current, J = U?.querySelector(".mds-ask-tip-body");
    if (!D || !U || !J) {
      y.current = !0, S.current = !1, w("idle");
      return;
    }
    const F = D.querySelector(".mds-ask-symbol"), me = (D.querySelector(".mds-ask-face") ?? D).getBoundingClientRect(), se = F ? F.getBoundingClientRect() : me, Me = document.documentElement.clientWidth || me.right, De = getComputedStyle(D), et = parseFloat(De.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, qe = J.offsetWidth, ze = se.left + se.width / 2, We = Math.max(et, Math.min(ze - qe / 2, Me - et - qe)), it = me.bottom, ut = Math.max(0, ze - We), An = U.offsetHeight || 24;
    if (D0({ left: We, top: it + 4, width: Math.max(qe, 1), height: Math.max(An - 4, 1) }, U)) {
      V("blocked");
      return;
    }
    x({ left: We, top: it, arrowX: ut }), w("showing"), M.current = performance.now(), H.current.push(window.setTimeout(() => V("timeout"), V0));
  }, [N, V]), X(() => {
    if (N !== "showing") return;
    const D = (me) => {
      const se = me.target;
      if (!se) return;
      const De = P.current?.querySelector(".mds-ask-tip-body");
      De instanceof Node && (De === se || De.contains(se)) || k.current?.contains(se) || V("dismissed");
    }, U = () => V("dismissed"), J = () => V("dismissed"), F = (me) => {
      const se = me.target;
      se && (se.tagName === "INPUT" || se.tagName === "TEXTAREA" || se.tagName === "SELECT" || se.isContentEditable) && V("interrupted");
    }, ae = window.setInterval(() => {
      Ya() && V("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", D, !0), window.addEventListener("scroll", U, !0), window.addEventListener("keydown", J, !0), document.addEventListener("focusin", F, !0), () => {
      window.clearInterval(ae), window.removeEventListener("pointerdown", D, !0), window.removeEventListener("scroll", U, !0), window.removeEventListener("keydown", J, !0), document.removeEventListener("focusin", F, !0);
    };
  }, [N, V]);
  const W = (D) => {
    if (D.stopPropagation(), C.current = { x: D.clientX, y: D.clientY }, performance.now() - M.current < R0) {
      V("dismissed");
      return;
    }
  }, fe = (D) => {
    D.stopPropagation();
    const U = C.current;
    if (C.current = null, !U) return;
    Math.hypot(D.clientX - U.x, D.clientY - U.y) < E0 ? V("opened") : V("dismissed");
  }, de = he(() => {
    if (S.current) {
      V("opened");
      return;
    }
    K.current && ue(!1), n?.();
  }, [ue, n, V]), { isPressed: le, pressProps: E } = Q({ onPress: de, onLongPress: a }), te = he(
    (D) => {
      D.key !== "Enter" && D.key !== " " || (D.preventDefault(), K.current && ue(!1), n?.());
    },
    [ue, n]
  ), oe = l(e ? "sr.askUnread" : "sr.ask"), q = he(
    (D) => {
      k.current = D, typeof g == "function" ? g(D) : g && (g.current = D);
    },
    [g]
  );
  return /* @__PURE__ */ c(
    "button",
    {
      ref: q,
      id: h,
      type: "button",
      className: ["mds-ask-button", u].filter(Boolean).join(" "),
      "aria-label": oe,
      "data-ds-check": "ask-button",
      "data-pressed": le ? "" : void 0,
      "data-ds-invite": ke === "idle" ? void 0 : ke,
      "data-ds-ask-labeled": I ? "" : void 0,
      "data-ds-ask-label-fold": _ ? "true" : void 0,
      style: { ...kd(), ...f },
      onKeyDown: te,
      ...E,
      ...v,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t(Et, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          I ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: l("ask.label") }) : null
        ] }),
        N !== "idle" ? /* @__PURE__ */ c(
          "span",
          {
            ref: P,
            "data-ds-ask-tip": "",
            "aria-hidden": "true",
            className: [
              "mds-ask-tip",
              N === "showing" ? "mds-ask-tip--in" : "",
              N === "leaving" ? "mds-ask-tip--out" : ""
            ].filter(Boolean).join(" "),
            style: b ? { left: `${b.left}px`, top: `${b.top}px` } : { visibility: "hidden", left: "0", top: "0" },
            children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-ask-tip-arrow",
                  "aria-hidden": "true",
                  style: b ? { insetInlineStart: `${b.arrowX - 4}px` } : void 0
                }
              ),
              /* @__PURE__ */ t("span", { className: "mds-ask-tip-shim", "aria-hidden": "true" }),
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-ask-tip-body mds-type-micro",
                  onPointerDown: W,
                  onPointerUp: fe,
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
const Xp = [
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
function Kp({
  value: e = 0,
  variant: n = "dot",
  label: a,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const { isPressed: p, pressProps: u } = Q({ onPress: r }), h = B(e), f = B(null);
  X(() => {
    const w = e > h.current;
    if (h.current = e, !w || n !== "count") return;
    const b = f.current;
    if (!b || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    b.classList.remove("mds-notifications-bell--swing"), b.offsetWidth, b.classList.add("mds-notifications-bell--swing");
    const P = () => b.classList.remove("mds-notifications-bell--swing");
    b.addEventListener("animationend", P);
    const A = setTimeout(P, Le("motion.bell-swing.ms") + 60);
    return () => {
      b.removeEventListener("animationend", P), clearTimeout(A);
    };
  }, [e, n]);
  const g = n === "count" ? St(e, Lt.newNotifications) : St(e, Lt.unread), v = a ?? (e > 0 ? l("sr.notificationsCount", { counted: g }) : l("sr.notifications")), k = e > 9 ? "9+" : String(e), N = [
    "mds-notifications-button",
    n === "count" ? "mds-notifications-button--count" : "",
    p ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: d,
      id: s,
      style: o,
      type: "button",
      className: N,
      "aria-label": v,
      "data-ds-check": "notifications-button",
      ...m,
      ...u,
      children: n === "count" ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t("span", { className: "mds-notifications-tile", children: /* @__PURE__ */ t("span", { className: "mds-notifications-bell", ref: f, children: /* @__PURE__ */ t(qn, {}) }) }),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-count", "aria-hidden": "true", children: k }) : null
      ] }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(qn, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ] })
    }
  );
}
const Qp = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "countVariant",
  "countNinePlus",
  "swingOnArrival"
];
function Jp({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: o = "default",
  expanded: d,
  onPress: m,
  className: p,
  id: u,
  style: h,
  ref: f,
  ...g
}) {
  const { isPressed: v, pressProps: k } = Q({ onPress: m }), N = o === "panel", w = [
    "mds-project-switcher",
    N ? "mds-project-switcher--panel" : "",
    v ? "mds-project-switcher--pressed" : "",
    p
  ].filter(Boolean).join(" "), b = s === "panel" || N ? !0 : !a;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: u,
      style: h,
      type: "button",
      className: w,
      "data-ds-check": "project-switcher",
      "aria-haspopup": s === "panel" ? "dialog" : void 0,
      "aria-expanded": d,
      ...g,
      ...k,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-project-switcher-mark", children: /* @__PURE__ */ t(
          Re,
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
                N ? "mds-type-title-card" : "mds-type-body-strong"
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
        b ? /* @__PURE__ */ t(
          ot,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              N && d ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const e2 = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
], _0 = Le("quality.search-debounce-ms"), F0 = Le("motion.exit.md");
function t2({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: o,
  results: d,
  recent: m,
  onRecentPress: p,
  onRecentRemove: u,
  searchState: h = "idle",
  applied: f,
  onClearApplied: g,
  onMore: v,
  className: k,
  id: N,
  style: w,
  ref: b,
  children: x,
  ...P
}) {
  const [A, H] = j(!1), [M, y] = j(""), [S, C] = j(null), Z = B(null), V = B(null), T = B(null), R = B(null), $ = B(null), _ = B(null), G = B({ L: 0, R: 0 }), L = B(null), I = B(!0), Y = mt(), [O, K] = j(!1);
  He(() => {
    const J = V.current;
    if (!J || typeof ResizeObserver > "u") return;
    const F = 20 + Le("layout.button-icon-gap"), ae = () => {
      const se = J.clientWidth - J.scrollWidth;
      K((Me) => Me ? se < F : se < 0);
    };
    ae();
    const me = new ResizeObserver(ae);
    return me.observe(J), typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(() => ae()).catch(() => {
    }), () => me.disconnect();
  }, [A, i]);
  const ie = he(
    (J) => {
      H(!1), C(null), y(""), _.current !== null && clearTimeout(_.current), J && s?.onCancel?.();
    },
    [s]
  ), ge = he(() => {
    L.current !== null && (window.clearTimeout(L.current), L.current = null), ie(I.current);
  }, [ie]), ce = he(
    (J) => {
      if (!A) return;
      if (I.current = J, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ie(J);
        return;
      }
      const { L: ae, R: me } = G.current;
      C({ mode: "closing", L: ae, R: me }), L.current !== null && window.clearTimeout(L.current), L.current = window.setTimeout(ge, F0 + 120);
    },
    [A, ie, ge]
  );
  X(
    () => () => {
      L.current !== null && window.clearTimeout(L.current);
    },
    []
  ), X(() => {
    if (!A) return;
    const J = (F) => {
      F.key === "Escape" && ce(!0);
    };
    return window.addEventListener("keydown", J), () => window.removeEventListener("keydown", J);
  }, [A, ce]);
  const re = () => {
    M && (_.current !== null && clearTimeout(_.current), s?.onQueryChange?.(M), s?.onSubmit?.(M));
  }, be = () => {
    if (A) return;
    let J = 0, F = 0;
    const ae = T.current?.getBoundingClientRect(), me = $.current;
    if (ae && me) {
      const se = window.getComputedStyle(me), Me = me.getBoundingClientRect(), De = parseFloat(se.paddingLeft) || 0, et = parseFloat(se.paddingRight) || 0;
      J = Math.max(0, ae.left - (Me.left + De)), F = Math.max(0, Me.right - et - ae.right);
    }
    G.current = { L: J, R: F }, y(o ?? ""), Xr(() => {
      H(!0), C({ mode: "from", L: J, R: F });
    }), s?.onOpen?.(), Z.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        C((se) => se && se.mode === "from" ? { ...se, mode: "open" } : se);
      });
    });
  }, ke = (J) => {
    y(J), _.current !== null && clearTimeout(_.current), _.current = setTimeout(() => s?.onQueryChange?.(J), _0);
  }, { isPressed: Ae, pressProps: Be } = Q({ onPress: be }), { isPressed: ue, pressProps: W } = Q({ onPress: () => ce(!0) }), { isPressed: fe, pressProps: de } = Q({ onPress: v }), { isPressed: le, pressProps: E } = Q({
    onPress: () => {
      y(""), _.current !== null && clearTimeout(_.current), s?.onQueryChange?.(""), Z.current?.focus();
    }
  }), { pressProps: te } = Q({ onPress: () => s?.onQueryChange?.(M) }), { pressProps: oe } = Q({ onPress: () => g?.() }), q = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    A ? "mds-context-bar--searching" : "",
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    A && S?.mode === "closing" ? "mds-context-bar--closing" : "",
    k
  ].filter(Boolean).join(" "), D = A && (h !== "idle" || !!d), U = A && !M && !!m?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (J) => {
        $.current = J, typeof b == "function" ? b(J) : b && (b.current = J);
      },
      id: N,
      style: w,
      className: q,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...P,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": A || void 0, children: e ?? x }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-center", children: [
          s ? /* @__PURE__ */ t(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                A ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ c(
                "button",
                {
                  ref: T,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    O ? "mds-context-bar-box--icon-hidden" : "",
                    Ae ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": Y,
                  "aria-hidden": A || void 0,
                  inert: A || void 0,
                  ...Be,
                  children: [
                    O ? null : /* @__PURE__ */ t(hr, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: V, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ t("span", { id: Y, className: "mds-context-bar-hint", children: l("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: V, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          A ? /* @__PURE__ */ c(
            "div",
            {
              ref: R,
              role: "search",
              className: [
                "mds-context-bar-field",
                S?.mode === "open" ? "mds-context-bar-field--open" : "",
                S?.mode === "closing" ? "mds-context-bar-field--closing" : ""
              ].filter(Boolean).join(" "),
              style: S ? {
                /* K1.4: the from frame plants the box's own insets; the
                 * open frame eases the SAME property to the full row
                 * (the class carries the transition); closing eases it
                 * back to the insets. One property, three phases. */
                /* #72 (F12): unitless zeros — the gate bans the raw
                 * 0px literal in .tsx; inset() takes a bare 0. */
                clipPath: S.mode === "open" ? "inset(0 0 0 0)" : `inset(0 ${Math.round(S.R)}px 0 ${Math.round(S.L)}px)`
              } : void 0,
              onTransitionEnd: (J) => {
                J.propertyName === "clip-path" && S?.mode === "closing" && ge();
              },
              children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: Z,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: l("search.placeholder", { screen: i }),
                    value: M,
                    onChange: (J) => ke(J.target.value),
                    onKeyDown: (J) => {
                      J.key === "Enter" && re();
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
                      le ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": l("sr.clearSearch"),
                    ...E,
                    children: /* @__PURE__ */ t(gt, {})
                  }
                ) : null
              ]
            }
          ) : null,
          A ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-cancel",
                ue ? "mds-context-bar-cancel--pressed" : ""
              ].filter(Boolean).join(" "),
              ...W,
              children: l("button.cancel")
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": A || void 0, children: [
          n,
          a === "sub" && v ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                fe ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": l("sr.more"),
              ...de,
              children: /* @__PURE__ */ t(sa, {})
            }
          ) : null
        ] }),
        A ? (
          /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
             يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
             الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
          /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
            U ? /* @__PURE__ */ c("div", { className: "mds-context-bar-recent", children: [
              /* @__PURE__ */ t("p", { className: "mds-context-bar-recent-title mds-type-caption-strong", children: l("search.recentTitle") }),
              m.slice(0, 5).map((J) => /* @__PURE__ */ t(O0, { text: J, onPress: p, onRemove: u }, J))
            ] }) : null,
            D ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
              h === "loading" ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                /* @__PURE__ */ t("div", { className: "mds-context-bar-loading", "aria-hidden": "true", children: [0, 1, 2].map((J) => /* @__PURE__ */ t(ne, { variant: "body", className: "mds-context-bar-loading-row" }, J)) })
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
                    ...te,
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
              ...oe,
              children: /* @__PURE__ */ t(gt, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function O0({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = Q({ onPress: () => n?.(e) }), { pressProps: s } = Q({ onPress: () => a?.(e) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(la, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": l("sr.removeRecent", { text: e }),
        ...s,
        children: /* @__PURE__ */ t(Mt, { size: 20 })
      }
    ) : null
  ] });
}
const n2 = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function q0({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function a2({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: o,
  ref: d,
  ...m
}) {
  const { isPressed: p, pressProps: u } = Q({ onPress: s }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    p ? "mds-tab--pressed" : "",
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
      ...m,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(q0, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function r2({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = or.toArray(e), p = m.some(
    (h) => h && typeof h == "object" && "props" in h && h.props.selected !== void 0
  ), u = n ?? 0;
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
      children: m.map((h, f) => {
        if (h && typeof h == "object" && "props" in h) {
          const g = h.props, v = p ? g.selected === !0 : f === u;
          return {
            ...h,
            props: { ...g, selected: v, onPress: () => {
              g.onPress?.(), a?.(f);
            } }
          };
        }
        return h;
      })
    }
  );
}
const i2 = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function s2({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const p = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: d, id: s, style: o, className: p, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const o2 = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], z0 = {
  draft: l("saveState.draft"),
  sending: l("saveState.sending"),
  saved: l("saveState.saved"),
  failed: l("saveState.failed")
};
function l2({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = ur(e === "sending"), d = [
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
        e === "draft" ? /* @__PURE__ */ t(us, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(ra, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(Rt, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: z0[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveFailed") }) : null
      ]
    }
  );
}
const d2 = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function c2({
  label: e,
  caption: n,
  media: a,
  trailing: r,
  placement: i = "bottom",
  onDismiss: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = B(null), f = B(0), g = B(0), v = i === "top" || r ? 5e3 : 3e3;
  X(() => (f.current = v, g.current = Date.now(), h.current = window.setTimeout(() => s?.(), v), () => {
    h.current && window.clearTimeout(h.current), h.current = null;
  }), [e, v]);
  const k = () => {
    h.current && (window.clearTimeout(h.current), h.current = null, f.current -= Date.now() - g.current);
  }, N = () => {
    h.current || (g.current = Date.now(), h.current = window.setTimeout(() => s?.(), Math.max(0, f.current)));
  }, w = [
    "mds-toast",
    i === "top" ? "mds-toast--top" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: d,
      style: m,
      className: w,
      role: "status",
      onFocus: k,
      onBlur: N,
      "data-ds-check": "toast",
      ...u,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-toast-media", children: a }) : null,
        i === "top" ? /* @__PURE__ */ c("span", { className: "mds-toast-top-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-toast-top-line", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-toast-caption", children: n }) : null
        ] }) : /* @__PURE__ */ t("span", { className: "mds-toast-text mds-clamp-2", children: e }),
        r ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: r }) : null
      ]
    }
  );
}
const m2 = [
  "default",
  "withAction",
  "focusedPaused",
  "topCard",
  "topCardWithMedia"
];
function u2({
  start: e,
  tools: n,
  end: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = ["mds-tool-row", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: m,
      "data-ds-check": "tool-row",
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-tool-row-start", children: e }),
        n?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--tools", children: n.map((p, u) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: p }, u)) }) : null,
        a?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--end", children: a.map((p, u) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: p }, u)) }) : null
      ]
    }
  );
}
const h2 = [
  "default",
  "calendarMode",
  "listMode",
  "marketRow"
];
function p2({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  cancelled: o = !1,
  badge: d,
  time: m,
  onPress: p,
  onLongPress: u,
  landed: h,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: v,
  state: k = "idle",
  disabled: N = !1,
  trailing: w,
  className: b,
  id: x,
  style: P,
  ref: A,
  ...H
}) {
  const { isPressed: M, pressProps: y } = Q({ onPress: p, onLongPress: u, disabled: N }), { hidden: S } = Ie();
  if (lt(h, f), k === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: x, style: P, ref: A, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
    ] });
  const C = [
    "mds-movement-row",
    "mds-object-row",
    M ? "mds-object-row--pressed" : "",
    N ? "mds-object-row--disabled" : "",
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
    S ? "mds-movement-row--amounts-hidden" : "",
    b
  ].filter(Boolean).join(" "), Z = Ze(a, {
    direction: o ? void 0 : r,
    hidden: S,
    texts: xe()
  }).aria, V = [
    ...o ? [l("movement.badgeCancelled"), `${l("movement.wasAmount")} ${Z}`] : [
      s && !d ? l("movement.badgeUnsaved") : "",
      Z
    ],
    e,
    n,
    !o && d ? d.label : "",
    m ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: A,
      id: x,
      style: P,
      type: "button",
      className: C,
      disabled: N,
      "aria-label": V,
      "data-ds-check": "movement-row",
      "data-ds-row": "",
      ...y,
      ...rt({ id: x, landed: h, presence: g }),
      onAnimationEnd: kt(v),
      ...H,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. Money rows lead with the CIRCLE (القرار 85 §3: the
             circle is the only mark a money amount may carry); `mark`
             stays the A7 exception the host decides. */
          /* @__PURE__ */ t(Re, { value: i })
        ) : (
          /* القرار 85 §3 (replacing C5's bare 20 arrow — decision 58's
             «سهم رمادي بلا حاوية» becomes «الدائرة بألوانها»): the
             movement circle at 28 (size.icon-movement) — money-in FILLED
             green for in, money-out HOLLOW petrol for out — never flipped
             in RTL (↙ in / ↗ out stay fixed), and a cancelled row's circle
             turns text-secondary with its amount (§2.1). */
          /* @__PURE__ */ t("span", { className: "mds-movement-row-icon", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {}) })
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
              typeof n == "string" ? pe({ text: n }) : n,
              o ? /* @__PURE__ */ t(Se, { tone: "neutral", label: l("movement.badgeCancelled") }) : !o && d ? /* @__PURE__ */ t(Se, { tone: d.tone ?? "problem", label: d.label }) : s ? /* @__PURE__ */ t(Se, { tone: "waiting", label: l("movement.badgeUnsaved") }) : null
            ] })
          ) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a, direction: r, muted: o }) }),
          typeof (w ?? m) == "string" || (w ?? m) ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof (w ?? m) == "string" ? pe({ text: w ?? m }) : w ?? m }) : null
        ] })
      ]
    }
  );
}
const f2 = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function g2({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: o,
  onLongPress: d,
  landed: m,
  onLandedEnd: p,
  presence: u,
  onPresenceEnd: h,
  state: f = "idle",
  disabled: g = !1,
  className: v,
  id: k,
  style: N,
  ref: w,
  ...b
}) {
  const { isPressed: x, pressProps: P } = Q({ onPress: o, onLongPress: d, disabled: g }), { hidden: A } = Ie();
  if (lt(m, p), f === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: k, style: N, ref: w, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(ne, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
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
    A ? "mds-transfer-row--amounts-hidden" : "",
    v
  ].filter(Boolean).join(" "), M = [
    Ze(r, { direction: "transfer", hidden: A, texts: xe() }).aria,
    l("sr.transferRoute", { from: e, to: n }),
    a,
    s ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: w,
      type: "button",
      id: k,
      style: N,
      className: H,
      disabled: g,
      "aria-label": M,
      "data-ds-check": "transfer-row",
      "data-ds-row": "",
      ...P,
      ...rt({ id: k, landed: m, presence: u }),
      onAnimationEnd: kt(h),
      ...b,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(Re, { value: i })
        ) : (
          /* القرار 85 §3: the composite transfer circle at 28 — the filled
             brand-signal circle with the white Bold arrows on top, never
             flipped, on a white surface alone. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(xr, {}) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-from", children: e }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: l("transfer.arrow") }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-to", children: n })
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: r, direction: "transfer" }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: pe({ text: s }) }) : null
        ] })
      ]
    }
  );
}
const b2 = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], W0 = {
  cash: br,
  bank: Ss,
  wallet: Ms
};
function k2({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: o = "idle",
  landed: d,
  onLandedEnd: m,
  presence: p,
  onPresenceEnd: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { hidden: N } = Ie(), w = !N && (typeof a == "number" ? a < 0 : typeof a == "string" ? a.trim().startsWith("-") || a.trim().startsWith("−") : !1), b = o === "loading", x = W0[n], { isPressed: P, pressProps: A } = Q({ onPress: s, disabled: b });
  lt(d, m);
  const H = [
    e,
    l("fund.balanceWord"),
    i ? l("sr.fundHasDraft") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), M = [
    "mds-card-shell",
    "mds-fund-card",
    P ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: v,
      type: "button",
      id: f,
      style: g,
      className: M,
      "aria-label": H,
      disabled: b,
      "data-ds-check": "fund-card",
      ...rt({ id: f, landed: d, presence: p }),
      onAnimationEnd: kt(u),
      ...A,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(Re, { size: "sm", children: /* @__PURE__ */ t(x, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          i ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(ne, { variant: "hero" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] }) : N ? /* @__PURE__ */ t(ye, { value: a, size: "lg" }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(ye, { value: a, size: "lg" }),
          /* @__PURE__ */ c("span", { className: "mds-fund-card-last mds-type-caption", children: [
            r,
            w ? /* @__PURE__ */ t(Se, { tone: "problem", label: l("money.badgeBelowZero") }) : null
          ] })
        ] }) })
      ]
    }
  );
}
const v2 = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Ga(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function U0({
  value: e,
  total: n,
  direction: a,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const { hidden: p } = Ie(), u = p && r !== "loading", h = r === "loading", f = Ga(e), g = Ga(n), v = g !== null && g > 0 && f !== null && f >= 0, k = v ? Math.min(f, g) : 0, N = v ? g : 1, w = Math.round(k / N * 1e3) / 10, b = Math.max(N - k, 0), x = B(null), P = B(null);
  He(() => {
    const H = x.current, M = P.current;
    if (P.current = w, !H || M === null || M === w || M <= 0 || w <= 0) {
      H && H.removeAttribute("data-fill-anim");
      return;
    }
    H.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(M / w * 1e4) / 1e4)
    ), H.setAttribute("data-fill-anim", "from");
    const y = () => H.setAttribute("data-fill-anim", "settled"), S = requestAnimationFrame(() => requestAnimationFrame(y));
    return () => cancelAnimationFrame(S);
  });
  const A = [
    "mds-payment-progress",
    u ? "mds-payment-progress--hidden" : "",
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
      className: A,
      role: u || h ? void 0 : "progressbar",
      "aria-label": l("sr.debtProgress", {
        paid: Ze(e, { texts: xe() }).aria,
        total: Ze(n, { texts: xe() }).aria
      }),
      "aria-valuenow": u || h ? void 0 : w,
      "aria-valuemin": u || h ? void 0 : 0,
      "aria-valuemax": u || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...m,
      children: u ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: xe().hidden }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: x,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${w}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          l("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: k / 1e3, direction: a }) }),
          " · ",
          l("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: b / 1e3, direction: a }) })
        ] })
      ] })
    }
  );
}
const x2 = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function y2({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: o,
  markTone: d,
  mark: m = !0,
  action: p,
  onPress: u,
  state: h = "idle",
  landed: f,
  onLandedEnd: g,
  presence: v,
  onPresenceEnd: k,
  className: N,
  id: w,
  style: b,
  ref: x,
  ...P
}) {
  const { hidden: A } = Ie(), H = h === "loading", { isPressed: M, pressProps: y } = Q({ onPress: u, disabled: H });
  lt(f, g);
  const S = a === "owed-to-you" ? "forYou" : "againstYou", C = a === "owed-to-you" ? "in" : "out";
  if (H)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: w, style: b, ref: x, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(Re, { children: /* @__PURE__ */ t(ne, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
    ] }) });
  const Z = [
    e,
    Ze(n, { debt: S, texts: xe() }).aria,
    r,
    i !== void 0 && s !== void 0 ? l("sr.debtProgress", {
      paid: Ze(i, { texts: xe() }).aria,
      total: Ze(s, { texts: xe() }).aria
    }) : "",
    o === "overdue" ? l("debt.overdue") : "",
    o === "done" ? l("debt.settled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), V = [
    "mds-card-shell",
    "mds-debt-card",
    M ? "mds-card-shell--pressed" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    A ? "mds-debt-card--amounts-hidden" : "",
    N
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: x,
      type: "button",
      id: w,
      style: b,
      className: V,
      "aria-label": Z,
      "data-ds-check": "debt-card",
      ...rt({ id: w, landed: f, presence: v }),
      onAnimationEnd: kt(k),
      ...y,
      ...P,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ t(Re, { tone: d, value: e }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong mds-clamp-2", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? pe({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ c("span", { className: "mds-type-amount-row mds-debt-card-value", children: [
              /* @__PURE__ */ t("span", { className: `mds-debt-card-circle mds-debt-card-circle--${C}`, "aria-hidden": "true", children: C === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {}) }),
              /* @__PURE__ */ t(ye, { value: n, debt: S, direction: C })
            ] }),
            o === "overdue" ? /* @__PURE__ */ t(Se, { tone: "waiting", label: l("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ t(Se, { tone: "done", label: l("debt.settled") }) : null
          ] })
        ] }),
        !A && i !== void 0 && s !== void 0 && o !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(U0, { value: i, total: s, direction: C }) }) : null,
        o !== "done" && p ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: p }) : null
      ]
    }
  );
}
const w2 = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Xa({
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
      /* @__PURE__ */ t("span", { className: `mds-debt-summary-circle mds-debt-summary-circle--${r === "forYou" ? "for-you" : "against-you"}`, "aria-hidden": "true", children: r === "forYou" ? /* @__PURE__ */ t(Ht, { size: 24 }) : /* @__PURE__ */ t(Ct, { size: 24 }) }),
      e
    ] }),
    i ? /* @__PURE__ */ t(ne, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). §2.3: the total takes the
         circle's color through the unified direction. */
      /* @__PURE__ */ t(ye, { value: a, size: s ? "md" : "lg", direction: r === "forYou" ? "in" : "out" })
    ),
    i ? /* @__PURE__ */ t(ne, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function N2({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = a === "loading", { hidden: p } = Ie(), [u, h] = j([!1, !1]), f = B([null, null]), g = B(null), v = B(""), k = B(0), N = B(() => {
  }), w = he(() => {
    const P = g.current;
    if (!P || m) return;
    const H = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(P.clientWidth)}`, M = H !== v.current;
    if (v.current = H, M) {
      k.current = 0, h([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => N.current()));
      return;
    }
    let y = !1;
    const S = [!1, !1];
    f.current.forEach((C, Z) => {
      C && C.getBoundingClientRect().width > P.clientWidth + 1 && (S[Z] = !0, y = !0);
    }), h((C) => {
      const Z = [C[0] || S[0], C[1] || S[1]];
      return Z[0] === C[0] && Z[1] === C[1] ? C : Z;
    }), y && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => N.current())) : k.current = 0;
  }, [m]);
  He(() => {
    N.current = w;
  }, [w]), He(() => {
    if (w(), typeof MutationObserver > "u") return;
    const P = new MutationObserver(() => N.current());
    return P.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => P.disconnect();
  }, [w]);
  const b = [
    l("debt.forYou"),
    Ze(e.value, { texts: xe() }).aria,
    e.counted
  ].join(" "), x = [
    l("debt.againstYou"),
    Ze(n.value, { texts: xe() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (P) => {
        g.current = P, typeof o == "function" ? o(P) : o && typeof o == "object" && (o.current = P);
      },
      id: i,
      style: s,
      className: [
        "mds-debt-summary",
        m ? "mds-debt-summary--loading" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        p ? "mds-debt-summary--amounts-hidden" : "",
        r
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${b}. ${x}.`,
      "data-ds-check": "debt-summary",
      ...d,
      children: [
        /* @__PURE__ */ t(
          Xa,
          {
            label: l("debt.forYou"),
            counted: e.counted,
            value: e.value,
            side: "forYou",
            loading: m,
            compact: u[0],
            colRef: (P) => {
              f.current[0] = P;
            }
          }
        ),
        /* @__PURE__ */ t(
          Xa,
          {
            label: l("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            side: "againstYou",
            loading: m,
            compact: u[1],
            colRef: (P) => {
              f.current[1] = P;
            }
          }
        )
      ]
    }
  );
}
const A2 = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Y0(e) {
  return l(`badge.${e}`);
}
function S2({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: o = !1,
  action: d,
  onPress: m,
  state: p = "idle",
  landed: u,
  onLandedEnd: h,
  presence: f,
  onPresenceEnd: g,
  className: v,
  id: k,
  style: N,
  ref: w,
  ...b
}) {
  const x = p === "loading", P = x || o, { isPressed: A, pressProps: H } = Q({ onPress: m, disabled: P });
  if (lt(u, h), x)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: k, style: N, ref: w, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(Re, { children: /* @__PURE__ */ t(ne, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(ne, { variant: "caption" }) })
    ] }) });
  const M = [
    e,
    n,
    a != null ? Ze(a, { texts: xe() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? Y0(i) : "",
    o ? l("badge.cancelled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), y = [
    "mds-card-shell",
    "mds-order-card",
    A ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    v
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: w,
      type: "button",
      id: k,
      style: N,
      className: y,
      "aria-label": M,
      "data-ds-check": "order-card",
      ...rt({ id: k, landed: u, presence: f }),
      onAnimationEnd: kt(g),
      disabled: P || void 0,
      ...H,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(Re, { value: e }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(kn, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? pe({ text: r }) : r }),
          s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(Se, { tone: i }) }) : null
        ] }) : null,
        !o && d ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const P2 = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function G0(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function X0(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? e - 1 : e;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function M2({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: o = "idle",
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const f = o === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: p,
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
                children: /* @__PURE__ */ t(Pt, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": s.monthSr ?? s.monthLabel,
                onClick: s.onMonthPress,
                children: pe({ text: s.monthLabel })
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
                children: /* @__PURE__ */ t(Je, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((g) => {
          const v = G0(g.date);
          if (!v) return null;
          const k = X0(v.y, v.m, v.d), N = n === g.date, w = a === g.date, b = g.items ?? 0, x = l(`day.${k}`) ?? String(k), P = l(`month.${v.m}`) ?? String(v.m), A = [
            `${x} ${v.d} ${P}`,
            w ? l("sr.weekStripToday") : "",
            b > 0 ? l("sr.weekStripItems", { counted: b }) : ""
          ].filter(Boolean).join(l("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": N,
              "aria-label": A,
              className: [
                "mds-week-strip-day",
                N ? "mds-week-strip-day--selected" : "",
                w ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: f || void 0,
              onClick: () => i?.(g.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: x }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: v.d }),
                !f && b > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : b <= 3 ? Array.from({ length: b }, (H, M) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, M)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: b }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            g.date
          );
        })
      ]
    }
  );
}
const H2 = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function K0(e) {
  const n = `badge.${e}`;
  return l(n);
}
const wt = 64;
function Q0(e) {
  return ii({ h: e, m: 0 });
}
function C2({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = i === "loading", h = Array.from({ length: Math.max(0, a - n) }, (k, N) => n + N), f = (k) => (k / 60 - n) * wt;
  if (!u && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: l("agenda.emptyDay") });
  const g = [...e].sort((k, N) => k.hour * 60 + (k.startMinutes ?? 0) - (N.hour * 60 + (N.startMinutes ?? 0))), v = [];
  return g.forEach((k, N) => {
    const w = k.hour * 60 + (k.startMinutes ?? 0), b = k.minutes ? w + k.minutes : w, x = v.find((P) => w < P.end && b > P.start);
    x ? (x.items.push(N), x.end = Math.max(x.end, b)) : v.push({ start: w, end: b, items: [N] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: ["mds-day-timeline", u ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...p,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: h.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: pe({ text: Q0(k) }) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": l("sr.timelineItems"),
            style: { height: h.length * wt },
            children: u ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: wt, insetInline: 0, height: wt * 1.5 }, children: /* @__PURE__ */ t(ne, { variant: "body" }) }) : /* @__PURE__ */ c(ee, { children: [
              v.map((k) => {
                const N = 100 / k.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: f(k.start),
                      height: Math.max(k.end - k.start, 0) * (wt / 60)
                    },
                    children: k.items.map((w, b) => {
                      const x = g[w], P = x.hour * 60 + (x.startMinutes ?? 0), A = x.minutes ? P + x.minutes : P, H = [
                        x.time,
                        x.label,
                        x.tone && x.tone !== "neutral" ? K0(x.tone) : ""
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
                            top: f(P) - f(k.start),
                            insetInlineStart: `${b * N}%`,
                            width: `calc(${N}% - ${b === 0 ? 0 : 4}px)`,
                            height: Math.max((A - P) * (wt / 60), 32)
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: x.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: x.time ? pe({ text: x.time }) : null })
                          ]
                        },
                        w
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(P) - f(k.start),
                            insetInlineStart: `${b * N}%`,
                            maxWidth: `${N}%`
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip", children: [
                              x.time ? /* @__PURE__ */ t(ee, { children: pe({ text: `${x.time} · ` }) }) : null,
                              x.label
                            ] })
                          ]
                        },
                        w
                      );
                    })
                  },
                  k.start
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
const B2 = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function T2({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  highlight: o,
  state: d = "idle",
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const g = d === "loading", v = e.filter((x) => x.rows.length > 0), k = B(null), [N, w] = j(!1);
  He(() => {
    const x = k.current;
    if (!x) return;
    const P = () => {
      const H = x.scrollHeight > x.clientHeight + 1;
      w((M) => M === H ? M : H);
    };
    if (P(), typeof ResizeObserver > "u") return;
    const A = new ResizeObserver(P);
    return A.observe(x), Array.from(x.children).forEach((H) => A.observe(H)), () => A.disconnect();
  }, [v.length, g]), X(() => {
    if (!r || !k.current) return;
    const x = k.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (k.current.scrollTop = x.offsetTop);
  }, [r]);
  const b = () => {
    !i || !k.current || k.current.scrollTop < k.current.clientHeight && i();
  };
  return g ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: p, style: u, ref: h, ...f, children: [0, 1].map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(ne, { variant: "caption" }) }),
    /* @__PURE__ */ c(Ee, { children: [
      /* @__PURE__ */ t(dt, { label: "…", leading: /* @__PURE__ */ t(ne, { variant: "mark" }), value: /* @__PURE__ */ t(ne, { variant: "caption" }) }),
      /* @__PURE__ */ t(dt, { label: "…", leading: /* @__PURE__ */ t(ne, { variant: "mark" }), value: /* @__PURE__ */ t(ne, { variant: "caption" }) })
    ] })
  ] }, x)) }) : v.length === 0 ? /* @__PURE__ */ t(
    ua,
    {
      label: l("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(It, { size: 24 })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: p,
      style: u,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...f,
      children: [
        a,
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-agenda-list-scroll", N ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: k,
            onScroll: b,
            children: v.map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ c("span", { children: [
                typeof x.label == "string" && o && x.label.startsWith(o) ? /* @__PURE__ */ c(ee, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: o }),
                  pe({ text: x.label.slice(o.length) })
                ] }) : pe({ text: x.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  l("sr.listSeparator"),
                  x.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(Ee, { children: x.rows.map((P) => (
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
                    label: P.label,
                    caption: P.caption,
                    value: P.time ? /* @__PURE__ */ t("span", { className: "mds-agenda-list-time", children: pe({ text: P.time }) }) : void 0,
                    layout: "share",
                    trailing: P.badge ?? (P.tone ? /* @__PURE__ */ t(Se, { tone: P.tone }) : void 0),
                    onPress: P.onPress,
                    leading: s === !1 ? !1 : P.label
                  },
                  `${P.label}-${P.time}`
                )
              )) })
            ] }, x.label))
          }
        )
      ]
    }
  );
}
const j2 = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function Z2({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const u = i === "loading", h = e.some((f) => f.slots.length > 0);
  return !u && !h ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: l("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...p,
      children: e.map((f) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: f.label }),
        u ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (g, v) => /* @__PURE__ */ t(ne, { variant: "caption" }, v)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((g) => {
          const v = f.disabled?.includes(g) ?? !1, k = n === g;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": v ? `${g} ${l("sr.slotUnavailable")}` : g,
              disabled: v,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(g),
              children: pe({ text: g })
            },
            g
          );
        }) })
      ] }, f.label))
    }
  );
}
const L2 = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], J0 = Math.max(
  we.track.fill,
  we.track["dot-delay"] + we.track.dot,
  we.track["text-delay"] + we.track.text
), e1 = we.duration.sm;
function Ka({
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
function $2({
  items: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = Math.max(0, Math.min(n, e.length - 1)), m = e[d]?.label ?? "", p = [
    l("sr.statusTrackStages"),
    l("sr.statusTrackStep", { n: d + 1, m: e.length }),
    m
  ].join(l("sr.listSeparator")), [u, h] = j(null), [f, g] = j(null), v = e[d]?.tone, k = `${d}|${v ?? ""}|${e.map((w) => `${w.label}|${w.tone ?? ""}`).join("§")}`;
  if (u === null || u.sig !== k) {
    const w = (f?.key ?? 0) + 1, b = u !== null && d > u.value && v !== "problem" && v !== "neutral", x = u === null ? null : b ? { kind: "advance", from: u.value, key: w } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: u.value, items: u.items, key: w }
    );
    h({ sig: k, value: d, tone: v, items: e }), x !== null ? g(x) : f !== null && g(null);
  }
  return X(() => {
    if (!f) return;
    const w = f.kind === "advance" ? J0 : e1, b = window.setTimeout(() => g(null), w + 80);
    return () => window.clearTimeout(b);
  }, [f]), /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": p,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": f ? f.kind === "advance" ? "advancing" : "settling" : void 0,
      ...o,
      children: [
        f?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(Ka, { items: f.items, current: f.from }) }) : null,
        /* @__PURE__ */ t(
          Ka,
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
const V2 = ["early", "mid", "last", "problem"];
function Qt(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Qa(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function t1({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: o,
  whatsAppLabel: d,
  channels: m = "both",
  canCall: p = !0,
  placement: u = "inline",
  primaryChannel: h,
  status: f,
  disabled: g = !1,
  numberLine: v = "top",
  onBeforeOpen: k,
  className: N,
  id: w,
  style: b,
  ref: x,
  ...P
}) {
  const A = Qt(e), [H, M] = j(!1), [y, S] = j(!1), [C, Z] = j(null), [V, T] = j(null), [R, $] = j(!1), _ = async () => {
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
        id: w,
        style: b,
        className: ["mds-contact-bar", "mds-contact-bar--locked", N].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": l("contact.marketNote"),
        ...P,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null
        ]
      }
    );
  const G = V ? Qt(V) : A, L = C !== null, I = R ? { text: l("contact.numberError"), icon: null } : f ?? null, Y = (ie) => (ge) => {
    !k || V || (ge.preventDefault(), Z(ie), $(!1), k().then((ce) => {
      T(ce), Z(null);
      const re = ie === "call" ? `tel:${Qt(ce)}` : Qa(Qt(ce), o);
      window.open(re, ie === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      Z(null), $(!0);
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
      href: p ? `tel:${G}` : void 0,
      role: p ? void 0 : "button",
      onClick: p ? Y("call") : (ie) => {
        ie.preventDefault(), S(!0);
      },
      "aria-disabled": g || L ? "true" : void 0,
      "aria-busy": C === "call" ? "true" : void 0,
      "aria-label": l("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(eo, { size: 20 }) }),
        l("contact.call")
      ]
    }
  ), K = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        h === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: Qa(G, o),
      target: "_blank",
      rel: "noreferrer",
      onClick: Y("whatsapp"),
      "aria-disabled": g || L ? "true" : void 0,
      "aria-busy": C === "whatsapp" ? "true" : void 0,
      "aria-label": l("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(no, { size: 20 }) }),
        d || l("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: w,
      style: b,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        m === "call" ? "mds-contact-bar--call-only" : "",
        u === "sticky" ? "mds-contact-bar--sticky" : "",
        N
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...P,
      children: [
        I ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            I.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: I.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: I.text })
          ] })
        ) : null,
        s && v === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: pe({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: _,
              "aria-label": l("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: H ? /* @__PURE__ */ t(_e, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t(va, { size: 20, "aria-hidden": "true" })
            }
          ),
          H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: l("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: m === "call" ? O : h === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(ee, { children: [
            K,
            O
          ] })
        ) : h === "call" ? /* @__PURE__ */ c(ee, { children: [
          O,
          K
        ] }) : d ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(ee, { children: [
            K,
            O
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          O,
          K
        ] }) }),
        s && v === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: V ?? e }),
            /* @__PURE__ */ c(
              Ne,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": l("contact.copyNumber", { name: n }),
                onPress: _,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: H ? /* @__PURE__ */ t(_e, { size: 16 }) : /* @__PURE__ */ t(va, { size: 16 }) }),
                  l("contact.copyNumberAction")
                ]
              }
            ),
            H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: l("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null,
        y ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            Ce,
            {
              label: l("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => S(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: l("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    Ne,
                    {
                      variant: "primary",
                      onPress: _,
                      children: l(H ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    Ne,
                    {
                      variant: "secondary",
                      onPress: () => S(!1),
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
const R2 = ["plain", "market", "driver", "locked"], n1 = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, a1 = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function E2({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = l(n1[e]), p = a ?? (e === "waiting" ? l("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, p ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ t(Se, { tone: a1[e], label: m }),
        p ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: p }) : null,
        e === "rejected" ? /* @__PURE__ */ t(ha, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const I2 = ["waiting", "approved", "rejected"];
function r1(e) {
  return e.byRequest || e.amount === void 0 ? l("listing.priceOnRequest") : Ze(e.amount, { texts: xe() }).aria;
}
function D2({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  icon: o,
  unavailable: d = !1,
  locked: m = !1,
  onPress: p,
  state: u = "idle",
  aspect: h = "4:3",
  price: f,
  saved: g,
  onSave: v,
  verified: k = !1,
  tag: N,
  lines: w,
  stale: b = !1,
  notice: x,
  size: P = "md",
  flip: A = !1,
  onRemove: H,
  className: M,
  id: y,
  style: S,
  ref: C,
  ...Z
}) {
  const V = u === "loading", T = u === "unavailable", R = u === "preview", $ = P === "mini", _ = g ?? !1, G = !!(f || N || x || g !== void 0 || v || k || w !== void 0 || b || $ || T || R), L = $ && f && f.amount !== void 0 ? Ze(f.amount, { texts: xe() }) : null, { isPressed: I, pressProps: Y } = Q({
    onPress: () => p?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: V || R
  });
  if (V && !G)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: y, style: S, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(ne, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "caption" })
      ] })
    ] });
  if (G) {
    const K = [
      "mds-listing-card",
      "mds-listing-card--market",
      h === "square" || $ ? "mds-listing-card--square" : "",
      $ ? "mds-listing-card--mini" : "",
      A ? "mds-listing-card--flip" : "",
      T ? "mds-listing-card--unavailable" : "",
      R ? "mds-listing-card--preview" : "",
      I ? "mds-listing-card--pressed" : "",
      M
    ].filter(Boolean).join(" ");
    if (V)
      return /* @__PURE__ */ c("div", { className: K, "aria-busy": "true", id: y, style: S, "data-ds-check": "listing-card", ...Z, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(ne, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(ne, { variant: "body", className: "mds-listing-card-skeleton-1" }),
          /* @__PURE__ */ t(ne, { variant: "body", className: "mds-listing-card-skeleton-2" }),
          /* @__PURE__ */ t(ne, { variant: "caption", className: "mds-listing-card-skeleton-3" })
        ] })
      ] });
    const ie = [
      e,
      T ? l("listing.unavailablePrice") : f ? r1(f) : "",
      ...T ? [] : w ?? [],
      N && !T ? N.fullLabel ?? N.label : "",
      k ? l("listing.verifiedWord") : ""
    ].filter(Boolean).join(l("sr.listSeparator")), ge = !R && !$ && !T && (v || _) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", _ ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": _,
        "aria-label": l("listing.saveOf", { name: e }),
        onClick: (ce) => {
          ce.stopPropagation(), v?.();
        },
        onPointerDown: (ce) => ce.stopPropagation(),
        onPointerUp: (ce) => ce.stopPropagation(),
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(xa, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(xa, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: C,
        id: y,
        style: S,
        className: K,
        "data-ds-check": "listing-card",
        ...p && !R ? {
          role: "link",
          tabIndex: 0,
          "aria-label": ie
        } : {},
        ...Y,
        onKeyDown: (ce) => {
          ce.key === "Enter" && p && !R && (ce.preventDefault(), p?.());
        },
        ...Z,
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ c("span", { className: ["mds-listing-card-figure", "mds-listing-card-figure--square"].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t(i1, { image: s, categoryIcon: o }),
            k && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", children: /* @__PURE__ */ t(Go, { size: 16, "aria-hidden": "true" }) }) : null,
            ge,
            (N || T) && !R && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              Se,
              {
                tone: "neutral",
                label: T ? l("listing.noLonger") : N.label,
                icon: T ? /* @__PURE__ */ t(Eo, { size: 14 }) : N.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
            N && !T && !R && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(Se, { tone: "neutral", label: N.label, icon: N.icon }) }) : null,
            $ ? (
              /* Mini: keeps its own anatomy — the one-line title FIRST,
                 then the prefix + digits island (R2 §2 is the GRID card;
                 the strip's mini rides the 75هـ.2+R2-D3 contract). */
              /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                /* @__PURE__ */ c("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                  f?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: f.prefix }) : null,
                  L ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price-amount mds-type-label-strong", children: [
                    /* @__PURE__ */ c("bdi", { className: "mds-listing-card-price-digits", dir: "ltr", children: [
                      L.sign,
                      L.int,
                      L.frac ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-frac", children: L.frac }) : null
                    ] }),
                    L.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit-mini", children: L.unit }) : null
                  ] }) : null
                ] })
              ] })
            ) : (
              /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
                 سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
              /* @__PURE__ */ c(ee, { children: [
                T ? (
                  /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                     عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--unavailable mds-type-label", children: l("listing.unavailablePrice") })
                ) : f ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: f.byRequest || f.amount === void 0 ? (
                  /* «السعر عند التواصل» replaces the whole line. */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: l("listing.priceOnRequest") })
                ) : /* @__PURE__ */ c(ee, { children: [
                  f.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: f.prefix }) : null,
                  /* @__PURE__ */ t(on, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: f.amount, size: "md" }) }),
                  f.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: l("listing.perUnit", { unit: f.unit }) }) : null
                ] }) }) : null,
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                w?.length ? /* @__PURE__ */ t("span", { className: "mds-listing-card-meta mds-type-caption", children: w.map((ce, re) => /* @__PURE__ */ c("span", { className: "mds-listing-card-meta-part", children: [
                  `${re > 0 ? " · " : ""}`,
                  pe({ text: ce })
                ] }, re)) }) : null,
                T && H ? (
                  /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                     §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                     (R2 §2). */
                  /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: H, children: l("listing.remove") })
                ) : null
              ] })
            ),
            !$ && !T && b ? /* @__PURE__ */ c("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(pr, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              l("listing.staleHint")
            ] }) : null,
            !$ && !T && x ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(Se, { tone: x.tone, label: x.label, icon: x.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const O = [
    e,
    d ? l("listing.unavailable") : m ? "" : n !== void 0 ? Ze(n, { texts: xe() }).aria : "",
    d || m || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: C,
      type: "button",
      id: y,
      style: S,
      className: [
        "mds-listing-card",
        I ? "mds-listing-card--pressed" : "",
        M
      ].filter(Boolean).join(" "),
      "aria-label": O,
      "data-ds-check": "listing-card",
      ...Y,
      ...Z,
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
        ) : /* @__PURE__ */ t(oa, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          d ? /* @__PURE__ */ t(Se, { tone: "neutral", label: l("listing.unavailable") }) : m ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.from") }) : null,
            /* @__PURE__ */ t(on, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(Re, { value: i, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
function i1({ image: e, categoryIcon: n }) {
  const [a, r] = j(
    e ? "loading" : "failed"
  ), [i, s] = j(e);
  return i !== e && (s(e), r(e ? "loading" : "failed")), /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(oa, { size: 24, className: "mds-listing-card-figure-empty" }) }),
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
const _2 = [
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
], Xe = 1, Vn = 4, Jt = 1.5, s1 = 2, o1 = 8, en = (e, n, a) => Math.min(a, Math.max(n, e));
function F2({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const f = B(null), g = Math.max(0, Math.min(n ?? 0, e.length - 1)), v = e.length <= 1, k = B(!1);
  X(() => {
    const b = f.current;
    if (!b) return;
    const x = b.children[g];
    if (x && typeof b.scrollTo == "function") {
      k.current = !0;
      const P = b.children[0].offsetLeft;
      b.scrollTo({ left: x.offsetLeft - P, behavior: "smooth" }), window.setTimeout(() => {
        k.current = !1;
      }, 420);
    }
  }, [g]);
  const N = () => {
    const b = f.current;
    if (!b || !a || k.current) return;
    const x = Math.round(Math.abs(b.scrollLeft) / Math.max(b.clientWidth, 1));
    x !== g && x >= 0 && x < e.length && a(x);
  }, w = (b) => {
    const x = e.length, P = ((g + b) % x + x) % x;
    a?.(P);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    l1,
    {
      items: e,
      current: g,
      onChange: a,
      onDismiss: o,
      className: d,
      id: m,
      style: p,
      ref: u,
      ...h
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: p,
      role: "region",
      "aria-roledescription": l("sr.galleryRegion"),
      className: [
        "mds-gallery",
        v ? "mds-gallery--single" : "",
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
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: f, onScroll: v ? void 0 : N, children: e.map((b, x) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": l("gallery.imageOf", { current: x + 1, total: e.length }) + (b.caption ? `${l("sr.listSeparator")}${b.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: b.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${b.value}-${x}`
        )) }),
        v ? null : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((b, x) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", x === g ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${b.value}-dot-${x}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => w(-1), children: l("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => w(1), children: l("gallery.next") })
        ] })
      ]
    }
  );
}
function l1({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const [p, u] = j(Xe), [h, f] = j({ x: 0, y: 0 }), [g, v] = j("loading"), [k, N] = j(0), [w, b] = j(!1), x = B(null), P = B(null), A = B(/* @__PURE__ */ new Map()), H = B(0), M = B(Xe), y = B(0), S = B(null);
  X(() => (P.current = document.activeElement, x.current?.focus(), () => {
    const L = P.current;
    L instanceof HTMLElement && L.focus();
  }), []);
  const C = (L) => {
    if (p !== Xe) return;
    const I = n + L;
    I >= 0 && I < e.length && (a?.(I), v("loading"));
  }, Z = (L) => {
    u((I) => {
      const Y = en(I * L, Xe, Vn);
      return Y === Xe && f({ x: 0, y: 0 }), Y;
    });
  }, V = () => {
    w || (b(!0), window.setTimeout(() => r?.(), 200));
  };
  X(() => {
    const L = (I) => {
      I.key === "Escape" ? (I.stopPropagation(), V()) : I.key === "+" || I.key === "=" ? Z(Jt) : I.key === "-" ? Z(1 / Jt) : I.key === "ArrowLeft" ? C(1) : I.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [p, n]);
  const T = (L) => {
    if (A.current.set(L.pointerId, { x: L.clientX, y: L.clientY }), A.current.size === 2) {
      const [I, Y] = Array.from(A.current.values());
      H.current = Math.hypot(I.x - Y.x, I.y - Y.y), M.current = p, S.current = null;
    } else
      S.current = { x: L.clientX, y: L.clientY, zoom: p, pan: h, t: performance.now() };
  }, R = (L) => {
    if (!A.current.has(L.pointerId)) return;
    if (A.current.set(L.pointerId, { x: L.clientX, y: L.clientY }), A.current.size >= 2 && H.current > o1) {
      const [K, ie] = Array.from(A.current.values()), ge = Math.hypot(K.x - ie.x, K.y - ie.y);
      u(en(M.current * ge / H.current, Xe, Vn));
      return;
    }
    const I = S.current;
    if (!I) return;
    const Y = L.clientX - I.x, O = L.clientY - I.y;
    if (I.zoom > Xe) {
      const K = (I.zoom - 1) * 160, ie = (I.zoom - 1) * 120;
      f({ x: en(I.pan.x + Y, -K, K), y: en(I.pan.y + O, -ie, ie) });
      return;
    }
    Math.abs(O) > Math.abs(Y) && N(Math.max(0, O));
  }, $ = (L) => {
    const I = A.current.delete(L.pointerId);
    if (A.current.size > 0) return;
    const Y = S.current;
    if (S.current = null, !I || !Y) return;
    const O = L.clientX - Y.x, K = L.clientY - Y.y;
    if (Y.zoom > Xe) return;
    if (Math.abs(K) > Math.abs(O)) {
      const ge = Math.max(1, performance.now() - Y.t), ce = K > 0 && K / ge >= 0.6;
      K > 0 && (K > 234 || ce) && V(), N(0);
      return;
    }
    if (Math.abs(O) > 40) {
      C(O > 0 ? 1 : -1);
      return;
    }
    const ie = performance.now();
    if (ie - y.current < 300) {
      const ge = p === Xe ? s1 : Xe;
      u(ge), f(ge === Xe ? { x: 0, y: 0 } : h), y.current = 0;
    } else
      y.current = ie;
  }, _ = e[n], G = k > 0 ? `translateY(${k}px)` : "";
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
        w ? "mds-gallery-viewer--closing" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: G },
            onPointerDown: T,
            onPointerMove: R,
            onPointerUp: $,
            onPointerCancel: $,
            children: [
              g === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(bn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: l("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: _?.value,
                  alt: l("gallery.imageOf", { current: n + 1, total: e.length }) + (_?.caption ? `${l("sr.listSeparator")}${_.caption}` : ""),
                  style: { transform: `translate(${h.x}px, ${h.y}px) scale(${p})` },
                  onLoad: () => v("loaded"),
                  onError: () => v("failed")
                }
              ),
              g === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Pe, { label: l("gallery.close"), onPress: V, className: "mds-gallery-viewer-close", ref: x, children: /* @__PURE__ */ t(Mt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            Pe,
            {
              label: l("gallery.zoomOut"),
              disabled: p <= Xe,
              onPress: () => Z(1 / Jt),
              children: /* @__PURE__ */ t(uo, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Pe,
            {
              label: l("gallery.zoomIn"),
              disabled: p >= Vn,
              onPress: () => Z(Jt),
              children: /* @__PURE__ */ t(co, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const O2 = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function q2({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  return i ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: d,
      "aria-label": l("tier.tableName"),
      className: ["mds-price-tier-table-locked", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...p,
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
      id: o,
      style: d,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...p,
      children: [
        /* @__PURE__ */ t("caption", { children: l("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.unitPrice") })
        ] }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((u, h) => {
          const f = h === e.length - 1, g = r === h;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: g ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": g ? l("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: l("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: l("tier.fromQty", { n: u.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: u.price }) })
              ] }) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: l("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: u.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: f || u.to === void 0 ? l("tier.andAbove") : u.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: u.price }) })
              ] })
            },
            `${u.from}-${h}`
          );
        }) })
      ]
    }
  );
}
const z2 = ["plain", "locked"];
function Rn(e) {
  return e === 1 ? l("supplier.oneOffer") : e === 2 ? l("supplier.twoOffers") : e >= 3 && e <= 10 ? l("supplier.offers", { n: e }) : l("supplier.offersMany", { n: e });
}
function W2({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: o,
  state: d = "idle",
  onPress: m,
  actionLabel: p,
  className: u,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const k = d === "loading", { isPressed: N, pressProps: w } = Q({ onPress: m }), b = [
    e,
    r ? l("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Rn(a) : "",
    m && p ? p : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: h,
      style: f,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        k ? "mds-supplier-header--loading" : "",
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        m ? "mds-supplier-header--pressable" : "",
        N ? "mds-supplier-header--pressed" : "",
        u
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...m ? {
        role: "button",
        tabIndex: 0,
        "data-pressed": N || void 0,
        onKeyDown: (x) => {
          (x.key === "Enter" || x.key === " ") && (x.preventDefault(), m());
        },
        ...w
      } : {},
      ...v,
      children: k ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(Re, { children: /* @__PURE__ */ t(ne, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(ne, { variant: "body" }),
          /* @__PURE__ */ t(ne, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(ee, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(Re, { value: e, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: l("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: pe({
              text: [n, a !== void 0 ? Rn(a) : ""].filter(Boolean).join(` ${l("sr.listSeparator")} `)
            }) }) : null,
            o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
              o.label,
              /* @__PURE__ */ t(Je, { size: 16 })
            ] }) : null
          ] }),
          m && p ? (
            /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
             * والصف كله فوقهما زر واحد. */
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-action", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-supplier-header-action-label", children: p }),
              /* @__PURE__ */ t(Je, { size: 16 })
            ] })
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(Re, { value: e, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: pe({
            text: [n, a !== void 0 ? Rn(a) : ""].filter(Boolean).join(` ${l("sr.listSeparator")} `)
          }) }) : null,
          o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
            o.label,
            /* @__PURE__ */ t(Je, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const U2 = ["plain", "approved", "loading"];
function Y2({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: o,
  save: d,
  className: m,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const [g, v] = j(n ?? -1), [k, N] = j(a ?? ""), [w, b] = j(!1), [x, P] = j(!1), [A, H] = j("idle"), M = i !== void 0 && g >= 0 && e[g] === i, y = () => {
    if (g < 0) {
      b(!0);
      return;
    }
    if (M && k.trim() === "") {
      P(!0);
      return;
    }
    if (r === "button") {
      o?.(g, k), H("saved");
      return;
    }
    o?.(g, k);
  };
  return /* @__PURE__ */ t(
    Ce,
    {
      label: l("report.title"),
      onDismiss: s,
      className: m,
      id: p,
      style: u,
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
            children: e.map((S, C) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": g === C,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  v(C), b(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: S }),
                  g === C ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20 }) }) : null
                ]
              },
              S
            ))
          }
        ),
        w ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: l("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          yn,
          {
            label: l("report.details"),
            caption: x ? l("report.detailsRequired") : M ? void 0 : l("report.detailsOptional"),
            value: k,
            state: x ? "error" : void 0,
            onChange: (S) => {
              N(S), x && S.trim() !== "" && P(!1);
            }
          }
        ),
        d,
        /* @__PURE__ */ t(
          st,
          {
            label: l("report.send"),
            onPress: y,
            saveState: A,
            onSaveShown: r === "button" ? s : void 0
          }
        )
      ] })
    }
  );
}
const G2 = ["idle", "chosen", "error"], d1 = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, c1 = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, Ja = {
  draft: { tone: "neutral", icon: Ml },
  inReview: { tone: "info", icon: Cl },
  needsEdits: { tone: "waiting", icon: Tl },
  rejected: { tone: "problem", icon: Zl },
  published: { tone: "done", icon: $l },
  needsAvailability: { tone: "waiting", icon: Rl },
  hiddenUnconfirmed: { tone: "waiting", icon: Il },
  paused: { tone: "neutral", icon: _l },
  pausedByAdmin: { tone: "problem", icon: Ol }
}, m1 = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function X2({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? m1.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const p = n ? a ?? "" : l(d1[e]), u = n ? Ja[n].tone : c1[e], h = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      role: "status",
      "aria-label": [p, h ?? ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...m,
      children: [
        n ? /* @__PURE__ */ t(Se, { tone: u, label: p, icon: (() => {
          const f = Ja[n].icon;
          return /* @__PURE__ */ t(f, {});
        })() }) : /* @__PURE__ */ t(Se, { tone: u, label: p }),
        h ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: h }) : null
      ]
    }
  );
}
const K2 = ["waiting", "done", "rejected"];
function Q2({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  landed: s,
  onLandedEnd: o,
  presence: d,
  onPresenceEnd: m,
  onPress: p,
  disabled: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const N = [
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
      onPress: p,
      disabled: u,
      landed: s,
      onLandedEnd: o,
      presence: d,
      onPresenceEnd: m,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", h].filter(Boolean).join(" "),
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "review-queue-item",
      "aria-label": N,
      ...k
    }
  );
}
const J2 = ["unread", "opened", "no-age"];
function e8({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const [h, f] = j(() => e.checks.map(() => !1)), [g, v] = j("review"), [k, N] = j([]), [w, b] = j(""), [x, P] = j(!1), A = mt(), H = h.length > 0 && h.every(Boolean), M = () => {
    s?.("approve", { reasons: [], text: "" });
  }, y = () => {
    if (k.length === 0 && !w.trim()) {
      P(!0);
      return;
    }
    P(!1), s?.("reject", { reasons: k, text: w });
  };
  return /* @__PURE__ */ t(
    Ce,
    {
      label: l("decision.title"),
      onDismiss: r,
      className: o,
      id: d,
      style: m,
      ref: p,
      "data-ds-check": "decision-card",
      ...u,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Ir, { label: l("decision.before"), children: /* @__PURE__ */ t(Ee, { children: e.checks.map((S, C) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[C] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((Z) => Z.map((V, T) => T === C ? !V : V));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: S }),
              h[C] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_e, { size: 20 }) }) : null
            ]
          },
          S
        )) }) }),
        H ? null : /* @__PURE__ */ t("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: l("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          st,
          {
            label: l("review.approve"),
            onPress: M,
            disabled: !H,
            loading: a === "sending",
            describedBy: H ? void 0 : A,
            caption: l("review.reject"),
            onRetry: () => {
              i?.(), v("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Fr,
          {
            label: l("review.reject"),
            leading: e.reasons.map((S) => ({ value: S, label: S })),
            value: k,
            onChange: (S) => {
              N(S), P(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          yn,
          {
            label: l("decision.reason"),
            caption: l(x ? "review.writeReason" : "decision.reasonOptional"),
            value: w,
            state: x ? "error" : "idle",
            onChange: (S) => {
              b(S), S.trim() && P(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            label: l("review.sendRejection"),
            onPress: y,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const t8 = ["fresh", "all-checked", "reject", "reject-error"];
function n8({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: o,
  onRetry: d,
  onChange: m,
  className: p,
  id: u,
  style: h,
  ref: f,
  ...g
}) {
  const [v, k] = j("review"), [N, w] = j([]), [b, x] = j(""), [P, A] = j(!1), H = () => {
    m?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (N.length === 0 && !b.trim()) {
      A(!0);
      return;
    }
    A(!1), m?.("reject", { reasons: N, text: b });
  };
  return /* @__PURE__ */ t(
    Ce,
    {
      label: l("driver.title"),
      onDismiss: o,
      className: p,
      id: u,
      style: h,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...g,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: v === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(Re, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(Ee, { children: r }) : null,
        /* @__PURE__ */ t(
          st,
          {
            label: l("driverReview.approve"),
            onPress: H,
            loading: s === "sending",
            caption: l("driverReview.reject"),
            onRetry: () => {
              d?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Fr,
          {
            label: l("review.reject"),
            leading: e.reasons.map((y) => ({ value: y, label: y })),
            value: N,
            onChange: (y) => {
              w(y), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          yn,
          {
            label: l("decision.reason"),
            caption: l(P ? "review.writeReason" : "decision.reasonOptional"),
            value: b,
            state: P ? "error" : "idle",
            onChange: (y) => {
              x(y), y.trim() && A(!1);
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
const a8 = ["review", "reject"];
function r8({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = St(a, Qr.reports), f = a >= 3 ? /* @__PURE__ */ t(Se, { tone: "waiting" }) : null, g = [e, `${l("report.reasonPrefix")}${n}`, h].filter(Boolean).join(l("sr.listSeparator"));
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
      style: m,
      ref: p,
      "data-ds-check": "report-item",
      "aria-label": g,
      ...u
    }
  );
}
const i8 = ["one", "two", "three"];
function u1({
  label: e,
  caption: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = (n ?? "") !== "", m = [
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
      className: m,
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
const s8 = ["idle"];
function h1({ ref: e }) {
  const [n, a] = j(!1);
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
        /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(Et, { size: 24 }) }),
        n ? /* @__PURE__ */ t("span", { className: "mds-ask-thinking-late mds-type-caption", children: l("ask.thinkingStill") }) : null
      ]
    }
  );
}
const o8 = ["idle"], p1 = 224;
function l8({
  label: e,
  caption: n,
  value: a,
  state: r = "idle",
  busy: i = !1,
  empty: s = !1,
  welcome: o,
  suggestions: d,
  placeholder: m,
  inputMode: p = "text",
  onModeChange: u,
  recording: h,
  capture: f,
  transcript: g,
  onRecordingChange: v,
  supported: k = !0,
  permissionDenied: N = !1,
  voiceNotice: w,
  onSuggestion: b,
  onHistory: x,
  onStop: P,
  children: A,
  onChange: H,
  onSend: M,
  onDismiss: y,
  onClosed: S,
  className: C,
  id: Z,
  style: V,
  ref: T,
  ...R
}) {
  const [$, _] = j(a ?? ""), [G, L] = j(""), I = p === "amount", [Y, O] = j(I), [K, ie] = j(I);
  I !== K && (ie(I), O(I));
  const ge = B(!1), ce = B(null), re = () => {
    const z = ce.current;
    if (!z || z.scrollWidth <= z.clientWidth + 1) return;
    const ve = Te.layout["scroll-peek-min"], Fe = Te.layout["chip-gap"], $e = z.getBoundingClientRect(), tt = getComputedStyle(z).direction === "rtl", Ot = [...z.querySelectorAll(":scope > .mds-ask-suggestion")].map((Ue) => Ue.getBoundingClientRect()), vt = Ot.filter((Ue) => tt ? Ue.left < $e.left - 1 && Ue.right > $e.left : Ue.right > $e.right + 1 && Ue.left < $e.right)[0];
    if (vt) {
      const Ue = tt ? vt.right - $e.left : $e.right - vt.left;
      if (Ue >= ve - 0.5) return;
      const xt = Math.ceil(ve - Ue), qt = () => {
        z.scrollLeft = z.scrollLeft + (tt ? -xt : xt);
      };
      qt(), requestAnimationFrame(() => requestAnimationFrame(qt));
    } else {
      const Ue = Ot.filter((zt) => zt.left >= $e.left && zt.right <= $e.right), xt = Ue[Ue.length - 1], qt = xt ? tt ? xt.left - $e.left : $e.right - xt.right : 0, fa = Math.ceil(Math.min(ve + qt, ve + Fe));
      z.scrollLeft = z.scrollLeft + (tt ? -fa : fa);
    }
  };
  He(re, [d]), X(() => {
    const z = ce.current;
    if (!z || typeof ResizeObserver > "u") return;
    const ve = new ResizeObserver(() => requestAnimationFrame(re));
    ve.observe(z);
    for (const $e of z.querySelectorAll(":scope > .mds-ask-suggestion"))
      ve.observe($e);
    const Fe = document.fonts;
    return Fe && Fe.ready.then(() => re()), () => ve.disconnect();
  }, []);
  const be = B(a ?? ""), ke = B(null), [Ae, Be] = j(!1), ue = B(null), W = B(null), fe = mr(), de = fe.keyboardHeight > 0 ? fe.keyboardHeight : 0, le = B(!0), E = B({ y: 0, active: !1 }), te = B(null);
  He(() => {
    const z = te.current, ve = ue.current?.closest(".mds-ask-panel") ?? null;
    if (!z || !ve) return;
    const Fe = () => {
      ve.style.setProperty("--mds-ask-writing-size", `${z.offsetHeight + de}px`);
    };
    if (Fe(), typeof ResizeObserver > "u") return;
    const $e = new ResizeObserver(Fe);
    return $e.observe(z), () => $e.disconnect();
  }, [de]);
  const [oe, q] = j(!1);
  X(() => {
    q(!!ue.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const D = vn() || oe, [U, J] = j(!1), F = () => {
    const z = ue.current;
    if (!z) return;
    const ve = z.scrollHeight - z.scrollTop - z.clientHeight;
    J(ve > Le("layout.ask-scroll-jump-after"));
  }, ae = () => F(), me = () => {
    const z = ue.current;
    if (!z) return;
    const ve = Math.max(0, z.scrollHeight - z.clientHeight);
    typeof z.scrollTo == "function" ? z.scrollTo({ top: ve, behavior: D ? "auto" : "smooth" }) : z.scrollTop = ve;
  };
  X(() => {
    const z = a ?? "";
    z !== be.current && (be.current = z, _(z));
  }, [a]), X(() => {
    h || ke.current?.focus();
  }, []);
  const se = (z) => {
    be.current = z, _(z), H?.(z);
  }, Me = B(null), De = (z, ve) => {
    Be(z), v?.(z, ve), !z && ve === "ended" && requestAnimationFrame(() => Me.current?.focus());
  }, et = (z) => {
    L((ve) => z === "backspace" ? ve.slice(0, -1) : z === "." ? ve.includes(".") ? ve : ve === "" ? "0." : `${ve}.` : Zt(ve + z));
  }, qe = I && Number(G) > 0, ze = () => {
    if (!qe || r === "offline") return;
    const z = Ze(G, { texts: xe() });
    M?.(z.display), L(""), O(!1);
  }, We = Ze(G === "" ? null : G, { texts: xe() }), it = G === "" ? "" : `${We.int}${We.frac}`;
  He(() => {
    const z = ue.current;
    if (!z) return;
    const ve = z.querySelectorAll(".mds-ask-user-message"), Fe = ve.length > 0 ? ve[ve.length - 1] : null;
    if (!Fe || Fe === W.current) return;
    W.current = Fe;
    const $e = Fe.getBoundingClientRect().top - z.getBoundingClientRect().top + z.scrollTop - z.clientTop, tt = getComputedStyle(Fe).translate, Ot = tt && tt !== "none" && parseFloat(tt.split(/\s+/)[1] ?? tt.split(/\s+/)[0]) || 0, vt = Math.max(0, Math.min($e - Ot, z.scrollHeight - z.clientHeight));
    typeof z.scrollTo == "function" ? z.scrollTo({ top: vt, behavior: D ? "auto" : "smooth" }) : z.scrollTop = vt;
  }), He(() => {
    const z = ue.current;
    if (!z || de <= 0 || !le.current) return;
    const ve = Math.max(0, z.scrollHeight - z.clientHeight);
    z.scrollTop >= ve - 1 || (typeof z.scrollTo == "function" ? z.scrollTo({ top: ve, behavior: "auto" }) : z.scrollTop = ve);
  }, [de]), He(() => {
    const z = ue.current;
    z && (le.current = z.scrollTop + z.clientHeight >= z.scrollHeight - 1, F());
  });
  const ut = (z) => {
    z.pointerType === "touch" && (E.current = { y: z.clientY, active: !0 }), !z.target.closest(
      'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'
    ) && z.preventDefault();
  }, An = (z) => {
    if (!E.current.active || z.pointerType !== "touch") return;
    z.clientY - E.current.y >= Le("motion.gesture.overdrag-max") && (E.current.active = !1, document.activeElement === ke.current && ke.current?.blur());
  }, pa = () => {
    E.current.active = !1;
  }, Ur = () => {
    !$.trim() || r === "offline" || (M?.($), _(""), be.current = "", H?.(""));
  };
  return /* @__PURE__ */ t(
    Ce,
    {
      label: l("ask.title"),
      className: ["mds-ask-panel-sheet--screen", C].filter(Boolean).join(" "),
      hideClose: !0,
      onDismiss: y,
      onClosed: S,
      id: Z,
      style: V,
      ref: T,
      "data-ds-check": "ask-panel",
      ...R,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-header-lead", children: /* @__PURE__ */ t(u1, { label: e, caption: n }) }),
          /* @__PURE__ */ c("div", { className: "mds-ask-panel-header-trail", children: [
            x ? /* @__PURE__ */ t(Pe, { label: l("ask.historyTitle"), onPress: x, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(la, { size: 20 }) }) : null,
            /* @__PURE__ */ t(Pe, { label: l("ask.close"), onPress: y, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(Mt, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ c(
          "div",
          {
            ref: ue,
            onPointerDown: ut,
            onPointerMove: An,
            onPointerUp: pa,
            onPointerCancel: pa,
            onScroll: ae,
            className: [
              "mds-ask-panel-conversation",
              /* R4-9 (العين الجديدة): the empty conversation distributes its
               * welcome — never a bottom-glued first impression. */
              s ? "mds-ask-panel-conversation--empty" : ""
            ].filter(Boolean).join(" "),
            children: [
              r === "offline" ? /* @__PURE__ */ t(Dr, { tone: "offline", label: l("ask.offline") }) : null,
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
                      "--mds-ask-landing-unit": `${Le("motion.brand.assemble.offset") * p1 / Le("size.ask-landing-symbol")}px`
                    },
                    children: /* @__PURE__ */ t(Et, { size: Le("size.ask-landing-symbol") })
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-welcome-text mds-type-title-screen", children: o })
              ] }) : null,
              A,
              i ? /* @__PURE__ */ t("div", { className: "mds-ask-panel-reserve", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: te,
            className: "mds-ask-panel-writing",
            style: de > 0 ? { marginBlockEnd: `${de}px` } : void 0,
            children: [
              d && d.length && !Ae ? (
                /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
                   الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
                   ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
                   40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
                   وأيقونة 16 بلون text-secondary، ونص type.label بلون
                   text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-suggestions", role: "group", "aria-label": l("ask.suggestions"), ref: ce, children: d.slice(0, 6).map((z) => {
                  const ve = typeof z == "string" ? z : z.text, Fe = typeof z == "object" && z.icon === "calendar" ? /* @__PURE__ */ t(It, { size: 16 }) : typeof z == "object" && z.icon === "chart" ? /* @__PURE__ */ t(oo, { size: 16 }) : typeof z == "object" && z.icon === "debt" ? /* @__PURE__ */ t(Bs, { size: 16 }) : typeof z == "object" && z.icon === "fund-cash" ? /* @__PURE__ */ t(br, { size: 16 }) : typeof z == "object" && z.icon === "note" ? /* @__PURE__ */ t(bo, { size: 16 }) : null;
                  return /* @__PURE__ */ c(
                    "button",
                    {
                      type: "button",
                      className: "mds-ask-suggestion",
                      onClick: () => b?.(ve),
                      children: [
                        Fe ? /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-icon", "aria-hidden": "true", children: Fe }) : null,
                        /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: ve })
                      ]
                    },
                    ve
                  );
                }) })
              ) : null,
              w ? /* @__PURE__ */ t("p", { className: "mds-ask-panel-voice-notice mds-type-caption", "data-voice-notice": w, children: l(w === "hint" ? "ask.voiceHint" : "voice.pressToRecord") }) : null,
              /* @__PURE__ */ t("div", { className: "mds-ask-panel-box", "data-ask-recording": Ae || void 0, children: I ? (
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
                /* @__PURE__ */ c(ee, { children: [
                  /* @__PURE__ */ c("div", { className: "mds-ask-panel-amount", children: [
                    /* @__PURE__ */ t(
                      "input",
                      {
                        className: "mds-ask-panel-amount-input mds-number-lg",
                        inputMode: "none",
                        readOnly: !0,
                        "aria-label": l("ask.amountEntry"),
                        placeholder: l("ask.amountPlaceholder"),
                        value: it,
                        onPointerDown: () => {
                          ge.current = !0, O((z) => !z);
                        },
                        onFocus: () => {
                          ge.current || O(!0);
                        },
                        onClick: () => {
                          ge.current = !1;
                        },
                        onBlur: () => {
                          ge.current = !1;
                        }
                      }
                    ),
                    /* @__PURE__ */ t("span", { className: "mds-ask-panel-amount-unit", children: xe().unit })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || h ? /* @__PURE__ */ t(
                    Yt,
                    {
                      presentation: "inline",
                      value: "",
                      recording: h,
                      capture: f,
                      transcript: g,
                      supported: k,
                      permissionDenied: N,
                      onChange: (z) => L(Zt(z)),
                      onRecordingChange: De,
                      disabled: r === "offline"
                    }
                  ) : qe ? /* @__PURE__ */ t(
                    Pe,
                    {
                      ref: Me,
                      label: l("ask.send"),
                      onPress: ze,
                      disabled: r === "offline",
                      className: "mds-ask-panel-send",
                      children: /* @__PURE__ */ t(ka, { size: 24 })
                    }
                  ) : /* @__PURE__ */ c(ee, { children: [
                    /* @__PURE__ */ t(
                      Yt,
                      {
                        presentation: "inline",
                        value: "",
                        transcript: g,
                        supported: k,
                        permissionDenied: N,
                        onChange: (z) => L(Zt(z)),
                        onRecordingChange: De,
                        disabled: r === "offline"
                      }
                    ),
                    /* @__PURE__ */ t(
                      Pe,
                      {
                        label: l("ask.backToWriting"),
                        onPress: () => u?.("text"),
                        disabled: r === "offline",
                        className: "mds-ask-panel-keyboard",
                        children: /* @__PURE__ */ t(ad, { size: 24 })
                      }
                    )
                  ] }) })
                ] })
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    ref: ke,
                    className: "mds-ask-panel-field mds-type-body",
                    "aria-label": l("ask.askMicro"),
                    placeholder: m ?? l("ask.fieldPlaceholder"),
                    value: $,
                    enterKeyHint: "send",
                    rows: 1,
                    onChange: (z) => se(z.target.value)
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || h ? /* @__PURE__ */ t(
                  Yt,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: se,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    supported: k,
                    permissionDenied: N,
                    onRecordingChange: De
                  }
                ) : i && P ? /* @__PURE__ */ t(
                  Pe,
                  {
                    label: l("ask.stopAnswer"),
                    onPress: P,
                    className: "mds-ask-panel-stop",
                    children: /* @__PURE__ */ t(Ys, { size: 24 })
                  }
                ) : $.trim() === "" ? /* @__PURE__ */ t(
                  Yt,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: se,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    supported: k,
                    permissionDenied: N,
                    onRecordingChange: De
                  }
                ) : /* @__PURE__ */ t(
                  Pe,
                  {
                    ref: Me,
                    label: l("ask.send"),
                    onPress: Ur,
                    disabled: r === "offline",
                    className: "mds-ask-panel-send",
                    children: /* @__PURE__ */ t(ka, { size: 24 })
                  }
                ) })
              ] }) }),
              I && Y ? (
                /* §4.2: the decimal keypad under the box — the field's own
                 * press opens it (never by itself); the keys land in the raw
                 * amount and the pad reads it back for its impossible keys. */
                /* @__PURE__ */ t(
                  Sr,
                  {
                    value: G,
                    onChange: et,
                    disabled: r === "offline",
                    className: "mds-ask-panel-keypad"
                  }
                )
              ) : null
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-ask-panel-fade", "aria-hidden": "true" }),
        U ? /* @__PURE__ */ t(Pe, { label: l("ask.jumpLatest"), onPress: me, className: "mds-ask-panel-jump", children: /* @__PURE__ */ t(ot, { size: 20 }) }) : null
      ] })
    }
  );
}
const d8 = ["first-open", "conversation", "offline"];
function c8({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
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
      ...m,
      children: [
        /* @__PURE__ */ t(ha, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(kr, { size: 16 }) }) : null,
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
const m8 = ["sent", "voice", "error"];
function u8({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  actions: i,
  onRetry: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const h = mt();
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: d,
      style: m,
      className: ["mds-ask-answer", o].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...u,
      children: [
        n === "loading" ? /* @__PURE__ */ t(h1, {}) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(Et, { size: 16 }) }) }),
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
const h8 = ["idle", "loading", "error"], er = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;
function tr(e) {
  return e.split(er).map(
    (a, r) => er.test(a) ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: a }, r) : /* @__PURE__ */ t(ta, { children: a }, r)
  );
}
function p8({
  label: e,
  value: n,
  direction: a,
  items: r,
  trailing: i,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  const [u, h] = j(!1);
  return r ? /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "div",
      {
        ref: m,
        id: o,
        style: d,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...p,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-ask-computed-row", children: [
            /* @__PURE__ */ c("span", { className: "mds-ask-computed-value mds-number-lg", children: [
              /* @__PURE__ */ t(
                "bdi",
                {
                  className: a !== void 0 ? `mds-ask-computed-value--${a}` : void 0,
                  dir: "ltr",
                  children: n
                }
              ),
              i ? /* @__PURE__ */ t("span", { className: "mds-ask-computed-unit", children: i }) : null
            ] }),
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
          r.caption ? /* @__PURE__ */ t("p", { className: "mds-ask-computed-context mds-type-caption", children: tr(r.caption) }) : null
        ]
      }
    ),
    u ? /* @__PURE__ */ t(Ce, { label: l("ask.numberSource"), onDismiss: () => h(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: tr(r.caption) }),
      /* @__PURE__ */ t(Ee, { children: r.rows })
    ] }) }) : null
  ] }) : null;
}
const f8 = ["idle", "source-open"];
function g8({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const { isPressed: p, pressProps: u } = Q({ onPress: () => !a && r?.(), disabled: a });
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
        p ? "mds-ask-nav-result--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...u,
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: l("ask.gone") }) : null
      ]
    }
  );
}
const b8 = ["live", "gone"];
function k8({
  label: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-ask-limit", n].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${l("ask.microPrefix")} ${e}`,
      "data-ds-check": "ask-limit",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(gr, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: e })
      ]
    }
  );
}
const v8 = ["permission", "data"];
function f1({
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
      children: /* @__PURE__ */ t(Et, { size: 16 })
    }
  );
}
const x8 = ["idle"], g1 = Le("motion.response-max-ms"), b1 = ["saved", "cancelled", "undone", "held", "expired"], k1 = 4, v1 = 5;
function x1({ state: e }) {
  return /* @__PURE__ */ t("span", { className: e === "saved" ? "mds-ask-draft-mark mds-ask-draft-mark--done" : "mds-ask-draft-mark", "aria-hidden": "true", children: e === "cancelled" ? /* @__PURE__ */ t(Mt, { size: 24 }) : e === "undone" ? /* @__PURE__ */ t(la, { size: 24 }) : e === "held" ? /* @__PURE__ */ t(kn, { size: 20 }) : e === "expired" ? /* @__PURE__ */ t(ia, { size: 20 }) : /* @__PURE__ */ t(vr, { size: 24 }) });
}
function y8({
  title: e,
  icon: n,
  value: a,
  direction: r,
  rows: i,
  items: s,
  state: o = "pending",
  irreversible: d = !1,
  actionLabel: m,
  note: p,
  onChange: u,
  onPress: h,
  onEdit: f,
  onCancel: g,
  onUndo: v,
  className: k,
  id: N,
  style: w,
  ref: b,
  ...x
}) {
  const [P, A] = j(!1), H = B(0), M = B(a), [y, S] = j(0);
  X(() => {
    M.current !== a && (M.current = a, S((ue) => ue + 1));
  }, [a]);
  const C = b1.includes(o), Z = s ?? i ?? [], V = (i ?? []).find((ue) => ue.state === "missing"), T = (s ?? []).find((ue) => ue.state === "missing"), R = !!(V ?? T), $ = (s ?? []).some((ue) => ue.state === "saved"), _ = (s ?? []).some((ue) => ue.state === "failed"), G = o === "sending", L = !!(s && $ && _);
  let I;
  o === "sending" ? I = l("askDraft.saving") : o === "editing" ? I = l("askDraft.done") : o === "unknown" ? I = l("askDraft.verify") : L ? I = l("askDraft.retryRest") : o === "failed" ? I = l("ask.retry") : R ? I = l("askDraft.completeMissing") : s ? I = l("askDraft.confirmAll").replace("{count}", String(s.length)) : d ? I = m ?? l("askDraft.confirm") : I = l("askDraft.confirm");
  const Y = () => {
    if (G) return;
    const ue = Date.now();
    if (!(ue - H.current < g1)) {
      if (H.current = ue, R) {
        (V ?? T)?.onPress?.();
        return;
      }
      if (d && o !== "saved") {
        A(!0);
        return;
      }
      h?.();
    }
  }, O = (() => {
    if (L)
      return { tone: "problem", label: l("askDraft.badgeUnsaved") };
    if (d && o === "pending")
      return { tone: "waiting", label: l("askDraft.badgeNotDone") };
    switch (o) {
      case "pending":
      case "sending":
      case "offline":
        return R ? { tone: "waiting", label: l("askDraft.badgeMissing") } : { tone: "waiting", label: l("askDraft.badgeUnsaved") };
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
  })(), K = (() => {
    if (p !== void 0)
      return o === "saved" ? `${l("askDraft.receiptSaved")} · ${p}` : p;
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
  })(), ie = y > 0 ? "mds-ask-draft-value--flash" : "", ge = () => a === void 0 ? null : typeof a == "number" ? o === "editing" ? /* @__PURE__ */ t("div", { className: "mds-ask-draft-value-field", children: /* @__PURE__ */ t(
    Ar,
    {
      label: e,
      value: String(a),
      onChange: u,
      disabled: G
    }
  ) }) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--amount", ie].filter(Boolean).join(" "), children: /* @__PURE__ */ t(ye, { value: a, size: "hero", direction: r, muted: o === "cancelled" || o === "undone" || o === "expired" }) }, y) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section", ie].filter(Boolean).join(" "), children: a }, y), ce = [];
  let re = 0, be = 0;
  for (const ue of Z) {
    const W = ue.state === "missing" || ue.state === "uncertain";
    W || re < (s ? v1 : k1) ? (ce.push(ue), W || (re += 1)) : be += 1;
  }
  const ke = l(s ? "askDraft.allThings" : "askDraft.allDetails").replace("{count}", String(be)), Ae = [
    "mds-ask-draft-card",
    `mds-ask-draft-card--${o}`,
    d ? "mds-ask-draft-card--irreversible" : "",
    C ? "mds-ask-draft-card--receipt" : "",
    k
  ].filter(Boolean).join(" ");
  if (C) {
    const ue = o === "saved" ? v ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: v, disabled: G, children: l("askDraft.undo") }) : null : o === "held" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: l("askDraft.open") }) : o === "expired" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: l("askDraft.prepare") }) : null;
    return /* @__PURE__ */ t(
      "section",
      {
        ref: b,
        id: N,
        style: w,
        className: Ae,
        "data-ds-check": "ask-draft-card",
        ...x,
        children: /* @__PURE__ */ c("div", { className: "mds-ask-draft-receipt", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-receipt-body", onClick: () => {
            H.current = Date.now(), h?.();
          }, children: [
            /* @__PURE__ */ t(x1, { state: o }),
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
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-note mds-type-caption", children: K })
            ] })
          ] }),
          ue
        ] })
      }
    );
  }
  const Be = (ue) => ue.map((W, fe) => {
    const de = s !== void 0, le = W.state === "missing", E = W.state === "uncertain", te = W.state, oe = [
      "mds-ask-draft-row",
      de ? "mds-ask-draft-row--item" : "",
      le ? "mds-ask-draft-row--missing" : "",
      E ? "mds-ask-draft-row--uncertain" : "",
      te === "saved" ? "mds-ask-draft-row--saved" : "",
      te === "failed" ? "mds-ask-draft-row--failed" : ""
    ].filter(Boolean).join(" "), q = /* @__PURE__ */ c(ee, { children: [
      de && W.icon ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-icon", "aria-hidden": "true", children: W.icon }) : null,
      /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-words", children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: W.label }),
        de && W.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-caption mds-type-caption", children: W.caption }) : null,
        E && W.value ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-uncertain-note", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: W.value }),
          /* @__PURE__ */ c("span", { className: "mds-ask-draft-confirm-note mds-type-caption", children: [
            l("askDraft.confirmIt"),
            /* @__PURE__ */ t(Je, { size: 16 })
          ] })
        ] }) : null
      ] }),
      le ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-missing-note mds-type-body-strong", children: [
        l("askDraft.choose"),
        /* @__PURE__ */ t(Je, { size: 16 })
      ] }) : te === "saved" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption", children: [
        /* @__PURE__ */ t(ra, { size: 14 }),
        l("askDraft.badgeSaved")
      ] }) : te === "failed" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption", children: [
        /* @__PURE__ */ t(Rt, { size: 14 }),
        l("askDraft.badgeUnsaved")
      ] }) : !E && W.value ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: W.value }) : null
    ] });
    return !G && (W.onPress !== void 0 || le) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: oe,
        onClick: () => W.onPress?.(),
        disabled: G,
        children: q
      },
      `${W.label}-${fe}`
    ) : /* @__PURE__ */ t("div", { className: oe, role: "row", children: q }, `${W.label}-${fe}`);
  });
  return /* @__PURE__ */ c(
    "section",
    {
      ref: b,
      id: N,
      style: w,
      className: Ae,
      "data-ds-check": "ask-draft-card",
      "aria-busy": o === "sending" || void 0,
      ...x,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-draft-body", "data-ds-presence": "entering", children: [
          /* @__PURE__ */ c("header", { className: "mds-ask-draft-header", children: [
            n ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-header-icon", "aria-hidden": "true", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-ask-draft-title mds-type-label-strong", children: e }),
            O ? /* @__PURE__ */ t(Se, { tone: O.tone, label: O.label }) : null
          ] }),
          ge(),
          d ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-warning mds-type-body", children: [
            /* @__PURE__ */ t(bn, { size: 24 }),
            l("askDraft.warningIrreversible")
          ] }) : null,
          o === "failed" ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-problem mds-type-body", children: [
            /* @__PURE__ */ t(Rt, { size: 14 }),
            l("askDraft.failedLine")
          ] }) : null,
          o === "unknown" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: l("askDraft.unknownLine") }) : null,
          o === "offline" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: l("askDraft.offlineLine") }) : null,
          Z.length ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-rows", children: [
            Be(ce),
            be > 0 ? /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-row mds-ask-draft-row--all", onClick: () => h?.(), disabled: G, children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: ke }),
              /* @__PURE__ */ t(Je, { size: 16 })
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
                disabled: o === "offline" || G,
                className: "mds-ask-draft-primary",
                children: I
              }
            ),
            o === "editing" ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: g, className: "mds-ask-draft-back", children: l("askDraft.undoEdit") }) : o !== "sending" && o !== "unknown" ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-secondaries", children: [
              !d && f ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: f, disabled: o === "offline", children: l("askDraft.edit") }) : null,
              g ? /* @__PURE__ */ t(Ne, { variant: "text", size: "sm", onPress: g, disabled: o === "offline", children: l(d ? "askDraft.back" : "askDraft.cancel") }) : null
            ] }) : null
          ] })
        ] }, o === "editing" ? "editing" : "view"),
        d && P ? /* @__PURE__ */ t(
          Nn,
          {
            label: m ?? l("askDraft.confirm"),
            caption: l("askDraft.warningIrreversible"),
            value: m ?? l("askDraft.confirm"),
            onPress: () => {
              A(!1), h?.();
            },
            onDismiss: () => A(!1)
          }
        ) : null
      ]
    }
  );
}
const w8 = [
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
], y1 = 16, w1 = 2, N1 = 5;
function A1(e) {
  return e.slice(0, N1).map((n) => typeof n == "string" ? { label: n } : n);
}
function N8({
  options: e,
  onPress: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = A1(e), [m, p] = j(null), u = d.every((g) => !g.caption && g.label.length <= y1), h = (g, v) => {
    m === null && (p(g), n(v));
  }, f = [
    "mds-ask-replies",
    u ? "mds-ask-replies--short" : "mds-ask-replies--long",
    m !== null ? "mds-ask-replies--chosen" : "",
    a
  ].filter(Boolean).join(" ");
  return d.length < w1 ? null : /* @__PURE__ */ t(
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
      children: d.map((g, v) => {
        const k = m === v, w = [
          "mds-ask-reply",
          k ? "mds-ask-reply--picked" : "",
          m !== null && !k ? "mds-ask-reply--gone" : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: w,
            onClick: () => h(v, g.label),
            disabled: m !== null,
            children: /* @__PURE__ */ c("span", { className: "mds-ask-reply-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-reply-label mds-type-body-strong", children: g.label }),
              !u && g.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-reply-caption mds-type-caption", children: g.caption }) : null
            ] })
          },
          g.label
        );
      })
    }
  );
}
const A8 = ["short", "long", "pressed"];
function S8({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: o,
  style: d,
  ref: m,
  ...p
}) {
  return /* @__PURE__ */ c(
    Ee,
    {
      ref: m,
      id: o,
      style: d,
      className: ["mds-chart-card", s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? pe({ text: e }) : e }),
          r ? /* @__PURE__ */ t(f1, { label: i ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(ne, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: l("chart.empty") }) : n })
      ]
    }
  );
}
const P8 = ["idle", "loading", "empty"];
function nr(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function M8({
  items: e,
  latest: n,
  hidden: a = !1,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = B(null), [p, u] = j(null), [h, f] = j("all"), g = B(() => {
  }), v = e.map((y) => y.value), k = Math.min(0, ...v), N = Math.max(0, ...v), w = Math.max(N - k, 1), b = k < 0 ? `${(N - 0) / w * 100}%` : "100%", x = k < 0, P = typeof n == "number" && n >= 0 && n < e.length ? n : e.length - 1, A = e.some((y) => y.incomplete);
  He(() => {
    const y = m.current;
    if (!y || e.length < 2 || y.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const V = m.current;
      if (!V) return;
      const R = V.querySelectorAll(".mds-chart-bars-label")[0], $ = R?.querySelector(".mds-chart-bars-label-text");
      if (!R || !$) return;
      const _ = R.parentElement;
      _ && f($.scrollWidth > _.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const Z = new MutationObserver(C);
    return Z.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => Z.disconnect();
  }, [e]);
  const H = (y) => {
    g.current();
    const S = m.current;
    if (!S) return;
    const C = S.getBoundingClientRect(), Z = (y - C.left) / C.width, V = Math.min(e.length - 1, Math.max(0, Math.floor(Z * e.length)));
    u(V);
  }, M = e.map(
    (y) => [y.label, a ? "" : String(y.value), y.incomplete ? l("chart.incompleteSr") : ""].filter(Boolean).join(l("sr.listSeparator"))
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
            ref: m,
            className: "mds-chart-bars-plot",
            onPointerDown: (y) => {
              y.currentTarget.setPointerCapture?.(y.pointerId), H(y.clientX);
            },
            onPointerMove: (y) => {
              p !== null && H(y.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: [
              x ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-area", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: b } }) }) : null,
              e.map((y, S) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": p === S || void 0, children: [
                y.value < 0 ? (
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
                        S === P ? "mds-chart-bars-bar--latest-negative" : "",
                        y.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        p === S ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: nr(y.value, k, N), insetBlockStart: b }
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
                        S === P ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        y.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        p === S ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: nr(y.value, k, N),
                        insetBlockEnd: x ? `calc(100% - ${b})` : "0%"
                      }
                    }
                  ) })
                ),
                p === S && !a ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-badge", children: [
                  y.shortLabel ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge-label", children: y.label }) : null,
                  /* @__PURE__ */ t(ye, { value: Math.abs(y.value), direction: y.value < 0 ? "loss" : "in", size: "md" })
                ] }) : null,
                y.value < 0 && !a && e.length <= 6 ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value",
                    style: { insetBlockEnd: `calc(100% - ${b} + var(--mds-space-4))` },
                    children: /* @__PURE__ */ t(ye, { value: Math.abs(y.value), direction: "loss", size: "md" })
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: h === "ends" && S !== 0 && S !== P ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: pe({ text: y.shortLabel ?? y.label }) }) })
              ] }, y.label))
            ]
          }
        ),
        A ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: l("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const H8 = ["positive", "negative", "incomplete"], S1 = 5;
function C8({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const m = e.slice(0, S1), p = e.length - m.length, u = Math.max(...e.map((f) => f.value), 1), h = e.map((f) => [f.label, n ? "" : String(f.value)].filter(Boolean).join(l("sr.listSeparator"))).join(l("sr.listSeparator"));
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
        m.map((f, g) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: pe({ text: f.label }) }),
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
              style: { inlineSize: `${Math.max(f.value / u * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, f.label)),
        p > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: l("chart.all") }) : null
      ]
    }
  );
}
const B8 = ["plain", "captions"], Tt = 320, tn = 160, Xn = Te.size["dot-signal"] / 2, P1 = Te.border["signal-line"], Nt = Xn + P1;
function T8({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = B(null), [m, p] = j(null);
  if (e.length < 12) return null;
  const u = e.map((M) => M.value), h = e.length, f = Math.min(...u), g = Math.max(...u), v = Math.max(g - f, 1), k = (M) => Tt - Nt - M / (h - 1) * (Tt - 2 * Nt), N = (M) => Nt + (1 - (M - f) / v) * (tn - 2 * Nt), w = e.map((M, y) => `${k(y).toFixed(2)},${N(M.value).toFixed(2)}`).join(" "), b = `M ${k(h - 1).toFixed(2)},${(tn - Nt).toFixed(2)} L ${e.map((M, y) => `${k(y).toFixed(2)},${N(M.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(tn - Nt).toFixed(2)} Z`, x = Math.round((h - 1) / 2), P = (h > 7 ? [h - 1, x, 0] : [h - 1, h - 1 - Math.round((h - 1) / 3), h - 1 - Math.round(2 * (h - 1) / 3), 0]).filter((M) => M >= 0 && M < h).filter((M, y, S) => S.indexOf(M) === y), A = (M) => {
    const y = d.current;
    if (!y) return;
    const S = y.getBoundingClientRect(), C = 1 - (M - S.left) / S.width, Z = Math.min(h - 1, Math.max(0, Math.round(C * (h - 1))));
    p(Z);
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
            M.currentTarget.setPointerCapture?.(M.pointerId), A(M.clientX);
          },
          onPointerMove: (M) => {
            m !== null && A(M.clientX);
          },
          onPointerUp: () => p(null),
          onPointerCancel: () => p(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${Tt} ${tn}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: b }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: w }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: k(h - 1), cy: N(u[h - 1]), r: Xn }),
              m !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: k(m), cy: N(u[m]), r: Xn }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(m) / Tt * 100}%` }, children: /* @__PURE__ */ t(ye, { value: u[m], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: P.map((M) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  M === 0 ? "mds-chart-line-label--start" : "",
                  M === h - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: M === 0 ? { insetInlineStart: "0" } : M === h - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${k(M) / Tt * 100}%` },
                children: pe({ text: e[M].label })
              },
              M
            )) })
          ]
        }
      )
    }
  );
}
const j8 = ["year", "scrub"], M1 = 4;
function Z8({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = e.slice(0, M1), m = Math.max(d.reduce((u, h) => u + h.value, 0), 1), p = d.map((u) => `${u.label} ${u.percent}%`).join(l("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": p,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: d.map((u, h) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${h + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(u.value / m * 100).toFixed(2)}%` }
          },
          u.label
        )) }),
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-legend", children: d.map((u) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${d.indexOf(u) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: pe({ text: u.label }) }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ t(ye, { value: u.value }),
            " · ",
            u.percent,
            "%"
          ] })
        ] }, u.label)) })
      ]
    }
  );
}
const L8 = ["idle", "hidden"];
function $8({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = B(null), [m, p] = j(null), u = e.flatMap((k) => [k.value, k.previous]), h = Math.max(...u, 1), f = e.length - 1, g = (k) => {
    const N = d.current;
    if (!N) return;
    const w = N.getBoundingClientRect(), b = (k - w.left) / w.width, x = Math.min(e.length - 1, Math.max(0, Math.floor(b * e.length)));
    p(x);
  }, v = e.map((k) => l("manage.compareSlot", {
    label: k.label,
    current: l("chart.thisWeek"),
    value: String(k.value),
    previous: l("chart.lastWeek"),
    prev: String(k.previous)
  })).join(l("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": v,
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
            onPointerDown: (k) => {
              k.currentTarget.setPointerCapture?.(k.pointerId), g(k.clientX);
            },
            onPointerMove: (k) => {
              m !== null && g(k.clientX);
            },
            onPointerUp: () => p(null),
            onPointerCancel: () => p(null),
            children: e.map((k, N) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      N === f ? "mds-chart-compare-bar--latest" : "",
                      m === N ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(k.value / h).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(k.previous / h).toFixed(3)})` }
                  }
                )
              ] }),
              m === N && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(ye, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const V8 = ["idle", "scrub"], H1 = "https://www.google.com/maps/search/?api=1&query=", C1 = "https://www.google.com/maps/search/?api=1&query=";
function Kn(e) {
  return typeof e == "string" ? { title: e } : e;
}
function At(e) {
  return e ? Kn(e).title : "";
}
function B1(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${C1}${n},${a}`;
  }
  return `${H1}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function T1({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: o,
  className: d,
  id: m,
  style: p,
  ref: u,
  ...h
}) {
  const f = Kn(n), g = a ? Kn(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: u,
        id: m,
        style: p,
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
        ref: u,
        id: m,
        style: p,
        className: ["mds-route-line", d].filter(Boolean).join(" "),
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
        ref: u,
        id: m,
        style: p,
        className: ["mds-route-line", d].filter(Boolean).join(" "),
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
  const v = i === "problem", k = r === "carrying" || r === "delivered", N = r === "delivered", w = r === "before" ? "mds-route-line-dot--ring-draft" : v ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", b = l("common.comma"), x = [
    `${l("route.srFrom")} ${f.title}${f.address ? `${b} ${f.address}` : ""}`,
    g ? `${l("route.srTo")} ${g.title}${g.address ? `${b} ${g.address}` : ""}` : "",
    l(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(b), P = (A, H) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: A.title }),
    A.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: A.address }) : null,
    A.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: A.contactLabel }) : null,
    A.contact && A.phone && A.name ? /* @__PURE__ */ t(t1, { value: A.phone, label: A.name, ...A.contact }) : null,
    s && (A.mapQuery || A.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: B1(A),
        target: "_blank",
        rel: "noopener noreferrer",
        children: l("route.openMaps", { area: A.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: p,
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
                  k ? "mds-route-line-dot--filled" : "mds-route-line-dot--ring"
                ].filter(Boolean).join(" ")
              }
            ),
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-track",
                  k ? "mds-route-line-track--active" : ""
                ].filter(Boolean).join(" ")
              }
            ),
            g ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  N ? "mds-route-line-dot--filled" : w
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-route-line-stops", children: [
            P(f, !1),
            g ? P(g, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const jt = 96, j1 = 0.5, En = /* @__PURE__ */ new Set();
function R8({
  label: e,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  statusAtEnd: s = !1,
  statusInline: o = !1,
  labelLines: d = 1,
  leading: m,
  meta: p,
  more: u,
  extraStatus: h,
  trailing: f,
  action: g,
  swipeAction: v,
  onPress: k,
  className: N,
  id: w,
  style: b,
  ref: x,
  ...P
}) {
  const { isPressed: A, pressProps: H } = Q({ onPress: () => k?.(), disabled: !1 }), [M, y] = j(0), [S, C] = j(!1), Z = B(() => C(!1));
  X(() => {
    const O = () => C(!1);
    return Z.current = O, En.add(O), () => {
      En.delete(O);
    };
  }, []);
  const V = B(null), T = B(null), R = B(!1), $ = (O) => {
    v && (V.current = O.clientX, T.current = O.clientY, R.current = !1);
  }, _ = (O) => {
    if (V.current === null || T.current === null) return;
    const K = V.current - O.clientX, ie = O.clientY - T.current;
    if (!R.current && Math.abs(K) > 8 && Math.abs(K) >= 1.5 * Math.abs(ie)) {
      R.current = !0;
      try {
        O.currentTarget.setPointerCapture?.(O.pointerId);
      } catch {
      }
    }
    R.current && y(Math.max(0, Math.min(jt, (S ? jt : 0) + K)));
  }, G = (O) => {
    if (!R.current) {
      V.current = null;
      return;
    }
    R.current = !1, V.current = null;
    const K = M >= jt * j1;
    if (K && !S)
      for (const ie of En)
        ie !== Z.current && ie();
    C(K), y(0);
  }, L = [
    r ? l("order.attentionSr") : "",
    e,
    i?.label,
    a ? `${a.from} ${l("order.routeArrow")} ${a.to}` : "",
    n.map(L1).filter(Boolean).join(" · ")
  ].filter(Boolean).join(l("manage.arrowSr")), I = S ? jt : M, Y = g || u ? /* @__PURE__ */ c(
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
        u ? (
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
              "aria-label": l("manage.morePair", { action: u.label, name: e }),
              onPress: u.onPress,
              children: /* @__PURE__ */ t(sa, { size: 20 })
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
      id: w,
      style: b,
      className: [
        "mds-order-row",
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        m ? "mds-order-row--cover" : "",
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
        A ? "mds-order-row--pressed" : "",
        N
      ].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      "data-ds-row": "",
      ...P,
      children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${I}px)` },
            onPointerDown: (O) => {
              $(O), H.onPointerDown(O);
            },
            onPointerMove: (O) => {
              _(O), H.onPointerMove(O);
            },
            onPointerUp: (O) => {
              G(), H.onPointerUp(O);
            },
            onPointerCancel: (O) => {
              G(), H.onPointerCancel(O);
            },
            children: [
              m ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: m }) : null,
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }),
                  s || o ? null : i ? /* @__PURE__ */ t(Se, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  s || o ? null : h ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(Se, { tone: h.tone, label: h.label, icon: h.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ t(T1, { variant: "compact", from: a.from, to: a.to }) : null,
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
                      o && i ? /* @__PURE__ */ t(Se, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                      o && h ? /* @__PURE__ */ t(Se, { tone: h.tone, label: h.label, icon: h.icon }) : null,
                      n.map((O, K) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                        K > 0 || o && (i || h) ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                        Z1(O)
                      ] }, K))
                    ]
                  }
                ),
                p && p.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                      except the §5 statusInline rows where it clamps at two
                      («حتى سطرين» — the CSS below). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: p.map((O, K) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: O }, K)) })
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
                  i ? /* @__PURE__ */ t(Se, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  h ? /* @__PURE__ */ t(Se, { tone: h.tone, label: h.label, icon: h.icon }) : null
                ] })
              ) : null,
              o ? null : Y
            ]
          }
        ),
        v && (S || M > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${jt}px` },
            "aria-label": l("manage.actionPair", { action: v.label, name: e }),
            tabIndex: -1,
            onClick: () => v.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: v.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: pe({ text: L }) })
      ]
    }
  );
}
function Z1(e) {
  return typeof e == "string" ? pe({ text: e }) : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, size: "md" })
  ] });
}
function L1(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const E8 = ["now", "tracker", "cancelled"];
function ar(e, n) {
  return e[`w${n}`] ?? "";
}
const $1 = {
  w1: l("rating.w1"),
  w2: l("rating.w2"),
  w3: l("rating.w3"),
  w4: l("rating.w4"),
  w5: l("rating.w5")
};
function I8({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = $1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...m
}) {
  const { isPressed: p, pressProps: u } = Q({ onPress: () => {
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
        ...m,
        children: h.map((g) => /* @__PURE__ */ t(zn, { size: 14, weight: g <= n ? "fill" : "bold", "aria-hidden": "true" }, g))
      }
    );
  const f = n >= 1 && n <= 5 ? ar(r, n) : "";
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
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-rating-stars-row", children: h.map((g) => {
          const v = g <= n;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === g,
              className: ["mds-rating-stars-star", p ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": l("rating.starOf", { value: String(g), label: ar(r, g) }),
              ...u,
              onClick: () => a?.(g),
              children: /* @__PURE__ */ t(
                zn,
                {
                  size: 32,
                  weight: v ? "fill" : "regular",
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
function D8({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: o = !1,
  onFavorite: d,
  isSelf: m = !1,
  preview: p = !1,
  onPress: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { isPressed: N, pressProps: w } = Q({ onPress: () => u?.(), disabled: p }), [b, x] = j(
    n ? "loading" : "failed"
  ), P = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", o ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": o,
      "aria-label": l("driver.favoriteOf", { name: e }),
      onClick: (A) => {
        A.stopPropagation(), d?.();
      },
      ...d ? {
        onPointerDown: (A) => A.stopPropagation(),
        onPointerUp: (A) => A.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t(yo, { size: 20, weight: o ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: v,
      id: f,
      style: g,
      className: [
        "mds-driver-card",
        N ? "mds-driver-card--pressed" : "",
        p ? "mds-driver-card--preview" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...k,
      ...w,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? e : void 0, children: [
          n && b !== "failed" ? /* @__PURE__ */ t(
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
          m ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(Se, { tone: "neutral", label: l("driver.self") }) }) : !p && (d || o) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            P
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(Se, { tone: "info", label: l("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t(zn, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(Se, { tone: "info", label: l("driver.fixedRoute"), icon: /* @__PURE__ */ t(So, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: pe({ text: `${s.day} ${s.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function In(e, n, a = !1) {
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
function _8({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: o,
  deadline: d,
  density: m = "regular",
  saving: p = !1,
  loading: u = !1,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  return u ? /* @__PURE__ */ c(
    "section",
    {
      ref: v,
      id: f,
      style: g,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", h].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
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
      ref: v,
      id: f,
      style: g,
      role: "region",
      "aria-label": l("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(Se, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: pe({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: pe({ text: r }) }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          In(s, m, p),
          o ? In(o, m) : null
        ] }) : o ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: In(o, m) }) : null,
        d ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: d }) : null
      ]
    }
  );
}
function F8({ section: e }) {
  return /* @__PURE__ */ c(ha, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      Qc,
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
function O8({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: o,
  id: d,
  style: m,
  ref: p,
  ...u
}) {
  const { isPressed: h, pressProps: f } = Q({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: d,
      style: m,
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
      ...u,
      ...f,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(Re, { value: r }) : null,
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? (
          /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
             petrol (out), the composite terracotta (transfer) — never
             flipped, no EntityMark around it. */
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-circle", "aria-hidden": "true", children: a.direction === "in" ? /* @__PURE__ */ t(Ht, {}) : a.direction === "out" ? /* @__PURE__ */ t(Ct, {}) : /* @__PURE__ */ t(xr, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong mds-clamp-2", children: e }),
            i ? /* @__PURE__ */ t(Se, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, v) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            v > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            V1(g)
          ] }, v)) })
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
function V1(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money })
  ] });
}
const q8 = ["active", "cancelled", "reversal"];
function R1(e) {
  return e <= 0 ? l("manage.ageToday") : e === 1 ? l("manage.ageYesterday") : e === 2 ? l("manage.ageTwoDays") : e < 11 ? l("manage.ageDays", { days: String(e) }) : l("manage.ageDaysAcc", { days: String(e) });
}
function E1(e) {
  return e <= 0 ? l("manage.ageToday") : e === 1 ? l("manage.ageYesterday") : e === 2 ? l("manage.ageBeforeTwoDays") : e < 11 ? l("manage.ageBeforeDays", { days: String(e) }) : l("manage.ageBeforeDaysAcc", { days: String(e) });
}
function z8({
  label: e,
  caption: n,
  amount: a,
  direction: r,
  ageDays: i,
  mode: s = "compact",
  layout: o = "row",
  mark: d,
  landed: m,
  onLandedEnd: p,
  onPress: u,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { isPressed: N, pressProps: w } = Q({ onPress: () => u?.(), disabled: !1 }), { hidden: b } = Ie();
  return lt(m, p), o === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: v,
      id: f,
      style: g,
      className: ["mds-balance-row", "mds-balance-row--sentence", N ? "mds-balance-row--pressed" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...rt({ landed: m }),
      ...k,
      ...w,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(ye, { value: a }),
        " ",
        i !== void 0 ? E1(i) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: v,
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
        N ? "mds-balance-row--pressed" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circle grays
           with them, its shape intact. */
        b ? "mds-balance-row--amounts-hidden" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...rt({ landed: m }),
      ...k,
      ...w,
      children: [
        o === "row" && d !== void 0 ? /* @__PURE__ */ t(Re, { value: d }) : null,
        o === "row" && d === void 0 && r !== void 0 ? (
          /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
             HOLLOW petrol for «عليك», never flipped, no EntityMark around
             it. */
          /* @__PURE__ */ t("span", { className: "mds-balance-row-circle", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong mds-clamp-2", children: e }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            typeof n == "string" ? pe({ text: n }) : n,
            n && i !== void 0 ? " · " : "",
            i !== void 0 ? R1(i) : ""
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
const W8 = ["row", "sentence", "hidden"];
function U8({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: o,
  onNavigate: d,
  children: m,
  state: p = "idle",
  className: u,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const [k, N] = j(!1), w = s ?? k, b = B(null), { phase: x, clipStyle: P, holding: A } = xn({
    open: w,
    containerRef: b,
    clipRadiusVar: "--mds-radius-lg"
  }), H = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": w,
    "aria-label": [e, a.map(I1).join("")].filter(Boolean).join(l("manage.arrowSr")),
    onClick: () => {
      o?.(), N((M) => !M);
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
      className: ["mds-insight-card-wrap", u].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...H,
      ...v,
      children: /* @__PURE__ */ c(
        Ee,
        {
          ref: b,
          "data-ds-expand": x,
          style: P,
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
                  children: /* @__PURE__ */ t(Pt, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(Je, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: p === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(ne, { variant: "body" }),
              /* @__PURE__ */ t(ne, { variant: "caption" })
            ] }) : a.map((M, y) => /* @__PURE__ */ t("span", { children: rr(M) }, y)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((M, y) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${M.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              M.tone === "waiting" && M.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: M.icon }) : null,
              M.parts.map((S, C) => /* @__PURE__ */ t("span", { children: typeof S == "string" ? S : rr(S) }, C))
            ] }, y)) }) : null,
            i === "inline" && (w || A) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: m }) : null
          ]
        }
      )
    }
  );
}
function rr(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction })
  ] });
}
function I1(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Y8 = ["plain", "expandable", "loading"];
function G8({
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
      children: /* @__PURE__ */ t(Ee, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "body" }),
        /* @__PURE__ */ t(ne, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", a].filter(Boolean).join(" "),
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
      children: e.map((d, m) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": d.title, children: /* @__PURE__ */ c(Ee, { children: [
        d.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: d.title }) : null,
        d.rows.map((p, u) => /* @__PURE__ */ t(D1, { row: p }, u))
      ] }) }, m))
    }
  );
}
function D1({ row: e }) {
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
const X8 = ["income", "loading", "empty"];
function _1(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((o) => !o.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), e.preventDefault();
}
function F1({ item: e, onPress: n }) {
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
function Qn({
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
  ].filter(Boolean).join(" "), m = /* @__PURE__ */ c(ee, { children: [
    e.icon ? /* @__PURE__ */ t(
      "span",
      {
        className: ["mds-quick-actions-tile-icon", i ? "mds-mark-circle" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        children: e.icon
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-quick-actions-tile-label mds-type-label-strong mds-clamp-2", children: a ? a.label : e.label })
  ] });
  return a && r ? /* @__PURE__ */ t(
    "a",
    {
      href: r,
      role: "link",
      className: d,
      "aria-label": o,
      children: m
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
      children: m
    }
  );
}
function O1(e) {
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
function q1(e) {
  const { container: n, perRow: a, nTiles: r, gap: i, padInline: s, touchMin: o, widestLabel: d } = e;
  if (r <= 2) return !1;
  const m = (n - (a - 1) * i) / a;
  if (m < o) return !0;
  const p = m - 2 * s;
  return d > 2 * p;
}
function z1({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: o,
  className: d,
  id: m,
  style: p,
  ref: u
}) {
  const h = e.findIndex((C) => C.featured), f = h >= 0 ? [
    e[h],
    ...e.filter((C, Z) => Z !== h).map((C) => ({ ...C, featured: !1 }))
  ] : e, g = i === 2 ? 8 : a, v = f.length > g, k = v ? g - 1 : f.length, N = v ? f.slice(0, k) : f, [w, b] = j(!1), x = r ?? l("qa.more"), P = B(null), A = v ? N.length + 1 : N.length, H = i === 2 ? Math.max(1, Math.ceil(A / 2)) : A, [M, y] = j(!1);
  He(() => {
    const C = P.current;
    if (!C || typeof ResizeObserver > "u") return;
    const Z = 8, V = () => {
      const $ = C.querySelector(".mds-quick-actions-grid-track"), _ = C.querySelector(".mds-quick-actions-tile-label"), G = C.querySelector(".mds-quick-actions-tile");
      if (!$) return;
      const L = $.parentElement?.clientWidth ?? $.clientWidth, I = (O) => (L - (O - 1) * Z) / O;
      let Y;
      if (A <= 2)
        Y = !1;
      else if (i === 2) {
        const O = getComputedStyle($), K = G ? getComputedStyle(G) : null, ie = parseFloat(O.columnGap) || Z, ge = parseFloat(O.getPropertyValue("--mds-size-touch-min")) || 48, ce = K && parseFloat(K.paddingInlineStart) || 4;
        Y = q1({
          container: L,
          perRow: H,
          nTiles: A,
          gap: ie,
          padInline: ce,
          touchMin: ge,
          widestLabel: O1(C)
        });
      } else {
        const K = 4.5 * parseFloat(getComputedStyle(_ ?? $).fontSize);
        Y = I(A) < K;
      }
      y(Y);
    }, T = new ResizeObserver(V);
    T.observe(C);
    const R = C.querySelector(".mds-quick-actions-grid-track");
    return R && T.observe(R), window.addEventListener("resize", V), V(), () => {
      T.disconnect(), window.removeEventListener("resize", V);
    };
  }, [N.length, v, i, H, A]);
  const S = M ? 2 : i === 2 ? H : N.length + (v ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (C) => {
        P.current = C, typeof u == "function" ? u(C) : u && typeof u == "object" && (u.current = C);
      },
      id: m,
      style: p,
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
              N.map((C) => /* @__PURE__ */ t(Qn, { item: C, onPress: o, categorized: i === 2 }, C.value)),
              v ? /* @__PURE__ */ t(
                Qn,
                {
                  item: { value: "__more", label: x, icon: null },
                  more: { count: f.length, label: x },
                  moreHref: s,
                  categorized: i === 2,
                  onPress: () => b(!0)
                }
              ) : null
            ]
          }
        ),
        w && !s ? /* @__PURE__ */ t(Ce, { label: l("qa.all_operations"), size: "auto", onDismiss: () => b(!1), children: /* @__PURE__ */ t(Y1, { items: f, layout: "list", label: n, onPress: o }) }) : null
      ]
    }
  );
}
function W1({
  items: e,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o
}) {
  const d = e.findIndex((p) => p.featured), m = d >= 0 ? [
    e[d],
    ...e.filter((p, u) => u !== d).map((p) => ({ ...p, featured: !1 }))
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
          onFocusCapture: (p) => {
            const u = p.target;
            u instanceof HTMLElement && typeof u.scrollIntoView == "function" && u.scrollIntoView({ inline: "nearest", block: "nearest" });
          },
          children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-drawer-track", role: "list", "aria-label": n, children: m.map((p) => /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ t(Qn, { item: p, onPress: a }) }, p.value)) })
        }
      )
    }
  );
}
function U1({ item: e, onPress: n }) {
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
function Y1({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: o,
  onPress: d,
  className: m,
  id: p,
  style: u,
  ref: h
}) {
  const f = B(null);
  if (!e || e.length === 0)
    return null;
  const g = a ?? l("s.quick_actions");
  return n === "drawer" ? /* @__PURE__ */ t(
    W1,
    {
      items: e,
      groupName: g,
      onPress: d,
      className: m,
      id: p,
      style: u,
      ref: h
    }
  ) : n === "grid" ? /* @__PURE__ */ t(
    z1,
    {
      items: e,
      groupName: g,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: o,
      onPress: d,
      className: m,
      id: p,
      style: u,
      ref: h
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: h,
      id: p,
      style: u,
      className: ["mds-quick-actions-list", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(Ee, { label: g, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": g, children: e.map((v) => /* @__PURE__ */ t(U1, { item: v, onPress: d }, v.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: h,
      id: p,
      style: u,
      className: ["mds-quick-actions", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: f,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": g,
          "aria-orientation": "horizontal",
          onKeyDown: _1,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((v) => /* @__PURE__ */ t(F1, { item: v, onPress: d }, v.value)) })
        }
      )
    }
  );
}
function G1({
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
function K8({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: o,
  id: d,
  style: m,
  ref: p
}) {
  const u = B(null), h = (f) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(f.key)) return;
    const v = Array.from(
      (u.current ?? f.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((b) => !b.disabled);
    if (v.length === 0) return;
    const k = v.indexOf(document.activeElement), N = f.key === "ArrowLeft" || f.key === "ArrowDown" ? 1 : -1;
    v[(k + N + v.length) % v.length]?.focus(), f.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: d,
      style: m,
      className: ["mds-choice-grid", o].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-choice-grid-label", children: e }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: u,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": e,
            onKeyDown: h,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((f) => /* @__PURE__ */ t(
              G1,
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
function X1(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function Wr(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (/[\u064B-\u0650\u0670]/.test(o)) continue;
    const d = o.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of d)
      r += m, a.push(s);
  }
  const i = r.indexOf(X1(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function K1({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = Wr(e.value, n);
  let o = e.value;
  return s > 0 ? o = /* @__PURE__ */ c(ee, { children: [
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
const Q1 = 5;
function Q8({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: o,
  className: d,
  id: m,
  style: p,
  ref: u
}) {
  const h = mt(), f = B(null), [g, v] = j(!1), [k, N] = j(0), [w, b] = j(!1), x = g && !i && !r && !w, A = (n ? s.filter((S) => Wr(S.value, n) >= 0) : s).slice(0, Q1), H = x && A.length > 0, M = (S) => {
    a(S.value), o?.(S.value), b(!0), f.current?.focus();
  }, y = (S) => {
    H && (S.key === "ArrowDown" || S.key === "ArrowLeft" ? (N((C) => (C + 1) % A.length), S.preventDefault()) : S.key === "ArrowUp" || S.key === "ArrowRight" ? (N((C) => (C - 1 + A.length) % A.length), S.preventDefault()) : S.key === "Enter" && (M(A[k] ?? A[0]), S.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: u,
      id: m,
      style: p,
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
            onChange: (S) => {
              a(S.target.value), N(0), b(!1);
            },
            onFocus: () => v(!0),
            onBlur: () => v(!1),
            onKeyDown: y
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        H ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: h, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: l("sr.suggestions", { n: A.length }) }),
          A.map((S, C) => /* @__PURE__ */ t(
            K1,
            {
              suggestion: S,
              query: n,
              active: C === k,
              onPick: () => M(S),
              onHover: () => N(C)
            },
            S.value
          ))
        ] }) : null
      ]
    }
  );
}
function ir(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), o = Number.parseInt(r, 10), d = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(o) || !Number.isFinite(d)))
    return { year: s, month: o, day: d };
}
function J8({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: o,
  id: d,
  style: m,
  ref: p
}) {
  const [u, h] = j(!1), f = B(null), { phase: g, clipStyle: v, holding: k } = xn({ open: u, containerRef: f }), N = (y) => {
    f.current = y, typeof p == "function" ? p(y) : p && (p.current = y);
  };
  if (r)
    return null;
  const w = e === n, b = ir(e), x = w ? l("t.date_today") : l("t.date_value", { date: b ? je(b) : e }), P = b ? je(b) : e, A = (() => {
    const y = ir(n);
    return y ? je(y) : n;
  })(), H = b ? l(`sr.month.${b.month}`) : "", M = b ? `${b.day} ${H} ${b.year}` : e;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: N,
      id: d,
      style: { ...m, ...v },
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
            "aria-expanded": u,
            "aria-label": [x, M].filter(Boolean).join(l("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && h((y) => !y),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(It, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: pe({ text: x }) }),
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
        u || k ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          jr,
          {
            mode: "single",
            month: b ? `${String(b.month).padStart(2, "0")}/${b.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: P,
            max: A,
            onChange: (y) => {
              typeof y == "string" && (a?.(y), h(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function nn(e) {
  e.stopPropagation();
}
function ef({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: o = !1,
  onLockedPress: d,
  error: m,
  className: p,
  id: u,
  style: h,
  ref: f
}) {
  const { pressProps: g } = Q({
    disabled: o ? !d : !s,
    onPress: o ? d : s
  }), v = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      "data-ds-row": "",
      ref: f,
      id: u,
      style: h,
      className: [
        "mds-line-item-row",
        o ? "mds-line-item-row--locked" : "",
        p ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...g, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !o && s ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: nn, onClick: nn, children: /* @__PURE__ */ t(
              Pe,
              {
                label: [l("manage.aEdit"), e].filter(Boolean).join(l("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ t(Ji, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${l("lineItem.quantity")} ${v}`, l("sr.read_only")].filter(Boolean).join(l("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: nn, onClick: nn, children: [
              /* @__PURE__ */ t(
                Mr,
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
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function tf({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: o,
  onReopen: d,
  saveState: m = "idle",
  className: p,
  id: u,
  style: h,
  ref: f
}) {
  const { pressProps: g } = Q({}), v = i !== null, k = m === "sending", N = B(null), { phase: w, clipStyle: b, holding: x } = xn({
    open: !v,
    containerRef: N,
    clipRadiusVar: "--mds-radius-lg"
  }), P = !v || x;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: u,
      style: h,
      className: ["mds-review-card", p ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: N,
          "data-ds-expand": w,
          style: b,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: v && !x ? /* @__PURE__ */ c(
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
          ) : P ? /* @__PURE__ */ c(ee, { children: [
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
            /* @__PURE__ */ t("div", { className: "mds-review-card-buttons", role: "group", "data-ds-expand-content": "", children: r.map((A) => {
              const H = k && A.value === i;
              return /* @__PURE__ */ t(
                Ne,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: H || void 0,
                  disabled: k || void 0,
                  onPress: k ? void 0 : () => o?.(A.value),
                  children: A.label
                },
                A.value
              );
            }) }),
            m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(ct, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: l("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const J1 = we.presence["enter-delay"] + we.presence.enter, em = we.presence.leave;
function nf(e, n) {
  const [a, r] = j(null), [i, s] = j(/* @__PURE__ */ new Map()), o = Oe(() => e.map((P) => P.id), [e]);
  if (!(a !== null && a.ids.length === o.length && a.ids.every((P, A) => P === o[A]))) {
    const P = a?.index ?? /* @__PURE__ */ new Map(), A = a ? o.filter((y) => !a.ids.includes(y)) : [], H = a ? a.ids.filter((y) => !o.includes(y)) : [], M = new Map(i);
    for (const y of A)
      M.set(y, { state: "entering", index: o.indexOf(y) });
    for (const y of H)
      M.set(y, {
        state: "leaving",
        index: P.get(y) ?? 0,
        item: a?.items.get(y)
      });
    s(M), r({
      ids: [...o],
      items: new Map(e.map((y) => [y.id, y])),
      index: new Map(o.map((y, S) => [y, S]))
    });
  }
  const m = B(n?.onLeaveEnd), p = B(i);
  X(() => {
    m.current = n?.onLeaveEnd, p.current = i;
  });
  const u = B(/* @__PURE__ */ new Set()), h = he((P) => {
    if (u.current.has(P)) return;
    u.current.add(P);
    const A = p.current.get(P)?.index ?? 0;
    m.current?.(P, A);
  }, []), f = he(
    (P) => {
      const A = p.current.get(P)?.state === "leaving";
      s((H) => {
        const M = H.get(P);
        if (!M) return H;
        const y = new Map(H);
        return M.state === "leaving" ? y.delete(P) : y.set(P, { ...M, state: "present" }), y;
      }), A && h(P);
    },
    [h]
  ), g = Oe(() => [...i].filter(([, P]) => P.state === "leaving").map(([P]) => P), [i]), v = Oe(() => [...i].filter(([, P]) => P.state === "entering").map(([P]) => P), [i]), k = `${g.join(",")}|${v.join(",")}`;
  X(() => {
    if (!g.length && !v.length) return;
    const P = window.setTimeout(() => {
      const A = g.filter((H) => !u.current.has(H));
      s((H) => {
        const M = new Map(H);
        return g.forEach((y) => M.delete(y)), v.forEach((y) => {
          const S = M.get(y);
          S && S.state === "entering" && M.set(y, { ...S, state: "present" });
        }), M;
      }), A.forEach((H) => h(H));
    }, Math.max(em, J1) + 60);
    return () => window.clearTimeout(P);
  }, [k]);
  const N = Oe(() => {
    const P = /* @__PURE__ */ new Map();
    for (const [y, S] of i)
      S.state === "leaving" && !o.includes(y) && S.item !== void 0 && P.set(y, S.item);
    const A = [];
    e.forEach((y, S) => A.push({ id: y.id, item: y, pos: S, leaving: !1 })), P.forEach((y, S) => A.push({ id: S, item: y, pos: i.get(S)?.index ?? 0, leaving: !0 })), A.sort((y, S) => y.pos - S.pos || (y.leaving ? -1 : 1) - (S.leaving ? -1 : 1));
    const H = [], M = /* @__PURE__ */ new Set();
    for (const y of A)
      M.has(y.id) || y.leaving && o.includes(y.id) || (H.push(y.item), M.add(y.id));
    return H;
  }, [e, i, o]), w = he(
    (P) => {
      const A = i.get(P);
      return A && (A.state === "entering" || A.state === "leaving") ? A.state : o.includes(P) ? "present" : void 0;
    },
    [i, o]
  ), b = g.length, x = v.length;
  return { held: N, presenceOf: w, onPresenceEnd: f, leavingCount: b, enteringCount: x };
}
const tm = 1e3;
function af(e) {
  const n = B(null), a = B({
    pairs: /* @__PURE__ */ new Map(),
    lastDown: null,
    armed: !1
  });
  return X(() => {
    if (!e) return;
    const r = n.current;
    if (!r) return;
    const { pairs: i } = a.current, s = (m) => {
      a.current.armed = !0, i.set(m.pointerId, m.target), i.size > 32 && i.clear(), a.current.lastDown = { el: m.target, at: performance.now() };
    }, o = () => {
      a.current.armed = !0;
    }, d = (m) => {
      if (!a.current.armed) return;
      const p = m.pointerId;
      if (p !== void 0) {
        const u = i.get(p) ?? null;
        if (u && r.contains(u)) return;
      } else {
        const { lastDown: u } = a.current;
        if (u && performance.now() - u.at < tm && u.el && r.contains(u.el))
          return;
      }
      m.preventDefault(), m.stopPropagation();
    };
    return r.addEventListener("pointerdown", s, !0), r.addEventListener("mousedown", o, !0), r.addEventListener("click", d, !0), () => {
      r.removeEventListener("pointerdown", s, !0), r.removeEventListener("mousedown", o, !0), r.removeEventListener("click", d, !0);
    };
  }, [e]), n;
}
function nm({ distanceLeft: e, distanceFull: n, velocityPxMs: a, baseMs: r }) {
  const i = Math.abs(a), { "release-min": s, "release-max": o, "velocity-floor": d, "release-slope": m } = we.gesture;
  if (i >= d && e > 0) {
    const u = Math.round(m * e / i);
    return Math.min(o, Math.max(s, u));
  }
  if (n <= 0) return Math.max(s, Math.round(r));
  const p = Math.round(r * Math.min(1, Math.max(0, e / n)));
  return Math.max(s, p);
}
const Ke = 96, Dn = () => typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), Jn = we.gesture["overdrag-max"], sr = Ke + Jn;
function rf({ onAction: e, openId: n, setOpenId: a, id: r, disabled: i = !1 }) {
  const [s, o] = j(0), [d, m] = j(!1), [p, u] = j(null), h = B(null), f = B("none"), g = B(null), v = B(0), k = n === r, N = d ? s : k ? Ke : 0, w = he((S) => {
    const C = Math.abs(S - N), Z = Math.max(v.current, we.gesture["velocity-floor"]), V = nm({
      distanceLeft: Math.max(C, 1),
      distanceFull: sr,
      velocityPxMs: Z,
      baseMs: we.duration.sm
    });
    u({ to: S, dur: V }), o(S), window.setTimeout(() => {
      u(null), a(S >= Ke ? r : null);
    }, Math.max(V, 60) + 20);
  }, [N, a, r]), b = he((S) => {
    if (i) return;
    const C = S.currentTarget.getBoundingClientRect(), Z = C.width > 0 && S.clientX <= C.right && S.clientX >= C.left, V = C.right - S.clientX;
    if (!k && Z && V <= we.gesture["back-edge"]) return;
    const T = Dn();
    h.current = { x: S.clientX, y: S.clientY, t: T }, f.current = "none", v.current = 0, g.current = { x: S.clientX, t: T };
  }, [i, k]), x = he((S) => {
    const C = h.current;
    if (!C || i) return;
    const Z = S.clientX - C.x, V = S.clientY - C.y;
    if (f.current === "none") {
      if ((Math.abs(Z) >= we.swipe.slop || Math.abs(V) >= we.swipe.slop) && (f.current = Math.abs(Z) >= we.swipe["axis-ratio"] * Math.abs(V) ? "horizontal" : "vertical", f.current === "horizontal")) {
        m(!0);
        try {
          S.currentTarget.setPointerCapture(S.pointerId);
        } catch {
        }
      }
      if (f.current !== "horizontal") return;
    }
    if (f.current !== "horizontal") return;
    if (g.current) {
      const _ = Math.max(Dn() - g.current.t, 1);
      v.current = Math.abs(S.clientX - g.current.x) / _;
    }
    g.current = { x: S.clientX, t: Dn() };
    const T = Math.max(0, Math.min(Z, Ke)), R = Z > Ke ? Math.min((Z - Ke) * we.gesture["overdrag-factor"], Jn) : 0, $ = Z < 0 ? Math.max(Z * we.gesture["overdrag-factor"], -Jn) : 0;
    o(Math.max(0, Math.min(T + R + $ + (k ? Ke - Z * 0 : 0), sr)));
  }, [i, k]), P = he(() => {
    const S = h.current;
    if (h.current = null, !S || f.current !== "horizontal") {
      m(!1), o(k ? Ke : 0);
      return;
    }
    m(!1);
    const C = s >= Ke * we.swipe["open-ratio"] || v.current >= we.swipe.velocity;
    w(C ? Ke : 0);
  }, [s, k, w]), A = he(() => P(), [P]), H = he(() => {
    h.current = null, m(!1), o(k ? Ke : 0);
  }, [k]), M = he(() => {
    a(null), e();
  }, [e, a]), y = he(
    (S) => {
      if (k) {
        w(0);
        return;
      }
      S();
    },
    [k, w]
  );
  return {
    translateX: N,
    actionOpacity: Math.min(Math.max(N / Ke, 0), 1),
    open: k,
    dragging: d,
    onPointerDown: b,
    onPointerMove: x,
    onPointerUp: A,
    onPointerCancel: H,
    actionPress: M,
    rowPress: y,
    settle: p
  };
}
function sf(e) {
  if (e)
    return { transition: `transform ${e.dur}ms var(--ds-motion-ease-micro, ease)` };
}
export {
  st as ActionBar,
  Th as ActionBarStates,
  hp as ActivityLog,
  pp as ActivityLogStates,
  fu as AddIcon,
  T2 as AgendaList,
  j2 as AgendaListStates,
  Ar as AmountField,
  yh as AmountFieldStates,
  Sr as AmountKeypad,
  wh as AmountKeypadStates,
  on as AmountVisibilityProvider,
  wa as AmountVisibilityToggle,
  uh as AmountVisibilityToggleStates,
  Ci as AmountsHiddenIcon,
  Mi as AmountsShownIcon,
  qm as AppointmentIcon,
  Em as ArrowDownLeftIcon,
  Im as ArrowUpRightIcon,
  f1 as AskAboutThis,
  x8 as AskAboutThisStates,
  u8 as AskAnswer,
  h8 as AskAnswerStates,
  Gp as AskButton,
  Xp as AskButtonStates,
  p8 as AskComputedResult,
  f8 as AskComputedResultStates,
  u1 as AskContextChip,
  s8 as AskContextChipStates,
  y8 as AskDraftCard,
  w8 as AskDraftCardStates,
  k8 as AskLimit,
  v8 as AskLimitStates,
  g8 as AskNavResult,
  b8 as AskNavResultStates,
  l8 as AskPanel,
  d8 as AskPanelStates,
  N8 as AskReplies,
  A8 as AskRepliesStates,
  Et as AskSymbolIcon,
  h1 as AskThinking,
  o8 as AskThinkingStates,
  c8 as AskUserMessage,
  m8 as AskUserMessageStates,
  bu as AvailabilityIcon,
  Pt as BackIcon,
  Is as BackspaceIcon,
  z8 as BalanceRow,
  W8 as BalanceRowStates,
  Wo as BecomesIcon,
  lp as BeforeAfter,
  dp as BeforeAfterStates,
  Ne as Button,
  Ph as ButtonStates,
  It as CalendarIcon,
  Qu as CalendarPlusIcon,
  oa as CameraIcon,
  ih as CarIcon,
  Tm as CatAdsIcon,
  Zm as CatEquipmentIcon,
  Hm as CatGasIcon,
  Pm as CatMaterialsIcon,
  Lm as CatOtherIcon,
  Cm as CatRentIcon,
  jm as CatToolsIcon,
  Bm as CatTransportIcon,
  Mm as CatUtilitiesIcon,
  Ou as CategoryBusinessIcon,
  ju as CategoryCleaningIcon,
  Bu as CategoryConstructionIcon,
  Fu as CategoryContractingIcon,
  Zu as CategoryCosmeticsIcon,
  Pu as CategoryFoodIcon,
  Vu as CategoryIndustrialIcon,
  Du as CategoryMaintenanceIcon,
  qu as CategoryOtherIcon,
  Su as CategoryPackagingIcon,
  Tu as CategoryPrintingIcon,
  Mu as CategoryProduceIcon,
  $u as CategoryRestaurantIcon,
  Eu as CategorySalonIcon,
  Ru as CategoryStoreIcon,
  Iu as CategoryTechIcon,
  Hu as CategoryTextilesIcon,
  Lu as CategoryToolsIcon,
  _u as CategoryTransportIcon,
  Cu as CategoryWoodIcon,
  M8 as ChartBars,
  H8 as ChartBarsStates,
  S8 as ChartCard,
  P8 as ChartCardStates,
  $8 as ChartCompare,
  V8 as ChartCompareStates,
  oo as ChartIcon,
  T8 as ChartLine,
  j8 as ChartLineStates,
  C8 as ChartRanked,
  B8 as ChartRankedStates,
  Z8 as ChartStacked,
  L8 as ChartStackedStates,
  hh as Checkbox,
  ph as CheckboxStates,
  K8 as ChoiceGrid,
  gt as ClearIcon,
  kn as ClockIcon,
  Mt as CloseIcon,
  Nn as ConfirmSheet,
  Xh as ConfirmSheetStates,
  t1 as ContactBar,
  R2 as ContactBarStates,
  t2 as ContextBar,
  n2 as ContextBarStates,
  va as CopyIcon,
  bn as DangerIcon,
  cp as DataTable,
  mp as DataTableStates,
  J8 as DateLine,
  Lh as DatePicker,
  $h as DatePickerStates,
  Vh as DateQuickChips,
  Rh as DateQuickChipsStates,
  C2 as DayTimeline,
  B2 as DayTimelineStates,
  y2 as DebtCard,
  w2 as DebtCardStates,
  Bs as DebtIcon,
  N2 as DebtSummary,
  A2 as DebtSummaryStates,
  e8 as DecisionCard,
  t8 as DecisionCardStates,
  ku as DeliveryIcon,
  Rm as DeltaDownIcon,
  Vm as DeltaUpIcon,
  cm as DensityProvider,
  n0 as Disclosure,
  up as DisclosureStates,
  us as DraftIcon,
  n8 as DriverApprovalCard,
  a8 as DriverApprovalCardStates,
  E2 as DriverApprovalStatus,
  I2 as DriverApprovalStatusStates,
  D8 as DriverCard,
  lu as DriverIcon,
  Dh as DurationPicker,
  _h as DurationPickerStates,
  Ji as EditIcon,
  ua as EmptyState,
  Fh as EmptyStateStates,
  vs as EntityApprovedIcon,
  Re as EntityMark,
  Oh as EntityMarkStates,
  ys as EntityPendingIcon,
  c0 as ErrorState,
  vp as ErrorStatesStates,
  ot as ExpandIcon,
  yo as FavoriteIcon,
  ct as FieldErrorIcon,
  Qm as FileIcon,
  Fr as FilterChips,
  Vp as FilterChipsStates,
  Oo as FiltersIcon,
  Je as ForwardIcon,
  Ss as FundBankIcon,
  k2 as FundCard,
  v2 as FundCardStates,
  br as FundCashIcon,
  Yh as FundPicker,
  Gh as FundPickerStates,
  Ms as FundWalletIcon,
  F2 as Gallery,
  O2 as GalleryStates,
  _r as GoogleSignInSlot,
  Np as GoogleSignInSlotStates,
  Hp as GuestShell,
  Cp as GuestShellStates,
  nh as HandArrowDownIcon,
  ah as HandArrowUpIcon,
  ru as HelpIcon,
  Dp as HeroSurface,
  _p as HeroSurfaceStates,
  la as HistoryIcon,
  Pe as IconButton,
  Sh as IconButtonStates,
  sh as IdCardIcon,
  gr as InfoIcon,
  Dr as InlineBanner,
  kp as InlineBannerStates,
  U8 as InsightCard,
  Y8 as InsightCardStates,
  Ku as InsightsIcon,
  yu as InstallIcon,
  pe as IsolatedText,
  Fm as JobFailedIcon,
  oh as KeyIcon,
  Qc as KeyValueList,
  op as KeyValueListStates,
  ad as KeyboardIcon,
  li as LONG_PRESS_MS,
  mm as LayersProvider,
  O8 as LedgerRow,
  q8 as LedgerRowStates,
  ef as LineItemRow,
  fo as LinkIcon,
  gp as LinkedObjects,
  bp as LinkedObjectsStates,
  D2 as ListingCard,
  _2 as ListingCardStates,
  Ml as ListingDraftIcon,
  Il as ListingHiddenIcon,
  Cl as ListingInReviewIcon,
  Rl as ListingNeedsAvailabilityIcon,
  Tl as ListingNeedsEditsIcon,
  Ol as ListingPausedAdminIcon,
  _l as ListingPausedIcon,
  $l as ListingPublishedIcon,
  Zl as ListingRejectedIcon,
  X2 as ListingStatusBadge,
  K2 as ListingStatusBadgeStates,
  cu as ListingsIcon,
  Ap as LockedDetails,
  Sp as LockedDetailsStates,
  ln as LockedIcon,
  Nu as MadeInJordanIcon,
  Xm as MapPinIcon,
  ou as MenuIcon,
  L0 as Metric,
  zp as MetricSmall,
  Wp as MetricSmallStates,
  qp as MetricStates,
  kr as MicIcon,
  gu as MinOrderIcon,
  Fs as MinusIcon,
  ye as Money,
  xr as MoneyBetweenIcon,
  Ht as MoneyInIcon,
  Ct as MoneyOutIcon,
  du as MoneyReviewIcon,
  mh as MoneyStates,
  jr as MonthGrid,
  Ch as MonthGridStates,
  Lr as MonthSheet,
  sa as MoreIcon,
  Ym as MovementInIcon,
  Gm as MovementOutIcon,
  p2 as MovementRow,
  f2 as MovementRowStates,
  Nh as MovementTypeControl,
  Ah as MovementTypeControlStates,
  Q8 as NameField,
  xm as NavDeliveryIcon,
  km as NavFinanceIcon,
  ym as NavMarketIcon,
  vm as NavOrdersIcon,
  bm as NavTodayIcon,
  _8 as NextActionCard,
  bo as NoteIcon,
  Pp as NotificationCenter,
  Mp as NotificationCenterStates,
  Kp as NotificationsButton,
  Qp as NotificationsButtonStates,
  qn as NotificationsIcon,
  Fp as ObjectCard,
  Op as ObjectCardStates,
  dt as ObjectRow,
  qh as ObjectRowStates,
  yp as ObjectSheet,
  wp as ObjectSheetStates,
  fr as OfflineIcon,
  Nm as OpCollectPayIcon,
  Am as OpExpenseIcon,
  Sm as OpOwnerIcon,
  wm as OpSaleIcon,
  rh as OpenOutIcon,
  S2 as OrderCard,
  P2 as OrderCardStates,
  Om as OrderIcon,
  R8 as OrderRow,
  E8 as OrderRowStates,
  J1 as PRESENCE_ENTER_TOTAL,
  em as PRESENCE_LEAVE_MS,
  s2 as PageHeader,
  o2 as PageHeaderStates,
  Wh as PartyPicker,
  Uh as PartyPickerStates,
  eu as PauseIcon,
  th as PaymentDatesIcon,
  xu as PaymentIcon,
  U0 as PaymentProgress,
  x2 as PaymentProgressStates,
  Qd as PeriodSwitcher,
  Zh as PeriodSwitcherStates,
  m0 as PermissionNotice,
  xp as PermissionNoticeStates,
  eo as PhoneIcon,
  $p as PhotoCrop,
  Qh as PhotoUploader,
  Jh as PhotoUploaderStates,
  dn as PlusIcon,
  ip as PriceTierBuilder,
  sp as PriceTierBuilderStates,
  zm as PriceTierIcon,
  q2 as PriceTierTable,
  z2 as PriceTierTableStates,
  mu as ProfileIcon,
  Eo as ProhibitIcon,
  Jp as ProjectSwitcher,
  e2 as ProjectSwitcherStates,
  Mr as QuantityStepper,
  Hh as QuantityStepperStates,
  Y1 as QuickActions,
  _m as QuoteIcon,
  ch as RTL_FLIP_ICONS,
  fh as Radio,
  gh as RadioStates,
  zn as RatingIcon,
  I8 as RatingStars,
  vr as RecordingDoneIcon,
  Um as ReportIcon,
  r8 as ReportItem,
  i8 as ReportItemStates,
  Y2 as ReportSheet,
  G2 as ReportSheetStates,
  ia as RetryIcon,
  tf as ReviewCard,
  Wm as ReviewIcon,
  Q2 as ReviewQueueItem,
  J2 as ReviewQueueItemStates,
  So as RouteIcon,
  T1 as RouteLine,
  jp as STEPLIST_STATE_ITEMS,
  pu as SafetyIcon,
  xa as SaveIcon,
  l2 as SaveState,
  d2 as SaveStateStates,
  Nr as SearchField,
  vh as SearchFieldStates,
  hr as SearchIcon,
  Ir as Section,
  fp as SectionStates,
  ma as SegmentedControl,
  jh as SegmentedControlStates,
  _e as SelectedIcon,
  ka as SendIcon,
  vu as ServiceAreaIcon,
  au as SettingsAccountIcon,
  nu as SettingsAppIcon,
  tu as SettingsProjectIcon,
  uu as ShareIcon,
  Ce as Sheet,
  Mh as SheetStates,
  Up as SidePanel,
  Yp as SidePanelStates,
  iu as SignOutIcon,
  ne as Skeleton,
  zh as SkeletonStates,
  tp as SlideToConfirm,
  np as SlideToConfirmStates,
  Jm as SlidersIcon,
  Z2 as SlotPicker,
  L2 as SlotPickerStates,
  hu as SortIcon,
  Lp as StartArt,
  Zp as StartCard,
  G8 as Statement,
  X8 as StatementStates,
  Se as StatusBadge,
  Kh as StatusBadgeStates,
  $m as StatusScheduledIcon,
  $2 as StatusTrack,
  V2 as StatusTrackStates,
  Bp as StepList,
  Tp as StepListStates,
  Ys as StopIcon,
  F8 as SuggestionWell,
  W2 as SupplierHeader,
  U2 as SupplierHeaderStates,
  Ee as Surface,
  ap as SurfaceStates,
  hu as SwapFundsIcon,
  r2 as TabBar,
  i2 as TabBarStates,
  a2 as TabBarTab,
  Km as TableIcon,
  du as TasksIcon,
  yn as TextArea,
  xh as TextAreaStates,
  Bn as TextField,
  rp as TextFieldStates,
  Ep as Tile,
  Ip as TileStates,
  Eh as TimePicker,
  Ih as TimePickerStates,
  c2 as Toast,
  m2 as ToastStates,
  bh as Toggle,
  kh as ToggleStates,
  ra as ToneDoneIcon,
  ls as ToneInfoIcon,
  cs as ToneNeutralIcon,
  Rt as ToneProblemIcon,
  pr as ToneWaitingIcon,
  Yu as ToolHourIcon,
  Xu as ToolIdeaIcon,
  Wu as ToolPricingIcon,
  u2 as ToolRow,
  h2 as ToolRowStates,
  Gu as ToolShareIcon,
  Uu as ToolTargetIcon,
  zu as ToolsIcon,
  Dm as TransferIcon,
  g2 as TransferRow,
  b2 as TransferRowStates,
  Xs as TrashIcon,
  wu as UsedIcon,
  Ju as UserCircleMinusIcon,
  eh as UserCirclePlusIcon,
  lh as UserPlusIcon,
  dh as UserSwitchIcon,
  Go as VerifiedIcon,
  su as ViewListIcon,
  Au as ViewsIcon,
  Yt as VoiceInput,
  ep as VoiceInputStates,
  M2 as WeekStrip,
  H2 as WeekStripStates,
  ha as Well,
  Rp as WellStates,
  no as WhatsappIcon,
  co as ZoomInIcon,
  uo as ZoomOutIcon,
  R1 as ageWords,
  ei as ar,
  Jr as arBase,
  Zd as currentPeriod,
  Qe as dateKey,
  ca as daysInMonth,
  Ve as epochDays,
  dm as formatCount,
  je as formatDateParts,
  Yn as formatDuration,
  gm as formatManageAge,
  ba as formatManageDate,
  fm as formatManagePeriod,
  Ze as formatMoney,
  Br as formatPeriod,
  ii as formatTime12,
  $r as formatTimeValue,
  ft as fromEpochDays,
  xe as getMoneyTexts,
  Le as getToken,
  Ld as isSamePeriod,
  pm as manageAgeText,
  B1 as mapsHref,
  jd as monthEndOf,
  Cr as monthStartOf,
  Zt as normalizeAmount,
  wn as normalizePeriod,
  Rn as offersCountWord,
  lm as overriddenText,
  sm as overrideTexts,
  at as parseDateParts,
  cn as periodEnd,
  St as pluralAr,
  Lt as pluralNouns,
  nm as releaseDuration,
  om as resetTextOverrides,
  ui as splitIsolatedRuns,
  Ft as startOfToday,
  Sn as stepPeriod,
  sf as swipeTransitionStyle,
  l as t,
  Qt as toInternational,
  Te as tokens,
  Ie as useAmountVisibility,
  na as useDensity,
  af as useGhostClickShield,
  Bh as useMonthFold,
  hm as useOpenSheetCount,
  ur as usePendingDelay,
  nf as usePresence,
  Q as usePress,
  um as useSheetLayer,
  rf as useSwipeAction,
  mr as useVisualViewport,
  Hr as weekStartOf
};
