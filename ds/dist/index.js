import { useMemo as Xe, useContext as Yn, createContext as za, useState as R, useRef as $, useCallback as he, useEffect as K, useReducer as oi, useId as dt, useLayoutEffect as Ce, useImperativeHandle as li, Children as ms, isValidElement as Gn, Fragment as Wa, useSyncExternalStore as di } from "react";
import { jsx as t, Fragment as J, jsxs as m } from "react/jsx-runtime";
import { flushSync as ci } from "react-dom";
const Re = {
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
    "number-17-size": 17,
    "logo-tip-title": {
      font: "text",
      size: 15,
      line: 21,
      weight: 600
    },
    "logo-tip-text": {
      font: "text",
      size: 14,
      line: 21,
      weight: 400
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
    "chart-tank-width-small": 50,
    "logo-message": 40,
    "logo-tip-width": 236,
    "logo-tip-padding-inline": 14,
    "logo-tip-arrow": 12,
    "logo-tip-arrow-radius": 3,
    "logo-write-width": 3,
    "logo-write-height": 20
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
      },
      logo: {
        curve: {
          power: 3,
          "settle-decay": 6.2,
          "settle-turns": 0.675,
          "settle-soft-turns": 0.783
        },
        "join-ms": 220,
        "join-long-ms": 300,
        "max-frame-ms": 50,
        "pin-step-ms": 8,
        "listen-attack-ms": 50,
        travel: {
          "start-ms": 400,
          "arm-ms": 380,
          "open-ms": 440,
          "open-daily-ms": 360,
          "follow-ms": 22,
          spread: 10,
          "spread-ratio": 0.6,
          climb: 0.86,
          land: 2.5,
          "land-lead-ms": 60,
          "land-step-ms": 35,
          "land-tail-ms": 110
        },
        "open-first": {
          seed: 32,
          "seed-ms": 260,
          "move-at-ms": 360,
          "move-ms": 230,
          "stretch-at-ms": 540,
          "stretch-ms": 220,
          "stretch-end-ms": 860,
          "born-top-at-ms": 690,
          "born-left-at-ms": 850,
          "born-bottom-at-ms": 1010,
          "born-ms": 270,
          "born-widen-ms": 170,
          "born-from": 134,
          "born-over": 7,
          "born-over-at-ms": 190,
          "born-over-ms": 150,
          "close-at-ms": 1200,
          "close-ms": 190,
          close: 5,
          "close-top-at-ms": 1240,
          "close-top-ms": 180,
          "close-top": 3,
          "symbol-ms": 1420,
          "name-at-ms": 1180,
          "name-ms": 420,
          "name-reveal-ms": 440,
          "name-shift": 90,
          "name-hidden": 72,
          "depart-at-ms": 1750
        },
        "open-return": {
          "appear-ms": 110,
          "open-at-ms": 230,
          "open-ms": 490,
          closed: 5,
          slide: 10,
          "slide-ms": 470,
          "symbol-ms": 720,
          "name-at-ms": 560,
          "name-ms": 440,
          "name-show-ms": 50,
          "name-show-lead-ms": 30,
          "name-shift": 860,
          "name-back-lead-ms": 60,
          "name-back-ms": 230,
          "name-gone-at-ms": 150,
          "name-gone-ms": 25,
          "depart-at-ms": 1200
        },
        "open-daily": {
          "name-fade-ms": 120,
          "depart-at-ms": 60
        },
        opening: {
          "dots-at-ms": 330,
          "dots-ms": 150,
          "dots-drop": 46,
          "name-fade-ms": 170,
          "name-edge": 25,
          "page-at-ms": 90,
          "page-ms": 260,
          "reduced-depart-at-ms": 500,
          "reduced-ms": 300,
          "reduced-page-at": 0.4,
          "splash-ms": 200
        },
        invite: {
          tight: 21,
          "tight-ms": 180,
          "open-ms": 340,
          burst: 17,
          "burst-at-ms": 190,
          "burst-ms": 350,
          "burst-step-ms": 30,
          "look-x": 22,
          "look-y": 16,
          "look-at-ms": 480,
          "look-ms": 180,
          "back-at-ms": 880,
          "back-ms": 200
        },
        start: {
          "look-y": 26,
          "look-at-ms": 470,
          "look-ms": 160,
          "back-at-ms": 880,
          "back-ms": 180
        },
        "hold-press": {
          tight: 20,
          "tight-ms": 300,
          "long-ms": 420
        },
        arm: {
          open: 42,
          "open-ms": 340
        },
        wait: {
          open: 40,
          "open-ms": 340
        },
        saved: {
          tight: 21,
          "tight-ms": 170,
          "open-ms": 350
        },
        answer: {
          tight: 25,
          "tight-ms": 140,
          "open-ms": 280
        },
        think: {
          "turn-ms": 860,
          reach: 21,
          "ramp-ms": 220,
          phase: 0.6,
          "reduced-step-ms": 600,
          "reduced-tint": 0.45
        },
        listen: {
          rest: 40,
          talk: 29,
          reach: 25,
          push: 6,
          "beat-ms": 640,
          rise: 0.32,
          "wake-ms": 240,
          "calm-ms": 320,
          floor: 0.06,
          "ring-near": 9,
          "ring-reach": 27,
          "ring-gain": 0.85,
          "ring-attack": 7,
          "ring-rest": 13,
          "ring-rest-opacity": 0.42,
          "ring-stroke": 5,
          "reduced-tint": 0.34
        },
        write: {
          "show-at-ms": 140,
          "show-ms": 120,
          "first-at-ms": 220,
          "first-ms": 480,
          "next-at-ms": 770,
          "next-ms": 380,
          "hop-ms": 35,
          "hop-show-ms": 50,
          "leave-at-ms": 40,
          "leave-ms": 130,
          "ease-share": 0.35,
          "overshoot-start": 3,
          "overshoot-end": 4
        },
        tip: {
          "appear-at-ms": 1e3,
          "appear-ms": 220,
          "leave-ms": 130,
          "stay-ms": 6e3,
          "shift-px": 6,
          ease: "cubic-bezier(.3333, 1, .6667, 1)"
        }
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
function j(e) {
  let n = Re;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const mi = {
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
  "lab.h.chartBalance": { kind: "title", text: "ميزان الدخل والخرج" },
  "lab.h.chartQuad": { kind: "title", text: "أرقام حول رقم" },
  "lab.h.chartRing": { kind: "title", text: "حلقة المصاريف" },
  "lab.h.chartTanks": { kind: "title", text: "نسب الإنجاز" },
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
}, ui = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, hi = {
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
  // R6 (micro-r6، القرار 93): صفحة حركة الشعار في المختبر — كل كلماتها
  // من هنا. «اللحظة بالميلي ثانية» صيغة صفحة التجربة نفسها.
  "title.microLogo": { kind: "title", text: "حركة الشعار" },
  "lab.h.microLogo": { kind: "title", text: "شعار مايكرو المتحرك" },
  "microLogo.askButton": { kind: "button", text: "اسأل مايكرو" },
  "microLogo.atLabel": { kind: "help", text: "اللحظة بالميلي ثانية" },
  "microLogo.pinned": { kind: "button", text: "مثبّت" },
  "microLogo.playLive": { kind: "button", text: "حرّر التثبيت" },
  "microLogo.reduced": { kind: "button", text: "تقليل الحركة" },
  "microLogo.unread": { kind: "button", text: "نقطة غير مقروء" },
  "microLogo.splash": { kind: "button", text: "صورة البدء" },
  "microLogo.replay": { kind: "button", text: "أعد الحركة" },
  "microLogo.restLockup": { kind: "caption", text: "ساكن: الرمز والاسم" },
  "microLogo.restSymbol": { kind: "caption", text: "ساكن: الرمز وحده" },
  "microLogo.restUnread": { kind: "caption", text: "ساكن: مع غير مقروء" },
  "microLogo.pressHint": { kind: "sentence", text: "زر الشريط في المسرح يُضغط فعلاً: اضغطه واستمر لترى press." },
  "microLogo.pressAndHold": { kind: "button", text: "اضغط زر الشريط" },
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
  "sr.unknownAmount": { kind: "screen-reader", text: "غير معروف" },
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
  "toolRow.viewMode": { kind: "screen-reader", text: "طريقة عرض الطلبات" },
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
}, pi = { ...hi, ...mi };
let Xn = {};
function lh(e) {
  Xn = { ...e };
}
function dh() {
  Xn = {};
}
function ch(e) {
  return Xn[e];
}
function d(e, n) {
  let a = Xn[e] ?? pi[e].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const on = {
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
function we() {
  return {
    unit: d("money.unit"),
    dinar: d("money.ariaDinar"),
    fils: d("money.ariaFils"),
    and: d("money.ariaAnd"),
    forYou: d("money.forYou"),
    againstYou: d("money.againstYou"),
    hidden: d("money.ariaHidden"),
    missing: d("money.ariaMissing"),
    inWord: d("sr.in"),
    outWord: d("sr.out"),
    transferWord: d("sr.transfer"),
    belowZero: d("money.ariaBelowZero"),
    hiddenGlyph: d("money.hiddenGlyph"),
    missingGlyph: d("money.missing")
  };
}
const fi = new Intl.PluralRules("ar");
function qt(e, n) {
  switch (fi.select(e)) {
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
const gi = "ص", bi = "م";
function dr(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function ki(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function vi(e) {
  const { h: n, m: a } = ki(e), r = n < 12 ? gi : bi, s = n % 12 === 0 ? 12 : n % 12;
  return `${dr(s)}:${dr(a)} ${r}`;
}
const ln = "−", dn = 3;
function xi(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(ln), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), o = s.replace(/[^0-9]/g, "") || "0", l = (i + "000").slice(0, dn), u = BigInt(o) * 10n ** BigInt(dn) + BigInt(l || "0");
  return { negative: a, fils: u };
}
function us(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function mh(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(ln), r = n.replace(/[^0-9]/g, "") || "0";
  return `${a ? ln : ""}${us(r)}`;
}
function yi(e) {
  const n = 10n ** BigInt(dn), a = e / n, s = `.${(e % n).toString().padStart(dn, "0")}`;
  return { int: us(a.toString()), frac: s };
}
function Ct(e, n) {
  const a = 10n ** BigInt(dn), r = e / a, s = e % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function Ie(e, n) {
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
  const { negative: s, fils: i } = xi(e), o = yi(i), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", u = n.direction ?? n.flow ?? null, p = l || u ? "" : s ? ln : "", c = `${p}${o.int}${o.frac}`, h = l ? `${l} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let f;
  return l ? f = `${l} ${Ct(i, a)}` : u === "in" ? f = `${a.inWord} ${Ct(i, a)}` : u === "out" ? f = `${a.outWord} ${Ct(i, a)}` : u === "transfer" ? f = `${a.transferWord} ${Ct(i, a)}` : u === "loss" ? f = Ct(i, a) : p === ln ? f = `${a.belowZero}${Ct(i, a)}` : f = Ct(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: p,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: l,
    display: h,
    aria: f
  };
}
const hs = za({ hidden: !1 });
function En({ children: e, hidden: n = !1 }) {
  const a = Xe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(hs.Provider, { value: a, children: e });
}
function ze() {
  const { hidden: e } = Yn(hs);
  return { hidden: e, visible: !e };
}
const ps = za({ density: "regular" });
function uh({ children: e, density: n = "regular" }) {
  const a = Xe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(ps.Provider, { value: a, children: e });
}
function Ua() {
  return Yn(ps);
}
const wi = 500, Ni = 100, Ai = j("motion.press-cancel-px");
function ee(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [s, i] = R(!1), o = $(null), l = $(null), u = $(!1), p = $(-1 / 0), c = he(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), h = he(() => {
    c(), o.current = null, u.current = !1, i(!1);
  }, [c]), f = he(
    (y) => {
      if (!r && !(y.pointerType === "mouse" && y.button !== 0)) {
        if (y.pointerType !== "touch" && typeof y.currentTarget.setPointerCapture == "function")
          try {
            y.currentTarget.setPointerCapture(y.pointerId);
          } catch {
          }
        o.current = { x: y.clientX, y: y.clientY }, u.current = !1, i(!0), a && (l.current = setTimeout(() => {
          u.current = !0, a();
        }, wi));
      }
    },
    [r, a]
  ), g = he(
    (y) => {
      if (!s || o.current === null) return;
      const b = y.clientX - o.current.x, x = y.clientY - o.current.y;
      Math.hypot(b, x) > Ai && h();
    },
    [s, h]
  ), v = he(
    (y) => {
      if (p.current = Date.now(), !s) return;
      const b = u.current;
      h(), !b && !r && n?.();
    },
    [s, r, n, h]
  ), k = he(
    (y) => {
      p.current = Date.now(), h();
    },
    [h]
  ), w = he(
    (y) => {
      r || y.detail === 0 && (Date.now() - p.current < Ni || n?.());
    },
    [r, n]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: v,
      onPointerCancel: k,
      onClick: w
    }
  };
}
const Mi = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function Si(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(Mi)) {
    const s = r.index ?? 0;
    s > a && n.push({ text: e.slice(a, s), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = s + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function fe({ text: e }) {
  const n = Si(e);
  let a = !1;
  for (const r of n)
    if (r.isolated) {
      a = !0;
      break;
    }
  return a ? /* @__PURE__ */ t(J, { children: n.map(
    (r, s) => r.isolated ? /* @__PURE__ */ t("bdi", { className: "mds-isolated-value", dir: "ltr", children: r.text }, s) : r.text
  ) }) : e;
}
const Ci = 3, Pi = 10, Hi = 150, Bi = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Sa(window.visualViewport);
function Sa(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function fs() {
  const [e, n] = R(Bi);
  return K(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Sa(a));
    let s = 0, i = 0, o = 0, l = null, u = null;
    const p = () => {
      const c = Sa(a);
      (!u || c.height !== u.height || c.offsetTop !== u.offsetTop || c.keyboardHeight !== u.keyboardHeight || c.scale !== u.scale) && (u = c, n(c));
      const h = `${c.height}|${c.offsetTop}|${c.keyboardHeight}`;
      i = h === l ? i + 1 : 0, l = h, o += 1;
      const f = window.innerHeight === c.height + c.offsetTop;
      !(c.keyboardHeight > 0 ? i >= Pi : f && i >= Ci) && o < Hi && (s = requestAnimationFrame(p));
    };
    return s = requestAnimationFrame(p), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(s), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function gs(e) {
  const [n, a] = R(!1);
  return K(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), Re.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const Ya = za({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Ti(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function hh({ children: e }) {
  const [n, a] = oi(Ti, []), r = he((o) => a({ type: "register", id: o }), []), s = he((o) => a({ type: "unregister", id: o }), []), i = Xe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ t(Ya.Provider, { value: i, children: e });
}
function ph() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = Yn(Ya), r = dt();
  Ce(() => (n(r), () => a(r)), [r, n, a]);
  const s = e.indexOf(r) + 1 || e.length + 1, i = Math.min(s, 2), o = s === e.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function fh() {
  const { sheetIds: e } = Yn(Ya);
  return e.length;
}
function gh(e) {
  return d(e.key, e.vars);
}
const Li = "–";
function Ca(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), s = Number(n[3]);
  if (!(r < 1 || r > 12 || s < 1 || s > 31))
    return { year: a, month: r, day: s };
}
const Pa = (e) => e < 10 ? `0${e}` : String(e);
function cr(e) {
  const n = Ca(e);
  return n ? `${Pa(n.day)}/${Pa(n.month)}/${n.year}` : e;
}
function bh(e) {
  const n = cr(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${Li} ${cr(e.end ?? e.start)}`;
    case "month": {
      const a = Ca(e.start);
      return a ? `${Pa(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Ca(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function kh(e) {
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
const $i = /* @__PURE__ */ m("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function mn({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: $i
    }
  );
}
const ji = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function vh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function xh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ri = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function yh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function wh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Ei[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Nh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Ha({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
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
const _i = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Oi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const qi = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function zt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: qi[n]
    }
  );
}
const zi = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function lt({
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
      children: zi[n]
    }
  );
}
const Wi = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function kt({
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
      children: Wi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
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
      children: Ui[n]
    }
  );
}
const Yi = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function We({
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
      children: Yi[n]
    }
  );
}
const Gi = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function bs({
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
      children: Gi[n]
    }
  );
}
const Xi = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Tt({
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
      children: Xi[n]
    }
  );
}
const Ki = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function At({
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
      children: Ki[n]
    }
  );
}
const Qi = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM128,160a48.05,48.05,0,0,1-48-48,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,160ZM40,72V56H216V72Z" })
};
function Ah({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Mh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const eo = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
};
function Sh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function Ch({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const no = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
};
function Ph({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
};
function Hh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function Bh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
};
function Th({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const io = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function Lh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const oo = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function $h({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function jh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function Zh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function Rh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Eh({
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
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function po({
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
      children: ho[n]
    }
  );
}
const fo = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Vh({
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
const go = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function Ih({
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
      children: go[n]
    }
  );
}
const bo = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Dh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Fh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Ga({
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
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ks({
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
      children: xo[n]
    }
  );
}
const yo = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function cn({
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
      children: yo[n]
    }
  );
}
const wo = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function No({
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
      children: wo[n]
    }
  );
}
const Ao = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Mo({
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
      children: Ao[n]
    }
  );
}
const So = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Co({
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
      children: So[n]
    }
  );
}
const Po = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Xa({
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
      children: Po[n]
    }
  );
}
const Ho = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function vs({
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
      children: Ho[n]
    }
  );
}
const Bo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Vn({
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
      children: Bo[n]
    }
  );
}
const To = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function xs({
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
      children: To[n]
    }
  );
}
const Lo = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Ka({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function jo({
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
      children: $o[n]
    }
  );
}
const Zo = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Ro({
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
      children: Zo[n]
    }
  );
}
const Eo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      children: Eo[n]
    }
  );
}
const Vo = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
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
      children: Vo[n]
    }
  );
}
const Io = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Do({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Fo = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function _o({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function _h({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Oo[n]
    }
  );
}
const qo = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function zo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Oh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function qh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function zh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Wh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function Uh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Yh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
};
function Gh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function el({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const tl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function In({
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function al({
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
      children: nl[n]
    }
  );
}
const rl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function un({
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
      children: rl[n]
    }
  );
}
const sl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Qn({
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
      children: sl[n]
    }
  );
}
const il = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Qa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const ol = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function ws({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function dl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const cl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function ml({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Xh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
const hl = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Kh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: hl[n]
    }
  );
}
const pl = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function fl({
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
      children: pl[n]
    }
  );
}
const gl = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function bl({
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
      children: gl[n]
    }
  );
}
const kl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Qh({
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
      children: kl[n]
    }
  );
}
const vl = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function mr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: vl[n]
    }
  );
}
const xl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Jh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function wl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Al({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ml = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Sl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function ep({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Pl = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Hl({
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
      children: Pl[n]
    }
  );
}
const Bl = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Tl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ll = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function tp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function np({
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
      children: $l[n]
    }
  );
}
const jl = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function Zl({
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
      children: jl[n]
    }
  );
}
const Rl = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function Ba({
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
      children: Rl[n]
    }
  );
}
const El = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function ur({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Vl = {
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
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
      children: Vl[n]
    }
  );
}
const Dl = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function ap({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function rp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const _l = {
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function sp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ol = {
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function ip({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function op({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
};
function lp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
};
function dp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function Ja({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
};
function cp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
};
function mp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Gl[n]
    }
  );
}
const Xl = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function hr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function Ql({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Jl = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
};
function up({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
};
function hp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function pp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function ad({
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
      children: nd[n]
    }
  );
}
const rd = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function fp({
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
      children: rd[n]
    }
  );
}
const sd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" })
};
function id({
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
      children: sd[n]
    }
  );
}
const od = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function gp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: od[n]
    }
  );
}
const ld = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function dd({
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
      children: ld[n]
    }
  );
}
const cd = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function bp({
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
      children: cd[n]
    }
  );
}
const md = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function kp({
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
      children: md[n]
    }
  );
}
const ud = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function vp({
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
      children: ud[n]
    }
  );
}
const hd = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function xp({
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
      children: hd[n]
    }
  );
}
const pd = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function yp({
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
      children: pd[n]
    }
  );
}
const fd = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function wp({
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
      children: fd[n]
    }
  );
}
const gd = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function Np({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gd[n]
    }
  );
}
const bd = {
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
};
function Ap({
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
      children: bd[n]
    }
  );
}
const kd = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function Mp({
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
      children: kd[n]
    }
  );
}
const vd = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Sp({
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
      children: vd[n]
    }
  );
}
const xd = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Cp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xd[n]
    }
  );
}
const yd = {
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function Pp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: yd[n]
    }
  );
}
const wd = {
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function Hp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wd[n]
    }
  );
}
const Nd = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function Bp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Nd[n]
    }
  );
}
const Ad = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function Tp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ad[n]
    }
  );
}
const Md = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function Lp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Md[n]
    }
  );
}
const Sd = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
};
function $p({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Sd[n]
    }
  );
}
const Cd = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
};
function jp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cd[n]
    }
  );
}
const Pd = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
};
function Zp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pd[n]
    }
  );
}
const Hd = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function Rp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hd[n]
    }
  );
}
const Bd = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
};
function Ep({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Bd[n]
    }
  );
}
const Td = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
};
function Vp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Td[n]
    }
  );
}
const Ld = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function Ip({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ld[n]
    }
  );
}
const $d = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function Dp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $d[n]
    }
  );
}
const jd = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
};
function Fp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: jd[n]
    }
  );
}
const Zd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
};
function _p({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zd[n]
    }
  );
}
const Rd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
};
function Op({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Rd[n]
    }
  );
}
const Ed = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
};
function qp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ed[n]
    }
  );
}
const Vd = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
};
function zp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vd[n]
    }
  );
}
const Id = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
};
function Wp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Id[n]
    }
  );
}
const Dd = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Fd({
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
      children: Dd[n]
    }
  );
}
const _d = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Od({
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
      children: _d[n]
    }
  );
}
const qd = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function zd({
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
      children: qd[n]
    }
  );
}
const Wd = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Ud({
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
      children: Wd[n]
    }
  );
}
const Yd = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Gd({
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
      children: Yd[n]
    }
  );
}
const Xd = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function Kd({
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
      children: Xd[n]
    }
  );
}
const Qd = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Jd({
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
      children: Qd[n]
    }
  );
}
const ec = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function tc({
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
      children: ec[n]
    }
  );
}
const nc = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function ac({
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
      children: nc[n]
    }
  );
}
const rc = {
  regular: /* @__PURE__ */ t("path", { d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z" })
};
function Up({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: rc[n]
    }
  );
}
const sc = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Yp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: sc[n]
    }
  );
}
const ic = {
  regular: /* @__PURE__ */ t("path", { d: "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z" })
};
function Gp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ic[n]
    }
  );
}
const oc = {
  regular: /* @__PURE__ */ t("path", { d: "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z" })
};
function Xp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: oc[n]
    }
  );
}
const lc = {
  regular: /* @__PURE__ */ t("path", { d: "M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z" })
};
function Kp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: lc[n]
    }
  );
}
const dc = {
  regular: /* @__PURE__ */ t("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" })
};
function Qp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: dc[n]
    }
  );
}
const cc = {
  regular: /* @__PURE__ */ t("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" })
};
function Jp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: cc[n]
    }
  );
}
const mc = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z" })
};
function e2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: mc[n]
    }
  );
}
const uc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function t2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: uc[n]
    }
  );
}
const hc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h16V32a8,8,0,0,1,16,0V48h16a8,8,0,0,1,0,16H208V80a8,8,0,0,1-16,0V64H176A8,8,0,0,1,168,56Zm62.56,54.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function n2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: hc[n]
    }
  );
}
const pc = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" })
};
function a2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: pc[n]
    }
  );
}
const fc = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Ns({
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
      children: fc[n]
    }
  );
}
const gc = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z" })
};
function bc({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gc[n]
    }
  );
}
const kc = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,77.66L115.31,152H144a8,8,0,0,1,0,16H96a8,8,0,0,1-8-8V112a8,8,0,0,1,16,0v28.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Yt({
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
      children: kc[n]
    }
  );
}
const vc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,96v48a8,8,0,0,1-16,0V115.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L140.69,104H112a8,8,0,0,1,0-16h48A8,8,0,0,1,168,96Zm64,32A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function Gt({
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
      children: vc[n]
    }
  );
}
const xc = /* @__PURE__ */ t("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }), yc = /* @__PURE__ */ t("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" });
function As({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ m(
    "svg",
    {
      viewBox: "0 0 256 256",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: [
        /* @__PURE__ */ t("g", { fill: "currentColor", children: xc }),
        /* @__PURE__ */ t("g", { fill: "var(--mds-color-on-dark)", children: yc })
      ]
    }
  );
}
const wc = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.4,24.4,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,77.66a8,8,0,0,1,11.32-11.32L184,84.69V24a8,8,0,0,1,16,0V84.69l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0Z" })
};
function r2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wc[n]
    }
  );
}
const Nc = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a7.35,7.35,0,0,0,1.2-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM40,200H16V160H40Zm179.43-31.79-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L200,43.31V104a8,8,0,0,1-16,0V43.31L165.66,61.66A8,8,0,0,1,154.34,61.66Z" })
};
function s2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Nc[n]
    }
  );
}
const Ac = {
  regular: /* @__PURE__ */ t("path", { d: "M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z" })
};
function i2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ac[n]
    }
  );
}
const Mc = {
  regular: /* @__PURE__ */ t("path", { d: "M240,112H211.31L168,68.69A15.86,15.86,0,0,0,156.69,64H44.28A16,16,0,0,0,31,71.12L1.34,115.56A8.07,8.07,0,0,0,0,120v48a16,16,0,0,0,16,16H33a32,32,0,0,0,62,0h66a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V128A16,16,0,0,0,240,112ZM44.28,80H156.69l32,32H23ZM64,192a16,16,0,1,1,16-16A16,16,0,0,1,64,192Zm128,0a16,16,0,1,1,16-16A16,16,0,0,1,192,192Zm48-24H223a32,32,0,0,0-62,0H95a32,32,0,0,0-62,0H16V128H240Z" })
};
function o2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Mc[n]
    }
  );
}
const Sc = {
  regular: /* @__PURE__ */ t("path", { d: "M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z" })
};
function l2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Sc[n]
    }
  );
}
const Cc = {
  regular: /* @__PURE__ */ t("path", { d: "M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" })
};
function d2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cc[n]
    }
  );
}
const Pc = {
  regular: /* @__PURE__ */ t("path", { d: "M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z" })
};
function c2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pc[n]
    }
  );
}
const Hc = {
  regular: /* @__PURE__ */ t("path", { d: "M253.66,133.66l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L216,132.69V128A88,88,0,0,0,56.49,76.67a8,8,0,0,1-13-9.34A104,104,0,0,1,232,128v4.69l10.34-10.35a8,8,0,0,1,11.32,11.32Zm-41.18,55A104,104,0,0,1,24,128v-4.69L13.66,133.66A8,8,0,0,1,2.34,122.34l24-24a8,8,0,0,1,11.32,0l24,24a8,8,0,0,1-11.32,11.32L40,123.31V128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.59,79.59,0,0,1,36.08,28.78,89.68,89.68,0,0,0,5.71-7.11,8,8,0,0,1,13,9.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a88.2,88.2,0,0,0,53.92-18.49,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function m2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hc[n]
    }
  );
}
const u2 = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport", "money-review"], pr = 1632, Bc = 1641, Tc = 1643;
function an(e) {
  let n = "", a = !1;
  for (const s of e) {
    const i = s.codePointAt(0);
    if (i >= pr && i <= Bc) {
      const o = String(i - pr);
      n = r(n, o);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === Tc || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
const He = {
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
}, mt = He.brand.invite, jn = He.exit.sm;
function Lc() {
  return {
    "--ds-motion-invite-idle": `${mt.idle}ms`,
    "--ds-motion-invite-max-wait": `${mt["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${mt.ms}ms`,
    "--ds-motion-invite-signal-extra": `${mt["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${mt.offset}px`,
    "--ds-motion-exit-sm": `${jn}ms`
  };
}
function hn(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: s } = n, [i, o] = R(e), [l, u] = R(s), [p, c] = R(null);
  if (i !== e) {
    if (r) {
      const f = e != null && i !== null && i !== void 0 ? e > i ? "up" : "down" : "up", g = l ?? null;
      c((v) => ({ n: (v?.n ?? 0) + 1, dir: f, from: g }));
    }
    o(e), u(s);
  }
  const h = p?.n ?? null;
  return K(() => {
    if (h === null) return;
    const f = window.setTimeout(() => c(null), He.value.flash + 240);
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
function pn(e) {
  if (typeof e == "number" || e == null) return e;
  const n = an(e);
  if (n === "") return null;
  const a = Number(n);
  return Number.isFinite(a) ? a : null;
}
function Ne({
  value: e,
  flow: n,
  debt: a,
  srDebt: r,
  direction: s = "none",
  muted: i = !1,
  unknown: o = !1,
  size: l = "md",
  unit: u = "shown",
  fils: p = "default",
  state: c = "idle",
  disabled: h = !1,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...w
}) {
  const { hidden: y } = ze(), b = y && e !== null && e !== void 0, x = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let A = s !== "none" ? s : n ?? "none";
  A !== "none" && (x || b) && (x && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0)."), A = "none");
  const M = A !== "none" ? A : void 0, H = Ie(e, { direction: M, debt: a, hidden: b, texts: we() }), P = r ? Ie(e, { debt: r, hidden: b, texts: we() }).aria : H.aria, N = !H.missing && !H.hidden && H.sign === "" && H.int === "0", S = l !== "inherit" && !H.missing && !H.hidden && (H.int + H.frac).length > 7, C = hn(pn(e), {
    enabled: !b && c !== "loading",
    raw: e
  }), B = [
    "mds-money",
    `mds-money--${l}`,
    l === "lg" ? "mds-number-lg" : "",
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    A === "in" && !N ? "mds-money--in" : "",
    A === "out" && !N ? "mds-money--out" : "",
    A === "transfer" && !N ? "mds-money--transfer" : "",
    A === "loss" && !N ? "mds-money--loss" : "",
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
    i ? "mds-money--muted" : "",
    o ? "mds-money--unknown" : "",
    h ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  if (K(() => {
    if (A === "none" || !k || typeof k == "function") return;
    k.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).");
  }, [A, k]), c === "loading")
    return /* @__PURE__ */ t("span", { ref: k, id: g, style: v, className: B, "aria-busy": "true", "data-ds-check": "money", ...w, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const Z = (T) => {
    const V = T === e ? H : Ie(T, { direction: M, debt: a, hidden: b, texts: we() });
    return $c(V, { hidden: b, unknown: o, unitShown: u !== "none" });
  };
  return /* @__PURE__ */ m("span", { ref: k, id: g, style: v, className: B, "data-ds-check": "money", ...w, children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: ["mds-money-visual", C.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...C.attrs,
        children: [
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: Z(C.from ?? null) }, `o${C.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: Z(e) }, `n${C.n ?? 0}`),
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${C.n}`) : null
        ]
      },
      b ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: b || !o ? P : d("l.unknown_balance") })
  ] });
}
function $c(e, n) {
  const a = n.unitShown !== !1;
  return /* @__PURE__ */ m(J, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: d("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: we().missingGlyph }) : /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: e.hidden ? we().hiddenGlyph : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ m("span", { className: "mds-money-integer", children: [
          e.sign,
          e.int
        ] }),
        e.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: e.frac }) : null
      ] }) }),
      a ? /* @__PURE__ */ t("span", { className: "mds-money-unit", children: e.unit }) : null
    ] })
  ] });
}
const h2 = [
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
function fr({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { hidden: u, visible: p } = ze(), c = u ? Oi : Fi, h = d(u ? "button.showAmounts" : "button.hideAmounts"), f = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: o,
      id: s,
      style: i,
      "data-ds-check": "amount-visibility-toggle",
      ...l,
      type: "button",
      className: f,
      "aria-label": h,
      disabled: n,
      onClick: () => e?.(!p),
      children: /* @__PURE__ */ t(c, { size: 24 })
    }
  );
}
const p2 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function f2({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: u,
  ref: p,
  "aria-label": c,
  ...h
}) {
  const f = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    s ? "mds-checkbox--disabled" : "",
    i === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("label", { ref: p, id: l, style: u, className: f, "data-ds-check": "checkbox", ...h, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (g) => r?.(g.target.checked),
        "aria-label": c,
        "aria-invalid": i === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 14 }) }),
    /* @__PURE__ */ m("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const g2 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Jn() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function Ms() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function Ss(e) {
  const n = $(/* @__PURE__ */ new Map());
  Ce(() => {
    const a = e.current;
    if (!a) return;
    if (Jn() || Ms()) {
      const o = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((l) => {
        const u = l.getAttribute("data-flip-key");
        u && o.set(u, l.getBoundingClientRect().top);
      }), n.current = o;
      return;
    }
    const r = /* @__PURE__ */ new Map(), s = a.querySelectorAll("[data-flip-key]");
    s.forEach((o) => {
      const l = o.getAttribute("data-flip-key");
      l && r.set(l, o.getBoundingClientRect().top);
    });
    const i = n.current;
    s.forEach((o) => {
      const l = o.getAttribute("data-flip-key");
      if (!l) return;
      const u = i.get(l), p = r.get(l);
      if (u === void 0 || p === void 0) return;
      const c = u - p;
      if (Math.abs(c) < 0.5) return;
      o.style.transition = "none", o.style.transform = `translateY(${c}px)`, (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (g) => window.setTimeout(() => g(performance.now()), 0))(() => {
        o.style.transition = "transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)", o.style.transform = "";
      });
      const f = (g) => {
        g.propertyName === "transform" && (o.style.transition = "", o.style.transform = "", o.removeEventListener("transitionend", f));
      };
      o.addEventListener("transitionend", f);
    }), n.current = r;
  });
}
const jc = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function gr(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function ea({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [s, i] = R(null), [o, l] = R(null), [u, p] = R(null), c = $(null), h = $(null);
  if (o !== e) {
    const v = o === null;
    l(e), v || i(e ? "grow" : a ? "shrink" : null);
  }
  Ce(() => {
    if (s === null) {
      const v = n.current;
      v && (c.current = v.getBoundingClientRect().height);
    }
  }), Ce(() => {
    if (s === null) return;
    const v = n.current, k = Jn() || Ms(), w = (N, S) => `inset(0 0 ${Math.max(Math.round(S), 0)}px 0${N})`;
    if (k) {
      const N = window.setTimeout(() => i(null), He.duration.xs + 80);
      return () => window.clearTimeout(N);
    }
    if (!v) {
      const N = window.setTimeout(() => i(null), He.duration.sm + 60);
      return () => window.clearTimeout(N);
    }
    if (s === "grow") {
      const N = c.current ?? v.getBoundingClientRect().height, S = v.getBoundingClientRect().height;
      h.current = { h0: N, h1: S };
      const C = Math.max(S - N, 0), B = r ? ` round var(${r})` : "";
      if (C < 1) {
        const V = window.setTimeout(() => i(null), He.duration.sm + 80);
        return () => window.clearTimeout(V);
      }
      p({ inset: w(B, C), animate: !1 });
      let Z = () => {
      }, T = 0;
      return Z = gr(() => {
        p({ inset: w(B, 0), animate: !0 }), T = window.setTimeout(() => {
          p(null), i(null);
        }, He.duration.md + 40);
      }), () => {
        Z(), window.clearTimeout(T);
      };
    }
    const y = v.getBoundingClientRect().height, b = h.current?.h0 ?? y, x = Math.max(y - b, 0), A = r ? ` round var(${r})` : "";
    let M = () => {
    }, H = 0, P = 0;
    return x < 1 ? (H = window.setTimeout(() => {
      p(null), i(null);
    }, He.exit.sm + 40), () => window.clearTimeout(H)) : (H = window.setTimeout(() => {
      p({ inset: w(A, 0), animate: !1 }), M = gr(() => {
        p({ inset: w(A, x), animate: !0 }), P = window.setTimeout(() => {
          p(null), i(null);
        }, He.duration.md + 40);
      });
    }, He.exit.sm), () => {
      window.clearTimeout(H), M(), window.clearTimeout(P);
    });
  }, [s, n, r]);
  const f = u ? {
    clipPath: u.inset,
    ...u.animate ? { transition: jc } : { transition: "none" }
  } : void 0;
  return { phase: s === "grow" ? "growing" : s === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: f, holding: s === "shrink" };
}
function Zc({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: s
}) {
  const i = $(null), o = n && e.reveal !== void 0, { phase: l, clipStyle: u } = ea({
    open: o,
    containerRef: i,
    collapsible: !1
  });
  return /* @__PURE__ */ m(
    "div",
    {
      className: "mds-radio-item",
      "data-ds-check": "radio",
      "data-ds-expand": l,
      "data-flip-key": e.value,
      style: u,
      ref: i,
      children: [
        /* @__PURE__ */ m("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: r,
              checked: n,
              disabled: a || e.disabled,
              onChange: () => s?.(e.value)
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ m("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: fe({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        o ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function b2({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = dt(), f = $(null);
  Ss(f);
  const g = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: p, id: l, style: u, className: g, "data-ds-check": "radio", ...c, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: fe({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: f, children: n.map((v) => /* @__PURE__ */ t(
      Zc,
      {
        item: v,
        selected: v.value === a,
        disabled: s,
        groupName: h,
        onChange: r
      },
      v.value
    )) }),
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", e) }) : null
  ] });
}
const k2 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function v2({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("label", { ref: u, id: o, style: l, className: c, "data-ds-check": "toggle", ...p, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: s,
        onChange: (h) => r?.(h.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ m("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(We, { size: 14 }) }) }) })
  ] });
}
const x2 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Cs({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = a.length > 0, h = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: u, id: o, style: l, className: h, "data-ds-check": "search-field", ...p, children: [
    /* @__PURE__ */ t(bs, { size: 20 }),
    /* @__PURE__ */ t(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: n,
        value: a,
        disabled: s,
        enterKeyHint: "search",
        onChange: (f) => r?.(f.target.value)
      }
    ),
    c ? /* @__PURE__ */ t(
      Rc,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Rc({ onClear: e }) {
  const { isPressed: n, pressProps: a } = ee({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Tt, { size: 20 })
    }
  );
}
const y2 = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function ta({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const g = dt(), v = Xe(() => `${g}-error`, [g]), k = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { id: p, style: c, className: k, "data-ds-check": "text-area", ...f, children: [
    /* @__PURE__ */ m("label", { className: "mds-text-area-label mds-type-label", htmlFor: p ?? g, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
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
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? v : void 0,
        enterKeyHint: "enter",
        onChange: (w) => r?.(w.target.value),
        onInput: (w) => {
          const y = w.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ m("span", { id: v, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(At, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? fe({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: fe({ text: n }) }) }) : null
  ] });
}
const w2 = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function Ps({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: o = !1,
  className: l,
  id: u,
  style: p,
  ref: c,
  useSystemKeyboard: h = !0,
  allowZero: f = !1,
  ...g
}) {
  const [v, k] = R(!1), w = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), y = v || a === "" ? a : (() => {
    const A = Ie(a, { texts: we() });
    return A.int + A.frac;
  })(), b = (A) => A === "" || !/^[0.]+$/.test(A) ? !1 : !f, x = (A) => {
    if (A.includes("-") || A.includes("−")) return;
    const M = an(A);
    b(M) || r?.(M);
  };
  return /* @__PURE__ */ m("div", { id: u, style: p, className: w, "data-ds-check": "amount-field", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ m("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
        "input",
        {
          ref: c,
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
          disabled: s,
          "aria-label": e,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => k(!0),
          onBlur: () => k(!1),
          "data-long": y.length > 13 ? "true" : void 0,
          onChange: (A) => x(A.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: we().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const N2 = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], at = {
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
function rt({ value: e, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: o } = ee({ onPress: s, disabled: r }), l = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    i ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "amount-keypad",
      type: "button",
      className: l,
      style: a,
      "aria-label": d(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function Ec({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = ee({ onPress: a, onLongPress: r, disabled: n }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      style: e,
      "aria-label": d("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ t(el, { size: 24 })
    }
  );
}
function Hs({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const p = e.includes("."), c = p ? (e.split(".")[1] ?? "").length : 0, h = p && c >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), g = (v) => r || v === "." && p || v !== "." && h;
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": e,
      "data-ds-check": "amount-keypad",
      ...u,
      children: [
        /* @__PURE__ */ t(rt, { value: "1", label: at[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: g("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(rt, { value: "2", label: at[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: g("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(rt, { value: "3", label: at[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: g("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          Ec,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(rt, { value: "4", label: at[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: g("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(rt, { value: "5", label: at[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: g("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(rt, { value: "6", label: at[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: g("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(rt, { value: "7", label: at[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: g("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(rt, { value: "8", label: at[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: g("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(rt, { value: "9", label: at[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: g("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(rt, { value: ".", label: at["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: g("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(rt, { value: "0", label: at[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: g("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(rt, { value: "000", label: at["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: g("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const A2 = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], Pt = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function M2({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const p = [
    "mds-movement-type",
    s
  ].filter(Boolean).join(" "), c = (h, f) => {
    const g = h === void 0 ? -1 : Pt.findIndex((v) => v.value === h);
    return Pt[(g + f + Pt.length) % Pt.length] ?? Pt[0];
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: p,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: Pt.map((h) => /* @__PURE__ */ t(
          Vc,
          {
            segment: h,
            selected: h.value === e,
            disabled: a,
            onChange: n,
            walk: c
          },
          h.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function Vc({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: o } = ee({ onPress: () => r?.(e.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "movement-type-control",
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": d(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (u) => {
        const p = u.key === "ArrowLeft" || u.key === "ArrowDown" ? 1 : u.key === "ArrowRight" || u.key === "ArrowUp" ? -1 : 0;
        if (p === 0) return;
        u.preventDefault();
        const c = s(e.value, p);
        r?.(c.value);
        const h = u.currentTarget.parentElement;
        (h ? Array.from(h.querySelectorAll('[role="radio"]')) : [])[Pt.findIndex((g) => g.value === c.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: d(e.word) })
    }
  );
}
const S2 = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function $e({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s,
  variant: i = "plain",
  className: o,
  id: l,
  style: u,
  ref: p,
  children: c,
  ...h
}) {
  const { isPressed: f, pressProps: g } = ee({ onPress: n, onLongPress: a, disabled: r }), { density: v } = Ua(), w = [
    "mds-icon-button",
    (s ?? v) === "large" ? "mds-icon-button--large" : "",
    i === "secondary" ? "mds-icon-button--secondary" : "",
    i === "primary" ? "mds-icon-button--primary" : "",
    f ? "mds-icon-button--pressed" : "",
    o
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ m(
      "button",
      {
        ref: p,
        id: l,
        style: u,
        "data-ds-check": "icon-button",
        ...g,
        ...h,
        type: "button",
        className: w,
        "aria-label": e,
        disabled: r,
        children: [
          i === "secondary" || i === "primary" ? /* @__PURE__ */ t("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
          c
        ]
      }
    )
  );
}
const C2 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function Be({
  variant: e = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: s,
  loading: i = !1,
  saveState: o = "idle",
  onSaveShown: l,
  leading: u,
  trailing: p,
  onPress: c,
  onLongPress: h,
  disabled: f = !1,
  className: g,
  id: v,
  style: k,
  ref: w,
  children: y,
  ...b
}) {
  const x = o === "sending", A = i || x, { isPressed: M, pressProps: H } = ee({
    onPress: c,
    onLongPress: h,
    disabled: f || A
  }), P = gs(A), N = o === "saved", S = $(l);
  K(() => {
    S.current = l;
  }, [l]);
  const C = $({ timer: null, fired: !0 });
  K(() => {
    if (!N || C.current.timer !== null && !C.current.fired) return;
    const V = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, L = V ? Re.motion["save-hold-reduced"] : Re.motion["save-hold"], I = V ? L : Re.motion["check-draw"] + L, U = { timer: null, fired: !1 };
    U.timer = window.setTimeout(() => {
      U.fired = !0, C.current = { timer: null, fired: !0 }, S.current?.();
    }, I), C.current = U;
  }, [N]), K(() => {
    o === "failed" && C.current.timer !== null && !C.current.fired && (window.clearTimeout(C.current.timer), C.current = { timer: null, fired: !0 });
  }, [o]);
  const B = Ua().density, Z = s ?? B, T = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    Z === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    M ? "mds-button--pressed" : "",
    x ? "mds-button--saving" : "",
    N ? "mds-button--saved" : "",
    g
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) is
       the single activation path for that instance and must win over the
       hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ m(
      "button",
      {
        ref: w,
        id: v,
        style: k,
        "data-ds-check": "button",
        ...H,
        ...b,
        type: "button",
        className: T,
        disabled: f,
        "aria-busy": A || void 0,
        children: [
          P && !x ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : u ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: u }) : null,
          /* @__PURE__ */ t("span", { className: "mds-button-label", children: y }),
          p ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: p }) : null,
          x && P ? (
            /* ح24: the spinner replaces the LABEL — the label keeps its box
                (hidden) so the width never moves (criterion 1). */
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
          ) : null,
          N ? (
            /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
                revealed by the check-draw clip — left to right, never
                mirrored; reduced motion lands it complete. The polite
                announcement rides sr.saved. */
            /* @__PURE__ */ m(J, { children: [
              /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20, className: "mds-button-check" }) }),
              /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: d("sr.saved") })
            ] })
          ) : null
        ]
      }
    )
  );
}
const P2 = [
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
], er = /* @__PURE__ */ new Set();
function Ic(e) {
  er.add(e);
}
function Dc(e) {
  er.delete(e);
}
function Fc() {
  return er.size;
}
const Kt = /* @__PURE__ */ new Set(), Bs = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Bs.seen = !0;
  },
  !0
);
const Zn = { until: 0 }, _c = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    Zn.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > Zn.until || (Zn.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function je({
  label: e,
  accessibilityLabel: n,
  variant: a = "detail",
  size: r = "auto",
  children: s,
  pages: i,
  onPageChange: o,
  header: l,
  headerActions: u,
  hideClose: p = !1,
  onDismiss: c,
  onClosed: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...w
}) {
  const y = r === "full", b = $(null), x = $(null), [A, M] = R(0), [H, P] = R(!1), [N, S] = R(!1), [C, B] = R(!1), Z = $(0), T = $(0), V = $(0), L = $(null), I = $(0), U = $(0), E = $(null), D = $(null), {
    onPointerDownCapture: X,
    onPointerUpCapture: ne,
    ...q
  } = w, ie = $(c);
  K(() => {
    ie.current = c;
  }, [c]);
  const pe = $(h);
  K(() => {
    pe.current = h;
  }, [h]);
  const ue = he(() => {
    if (!b.current) return;
    S(!1), M(0), P(!1);
    const Y = b.current.querySelector(".mds-sheet-panel");
    Y && (Y.style.transform = ""), I.current = performance.now();
  }, []), oe = $(ue);
  K(() => {
    oe.current = ue;
  }, [ue]);
  const be = he(() => {
    L.current?.focus?.(), ie.current(), pe.current?.(), b.current && Promise.resolve().then(() => oe.current());
  }, []), Te = he(() => {
    y && (L.current = document.activeElement ?? null);
  }, [y]), [Ae] = R(() => /* @__PURE__ */ Symbol("sheet")), [Ze] = R(() => (Kt.add(Ae), Kt.size >= 2 || Fc() > 0 ? 2 : 1));
  K(
    () => (Kt.add(Ae), () => {
      Kt.delete(Ae);
    }),
    [Ae]
  );
  const ge = () => {
    const Y = b.current?.querySelector(".mds-sheet-panel");
    return Y ? Y.getBoundingClientRect().height * j("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [O, xe] = R(0), me = $(0), le = i !== void 0 && i.length > 0;
  K(() => {
    me.current = O, o?.(O);
  }, [O, o]);
  const F = he(() => {
    if (N) return;
    y || (L.current = document.activeElement ?? null), S(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (te) => setTimeout(() => te(performance.now()), 0))(() => {
      const te = b.current?.querySelector(".mds-sheet-panel");
      if (!te) {
        be();
        return;
      }
      const ve = getComputedStyle(te).transitionDuration, Pe = ve && ve !== "0s" && ve !== "";
      if (te.style.transform = "translateY(100%)", !Pe) {
        be();
        return;
      }
      const Qe = String(ve).split(",");
      let Ge = 0;
      for (const xt of Qe) {
        const Zt = parseFloat(xt);
        Number.isNaN(Zt) || (Ge = Math.max(Ge, xt.includes("ms") ? Zt : Zt * 1e3));
      }
      let tt = !1;
      const Je = () => {
        tt || (tt = !0, te.removeEventListener("transitionend", St), clearTimeout(Xt), be());
      }, St = (xt) => {
        xt.target === te && Je();
      }, Xt = setTimeout(Je, Math.ceil(Ge * 1.25) + 40);
      te.addEventListener("transitionend", St);
    });
  }, [N, be, y]), Q = he(() => {
    if (le && me.current > 0) {
      xe((Y) => Math.max(0, Y - 1));
      return;
    }
    F();
  }, [le, F]), ce = $(() => {
  });
  K(() => {
    ce.current = Q;
  }, [Q]);
  const z = (Y) => {
    if (!H) return;
    const te = performance.now(), ve = te - V.current;
    ve > 0 && (Z.current = (Y.clientY - T.current) / ve), T.current = Y.clientY, V.current = te, M(Math.max(0, Y.clientY - _.current));
  }, _ = $(0), G = (Y) => {
    const te = Y.target, ve = b.current?.querySelector(".mds-sheet-body");
    if (!(ve?.contains(te) && ve && ve.scrollTop > 0)) {
      if (N) {
        const Qe = b.current?.querySelector(".mds-sheet-panel");
        Qe && (Qe.style.transform = A ? `translateY(${A}px)` : ""), S(!1);
      }
      Z.current = 0, T.current = Y.clientY, V.current = performance.now(), P(!0), Y.currentTarget.setPointerCapture?.(Y.pointerId);
    }
  }, ae = () => {
    if (!H) return;
    P(!1);
    const Y = A > ge(), te = Z.current > j("motion.gesture.sheet-dismiss-velocity");
    Y || te ? Q() : M(0);
  };
  K(() => {
    const Y = (te) => {
      if (te.key !== "Escape") return;
      let ve = null;
      for (const Pe of Kt) ve = Pe;
      ve === Ae && Q();
    };
    return window.addEventListener("keydown", Y), () => window.removeEventListener("keydown", Y);
  }, [Q, Ae]), K(() => {
    if (!y) return;
    const Y = b.current?.querySelector(".mds-sheet-body");
    if (!Y) return;
    const te = () => B(Y.scrollTop > 0);
    return Y.addEventListener("scroll", te, { passive: !0 }), () => Y.removeEventListener("scroll", te);
  }, [y]), K(() => {
    if (!y) return;
    Te();
    const Y = typeof requestAnimationFrame == "function" ? (Pe) => requestAnimationFrame(() => Pe()) : (Pe) => setTimeout(Pe, 0), te = typeof cancelAnimationFrame == "function" ? (Pe) => cancelAnimationFrame(Pe) : (Pe) => clearTimeout(Pe), ve = Y(() => D.current?.focus());
    return () => te(ve);
  }, []), K(() => {
    if (!y) return;
    const Y = b.current;
    if (!Y || typeof window > "u" || typeof document > "u" || getComputedStyle(Y).position !== "fixed") return;
    const te = [];
    let ve = Y.parentElement;
    for (; ve; ) {
      for (const Pe of Array.from(ve.parentElement?.children ?? []))
        Pe !== ve && Pe instanceof HTMLElement && !Pe.contains(Y) && (Pe.setAttribute("inert", ""), te.push(Pe));
      ve = ve.parentElement;
    }
    return () => {
      for (const Pe of te) Pe.removeAttribute("inert");
    };
  }, []);
  const de = $(null);
  K(() => {
    if (I.current = performance.now(), typeof document > "u") return;
    const Y = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", te = parseFloat(Y);
    U.current = Number.isNaN(te) ? 0 : Y.includes("ms") ? te : te * 1e3;
  }, []);
  const Me = [
    "mds-sheet",
    a === "form" ? "mds-sheet--form" : "",
    a === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    Ze === 2 ? "mds-sheet--stacked" : "",
    H ? "mds-sheet--dragging" : "",
    N ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: (Y) => {
        b.current = Y, Y && (Y.close = () => ce.current()), typeof k == "function" ? k(Y) : k && (k.current = Y);
      },
      id: g,
      style: v,
      className: Me,
      "data-ds-sheet-level": String(Ze),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": le ? i[O].title : n ?? e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (Y) => {
        E.current = D.current?.contains(Y.target) ? Y.pointerId : null, X?.(Y);
      },
      onPointerUpCapture: (Y) => {
        E.current === Y.pointerId && (Zn.until = performance.now() + _c), E.current = null, ne?.(Y);
      },
      ...q,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (Y) => {
              de.current = Y.pointerId;
            },
            onPointerUp: (Y) => {
              de.current === Y.pointerId && (de.current = null, !(performance.now() - I.current < U.current) && Q());
            },
            onPointerCancel: () => {
              de.current = null;
            },
            onClick: () => {
              Bs.seen || performance.now() - I.current < U.current || Q();
            }
          }
        ),
        /* @__PURE__ */ m(
          "div",
          {
            ref: D,
            className: "mds-sheet-panel",
            tabIndex: -1,
            style: A ? { transform: `translateY(${A}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ m("header", { className: C ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ m(Be, { variant: "text", className: "mds-sheet-back", onPress: Q, children: [
                    /* @__PURE__ */ t(zt, {}),
                    d("a.back")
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
              ) : /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ m(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (Y) => {
                      _.current = Y.clientY - A, G(Y);
                    },
                    onPointerMove: z,
                    onPointerUp: ae,
                    onPointerCancel: ae,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ m("header", { className: "mds-sheet-header", children: [
                        le && O > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ m(
                            Be,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: Q,
                              children: [
                                /* @__PURE__ */ t(zt, {}),
                                d("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: le ? i[O].title : e })
                      ] })
                    ]
                  }
                ),
                p ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t($e, { label: d("sheet.close"), onPress: Q, children: /* @__PURE__ */ t(Ut, {}) }) }),
                u ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: u }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: le ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(O),
                  children: i.map((Y, te) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        te === O ? "mds-sheet-page--current" : "",
                        te < O ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(te - O) },
                      "aria-label": Y.title,
                      "aria-hidden": te === O ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: Y.content
                    },
                    Y.title
                  ))
                }
              ) : s })
            ]
          }
        )
      ]
    }
  );
}
const H2 = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Oc = j("motion.response-max-ms");
function Ts({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: s,
  step: i = 1,
  fractional: o = !1,
  unit: l,
  disabled: u = !1,
  className: p,
  id: c,
  style: h,
  ref: f,
  ...g
}) {
  const v = r ?? (o ? 1 : 0), k = n ?? v, w = u || (o ? k - 1 < v : k <= v), y = u || s !== void 0 && k >= s, b = () => String(o ? parseFloat(k.toFixed(3)) : k), [x, A] = R(!1), [M, H] = R(null), P = (E) => {
    const D = M ?? String(parseFloat(k.toFixed(3)));
    let X;
    if (E === "backspace")
      X = D.slice(0, -1);
    else {
      X = D + E;
      const q = X.split(".");
      if (q.length > 2 || q[1] !== void 0 && q[1].length > 3) return;
    }
    H(X);
    const ne = Number.parseFloat(X);
    Number.isFinite(ne) && (ne < v || s !== void 0 && ne > s || a?.(parseFloat(ne.toFixed(3))));
  }, [N, S] = R(null), C = N ?? String(k), B = $(null), Z = $(() => {
  }), T = $(n), V = he(() => {
    B.current !== null && (clearInterval(B.current), B.current = null);
  }, []), L = he(
    (E) => {
      S(null);
      const D = T.current ?? v, X = o ? D + E : D + E * i;
      X < v || s !== void 0 && X > s || a?.(Number.isInteger(X) ? X : Number(X.toFixed(3)));
    },
    [v, s, i, a, o]
  );
  K(() => {
    Z.current = L, T.current = n;
  });
  const I = he((E) => {
    V(), Z.current(E), B.current = setInterval(() => Z.current(E), Oc);
  }, [V]);
  K(() => V, [V]);
  const U = ["mds-quantity-stepper", u ? "mds-quantity-stepper--disabled" : "", p].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: f,
      id: c,
      style: h,
      className: U,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": k,
      "data-ds-check": "quantity-stepper",
      ...g,
      children: [
        /* @__PURE__ */ t(
          br,
          {
            icon: /* @__PURE__ */ t(al, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: w,
            step: () => L(-1),
            startRepeat: () => I(-1),
            stopRepeat: V
          }
        ),
        o ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ m("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: u,
                "aria-label": l ? `${e} ${b()} ${l}` : `${e} ${b()}`,
                "data-ds-check": "quantity-value",
                onClick: () => A(!0),
                children: b()
              }
            ),
            l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
          ] })
        ) : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: C,
              disabled: u,
              onFocus: () => S(String(k)),
              onChange: (E) => {
                const D = E.currentTarget.value;
                S(D);
                const X = Number.parseInt(D, 10);
                Number.isFinite(X) && X >= v && (s === void 0 || X <= s) && a?.(X);
              },
              onBlur: () => {
                const E = Number.parseInt(N ?? "", 10), D = Number.isFinite(E) ? Math.min(Math.max(E, v), s ?? Number.MAX_SAFE_INTEGER) : k, X = Math.round(D / i) * i, ne = Math.min(Math.max(X, v), s ?? Number.MAX_SAFE_INTEGER);
                ne !== k && a?.(ne), S(null);
              }
            }
          ),
          l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
        ] }),
        /* @__PURE__ */ t(
          br,
          {
            icon: /* @__PURE__ */ t(In, { size: 20 }),
            name: d("quantity.increase"),
            disabled: y,
            step: () => L(1),
            startRepeat: () => I(1),
            stopRepeat: V
          }
        ),
        o && x ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            je,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                A(!1), H(null);
              },
              children: /* @__PURE__ */ t(
                Hs,
                {
                  value: M ?? String(parseFloat(k.toFixed(3))),
                  onChange: P,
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
function br({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: o, pressProps: l } = ee({
    onPress: r,
    onLongPress: s,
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
      onKeyDown: (p) => {
        (p.key === " " || p.key === "Enter") && !p.repeat && (p.preventDefault(), s());
      },
      onKeyUp: (p) => {
        (p.key === " " || p.key === "Enter") && i();
      },
      ...l,
      onPointerUp: (p) => {
        i(), l.onPointerUp(p);
      },
      onPointerCancel: (p) => {
        i(), l.onPointerCancel(p);
      },
      children: e
    }
  );
}
const B2 = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], qc = {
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
function ht(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > tr(s, r)))
    return { year: s, month: r, day: a };
}
function tr(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Ee(e) {
  return `${Ta(e.day)}/${Ta(e.month)}/${e.year}`;
}
function _e(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function Bt(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function ot(e) {
  const n = ht(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Ta(e) {
  return e < 10 ? `0${e}` : String(e);
}
function zc(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Ls(e, n) {
  const a = (zc(e) - n + 7) % 7;
  return Bt(_e(e) - a);
}
function $s(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function Wc(e) {
  return { year: e.year, month: e.month, day: tr(e.year, e.month) };
}
function na(e, n) {
  const a = ht(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Ee(Ls(a, n)) };
  if (e.size === "month")
    return { ...e, start: Ee($s(a)) };
  if (e.size === "custom") {
    const r = ht(e.end ?? e.start) ?? a, [s, i] = _e(a) <= _e(r) ? [a, r] : [r, a];
    return { size: "custom", start: Ee(s), end: Ee(i) };
  }
  return { ...e, start: Ee(a) };
}
function Dn(e) {
  const n = ht(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? Bt(_e(n) + 6) : e.size === "month" ? Wc(n) : ht(e.end ?? e.start) ?? n : fn();
}
function oa(e, n, a) {
  const r = na(e, n), s = ht(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, o = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: Ee(o) };
  }
  if (r.size === "week")
    return { size: "week", start: Ee(Bt(_e(s) + a * 7)) };
  if (r.size === "custom") {
    const i = _e(Dn(r)) - _e(s) + 1, o = a * i;
    return {
      size: "custom",
      start: Ee(Bt(_e(s) + o)),
      end: Ee(Bt(_e(Dn(r)) + o))
    };
  }
  return { size: "day", start: Ee(Bt(_e(s) + a)) };
}
function Uc(e, n, a) {
  return e === "month" ? { size: "month", start: Ee($s(a)) } : e === "week" ? { size: "week", start: Ee(Ls(a, n)) } : { size: "day", start: Ee(a) };
}
function Yc(e, n) {
  return ot(e.start) === ot(n.start) && e.size === n.size;
}
function fn() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Fn(e) {
  return d(qc[e]);
}
function _n(e) {
  return `${e.day} ${Fn(e.month)}`;
}
function js(e, n, a = fn()) {
  const r = na(e, n), s = ht(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = Dn(r);
  return r.size === "month" ? {
    text: `${Ta(s.month)}/${s.year}`,
    spoken: `${Fn(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${Ee(s)} – ${Ee(i)}`,
    spoken: `${_n(s)} ${d("period.spokenTo")} ${kr(i, s)}`
  } : r.size === "custom" ? {
    text: `${Ee(s)} – ${Ee(i)}`,
    spoken: `${_n(s)} ${d("period.spokenTo")} ${kr(i, s)}`
  } : {
    text: _e(s) === _e(a) ? d("dateWord.today") : Ee(s),
    spoken: `${s.day} ${Fn(s.month)} ${s.year}`
  };
}
function kr(e, n) {
  return e.year !== n.year ? `${_n(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${_n(e)} ${e.year}` : `${e.day} ${Fn(e.month)} ${e.year}`;
}
const La = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Zs = {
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
function vr(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: e.count ?? 1, attention: e.attention === !0 };
}
function Rs({
  month: e,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: o = "single",
  cellShape: l = "circle",
  today: u,
  collapsible: p = !1,
  collapsed: c,
  onCollapsedChange: h,
  collapseProgress: f,
  foldRef: g,
  onToggle: v,
  onChange: k,
  className: w,
  id: y,
  style: b,
  ref: x,
  ...A
}) {
  const M = Xe(() => {
    if (u !== void 0) {
      const F = /^(\d{4})-(\d{2})-(\d{2})$/.exec(u);
      if (F) return { year: +F[1], month: +F[2], day: +F[3] };
    }
    return fn();
  }, [u]), H = Xe(() => {
    const F = e.split("/");
    if (F.length === 2) {
      const Q = Number.parseInt(F[1], 10), ce = Number.parseInt(F[0], 10);
      if (Number.isFinite(Q) && Number.isFinite(ce) && ce >= 1 && ce <= 12)
        return { year: Q, month: ce };
    }
    return { year: M.year, month: M.month };
  }, [e, M.year, M.month]), P = Xe(
    () => Qc(H.year, H.month, i),
    [H.year, H.month, i]
  ), N = o === "single" && typeof n == "string" ? n : void 0, S = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [C, B] = R(!1), Z = c ?? C, T = (F) => {
    c === void 0 && B(F), h?.(F);
  }, V = f === void 0 ? void 0 : Math.min(1, Math.max(0, f)), L = V !== void 0 && V > 0 && V < 1, I = V !== void 0 ? V >= 1 : Z, U = N ?? S?.start ?? void 0, E = Xe(() => {
    const F = U ?? Ee(M);
    return P.findIndex((Q) => Q.some((ce) => ce.date === F));
  }, [P, U, M]), D = l === "tile", X = $(null), ne = $(0), q = $(0), ie = $(null);
  K(() => {
    if (!D) return;
    const F = X.current;
    if (!F) return;
    const Q = () => {
      const z = F.querySelector(".mds-month-week");
      if (!z) return;
      const _ = z.offsetHeight;
      _ !== ne.current && (ne.current = _, ie.current?.(q.current));
    };
    if (Q(), typeof ResizeObserver > "u") return;
    const ce = new ResizeObserver(Q);
    return ce.observe(F), () => ce.disconnect();
  }, [D, P.length]);
  const pe = () => Math.max(0, P.length - 1) * ne.current, ue = (F) => {
    const Q = X.current;
    if (!Q) return;
    const ce = pe(), z = Math.max(0, Math.min(F, ce));
    q.current = z;
    const _ = ce > 0 ? z / ce : 0, G = _ >= 0.99, ae = _ * Math.max(0, E) * ne.current;
    Q.style.setProperty("--mds-month-clip", `${Math.round(z * 100) / 100}px`), Q.style.setProperty("--mds-month-p", String(Math.round(_ * 1e4) / 1e4)), Q.style.setProperty("--mds-month-shift", `${-Math.round(ae * 100) / 100}px`), Q.style.setProperty("--mds-month-handle-shift", `${-Math.round(z * 100) / 100}px`), G ? Q.setAttribute("data-fold-week", "1") : Q.removeAttribute("data-fold-week");
    const de = Q.querySelector(".mds-month-collapse");
    de && (de.setAttribute("aria-expanded", String(!G)), de.setAttribute("aria-label", d(G ? "month.expandToMonth" : "month.collapseToWeek")));
  };
  Ce(() => {
    ie.current = ue;
  }), Ce(() => {
    D && ue(q.current);
  }, [D, P.length, E]);
  const oe = Xe(() => ({
    setFold: (F) => ue(F),
    foldDistance: pe,
    isFolded: () => X.current?.hasAttribute("data-fold-week") === !0,
    root: () => X.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [P.length, E]);
  li(g, () => oe, [oe]);
  const be = L ? E >= 0 ? E : 0 : -1, Te = L ? Math.max(be, P.length - 1 - be) : 0, Ae = (F) => {
    if (!L || F === be) return 0;
    const Q = Te - Math.abs(F - be);
    return Math.min(1, Math.max(0, (V ?? 0) * Te - Q));
  }, Ze = (F) => String(Math.round(F * 1e6) / 1e6), ge = P.flat().find((F) => F.month === H.month)?.date, O = [
    "mds-month-grid",
    `mds-month-grid--${o}`,
    `mds-month-grid--${l}`,
    p ? "mds-month-grid--collapsible" : "",
    I ? "mds-month-grid--collapsed" : "",
    L ? "mds-month-grid--collapsing" : "",
    w
  ].filter(Boolean).join(" "), xe = d("month.srGrid", { month: d(Zs[H.month]), year: H.year }), me = L ? { ...b, "--mds-month-progress": Ze(V ?? 0) } : b, le = (F) => {
    if (o === "single") {
      k?.(F.date);
      return;
    }
    if (o === "range") {
      if (S === void 0 || S.start === void 0 || S.end !== void 0) {
        k?.({ start: F.date });
        return;
      }
      if (ot(F.date) <= ot(S.start)) {
        k?.({ start: F.date });
        return;
      }
      k?.({ start: S.start, end: F.date });
    }
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: (F) => {
        X.current = F, typeof x == "function" ? x(F) : x && (x.current = F);
      },
      id: y,
      style: me,
      className: O,
      role: "grid",
      "aria-label": xe,
      "data-month": `${String(H.month).padStart(2, "0")}/${H.year}`,
      "data-collapse-progress": V !== void 0 ? Ze(V) : void 0,
      onKeyDown: o === "view" ? void 0 : (F) => t0(F),
      "data-ds-check": "month-grid",
      ...A,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: La.map((F, Q) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(La[(Q + i) % 7]) }, Q)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-month-body", D ? "mds-month-body--fold" : ""].filter(Boolean).join(" "),
            ...I ? { "data-collapsed-week": E } : {},
            children: (I ? [P[E >= 0 ? E : 0]] : P).map(
              (F, Q) => {
                const ce = L ? Ae(Q) : 0, z = [
                  "mds-month-week",
                  I ? "mds-month-week--collapsed" : "",
                  L && Q === be ? "mds-month-week--anchor" : "",
                  L && ce >= 1 ? "mds-month-week--folded" : "",
                  L && ce > 0 && ce < 1 ? "mds-month-week--folding" : ""
                ].filter(Boolean).join(" "), _ = L && ce > 0 && ce < 1 ? { "--mds-month-fold": Ze(ce) } : I && Q === 0 && E > 0 ? { transform: "translateY(0)" } : void 0;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: z,
                    role: "row",
                    style: _,
                    children: F.map((G, ae) => {
                      const de = G.month !== H.month;
                      if (de && (!D || Q !== E))
                        return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, ae);
                      const Me = G.date === ge;
                      return /* @__PURE__ */ t(
                        Kc,
                        {
                          day: G,
                          selected: N === G.date,
                          rangeStart: S?.start === G.date,
                          rangeEnd: S?.end === G.date,
                          inRange: S?.start !== void 0 && S?.end !== void 0 && ot(S.start) <= ot(G.date) && ot(G.date) <= ot(S.end),
                          count: vr(a?.[G.date]).count,
                          attention: vr(a?.[G.date]).attention,
                          cellShape: l,
                          adjacent: D && de,
                          collapsed: I,
                          disabled: r !== void 0 && ot(G.date) < ot(r) || s !== void 0 && ot(G.date) > ot(s),
                          focusable: Me,
                          mode: o,
                          isToday: _e(G) === _e(M),
                          onPick: le
                        },
                        G.date
                      );
                    })
                  },
                  Q
                );
              }
            )
          }
        ),
        D ? /* @__PURE__ */ t(Gc, { onPress: () => v?.() }) : p ? /* @__PURE__ */ t(Xc, { collapsed: Z, onToggle: () => T(!Z) }) : null
      ]
    }
  );
}
function Gc({ onPress: e }) {
  const { isPressed: n, pressProps: a } = ee({ onPress: e });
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
      "aria-label": d("month.collapseToWeek"),
      "data-ds-check": "month-grid-collapse",
      ...a,
      children: /* @__PURE__ */ t("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function Xc({ collapsed: e, onToggle: n }) {
  const { isPressed: a, pressProps: r } = ee({ onPress: n }), s = d(e ? "month.expandToMonth" : "month.collapseToWeek");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: [
        "mds-month-collapse",
        a ? "mds-month-collapse--pressed" : ""
      ].filter(Boolean).join(" "),
      "aria-expanded": !e,
      "aria-label": s,
      "data-ds-check": "month-grid-collapse",
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function Kc({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  attention: o,
  cellShape: l,
  adjacent: u,
  collapsed: p,
  disabled: c,
  focusable: h,
  mode: f,
  isToday: g,
  onPick: v
}) {
  const k = f !== "view" && !c, { isPressed: w, pressProps: y } = ee({
    onPress: () => v(e),
    disabled: !k
  }), b = l === "square", x = l === "plain", A = l === "tile", M = b ? 1 : A ? i > 0 ? 1 : 0 : i, H = Jc(e, g, i, o, b, n, A), P = [
    "mds-month-cell-button",
    u ? "mds-month-cell-button--adjacent" : "",
    p ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    w ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), N = x && M < 1 ? null : /* @__PURE__ */ m(
    "span",
    {
      className: [
        "mds-month-dots",
        M >= 1 ? "" : "mds-month-dots--empty",
        (b || A) && o ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        M >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        M >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        M >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), S = A ? /* @__PURE__ */ m("span", { className: "mds-month-tile", children: [
    /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }),
    N
  ] }) : b ? /* @__PURE__ */ m("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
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
    N
  ] }) : x ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ m("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    S,
    b || A ? null : N
  ] }) : /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: P,
      "aria-label": H,
      disabled: c,
      tabIndex: h ? 0 : -1,
      "data-day": e.date,
      ...k ? y : {},
      children: [
        S,
        b || A ? null : N
      ]
    }
  ) });
}
function Qc(e, n, a) {
  const r = tr(e, n), s = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, i = Date.UTC(e, n - 1, 1 - s), o = Math.ceil((s + r) / 7) * 7, l = [];
  for (let u = 0; u < o; u += 7)
    l.push(
      Array.from({ length: 7 }, (p, c) => {
        const h = new Date(i + (u + c) * 864e5), f = { year: h.getUTCFullYear(), month: h.getUTCMonth() + 1, day: h.getUTCDate() };
        return { ...f, date: Ee(f) };
      })
    );
  return l;
}
function Jc(e, n, a, r = !1, s = !1, i = !1, o = !1) {
  let l = d("month.srCell", {
    day: e.day,
    month: d(Zs[e.month]),
    weekday: d(La[e0(e)])
  });
  return n && (l = d("month.srCellToday", { name: l, today: d("dateWord.today") })), o ? (i && (l = d("month.srCellSelected", { name: l })), a > 0 && (l = d("month.srCellCount", { name: l, counted: qt(a, on.dayOrders) })), r && (l = d("month.srCellAttention", { name: l })), l) : s && r ? d("month.srCellAttention", { name: l }) : (a > 0 && (l = d("month.srCellCount", { name: l, counted: qt(a, on.dayItems) })), l);
}
function e0(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function t0(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = a0(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, s = Ee(Bt(_e(a) + r)), i = e.currentTarget, o = i.querySelector(`button[data-day="${s}"]`);
  o && !o.disabled && n0(o, i) && o.focus();
}
function n0(e, n) {
  if (e.classList.contains("mds-month-cell-button--adjacent") && !n.hasAttribute("data-fold-week"))
    return !1;
  const a = e.closest(".mds-month-body");
  if (!a) return !0;
  const r = a.getBoundingClientRect();
  if (r.top === 0 && r.bottom === 0) return !0;
  const s = Number.parseFloat(
    n.style.getPropertyValue("--mds-month-clip") || "0"
  ) || 0, i = r.bottom - s, o = e.getBoundingClientRect();
  return o.top < i && o.bottom > r.top;
}
function a0(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const T2 = [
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
], r0 = 90, xr = 10, s0 = 48, i0 = 2, o0 = 0.99;
function yr(e, n) {
  if (typeof document > "u") return n;
  const a = getComputedStyle(document.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(a);
  return Number.isFinite(r) ? r : n;
}
function wr(e, n) {
  const a = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(e);
  if (!a) return n;
  const [, r, s, i, o] = a, l = Number.parseFloat(r ?? "0"), u = Number.parseFloat(s ?? "0"), p = Number.parseFloat(i ?? "1"), c = Number.parseFloat(o ?? "1");
  let h = 0, f = 1;
  for (let v = 0; v < 24; v += 1) {
    const k = (h + f) / 2;
    3 * k * (1 - k) * (1 - k) * l + 3 * k * k * (1 - k) * p + k * k * k < n ? h = k : f = k;
  }
  const g = (h + f) / 2;
  return 3 * g * (1 - g) * (1 - g) * u + 3 * g * g * (1 - g) * c + g * g * g;
}
function Nr() {
  return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function l0(e, n) {
  const a = e.current;
  if (!a) return !1;
  const r = a.foldDistance(), s = n(), i = Math.max(0, Math.min(s, r));
  return a.setFold(i), r > 0 && i / r >= o0;
}
function d0(e) {
  const n = e.current;
  return n ? n.isFolded() ? 0 : n.foldDistance() : null;
}
function c0(e, n) {
  const a = e.current;
  return a ? n === "week" ? a.foldDistance() : 0 : null;
}
function L2(e) {
  const { grid: n, onMonthStep: a, onWeekStep: r, scroller: s } = e, [i, o] = R(!1), l = he(() => s ? (s() ?? { scrollTop: 0 }).scrollTop : (document.scrollingElement ?? document.documentElement).scrollTop, [s]), u = he((N) => {
    if (s) {
      const C = s();
      C && (C.scrollTop = N);
      return;
    }
    const S = document.scrollingElement;
    S ? S.scrollTop = N : document.documentElement.scrollTop = N;
  }, [s]), p = $(1), c = $(0), h = $(!1), f = $(null), g = $(null), v = $(null), k = $(null), w = he(() => {
    const N = l0(n, l);
    o((S) => S === N ? S : N);
  }, [n, l]), y = he(() => {
    const N = n.current;
    if (!N || h.current) return;
    const S = N.foldDistance(), C = l();
    if (C <= 0 || C >= S) return;
    const B = p.current > 0 ? S : 0;
    if (Nr()) {
      u(B);
      return;
    }
    const Z = yr("--mds-motion-duration-lg", 360), T = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", V = C, L = performance.now();
    k.current?.();
    const I = (U) => {
      const E = Math.min(1, (U - L) / Z), D = wr(T, E);
      u(V + (B - V) * D), E < 1 ? v.current = requestAnimationFrame(I) : k.current = null;
    };
    k.current = () => {
      v.current !== null && cancelAnimationFrame(v.current), v.current = null, k.current = null;
    }, v.current = requestAnimationFrame(I);
  }, [n, l, u]), b = he(() => {
    k.current?.(), k.current = null;
  }, []), x = he(() => {
    f.current !== null && window.clearTimeout(f.current), f.current = window.setTimeout(() => {
      f.current = null, y();
    }, r0);
  }, [y]);
  K(() => {
    const N = s?.() ?? window, S = () => {
      const C = l();
      C !== c.current && (p.current = C > c.current ? 1 : -1, c.current = C), g.current === null && (g.current = requestAnimationFrame(() => {
        g.current = null, w();
      })), x();
    };
    return N.addEventListener("scroll", S, { passive: !0 }), g.current = requestAnimationFrame(() => {
      g.current = null, w();
    }), () => {
      N.removeEventListener("scroll", S), g.current !== null && cancelAnimationFrame(g.current), f.current !== null && window.clearTimeout(f.current), b();
    };
  }, [w, x, l, b, s]), K(() => {
    const N = () => {
      h.current = !0, b(), f.current !== null && window.clearTimeout(f.current);
    }, S = () => {
      h.current = !1, x();
    };
    window.addEventListener("touchstart", N, { passive: !0 }), window.addEventListener("touchend", S, { passive: !0 }), window.addEventListener("touchcancel", S, { passive: !0 });
    const C = () => b();
    return window.addEventListener("wheel", C, { passive: !0 }), () => {
      window.removeEventListener("touchstart", N), window.removeEventListener("touchend", S), window.removeEventListener("touchcancel", S), window.removeEventListener("wheel", C);
    };
  }, [b, x]);
  const A = $(null);
  K(() => {
    const N = n.current?.root() ?? null, S = N !== A.current;
    if (A.current = N, S && N && w(), !N) return;
    let C = null, B = null;
    const Z = (L) => {
      const I = L.touches[0];
      I && (C = { x: I.clientX, y: I.clientY }, B = null);
    }, T = (L) => {
      if (!C || B) return;
      const I = L.touches[0];
      if (!I) return;
      const U = Math.abs(I.clientX - C.x), E = Math.abs(I.clientY - C.y);
      U < xr && E < xr || (B = E > U ? "v" : "h");
    }, V = (L) => {
      const I = C;
      C = null;
      const U = B;
      if (B = null, !I || U !== "h") return;
      const E = L.changedTouches[0];
      if (!E) return;
      const D = E.clientX - I.x, X = Math.abs(E.clientY - I.y);
      if (Math.abs(D) < s0 || Math.abs(D) <= i0 * X) return;
      const ne = D > 0 ? 1 : -1;
      n.current?.isFolded() ? r?.(ne) : a?.(ne);
    };
    return N.addEventListener("touchstart", Z, { passive: !0 }), N.addEventListener("touchmove", T, { passive: !0 }), N.addEventListener("touchend", V, { passive: !0 }), () => {
      N.removeEventListener("touchstart", Z), N.removeEventListener("touchmove", T), N.removeEventListener("touchend", V);
    };
  });
  const M = he((N) => {
    if (Nr()) {
      u(N), w();
      return;
    }
    b();
    const S = yr("--mds-motion-duration-lg", 360), C = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", B = l(), Z = performance.now(), T = (V) => {
      const L = Math.min(1, (V - Z) / S), I = wr(C, L);
      u(B + (N - B) * I), L < 1 ? v.current = requestAnimationFrame(T) : k.current = null;
    };
    k.current = () => {
      v.current !== null && cancelAnimationFrame(v.current), v.current = null, k.current = null;
    }, v.current = requestAnimationFrame(T);
  }, [l, u, b, w]), H = he(() => {
    const N = d0(n);
    N !== null && M(N);
  }, [n, M]), P = he((N, S = "auto") => {
    const C = c0(n, N);
    if (C !== null) {
      if (S === "animated") {
        M(C);
        return;
      }
      b(), u(C), w();
    }
  }, [n, u, w, b, M]);
  return { isWeek: i, toggle: H, scrollTo: P };
}
function bt({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: s,
  disabled: i = !1,
  emphasis: o = "primary",
  describedBy: l,
  caption: u,
  onRetry: p,
  leadingContent: c,
  leading: h = !0,
  trailing: f,
  className: g,
  id: v,
  style: k,
  ref: w,
  ...y
}) {
  const b = fs(), x = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, A = ["mds-action-bar", h ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: w,
      id: v,
      style: { ...x, ...k },
      className: A,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        c ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: c }) : null,
        u ? p ? /* @__PURE__ */ t(Be, { variant: "text", onPress: p, className: "mds-action-bar-secondary", children: u }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: u })
        ) : null,
        /* @__PURE__ */ t(
          Be,
          {
            variant: o === "secondary" ? "secondary" : "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: s,
            disabled: i,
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
const $2 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function nr({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  let c = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), c = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "segmented-control",
      ...p,
      children: c.map((h) => /* @__PURE__ */ t(
        m0,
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
function m0({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      "data-ds-check": "segmented-control",
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const j2 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Es = ["day", "week", "month"];
function u0({
  value: e,
  items: n = Es,
  max: a,
  weekStart: r = 0,
  today: s,
  hideJump: i = !1,
  weekArrows: o,
  trailing: l,
  placement: u = "inline",
  cardTitle: p,
  cardSubtitle: c,
  onChange: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...w
}) {
  const [y, b] = R(!1), x = na(e, r), A = Xe(() => {
    if (s !== void 0) {
      const T = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (T) return { year: +T[1], month: +T[2], day: +T[3] };
    }
    return fn();
  }, [s]), M = js(x, r, A), H = oa(x, r, 1), P = ht(a), N = (() => {
    if (!o || P === void 0) return !1;
    const T = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.from);
    return T ? _e({ year: Number.parseInt(T[1] ?? "0", 10), month: Number.parseInt(T[2] ?? "0", 10), day: Number.parseInt(T[3] ?? "0", 10) }) + 7 > _e(P) : !1;
  })(), S = o ? N : P !== void 0 && _e(Dn(H)) > _e(P), C = x.size === "day" || x.size === "week" || x.size === "month" ? Uc(x.size, r, A) : void 0, B = u === "inline" && !i && C !== void 0 && !Yc(x, C), Z = ["mds-period-switcher", u === "card" ? "mds-period-switcher--card" : "", f].filter(Boolean).join(" ");
  return u === "card" ? /* @__PURE__ */ m("div", { ref: k, id: g, style: v, className: Z, "data-size": x.size, "data-ds-check": "period-switcher", ...w, children: [
    /* @__PURE__ */ m("div", { className: "mds-period-card-head", children: [
      p !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-title mds-type-title-card mds-truncate", children: p }, p) : null,
      c !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-sub mds-type-label mds-truncate", children: fe({ text: c }) }, c) : null
    ] }),
    /* @__PURE__ */ t(
      $e,
      {
        label: d(o ? "period.srWeekPrev" : vn(x.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : h?.(oa(x, r, -1));
        },
        children: /* @__PURE__ */ t(zt, {})
      }
    ),
    /* @__PURE__ */ t(
      $e,
      {
        label: d(o ? "period.srWeekNext" : vn(x.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : h?.(H);
        },
        disabled: S,
        children: /* @__PURE__ */ t(lt, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M.spoken })
  ] }) : /* @__PURE__ */ m("div", { ref: k, id: g, style: v, className: Z, "data-size": x.size, "data-ds-check": "period-switcher", ...w, children: [
    /* @__PURE__ */ t(
      $e,
      {
        label: d(o ? "period.srWeekPrev" : vn(x.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : h?.(oa(x, r, -1));
        },
        children: /* @__PURE__ */ t(zt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(p0, { text: M.text }) : /* @__PURE__ */ t(
      h0,
      {
        name: d("period.srName", { spoken: M.spoken }),
        text: M.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      $e,
      {
        label: d(o ? "period.srWeekNext" : vn(x.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : h?.(H);
        },
        disabled: S,
        children: /* @__PURE__ */ t(lt, { size: 24 })
      }
    ),
    B && C ? /* @__PURE__ */ t(
      Be,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => h?.(C),
        children: d(k0(x.size))
      }
    ) : null,
    l,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M.spoken }),
    y && n.length > 1 ? /* @__PURE__ */ t(
      f0,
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
function h0({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("button", { type: "button", className: i, "aria-label": e, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: fe({ text: n }) }, n),
    /* @__PURE__ */ t(kt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function p0({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: fe({ text: e }) }, e) });
}
function f0({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, o] = R(!1), l = Es.filter((u) => n.includes(u)).map((u) => ({
    value: u,
    label: d(b0(u))
  }));
  return /* @__PURE__ */ m(je, { label: d("period.sheetTitle"), onDismiss: s, children: [
    l.length > 1 ? /* @__PURE__ */ t(
      nr,
      {
        label: d("period.sizeGroup"),
        leading: l,
        value: e.size === "custom" ? "" : e.size,
        onChange: (u) => {
          r(na({ size: u, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(g0, { armed: i, onArm: () => o(!0) }) : null,
    i ? /* @__PURE__ */ t(bt, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function g0({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = ee({ onPress: n }), s = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: s, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function b0(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function vn(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function k0(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Z2 = [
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
function Vs({ label: e, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [o, l] = R(() => {
    const p = ht(n) ?? fn();
    return { size: "month", start: `01/${String(p.month).padStart(2, "0")}/${p.year}` };
  }), u = o.start.slice(3);
  return /* @__PURE__ */ m(je, { label: e, onDismiss: i, children: [
    /* @__PURE__ */ t(u0, { items: ["month"], value: o, onChange: l }),
    /* @__PURE__ */ t(
      Rs,
      {
        className: "mds-date-sheet-grid",
        month: u,
        mode: "single",
        weekStart: 0,
        value: v0(n, u) ? n : void 0,
        min: a,
        max: r,
        onChange: (p) => typeof p == "string" && s?.(p)
      },
      u
    )
  ] });
}
function v0(e, n) {
  const a = ht(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function R2({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: o = !1,
  state: l = "idle",
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const [g, v] = R(!1), k = [
    "mds-date-field",
    o ? "mds-date-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), w = n !== void 0 ? js({ size: "day", start: n }, 0).spoken : void 0, y = w !== void 0 ? d("datePicker.srName", { label: e, date: w }) : e;
  return /* @__PURE__ */ m("span", { ref: h, id: p, style: c, className: k, "data-ds-check": "date-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      x0,
      {
        name: y,
        text: n,
        disabled: o,
        error: l === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: d("dateQuick.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Vs,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (b) => {
          s?.(b), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function x0({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: o,
  onClearValue: l
}) {
  const { isPressed: u, pressProps: p } = ee({ onPress: s, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    u ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: a,
        ...p,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: fe({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(un, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && i ? /* @__PURE__ */ t($e, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
const E2 = [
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
function la(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function V2({
  label: e,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const [g, v] = R(!1), k = a.some((x) => x.value === n), w = n !== void 0 && !k ? n : void 0, y = (x) => {
    const A = la(x), M = la(r), H = la(s);
    return !!(Number.isFinite(A) && Number.isFinite(M) && A < M || Number.isFinite(A) && Number.isFinite(H) && A > H);
  }, b = [
    "mds-date-quick",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: h,
      id: p,
      style: c,
      className: b,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...f,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-date-quick-row", children: [
          a.map((x) => /* @__PURE__ */ t(
            y0,
            {
              item: x,
              selected: x.value === n,
              disabled: o || y(x.value),
              onChange: i
            },
            x.value
          )),
          /* @__PURE__ */ t(
            w0,
            {
              customDate: w,
              disabled: o,
              onChange: i,
              onOpenSheet: () => v(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        g ? /* @__PURE__ */ t(
          Vs,
          {
            label: d("dateQuick.other"),
            value: w,
            min: r,
            max: s,
            onChange: (x) => {
              i?.(x), v(!1);
            },
            onDismiss: () => v(!1)
          }
        ) : null
      ]
    }
  );
}
function y0({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: () => r?.(e.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": d("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        n ? /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function w0({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = e !== void 0, { isPressed: i, pressProps: o } = ee({
    onPress: () => s ? a?.(e) : r(),
    disabled: n
  }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    s ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": s,
      "aria-label": s ? e : d("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: s ? /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: fe({ text: e }) })
      ] }) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t(un, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const I2 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function N0(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Is(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${N0(r)}`;
  return {
    text: `${o} ${d(s ? "time.am" : "time.pm")}`,
    spoken: `${o} ${d(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Ar = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function D2({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const [g, v] = R(!1), k = n !== void 0 ? Is(n) : void 0, w = [
    "mds-time-field",
    o ? "mds-time-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { ref: h, id: p, style: c, className: w, "data-ds-check": "time-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      A0,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: l === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    g ? /* @__PURE__ */ t(
      M0,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (y) => {
          i?.(y), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function A0({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: u } = ee({ onPress: s, disabled: a }), p = n ? d("timePicker.srName", { label: e, time: n.spoken }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": p,
        disabled: a,
        "data-ds-exempt": "",
        ...u,
        children: [
          n ? (
            /* ع4: العزل للأرقام وحدها (bdi dir="ltr" عبر IsolatedText) — الحرف
              ص/م خارجه في سياق RTL فيقع على يسار الرقم؛ عزل السطر كله بـltr
                كان يقلب الصيغة «ص 4:00». */
            /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: fe({ text: n.text }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(Qn, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ t($e, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function M0({
  label: e,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, u] = R(n), [p, c] = R(n !== void 0 && n >= 720 ? "pm" : "am"), h = l !== void 0 ? Is(l) : void 0, f = p === "am", g = S0(a), v = (b) => (r === void 0 || b >= r) && (s === void 0 || b <= s), k = (b) => g.some((x) => v(da(b, x, f))), w = (b) => Ar.some((x) => v(da(x, b, f))), y = () => {
    l !== void 0 && i(l);
  };
  return /* @__PURE__ */ m(je, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: h ? fe({ text: h.text }) : d("money.missing") }) }),
    /* @__PURE__ */ t(
      nr,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: p,
        onChange: (b) => {
          if (c(b === "pm" ? "pm" : "am"), l === void 0) return;
          const x = Math.floor(l / 60), A = x % 12 === 0 ? 12 : x % 12, M = b === "pm" ? 12 : 0, H = A % 12 + M;
          u(H * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      Mr,
      {
        title: d("time.hour"),
        options: Ar.map((b) => ({
          value: String(b),
          label: String(b),
          disabled: !k(b)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (b) => {
          const x = Number.parseInt(b, 10), A = l === void 0 ? 0 : l % 60;
          u(da(x, A, f));
        }
      }
    ),
    /* @__PURE__ */ t(
      Mr,
      {
        title: d("time.minutes"),
        options: g.map((b) => ({
          value: String(b),
          label: b < 10 ? `0${b}` : String(b),
          disabled: !w(b)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (b) => {
          const x = Number.parseInt(b, 10), A = l === void 0 ? 12 : Math.floor(l / 60);
          u(A * 60 + x);
        }
      }
    ),
    /* @__PURE__ */ t(bt, { label: d("timePicker.apply"), onPress: y, disabled: l === void 0, leading: !0 })
  ] });
}
function da(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function S0(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Mr({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ m("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ t(
      C0,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function C0({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: () => a(e.value), disabled: e.disabled }), i = [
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
      className: i,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const F2 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function P0(e) {
  return e === 1 ? d("duration.hourOne") : e === 2 ? d("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function H0(e) {
  return e === 1 ? d("duration.minuteOne") : e === 2 ? d("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function $a(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(P0(a)), r === 30 && a > 0 ? s.push(d("duration.half")) : r > 0 && s.push(`${a > 0 ? d("duration.and") : ""}${H0(r)}`), s.join(" ");
}
const B0 = [15, 30, 45, 60, 90, 120, 180, 240];
function _2({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: o = !1,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const [f, g] = R(!1), v = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { ref: c, id: u, style: p, className: v, "data-ds-check": "duration-picker", ...h, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      T0,
      {
        label: e,
        text: n !== void 0 ? $a(n) : void 0,
        disabled: o,
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ t(
      L0,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (k) => {
          i?.(k), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function T0({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: o, pressProps: l } = ee({ onPress: r, disabled: a }), u = n ? d("durationPicker.srName", { label: e, duration: n }) : e, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ t($e, { label: d("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function L0({
  label: e,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, u] = R(n), p = l !== void 0 ? $a(l) : void 0;
  return /* @__PURE__ */ m(je, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: p ?? d("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: B0.map((c) => /* @__PURE__ */ t(
      $0,
      {
        label: $a(c),
        selected: l === c,
        onChange: () => u(c)
      },
      c
    )) }),
    /* @__PURE__ */ m("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ t(
        Ts,
        {
          label: d("duration.other"),
          value: l,
          min: a,
          max: r,
          step: s,
          onChange: (c) => u(Math.min(Math.max(c, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: p ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: p ?? "" })
    ] }),
    /* @__PURE__ */ t(
      bt,
      {
        label: d("durationPicker.apply"),
        onPress: () => l !== void 0 && i(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function $0({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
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
      className: i,
      "aria-checked": n,
      "aria-label": e,
      "data-ds-exempt": "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const O2 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function ar({
  label: e,
  icon: n,
  trailing: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-empty-state", r].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...l,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-empty-state-mark mds-mark-circle", "aria-hidden": "true", "data-ds-check": "empty-mark", children: n }) : null,
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        a ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: a }) : null
      ]
    }
  );
}
const q2 = ["default", "withIcon", "withAction"], j0 = {
  done: jo,
  waiting: Ro
};
function Z0(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Oe({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: s,
  children: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = s === "done" || s === "waiting" ? j0[s] : null, [f, g] = R(
    r ? "loading" : "loaded"
  ), [v, k] = R(r);
  v !== r && (k(r), g(r ? "loading" : "loaded"));
  const w = !!r && f !== "failed", y = i ? void 0 : a ? Z0(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { ref: p, id: l, style: u, className: b, "aria-hidden": "true", "data-ds-check": "entity-mark", ...c, children: [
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
    ) : i ?? (y ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: y }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const z2 = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function R0(e, n) {
  if (n) return He.landed.reduced.hold + He.landed.reduced.fade;
  const a = He.landed[e];
  return a.hold + a.fade;
}
function E0(e, n, a) {
  const [r, s] = R(!1);
  K(() => {
    if (typeof window.matchMedia != "function") return;
    const o = window.matchMedia("(prefers-reduced-motion: reduce)"), l = () => s(Jn());
    return l(), o.addEventListener("change", l), () => o.removeEventListener("change", l);
  }, []);
  const i = $(() => {
  });
  K(() => {
    i.current = a;
  }, [a]), K(() => {
    if (!e) return;
    const o = R0(n, r), l = window.setTimeout(() => i.current(), o);
    return () => window.clearTimeout(l);
  }, [e, n, r]);
}
function vt(e, n) {
  E0(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
}
function pt(e) {
  const n = {};
  return e.id && (n["data-flip-key"] = e.id), e.landed !== void 0 && e.landed !== !1 && (n["data-ds-landed"] = e.landed), e.presence !== void 0 && e.presence !== "present" && (n["data-ds-presence"] = e.presence), n;
}
function jt(e) {
  return (n) => {
    n.target === n.currentTarget && (n.animationName === "mds-presence-enter" || n.animationName === "mds-presence-leave") && e?.();
  };
}
function Sr(e) {
  return e != null && typeof e != "string";
}
function Cr(e) {
  if (e == null || typeof e != "object" || !("props" in e)) return !1;
  const n = e.props;
  return n ? "onPress" in n || "onClick" in n : !1;
}
function wt({
  leading: e,
  tone: n,
  label: a,
  labelEnd: r,
  caption: s,
  value: i,
  highlight: o,
  trailing: l,
  selected: u = !1,
  danger: p = !1,
  layout: c = "wrap",
  onPress: h,
  landed: f = !1,
  onLandedEnd: g,
  presence: v,
  onPresenceEnd: k,
  disabled: w = !1,
  className: y,
  id: b,
  style: x,
  ref: A,
  ...M
}) {
  const { isPressed: H, pressProps: P } = ee({ onPress: () => h?.(), disabled: w }), N = h !== void 0, S = l != null && typeof l == "object" && (Array.isArray(l) ? l.some(Cr) : Cr(l));
  vt(f, g);
  const C = [
    "mds-object-row",
    Sr(e) ? "mds-object-row--icon" : "",
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof e == "string" ? "mds-object-row--mark" : "",
    H ? "mds-object-row--pressed" : "",
    f ? "mds-object-row--landed" : "",
    u ? "mds-object-row--current" : "",
    w ? "mds-object-row--disabled" : "",
    N ? "" : "mds-object-row--passive",
    c === "share" ? "mds-object-row--share" : "",
    /* ع5 (COMPONENTS-AUDIT-20261225): الصف التدميري — العنوان
       بلون problem-fg (نُقل من قواعد المحاكاة الجانبية). */
    p ? "mds-object-row--danger" : "",
    y
  ].filter(Boolean).join(" "), B = N && !S ? "button" : "div", Z = /* @__PURE__ */ m(J, { children: [
    e === void 0 || e === !1 ? null : Sr(e) ? (
      /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
         icon 20 in text-secondary — no 44 mark box, a row-plain height. */
      /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
    ) : (
      /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
         string leading = the letter) — an operational row never grows
         an EntityMark from its label by default. */
      /* @__PURE__ */ t(
        Oe,
        {
          size: "md",
          tone: n,
          value: typeof e == "string" ? e : void 0
        }
      )
    ),
    /* @__PURE__ */ m("span", { className: "mds-object-row-text", children: [
      r === void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && o && a.includes(o) ? a.split(o).flatMap((L, I, U) => [
        L,
        I < U.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: o }, I) : null
      ]) : a }) : (
        /* البندان 215 و216: الاسم يُقص بـ«…» ونهايته (الكمية
           «× 150») تبقى ظاهرة على السطر نفسه. النهاية داخل
           نص العنوان نفسه (بفاصل مسافة مرئي) فيسمعها قارئ
           الشاشة معه مرة واحدة. */
        /* @__PURE__ */ m("span", { className: "mds-object-row-title mds-object-row-title--with-end mds-type-body-strong", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title-main", children: typeof a == "string" && o && a.includes(o) ? a.split(o).flatMap((L, I, U) => [
            L,
            I < U.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: o }, I) : null
          ]) : a }),
          /* @__PURE__ */ m("span", { className: "mds-object-row-title-end", "aria-hidden": "true", children: [
            " ",
            r
          ] })
        ] })
      ),
      s ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof s == "string" ? fe({ text: s }) : s }) : null
    ] })
  ] }), T = /* @__PURE__ */ m(J, { children: [
    i !== void 0 ? /* @__PURE__ */ t(
      "span",
      {
        className: [
          "mds-object-row-value",
          "mds-type-amount-row",
          /* القرار 21 (#51): «والمجموع بلونه» — a plain
           * rides the same accent as the label's word. */
          o && typeof i == "string" ? "mds-object-row-value--hl" : ""
        ].filter(Boolean).join(" "),
        children: typeof i == "string" ? (
          /* ع4: أرقام القيمة وحدها في العزل المشترك (IsolatedText) والحرف
              ص/م أو الكلمة العربية خارجه — عزل السطر كله بـbdi ltr كان
              يقلب «11:00 ص» إلى «ص 11:00» ويعكس ترتيب أي قيمة تحمل
              كلمة عربية. */
          fe({ text: i })
        ) : (
          /* A Money node renders itself (its own LTR isolation, sign,
             unit and hidden-amounts behaviour) — never re-wrapped. */
          i
        )
      }
    ) : null,
    l ? (
      /* conf97 ب1-1: مصفوفة trailing — كل عنصر في span مستقل
       *  داخل span العمود (.mds-object-row-end بalign-items:
       *  flex-end) فتصفّ حواف كل العناصر على خط واحد من
       *  جهة نهاية الصف (المبلغ والشارة وزر «دفعت» في
       *  مواعيد الدفع). الرسم القديم كان يلفّ المصفوفة
       *  كلها داخل .mds-object-row-time واحد — بلوك نص،
       *  سطوره منسّقة لجهة بداية السطر فتفاوتت البدايات.
       *  السلسلة الواحدة تبقى كما كانت تمامًا. */
      Array.isArray(l) ? l.filter((L) => L != null && L !== !1).map((L, I) => /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof L == "string" ? fe({ text: L }) : L }, I)) : /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof l == "string" ? fe({ text: l }) : l })
    ) : null
  ] }), V = S && N ? /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: (
        /* 204: منطقة الصف تحمل شكل ضغطها الخاص — صنف الضغط على الزر
            نفسه فيرى الفاحص تغير أسلوبه المحسوب (خلفية surface-pressed
            فوق رسم الجذر نفسه فلا يتغير الشكل المرئي). */
        "mds-object-row-area" + (H ? " mds-object-row-area--pressed" : "")
      ),
      disabled: w,
      ...P,
      children: Z
    }
  ) : /* @__PURE__ */ t(J, { children: Z });
  return /* @__PURE__ */ m(
    B,
    {
      ref: A,
      id: b,
      style: x,
      type: B === "button" ? "button" : void 0,
      className: C,
      disabled: B === "button" ? w : void 0,
      ...N && !S ? P : {},
      "aria-current": u ? "true" : void 0,
      "data-ds-check": "object-row",
      "data-ds-row": "",
      ...pt({ id: b, landed: f, presence: v }),
      onAnimationEnd: jt(k),
      ...M,
      children: [
        V,
        i !== void 0 || l ? /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: T }) : null
      ]
    }
  );
}
const W2 = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function re({
  variant: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      "data-ds-check": "skeleton",
      ...i
    }
  );
}
const U2 = ["body", "caption", "hero", "mark"], V0 = [0, 1, 2];
function Y2({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const [g, v] = R(!1), k = [
    "mds-party-field",
    o ? "mds-party-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), w = n !== void 0 ? d("party.srName", { label: e, name: n.label }) : d("party.srNone", { label: e });
  return /* @__PURE__ */ m("span", { ref: h, id: p, style: c, className: k, "data-ds-check": "party-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      I0,
      {
        name: w,
        party: n,
        disabled: o,
        error: l === "error",
        onOpen: () => v(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    g ? /* @__PURE__ */ t(
      D0,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (y) => {
          i?.(y), v(!1);
        },
        onDismiss: () => v(!1)
      }
    ) : null
  ] });
}
function I0({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: u } = ee({ onPress: s, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": e,
        disabled: a,
        ...u,
        children: n ? /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t(Oe, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ t($e, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function D0({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: o
}) {
  const [l, u] = R(""), p = $(null);
  K(() => {
    p.current?.querySelector("input")?.focus();
  }, []);
  const c = l.trim().toLowerCase(), h = c ? a.filter((k) => k.label.toLowerCase().includes(c)) : a, f = c && a.some((k) => k.label.trim().toLowerCase() === c), g = l.trim(), v = g !== "" && !f;
  return /* @__PURE__ */ t(je, { label: e, onDismiss: o, children: /* @__PURE__ */ m("div", { ref: p, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Cs,
      {
        label: e,
        placeholder: d("search.in", { area: e }),
        value: l,
        onChange: u
      }
    ),
    s ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: V0.map((k) => /* @__PURE__ */ m("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(re, { variant: "mark" }),
      /* @__PURE__ */ m("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] })
    ] }, k)) }) : h.length === 0 && !v ? a.length === 0 ? /* @__PURE__ */ t(ar, { label: d("party.empty") }) : null : /* @__PURE__ */ m("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      v ? /* @__PURE__ */ t(
        _0,
        {
          name: g,
          role: r,
          onPick: () => i({ value: g, label: g })
        }
      ) : null,
      h.map((k) => /* @__PURE__ */ t(
        F0,
        {
          party: k,
          selected: n?.value === k.value,
          onPick: () => i(k)
        },
        k.value
      ))
    ] })
  ] }) });
}
function F0({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    wt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(Ne, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(We, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function _0({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", l = d("party.add", { name: e, role: d(o) }), u = d("party.srAdd", { name: e, role: d(o) });
  return /* @__PURE__ */ m(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: i,
      "aria-label": u,
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(In, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const G2 = [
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
function X2({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: o = "idle",
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const [f, g] = R(!1), v = [
    "mds-fund-picker",
    i ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: c, id: u, style: p, className: v, "data-count": n.length, "data-ds-check": "fund-picker", ...h, children: [
    n.length === 1 ? /* @__PURE__ */ t(O0, { fund: n[0], direction: r, disabled: i, onOpen: () => g(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      q0,
      {
        label: e,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ t(J, { children: /* @__PURE__ */ t(
      W0,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: i,
        onOpen: () => g(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    f ? /* @__PURE__ */ t(
      U0,
      {
        label: e,
        items: n,
        value: a,
        onPick: (k) => {
          s?.(k), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function O0({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("button", { type: "button", className: o, disabled: a, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function q0({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = ze();
  return /* @__PURE__ */ m("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      "div",
      {
        className: n.length === 2 ? "mds-fund-chips mds-fund-chips--pair" : "mds-fund-chips",
        role: "radiogroup",
        "aria-label": e,
        children: n.map((o) => /* @__PURE__ */ t(
          z0,
          {
            fund: o,
            selected: o.value === a,
            hidden: i,
            disabled: r,
            onChange: () => s?.(o.value)
          },
          o.value
        ))
      }
    )
  ] });
}
function z0({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: o } = ee({ onPress: s, disabled: r || e.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let u = e.label;
  if (e.balance !== void 0) {
    const p = Ie(e.balance, { hidden: a, texts: we() });
    u = d("fund.srChip", { name: u, balance: p.aria });
  }
  return e.disabled && (u = d("fund.srChipDisabled", { name: u })), /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": u,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        e.leading !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ m("span", { className: "mds-fund-chip-stack", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
          e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(Ne, { value: e.balance }) }) : null
        ] })
      ]
    }
  );
}
function W0({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: o, "aria-label": e, disabled: a, ...i, children: n ? /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function U0({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ t(je, { label: e, onDismiss: s, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((i) => {
    const o = i.disabled;
    return /* @__PURE__ */ t(
      wt,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ t(Ne, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ t(We, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const K2 = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function aa({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  dismissLabel: s,
  onPress: i,
  onDismiss: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const f = $(null);
  return K(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...h,
      children: /* @__PURE__ */ m(
        je,
        {
          label: e,
          header: null,
          onDismiss: o,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ m("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(Kn, {}) }) : null,
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ m("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                Be,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: o,
                  children: s ?? d("button.back")
                }
              ),
              /* @__PURE__ */ t(
                Be,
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
const Q2 = [
  "default",
  "focused",
  "pressed"
], Y0 = {
  done: Ga,
  waiting: ks,
  problem: cn,
  info: No,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: Mo
}, G0 = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Le({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  children: l,
  ...u
}) {
  const p = Y0[e], c = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  let h, f;
  if (n === void 0 && l !== null && l !== void 0) {
    const k = [];
    let w;
    ms.forEach(l, (y) => {
      if (typeof y == "string" || typeof y == "number") {
        const b = String(y).trim();
        b && k.push(b);
      } else w === void 0 && Gn(y) && (w = y);
    }), k.length && (h = k.join(" "), f = w);
  }
  const g = n ?? h ?? d(G0[e]);
  return /* @__PURE__ */ t("span", { ref: o, id: s, style: i, className: c, "data-ds-check": "status-badge", ...u, children: /* @__PURE__ */ m("span", { className: "mds-status-badge-content", children: [
    a !== void 0 ? a : f !== void 0 ? f : p ? /* @__PURE__ */ t(p, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: g })
  ] }, e) });
}
const J2 = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], X0 = 5 * 1024 * 1024, ca = "image/jpeg,image/png,image/webp", K0 = ["image/jpeg", "image/png", "image/webp"], Pr = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function ef({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: s,
  disabled: i = !1,
  state: o = "idle",
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const [f, g] = R([]), [v, k] = R(void 0), [w, y] = R(void 0), [b, x] = R(void 0), A = $(null), M = $(null), H = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), P = $(""), [N, S] = R(""), C = (T) => {
    if (!T || T.length === 0) return;
    const V = [], L = [];
    for (const I of Array.from(T)) {
      if (I.size > X0) {
        V.includes("photo.tooBig") || V.push("photo.tooBig");
        continue;
      }
      if (!K0.includes(I.type)) {
        V.includes("photo.badType") || V.push("photo.badType");
        continue;
      }
      if (!r && n.length + L.length >= a) {
        V.includes("photo.tooMany") || V.push("photo.tooMany");
        continue;
      }
      L.push({ value: `${I.name}-${I.size}`, url: URL.createObjectURL(I), state: "uploading" });
    }
    L.length > 0 ? (g(V.filter((I) => I !== "photo.tooMany" || L.length === 0)), P.current = d("photo.srUploading"), S(P.current), s?.(r ? [L[0]] : [...n, ...L]), V.length > 0 && g(V)) : g(V);
  }, B = (T, V) => {
    const L = n.findIndex((E) => E.value === T), I = L + V;
    if (L < 0 || I < 0 || I >= n.length) return n;
    const U = [...n];
    return [U[L], U[I]] = [U[I], U[L]], U;
  }, Z = n.find((T) => T.value === v);
  if (r) {
    const T = n[0], V = T && T.state !== "uploading" && T.state !== "failed";
    return /* @__PURE__ */ m("div", { ref: c, id: u, style: p, className: H, ...h, children: [
      /* @__PURE__ */ m("div", { className: "mds-photo-single", children: [
        T ? /* @__PURE__ */ t(
          Br,
          {
            item: T,
            index: 0,
            total: 1,
            disabled: i,
            dragging: !1,
            single: !0,
            onMenu: () => k(T.value),
            onRetry: () => s?.(
              n.map((L) => L.value === T.value ? { ...L, state: "uploading" } : L)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Hr, { disabled: i, onOpen: () => A.current?.click(), single: !0 }),
        V ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          Be,
          {
            variant: "secondary",
            size: "sm",
            disabled: i,
            "data-ds-exempt": i ? void 0 : "",
            onPress: () => A.current?.click(),
            children: d("photo.changePhoto")
          }
        ) }) : T ? null : /* @__PURE__ */ m("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            Be,
            {
              variant: "secondary",
              size: "sm",
              disabled: i,
              "data-ds-exempt": i ? void 0 : "",
              onPress: () => M.current?.click(),
              children: d("photo.shootNow")
            }
          ),
          /* @__PURE__ */ t(
            Be,
            {
              variant: "secondary",
              size: "sm",
              disabled: i,
              "data-ds-exempt": i ? void 0 : "",
              onPress: () => A.current?.click(),
              children: d("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((L) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: d(Pr[L]) }, L)) }) : null,
      o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: A,
          type: "file",
          accept: ca,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: i,
          onChange: (L) => {
            C(L.target.files), L.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ t(
        "input",
        {
          ref: M,
          type: "file",
          accept: ca,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: i,
          onChange: (L) => {
            C(L.target.files), L.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ m("div", { ref: c, id: u, style: p, className: H, ...h, children: [
    /* @__PURE__ */ m("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Hr,
        {
          disabled: i,
          onOpen: () => A.current?.click()
        }
      ) : null,
      n.map((T, V) => /* @__PURE__ */ t(
        Br,
        {
          item: T,
          index: V,
          total: n.length,
          disabled: i,
          dragging: b === T.value,
          onMenu: () => k(T.value),
          onRetry: () => s?.(
            n.map((L) => L.value === T.value ? { ...L, state: "uploading" } : L)
          ),
          onDragStart: () => x(T.value),
          onDragOver: (L) => {
            if (L !== T.value) {
              const I = n.findIndex((E) => E.value === T.value), U = n.findIndex((E) => E.value === L);
              if (I >= 0 && U >= 0) {
                const E = [...n];
                [E[I], E[U]] = [E[U], E[I]], s?.(E);
              }
            }
          },
          onDragEnd: () => x(void 0)
        },
        T.value
      ))
    ] }),
    f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((T) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: d(Pr[T]) }, T)) }) : null,
    o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: A,
        type: "file",
        accept: ca,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (T) => {
          C(T.target.files), T.target.value = "";
        }
      }
    ),
    Z ? /* @__PURE__ */ t(je, { label: e, onDismiss: () => k(void 0), children: /* @__PURE__ */ m("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      ma(Z, n) > 0 ? /* @__PURE__ */ t(xn, { label: d("photo.makeCover"), onPress: () => {
        s?.([Z, ...n.filter((T) => T.value !== Z.value)]), k(void 0);
      } }) : null,
      ma(Z, n) > 0 ? /* @__PURE__ */ t(xn, { label: d("photo.moveEarlier"), onPress: () => {
        s?.(B(Z.value, -1)), k(void 0);
      } }) : null,
      ma(Z, n) < n.length - 1 ? /* @__PURE__ */ t(xn, { label: d("photo.moveLater"), onPress: () => {
        s?.(B(Z.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ t(xn, { label: d("photo.delete"), danger: !0, onPress: () => {
        y(Z.value), k(void 0);
      } })
    ] }) }) : null,
    w ? /* @__PURE__ */ t(
      aa,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          s?.(n.filter((T) => T.value !== w)), y(void 0);
        },
        onDismiss: () => y(void 0)
      }
    ) : null
  ] });
}
function ma(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Hr({ disabled: e, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: s } = ee({ onPress: n, disabled: e }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": d("photo.add"),
      disabled: e,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...s,
      children: [
        /* @__PURE__ */ t(Qa, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function Br({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  single: i,
  onMenu: o,
  onRetry: l,
  onDragStart: u,
  onDragOver: p,
  onDragEnd: c
}) {
  const h = n === 0 && !i, f = e.state === "uploading", g = e.state === "failed", v = i ? d("photo.srSingle") : h ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = ee({
    onPress: () => {
    },
    onLongPress: i ? void 0 : u,
    disabled: r || f
  }), w = [
    "mds-photo-tile",
    i ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    f ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return K(() => {
    if (g) {
      const y = document.createElement("span");
      y.className = "mds-visually-hidden", y.setAttribute("role", "alert"), y.textContent = d("photo.srFailed"), document.body.appendChild(y);
      const b = window.setTimeout(() => y.remove(), 100);
      return () => {
        window.clearTimeout(b), y.remove();
      };
    }
  }, [g]), /* @__PURE__ */ m(
    "div",
    {
      className: w,
      role: i ? void 0 : "listitem",
      "aria-label": g ? d("photo.srTileFailed", { name: v }) : v,
      onPointerOver: !i && s ? (y) => {
        const b = y.currentTarget.dataset.photo;
        b && p(b);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...s ? {} : k, onPointerUp: s ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Le, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !f && !g && !i ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t($e, { label: d("photo.more"), onPress: o, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ka, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t($e, { label: d("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Xa, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function xn({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const tf = [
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
], Tr = 60, Q0 = 50, J0 = 10, e1 = [0.4, 0.7, 1, 0.6, 0.35];
function yn({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  presentation: o = "bar",
  recording: l,
  capture: u,
  transcript: p,
  onRecordingChange: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const [w, y] = R("off"), [b, x] = R(!1), [A, M] = R(0), [H, P] = R(!0), [N, S] = R(void 0), [C, B] = R(""), Z = $(null), T = $(null), V = $(null), L = $(null), I = $(!1), U = l === !0 && !b, E = w !== "off" || U, D = w === "live" || U && u === !0, X = (p ?? "").trim(), ne = [
    "mds-voice-input",
    r ? "mds-voice-input--disabled" : "",
    o === "inline" ? "mds-voice-input--inline" : "",
    E ? "mds-voice-input--recording" : "",
    h
  ].filter(Boolean).join(" ");
  K(() => {
    if (l === !0)
      return () => {
        x(!1);
      };
  }, [l]), K(() => {
    if (!E) return;
    const F = window.setTimeout(() => M(0), 0);
    return () => window.clearTimeout(F);
  }, [E]);
  const q = $(!1);
  K(() => {
    const F = E && !q.current, Q = !E && q.current;
    q.current = E, F ? (I.current = !1, c?.(!0), D || requestAnimationFrame(() => T.current?.focus())) : Q && !I.current && c?.(!1, "cancelled");
  }, [E]);
  const ie = $(!1);
  K(() => {
    const F = D && !ie.current;
    ie.current = D, F && (c?.(!0, "started"), requestAnimationFrame(() => V.current?.focus()));
  }, [D]);
  const pe = $(!1);
  K(() => {
    pe.current || (pe.current = !0, E || c?.(!1));
  }, []), K(() => {
    if (!D) return;
    const F = window.setInterval(() => {
      M((Q) => Math.min(Q + 1, Tr));
    }, 1e3);
    return () => window.clearInterval(F);
  }, [D]);
  const ue = () => {
    const F = e ?? "";
    return F === "" ? X : `${F} ${X}`;
  }, oe = (F = !1) => {
    if (y("off"), x(!0), M(0), F && S(d("voice.endedAtMinute")), X === "")
      P(!1);
    else {
      const Q = ue();
      a?.(Q), P(!0), B(d("voice.reviewAnnouncement").replace("{text}", Q)), o === "bar" && requestAnimationFrame(() => L.current?.focus());
    }
    I.current = !0, c?.(!1, "ended");
  };
  K(() => {
    if (D) {
      if (A >= Tr) {
        const F = window.setTimeout(() => oe(!0), 0);
        return () => window.clearTimeout(F);
      }
      if (A >= J0 && X === "") {
        const F = window.setTimeout(() => {
          y("off"), x(!0), M(0), P(!1), I.current = !0, c?.(!1, "ended");
        }, 0);
        return () => window.clearTimeout(F);
      }
    }
  }, [A, D, X]);
  const be = $(!1);
  K(() => {
    const F = r && !be.current;
    if (be.current = r, !F || !D || U) return;
    const Q = window.setTimeout(() => {
      y("off"), x(!0), M(0), I.current = !0, c?.(!1, "cancelled");
    }, 0);
    return () => window.clearTimeout(Q);
  }, [r, D]);
  const Te = () => {
    y("off"), x(!0), M(0), I.current = !0, c?.(!1, "cancelled");
  }, Ae = () => {
    P(!0), S(void 0), B(""), y("live");
  }, Ze = `${Math.floor(A / 60)}:${String(A % 60).padStart(2, "0")}`, ge = A >= Q0, O = X !== "" ? p : d("voice.recordingWord"), xe = d(D ? "voice.recording" : "voice.moment"), me = D ? d("voice.started") : E ? "" : C, le = (F) => /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t(
      $e,
      {
        ref: T,
        label: d("voice.cancel"),
        onPress: Te,
        disabled: r,
        className: "mds-voice-cancel",
        children: /* @__PURE__ */ t(Ut, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("div", { className: F ? "mds-voice-inline" : "mds-voice-bar-body", role: "status", "aria-label": xe, children: D ? /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: e1.map((Q, ce) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": Q }, ce)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: O }),
      /* @__PURE__ */ m(
        "span",
        {
          className: ge ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption",
          "aria-hidden": "true",
          children: [
            Ze,
            ge ? ` ${d("voice.tenLeft")}` : ""
          ]
        }
      )
    ] }) : /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: d("voice.moment") }) }),
    D ? /* @__PURE__ */ t(
      $e,
      {
        ref: V,
        label: d("voice.stop"),
        onPress: () => oe(!1),
        disabled: r,
        className: "mds-voice-finish",
        children: /* @__PURE__ */ t(Ns, { size: 24 })
      }
    ) : null
  ] });
  return /* @__PURE__ */ m("div", { ref: v, id: f, style: g, className: ne, "data-ds-check": "voice-input", ...k, children: [
    E ? o === "inline" ? (
      /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
       * place — the host's box is the surface (no bar floor). */
      le(!0)
    ) : /* @__PURE__ */ t("div", { className: "mds-voice-bar", role: "status", "aria-label": xe, children: le(!1) }) : /* @__PURE__ */ m("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ t($e, { label: d("voice.start"), onPress: Ae, disabled: r || s || n === "loading", children: /* @__PURE__ */ t(ws, { size: 24 }) }) : null,
      o === "bar" && (e !== void 0 || !H || A > 0) ? /* @__PURE__ */ m("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          ta,
          {
            label: d("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: Z
          }
        ),
        /* @__PURE__ */ t(Be, { variant: "primary", ref: L, onPress: () => {
        }, disabled: e === void 0 || e === "", children: d("voice.send") })
      ] }) : null
    ] }),
    H ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    N ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: N }) : null,
    s ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    i ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.unsupported") }),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: me })
  ] });
}
const nf = [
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
], Lr = j("quality.slide-confirm-ratio"), t1 = j("motion.hold-confirm.ms"), n1 = j("motion.press-cancel-px");
function a1() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const r1 = { max: 0, direction: "rtl" };
function af({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const p = $(null), c = $(null), [h, f] = R(0), [g, v] = R(!1), [k, w] = R(!1), [y, b] = R(!1), [x, A] = R(r1), [M, H] = R(!1), P = $({ x: 0, moved: !1 }), N = $(void 0), S = he(() => {
    const oe = p.current?.getBoundingClientRect(), be = c.current?.getBoundingClientRect();
    if (!oe || !be || oe.width <= be.width) return x;
    const Te = {
      max: oe.width - be.width,
      direction: window.getComputedStyle(p.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (Te.max !== x.max || Te.direction !== x.direction) && A(Te), Te;
  }, [x]);
  Ce(() => {
    S();
  }), Ce(() => {
    if (typeof ResizeObserver > "u") return;
    const oe = new ResizeObserver(() => S());
    return p.current && oe.observe(p.current), () => oe.disconnect();
  }, [S]);
  const C = r !== "idle", [B, Z] = R(C);
  B !== C && (Z(C), C || (f(0), H(!1))), K(
    () => () => window.clearTimeout(N.current),
    []
  );
  const T = () => {
    window.clearTimeout(N.current), w(!1), b(!1), H(!0), P.current.moved = !0;
    const oe = S();
    f(oe.max), n?.();
  }, V = () => {
    w(!0), N.current = window.setTimeout(() => {
      T();
    }, t1);
  }, L = () => {
    window.clearTimeout(N.current), w(!1);
  }, I = (oe) => {
    a || r !== "idle" || (S(), P.current = { x: oe.clientX, moved: !1 }, H(!1), v(!0), oe.currentTarget.setPointerCapture?.(oe.pointerId), V());
  }, U = (oe) => {
    if (!g) return;
    const be = oe.clientX - P.current.x;
    Math.abs(be) > n1 && (P.current.moved = !0, L());
    const Te = x.direction === "rtl" ? -be : be, Ae = Math.min(Math.max(Te, 0), x.max);
    f(Ae);
  }, E = (oe, be) => {
    if (!g || (oe.currentTarget.releasePointerCapture?.(oe.pointerId), v(!1), L(), M)) return;
    const Te = x.max > 0 ? h / x.max : 0;
    be && Te >= Lr ? (f(x.max), T()) : (be || (P.current.moved = !1), f(0));
  }, D = () => {
    if (P.current.moved) {
      P.current.moved = !1;
      return;
    }
    a || r !== "idle" || g || M || (L(), b(!0));
  }, X = (oe) => {
    p.current = oe, typeof l == "function" ? l(oe) : l && (l.current = oe);
  }, ne = C || M ? x.max : h, q = x.max > 0 ? ne / x.max : 0, ie = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    g ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !M && q >= Lr && x.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), ue = {
    transform: `translateX(${(x.direction === "rtl" ? -1 : 1) * ne}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: g || a1() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ m(
      "button",
      {
        ref: X,
        type: "button",
        id: i,
        style: o,
        className: ie,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": d("slide.srName", { label: e }),
        onClick: D,
        "data-ds-check": "slide-to-confirm",
        ...u,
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
          /* @__PURE__ */ m(
            "span",
            {
              ref: c,
              className: "mds-slide-confirm-handle",
              style: ue,
              onPointerDown: I,
              onPointerMove: U,
              onPointerUp: (oe) => E(oe, !0),
              onPointerCancel: (oe) => E(oe, !1),
              children: [
                k ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 24 }) }) : /* @__PURE__ */ t(lt, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ t(
      aa,
      {
        label: e,
        caption: d("slide.confirmCaption"),
        value: d("slide.confirmValue"),
        onPress: T,
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
const rf = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function qe({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: s = "regular",
  flip: i = !1,
  onPress: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const f = $(null);
  Ss(f);
  const g = o !== void 0, { isPressed: v, pressProps: k } = ee({ onPress: o, disabled: !1 }), w = 'button, a, input, select, textarea, [role="button"]', y = (H) => {
    const P = H.target, N = H.currentTarget;
    if (!P || !N || P === N) return !1;
    for (let S = P; S && S !== N; S = S.parentElement)
      if (S.matches(w)) return !0;
    return !1;
  }, b = g ? {
    onPointerDown: (H) => {
      y(H) || k.onPointerDown(H);
    },
    onPointerMove: k.onPointerMove,
    onPointerUp: k.onPointerUp,
    onPointerCancel: k.onPointerCancel
  } : {}, x = g ? (H) => {
    (H.key === "Enter" || H.key === " ") && (H.preventDefault(), o?.());
  } : void 0, A = (H) => {
    f.current = i ? H : null, typeof c == "function" ? c(H) : c && (c.current = H);
  }, M = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    s === "list" ? "mds-surface--list" : "",
    g ? "mds-surface--pressable" : "",
    v ? "mds-surface--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: i ? A : c,
      id: u,
      style: p,
      className: M,
      "data-ds-check": "surface",
      role: g ? "button" : void 0,
      tabIndex: g ? 0 : void 0,
      onKeyDown: x,
      ...b,
      ...h,
      children: [
        n || a ? /* @__PURE__ */ m("div", { className: "mds-surface-header", children: [
          n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
          a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
        ] }) : null,
        e
      ]
    }
  );
}
const sf = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function ua({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const g = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), v = p ? `${p}-input` : void 0;
  return /* @__PURE__ */ m("span", { ref: h, id: p, style: c, className: g, "data-ds-check": "text-field", ...f, children: [
    /* @__PURE__ */ m("label", { className: "mds-text-field-label mds-type-label", htmlFor: v, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: v,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: s,
        "aria-label": p ? void 0 : e,
        "aria-invalid": i === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ m("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ t(cn, { size: 14 }) : null,
      /* @__PURE__ */ t("span", { children: fe({ text: n }) })
    ] }) : null
  ] });
}
const of = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function ha(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const s1 = /\D+/g;
function i1(e) {
  const n = e.replace(s1, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const o1 = /^\d+(?:\.\d{1,3})?$/;
function l1(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !o1.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function $r(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function lf({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  model: o = "range",
  firstFrom: l,
  minItems: u,
  maxItems: p,
  lockStructure: c = !1,
  unitForms: h,
  className: f,
  id: g,
  style: v,
  ref: k,
  ...w
}) {
  const y = o === "from", b = y ? a.map((z) => ({ ...z, to: void 0 })).sort((z, _) => z.from - _.from).map((z, _) => _ === 0 && l !== void 0 ? { ...z, from: l } : z) : ha(a), [x, A] = R(null), [M, H] = R(!1), [P, N] = R(""), [S, C] = R(""), [B, Z] = R(""), [T, V] = R(void 0), [L, I] = R(void 0), [U, E] = R(void 0), D = $(0), X = p !== void 0 && b.length >= p, ne = u !== void 0 && b.length > 0 && b.length < u, q = !y && (x === "new" || typeof x == "number" && x === b.length - 1), ie = x === "new" ? b.length > 0 && b[b.length - 1]?.to !== void 0 ? b[b.length - 1]?.to + 1 : 1 : typeof x == "number" ? b[x]?.from ?? 1 : 1, pe = y && (x === 0 || x === "new" && b.length === 0), ue = (z) => {
    const _ = typeof z == "number" ? b[z] : void 0;
    N(_?.to !== void 0 ? String(_.to) : ""), C(_ ? String(_.from) : ""), Z(_ && _.price !== null && _.price !== void 0 ? String(_.price) : ""), V(void 0), I(void 0), E(void 0), H(!1), A(z);
  }, oe = () => {
    A(null), H(!1);
  }, be = d(x === "new" ? "tier.addRow" : "tier.editRow"), Te = () => x === null || x === "new" ? {} : { prev: b[x - 1], next: b[x + 1] }, Ae = () => {
    const z = l1(S);
    if (z === void 0) {
      I(d("tier.errorNeedStart"));
      return;
    }
    const { prev: _, next: G } = Te();
    if (_ && z <= _.from) {
      I(d("tier.errorAbovePrev", { n: _.from }));
      return;
    }
    if (G && z >= G.from) {
      I(d("tier.errorBelowNext", { n: G.from }));
      return;
    }
    return I(void 0), z;
  }, Ze = () => {
    const z = Number(B);
    if (B === "" || !Number.isFinite(z) || z <= 0) {
      E(d("amount.biggerThanZero"));
      return;
    }
    const { prev: _ } = Te();
    if (_ && z > Number(_.price)) {
      E(d("tier.errorPriceAbove", { price: Ie(_.price, { texts: we() }).display }));
      return;
    }
    return E(void 0), z;
  }, ge = () => {
    if (y) {
      const _ = Ae(), G = Ze();
      return { ok: _ !== void 0 && G !== void 0 };
    }
    const z = i1(P);
    return z === void 0 ? (V(q ? void 0 : d("tier.errorNeedEnd")), E(B === "" || Number(B) <= 0 ? d("amount.biggerThanZero") : void 0), { ok: !1 }) : z <= ie ? (V(d("tier.errorBelow", { min: ie })), E(B === "" || Number(B) <= 0 ? d("amount.biggerThanZero") : void 0), { ok: !1 }) : B === "" || Number(B) <= 0 ? (V(void 0), E(d("amount.biggerThanZero")), { ok: !1 }) : (V(void 0), E(void 0), { to: z, ok: !0 });
  }, O = () => {
    if (y) {
      const de = Ae(), Me = Ze();
      if (de === void 0 || Me === void 0 || x === null) return;
      let Y;
      x === "new" ? (D.current += 1, Y = [...b, { value: `tier-${D.current}`, from: 1, price: Me }]) : Y = b.map((te, ve) => ve === x ? { ...te, from: de, price: Me } : te), Y = Y.sort((te, ve) => te.from - ve.from).map((te, ve) => ve === 0 && l !== void 0 ? { ...te, from: l } : te), r?.(Y), oe();
      return;
    }
    const { to: z, ok: _ } = ge();
    if (!_ || x === null) return;
    const G = Number(B);
    let ae;
    x === "new" ? (D.current += 1, ae = [
      ...b,
      { value: `tier-${D.current}`, from: 1, to: z, price: G }
    ]) : ae = b.map((de, Me) => Me === x ? { ...de, to: z, price: G } : de), r?.(ha(ae)), oe();
  }, xe = () => {
    if (x === null || x === "new" || y && x === 0) return;
    const z = b.filter((_, G) => G !== x);
    r?.(y ? z.sort((_, G) => _.from - G.from) : ha(z)), oe();
  }, me = (z) => y ? d("tier.fromRow", { from: z.from, unit: $r(z.from, n, h) }) : z.to === void 0 ? d("tier.rangeUp", { from: z.from }) : `${d("tier.range", { from: z.from, to: z.to })} ${n}`, le = (z) => {
    if (y) {
      const ae = d("tier.fromRow", { from: z.from, unit: $r(z.from, n, h) }), de = Ie(z.price, { texts: we() }).aria;
      return d("tier.srRow", { range: ae, price: de });
    }
    const _ = z.to === void 0 ? d("tier.srRangeUp", { from: z.from }) : `${d("tier.srRange", { from: z.from, to: z.to })} ${n}`, G = Ie(z.price, { texts: we() }).aria;
    return d("tier.srRow", { range: _, price: G });
  }, F = (z) => {
    if (!y || z === 0) return;
    const _ = b[z - 1], G = b[z];
    if (_ && G && G.from <= _.from)
      return d("tier.errorAbovePrev", { n: _.from });
  }, Q = !y && b.length > 0 && b[b.length - 1]?.to === void 0, ce = [
    "mds-price-tier",
    /* الحارس (فحص المكوّنات 25/12/2026): صنفا الحالة والتعطيل على الجذر
     * كانا ميتين — لا قاعدة لهما في CSS قط (الأشكال الحية على الأبناء:
     * price-tier-loading/-skeleton عند التحميل) — فحُذفا. */
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: k,
      id: g,
      style: v,
      className: ce,
      role: "group",
      "aria-label": e,
      "aria-busy": i === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...w,
      children: [
        /* @__PURE__ */ t(En, { hidden: !1, children: i === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((z) => /* @__PURE__ */ m("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] }, z)) }) : b.length === 0 ? /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s || c,
            "aria-label": d("tier.addFirst"),
            onClick: () => ue("new"),
            children: [
              /* @__PURE__ */ t(In, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: d("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(qe, { children: b.map((z, _) => /* @__PURE__ */ m("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: s,
              "aria-label": le(z),
              "data-ds-check": _ === 0 ? "price-tier-row" : void 0,
              onClick: () => ue(_),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: me(z) }),
                /* @__PURE__ */ t(Ne, { value: z.price })
              ]
            }
          ),
          F(_) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: F(_) }) : null
        ] }, z.value)) }) }),
        ne ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: d("tier.minItemsHint", { count: qt(u, on.tiers) }) }) : null,
        i === "idle" && !c && !Q && !X && b.length > 0 ? /* @__PURE__ */ t(
          Be,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ t(In, { size: 20 }),
            onPress: () => ue("new"),
            children: d("tier.addRow")
          }
        ) : null,
        x !== null ? /* @__PURE__ */ t(
          je,
          {
            variant: "form",
            label: be,
            headerActions: x !== "new" && !c && !pe && !(u !== void 0 && b.length <= u) ? /* @__PURE__ */ t(
              $e,
              {
                label: d("tier.deleteRow"),
                onPress: () => H(!0),
                children: /* @__PURE__ */ t(ml, { size: 24 })
              }
            ) : void 0,
            onDismiss: oe,
            children: /* @__PURE__ */ m("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: y ? Ze : void 0,
                  children: /* @__PURE__ */ t(
                    Ps,
                    {
                      label: y && h ? d("tier.priceOfUnit", { unit: h.defined }) : d("tier.price"),
                      value: B,
                      state: U ? "error" : "idle",
                      caption: U,
                      onChange: (z) => {
                        Z(z), E(void 0);
                      }
                    }
                  )
                }
              ),
              y ? /* @__PURE__ */ t(
                ua,
                {
                  label: d("tier.from"),
                  value: pe && l !== void 0 ? String(l) : S,
                  disabled: pe || c,
                  inputMode: "decimal",
                  state: L ? "error" : "idle",
                  caption: L ?? (pe && l !== void 0 ? d("tier.firstFromCaption") : void 0),
                  onChange: (z) => {
                    C(z), I(void 0);
                  },
                  onBlur: Ae
                }
              ) : /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t(
                  ua,
                  {
                    label: d("tier.from"),
                    value: String(ie),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  ua,
                  {
                    label: d("tier.to"),
                    value: P,
                    state: T ? "error" : "idle",
                    caption: T ?? (q ? d("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (z) => {
                      N(z), V(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(bt, { label: d("tier.saveRow"), onPress: O })
            ] })
          }
        ) : null,
        M ? /* @__PURE__ */ t(
          aa,
          {
            label: d("tier.confirmTitle"),
            caption: d("tier.confirmCaption"),
            value: d("tier.deleteRow"),
            onPress: xe,
            onDismiss: () => H(!1)
          }
        ) : null
      ]
    }
  );
}
const df = [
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
], d1 = "—", c1 = 3;
function m1({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ m("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      d1,
      e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
    ] });
  const n = e.direction !== void 0 && (typeof e.value == "string" || typeof e.value == "number") ? (
    // القرار 85 §2.5: a direction declares the string an amount —
    // Money owns its shape, color and reader text.
    /* @__PURE__ */ t(Ne, { value: e.value, direction: e.direction })
  ) : typeof e.value == "string" || typeof e.value == "number" ? (
    // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
    // the container's start alignment (a left-hugging phone broke the
    // value column), while the digits' own order stays LTR.
    /* @__PURE__ */ t("bdi", { dir: "auto", children: e.value })
  ) : e.value;
  return /* @__PURE__ */ m("dd", { className: "mds-key-value-value mds-type-body", children: [
    n,
    e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
  ] });
}
function u1({
  items: e,
  variant: n = "default",
  columns: a = 1,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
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
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: l,
      id: i,
      style: o,
      className: p,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...u,
      children: r === "loading" ? Array.from({ length: c1 }, (c, h) => /* @__PURE__ */ m("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "body" }) })
      ] }, h)) : e.map((c, h) => /* @__PURE__ */ m(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? n === "icon" ? "key-value-pair-icon" : "key-value-pair" : void 0,
          children: [
            n === "icon" && c.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: c.label })
            ) : /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: c.label }),
            n === "icon" && c.icon ? /* @__PURE__ */ t("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: c.icon }) : null,
            /* @__PURE__ */ t(m1, { item: c })
          ]
        },
        c.label
      ))
    }
  );
}
const cf = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
];
function mf({
  heading: e,
  items: n,
  balancesHidden: a = !1,
  belowZeroHint: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const { hidden: c } = ze(), h = a || c, f = n.length === 0, g = s === "idle" && !h && n.some((v) => (Number(v.after) || 0) < 0);
  return /* @__PURE__ */ m(
    "dl",
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-before-after", i].filter(Boolean).join(" "),
      "data-ds-check": "before-after",
      "aria-busy": s === "loading" || void 0,
      ...p,
      children: [
        /* @__PURE__ */ t("dt", { className: "mds-before-after-heading mds-type-label-strong", children: e }),
        s === "loading" ? /* @__PURE__ */ m("dd", { className: "mds-before-after-loading", children: [
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] }) : f ? (
          /* §3: «لم تغيّر شيئاً بعد.» — the idle line under the heading. */
          /* @__PURE__ */ t("dd", { className: "mds-before-after-idle mds-type-body", children: d("beforeAfter.idle") })
        ) : /* @__PURE__ */ t("dd", { className: "mds-before-after-rows", children: h ? /* @__PURE__ */ t(En, { hidden: !0, children: n.map((v) => /* @__PURE__ */ t(jr, { row: v, hidden: !0 }, v.label)) }) : n.map((v) => /* @__PURE__ */ t(jr, { row: v, hidden: !1 }, v.label)) }),
        g && r ? /* @__PURE__ */ t("dd", { className: "mds-before-after-hint mds-type-caption", children: r }) : null
      ]
    }
  );
}
function jr({ row: e, hidden: n }) {
  const a = Number(e.after), r = !n && Number.isFinite(a) && a < 0;
  return /* @__PURE__ */ m("div", { className: "mds-before-after-row", "data-below": r ? "" : void 0, children: [
    /* @__PURE__ */ t("dt", { className: "mds-before-after-name mds-type-label", children: e.label }),
    /* @__PURE__ */ m("dd", { className: "mds-before-after-values", children: [
      /* @__PURE__ */ t(Ne, { value: e.now, muted: !0, size: "md", className: "mds-before-after-now" }),
      /* @__PURE__ */ t(id, { size: 16, className: "mds-before-after-arrow" }),
      /* @__PURE__ */ m("span", { className: "mds-before-after-after", children: [
        /* @__PURE__ */ t(Ne, { value: e.after, size: "md", className: "mds-before-after-after-money" }),
        r ? /* @__PURE__ */ t(Le, { tone: "problem", label: d("beforeAfter.belowZero") }) : null
      ] })
    ] })
  ] });
}
const uf = [
  "changes",
  "idle",
  "belowZero",
  "hiddenBalances",
  "loading"
], Ds = "—", h1 = 3;
function Fs(e) {
  return typeof e == "number" ? !0 : Gn(e) && e.type === Ne;
}
function p1(e) {
  const n = e.reduce((r, s) => Math.max(r, s.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let s = !0;
    for (const i of e) {
      const o = i[r];
      if (!(o == null || o === "") && !Fs(o)) {
        s = !1;
        break;
      }
    }
    a.push(s);
  }
  return a;
}
function f1({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Ds }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : typeof e == "object" && e !== null && "money" in e ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t(Ne, { value: e.money, direction: e.direction }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function hf({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const [u, p] = R(!1), c = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    u ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), h = n.length > 0, f = h ? n[0] : [], g = a === "loading" || a === "empty" ? [] : n.slice(1), v = p1(g), k = a === "empty" || a === "idle" && n.length <= 1, w = Math.max(f.length, 3), y = f.length > 0 ? f.length : 1, b = g.length > 0 && g[0].every((x) => Fs(x));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: c,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ t(qe, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (x) => p(x.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ m("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            h ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: f.map((x) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(x) }) }, String(x))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: h1 }, (x, A) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: w }, (M, H) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(re, { variant: "body" }) }, H)) }, A)) : k ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Ds
              }
            ) }) : g.map((x, A) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": A === 0 && b ? "data-table-row" : void 0,
                children: x.map((M, H) => /* @__PURE__ */ t(f1, { cell: M, numeric: v[H] ?? !1 }, H))
              },
              `${A}-${x.map((M) => typeof M == "object" ? "" : String(M)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const pf = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function g1({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: s,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = dt(), h = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: u, id: o, style: l, className: h, "data-ds-check": "disclosure", ...p, children: [
    /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": c,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ t("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(kt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: c, children: s }) : null
  ] });
}
const ff = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Zr = 5, b1 = 3;
function _s() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Rr({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const s of e)
    a.push(s.day !== void 0 && s.day !== r), r = s.day;
  return /* @__PURE__ */ t(J, { children: e.map((s, i) => /* @__PURE__ */ m(Wa, { children: [
    a[i] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: s.day ? fe({ text: s.day }) : null }) : null,
    /* @__PURE__ */ m(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": i === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(_s, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: s.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: fe({ text: s.time }) })
        ]
      }
    )
  ] }, `${n}-${i}-${s.day ?? ""}`)) });
}
function gf({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const [l, u] = R(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const p = ["mds-activity-log", a].filter(Boolean).join(" "), c = n === "loading" ? [] : e.slice(0, Zr), h = n === "loading" ? [] : e.slice(Zr);
  return /* @__PURE__ */ m(
    "ol",
    {
      ref: i,
      id: r,
      style: s,
      className: p,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: b1 }, (f, g) => /* @__PURE__ */ m("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(_s, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(re, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
        ] }, g)) : /* @__PURE__ */ t(Rr, { events: c, keyPrefix: "top" }),
        h.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          g1,
          {
            label: d("activity.fullLog"),
            caption: String(h.length),
            selected: l,
            onChange: u,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(Rr, { events: h, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const bf = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Os({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  action: s,
  children: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = i == null, f = s, { isPressed: g, pressProps: v } = ee({ onPress: () => f ? f.onPress() : r?.(), disabled: h }), k = f !== void 0 || !h && r !== void 0, w = hn(pn(n), {
    raw: n
  }), y = ["mds-section", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("section", { ref: p, id: l, style: u, className: y, "data-ds-check": "section", ...c, children: [
    /* @__PURE__ */ m("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: fe({ text: e }) }),
      n !== void 0 ? /* @__PURE__ */ m(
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
      k ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", g ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...v,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: f ? f.label : d("button.all") }),
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-icon", children: f?.icon ?? /* @__PURE__ */ t(lt, { size: 16 }) })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const kf = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "withAction",
  "empty"
];
function Lt(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(Lt).join(" ") : Gn(e) ? Lt(e.props.children) : "";
}
function k1({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: () => a?.(e), disabled: n }), { hidden: o } = ze(), l = [
    "mds-linked-chip",
    !o && e.direction !== void 0 ? `mds-linked-chip--${e.direction}` : "",
    s ? "mds-linked-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": Lt(e.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function v1({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: s, pressProps: i } = ee({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), { hidden: o } = ze(), l = [
    "mds-linked-row",
    !o && e.direction !== void 0 ? `mds-linked-row--${e.direction}` : "",
    s ? "mds-linked-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": Lt(e.label),
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        e.trailing ? /* @__PURE__ */ t("span", { className: "mds-linked-row-status", children: e.trailing }) : null
      ]
    }
  );
}
function x1({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: s
}) {
  const [i, o] = R(e[0]?.value ?? ""), [l, u] = R(""), p = l.trim().toLowerCase(), c = n.filter((h) => e.length > 0 && i !== "" && h.mode !== void 0 && h.mode !== i ? !1 : p === "" || Lt(h.label).toLowerCase().includes(p));
  return /* @__PURE__ */ t(je, { label: d("linked.add"), onDismiss: r, children: /* @__PURE__ */ m("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      nr,
      {
        leading: e.map((h) => ({ value: h.value, label: h.label })),
        value: i,
        onChange: o,
        label: d("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Cs,
      {
        label: d("linked.add"),
        placeholder: d("search.in", { area: d("linked.section") }),
        value: l,
        onChange: u
      }
    ) : null,
    c.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: d("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": d("linked.add"), children: c.map((h) => /* @__PURE__ */ t(Wa, { children: /* @__PURE__ */ t(
      y1,
      {
        item: h,
        linked: a.some((f) => f.value === h.value),
        onPick: () => s(h)
      }
    ) }, h.value)) })
  ] }) });
}
function y1({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: a }), i = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: i,
      "aria-label": Lt(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: d("linked.linked") }) : null
      ]
    }
  );
}
function w1({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(je, { label: Lt(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": d("linked.unlink"), children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: d("linked.unlink")
    }
  ) }) });
}
function vf({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: s,
  onChange: i,
  disabled: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const [f, g] = R(!1), [v, k] = R(null);
  if (n === "sm" && e.length === 0)
    return null;
  const w = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    l
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ t(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      className: w,
      "data-ds-check": "linked-objects",
      ...h,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": d("linked.section"), children: e.map((y, b) => /* @__PURE__ */ t(
        k1,
        {
          item: y,
          disabled: o,
          onPress: s,
          probe: b === 0
        },
        y.value
      )) })
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      className: w,
      "data-ds-check": "linked-objects",
      ...h,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Os, { label: d("linked.section"), caption: e.length, children: /* @__PURE__ */ t(qe, { children: e.map((y) => /* @__PURE__ */ t(
          v1,
          {
            item: y,
            disabled: o,
            onPress: s,
            onLongPress: k
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          Be,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(Hl, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => g(!0),
            children: d("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ t(
          x1,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => g(!1),
            onLink: (y) => {
              g(!1), i?.([...e, y]);
            }
          }
        ) : null,
        v ? /* @__PURE__ */ t(
          w1,
          {
            item: v,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), i?.(e.filter((y) => y.value !== v.value));
            }
          }
        ) : null
      ]
    }
  );
}
const xf = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], N1 = {
  offline: vs,
  locked: Vn,
  info: xs,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Qn,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: Kn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function qs({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: s,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = N1[e];
  let h = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), h = r.slice(0, 2));
  const f = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    h && h.length > 0 ? "mds-inline-banner--actions" : "",
    i
  ].filter(Boolean).join(" "), g = c ? /* @__PURE__ */ t(c, {}) : null, v = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? fe({ text: n }) : n });
  return !h || h.length === 0 ? /* @__PURE__ */ m(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...p,
      children: [
        g,
        v,
        s ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: s }) : null
      ]
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...p,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-inline-banner-row", children: [
          g,
          v,
          s ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: s }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: h.map((k, w) => /* @__PURE__ */ t(
          Be,
          {
            variant: w === 0 ? "secondary" : "text",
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
const yf = [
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
function A1({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = ["mds-error", i].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: c,
      "data-ds-check": "error-state",
      ...p,
      children: /* @__PURE__ */ t(
        qs,
        {
          tone: "locked",
          label: `${d("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ t(
            Be,
            {
              variant: "text",
              size: "sm",
              loading: s === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: d("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: c,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...p,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(vs, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? d("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          Be,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(Xa, { size: 20 }),
            loading: s === "loading",
            onPress: r,
            children: d("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const wf = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function M1({
  label: e,
  leading: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(Vn, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? d("permissionNotice.sentence") })
      ]
    }
  );
}
const Nf = [
  "default",
  "inSurface"
];
function Af({
  label: e,
  accessibilityLabel: n,
  leading: a,
  value: r,
  trailing: s,
  state: i = "idle",
  onRetry: o,
  headerActions: l,
  onDismiss: u,
  onClosed: p,
  children: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const w = $(null);
  K(() => {
    if (i !== "idle") return;
    const x = w.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const H = document.activeElement?.querySelector(".mds-entity-mark");
    if (!H || H === x) return;
    const P = H.getBoundingClientRect(), N = x.getBoundingClientRect();
    if (P.width < 1 || P.height < 1 || N.width < 1 || N.height < 1) return;
    const S = P.left + P.width / 2 - (N.left + N.width / 2), C = P.top + P.height / 2 - (N.top + N.height / 2), B = P.width / N.width, Z = P.height / N.height;
    if (Math.abs(S) < 1 && Math.abs(C) < 1 && Math.abs(B - 1) < 0.02) return;
    const T = getComputedStyle(document.documentElement), V = parseFloat(T.getPropertyValue("--mds-motion-duration-lg")) || 360, L = T.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${S}px, ${C}px) scale(${B}, ${Z})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: V, easing: L, fill: "backwards" }
    );
  }, [i]);
  const y = ["mds-object-sheet", h].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ t(
    je,
    {
      label: e,
      onDismiss: u,
      onClosed: p,
      className: y,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: /* @__PURE__ */ t(A1, { onRetry: o })
    }
  ) : i === "loading" ? /* @__PURE__ */ m(
    je,
    {
      label: e,
      onDismiss: u,
      onClosed: p,
      className: y,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(re, { variant: "mark" }),
          /* @__PURE__ */ m("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(re, { variant: "body" }),
            /* @__PURE__ */ t(re, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(qe, { "aria-busy": "true", children: /* @__PURE__ */ m("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(qe, { "aria-busy": "true", children: /* @__PURE__ */ m("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    je,
    {
      label: e,
      accessibilityLabel: n ?? e,
      header: /* @__PURE__ */ m("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: w, children: a }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ m("div", { className: "mds-object-header-meta", children: [
          r,
          s
        ] })
      ] }),
      headerActions: l,
      onDismiss: u,
      onClosed: p,
      className: y,
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "object-sheet",
      ...k,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(qe, { children: /* @__PURE__ */ t(M1, {}) })
      ) : c
    }
  );
}
const Mf = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function zs({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: u,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...l,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-google-slot-box", children: [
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
          a ? /* @__PURE__ */ m("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ t(At, { size: 16 }),
            /* @__PURE__ */ t("span", { children: d("googleSlot.error") })
          ] }) : /* @__PURE__ */ m("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(At, { size: 16 }),
            /* @__PURE__ */ t("span", { children: d("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const Sf = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Cf({
  size: e = "md",
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = [
    "mds-locked",
    e === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return e === "sm" ? /* @__PURE__ */ m(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: o,
      role: "img",
      "aria-label": d("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(Vn, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: o,
      "data-ds-check": "locked-details",
      ...i,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ m("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ m("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ t(Vn, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: d("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(zs, {}) })
        ] })
      ]
    }
  );
}
const Pf = [
  "default",
  "compact"
], Er = ["today", "earlier"], S1 = ["today", "yesterday", "earlier"];
function pa() {
  return /* @__PURE__ */ m("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(re, { variant: "mark" }),
    /* @__PURE__ */ m("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(re, { variant: "body" }),
      /* @__PURE__ */ t(re, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
  ] });
}
function C1({
  title: e,
  showMarkAll: n,
  onMarkAllRead: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: () => a?.() });
  return /* @__PURE__ */ m("h3", { className: "mds-notification-head", children: [
    /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: e }),
    n ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-notification-mark-all" + (r ? " mds-notification-mark-all--pressed" : ""),
        "data-ds-check": "notification-mark-all",
        ...s,
        children: d("notify.markAllRead")
      }
    ) : null
  ] });
}
function P1({
  action: e,
  filled: n,
  onFire: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: () => a(e) }), i = [
    "mds-notification-action",
    n ? "mds-notification-action--filled" : "mds-notification-action--gray",
    r ? "mds-notification-action--pressed" : ""
  ].filter(Boolean).join(" ");
  return (
    /* §4: 40 high inside its 48 touch — IconButton's own tile pattern:
        the button IS the touch ground, the pill inside is the visual. */
    /* @__PURE__ */ t("button", { type: "button", className: i, ...s, children: /* @__PURE__ */ t("span", { className: "mds-notification-action-pill", children: e.label }) })
  );
}
function H1({
  item: e,
  unread: n,
  onOpen: a,
  onAction: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: () => a(e) }), o = e.media !== void 0;
  return /* @__PURE__ */ m(
    "div",
    {
      className: "mds-notification-page-row" + (n ? "" : " mds-notification-page-row--read") + (s ? " mds-notification-page-row--pressed" : ""),
      "data-ds-row": "",
      role: "button",
      tabIndex: 0,
      onKeyDown: (l) => {
        (l.key === "Enter" || l.key === " ") && (l.preventDefault(), a(e));
      },
      ...i,
      children: [
        o ? /* @__PURE__ */ m("span", { className: "mds-notification-media", children: [
          e.media,
          e.stamp ? /* @__PURE__ */ t("span", { className: "mds-notification-stamp", "aria-hidden": "true", children: e.stamp }) : null
        ] }) : null,
        /* @__PURE__ */ m("span", { className: "mds-notification-page-body", children: [
          /* @__PURE__ */ m(
            "span",
            {
              className: "mds-notification-line" + (n ? " mds-type-notification-line-strong" : " mds-type-notification-line"),
              children: [
                n ? /* @__PURE__ */ m("span", { className: "mds-visually-hidden", children: [
                  d("sr.unread"),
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
              onPointerDown: (l) => l.stopPropagation(),
              onPointerUp: (l) => l.stopPropagation(),
              onPointerCancel: (l) => l.stopPropagation(),
              children: e.actions.slice(0, 2).map((l, u) => /* @__PURE__ */ t(
                P1,
                {
                  action: l,
                  filled: u === 0,
                  onFire: (p) => r(e, p)
                },
                u
              ))
            }
          )
        ) : null
      ]
    }
  );
}
function Hf({
  items: e,
  state: n = "idle",
  variant: a = "sheet",
  onPress: r,
  onMarkAllRead: s,
  emptyHint: i,
  onDismiss: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const [f, g] = R(() => /* @__PURE__ */ new Set()), [v, k] = R(() => /* @__PURE__ */ new Set()), w = $(/* @__PURE__ */ new Set());
  K(
    () => () => {
      for (const N of w.current) clearTimeout(N);
    },
    []
  );
  const y = (N) => {
    if (f.has(N)) return;
    const S = new Set(f);
    if (S.add(N), g(S), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const B = new Set(v);
      B.add(N), k(B);
      const Z = typeof document < "u" && parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
      ) || 120, T = setTimeout(() => {
        w.current.delete(T), k((V) => {
          const L = new Set(V);
          return L.delete(N), L;
        });
      }, Z);
      w.current.add(T);
    }
  }, b = (N) => {
    N.unread === !0 && y(N.value), r?.(N);
  }, x = (N, S) => {
    N.unread === !0 && y(N.value), S.onPress();
  }, A = () => {
    const N = e.filter((S) => S.unread === !0).map((S) => S.value);
    N.length !== 0 && (g((S) => {
      const C = new Set(S);
      for (const B of N) C.add(B);
      return C;
    }), s?.());
  }, M = $(null);
  Ce(() => {
    if (n === "loading") return;
    const N = M.current;
    if (!N) return;
    const S = N.closest(".mds-sheet-body") ?? (() => {
      let Z = N.parentElement;
      for (; Z; ) {
        const T = getComputedStyle(Z).overflowY;
        if (T === "auto" || T === "scroll") return Z;
        Z = Z.parentElement;
      }
      return null;
    })(), C = () => {
      const Z = S ? S.getBoundingClientRect().top : 0;
      for (const T of N.querySelectorAll(".mds-notification-head")) {
        const V = S ? S.scrollTop > 0 && T.getBoundingClientRect().top <= Z + 1 : T.getBoundingClientRect().top <= 1;
        T.classList.toggle("mds-notification-head--stuck", V);
      }
    };
    C();
    const B = S ?? window;
    return B.addEventListener("scroll", C, { passive: !0 }), window.addEventListener("resize", C), () => {
      B.removeEventListener("scroll", C), window.removeEventListener("resize", C);
    };
  }, [n, e, a]);
  const H = [
    "mds-notification-center",
    a === "page" ? "mds-notification-center--page" : "",
    l
  ].filter(Boolean).join(" ");
  if (a === "page" && n === "empty")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ m("div", { className: "mds-notification-page-empty", children: [
          /* @__PURE__ */ t(Ha, { className: "mds-notification-page-empty-mark", "aria-hidden": "true" }),
          /* @__PURE__ */ t("p", { className: "mds-type-label-strong", children: d("notify.emptyPage") }),
          i ? /* @__PURE__ */ t("p", { className: "mds-notification-page-empty-hint", children: i }) : null
        ] })
      }
    );
  if (a === "page" && n === "loading")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", ref: M, children: /* @__PURE__ */ m("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "caption" }) }),
          /* @__PURE__ */ t("div", { className: "mds-notification-page-card", "aria-hidden": "true", children: [0, 1, 2, 3, 4].map((N) => /* @__PURE__ */ t(pa, {}, N)) })
        ] }) })
      }
    );
  if (a === "page") {
    const N = S1.map((C) => ({
      key: C,
      items: e.filter((B) => (B.mode ?? "today") === C)
    })).filter((C) => C.items.length > 0), S = e.filter((C) => C.unread === !0 && !f.has(C.value)).length;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: H,
        "data-ds-check": "notification-center",
        ...h,
        children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: M, children: N.map((C, B) => /* @__PURE__ */ m("section", { className: "mds-notification-group", children: [
          /* @__PURE__ */ t(
            C1,
            {
              title: d(
                C.key === "today" ? "title.today" : C.key === "yesterday" ? "notify.yesterday" : "notify.earlier"
              ),
              showMarkAll: B === 0 && S >= 2,
              onMarkAllRead: A
            }
          ),
          /* @__PURE__ */ t("div", { className: "mds-notification-page-card", children: C.items.map((Z) => {
            const T = Z.unread === !0 && !f.has(Z.value);
            return /* @__PURE__ */ t(
              H1,
              {
                item: Z,
                unread: T,
                onOpen: b,
                onAction: x
              },
              Z.value
            );
          }) })
        ] }, C.key)) })
      }
    );
  }
  const P = Er.map((N) => ({
    key: N,
    items: e.filter(
      (S) => (S.mode === "yesterday" ? "earlier" : S.mode ?? "today") === N
    )
  })).filter((N) => N.items.length > 0);
  return n === "empty" ? /* @__PURE__ */ t(
    je,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: u,
      style: p,
      ref: c,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t(ar, { label: d("notify.empty") })
    }
  ) : n === "loading" ? /* @__PURE__ */ t(
    je,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: u,
      style: p,
      ref: c,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: Er.map((N) => /* @__PURE__ */ m("div", { className: "mds-notification-group", children: [
        /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "caption" }) }),
        /* @__PURE__ */ m(qe, { "aria-hidden": "true", children: [
          /* @__PURE__ */ t(pa, {}),
          /* @__PURE__ */ t(pa, {})
        ] })
      ] }, N)) })
    }
  ) : /* @__PURE__ */ t(
    je,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: o,
      className: H,
      id: u,
      style: p,
      ref: c,
      "data-ds-check": "notification-center",
      ...h,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: M, children: P.map((N) => /* @__PURE__ */ m("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ m("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: d(N.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: N.items.length })
        ] }),
        /* @__PURE__ */ t(qe, { children: N.items.map((S) => {
          const C = S.unread === !0 && !f.has(S.value), B = v.has(S.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              wt,
              {
                leading: S.leading,
                label: C ? /* @__PURE__ */ m(J, { children: [
                  /* @__PURE__ */ m("span", { className: "mds-visually-hidden", children: [
                    d("sr.unread"),
                    "، "
                  ] }),
                  S.label
                ] }) : S.label,
                value: C || B ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (B ? " mds-notification-dot--out" : ""),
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
      ] }, N.key)) })
    }
  );
}
const Bf = [
  "default",
  "loading",
  "empty",
  "pressedRead",
  "page",
  "pageWithActions",
  "pageResult",
  "pageMarkAllRead",
  "pageEmpty"
], wn = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function B1() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ m("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: wn, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: wn, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: wn, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: wn, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Tf({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = $(null), [l, u] = R(!1);
  K(() => {
    const c = o.current;
    if (!c) return;
    const h = () => u(c.scrollTop > 0);
    return h(), c.addEventListener("scroll", h, { passive: !0 }), () => c.removeEventListener("scroll", h);
  }, []);
  const p = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: p,
      "data-ds-check": "guest-shell",
      ...i,
      children: [
        /* @__PURE__ */ m(
          "header",
          {
            className: "mds-guest-bar" + (l ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(B1, {}),
              /* @__PURE__ */ t(zs, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: o, children: e })
      ]
    }
  );
}
const Lf = [
  "default",
  "scrolled"
];
function T1(e) {
  return e.state ?? "next";
}
function $f({ items: e, label: n, ref: a, ...r }) {
  return /* @__PURE__ */ t(
    "ol",
    {
      ref: a,
      className: "mds-step-list",
      "aria-label": `${n} · ${d("steps-count", { n: e.length })}`,
      ...r,
      children: e.map((s, i) => {
        const o = T1(s);
        return /* @__PURE__ */ m(
          "li",
          {
            className: `mds-step-list-item mds-step-list-item--${o}`,
            "aria-current": o === "now" ? "step" : void 0,
            children: [
              /* @__PURE__ */ t("span", { className: "mds-step-list-circle", "aria-hidden": "true", children: i + 1 }),
              /* @__PURE__ */ t("span", { className: "mds-step-list-label", children: s.label })
            ]
          },
          i
        );
      })
    }
  );
}
const fa = d("start.stepBrowser"), ga = d("start.stepGoogle"), Vr = d("start.stepEmail"), jf = ["early", "mid", "last", "single"], Zf = {
  early: [{ label: fa }],
  mid: [
    { label: fa, state: "done" },
    { label: ga, state: "now" },
    { label: Vr, state: "next" }
  ],
  last: [
    { label: fa, state: "done" },
    { label: ga, state: "done" },
    { label: Vr, state: "done" }
  ],
  single: [{ label: ga, state: "now" }]
};
function Rf({
  variant: e = "choice",
  label: n,
  line: a,
  art: r,
  selected: s = !1,
  ref: i,
  type: o = "button",
  onPress: l,
  ...u
}) {
  const { isPressed: p, pressProps: c } = ee({ onPress: l }), h = [
    "mds-start-card",
    `mds-start-card--${e}`,
    s ? "mds-start-card--selected" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      ref: i,
      type: o,
      className: h + (p ? " mds-start-card--pressed" : ""),
      "aria-pressed": e === "choice" ? s : void 0,
      "aria-label": e === "choice" && s ? d("startCard.selectedSr", { label: n }) : void 0,
      ...c,
      ...u,
      children: [
        /* @__PURE__ */ t("span", { className: `mds-start-card-art mds-start-card-art--${e}${e === "tile" ? " mds-art-fill" : ""}`, "aria-hidden": "true", children: r }),
        /* @__PURE__ */ m("span", { className: "mds-start-card-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-start-card-label mds-type-title-card", children: n }),
          /* @__PURE__ */ t("span", { className: "mds-start-card-line", children: a })
        ] }),
        e === "choice" ? /* @__PURE__ */ t("span", { className: "mds-start-card-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(We, {}) }) : null
      ]
    }
  );
}
function Ef({
  variant: e = "band",
  art: n,
  label: a,
  paused: r = !1,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      className: `mds-start-art mds-start-art--${e}`,
      "data-paused": r ? "true" : "false",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-start-art-frame mds-art-fill", role: "img", "aria-label": a, children: n })
    }
  );
}
const Rn = 1, ja = 3;
function L1(e, n, a) {
  const r = (a - 1) / 2, s = (i) => Math.min(r, Math.max(-r, i));
  return { x: s(e), y: s(n) };
}
function $1(e) {
  return Math.min(ja, Math.max(Rn, e));
}
function Vf({
  shape: e = "square",
  label: n,
  src: a,
  alt: r,
  value: s,
  onChange: i,
  ref: o,
  ...l
}) {
  const [u, p] = R({ x: 0, y: 0, scale: 1 }), c = s ?? u, h = $(null), f = $(null), g = he(
    (b) => {
      const x = { ...L1(b.x, b.y, b.scale), scale: $1(b.scale) };
      s || p(x), i?.(x);
    },
    [i, s]
  ), v = (b) => {
    b.pointerType === "mouse" && b.button !== 0 || (f.current = { id: b.pointerId, lastX: b.clientX, lastY: b.clientY }, b.target.setPointerCapture?.(b.pointerId));
  }, k = (b) => {
    const x = f.current;
    if (!x || x.id !== b.pointerId || !h.current) return;
    const M = h.current.getBoundingClientRect().width || 1;
    g({
      ...c,
      x: c.x - (b.clientX - x.lastX) / M,
      y: c.y - (b.clientY - x.lastY) / M
    }), x.lastX = b.clientX, x.lastY = b.clientY;
  }, w = (b) => {
    f.current?.id === b.pointerId && (f.current = null);
  }, y = (b) => {
    const x = 8 / (h.current?.getBoundingClientRect().width || 296);
    b.key === "ArrowUp" ? (g({ ...c, y: c.y - x }), b.preventDefault()) : b.key === "ArrowDown" ? (g({ ...c, y: c.y + x }), b.preventDefault()) : b.key === "ArrowRight" ? (g({ ...c, x: c.x + x }), b.preventDefault()) : b.key === "ArrowLeft" ? (g({ ...c, x: c.x - x }), b.preventDefault()) : b.key === "+" || b.key === "=" ? (g({ ...c, scale: c.scale + 0.1 }), b.preventDefault()) : b.key === "-" && (g({ ...c, scale: c.scale - 0.1 }), b.preventDefault());
  };
  return K(() => () => {
    f.current = null;
  }, []), /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      className: `mds-photo-crop mds-photo-crop--${e}`,
      ...l,
      children: [
        /* @__PURE__ */ m(
          "div",
          {
            ref: h,
            className: "mds-photo-crop-stage",
            role: "application",
            "aria-label": `${n} · ${d("photo.crop.hint")}`,
            tabIndex: 0,
            onKeyDown: y,
            onPointerDown: v,
            onPointerMove: k,
            onPointerUp: w,
            onPointerCancel: w,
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
                    transform: `translate(${(-c.x * 100).toFixed(3)}cqw, ${(-c.y * 100).toFixed(3)}cqh) scale(${c.scale.toFixed(3)})`
                  }
                }
              ),
              /* @__PURE__ */ t("span", { className: "mds-photo-crop-frame", "aria-hidden": "true" })
            ]
          }
        ),
        /* @__PURE__ */ m("div", { className: "mds-photo-crop-zoom", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": d("photo.crop.zoomOut"),
              onClick: () => g({ ...c, scale: c.scale - 0.2 }),
              children: "−"
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-photo-crop-track",
              role: "slider",
              "aria-label": d("photo.crop.zoom"),
              "aria-valuemin": Rn,
              "aria-valuemax": ja,
              "aria-valuenow": Number(c.scale.toFixed(2)),
              tabIndex: 0,
              onKeyDown: y,
              children: /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-photo-crop-track-fill",
                  style: { inlineSize: `${(c.scale - Rn) / (ja - Rn) * 100}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": d("photo.crop.zoomIn"),
              onClick: () => g({ ...c, scale: c.scale + 0.2 }),
              children: "+"
            }
          )
        ] })
      ]
    }
  );
}
const j1 = Re.quality["menu-max-options"];
function Ws({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  layout: i,
  cells: o,
  allLabel: l,
  allFiltersLabel: u,
  appliedCount: p,
  onAllFilters: c,
  onCellOpen: h,
  onChipOpen: f,
  counter: g,
  className: v,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  if (i === "cells") {
    if (l === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      V1,
      {
        ref: y,
        cells: o ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: s,
        allLabel: l,
        allFiltersLabel: u,
        appliedCount: p,
        onAllFilters: c,
        onCellOpen: h,
        className: v,
        id: k,
        style: w,
        rest: b
      }
    );
  }
  if (i === "links" && e.length > 6)
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  return /* @__PURE__ */ t(
    Z1,
    {
      ref: y,
      leading: e,
      value: n,
      disabled: r,
      label: s,
      toggle: (A) => {
        const M = n.includes(A) ? n.filter((H) => H !== A) : [...n, A];
        a(M);
      },
      links: i === "links",
      counter: i === "links" ? void 0 : g,
      appliedCount: p,
      onAllFilters: c,
      onChipOpen: f,
      className: v,
      id: k,
      style: w,
      rest: b
    }
  );
}
function Z1({
  leading: e,
  value: n,
  disabled: a,
  label: r,
  toggle: s,
  links: i,
  counter: o,
  appliedCount: l,
  onAllFilters: u,
  onChipOpen: p,
  className: c,
  id: h,
  style: f,
  rest: g,
  ref: v
}) {
  const k = $(null), w = (b) => {
    k.current = b, typeof v == "function" ? v(b) : v && typeof v == "object" && (v.current = b);
  }, y = () => {
    const b = k.current;
    if (!b) return;
    const x = Re.layout["scroll-peek-min"], A = Re.layout["chip-gap"], M = b.querySelector(":scope > .mds-filter-chip");
    if (!M || b.scrollWidth <= b.clientWidth + 1) {
      M && M.classList.remove("mds-filter-chip--peek-lead"), b.scrollLeft = 0;
      return;
    }
    M.classList.add("mds-filter-chip--peek-lead");
    const H = b.getBoundingClientRect(), P = getComputedStyle(b).direction === "rtl", N = [...b.querySelectorAll(":scope > .mds-filter-chip")].map((C) => C.getBoundingClientRect()), S = N.filter((C) => P ? C.left < H.left - 1 && C.right > H.left : C.right > H.right + 1 && C.left < H.right)[0];
    if (S) {
      const C = P ? S.right - H.left : H.right - S.left;
      if (C >= x - 0.5) return;
      const B = Math.ceil(x - C);
      b.scrollLeft = b.scrollLeft + (P ? -B : B);
    } else {
      const C = N.filter((V) => V.left >= H.left && V.right <= H.right), B = C[C.length - 1], Z = B ? P ? B.left - H.left : H.right - B.right : 0, T = Math.ceil(Math.min(x + Z, x + A));
      b.scrollLeft = b.scrollLeft + (P ? -T : T);
    }
  };
  return Ce(y, [e, n]), K(() => {
    const b = k.current;
    if (!b || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => requestAnimationFrame(y));
    x.observe(b);
    for (const M of b.querySelectorAll(":scope > .mds-filter-chip"))
      x.observe(M);
    const A = document.fonts;
    return A && A.ready.then(() => y()), () => x.disconnect();
  }, []), /* @__PURE__ */ m(
    "div",
    {
      ref: w,
      id: h,
      style: f,
      className: ["mds-filter-chips", i ? "mds-filter-chips--links" : "", c].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      "data-ds-check": "filter-chips",
      ...g,
      children: [
        e.map((b) => /* @__PURE__ */ t(
          R1,
          {
            chip: b,
            selected: n.includes(b.value),
            disabled: a || b.disabled === !0,
            onToggle: s,
            onChipOpen: p
          },
          b.value
        )),
        o ? /* @__PURE__ */ t(
          E1,
          {
            label: o.label,
            count: l ?? 0,
            disabled: a === !0,
            onPress: u
          }
        ) : null
      ]
    }
  );
}
function R1({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r,
  onChipOpen: s
}) {
  const i = e.variant === "select", o = i && e.selectedLabel !== void 0, l = i ? o === !0 : n, { isPressed: u, pressProps: p } = ee({
    onPress: () => {
      i ? s?.(e) : r(e.value);
    },
    disabled: a
  }), c = [
    "mds-filter-chip",
    l ? "mds-filter-chip--selected" : "",
    u ? "mds-filter-chip--pressed" : "",
    i && e.open ? "mds-filter-chip--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: c,
      "aria-pressed": i ? void 0 : n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...p,
      children: [
        l && !i ? /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: i && e.selectedLabel !== void 0 ? e.selectedLabel : e.label }),
        i ? (
          // ف12: the arrow means «opens a list» alone — and rotates 180°
          // while that list is open (motion.duration.xs, FilterChips.css).
          // §3 names CaretDown 12 which is not a token size — the smallest
          // token size rides (14), the coordinator's own caret ruling.
          /* @__PURE__ */ t(kt, { size: 14, className: "mds-filter-chip-caret", "aria-hidden": "true" })
        ) : null
      ]
    }
  );
}
function E1({
  label: e,
  count: n,
  disabled: a,
  onPress: r
}) {
  const s = n > 0, { isPressed: i, pressProps: o } = ee({ onPress: () => r?.(), disabled: a }), l = [
    "mds-filter-chip",
    s ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : "",
    "mds-filter-chip--counter"
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": s === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...o,
      children: [
        /* @__PURE__ */ t(ad, { size: 16, className: "mds-filter-chip-counter-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: s ? `${e} · ${n}` : e })
      ]
    }
  );
}
function V1({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: s,
  label: i,
  allLabel: o,
  allFiltersLabel: l,
  appliedCount: u,
  onAllFilters: p,
  onCellOpen: c,
  className: h,
  id: f,
  style: g,
  rest: v
}) {
  const k = n.length > 4, w = k ? n.slice(0, 3) : n, [y, b] = R(null), x = $(null), A = (M, H) => {
    H === "" ? (r(a.filter((P) => P !== M.value)), M.menu?.onClear?.()) : r([...a.filter((P) => P !== M.value), H]), b(null);
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: (M) => {
        x.current = M, typeof e == "function" ? e(M) : e && (e.current = M);
      },
      id: f,
      style: g,
      className: ["mds-filter-cells", h].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips-cells",
      ...v,
      children: [
        w.map((M, H) => /* @__PURE__ */ t(
          I1,
          {
            cell: M,
            selectedValue: a.find((P) => P === M.value) ?? null,
            selectedLabel: M.selectedLabel,
            allLabel: o,
            disabled: s || M.disabled === !0,
            open: y === M.value,
            onOpenChange: (P) => b(P ? M.value : null),
            onChoose: (P) => A(M, P),
            onCellOpen: c
          },
          `cell-${H}`
        )),
        k && l ? /* @__PURE__ */ t(
          _1,
          {
            label: l,
            count: u ?? 0,
            allZeroLabel: o,
            disabled: s,
            onPress: p
          }
        ) : null
      ]
    }
  );
}
function I1({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: s,
  open: i,
  onOpenChange: o,
  onChoose: l,
  onCellOpen: u
}) {
  const { isPressed: p, pressProps: c } = ee({
    onPress: () => {
      g ? o(!i) : u?.(e);
    },
    disabled: s
  }), h = $(null), f = e.menu, g = !s && f !== void 0 && f.options.length <= j1, v = n !== null;
  if (e.shortLabel !== void 0 && e.selectedLabel === void 0)
    throw new Error("FilterChips: shortLabel needs its full name — set selectedLabel too (the reader hears it).");
  const k = e.label, w = v && a ? [k, a].join(d("sr.listSeparator")) : [k, r].join(d("sr.listSeparator")), y = [
    "mds-filter-cell",
    v ? "mds-filter-cell--selected" : "",
    p ? "mds-filter-cell--pressed" : "",
    i ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ m(
      "button",
      {
        ref: h,
        type: "button",
        className: y,
        disabled: s,
        "aria-haspopup": "listbox",
        "aria-expanded": i,
        "aria-label": w,
        "data-ds-check": "filter-cell",
        ...c,
        children: [
          /* @__PURE__ */ m("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: k }),
            g ? /* @__PURE__ */ t(kt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: v && e.shortLabel ? e.shortLabel : v && a ? a : r })
        ]
      }
    ),
    g && i ? /* @__PURE__ */ t(
      D1,
      {
        cellRef: h,
        menu: f,
        selectedValue: n,
        onChoose: l,
        onClose: () => o(!1)
      }
    ) : null
  ] });
}
function D1({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: s
}) {
  const i = $(null), o = $(null), [l, u] = R(null), [p, c] = R(!1), h = n.size, f = h === "wide" ? Re.size["menu-width-wide"] : h === "standard" ? Re.size["menu-width"] : null;
  Ce(() => {
    const w = e.current, y = i.current;
    if (!w || !y) return;
    const b = w.getBoundingClientRect(), x = window.innerWidth, A = window.innerHeight, M = Re.layout["screen-margin-phone"], H = Re.size["menu-min-width"], P = Re.layout["chip-gap"], N = f ?? Math.max(b.width, H, y.offsetWidth), S = (w.ownerDocument.documentElement.dir || "ltr") === "rtl";
    let C;
    if (S) {
      let L = Math.min(b.right, x - M);
      L - N < M && (L = Math.min(x - M, M + N)), C = L - N;
    } else
      C = b.left, C + N > x - M && (C = Math.max(M, x - M - N));
    const B = A - b.bottom, Z = y.offsetHeight, T = B < Z + P && b.top > Z + P, V = T ? A - b.top + P : b.bottom + P;
    if (u({ left: C, block: V, above: T }), c(f === null && Z > A * 0.7), f !== null && o.current) {
      const L = Math.max(0, A - b.bottom - P - M);
      o.current.style.maxHeight = `${Math.min(
        L,
        parseFloat(getComputedStyle(o.current).maxHeight) || L
      )}px`;
    }
  }, [e, n, f]), K(() => {
    l !== null && o.current && (o.current.querySelector('[aria-selected="true"]') ?? o.current.querySelector('[role="option"]'))?.focus();
  }, [l]), K(() => {
    const w = (y) => {
      y.key === "Escape" && s();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [s]);
  const g = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], v = (w) => {
    r(w), e.current?.focus();
  }, k = /* @__PURE__ */ t(J, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: o, role: "listbox", tabIndex: -1, children: g.map((w) => {
    const y = w.value !== "" && w.value === a;
    return /* @__PURE__ */ t(
      F1,
      {
        option: w,
        selected: y,
        stacked: f !== null,
        onChoose: () => v(w.value)
      },
      w.value
    );
  }) }) });
  return p ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: i, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: k }) }) : /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (w) => {
          w.preventDefault(), w.stopPropagation(), s();
        }
      }
    ),
    /* @__PURE__ */ t(
      "div",
      {
        className: [
          "mds-filter-menu",
          l ? "" : "mds-filter-menu--placing",
          l?.above ? "mds-filter-menu--above" : "",
          f !== null ? "mds-filter-menu--fixed" : "",
          h === "standard" ? "mds-filter-menu--width-standard" : "",
          h === "wide" ? "mds-filter-menu--width-wide" : ""
        ].filter(Boolean).join(" "),
        ref: i,
        role: "presentation",
        style: l ? { left: l.left, insetBlockStart: l.block } : void 0,
        children: k
      }
    )
  ] });
}
function F1({
  option: e,
  selected: n,
  stacked: a,
  onChoose: r
}) {
  const { isPressed: s, pressProps: i } = ee({ onPress: r, disabled: e.disabled === !0 }), o = [
    "mds-filter-menu-option",
    n ? "mds-filter-menu-option--selected" : "",
    s ? "mds-filter-menu-option--pressed" : "",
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
      ...i,
      children: a ? (
        /* §2.2: الاسم، وتحته الشرح — the name's line carries the chosen
           mark at its end, the explanation spans under it. */
        /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ m("span", { className: "mds-filter-menu-option-line", children: [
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
            n ? /* @__PURE__ */ t(We, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
          ] }),
          e.caption ? /* @__PURE__ */ t("span", { className: "mds-filter-menu-option-caption", children: e.caption }) : null
        ] })
      ) : /* @__PURE__ */ m(J, { children: [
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
        n ? /* @__PURE__ */ t(We, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
      ] })
    }
  );
}
function _1({
  label: e,
  count: n,
  allZeroLabel: a,
  disabled: r,
  onPress: s
}) {
  const { isPressed: i, pressProps: o } = ee({ onPress: () => s?.(), disabled: r }), l = [
    "mds-filter-cell",
    "mds-filter-cell--all",
    n > 0 ? "mds-filter-cell--selected" : "",
    i ? "mds-filter-cell--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: l,
      disabled: r,
      "data-ds-check": "filter-cell-all",
      ...o,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-filter-cell-name", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: e }),
          /* @__PURE__ */ t(kt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: n > 0 ? `· ${n}` : a })
      ]
    }
  );
}
const If = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips",
  "selectChips",
  "counterChip"
];
function rr({ children: e, className: n, id: a, style: r, ref: s, ...i }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      "data-ds-check": "well",
      ...i,
      children: e
    }
  );
}
const Df = [
  "default",
  "inSurface"
], On = 80, Us = Re.size["dot-signal"] / 2, O1 = Re.border["signal-line"], Vt = Us + O1 / 2;
function q1(e, n, a = "period") {
  const r = e.length, s = Math.min(...e), i = Math.max(...e), o = a === "zero" ? 0 : s, l = i - o, u = (h) => r === 1 ? On - Vt : Vt + h / (r - 1) * (On - 2 * Vt), p = (h) => l === 0 ? a === "zero" ? n - Vt : n / 2 : Vt + (1 - (h - o) / l) * (n - 2 * Vt);
  return { points: e.map((h, f) => `${u(f).toFixed(2)},${p(h).toFixed(2)}`).join(" "), endX: u(r - 1), endY: p(e[r - 1]) };
}
function Ys({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1,
  dotSize: o,
  baseline: l = "period"
}) {
  const u = s ?? Re.size["sparkline-height"], p = !r && e.length >= 1 ? q1(e, u, l) : null;
  return /* @__PURE__ */ m(
    "svg",
    {
      viewBox: `0 0 ${On} ${u}`,
      width: i ? "100%" : On,
      height: u,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        p && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: p.points,
            vectorEffect: i ? "non-scaling-stroke" : void 0
          }
        ) : null,
        p ? i ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${p.endX.toFixed(2)} ${p.endY.toFixed(2)} L ${p.endX.toFixed(2)} ${p.endY.toFixed(2)}`,
              strokeWidth: o ?? Re.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: p.endX, cy: p.endY, r: Us }) : null
      ]
    }
  );
}
function Ff({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  valueVariant: i = "number-lg",
  valueTone: o = "neutral",
  valueSlot: l = "number",
  trailing: u,
  draft: p,
  tone: c = "start",
  corner: h,
  contentHeight: f = !1,
  align: g = "start",
  direction: v,
  status: k,
  amountBand: w,
  empty: y = !1,
  landed: b,
  onLandedEnd: x,
  onPress: A,
  disabled: M = !1,
  className: H,
  id: P,
  style: N,
  ref: S,
  ...C
}) {
  const { isPressed: B, pressProps: Z } = ee({ onPress: () => A?.(), disabled: M });
  vt(b, x);
  const T = l !== "none", { hidden: V } = ze(), L = p !== void 0, I = s != null && typeof s != "string", U = s === void 0 ? we().missingGlyph : I ? s : V && L ? we().hiddenGlyph : s, E = hn(pn(typeof s == "string" ? s : void 0), {
    enabled: !I && !(V && L),
    raw: typeof s == "string" ? s : void 0
  }), D = (q) => q === void 0 ? we().missingGlyph : V && L ? we().hiddenGlyph : q, X = [
    "mds-tile",
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched. */
    h === void 0 ? `mds-tile--${c}` : "",
    /* القرار 79(أ) / ف8: contentHeight drops the fixed 152 floor —
     * the height follows the content and the row squares stretch to
     * the tallest (the grid's written align-items: stretch). */
    f ? "mds-tile--height-content" : "",
    /* القرار 88 (بطاقات المال §6): the money-tile variant + the
     * amount band (§2) — both classes carry CSS anatomy only; the
     * value itself is the host's Money node (size="inherit"). */
    g === "center" ? "mds-tile--center" : "",
    w ? `mds-tile--amount-${w}` : "",
    /* القرار 89 (micro-r3-2/5-funds §2/§8 — MICRO-FUNDS-1.0): the
     * EMPTY ghost — the dashed frame that keeps the second fund's
     * place («أضف الحساب»/«افصل الحساب»). CSS anatomy only; the word
     * and the sub-line are the label and the trailing. */
    y ? "mds-tile--empty" : "",
    B ? "mds-tile--pressed" : "",
    M ? "mds-tile--disabled" : "",
    H
  ].filter(Boolean).join(" "), ne = e ?? (v ? /* @__PURE__ */ t(
    "span",
    {
      className: [
        "mds-tile-money-circle",
        v === "in" ? "mds-tile-money-circle--in" : "mds-tile-money-circle--out",
        V ? "mds-tile-money-circle--hidden" : ""
      ].filter(Boolean).join(" "),
      children: v === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Gt, {})
    }
  ) : null);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: S,
      id: P,
      style: N,
      type: "button",
      className: X,
      disabled: M,
      "data-ds-exempt": M ? void 0 : "",
      ...h !== void 0 ? { "data-ds-corner": h } : {},
      ...Z,
      "data-ds-check": "tile",
      ...pt({ landed: b }),
      ...C,
      children: y ? (
        /* القرار 89 (micro-r3-2/5-funds §2 — MICRO-FUNDS-1.0): the ghost
         * card — the icon and the word (label) on one centered row, the
         * sub-line (trailing) under it, all inside the dashed frame; NO
         * name row, NO value slot, NO word-line reservation (the ghost
         * reads nothing — it IS the action: «أضف الحساب»/«افصل الحساب»). */
        /* @__PURE__ */ m("span", { className: "mds-tile-ghost", children: [
          /* @__PURE__ */ m("span", { className: "mds-tile-ghost-main", children: [
            e ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-icon", "aria-hidden": "true", children: e }) : null,
            /* @__PURE__ */ t("span", { className: "mds-tile-ghost-word", children: n })
          ] }),
          u ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-sub mds-type-caption", children: fe({ text: u }) }) : null
        ] })
      ) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ m("span", { className: "mds-tile-header", children: [
          ne ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: ne }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ m("span", { className: "mds-tile-content", children: [
          p ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            Ys,
            {
              values: p,
              hidden: V,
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
                i === "amount-row" ? "mds-tile-value--amount-row" : "",
                o === "problem" ? "mds-tile-value--problem" : "",
                E.n !== null ? "mds-value-swap" : ""
              ].filter(Boolean).join(" "),
              ...I ? {} : E.attrs,
              children: I ? U : /* @__PURE__ */ m(J, { children: [
                E.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: D(E.from ?? void 0) }) }, `o${E.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: D(typeof s == "string" ? s : void 0) }) }, `n${E.n ?? 0}`),
                E.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${E.n}`) : null
              ] })
            }
          ) : null,
          g === "center" || u ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: k ?? (u ? /* @__PURE__ */ t("span", { className: "mds-tile-line-text", children: fe({ text: u }) }) : null) }) : null
        ] })
      ] })
    }
  );
}
const _f = [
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
function z1(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Nn({ value: e }) {
  const { hidden: n } = ze(), r = e === void 0 ? we().missingGlyph : n ? we().hiddenGlyph : null, { whole: s, cents: i } = z1(e ?? we().missingGlyph), o = (e ?? "").length > 9, [l, u] = R(!1), p = $(null);
  return Ce(() => {
    const f = p.current, g = f?.closest(".mds-hero-amount") ?? f?.parentElement;
    if (!g || !f) return;
    const v = document.createElement("span");
    v.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", v.setAttribute("aria-hidden", "true"), v.dir = "ltr", v.textContent = r !== null ? r : `${s}${i}`;
    const k = f.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && v.appendChild(k.cloneNode(!0)), f.appendChild(v);
    const w = v.offsetWidth > g.clientWidth + 1;
    v.remove(), u((y) => y === w ? y : w);
  }), /* @__PURE__ */ t("span", { ref: p, className: `mds-hero-value ${o || l ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Ir({
  values: e,
  fill: n = !1,
  baseline: a
}) {
  const { hidden: r } = ze(), s = $(null), [i, o] = R(
    Re.size["hero-sparkline-height"]
  );
  return Ce(() => {
    if (!n) return;
    const l = s.current;
    if (!l) return;
    const u = () => {
      const c = l.getBoundingClientRect().height;
      c > 0 && o((h) => Math.abs(h - c) < 1 ? h : c);
    };
    if (u(), typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(u);
    return p.observe(l), () => p.disconnect();
  }, [n]), /* @__PURE__ */ t(
    "span",
    {
      ref: s,
      className: "mds-hero-sparkline" + (n ? " mds-hero-headline-spark" : ""),
      "aria-hidden": "true",
      children: /* @__PURE__ */ t(
        Ys,
        {
          values: e,
          hidden: r,
          height: n ? i : Re.size["hero-sparkline-height"],
          fullWidth: !0,
          baseline: a,
          lineClassName: "mds-hero-sparkline-line",
          dotClassName: "mds-hero-sparkline-dot",
          dotSize: Re.size["chart-now-point"]
        }
      )
    }
  );
}
function W1({ action: e }) {
  const { isPressed: n, pressProps: a } = ee({ onPress: e.onPress });
  return /* @__PURE__ */ m(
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
function Of({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: s,
  direction: i,
  debt: o,
  draft: l,
  draftScale: u,
  layout: p = "stack",
  actions: c,
  onDismiss: h,
  onChange: f,
  className: g,
  id: v,
  style: k,
  ref: w,
  ...y
}) {
  const { isPressed: b, pressProps: x } = ee({ onPress: () => h?.() }), { hidden: A } = ze(), M = a === "status", H = A && n !== void 0 && !M, P = hn(pn(n), {
    enabled: !M && !H && !r,
    raw: n,
    onAnchor: !0
  }), N = p === "headline", S = N ? (c ?? []).slice(0, 2) : [], C = $(null), [B, Z] = R(!1);
  Ce(() => {
    if (!N || !i) return;
    const L = C.current;
    if (!L) return;
    const I = () => {
      const D = C.current;
      if (!D) return;
      const X = D.querySelector(".mds-hero-headline-name"), ne = D.querySelector(".mds-hero-headline-diff");
      if (!X || !ne) {
        Z((oe) => oe === !1 ? oe : !1);
        return;
      }
      const q = ne.style.flexBasis;
      ne.style.flexBasis = "auto";
      const ie = X.getBoundingClientRect(), pe = ne.getBoundingClientRect(), ue = ie.height === 0 && pe.height === 0 ? !1 : pe.top >= ie.bottom - 2 || pe.bottom <= ie.top + 2;
      ne.style.flexBasis = q, Z((oe) => oe === ue ? oe : ue);
    };
    if (I(), document.fonts?.ready?.then(() => I()).catch(() => {
    }), typeof ResizeObserver > "u") return;
    const U = new ResizeObserver(I);
    if (U.observe(L), typeof MutationObserver > "u") return;
    const E = new MutationObserver(I);
    return E.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["style"]
    }), () => {
      U.disconnect(), E.disconnect();
    };
  }, [N, i, e]);
  const T = !M && !A && typeof n == "string" && (n.trim().startsWith("-") || n.trim().startsWith("−")), V = [
    "mds-hero-surface",
    M ? "mds-hero-surface--status" : "",
    N ? "mds-hero-surface--headline" : "",
    N && !S.length ? "mds-hero-surface--no-actions" : "",
    N && i ? "mds-hero-surface--with-diff" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "section",
    {
      ref: w,
      id: v,
      style: k,
      className: V,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...y,
      children: N ? (
        /* ============================================================
         * لوحة المؤشرات §2.1/§2.4 — ترتيب القسم 2 حرفياً: الاسم والفرق
         * والعين، فالرقم والمصدر، فخط التراكوتا (ما يبقى من الارتفاع)،
         * فالفاصل، فالزران (إن وجدا). التحميل (§2.2): الاسم ظاهر
         * والفرق والمصدر غائبان ومكان التراكوتا محجوز والفاصل ظاهر
         * والزران يعملان — فلا شيء يتحرك.
         * ========================================================== */
        /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              className: "mds-hero-headline",
              ref: C,
              "data-diff-below": B ? "on" : void 0,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-hero-headline-name mds-type-title-section", children: e }),
                r || !i ? null : /* @__PURE__ */ t("span", { className: "mds-hero-headline-diff mds-type-caption", children: i }),
                M ? null : /* @__PURE__ */ t(
                  fr,
                  {
                    className: "mds-hero-toggle",
                    onChange: f
                  }
                )
              ]
            }
          ),
          r ? /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount mds-hero-amount--headline", children: /* @__PURE__ */ t(re, { variant: "hero" }) }),
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-hero-headline-spark mds-hero-headline-spark--placeholder",
                "aria-hidden": "true"
              }
            )
          ] }) : /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ m("p", { className: "mds-hero-amount mds-hero-amount--headline", children: [
              /* @__PURE__ */ m(
                "span",
                {
                  className: "mds-hero-visual",
                  "aria-hidden": H || void 0,
                  children: [
                    /* @__PURE__ */ m(
                      "span",
                      {
                        className: [
                          "mds-hero-value-swap",
                          P.n !== null ? "mds-value-swap" : ""
                        ].filter(Boolean).join(" "),
                        ...P.attrs,
                        children: [
                          P.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-old",
                              children: /* @__PURE__ */ t(Nn, { value: P.from ?? void 0 })
                            },
                            `o${P.n}`
                          ) : null,
                          /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-new",
                              children: /* @__PURE__ */ t(Nn, { value: n })
                            },
                            `n${P.n ?? 0}`
                          ),
                          P.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-flash"
                            },
                            `f${P.n}`
                          ) : null
                        ]
                      }
                    ),
                    s && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: s }) : null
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
              H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: we().hidden }) : null
            ] }),
            l ? /* @__PURE__ */ t(Ir, { values: l, fill: !0, baseline: u }) : /* @__PURE__ */ t("span", { className: "mds-hero-headline-spark", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-hero-divider", "aria-hidden": "true" }),
          S.length ? /* @__PURE__ */ t(
            "div",
            {
              className: "mds-hero-actions",
              role: "group",
              "aria-label": d("hero.shortcutsSr"),
              children: S.map((L) => /* @__PURE__ */ t(W1, { action: L }, L.label))
            }
          ) : null
        ] })
      ) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ m("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          T ? /* @__PURE__ */ t(Le, { tone: "problem", label: d("money.badgeBelowZero") }) : null,
          M ? null : /* @__PURE__ */ t(
            fr,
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
          /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(re, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ m("p", { className: "mds-hero-amount", children: [
            M ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
              on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ t("span", { className: "mds-hero-visual", children: /* @__PURE__ */ t("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ m(
              "span",
              {
                className: "mds-hero-visual",
                "aria-hidden": H || void 0,
                children: [
                  /* @__PURE__ */ m(
                    "span",
                    {
                      className: [
                        "mds-hero-value-swap",
                        P.n !== null ? "mds-value-swap" : ""
                      ].filter(Boolean).join(" "),
                      ...P.attrs,
                      children: [
                        P.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-old",
                            children: /* @__PURE__ */ t(Nn, { value: P.from ?? void 0 })
                          },
                          `o${P.n}`
                        ) : null,
                        /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-new",
                            children: /* @__PURE__ */ t(Nn, { value: n })
                          },
                          `n${P.n ?? 0}`
                        ),
                        P.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-flash"
                          },
                          `f${P.n}`
                        ) : null
                      ]
                    }
                  ),
                  s && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: s }) : null
                ]
              },
              H ? "hidden" : "shown"
            ),
            H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: we().hidden }) : null
          ] }),
          i || o ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
            on-anchor-secondary), then « · », then the source link
            (caption-strong 13/20/600 on-anchor, underline) at the line's
            end. */
            /* @__PURE__ */ m("p", { className: "mds-hero-line", children: [
              i ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: i }) : null,
              i && o ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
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
          l ? /* @__PURE__ */ t(Ir, { values: l, baseline: u }) : null
        ] })
      ] })
    }
  );
}
const qf = [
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
function zf({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: o,
  children: l,
  onPress: u,
  landed: p,
  onLandedEnd: c,
  presence: h,
  onPresenceEnd: f,
  disabled: g = !1,
  className: v,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const { isPressed: x, pressProps: A } = ee({ onPress: () => u?.(), disabled: g });
  vt(p, c);
  const M = u !== void 0 || o !== void 0, H = l != null, P = o ? "a" : M ? "button" : "div", N = [
    "mds-object-card",
    x ? "mds-object-card--pressed" : "",
    g ? "mds-object-card--disabled" : "",
    H ? "mds-object-card--with-action" : "",
    M ? "" : "mds-object-card--passive",
    v
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: y, id: k, style: w, className: ["mds-object-card-wrap", g ? "mds-object-card-wrap--disabled" : "", v].filter(Boolean).join(" "), "data-ds-check": "object-card", ...pt({ id: k, landed: p, presence: h }), onAnimationEnd: jt(f), ...b, children: [
    /* @__PURE__ */ m(
      P,
      {
        className: N,
        href: o,
        type: P === "button" ? "button" : void 0,
        disabled: P === "button" ? g : void 0,
        ...M ? A : {},
        children: [
          /* @__PURE__ */ m("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Oe, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            i ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: i }) : null
          ] }),
          /* @__PURE__ */ m("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? fe({ text: r }) : r }) : null,
            s !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof s == "string" ? (
              /* ع4: أرقام القيمة وحدها في العزل المشترك والحرف خارجه —
                 عزل السطر كله بـbdi ltr كان يقلب «11:00 ص» إلى «ص 11:00». */
              fe({ text: s })
            ) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              s
            ) }) : null
          ] })
        ]
      }
    ),
    H ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: l }) : null
  ] });
}
const Wf = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function U1(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Y1({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: o,
  loading: l = !1,
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const { isPressed: g, pressProps: v } = ee({ onPress: () => o?.() }), { hidden: k } = ze(), w = Gn(a), y = k && !w && a !== void 0 && a !== null && !l, b = w ? null : a, x = hn(pn(b), {
    enabled: !y && !l && !w,
    raw: b
  }), A = ["mds-metric", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ref: h, id: p, style: c, className: A, "data-ds-check": "metric", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ m(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: we().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: we().hidden })
    ] }) : w ? /* @__PURE__ */ m(J, { children: [
      a,
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) : /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ m(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero",
            x.n !== null ? "mds-value-swap" : ""
          ].filter(Boolean).join(" "),
          ...x.attrs,
          children: [
            x.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: Dr(x.from) }, `o${x.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: Dr(b) }, `n${x.n ?? 0}`),
            x.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${x.n}`) : null
          ]
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !l ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: s }) : null,
    i && !l ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", g ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...v,
        children: i
      }
    ) : null
  ] });
}
function Dr(e) {
  const { whole: n, cents: a } = U1(e ?? "—");
  return /* @__PURE__ */ m("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const Uf = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Yf({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    Y1,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const Gf = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], ba = /* @__PURE__ */ new Set(), Gs = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Gs.seen = !0;
  },
  !0
);
const G1 = j("motion.press-cancel-px"), An = { current: null };
function Xf({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: s,
  children: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = $(null), f = $(null), g = $(null), [v, k] = R(e ? "shown" : "hidden"), [w, y] = R(e);
  e !== w && (y(e), e && v !== "shown" ? k("shown") : !e && v === "shown" && k("closing"));
  const b = v !== "hidden", x = v === "closing", [A, M] = R(!1), [H, P] = R(!1), [N, S] = R(!1), [C, B] = R(0), Z = $(a);
  K(() => {
    Z.current = a;
  }, [a]);
  const T = $(r);
  K(() => {
    T.current = r;
  }, [r]);
  const V = $(null), L = $(0), I = $(0), U = $(!1), E = $(!1), [D] = R(() => /* @__PURE__ */ Symbol("side-panel")), X = he(() => {
    const O = f.current;
    return !O || typeof window > "u" ? 1 : window.getComputedStyle(O).direction === "ltr" ? -1 : 1;
  }, []), ne = he((O) => {
    k("hidden"), M(!1), B(0), P(!1), S(!1), U.current = !1, V.current?.focus?.(), O && Z.current?.(), T.current?.();
  }, []), q = $(!1), ie = he(() => {
    E.current || (q.current = !0, k((O) => O === "shown" ? "closing" : O));
  }, []), pe = $(() => {
  });
  K(() => {
    pe.current = ie;
  }, [ie]);
  const ue = $(X);
  K(() => {
    ue.current = X;
  }, [X]), K(() => {
    if (v !== "closing") return;
    const O = q.current;
    q.current = !1;
    const xe = f.current, me = g.current;
    xe && (xe.style.transform = `translateX(${100 * ue.current()}%)`), me && (me.style.opacity = "0");
    let le = !1, F = null, Q = null, ce = null;
    const z = () => {
      le || _ || (_ = !0, F && Q && F.removeEventListener("transitionend", Q), ce !== null && clearTimeout(ce), ne(O));
    };
    let _ = !1;
    const G = typeof requestAnimationFrame == "function" ? (te) => requestAnimationFrame(te) : (te) => setTimeout(te, 0), de = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", Me = parseFloat(de), Y = Number.isNaN(Me) ? 0 : Math.ceil((de.includes("ms") ? Me : Me * 1e3) * 4) + 120;
    return ce = setTimeout(z, Y), G(() => {
      if (le) return;
      if (F = f.current, !F) {
        z();
        return;
      }
      const ve = (typeof getComputedStyle == "function" ? getComputedStyle(F) : null)?.transitionDuration ?? "";
      if (!(ve && ve !== "0s" && ve !== "")) {
        z();
        return;
      }
      const Qe = String(ve).split(",");
      let Ge = 0;
      for (const tt of Qe) {
        const Je = parseFloat(tt);
        Number.isNaN(Je) || (Ge = Math.max(Ge, tt.includes("ms") ? Je : Je * 1e3));
      }
      Q = (tt) => {
        tt.target === F && z();
      }, ce !== null && clearTimeout(ce), ce = setTimeout(z, Math.ceil(Ge * 1.25) + 40), F.addEventListener("transitionend", Q);
    }), () => {
      le = !0, F && Q && F.removeEventListener("transitionend", Q), ce !== null && clearTimeout(ce);
    };
  }, [v, ne]), K(() => {
    if (!b) return;
    if (E.current = n, ba.add(D), n || Ic(D), L.current = performance.now(), typeof document < "u") {
      const le = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", F = parseFloat(le);
      I.current = Number.isNaN(F) ? 0 : le.includes("ms") ? F : F * 1e3;
    }
    let O = null;
    const xe = h.current;
    if (!n && xe && typeof window < "u" && typeof document < "u" && window.getComputedStyle(xe).position === "fixed") {
      O = [];
      let me = xe.parentElement;
      for (; me; ) {
        for (const le of Array.from(me.parentElement?.children ?? []))
          le !== me && le instanceof HTMLElement && !le.contains(xe) && (le.setAttribute("inert", ""), O.push(le));
        me = me.parentElement;
      }
    }
    return () => {
      if (ba.delete(D), n || Dc(D), O) for (const me of O) me.removeAttribute("inert");
    };
  }, [b, D]), K(() => {
    if (!b || !e || v === "closing") return;
    const O = document.activeElement ?? null;
    O && h.current && !h.current.contains(O) && (V.current = O);
  }, [b]), K(() => {
    if (!b || v === "closing") return;
    const O = f.current, xe = g.current;
    O && (O.style.transform = ""), xe && (xe.style.opacity = "");
    const me = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (F) => setTimeout(() => F(performance.now()), 0), le = me(() => {
      me(() => M(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(le);
    };
  }, [b, v]), K(() => {
    if (!A || !b || v === "closing" || E.current) return;
    const O = f.current;
    if (!O) return;
    const xe = O;
    let me = !1;
    const le = () => {
      me || (me = !0, O.removeEventListener("transitionend", F), clearTimeout(_), xe.focus?.());
    }, F = (ae) => {
      ae.target === O && le();
    }, ce = (typeof getComputedStyle == "function" ? getComputedStyle(O) : null)?.transitionDuration ?? "", z = ce && ce !== "0s" && ce !== "";
    let _ = setTimeout(() => {
    }, 0);
    if (!z)
      return le(), clearTimeout(_), () => {
      };
    let G = 0;
    for (const ae of String(ce).split(",")) {
      const de = parseFloat(ae);
      Number.isNaN(de) || (G = Math.max(G, ae.includes("ms") ? de : de * 1e3));
    }
    return _ = setTimeout(le, Math.ceil(G * 1.25) + 40), O.addEventListener("transitionend", F), () => {
      me = !0, O.removeEventListener("transitionend", F), clearTimeout(_);
    };
  }, [A, x, b]), K(() => {
    if (!b || v === "closing") return;
    const O = f.current;
    if (!O) return;
    const xe = (me) => {
      if (me.key !== "Tab") return;
      const le = Array.from(
        O.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (_) => _.getAttribute("aria-hidden") !== "true" && !_.hasAttribute("inert") && window.getComputedStyle(_).visibility !== "hidden"
      );
      if (!le.length) return;
      const F = le[0], Q = le[le.length - 1], ce = document.activeElement, z = ce !== null && O.contains(ce);
      me.shiftKey && (!z || ce === F) ? (me.preventDefault(), Q.focus()) : !me.shiftKey && (!z || ce === Q) && (me.preventDefault(), F.focus());
    };
    return O.addEventListener("keydown", xe), () => O.removeEventListener("keydown", xe);
  }, [b, v]), K(() => {
    const O = (xe) => {
      if (xe.key !== "Escape" || !b || v === "closing" || E.current) return;
      const me = f.current;
      if (!me) return;
      let le = null;
      for (const Q of ba) le = Q;
      if (le !== D) return;
      const F = me.getBoundingClientRect();
      if (F.width > 0 && typeof document.elementFromPoint == "function") {
        const Q = F.left + F.width / 2, ce = F.top + Math.min(F.height / 2, 400), z = document.elementFromPoint(Q, ce);
        if (z && !me.contains(z) && !(h.current?.contains(z) ?? !1)) return;
      }
      ie();
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [b, v, D, ie]);
  const oe = $(null), be = () => f.current?.getBoundingClientRect().width ?? 0, Te = (O) => {
    if (!E.current && !(O.pointerType === "mouse" && O.button !== 0) && (oe.current = {
      id: O.pointerId,
      startX: O.clientX,
      startY: O.clientY,
      lastX: O.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, v === "closing")) {
      const xe = f.current;
      xe && (xe.style.transform = C ? `translateX(${C}px)` : "");
      const me = g.current;
      me && (me.style.opacity = ""), q.current = !1, k("shown"), M(!0);
    }
  };
  K(() => {
    const O = (le) => {
      const F = oe.current;
      if (!F || F.id !== le.pointerId || v === "closing") return;
      const Q = le.clientX - F.startX, ce = le.clientY - F.startY, z = X();
      if (!F.locked)
        if (A && Math.abs(Q) >= G1 && Math.abs(Q) > Math.abs(ce))
          F.locked = !0, U.current = !0, P(!0);
        else
          return;
      const _ = performance.now(), G = _ - F.lastT;
      G > 0 && (F.velocity = z * (le.clientX - F.lastX) / G), F.lastX = le.clientX, F.lastT = _;
      const ae = z * Q;
      let de;
      ae >= 0 ? de = ae : de = Math.max(-24, ae * 0.25), B(de);
      const Me = be(), Y = g.current;
      Y && Me > 0 && (Y.style.opacity = String(Math.max(0, Math.min(1, 1 - de / Me))));
    }, xe = () => {
      const le = oe.current;
      if (!le || (oe.current = null, !le.locked)) return;
      P(!1);
      const F = be(), Q = C, ce = F > 0 && Q > F * 0.3, z = le.velocity > 0.6;
      if (ce || z)
        ie();
      else {
        B(0), S(!0);
        const _ = g.current;
        _ && (_.style.opacity = "");
        const G = f.current, ae = () => {
          S(!1), G && G.removeEventListener("transitionend", de);
        }, de = (Me) => {
          Me.target === G && ae();
        };
        G && typeof G.addEventListener == "function" && (G.addEventListener("transitionend", de), setTimeout(ae, 400));
      }
    }, me = () => {
      const le = oe.current;
      if (!le || (oe.current = null, !le.locked)) return;
      P(!1), B(0), S(!0);
      const F = g.current;
      F && (F.style.opacity = ""), setTimeout(() => S(!1), 400);
    };
    return window.addEventListener("pointermove", O), window.addEventListener("pointerup", xe), window.addEventListener("pointercancel", me), () => {
      window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", xe), window.removeEventListener("pointercancel", me);
    };
  }, [v, A, C, X, ie]);
  const Ae = (O) => {
    U.current && (O.preventDefault(), O.stopPropagation(), U.current = !1);
  }, { density: Ze } = Ua(), ge = [
    "mds-side-panel",
    Ze === "large" ? "mds-side-panel--driver" : "",
    A && !x ? "mds-side-panel--open" : "",
    x ? "mds-side-panel--closing" : "",
    H ? "mds-side-panel--dragging" : "",
    N ? "mds-side-panel--returning" : "",
    o
  ].filter(Boolean).join(" ");
  return b ? /* @__PURE__ */ m(
    "div",
    {
      ref: (O) => {
        h.current = O, O && (O.close = () => pe.current()), typeof p == "function" ? p(O) : p && (p.current = O);
      },
      id: l,
      style: u,
      className: ge,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": s,
      "data-ds-check": "side-panel",
      ...c,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            ref: g,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (O) => {
              An.current = O.pointerId;
            },
            onPointerUp: (O) => {
              An.current === O.pointerId && (An.current = null, !(performance.now() - L.current < I.current) && ie());
            },
            onPointerCancel: () => {
              An.current = null;
            },
            onClick: () => {
              Gs.seen || performance.now() - L.current < I.current || ie();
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
            onPointerDown: Te,
            onClickCapture: Ae,
            children: i
          }
        )
      ]
    }
  ) : null;
}
const Kf = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], X1 = j("motion.brand.invite.tip-ms"), K1 = j("quality.invite-tip-tap-guard-ms"), Q1 = j("motion.press-cancel-px"), J1 = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function Fr() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of J1)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function em(e, n) {
  if (typeof document > "u" || typeof document.elementsFromPoint != "function") return !1;
  const a = [
    [e.left + 1, e.top + 1],
    [e.left + e.width - 1, e.top + 1],
    [e.left + 1, e.top + e.height - 1],
    [e.left + e.width - 1, e.top + e.height - 1],
    [e.left + e.width / 2, e.top + e.height / 2]
  ];
  for (const [r, s] of a)
    for (const i of document.elementsFromPoint(r, s)) {
      const o = i;
      if (!(n && (i === n || n.contains(o))) && o.closest("[data-ds-ask-tip]") === null && (o.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null || o.closest(".mds-money, .mds-metric, [data-ds-value]") !== null))
        return !0;
    }
  return !1;
}
function Qf({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: s = !1,
  onInviteEnd: i,
  inviteAllowed: o,
  inviteTip: l,
  inviteTipAllowed: u,
  onInviteTipEnd: p,
  className: c,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const k = $(null), [w, y] = R("idle"), [b, x] = R(null), A = $(null), M = $({ inviteTip: l, inviteTipAllowed: u, onInviteTipEnd: p, onPress: n });
  K(() => {
    M.current = { inviteTip: l, inviteTipAllowed: u, onInviteTipEnd: p, onPress: n };
  });
  const H = $([]), P = $(0), N = $(!0), S = $(!1), C = $(null), B = he(() => {
    H.current.forEach((_) => window.clearTimeout(_)), H.current = [];
  }, []), Z = he(
    (_) => {
      if (!(!S.current && _ !== "blocked") && (B(), !N.current)) {
        if (N.current = !0, S.current = !1, M.current.onInviteTipEnd?.(_), _ === "opened" && M.current.onPress?.(), _ === "blocked") {
          y("idle"), x(null);
          return;
        }
        y((G) => G === "idle" ? G : "leaving"), H.current.push(window.setTimeout(() => {
          y("idle"), x(null);
        }, jn + 60));
      }
    },
    [B]
  ), T = he(() => {
    const _ = M.current;
    if (_.inviteTip && _.inviteTipAllowed !== !1) {
      if (Fr()) {
        _.onInviteTipEnd?.("blocked");
        return;
      }
      N.current = !1, S.current = !0, x(null), y("measuring");
    }
  }, []);
  K(() => B, [B]);
  const [V, L] = R(!0);
  K(() => {
    const _ = () => {
      const G = k.current?.closest(".mds-context-bar"), ae = G ? G.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      L((de) => de === ae >= 360 ? de : ae >= 360);
    };
    return _(), window.addEventListener("resize", _), () => window.removeEventListener("resize", _);
  }, []);
  const [I, U] = R(!1), E = $(r);
  K(() => {
    const _ = E.current;
    if (E.current = r, !_ || r) return;
    U(!0);
    const G = window.setTimeout(() => U(!1), jn);
    return () => window.clearTimeout(G);
  }, [r]);
  const D = V && (r || I), [X, ne] = R(!1), q = $(!1);
  K(() => {
    q.current = X;
  });
  const [ie, pe] = R(!1), [ue, oe] = R(s);
  ue !== s && (oe(s), s || pe(!1));
  const be = $(!1), Te = !s || ie ? "idle" : X ? "playing" : "waiting", Ae = $([]), Ze = he(() => {
    Ae.current.forEach((_) => window.clearTimeout(_)), Ae.current = [];
  }, []), ge = he(
    (_) => {
      Ze();
      const G = k.current?.querySelector("svg");
      if (G)
        if (_)
          G.style.transition = "none", G.style.transform = "";
        else {
          const ae = getComputedStyle(G).transform;
          G.style.transition = "none", G.style.transform = ae === "none" ? "" : ae, G.getBoundingClientRect(), G.style.transition = `transform ${jn}ms var(--ds-motion-ease-move, ease)`, G.style.transform = "rotate(0deg)";
        }
      ne(!1), q.current = !1, be.current = !1, pe(!0), i?.(_), _ && T();
    },
    [Ze, i, T]
  );
  K(() => {
    if (!s) return;
    be.current = !0;
    let _ = 0;
    const G = () => (_ = window.setTimeout(() => {
      if (o && !o()) {
        Ae.current.push(G());
        return;
      }
      ae();
    }, mt.idle), _), ae = () => {
      ne(!0), q.current = !0;
      const Y = k.current?.querySelector("svg");
      Y && (Y.style.transition = `transform ${mt.ms}ms var(--ds-motion-ease-move, ease)`, Y.style.transform = `rotate(${mt.turn}deg)`);
      const te = mt.ms + mt["signal-extra"];
      Ae.current.push(window.setTimeout(() => ge(!0), te + 20));
    }, de = () => {
      !be.current || q.current || (window.clearTimeout(_), Ae.current.push(G()));
    }, Me = () => {
      be.current && document.hidden && ge(!1);
    };
    return Ae.current.push(G()), Ae.current.push(
      window.setTimeout(() => {
        be.current && !q.current && ge(!1);
      }, mt["max-wait"])
    ), window.addEventListener("pointerdown", de, !0), window.addEventListener("scroll", de, !0), window.addEventListener("keydown", de, !0), document.addEventListener("visibilitychange", Me), () => {
      window.removeEventListener("pointerdown", de, !0), window.removeEventListener("scroll", de, !0), window.removeEventListener("keydown", de, !0), document.removeEventListener("visibilitychange", Me), Ze(), be.current = !1, q.current = !1;
    };
  }, [s]), Ce(() => {
    if (w !== "measuring") return;
    const _ = k.current, G = A.current, ae = G?.querySelector(".mds-ask-tip-body");
    if (!_ || !G || !ae) {
      N.current = !0, S.current = !1, y("idle");
      return;
    }
    const de = _.querySelector(".mds-ask-symbol"), Y = (_.querySelector(".mds-ask-face") ?? _).getBoundingClientRect(), te = de ? de.getBoundingClientRect() : Y, ve = document.documentElement.clientWidth || Y.right, Pe = getComputedStyle(_), Qe = parseFloat(Pe.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, Ge = ae.offsetWidth, tt = te.left + te.width / 2, Je = Math.max(Qe, Math.min(tt - Ge / 2, ve - Qe - Ge)), St = Y.bottom, Xt = Math.max(0, tt - Je), xt = G.offsetHeight || 24;
    if (em({ left: Je, top: St + 4, width: Math.max(Ge, 1), height: Math.max(xt - 4, 1) }, G)) {
      Z("blocked");
      return;
    }
    x({ left: Je, top: St, arrowX: Xt }), y("showing"), P.current = performance.now(), H.current.push(window.setTimeout(() => Z("timeout"), X1));
  }, [w, Z]), K(() => {
    if (w !== "showing") return;
    const _ = (Y) => {
      const te = Y.target;
      if (!te) return;
      const Pe = A.current?.querySelector(".mds-ask-tip-body");
      Pe instanceof Node && (Pe === te || Pe.contains(te)) || k.current?.contains(te) || Z("dismissed");
    }, G = () => Z("dismissed"), ae = () => Z("dismissed"), de = (Y) => {
      const te = Y.target;
      te && (te.tagName === "INPUT" || te.tagName === "TEXTAREA" || te.tagName === "SELECT" || te.isContentEditable) && Z("interrupted");
    }, Me = window.setInterval(() => {
      Fr() && Z("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", _, !0), window.addEventListener("scroll", G, !0), window.addEventListener("keydown", ae, !0), document.addEventListener("focusin", de, !0), () => {
      window.clearInterval(Me), window.removeEventListener("pointerdown", _, !0), window.removeEventListener("scroll", G, !0), window.removeEventListener("keydown", ae, !0), document.removeEventListener("focusin", de, !0);
    };
  }, [w, Z]);
  const O = (_) => {
    if (_.stopPropagation(), C.current = { x: _.clientX, y: _.clientY }, performance.now() - P.current < K1) {
      Z("dismissed");
      return;
    }
  }, xe = (_) => {
    _.stopPropagation();
    const G = C.current;
    if (C.current = null, !G) return;
    Math.hypot(_.clientX - G.x, _.clientY - G.y) < Q1 ? Z("opened") : Z("dismissed");
  }, me = he(() => {
    if (S.current) {
      Z("opened");
      return;
    }
    q.current && ge(!1), n?.();
  }, [ge, n, Z]), { isPressed: le, pressProps: F } = ee({ onPress: me, onLongPress: a }), Q = he(
    (_) => {
      _.key !== "Enter" && _.key !== " " || (_.preventDefault(), q.current && ge(!1), n?.());
    },
    [ge, n]
  ), ce = d(e ? "sr.askUnread" : "sr.ask"), z = he(
    (_) => {
      k.current = _, typeof g == "function" ? g(_) : g && (g.current = _);
    },
    [g]
  );
  return /* @__PURE__ */ m(
    "button",
    {
      ref: z,
      id: h,
      type: "button",
      className: ["mds-ask-button", c].filter(Boolean).join(" "),
      "aria-label": ce,
      "data-ds-check": "ask-button",
      "data-pressed": le ? "" : void 0,
      "data-ds-invite": Te === "idle" ? void 0 : Te,
      "data-ds-ask-labeled": D ? "" : void 0,
      "data-ds-ask-label-fold": I ? "true" : void 0,
      style: { ...Lc(), ...f },
      onKeyDown: Q,
      ...F,
      ...v,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ m("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t(mn, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          D ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: d("ask.label") }) : null
        ] }),
        w !== "idle" ? /* @__PURE__ */ m(
          "span",
          {
            ref: A,
            "data-ds-ask-tip": "",
            "aria-hidden": "true",
            className: [
              "mds-ask-tip",
              w === "showing" ? "mds-ask-tip--in" : "",
              w === "leaving" ? "mds-ask-tip--out" : ""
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
                  onPointerDown: O,
                  onPointerUp: xe,
                  children: l
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
const Jf = [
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
function e8({
  value: e = 0,
  variant: n = "dot",
  label: a,
  onPress: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const { isPressed: p, pressProps: c } = ee({ onPress: r }), h = $(e), f = $(null);
  K(() => {
    const y = e > h.current;
    if (h.current = e, !y || n !== "count") return;
    const b = f.current;
    if (!b || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    b.classList.remove("mds-notifications-bell--swing"), b.offsetWidth, b.classList.add("mds-notifications-bell--swing");
    const A = () => b.classList.remove("mds-notifications-bell--swing");
    b.addEventListener("animationend", A);
    const M = setTimeout(A, j("motion.bell-swing.ms") + 60);
    return () => {
      b.removeEventListener("animationend", A), clearTimeout(M);
    };
  }, [e, n]);
  const g = n === "count" ? qt(e, on.newNotifications) : qt(e, on.unread), v = a ?? (e > 0 ? d("sr.notificationsCount", { counted: g }) : d("sr.notifications")), k = e > 9 ? "9+" : String(e), w = [
    "mds-notifications-button",
    n === "count" ? "mds-notifications-button--count" : "",
    p ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: i,
      style: o,
      type: "button",
      className: w,
      "aria-label": v,
      "data-ds-check": "notifications-button",
      ...u,
      ...c,
      children: n === "count" ? /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t("span", { className: "mds-notifications-tile", children: /* @__PURE__ */ t("span", { className: "mds-notifications-bell", ref: f, children: /* @__PURE__ */ t(Ha, {}) }) }),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-count", "aria-hidden": "true", children: k }) : null
      ] }) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t(Ha, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ] })
    }
  );
}
const t8 = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "countVariant",
  "countNinePlus",
  "swingOnArrival"
];
function n8({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: s,
  target: i = "sheet",
  appearance: o = "default",
  expanded: l,
  onPress: u,
  className: p,
  id: c,
  style: h,
  ref: f,
  ...g
}) {
  const { isPressed: v, pressProps: k } = ee({ onPress: u }), w = o === "panel", y = [
    "mds-project-switcher",
    w ? "mds-project-switcher--panel" : "",
    v ? "mds-project-switcher--pressed" : "",
    p
  ].filter(Boolean).join(" "), b = i === "panel" || w ? !0 : !a;
  return /* @__PURE__ */ m(
    "button",
    {
      ref: f,
      id: c,
      style: h,
      type: "button",
      className: y,
      "data-ds-check": "project-switcher",
      "aria-haspopup": i === "panel" ? "dialog" : void 0,
      "aria-expanded": l,
      ...g,
      ...k,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-project-switcher-mark", children: /* @__PURE__ */ t(
          Oe,
          {
            size: "sm",
            variant: "canvas",
            value: e,
            src: r === "person" ? s : void 0
          }
        ) }),
        /* @__PURE__ */ m("span", { className: "mds-project-switcher-text", children: [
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
        b ? /* @__PURE__ */ t(
          kt,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              w && l ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const a8 = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
], tm = j("quality.search-debounce-ms"), nm = j("motion.exit.md");
function r8({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: s,
  search: i,
  query: o,
  results: l,
  recent: u,
  onRecentPress: p,
  onRecentRemove: c,
  searchState: h = "idle",
  applied: f,
  onClearApplied: g,
  onMore: v,
  className: k,
  id: w,
  style: y,
  ref: b,
  children: x,
  ...A
}) {
  const [M, H] = R(!1), [P, N] = R(""), [S, C] = R(null), B = $(null), Z = $(null), T = $(null), V = $(null), L = $(null), I = $(null), U = $({ L: 0, R: 0 }), E = $(null), D = $(!0), X = dt(), [ne, q] = R(!1);
  Ce(() => {
    const ae = Z.current;
    if (!ae || typeof ResizeObserver > "u") return;
    const de = 20 + j("layout.button-icon-gap"), Me = () => {
      const te = ae.clientWidth - ae.scrollWidth;
      q((ve) => ve ? te < de : te < 0);
    };
    Me();
    const Y = new ResizeObserver(Me);
    return Y.observe(ae), typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(() => Me()).catch(() => {
    }), () => Y.disconnect();
  }, [M, s]);
  const ie = he(
    (ae) => {
      H(!1), C(null), N(""), I.current !== null && clearTimeout(I.current), ae && i?.onCancel?.();
    },
    [i]
  ), pe = he(() => {
    E.current !== null && (window.clearTimeout(E.current), E.current = null), ie(D.current);
  }, [ie]), ue = he(
    (ae) => {
      if (!M) return;
      if (D.current = ae, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ie(ae);
        return;
      }
      const { L: Me, R: Y } = U.current;
      C({ mode: "closing", L: Me, R: Y }), E.current !== null && window.clearTimeout(E.current), E.current = window.setTimeout(pe, nm + 120);
    },
    [M, ie, pe]
  );
  K(
    () => () => {
      E.current !== null && window.clearTimeout(E.current);
    },
    []
  ), K(() => {
    if (!M) return;
    const ae = (de) => {
      de.key === "Escape" && ue(!0);
    };
    return window.addEventListener("keydown", ae), () => window.removeEventListener("keydown", ae);
  }, [M, ue]);
  const oe = () => {
    P && (I.current !== null && clearTimeout(I.current), i?.onQueryChange?.(P), i?.onSubmit?.(P));
  }, be = () => {
    if (M) return;
    let ae = 0, de = 0;
    const Me = T.current?.getBoundingClientRect(), Y = L.current;
    if (Me && Y) {
      const te = window.getComputedStyle(Y), ve = Y.getBoundingClientRect(), Pe = parseFloat(te.paddingLeft) || 0, Qe = parseFloat(te.paddingRight) || 0;
      ae = Math.max(0, Me.left - (ve.left + Pe)), de = Math.max(0, ve.right - Qe - Me.right);
    }
    U.current = { L: ae, R: de }, N(o ?? ""), ci(() => {
      H(!0), C({ mode: "from", L: ae, R: de });
    }), i?.onOpen?.(), B.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        C((te) => te && te.mode === "from" ? { ...te, mode: "open" } : te);
      });
    });
  }, Te = (ae) => {
    N(ae), I.current !== null && clearTimeout(I.current), I.current = setTimeout(() => i?.onQueryChange?.(ae), tm);
  }, { isPressed: Ae, pressProps: Ze } = ee({ onPress: be }), { isPressed: ge, pressProps: O } = ee({ onPress: () => ue(!0) }), { isPressed: xe, pressProps: me } = ee({ onPress: v }), { isPressed: le, pressProps: F } = ee({
    onPress: () => {
      N(""), I.current !== null && clearTimeout(I.current), i?.onQueryChange?.(""), B.current?.focus();
    }
  }), { pressProps: Q } = ee({ onPress: () => i?.onQueryChange?.(P) }), { pressProps: ce } = ee({ onPress: () => g?.() }), z = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    M ? "mds-context-bar--searching" : "",
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    M && S?.mode === "closing" ? "mds-context-bar--closing" : "",
    k
  ].filter(Boolean).join(" "), _ = M && (h !== "idle" || !!l), G = M && !P && !!u?.length;
  return /* @__PURE__ */ m(
    "div",
    {
      ref: (ae) => {
        L.current = ae, typeof b == "function" ? b(ae) : b && (b.current = ae);
      },
      id: w,
      style: y,
      className: z,
      role: "banner",
      "aria-label": s,
      "data-ds-check": "context-bar",
      ...A,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": M || void 0, children: e ?? x }),
        /* @__PURE__ */ m("div", { className: "mds-context-bar-center", children: [
          i ? /* @__PURE__ */ t(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                M ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ m(
                "button",
                {
                  ref: T,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    ne ? "mds-context-bar-box--icon-hidden" : "",
                    Ae ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": s,
                  "aria-describedby": X,
                  "aria-hidden": M || void 0,
                  inert: M || void 0,
                  ...Ze,
                  children: [
                    ne ? null : /* @__PURE__ */ t(bs, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: Z, className: "mds-context-bar-name", children: s }),
                    /* @__PURE__ */ t("span", { id: X, className: "mds-context-bar-hint", children: d("search.openHint", { screen: s }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: Z, className: "mds-context-bar-name mds-context-bar-name--bare", children: s }) }),
          M ? /* @__PURE__ */ m(
            "div",
            {
              ref: V,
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
              onTransitionEnd: (ae) => {
                ae.propertyName === "clip-path" && S?.mode === "closing" && pe();
              },
              children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: B,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: d("search.placeholder", { screen: s }),
                    value: P,
                    onChange: (ae) => Te(ae.target.value),
                    onKeyDown: (ae) => {
                      ae.key === "Enter" && oe();
                    },
                    "aria-label": d("search.placeholder", { screen: s })
                  }
                ),
                P ? /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      le ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": d("sr.clearSearch"),
                    ...F,
                    children: /* @__PURE__ */ t(Tt, {})
                  }
                ) : null
              ]
            }
          ) : null,
          M ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-cancel",
                ge ? "mds-context-bar-cancel--pressed" : ""
              ].filter(Boolean).join(" "),
              ...O,
              children: d("button.cancel")
            }
          ) : null
        ] }),
        /* @__PURE__ */ m("div", { className: "mds-context-bar-end", "aria-hidden": M || void 0, children: [
          n,
          a === "sub" && v ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                xe ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": d("sr.more"),
              ...me,
              children: /* @__PURE__ */ t(Ka, {})
            }
          ) : null
        ] }),
        M ? (
          /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
             يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
             الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
          /* @__PURE__ */ m("div", { className: "mds-context-bar-below", children: [
            G ? /* @__PURE__ */ m("div", { className: "mds-context-bar-recent", children: [
              /* @__PURE__ */ t("p", { className: "mds-context-bar-recent-title mds-type-caption-strong", children: d("search.recentTitle") }),
              u.slice(0, 5).map((ae) => /* @__PURE__ */ t(am, { text: ae, onPress: p, onRemove: c }, ae))
            ] }) : null,
            _ ? /* @__PURE__ */ m("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
              h === "loading" ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                /* @__PURE__ */ t("div", { className: "mds-context-bar-loading", "aria-hidden": "true", children: [0, 1, 2].map((ae) => /* @__PURE__ */ t(re, { variant: "body", className: "mds-context-bar-loading-row" }, ae)) })
              ) : null,
              h === "empty" ? /* @__PURE__ */ m("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: d("search.empty", { query: P, screen: s }) }),
                /* @__PURE__ */ t("p", { className: "mds-type-caption", children: d("search.emptyHint") })
              ] }) : null,
              h === "error" ? /* @__PURE__ */ m("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: d("search.error") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "mds-context-bar-retry",
                    ...Q,
                    children: d("button.retry")
                  }
                )
              ] }) : null,
              l
            ] }) : null
          ] })
        ) : f ? /* @__PURE__ */ m("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ t("span", { className: "mds-context-bar-applied-text mds-type-caption", children: d("search.applied", { query: f }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": d("sr.clearSearch"),
              ...ce,
              children: /* @__PURE__ */ t(Tt, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function am({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: s } = ee({ onPress: () => n?.(e) }), { pressProps: i } = ee({ onPress: () => a?.(e) });
  return /* @__PURE__ */ m("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ m("button", { type: "button", className: "mds-context-bar-recent-hit", ...s, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ja, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": d("sr.removeRecent", { text: e }),
        ...i,
        children: /* @__PURE__ */ t(Ut, { size: 20 })
      }
    ) : null
  ] });
}
const s8 = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function rm({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function i8({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: s,
  onPress: i,
  className: o,
  ref: l,
  ...u
}) {
  const { isPressed: p, pressProps: c } = ee({ onPress: i }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    p ? "mds-tab--pressed" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      ref: l,
      type: "button",
      role: "tab",
      className: h,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && s ? s : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...u,
      ...c,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(rm, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function o8({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = ms.toArray(e), p = u.some(
    (h) => h && typeof h == "object" && "props" in h && h.props.selected !== void 0
  ), c = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...l,
      children: u.map((h, f) => {
        if (h && typeof h == "object" && "props" in h) {
          const g = h.props, v = p ? g.selected === !0 : f === c;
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
const l8 = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function d8({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const p = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("header", { ref: l, id: i, style: o, className: p, "data-ds-check": "page-header", ...u, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const c8 = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], sm = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function m8({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = gs(e === "sending"), l = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      className: l,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      "data-ds-check": "save-state",
      ...i,
      children: [
        e === "draft" ? /* @__PURE__ */ t(Co, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Ga, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(cn, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: sm[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const u8 = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function h8({
  label: e,
  caption: n,
  media: a,
  trailing: r,
  placement: s = "bottom",
  onDismiss: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = $(null), f = $(0), g = $(0), v = s === "top" || r ? 5e3 : 3e3;
  K(() => (f.current = v, g.current = Date.now(), h.current = window.setTimeout(() => i?.(), v), () => {
    h.current && window.clearTimeout(h.current), h.current = null;
  }), [e, v]);
  const k = () => {
    h.current && (window.clearTimeout(h.current), h.current = null, f.current -= Date.now() - g.current);
  }, w = () => {
    h.current || (g.current = Date.now(), h.current = window.setTimeout(() => i?.(), Math.max(0, f.current)));
  }, y = [
    "mds-toast",
    s === "top" ? "mds-toast--top" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: p,
      id: l,
      style: u,
      className: y,
      role: "status",
      onFocus: k,
      onBlur: w,
      "data-ds-check": "toast",
      ...c,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-toast-media", children: a }) : null,
        s === "top" ? /* @__PURE__ */ m("span", { className: "mds-toast-top-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-toast-top-line", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-toast-caption", children: n }) : null
        ] }) : /* @__PURE__ */ t("span", { className: "mds-toast-text mds-clamp-2", children: e }),
        r ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: r }) : null
      ]
    }
  );
}
const p8 = [
  "default",
  "withAction",
  "focusedPaused",
  "topCard",
  "topCardWithMedia"
];
function f8({
  start: e,
  tools: n,
  end: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = ["mds-tool-row", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: u,
      "data-ds-check": "tool-row",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-tool-row-start", children: e }),
        n?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--tools", children: n.map((p, c) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: p }, c)) }) : null,
        a?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--end", children: a.map((p, c) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: p }, c)) }) : null
      ]
    }
  );
}
const g8 = [
  "default",
  "calendarMode",
  "listMode",
  "marketRow"
], se = {
  curve: {
    power: j("motion.brand.logo.curve.power"),
    settleDecay: j("motion.brand.logo.curve.settle-decay"),
    settleTurns: j("motion.brand.logo.curve.settle-turns"),
    settleSoftTurns: j("motion.brand.logo.curve.settle-soft-turns")
  },
  joinMs: j("motion.brand.logo.join-ms"),
  joinLongMs: j("motion.brand.logo.join-long-ms"),
  maxFrameMs: j("motion.brand.logo.max-frame-ms"),
  pinStepMs: j("motion.brand.logo.pin-step-ms"),
  listenAttackMs: j("motion.brand.logo.listen-attack-ms"),
  travel: {
    startMs: j("motion.brand.logo.travel.start-ms"),
    armMs: j("motion.brand.logo.travel.arm-ms"),
    openMs: j("motion.brand.logo.travel.open-ms"),
    openDailyMs: j("motion.brand.logo.travel.open-daily-ms"),
    followMs: j("motion.brand.logo.travel.follow-ms"),
    spread: j("motion.brand.logo.travel.spread"),
    spreadRatio: j("motion.brand.logo.travel.spread-ratio"),
    climb: j("motion.brand.logo.travel.climb"),
    land: j("motion.brand.logo.travel.land"),
    landLeadMs: j("motion.brand.logo.travel.land-lead-ms"),
    landStepMs: j("motion.brand.logo.travel.land-step-ms"),
    landTailMs: j("motion.brand.logo.travel.land-tail-ms")
  },
  openFirst: {
    seed: j("motion.brand.logo.open-first.seed"),
    seedMs: j("motion.brand.logo.open-first.seed-ms"),
    moveAtMs: j("motion.brand.logo.open-first.move-at-ms"),
    moveMs: j("motion.brand.logo.open-first.move-ms"),
    stretchAtMs: j("motion.brand.logo.open-first.stretch-at-ms"),
    stretchMs: j("motion.brand.logo.open-first.stretch-ms"),
    stretchEndMs: j("motion.brand.logo.open-first.stretch-end-ms"),
    bornTopAtMs: j("motion.brand.logo.open-first.born-top-at-ms"),
    bornLeftAtMs: j("motion.brand.logo.open-first.born-left-at-ms"),
    bornBottomAtMs: j("motion.brand.logo.open-first.born-bottom-at-ms"),
    bornMs: j("motion.brand.logo.open-first.born-ms"),
    bornWidenMs: j("motion.brand.logo.open-first.born-widen-ms"),
    bornFrom: j("motion.brand.logo.open-first.born-from"),
    bornOver: j("motion.brand.logo.open-first.born-over"),
    bornOverAtMs: j("motion.brand.logo.open-first.born-over-at-ms"),
    bornOverMs: j("motion.brand.logo.open-first.born-over-ms"),
    closeAtMs: j("motion.brand.logo.open-first.close-at-ms"),
    closeMs: j("motion.brand.logo.open-first.close-ms"),
    close: j("motion.brand.logo.open-first.close"),
    closeTopAtMs: j("motion.brand.logo.open-first.close-top-at-ms"),
    closeTopMs: j("motion.brand.logo.open-first.close-top-ms"),
    closeTop: j("motion.brand.logo.open-first.close-top"),
    symbolMs: j("motion.brand.logo.open-first.symbol-ms"),
    nameAtMs: j("motion.brand.logo.open-first.name-at-ms"),
    nameMs: j("motion.brand.logo.open-first.name-ms"),
    nameRevealMs: j("motion.brand.logo.open-first.name-reveal-ms"),
    nameShift: j("motion.brand.logo.open-first.name-shift"),
    nameHidden: j("motion.brand.logo.open-first.name-hidden"),
    departAtMs: j("motion.brand.logo.open-first.depart-at-ms")
  },
  openReturn: {
    appearMs: j("motion.brand.logo.open-return.appear-ms"),
    openAtMs: j("motion.brand.logo.open-return.open-at-ms"),
    openMs: j("motion.brand.logo.open-return.open-ms"),
    closed: j("motion.brand.logo.open-return.closed"),
    slide: j("motion.brand.logo.open-return.slide"),
    slideMs: j("motion.brand.logo.open-return.slide-ms"),
    symbolMs: j("motion.brand.logo.open-return.symbol-ms"),
    nameAtMs: j("motion.brand.logo.open-return.name-at-ms"),
    nameMs: j("motion.brand.logo.open-return.name-ms"),
    nameShowMs: j("motion.brand.logo.open-return.name-show-ms"),
    nameShowLeadMs: j("motion.brand.logo.open-return.name-show-lead-ms"),
    nameShift: j("motion.brand.logo.open-return.name-shift"),
    nameBackLeadMs: j("motion.brand.logo.open-return.name-back-lead-ms"),
    nameBackMs: j("motion.brand.logo.open-return.name-back-ms"),
    nameGoneAtMs: j("motion.brand.logo.open-return.name-gone-at-ms"),
    nameGoneMs: j("motion.brand.logo.open-return.name-gone-ms"),
    departAtMs: j("motion.brand.logo.open-return.depart-at-ms")
  },
  openDaily: {
    nameFadeMs: j("motion.brand.logo.open-daily.name-fade-ms"),
    departAtMs: j("motion.brand.logo.open-daily.depart-at-ms")
  },
  opening: {
    dotsAtMs: j("motion.brand.logo.opening.dots-at-ms"),
    dotsMs: j("motion.brand.logo.opening.dots-ms"),
    dotsDrop: j("motion.brand.logo.opening.dots-drop"),
    nameFadeMs: j("motion.brand.logo.opening.name-fade-ms"),
    nameEdge: j("motion.brand.logo.opening.name-edge"),
    pageAtMs: j("motion.brand.logo.opening.page-at-ms"),
    pageMs: j("motion.brand.logo.opening.page-ms"),
    reducedDepartAtMs: j("motion.brand.logo.opening.reduced-depart-at-ms"),
    reducedMs: j("motion.brand.logo.opening.reduced-ms"),
    reducedPageAt: j("motion.brand.logo.opening.reduced-page-at"),
    splashMs: j("motion.brand.logo.opening.splash-ms")
  },
  invite: {
    tight: j("motion.brand.logo.invite.tight"),
    tightMs: j("motion.brand.logo.invite.tight-ms"),
    openMs: j("motion.brand.logo.invite.open-ms"),
    burst: j("motion.brand.logo.invite.burst"),
    burstAtMs: j("motion.brand.logo.invite.burst-at-ms"),
    burstMs: j("motion.brand.logo.invite.burst-ms"),
    burstStepMs: j("motion.brand.logo.invite.burst-step-ms"),
    lookX: j("motion.brand.logo.invite.look-x"),
    lookY: j("motion.brand.logo.invite.look-y"),
    lookAtMs: j("motion.brand.logo.invite.look-at-ms"),
    lookMs: j("motion.brand.logo.invite.look-ms"),
    backAtMs: j("motion.brand.logo.invite.back-at-ms"),
    backMs: j("motion.brand.logo.invite.back-ms")
  },
  start: {
    lookY: j("motion.brand.logo.start.look-y"),
    lookAtMs: j("motion.brand.logo.start.look-at-ms"),
    lookMs: j("motion.brand.logo.start.look-ms"),
    backAtMs: j("motion.brand.logo.start.back-at-ms"),
    backMs: j("motion.brand.logo.start.back-ms")
  },
  holdPress: {
    tight: j("motion.brand.logo.hold-press.tight"),
    tightMs: j("motion.brand.logo.hold-press.tight-ms"),
    longMs: j("motion.brand.logo.hold-press.long-ms")
  },
  arm: {
    open: j("motion.brand.logo.arm.open"),
    openMs: j("motion.brand.logo.arm.open-ms")
  },
  wait: {
    open: j("motion.brand.logo.wait.open"),
    openMs: j("motion.brand.logo.wait.open-ms")
  },
  saved: {
    tight: j("motion.brand.logo.saved.tight"),
    tightMs: j("motion.brand.logo.saved.tight-ms"),
    openMs: j("motion.brand.logo.saved.open-ms")
  },
  answer: {
    tight: j("motion.brand.logo.answer.tight"),
    tightMs: j("motion.brand.logo.answer.tight-ms"),
    openMs: j("motion.brand.logo.answer.open-ms")
  },
  think: {
    turnMs: j("motion.brand.logo.think.turn-ms"),
    reach: j("motion.brand.logo.think.reach"),
    rampMs: j("motion.brand.logo.think.ramp-ms"),
    phase: j("motion.brand.logo.think.phase"),
    reducedStepMs: j("motion.brand.logo.think.reduced-step-ms"),
    reducedTint: j("motion.brand.logo.think.reduced-tint")
  },
  listen: {
    rest: j("motion.brand.logo.listen.rest"),
    talk: j("motion.brand.logo.listen.talk"),
    reach: j("motion.brand.logo.listen.reach"),
    push: j("motion.brand.logo.listen.push"),
    beatMs: j("motion.brand.logo.listen.beat-ms"),
    rise: j("motion.brand.logo.listen.rise"),
    wakeMs: j("motion.brand.logo.listen.wake-ms"),
    calmMs: j("motion.brand.logo.listen.calm-ms"),
    floor: j("motion.brand.logo.listen.floor"),
    ringNear: j("motion.brand.logo.listen.ring-near"),
    ringReach: j("motion.brand.logo.listen.ring-reach"),
    ringGain: j("motion.brand.logo.listen.ring-gain"),
    ringAttack: j("motion.brand.logo.listen.ring-attack"),
    ringRest: j("motion.brand.logo.listen.ring-rest"),
    ringRestOpacity: j("motion.brand.logo.listen.ring-rest-opacity"),
    ringStroke: j("motion.brand.logo.listen.ring-stroke"),
    reducedTint: j("motion.brand.logo.listen.reduced-tint")
  },
  write: {
    showAtMs: j("motion.brand.logo.write.show-at-ms"),
    showMs: j("motion.brand.logo.write.show-ms"),
    firstAtMs: j("motion.brand.logo.write.first-at-ms"),
    firstMs: j("motion.brand.logo.write.first-ms"),
    nextAtMs: j("motion.brand.logo.write.next-at-ms"),
    nextMs: j("motion.brand.logo.write.next-ms"),
    hopMs: j("motion.brand.logo.write.hop-ms"),
    hopShowMs: j("motion.brand.logo.write.hop-show-ms"),
    leaveAtMs: j("motion.brand.logo.write.leave-at-ms"),
    leaveMs: j("motion.brand.logo.write.leave-ms"),
    easeShare: j("motion.brand.logo.write.ease-share"),
    overshootStart: j("motion.brand.logo.write.overshoot-start"),
    overshootEnd: j("motion.brand.logo.write.overshoot-end")
  }
}, Ve = 192, et = Ve / 2, qn = 116, ra = 64, Mn = 12, ft = et - ra, Sn = () => ({ x0: 0, y0: 0, x1: qn, y1: ra, dx: 0, dy: 0, hidden: !1 });
function Ke() {
  return { pieces: [Sn(), Sn(), Sn(), Sn()], ring: { gap: 0, opacity: 0 }, lit: -1, glow: 0, opacity: 1 };
}
const Mt = (e, n = 0, a = 1) => Math.min(a, Math.max(n, e)), ke = (e, n, a) => Mt((e - n) / a), Se = (e, n, a) => e + (n - e) * a, rn = se.curve.power, $t = (e) => 1 - Math.pow(1 - e, rn), Za = (e) => Math.pow(e, rn), De = (e) => e < 0.5 ? Math.pow(2, rn - 1) * Math.pow(e, rn) : 1 - Math.pow(2 - 2 * e, rn) / 2, Ot = (e) => Math.sin(Math.PI * Mt(e)), Wt = (e, n = se.curve.settleTurns) => e <= 0 ? 0 : e >= 1 ? 1 : 1 - Math.exp(-se.curve.settleDecay * e) * Math.cos(2 * Math.PI * n * e);
function ut(e, n, a = 0, r = 0) {
  const s = et - n + a, i = et - n + r, o = et + n + a, l = et + n + r, [u, p, c, h] = e.pieces;
  return u.x1 = o - Mn, u.y1 = i, p.x1 = l - Mn, p.y1 = Ve - o, c.x1 = Ve - s - Mn, c.y1 = Ve - l, h.x1 = Ve - i - Mn, h.y1 = s, e;
}
function im(e) {
  const [n, a, r, s] = e.pieces;
  return { x: (s.y1 + Ve - a.y1) / 2, y: (n.y1 + Ve - r.y1) / 2 };
}
const It = (e, n) => Math.abs(e - n) < 0.01;
function om(e) {
  return It(e.x0, 0) && It(e.y0, 0) && It(e.dx, 0) && It(e.dy, 0) && It(e.x1, qn) && It(e.y1, ra);
}
function lm(e) {
  const n = e.x0 + e.dx, a = e.y0 + e.dy, r = e.x1 + e.dx, s = e.y1 + e.dy, i = Math.min(1, Math.max(0.01, r - n) / 60, Math.max(0.01, s - a) / 52), o = 36 * i, l = 8 * i, u = 12 * i, p = o * 0.447, c = (h) => h.toFixed(2);
  return `M${c(n + o)} ${c(a)}H${c(r - l)}Q${c(r)} ${c(a)} ${c(r)} ${c(a + l)}V${c(s - l)}Q${c(r)} ${c(s)} ${c(r - l)} ${c(s)}H${c(n + u)}Q${c(n)} ${c(s)} ${c(n)} ${c(s - u)}V${c(a + o)}C${c(n)} ${c(a + p)} ${c(n + p)} ${c(a)} ${c(n + o)} ${c(a)}Z`;
}
function dm(e) {
  const n = -e, a = Ve + e, r = 36, s = Ve - r, i = (r + e) * 0.553, o = (l) => l.toFixed(2);
  return `M${r} ${o(n)}H${s}C${o(s + i)} ${o(n)} ${o(a)} ${o(r - i)} ${o(a)} ${r}V${s}C${o(a)} ${o(s + i)} ${o(s + i)} ${o(a)} ${s} ${o(a)}H${r}C${o(r - i)} ${o(a)} ${o(n)} ${o(s + i)} ${o(n)} ${s}V${r}C${o(n)} ${o(r - i)} ${o(r - i)} ${o(n)} ${r} ${o(n)}Z`;
}
function Xs(e, n, a) {
  const r = Ke();
  return r.pieces.forEach((s, i) => {
    const o = e.pieces[i], l = n.pieces[i];
    s.x0 = Se(o.x0, l.x0, a), s.y0 = Se(o.y0, l.y0, a), s.x1 = Se(o.x1, l.x1, a), s.y1 = Se(o.y1, l.y1, a), s.dx = Se(o.dx, l.dx, a), s.dy = Se(o.dy, l.dy, a), s.hidden = a < 1 ? o.hidden && a < se.travel.spreadRatio / 2 : l.hidden;
  }), r.ring = n.ring.opacity > 0 ? { gap: n.ring.gap, opacity: n.ring.opacity * a } : { gap: e.ring.gap, opacity: e.ring.opacity * (1 - a) }, r.opacity = Se(e.opacity, n.opacity, a), r.glow = Se(e.glow, n.glow, a), r.lit = n.lit, r;
}
const ka = (e, n, a, r, s) => e < r ? Se(n, a, De(ke(e, 0, r))) : Se(a, ft, Wt(ke(e, r, s)));
function _r(e, n) {
  const a = Ke();
  switch (e) {
    case "invite": {
      const r = se.invite, s = De(ke(n, r.lookAtMs, r.lookMs)) - De(ke(n, r.backAtMs, r.backMs));
      return ut(a, ka(n, ft, r.tight, r.tightMs, r.openMs), r.lookX * s, r.lookY * s), a.pieces.forEach((i, o) => {
        i.dy -= r.burst * Ot(ke(n, r.burstAtMs + o * r.burstStepMs, r.burstMs));
      }), a;
    }
    case "start": {
      const r = se.start, s = De(ke(n, r.lookAtMs, r.lookMs)) - De(ke(n, r.backAtMs, r.backMs));
      return ut(a, ft, 0, r.lookY * s);
    }
    case "press":
      return ut(a, Se(ft, se.holdPress.tight, De(ke(n, 0, se.holdPress.tightMs))));
    case "arm":
      return ut(a, Se(ft, se.arm.open, Wt(ke(n, 0, se.arm.openMs))));
    case "wait":
      return ut(a, Se(ft, se.wait.open, Wt(ke(n, 0, se.wait.openMs))));
    case "saved":
      return ut(a, ka(n, se.wait.open, se.saved.tight, se.saved.tightMs, se.saved.openMs));
    case "answer":
      return ut(a, ka(n, ft, se.answer.tight, se.answer.tightMs, se.answer.openMs));
    case "think": {
      const r = se.think, s = -(n / r.turnMs) * 2 * Math.PI - r.phase, i = r.reach * De(ke(n, 0, r.rampMs));
      return ut(a, ft, i * Math.cos(s), i * Math.sin(s));
    }
    default:
      return a;
  }
}
function Ks(e) {
  switch (e) {
    case "invite":
      return se.invite.backAtMs + se.invite.backMs;
    case "start":
      return se.start.backAtMs + se.start.backMs;
    case "saved":
      return se.saved.tightMs + se.saved.openMs;
    case "answer":
      return se.answer.tightMs + se.answer.openMs;
    default:
      return null;
  }
}
function cm(e) {
  switch (e) {
    case "press":
      return se.holdPress.tightMs;
    case "arm":
      return se.arm.openMs;
    case "wait":
      return se.wait.openMs;
    case "think":
    case "listen":
      return null;
    default:
      return Ks(e) ?? 0;
  }
}
const Cn = (e) => e === "none" || e === "think" || e === "wait" ? se.joinLongMs : se.joinMs;
function va() {
  const e = se.listen;
  let n = -1, a = 0, r = 0, s = 0;
  return {
    step(i, o) {
      const l = Mt(o), u = l > e.floor;
      n >= 0 && (n += i), n >= e.beatMs ? n = u ? n - e.beatMs : -1 : n < 0 && u && (n = i), n >= 0 && n <= i ? (a = l, r = l) : n >= 0 && n < e.beatMs * e.rise && (r = Math.max(r, l), a = Math.min(r, a + i / se.listenAttackMs));
      const c = n < 0 || !u && e.beatMs - n <= e.calmMs;
      s = Mt(c ? s - i / e.calmMs : s + i / e.wakeMs);
    },
    state(i) {
      const o = Ke(), l = n < 0 ? 0 : n / e.beatMs, u = n < 0 ? 0 : a * (l < e.rise ? De(l / e.rise) : 1 - De((l - e.rise) / (1 - e.rise)));
      if (i)
        return o.glow = e.reducedTint * u, o.ring = { gap: e.ringRest, opacity: e.ringRestOpacity }, o;
      const p = De(s);
      ut(o, Se(e.rest, e.talk, p) + e.reach * u), o.pieces.forEach((f) => {
        f.dy -= e.push * u;
      });
      const c = n < 0 ? 0 : a * e.ringGain * Math.min(1, l * e.ringAttack) * (1 - l) * p, h = e.ringRestOpacity * (1 - p);
      return o.ring = c > h ? { gap: e.ringNear + e.ringReach * $t(l), opacity: c } : { gap: e.ringRest, opacity: h }, o;
    }
  };
}
function Qs(e, n, a, r, s) {
  const i = se.travel, o = (u) => {
    const p = Mt(u / r);
    return { x: Se(e.x, n.x, De(p)), y: Se(e.y, n.y, De(Math.pow(p, i.climb))), k: Se(e.k, n.k, De(p)) };
  }, l = o(a);
  return [1, 2, 3, 0].forEach((u, p) => {
    const c = o(a - p * i.followMs), h = (y, b) => Mt((y - b) / l.k * i.spreadRatio, -i.spread, i.spread), f = h(c.x + et * c.k, l.x + et * l.k), g = h(c.y + et * c.k, l.y + et * l.k), [v, k] = [[f, g], [g, -f], [-f, -g], [-g, f]][u], w = s.pieces[u];
    w.dx += v, w.dy += k, w.dy += i.land * Ot(ke(a, r + p * i.landStepMs - i.landLeadMs, i.landLeadMs + i.landTailMs));
  }), l;
}
const Js = (e) => e + 3 * se.travel.landStepMs + se.travel.landTailMs;
function mm(e) {
  const n = se.openFirst, a = Ke(), [r, s, i, o] = a.pieces, l = n.seed * Wt(ke(e, 0, n.seedMs), se.curve.settleSoftTurns), u = De(ke(e, n.moveAtMs, n.moveMs));
  e < n.stretchEndMs && (s.x0 = Se(et - l, 0, $t(ke(e, n.stretchAtMs, n.stretchMs))), s.x1 = Se(et + l, qn, u), s.y0 = Se(et - l, 0, u), s.y1 = Se(et + l, ra, u));
  const p = (c, h) => {
    const f = ke(e, h, n.bornMs);
    c.hidden = f <= 0, c.x1 = Se(n.bornFrom, qn, De(ke(e, h, n.bornWidenMs))), c.x0 = Se(n.bornFrom, 0, $t(f)) - n.bornOver * Ot(ke(e, h + n.bornOverAtMs, n.bornOverMs));
  };
  return p(r, n.bornTopAtMs), p(o, n.bornLeftAtMs), p(i, n.bornBottomAtMs), s.dx -= n.close * Ot(ke(e, n.closeAtMs, n.closeMs)), r.dx -= n.closeTop * Ot(ke(e, n.closeTopAtMs, n.closeTopMs)), a;
}
function um(e) {
  const n = se.openReturn, a = Ke();
  a.opacity = ke(e, 0, n.appearMs), ut(a, Se(n.closed, ft, Wt(ke(e, n.openAtMs, n.openMs))));
  const r = -n.slide * Ot(ke(e, n.openAtMs, n.slideMs));
  return a.pieces.forEach((s) => {
    s.dx = r;
  }), a;
}
const Ra = (e) => ({ "open-first": se.openFirst, "open-daily": se.openDaily, "open-return": se.openReturn })[e].departAtMs, Or = (e) => e === "open-daily" ? se.travel.openDailyMs : se.travel.openMs;
function hm(e, n) {
  const a = Ra(e), r = se.opening, s = ke(n, a + r.pageAtMs, r.pageMs);
  if (e === "open-daily")
    return {
      symbol: Ke(),
      name: { shift: 0, hidden: 0, opacity: 1 - ke(n, a, se.openDaily.nameFadeMs), dots: 0, behind: !1 },
      page: s
    };
  const i = e === "open-first", o = i ? se.openFirst.nameAtMs : se.openReturn.nameAtMs, l = -r.dotsDrop * (1 - $t(ke(n, o + r.dotsAtMs, r.dotsMs)));
  if (i) {
    const c = se.openFirst;
    return {
      symbol: n < c.symbolMs ? mm(n) : Ke(),
      name: {
        shift: c.nameShift * (1 - $t(ke(n, o, c.nameMs))),
        hidden: c.nameHidden * (1 - De(ke(n, o, c.nameRevealMs))),
        opacity: n > o ? 1 - ke(n, a, r.nameFadeMs) : 0,
        dots: l,
        behind: !0
      },
      page: s
    };
  }
  const u = se.openReturn, p = Wt(ke(n, o, u.nameMs)) - Za(ke(n, a - u.nameBackLeadMs, u.nameBackMs));
  return {
    symbol: n < u.symbolMs ? um(n) : Ke(),
    name: {
      shift: u.nameShift * (1 - p),
      hidden: 0,
      opacity: ke(n, o - u.nameShowLeadMs, u.nameShowMs) * (1 - ke(n, a + u.nameGoneAtMs, u.nameGoneMs)),
      dots: l,
      behind: !0
    },
    page: s
  };
}
const ei = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", Ye = {
  viewBox: "0 0 1440 450",
  width: 1440,
  height: 450,
  frame: "translate(80 50) scale(1.041497)",
  lettering: "translate(40 40.00)",
  frameX: 80,
  frameY: 50,
  frameScale: 1.041497,
  symbolX: 945,
  symbolY: 52,
  symbolScale: 1.270833
}, pm = [
  {
    name: "meem",
    transform: "translate(10 0)",
    paths: [
      {
        d: "M5.9,128.1 C3.6,126.2 3.5,125.7 3.2,109.8 C2.9,94.7 3,93.2 4.8,90.9 C6.8,88.5 6.8,88.5 58.2,88 C86.4,87.7 110.1,87.1 110.9,86.6 C113.8,84.7 115,79.1 115,67.7 C115,55.4 113.9,50.6 110.8,48.9 C109.6,48.2 100.4,47.8 86.2,47.9 C63.7,47.9 63.7,47.9 61.1,50.5 C58.6,53 58.5,53.5 58.2,67.3 C58,75.1 57.3,82.1 56.8,82.8 C56,83.7 49.4,84 30,84 C8.9,84 4,83.7 3.1,82.6 C2.2,81.5 2,73.9 2.2,54.3 C2.5,29.2 2.7,27.2 4.7,22.8 C7.4,17 14.3,9.9 20,7 C28.9,2.4 34.3,2 86.7,2 C119.4,2 137.7,2.4 141.2,3.1 C152.7,5.6 161.7,12.7 166.7,23.5 C169.5,29.5 169.5,29.5 169.5,67 C169.5,104.4 169.5,104.5 167.1,109.8 C164.1,116.5 155.8,124.1 148.2,127.2 C142.5,129.5 142.5,129.5 75.4,129.8 C10.2,130.1 8.2,130 5.9,128.1 Z",
        transform: "translate(653 88)"
      }
    ]
  },
  {
    name: "alif",
    transform: "translate(9 0)",
    paths: [
      {
        d: "M33.1,218.4 C21,215.2 12.6,208.2 7,196.6 C5.4,193.2 3.6,187.6 3,184 C2.3,179.6 2,150.2 2.2,94.8 C2.5,12.6 2.5,12.1 4.6,9.3 C5.8,7.8 8.2,5.6 10.1,4.5 C13.1,2.8 15.7,2.5 30.1,2.2 C43.4,1.9 47.4,2.1 50.4,3.4 C57.3,6.3 57,2.8 57,90.3 C57,165 57.1,168.8 58.8,170.3 C60.3,171.7 62.9,172 72.9,172 C84.5,172 85.2,172.1 87.5,174.5 C90,176.9 90,177.1 90,196 C90,222 92.4,220 61.8,219.9 C44.8,219.9 37,219.5 33.1,218.4 Z",
        transform: "translate(560 -2)"
      }
    ]
  },
  {
    name: "yaa",
    transform: "translate(9 0)",
    paths: [
      {
        d: "M7.4,127 C2.1,124.9 0.5,116.8 3.6,108 C4.5,105.5 5.6,99.1 5.9,93.7 C6.5,86.5 7.1,83.5 8.4,82.2 C9.8,80.7 13,80.4 30,80 C44.4,79.6 50.3,79.1 51.2,78.2 C52.2,77.2 52.6,69.1 53,44 C53.5,11.1 53.5,11.1 57,7.5 C58.9,5.6 62,3.5 64,3 C65.9,2.5 75.3,2 84.8,2 C110.1,2 108,-2.2 108,48 C108,81.3 107.7,89.3 106.4,94.4 C104.5,101.7 101.2,107.8 95.6,113.8 C90.1,119.8 84.5,123.5 77.2,125.9 C71.5,127.9 68.8,128 40.3,127.9 C23.4,127.9 8.5,127.5 7.4,127 Z",
        transform: "translate(442 86)"
      },
      {
        d: "M11.1,41 C9.3,40.6 6.6,39 5.1,37.6 C2.6,35.1 2.5,34.4 2.2,23.1 C1.9,13.7 2.2,10.6 3.4,8.1 C6.2,2.8 9.1,2 26.4,2 C36,2 42.9,2.4 44.4,3.2 C49.1,5.3 50.4,8.6 50.8,19.5 C51.3,32 49.9,36.6 45,39.4 C42,41.2 39.6,41.5 28,41.7 C20.6,41.8 13,41.5 11.1,41 Z",
        transform: "translate(426 226)",
        dot: !0
      },
      {
        d: "M11.1,41 C9.3,40.6 6.6,39 5.1,37.6 C2.6,35.1 2.5,34.3 2.2,23.6 C1.8,10.6 3.1,6 8.1,3.5 C12.1,1.4 40.9,1.4 44.9,3.5 C49.2,5.7 50.5,10 50.5,22.1 C50.5,39.6 48.5,41.3 28,41.7 C20.6,41.8 13,41.5 11.1,41 Z",
        transform: "translate(482 226)",
        dot: !0
      }
    ]
  },
  {
    name: "kaf",
    transform: "translate(4 0)",
    paths: [
      {
        d: "M5.5,210.8 C4.4,210.2 3.2,209.2 2.8,208.6 C1.8,207.2 1.8,168.8 2.8,167.4 C4.8,164.3 8.5,164.1 80.5,163.6 C129.9,163.2 153.7,162.7 154.4,162 C155,161.4 155.7,156 155.8,149.9 C156.4,132.3 162.2,134 101.8,134 C64.3,134 49.6,133.7 46.6,132.8 C40.6,131 34.5,124.4 32.6,117.8 C30.7,111.3 30.1,69 31.8,64.9 C33.8,59.8 38.4,55.9 50.3,48.9 C63.9,40.8 101.5,17 113.7,8.7 C123.1,2.3 127.6,1.1 132.8,3.7 C135.4,5 137.3,7.2 139.9,12 C143,17.6 143.5,19.5 143.8,27 C144.1,33.9 143.8,36.6 142.1,41 C140.9,44.3 138.4,48.1 136.3,50.2 C134.2,52.2 126.2,58 118.5,63.2 C104.1,73 101.4,74 91.1,74 C89,74 86.9,74.5 86.2,75.2 C84.6,76.8 84.7,83.7 86.2,84.7 C86.9,85.1 108.7,85.7 134.5,86 C177.2,86.5 181.9,86.7 185.4,88.4 C194.3,92.5 200.3,99.2 203.3,108.5 C204.6,112.6 204.9,119.5 205.1,148.5 C205.3,185.2 205.2,185.9 200.7,194.6 C198.1,199.6 191.8,205.2 185,208.4 C178.5,211.5 178.5,211.5 93,211.7 C30.2,211.9 7,211.7 5.5,210.8 Z",
        transform: "translate(237 2)"
      }
    ]
  },
  {
    name: "raa",
    transform: "translate(4 0)",
    paths: [
      {
        d: "M9.1,177 C3,175.6 2.5,174.3 2.5,161.1 C2.5,145.2 4.2,142.2 14.5,140.5 C16.7,140.1 20,139.4 21.8,138.8 C28.1,136.9 28,138.3 28,74 C28,11.6 27.9,13.2 33.2,8.4 C38.6,3.4 41.7,2.6 57.5,2.2 C74.2,1.7 80.1,2.7 82.5,6.4 C83.9,8.4 84,16.6 83.8,71.6 C83.5,134.5 83.5,134.5 80.7,140.5 C76.9,148.6 70.8,156.2 62.7,163.1 C53.3,171 43.9,175.7 35.4,177 C27.4,178.1 14,178.1 9.1,177 Z",
        transform: "translate(149 90)"
      }
    ]
  },
  {
    name: "waw",
    paths: [
      {
        d: "M23.2,178.1 C15.9,176.8 15.5,175.9 15.5,159.5 C15.5,146.6 15.7,144.9 17.6,142.3 C18.7,140.8 21.8,138.4 24.6,137 C29.5,134.5 29.7,134.5 61.8,134.1 C88.5,133.9 94.3,133.5 95.5,132.3 C96.8,131.1 97,124.7 97,90.9 C97,66.7 96.6,50.1 96,49 C94.3,45.8 89.3,45 72.1,45 C57.4,45 55.1,45.2 52.3,47 C48.1,49.5 47,54 47.6,66 C48,74.5 48.3,75.7 50.5,78 C53,80.4 53.5,80.5 71.1,81 C87.5,81.5 89.3,81.7 90.6,83.4 C91.7,84.9 92,89.1 92,101.1 C92,122.9 94.8,121.2 58.5,120.8 C30.4,120.5 30.4,120.5 23.8,117.2 C13.4,112.1 6.6,102.9 3.5,89.8 C1.4,81 1.4,48.6 3.5,40.6 C7.3,26.2 17,14 29.4,8.1 C41.3,2.4 46.5,1.8 85,2.2 C118.2,2.5 119.7,2.6 125.3,4.8 C136.7,9.4 145.4,18.7 150.3,31.5 C152.4,37.3 152.5,38.7 152.8,80.1 C153.1,127.6 152.8,130.9 146.7,142.4 C140.1,154.9 120,171.6 106.2,176.1 C99.9,178.2 97.4,178.3 63.5,178.6 C43.7,178.7 25.6,178.5 23.2,178.1 Z",
        transform: "translate(-2 89)"
      }
    ]
  }
], fm = [2, 3, 0, 1], gm = ["base", "signal", "base", "data"];
function Ea({ size: e, unread: n = !1, className: a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: ["mds-micro-logo-symbol", a].filter(Boolean).join(" "),
      viewBox: `16 16 ${Ve} ${Ve}`,
      width: e,
      height: e,
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ m("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("path", { className: "mds-micro-logo-ring" }),
        fm.map((r) => /* @__PURE__ */ t(
          "path",
          {
            "data-piece": r,
            className: `mds-micro-logo-piece mds-micro-logo-piece--${gm[r]}`,
            d: ei,
            transform: `rotate(${r * 90} 96 96)`
          },
          r
        )),
        n ? /* @__PURE__ */ t("circle", { className: "mds-micro-logo-unread", cx: Ve / 2, cy: Ve / 2, r: j("size.dot-ask") / 2 * (Ve / e) }) : null
      ] })
    }
  );
}
function bm() {
  return /* @__PURE__ */ t("svg", { className: "mds-micro-logo-name", viewBox: Ye.viewBox, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("g", { transform: Ye.frame, children: /* @__PURE__ */ t("g", { transform: Ye.lettering, children: /* @__PURE__ */ t("g", { className: "mds-micro-logo-letters", children: pm.map((e) => /* @__PURE__ */ t("g", { transform: e.transform, children: e.paths.map(
    (n) => n.dot ? /* @__PURE__ */ t("g", { className: "mds-micro-logo-dot", children: /* @__PURE__ */ t("path", { d: n.d, transform: n.transform, fillRule: "evenodd" }) }, n.transform) : /* @__PURE__ */ t("path", { d: n.d, transform: n.transform, fillRule: "evenodd" }, n.transform)
  ) }, e.name)) }) }) }) });
}
function zn(e) {
  const n = e / Ye.width, a = n * Ye.frameScale, r = Ve * Ye.symbolScale * a;
  return {
    x: Ye.frameX * n + Ye.symbolX * a,
    y: Ye.frameY * n + Ye.symbolY * a,
    size: r,
    box: Math.max(1, Math.round(r))
  };
}
function ti({ width: e, children: n }) {
  const a = zn(e);
  return /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t(bm, {}),
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-spot", style: { transform: `translate(${a.x}px, ${a.y}px) scale(${a.size / a.box})` }, children: n ?? /* @__PURE__ */ t(Ea, { size: a.box }) })
  ] });
}
const km = se.maxFrameMs, vm = "mds-micro-logo--away", ni = (e) => [1, 3, 5].map((n) => parseInt(e.slice(n, n + 2), 16)), xm = [
  j("color.brand-logo"),
  j("color.brand-signal"),
  j("color.brand-logo"),
  j("color.brand-data")
].map(ni), ym = ni(j("color.surface")), wm = (e, n) => `rgb(${xm[e].map((a, r) => Math.round(Se(a, ym[r], n))).join(" ")})`;
function sr(e) {
  let n = 0, a = 0;
  const r = (s) => {
    const i = Math.min(km, a ? s - a : 0);
    a = s, n = e(i) ? requestAnimationFrame(r) : 0;
  };
  return {
    start() {
      n || (a = 0, n = requestAnimationFrame(r));
    },
    stop() {
      cancelAnimationFrame(n), n = 0;
    }
  };
}
function Va(e) {
  const n = Array.from({ length: 4 }, (s, i) => e.querySelector(`[data-piece="${i}"]`)), a = e.querySelector(".mds-micro-logo-ring"), r = e.querySelector(".mds-micro-logo-unread");
  return (s) => {
    if (s.pieces.forEach((i, o) => {
      const l = n[o];
      if (!l) return;
      l.setAttribute("d", om(i) ? ei : lm(i));
      const u = i.hidden || i.x1 - i.x0 < 0.5;
      l.style.visibility = u ? "hidden" : "", l.style.opacity = s.opacity < 1 ? String(s.opacity) : "";
      let p = s.glow;
      if (s.lit >= 0) {
        const c = Math.min((o - s.lit + 4) % 4, (s.lit - o + 4) % 4);
        p = se.think.reducedTint * Math.max(0, 1 - c);
      }
      l.style.fill = p > 0 ? wm(o, p) : "";
    }), a && (a.style.opacity = String(s.ring.opacity), s.ring.opacity > 0 && a.setAttribute("d", dm(s.ring.gap))), r) {
      const i = im(s);
      r.setAttribute("cx", i.x.toFixed(2)), r.setAttribute("cy", i.y.toFixed(2));
    }
  };
}
const Ht = /* @__PURE__ */ new WeakMap();
function Wn(e) {
  return e ? "current" in e ? e.current : e instanceof Element ? e : null : null;
}
function sn(e) {
  const n = e.getBoundingClientRect();
  return { left: n.left, top: n.top, size: n.width };
}
function Ia(e) {
  const n = Wn(e);
  if (!n) return e && "size" in e && !(e instanceof Element) ? e : null;
  const a = Ht.get(n), r = a ? a.box() : sn(n);
  return r.size > 0 ? { ...r, shape: a?.shape() } : null;
}
function ai(e, n) {
  const a = Ht.get(e);
  return Ht.set(e, n), () => {
    Ht.get(e) === n && (a ? Ht.set(e, a) : Ht.delete(e));
  };
}
const qr = /* @__PURE__ */ new WeakMap();
function Un(e, n) {
  if (!e) return;
  const a = Math.max(0, (qr.get(e) ?? 0) + (n ? 1 : -1));
  qr.set(e, a), e.classList.toggle(vm, a > 0);
}
const zr = { start: se.travel.startMs, arm: se.travel.armMs };
function Nm(e, n) {
  const a = Va(n);
  let r = null, s = "none", i = 0, o = Ke(), l = Ke(), u = null, p = va(), c = null, h = !0, f = !1, g = 0;
  const v = (C) => {
    const B = r?.level ?? 0;
    return typeof B == "function" ? B(C) : B;
  };
  function k() {
    if (s === "listen") return p.state(!0);
    const C = s === "wait" ? _r("wait", se.wait.openMs) : Ke();
    return s === "think" && (C.lit = i / se.think.reducedStepMs % 4), C;
  }
  function w() {
    c && (c.layer.remove(), Un(c.source, !1), n.style.visibility = "", c = null, u = null);
  }
  function y(C, B) {
    const Z = document.createElement("span");
    Z.className = "mds-micro-logo-layer", Z.setAttribute("aria-hidden", "true");
    const T = n.cloneNode(!0);
    T.classList.add("mds-micro-logo-moving"), Z.append(T), (e.closest("[data-mds-micro-logo-stage]") ?? document.body).append(Z), n.style.visibility = "hidden", B && Ht.get(B)?.taken?.(), Un(B, !0), c = { from: C, layer: Z, body: T, paint: Va(T), source: B, ms: zr[s] ?? Cn(s), lead: s in zr };
  }
  function b(C, B, Z) {
    let T = null;
    const V = Z ? C.from : void 0, L = Wn(V);
    V && (T = Ia(V)), !T && u && (T = u), o = (V ? T?.shape : void 0) ?? (B ? Ke() : l), w(), s = C.motion, i = 0, h = B && s === "none" && !T, p = va(), T && !C.reduced && y(T, L === e ? null : L);
    const U = ++g;
    V && !T && "current" in V && queueMicrotask(() => {
      !f || U !== g || !r || !Ia(r.from) || (b(r, B, !0), r.at === void 0 ? A() : N(r.at));
    });
  }
  function x() {
    const C = i, B = r?.reduced ?? !1;
    let Z = B ? k() : s === "listen" ? p.state(!1) : _r(s, C), T = null;
    const V = B ? 1 : De(ke(C, 0, Cn(s)));
    if (c) {
      const L = sn(c.layer), I = sn(n), U = { x: c.from.left - L.left, y: c.from.top - L.top, k: c.from.size / Ve }, E = { x: I.left - L.left, y: I.top - L.top, k: I.size / Ve };
      if (c.lead)
        T = Qs(U, E, C, c.ms, Z), s === "start" && (T = { x: Se(U.x, T.x, V), y: Se(U.y, T.y, V), k: Se(U.k, T.k, V) });
      else {
        const D = De(ke(C, 0, c.ms));
        T = { x: Se(U.x, E.x, D), y: Se(U.y, E.y, D), k: Se(U.k, E.k, D) };
      }
      u = { left: T.x + L.left, top: T.y + L.top, size: T.k * Ve };
    }
    return V < 1 && (Z = Xs(o, Z, V)), l = Z, T;
  }
  function A() {
    const C = x();
    if (c && C) {
      const B = Number(n.getAttribute("width")) || 1;
      c.body.style.transform = `translate(${C.x}px, ${C.y}px) scale(${C.k * Ve / B})`, c.paint(l);
    }
    a(l);
  }
  function M() {
    const C = r?.reduced ?? !1, B = cm(s);
    return B === null ? null : C ? 0 : Math.max(B, Cn(s), c ? c.lead ? Js(c.ms) : c.ms : 0);
  }
  function H(C) {
    i += C, s === "listen" && p.step(C, v(i));
    const B = M(), Z = B !== null && i >= B;
    Z && c && w(), A();
    const T = s === "none" ? r?.reduced ? 0 : Cn("none") : Ks(s), V = T === null ? null : r?.reduced ? j("motion.duration.xs") : T;
    return !h && V !== null && i >= V && (h = !0, r?.onEnd?.(s)), !Z || !h && V !== null;
  }
  const P = sr((C) => !r || r.paused || r.at !== void 0 ? !1 : H(C * r.rate));
  function N(C) {
    if (i = C, s === "listen") {
      p = va();
      for (let B = 0; B < C; B += se.pinStepMs) {
        const Z = Math.min(se.pinStepMs, C - B);
        p.step(Z, v(B + Z));
      }
    }
    A();
  }
  const S = ai(e, { shape: () => l, box: () => u ?? sn(n) });
  return {
    update(C) {
      const B = !f, Z = B || !r || r.motion !== C.motion || r.run !== C.run || r.reduced !== C.reduced, T = B || !r || r.run !== C.run || r.from !== C.from;
      if (r = C, Z && b(C, B, T), f = !0, C.at !== void 0) {
        P.stop(), N(C.at);
        return;
      }
      Z && A(), C.paused ? P.stop() : h && s === "none" || P.start();
    },
    destroy() {
      g++, P.stop(), w(), S(), f = !1;
    }
  };
}
function Am(e, n, a) {
  const r = e.querySelector(".mds-micro-logo-spot"), s = e.querySelector(".mds-micro-logo-name"), i = e.querySelector(".mds-micro-logo-letters"), o = e.querySelectorAll(".mds-micro-logo-dot"), l = e.querySelector(".mds-micro-logo-back"), u = e.querySelector(".mds-micro-logo-board"), p = Va(e);
  let c = "open-daily", h = 0, f = null, g = { point: { x: 0, y: 0, k: 1 }, state: Ke(), page: 0, name: 1 }, v = null, k = null;
  const w = () => {
    const P = e.getBoundingClientRect(), { size: N } = n.current, S = { x: (P.width - N) / 2, y: (P.height - N * Ye.height / Ye.width) / 2 }, C = zn(N), B = { x: S.x + C.x, y: S.y + C.y, k: C.size / Ve }, Z = Wn(n.current.to), T = Z ? sn(Z) : Ia(n.current.to), V = T && T.size > 0 ? { x: T.left - P.left, y: T.top - P.top, k: T.size / Ve } : B;
    return { a: B, b: V, corner: S };
  }, y = () => n.current.splash && c !== "open-daily" && !n.current.reduced ? se.opening.splashMs : 0;
  function b(P) {
    s.style.opacity = String(P.opacity), s.style.clipPath = P.behind ? `inset(-100% ${se.opening.nameEdge}% -100% ${P.hidden > 0 ? P.hidden : -100}%)` : "", i?.setAttribute("transform", `translate(${P.shift} 0)`), o.forEach((N) => N.setAttribute("transform", `translate(0 ${P.dots})`));
  }
  function x() {
    const { a: P, b: N, corner: S } = w(), C = n.current.reduced;
    let B = Ke(), Z = P, T = 0;
    if (f) {
      const L = De(ke(h, 0, se.joinMs));
      B = Xs(f.state, B, L), Z = { x: Se(f.point.x, N.x, L), y: Se(f.point.y, N.y, L), k: Se(f.point.k, N.k, L) }, T = Se(f.page, 1, L), s.style.opacity = String(f.name * (1 - Mt(L * 2)));
    } else if (C) {
      const L = ke(h, se.opening.reducedDepartAtMs, se.opening.reducedMs);
      T = ke(L, se.opening.reducedPageAt, 1 - se.opening.reducedPageAt), Z = L < 0.5 ? P : N, B.opacity = Math.abs(1 - 2 * L), b({ shift: 0, hidden: 0, dots: 0, behind: !1, opacity: 1 - ke(L, 0, se.opening.reducedPageAt) });
    } else if (h < y())
      B.opacity = 1 - ke(h, 0, y()), b({ shift: 0, hidden: 0, dots: 0, behind: !1, opacity: B.opacity });
    else {
      const L = h - y(), I = hm(c, L);
      B = I.symbol, T = I.page;
      const U = Ra(c);
      L >= U && (Z = Qs(P, N, L - U, Or(c), B)), b(I.name);
    }
    g = { point: Z, state: B, page: T, name: Number(s.style.opacity || 1) }, l.style.opacity = String(1 - T), u.style.transform = `translate(${S.x}px, ${S.y}px)`;
    const { box: V } = zn(n.current.size);
    r.style.transform = `translate(${Z.x - S.x}px, ${Z.y - S.y}px) scale(${Z.k * Ve / V})`, p(B);
  }
  const A = () => f ? se.joinMs : n.current.reduced ? se.opening.reducedDepartAtMs + se.opening.reducedMs : y() + Ra(c) + Js(Or(c)), M = sr((P) => {
    const N = n.current;
    return N.paused || N.at !== void 0 ? !1 : (h += P * N.rate, x(), h < A() ? !0 : (H(), a(), N.onEnd?.(f ? "none" : c), !1));
  });
  function H() {
    k?.(), k = null, Un(v, !1), v = null;
  }
  return {
    begin(P) {
      H(), c = P, h = 0, f = null, r.style.visibility = "", v = Wn(n.current.to), Un(v, !0), v && (k = ai(v, {
        shape: () => g.state,
        box: () => {
          const N = e.getBoundingClientRect();
          return { left: N.left + g.point.x, top: N.top + g.point.y, size: g.point.k * Ve };
        },
        taken: () => {
          r.style.visibility = "hidden";
        }
      }));
    },
    finish() {
      f || (f = g, h = 0);
    },
    refresh() {
      const { at: P, paused: N } = n.current;
      P !== void 0 ? (M.stop(), h = P, x()) : (x(), N ? M.stop() : M.start());
    },
    destroy() {
      M.stop(), H();
    }
  };
}
const Mm = "(prefers-reduced-motion: reduce)", ri = () => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia(Mm) : null;
function Sm(e) {
  const n = ri();
  return n?.addEventListener("change", e), () => n?.removeEventListener("change", e);
}
function ir(e) {
  const n = di(Sm, () => ri()?.matches ?? !1, () => !1);
  return e ?? n;
}
function Cm(e) {
  const n = e.getBoundingClientRect(), a = document.createRange();
  a.selectNodeContents(e);
  const r = [];
  for (const s of Array.from(a.getClientRects())) {
    if (s.width < 1) continue;
    const i = (s.top + s.bottom) / 2 - n.top, o = r.find((u) => i > u.top && i < u.bottom), l = { left: s.left - n.left, right: s.right - n.left, top: s.top - n.top, bottom: s.bottom - n.top };
    o ? (o.left = Math.min(o.left, l.left), o.right = Math.max(o.right, l.right), o.top = Math.min(o.top, l.top), o.bottom = Math.max(o.bottom, l.bottom)) : r.push(l);
  }
  return r.sort((s, i) => s.top - i.top);
}
function Pm(e, n) {
  const a = se.write;
  let r = [];
  const s = (o, l, u) => {
    const p = ke(u, o, l);
    return De(p) * a.easeShare + (1 - a.easeShare) * p;
  }, i = () => (r.length > 1 ? a.nextAtMs + a.nextMs : a.firstAtMs + a.firstMs) + a.leaveAtMs + a.leaveMs;
  return {
    measure() {
      r = Cm(e);
    },
    end: i,
    hide() {
      e.style.clipPath = "inset(0 0 100% 0)", n.style.opacity = "0";
    },
    show() {
      e.style.clipPath = "", n.style.opacity = "0";
    },
    draw(o) {
      const [l, u] = r;
      if (!l || o >= i()) {
        this.show();
        return;
      }
      const p = a.firstAtMs + a.firstMs + a.hopMs, c = u !== void 0 && o >= p, h = c ? u : l, f = c ? s(a.nextAtMs, a.nextMs, o) : s(a.firstAtMs, a.firstMs, o), g = e.clientWidth, v = l.bottom - l.top, k = h.right - (h.right - h.left) * f, w = c ? (l.bottom + u.top) / 2 : -v, y = u === void 0 ? h.bottom + v : c ? u.bottom : (l.bottom + u.top) / 2;
      if (c && f >= 1) e.style.clipPath = "";
      else {
        const A = (M) => `${M.toFixed(2)}px`;
        e.style.clipPath = `polygon(${A(-v)} ${A(-v)}, ${A(g + v)} ${A(-v)}, ${A(g + v)} ${A(y)}, ${A(k)} ${A(y)}, ${A(k)} ${A(w)}, ${A(-v)} ${A(w)})`;
      }
      const b = c ? $t(ke(o, p, a.hopShowMs)) * (1 - Za(ke(o, a.nextAtMs + a.nextMs + a.leaveAtMs, a.leaveMs))) : $t(ke(o, a.showAtMs, a.showMs)) * (1 - Za(u === void 0 ? ke(o, a.firstAtMs + a.firstMs + a.leaveAtMs, a.leaveMs) : ke(o, a.firstAtMs + a.firstMs, a.hopMs))), x = Se(h.right + a.overshootStart, h.left - a.overshootEnd, f);
      n.style.opacity = b > 0 ? "1" : "0", n.style.transform = `translate(${x}px, ${(h.top + h.bottom) / 2}px) translate(-50%, -50%) scaleY(${Mt(b)})`;
    }
  };
}
function Hm({ motion: e, size: n, to: a, run: r, reduced: s, paused: i = !1, at: o, rate: l = 1, onEnd: u, splash: p = !1, className: c }) {
  const h = `${e}|${r ?? ""}`, [f, g] = R(null), v = $(null), k = $({ motion: e, to: a, reduced: s, at: o, onEnd: u, size: n, splash: p, paused: i, rate: l }), w = $(null), y = $(null), [b, x] = R(h), A = e === "none";
  !A && b !== h && x(h);
  const M = A ? b !== h && f !== b : f !== h;
  return Ce(() => {
    k.current = { motion: e, to: a, reduced: s, at: o, onEnd: u, size: n, splash: p, paused: i, rate: l };
    const H = v.current;
    !H || !M || (w.current || (w.current = Am(H, k, () => {
      w.current = null, g(y.current);
    })), e === "none" ? w.current.finish() : y.current !== h && (y.current = h, w.current.begin(e)), w.current.refresh());
  }), Ce(
    () => () => {
      w.current?.destroy(), w.current = null, y.current = null;
    },
    []
  ), M ? /* @__PURE__ */ m("span", { ref: v, className: ["mds-micro-logo-opening", c].filter(Boolean).join(" "), "aria-hidden": "true", children: [
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-back" }),
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-board", style: { width: n, height: n * Ye.height / Ye.width }, children: /* @__PURE__ */ t(ti, { width: n }) })
  ] }) : null;
}
const Wr = (e) => e.startsWith("open-");
function b8({ shape: e = "symbol", motion: n = "none", size: a, to: r, reduced: s, ...i }) {
  const o = ir(s);
  return r !== void 0 ? /* @__PURE__ */ t(
    Hm,
    {
      motion: Wr(n) ? n : "none",
      size: a ?? j("size.splash-lockup"),
      to: r,
      reduced: o,
      ...i
    }
  ) : /* @__PURE__ */ t(
    Bm,
    {
      shape: e,
      motion: Wr(n) ? "none" : n,
      size: a ?? j(e === "lockup" ? "size.splash-lockup" : "size.ask-button"),
      reduced: o,
      ...i
    }
  );
}
function Bm({
  shape: e,
  motion: n,
  size: a,
  from: r,
  run: s,
  paused: i = !1,
  level: o = 0,
  unread: l = !1,
  onEnd: u,
  reduced: p,
  at: c,
  rate: h = 1,
  label: f,
  className: g,
  ref: v
}) {
  const k = $(null), w = $(null);
  Ce(() => {
    const x = k.current, A = x?.querySelector(".mds-micro-logo-symbol");
    if (!x || !A) return;
    const M = Nm(x, A);
    return w.current = M, () => {
      M.destroy(), w.current = null;
    };
  }, [e, l]), Ce(() => {
    w.current?.update({ motion: n, run: s, from: r, paused: i, level: o, reduced: p, at: c, rate: h, onEnd: u });
  });
  const y = e === "lockup", b = y ? a * Ye.height / Ye.width : a;
  return /* @__PURE__ */ t(
    "span",
    {
      ref: (x) => {
        k.current = x, typeof v == "function" ? v(x) : v && (v.current = x);
      },
      className: ["mds-micro-logo", y ? "mds-micro-logo--lockup" : "", g].filter(Boolean).join(" "),
      style: { width: a, height: b },
      "data-motion": n,
      role: f ? "img" : void 0,
      "aria-label": f,
      "aria-hidden": f ? void 0 : !0,
      children: y ? /* @__PURE__ */ t(ti, { width: a, children: /* @__PURE__ */ t(Ea, { size: zn(a).box, unread: l }) }) : /* @__PURE__ */ t(Ea, { size: a, unread: l })
    }
  );
}
const Da = j("motion.brand.logo.tip.appear-at-ms"), Tm = j("motion.brand.logo.tip.appear-ms"), Lm = j("motion.brand.logo.tip.leave-ms"), $m = j("motion.brand.logo.tip.stay-ms");
function k8({ open: e, anchor: n, title: a, children: r, onDismiss: s, reduced: i, at: o }) {
  const l = ir(i), u = $(null), p = $(s), [c, h] = R(e ? "in" : "off"), [f, g] = R(e);
  return f !== e && (g(e), h(e ? "in" : c === "in" ? "out" : "off")), K(() => {
    p.current = s;
  }), Ce(() => {
    const v = u.current, k = n.current, w = v?.offsetParent ?? document.documentElement;
    if (!v || !k) return;
    const y = k.getBoundingClientRect(), b = w.getBoundingClientRect(), x = j("space")[3], A = y.left - b.left + y.width / 2, M = Math.max(x, Math.min(y.left - b.left, b.width - x - v.offsetWidth));
    v.style.left = `${M}px`, v.style.top = `${y.bottom - b.top + x}px`, v.style.setProperty("--mds-micro-logo-tip-point", `${A - M}px`);
  }, [c, n]), K(() => {
    if (c !== "in" || o !== void 0) return;
    const v = l ? 0 : Da, k = () => p.current();
    let w = !1;
    const y = window.setTimeout(() => {
      w = !0;
    }, v), b = window.setTimeout(k, v + $m), x = () => {
      w && k();
    };
    return window.addEventListener("pointerdown", x, !0), window.addEventListener("keydown", x, !0), () => {
      window.clearTimeout(y), window.clearTimeout(b), window.removeEventListener("pointerdown", x, !0), window.removeEventListener("keydown", x, !0);
    };
  }, [c, l, o]), K(() => {
    if (c !== "out") return;
    const v = window.setTimeout(() => h("off"), Lm);
    return () => window.clearTimeout(v);
  }, [c]), c === "off" ? null : /* @__PURE__ */ m(
    "span",
    {
      ref: u,
      "aria-hidden": "true",
      className: ["mds-micro-logo-tip", `mds-micro-logo-tip--${c}`, l ? "mds-micro-logo-tip--calm" : ""].filter(Boolean).join(" "),
      style: o === void 0 ? void 0 : jm(o, l),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-micro-logo-tip-title", children: a }),
        r
      ]
    }
  );
}
function jm(e, n) {
  return { animationPlayState: "paused", animationDelay: `${(n ? 0 : Da) - Math.min(e, Da + Tm)}ms` };
}
function v8({ play: e, children: n, onEnd: a, paused: r = !1, reduced: s, at: i, rate: o = 1, className: l }) {
  const u = ir(s), p = $(null), c = $(null), h = $({ onEnd: a, rate: o }), f = $(0);
  return Ce(() => {
    h.current = { onEnd: a, rate: o };
  }), Ce(() => {
    f.current = 0;
  }, [e]), Ce(() => {
    if (!p.current || !c.current) return;
    const g = Pm(p.current, c.current);
    if (!e) {
      g.hide();
      return;
    }
    if (u) {
      g.show(), h.current.onEnd?.();
      return;
    }
    if (g.measure(), g.draw(i ?? f.current), i !== void 0 || r) return;
    const v = sr((k) => f.current >= g.end() ? !1 : (f.current += k * h.current.rate, g.draw(f.current), f.current < g.end() ? !0 : (h.current.onEnd?.(), !1)));
    return v.start(), v.stop;
  }, [e, r, u, i]), /* @__PURE__ */ m("span", { className: ["mds-micro-logo-write", l].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t("span", { ref: p, className: "mds-micro-logo-write-text", children: n }),
    /* @__PURE__ */ t("span", { ref: c, className: "mds-micro-logo-write-line", "aria-hidden": "true" })
  ] });
}
function x8({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: s,
  draft: i = !1,
  cancelled: o = !1,
  badge: l,
  time: u,
  onPress: p,
  onLongPress: c,
  landed: h,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: v,
  state: k = "idle",
  disabled: w = !1,
  trailing: y,
  className: b,
  id: x,
  style: A,
  ref: M,
  ...H
}) {
  const { isPressed: P, pressProps: N } = ee({ onPress: p, onLongPress: c, disabled: w }), { hidden: S } = ze();
  if (vt(h, f), k === "loading")
    return /* @__PURE__ */ m("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: x, style: A, ref: M, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "mark" }) }),
      /* @__PURE__ */ m("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
    ] });
  const C = [
    "mds-movement-row",
    "mds-object-row",
    P ? "mds-object-row--pressed" : "",
    w ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    o ? "mds-movement-row--cancelled" : "",
    /* §8 fix 2: the money rows' text column shrinks and the title clamps
       to two lines so the amount never drops below the name. */
    "mds-movement-row--money-text",
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the circle 28
       lead is the default (القرار 85 §3). */
    s !== void 0 ? "mds-movement-row--with-mark" : "",
    /* §6 (القرار 85 — البند 192): with the amounts hidden the circle
       keeps its SHAPE (filled/hollow) but rests gray — the meaning's
       color disappears with the amount itself. */
    S ? "mds-movement-row--amounts-hidden" : "",
    b
  ].filter(Boolean).join(" "), B = Ie(a, {
    direction: o ? void 0 : r,
    hidden: S,
    texts: we()
  }).aria, Z = [
    ...o ? [d("movement.badgeCancelled"), `${d("movement.wasAmount")} ${B}`] : [
      i && !l ? d("movement.badgeUnsaved") : "",
      B
    ],
    e,
    n,
    !o && l ? l.label : "",
    u ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ m(
    "button",
    {
      ref: M,
      id: x,
      style: A,
      type: "button",
      className: C,
      disabled: w,
      "aria-label": Z,
      "data-ds-check": "movement-row",
      "data-ds-row": "",
      ...N,
      ...pt({ id: x, landed: h, presence: g }),
      onAnimationEnd: jt(v),
      ...H,
      children: [
        s !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. Money rows lead with the CIRCLE (القرار 85 §3: the
             circle is the only mark a money amount may carry); `mark`
             stays the A7 exception the host decides. */
          /* @__PURE__ */ t(Oe, { value: s })
        ) : (
          /* القرار 85 §3 (replacing C5's bare 20 arrow — decision 58's
             «سهم رمادي بلا حاوية» becomes «الدائرة بألوانها»): the
             movement circle at 28 (size.icon-movement) — money-in FILLED
             green for in, money-out HOLLOW petrol for out — never flipped
             in RTL (↙ in / ↗ out stay fixed), and a cancelled row's circle
             turns text-secondary with its amount (§2.1). */
          /* @__PURE__ */ t("span", { className: "mds-movement-row-icon", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Gt, {}) })
        ),
        /* @__PURE__ */ m("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong mds-clamp-2", children: e }),
          (n ?? "") || i || o || l ? (
            /* §5 (القرار 85): the badge is the LAST thing on the SECOND
               line — after the caption, dropping to its own line when it
               does not fit, never truncated. ONE badge per row: the
               problem badge (the `badge` slot) over the draft's waiting
               one; a cancelled row keeps «ملغاة» alone. */
            /* @__PURE__ */ m("span", { className: "mds-object-row-caption mds-type-caption", children: [
              typeof n == "string" ? fe({ text: n }) : n,
              o ? /* @__PURE__ */ t(Le, { tone: "neutral", label: d("movement.badgeCancelled") }) : !o && l ? /* @__PURE__ */ t(Le, { tone: l.tone ?? "problem", label: l.label }) : i ? /* @__PURE__ */ t(Le, { tone: "waiting", label: d("movement.badgeUnsaved") }) : null
            ] })
          ) : null
        ] }),
        /* @__PURE__ */ m("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(Ne, { value: a, direction: r, muted: o }) }),
          typeof (y ?? u) == "string" || (y ?? u) ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof (y ?? u) == "string" ? fe({ text: y ?? u }) : y ?? u }) : null
        ] })
      ]
    }
  );
}
const y8 = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function w8({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: s,
  time: i,
  onPress: o,
  onLongPress: l,
  landed: u,
  onLandedEnd: p,
  presence: c,
  onPresenceEnd: h,
  state: f = "idle",
  disabled: g = !1,
  className: v,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const { isPressed: x, pressProps: A } = ee({ onPress: o, onLongPress: l, disabled: g }), { hidden: M } = ze();
  if (vt(u, p), f === "loading")
    return /* @__PURE__ */ m("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: k, style: w, ref: y, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(re, { variant: "mark" }) }),
      /* @__PURE__ */ m("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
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
    s !== void 0 ? "mds-transfer-row--with-mark" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the transfer circle
       keeps its composite shape but rests gray like every meaning's
       color. */
    M ? "mds-transfer-row--amounts-hidden" : "",
    v
  ].filter(Boolean).join(" "), P = [
    Ie(r, { direction: "transfer", hidden: M, texts: we() }).aria,
    d("sr.transferRoute", { from: e, to: n }),
    a,
    i ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ m(
    "button",
    {
      ref: y,
      type: "button",
      id: k,
      style: w,
      className: H,
      disabled: g,
      "aria-label": P,
      "data-ds-check": "transfer-row",
      "data-ds-row": "",
      ...A,
      ...pt({ id: k, landed: u, presence: c }),
      onAnimationEnd: jt(h),
      ...b,
      children: [
        s !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(Oe, { value: s })
        ) : (
          /* القرار 85 §3: the composite transfer circle at 28 — the filled
             brand-signal circle with the white Bold arrows on top, never
             flipped, on a white surface alone. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(As, {}) })
        ),
        /* @__PURE__ */ m("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ m("span", { className: "mds-transfer-row-route", children: [
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-from", children: e }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-to", children: n })
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ m("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(Ne, { value: r, direction: "transfer" }) }),
          i ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: fe({ text: i }) }) : null
        ] })
      ]
    }
  );
}
const N8 = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Zm = {
  cash: ys,
  bank: Do,
  wallet: _o
};
function A8({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: o = "idle",
  landed: l,
  onLandedEnd: u,
  presence: p,
  onPresenceEnd: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { hidden: w } = ze(), y = !w && (typeof a == "number" ? a < 0 : typeof a == "string" ? a.trim().startsWith("-") || a.trim().startsWith("−") : !1), b = o === "loading", x = Zm[n], { isPressed: A, pressProps: M } = ee({ onPress: i, disabled: b });
  vt(l, u);
  const H = [
    e,
    d("fund.balanceWord"),
    s ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), P = [
    "mds-card-shell",
    "mds-fund-card",
    A ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      ref: v,
      type: "button",
      id: f,
      style: g,
      className: P,
      "aria-label": H,
      disabled: b,
      "data-ds-check": "fund-card",
      ...pt({ id: f, landed: l, presence: p }),
      onAnimationEnd: jt(c),
      ...M,
      ...k,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(Oe, { size: "sm", children: /* @__PURE__ */ t(x, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          s ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t(re, { variant: "hero" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] }) : w ? /* @__PURE__ */ t(Ne, { value: a, size: "lg" }) : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t(Ne, { value: a, size: "lg" }),
          /* @__PURE__ */ m("span", { className: "mds-fund-card-last mds-type-caption", children: [
            r,
            y ? /* @__PURE__ */ t(Le, { tone: "problem", label: d("money.badgeBelowZero") }) : null
          ] })
        ] }) })
      ]
    }
  );
}
const M8 = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Ur(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Rm({
  value: e,
  total: n,
  direction: a,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const { hidden: p } = ze(), c = p && r !== "loading", h = r === "loading", f = Ur(e), g = Ur(n), v = g !== null && g > 0 && f !== null && f >= 0, k = v ? Math.min(f, g) : 0, w = v ? g : 1, y = Math.round(k / w * 1e3) / 10, b = Math.max(w - k, 0), x = $(null), A = $(null);
  Ce(() => {
    const H = x.current, P = A.current;
    if (A.current = y, !H || P === null || P === y || P <= 0 || y <= 0) {
      H && H.removeAttribute("data-fill-anim");
      return;
    }
    H.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(P / y * 1e4) / 1e4)
    ), H.setAttribute("data-fill-anim", "from");
    const N = () => H.setAttribute("data-fill-anim", "settled"), S = requestAnimationFrame(() => requestAnimationFrame(N));
    return () => cancelAnimationFrame(S);
  });
  const M = [
    "mds-payment-progress",
    c ? "mds-payment-progress--hidden" : "",
    h ? "mds-payment-progress--loading" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: l,
      id: i,
      style: o,
      className: M,
      role: c || h ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: Ie(e, { texts: we() }).aria,
        total: Ie(n, { texts: we() }).aria
      }),
      "aria-valuenow": c || h ? void 0 : y,
      "aria-valuemin": c || h ? void 0 : 0,
      "aria-valuemax": c || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...u,
      children: c ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: we().hidden }) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: x,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ m("span", { className: "mds-payment-progress-line", children: [
          d("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(Ne, { value: k / 1e3, direction: a }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(Ne, { value: b / 1e3, direction: a }) })
        ] })
      ] })
    }
  );
}
const S8 = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function C8({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: o,
  markTone: l,
  mark: u = !0,
  action: p,
  onPress: c,
  state: h = "idle",
  landed: f,
  onLandedEnd: g,
  presence: v,
  onPresenceEnd: k,
  className: w,
  id: y,
  style: b,
  ref: x,
  ...A
}) {
  const { hidden: M } = ze(), H = h === "loading", { isPressed: P, pressProps: N } = ee({ onPress: c, disabled: H });
  vt(f, g);
  const S = a === "owed-to-you" ? "forYou" : "againstYou", C = a === "owed-to-you" ? "in" : "out";
  if (H)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: y, style: b, ref: x, children: /* @__PURE__ */ m("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(Oe, { children: /* @__PURE__ */ t(re, { variant: "mark" }) }),
      /* @__PURE__ */ m("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
    ] }) });
  const B = [
    e,
    Ie(n, { debt: S, texts: we() }).aria,
    r,
    s !== void 0 && i !== void 0 ? d("sr.debtProgress", {
      paid: Ie(s, { texts: we() }).aria,
      total: Ie(i, { texts: we() }).aria
    }) : "",
    o === "overdue" ? d("debt.overdue") : "",
    o === "done" ? d("debt.settled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), Z = [
    "mds-card-shell",
    "mds-debt-card",
    P ? "mds-card-shell--pressed" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    M ? "mds-debt-card--amounts-hidden" : "",
    w
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      ref: x,
      type: "button",
      id: y,
      style: b,
      className: Z,
      "aria-label": B,
      "data-ds-check": "debt-card",
      ...pt({ id: y, landed: f, presence: v }),
      onAnimationEnd: jt(k),
      ...N,
      ...A,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-debt-card-head", children: [
          u ? /* @__PURE__ */ t(Oe, { tone: l, value: e }) : null,
          /* @__PURE__ */ m("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong mds-clamp-2", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? fe({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ m("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ m("span", { className: "mds-type-amount-row mds-debt-card-value", children: [
              /* @__PURE__ */ t("span", { className: `mds-debt-card-circle mds-debt-card-circle--${C}`, "aria-hidden": "true", children: C === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Gt, {}) }),
              /* @__PURE__ */ t(Ne, { value: n, debt: S, direction: C })
            ] }),
            o === "overdue" ? /* @__PURE__ */ t(Le, { tone: "waiting", label: d("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ t(Le, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !M && s !== void 0 && i !== void 0 && o !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(Rm, { value: s, total: i, direction: C }) }) : null,
        o !== "done" && p ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: p }) : null
      ]
    }
  );
}
const P8 = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Yr({
  label: e,
  counted: n,
  value: a,
  side: r,
  loading: s,
  compact: i,
  colRef: o
}) {
  return /* @__PURE__ */ m("span", { ref: o, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ m("span", { className: "mds-debt-summary-label mds-type-label", children: [
      /* @__PURE__ */ t("span", { className: `mds-debt-summary-circle mds-debt-summary-circle--${r === "forYou" ? "for-you" : "against-you"}`, "aria-hidden": "true", children: r === "forYou" ? /* @__PURE__ */ t(Yt, { size: 24 }) : /* @__PURE__ */ t(Gt, { size: 24 }) }),
      e
    ] }),
    s ? /* @__PURE__ */ t(re, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). §2.3: the total takes the
         circle's color through the unified direction. */
      /* @__PURE__ */ t(Ne, { value: a, size: i ? "md" : "lg", direction: r === "forYou" ? "in" : "out" })
    ),
    s ? /* @__PURE__ */ t(re, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function H8({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = a === "loading", { hidden: p } = ze(), [c, h] = R([!1, !1]), f = $([null, null]), g = $(null), v = $(""), k = $(0), w = $(() => {
  }), y = he(() => {
    const A = g.current;
    if (!A || u) return;
    const H = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(A.clientWidth)}`, P = H !== v.current;
    if (v.current = H, P) {
      k.current = 0, h([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => w.current()));
      return;
    }
    let N = !1;
    const S = [!1, !1];
    f.current.forEach((C, B) => {
      C && C.getBoundingClientRect().width > A.clientWidth + 1 && (S[B] = !0, N = !0);
    }), h((C) => {
      const B = [C[0] || S[0], C[1] || S[1]];
      return B[0] === C[0] && B[1] === C[1] ? C : B;
    }), N && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => w.current())) : k.current = 0;
  }, [u]);
  Ce(() => {
    w.current = y;
  }, [y]), Ce(() => {
    if (y(), typeof MutationObserver > "u") return;
    const A = new MutationObserver(() => w.current());
    return A.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => A.disconnect();
  }, [y]);
  const b = [
    d("debt.forYou"),
    Ie(e.value, { texts: we() }).aria,
    e.counted
  ].join(" "), x = [
    d("debt.againstYou"),
    Ie(n.value, { texts: we() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: (A) => {
        g.current = A, typeof o == "function" ? o(A) : o && typeof o == "object" && (o.current = A);
      },
      id: s,
      style: i,
      className: [
        "mds-debt-summary",
        u ? "mds-debt-summary--loading" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        p ? "mds-debt-summary--amounts-hidden" : "",
        r
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${b}. ${x}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ t(
          Yr,
          {
            label: d("debt.forYou"),
            counted: e.counted,
            value: e.value,
            side: "forYou",
            loading: u,
            compact: c[0],
            colRef: (A) => {
              f.current[0] = A;
            }
          }
        ),
        /* @__PURE__ */ t(
          Yr,
          {
            label: d("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            side: "againstYou",
            loading: u,
            compact: c[1],
            colRef: (A) => {
              f.current[1] = A;
            }
          }
        )
      ]
    }
  );
}
const B8 = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Em(e) {
  return d(`badge.${e}`);
}
function T8({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: o = !1,
  action: l,
  onPress: u,
  state: p = "idle",
  landed: c,
  onLandedEnd: h,
  presence: f,
  onPresenceEnd: g,
  className: v,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const x = p === "loading", A = x || o, { isPressed: M, pressProps: H } = ee({ onPress: u, disabled: A });
  if (vt(c, h), x)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: k, style: w, ref: y, children: /* @__PURE__ */ m("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(Oe, { children: /* @__PURE__ */ t(re, { variant: "mark" }) }),
      /* @__PURE__ */ m("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(re, { variant: "caption" }) })
    ] }) });
  const P = [
    e,
    n,
    a != null ? Ie(a, { texts: we() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Em(s) : "",
    o ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), N = [
    "mds-card-shell",
    "mds-order-card",
    M ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    v
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      ref: y,
      type: "button",
      id: k,
      style: w,
      className: N,
      "aria-label": P,
      "data-ds-check": "order-card",
      ...pt({ id: k, landed: c, presence: f }),
      onAnimationEnd: jt(g),
      disabled: A || void 0,
      ...H,
      ...b,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(Oe, { value: e }),
          /* @__PURE__ */ m("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(Ne, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ m("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Qn, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? fe({ text: r }) : r }),
          i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(Le, { tone: s }) }) : null
        ] }) : null,
        !o && l ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const L8 = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Vm(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Im(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? e - 1 : e;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function $8({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  header: i,
  state: o = "idle",
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const f = o === "loading";
  return /* @__PURE__ */ m(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      role: "radiogroup",
      className: ["mds-week-strip", i ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: [
        i ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ m("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ t(
              $e,
              {
                label: d("manage.srPrevWeek"),
                onPress: i.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ t(zt, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": i.monthSr ?? i.monthLabel,
                onClick: i.onMonthPress,
                children: fe({ text: i.monthLabel })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: i.isCurrentWeek,
                onClick: i.onToday,
                children: d("manage.today")
              }
            ),
            /* @__PURE__ */ t(
              $e,
              {
                label: d("manage.srNextWeek"),
                onPress: i.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ t(lt, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((g) => {
          const v = Vm(g.date);
          if (!v) return null;
          const k = Im(v.y, v.m, v.d), w = n === g.date, y = a === g.date, b = g.items ?? 0, x = d(`day.${k}`) ?? String(k), A = d(`month.${v.m}`) ?? String(v.m), M = [
            `${x} ${v.d} ${A}`,
            y ? d("sr.weekStripToday") : "",
            b > 0 ? d("sr.weekStripItems", { counted: b }) : ""
          ].filter(Boolean).join(d("sr.listSeparator"));
          return /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": w,
              "aria-label": M,
              className: [
                "mds-week-strip-day",
                w ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: f || void 0,
              onClick: () => s?.(g.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: x }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: v.d }),
                !f && b > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: i ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : b <= 3 ? Array.from({ length: b }, (H, P) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, P)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: b }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            g.date
          );
        })
      ]
    }
  );
}
const j8 = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Dm(e) {
  const n = `badge.${e}`;
  return d(n);
}
const Dt = 64;
function Fm(e) {
  return vi({ h: e, m: 0 });
}
function Z8({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = s === "loading", h = Array.from({ length: Math.max(0, a - n) }, (k, w) => n + w), f = (k) => (k / 60 - n) * Dt;
  if (!c && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: d("agenda.emptyDay") });
  const g = [...e].sort((k, w) => k.hour * 60 + (k.startMinutes ?? 0) - (w.hour * 60 + (w.startMinutes ?? 0))), v = [];
  return g.forEach((k, w) => {
    const y = k.hour * 60 + (k.startMinutes ?? 0), b = k.minutes ? y + k.minutes : y, x = v.find((A) => y < A.end && b > A.start);
    x ? (x.items.push(w), x.end = Math.max(x.end, b)) : v.push({ start: y, end: b, items: [w] });
  }), /* @__PURE__ */ m(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-day-timeline", c ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...p,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: h.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: fe({ text: Fm(k) }) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: h.length * Dt },
            children: c ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Dt, insetInline: 0, height: Dt * 1.5 }, children: /* @__PURE__ */ t(re, { variant: "body" }) }) : /* @__PURE__ */ m(J, { children: [
              v.map((k) => {
                const w = 100 / k.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: f(k.start),
                      height: Math.max(k.end - k.start, 0) * (Dt / 60)
                    },
                    children: k.items.map((y, b) => {
                      const x = g[y], A = x.hour * 60 + (x.startMinutes ?? 0), M = x.minutes ? A + x.minutes : A, H = [
                        x.time,
                        x.label,
                        x.tone && x.tone !== "neutral" ? Dm(x.tone) : ""
                      ].filter(Boolean).join(d("sr.listSeparator"));
                      return x.minutes ? /* @__PURE__ */ m(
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
                            top: f(A) - f(k.start),
                            insetInlineStart: `${b * w}%`,
                            width: `calc(${w}% - ${b === 0 ? 0 : 4}px)`,
                            height: Math.max((M - A) * (Dt / 60), 32)
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: x.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: x.time ? fe({ text: x.time }) : null })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ m(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(A) - f(k.start),
                            insetInlineStart: `${b * w}%`,
                            maxWidth: `${w}%`
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-chip", children: /* @__PURE__ */ m("span", { className: "mds-day-timeline-moment-chip-text", children: [
                              x.time ? /* @__PURE__ */ t(J, { children: fe({ text: `${x.time} · ` }) }) : null,
                              x.label
                            ] }) })
                          ]
                        },
                        y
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
const R8 = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function E8({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: s,
  mark: i = !0,
  highlight: o,
  state: l = "idle",
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const g = l === "loading", v = e.filter((x) => x.rows.length > 0), k = $(null), [w, y] = R(!1);
  Ce(() => {
    const x = k.current;
    if (!x) return;
    const A = () => {
      const H = x.scrollHeight > x.clientHeight + 1;
      y((P) => P === H ? P : H);
    };
    if (A(), typeof ResizeObserver > "u") return;
    const M = new ResizeObserver(A);
    return M.observe(x), Array.from(x.children).forEach((H) => M.observe(H)), () => M.disconnect();
  }, [v.length, g]), K(() => {
    if (!r || !k.current) return;
    const x = k.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (k.current.scrollTop = x.offsetTop);
  }, [r]);
  const b = () => {
    !s || !k.current || k.current.scrollTop < k.current.clientHeight && s();
  };
  return g ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: p, style: c, ref: h, ...f, children: [0, 1].map((x) => /* @__PURE__ */ m("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(re, { variant: "caption" }) }),
    /* @__PURE__ */ m(qe, { children: [
      /* @__PURE__ */ t(wt, { label: "…", leading: /* @__PURE__ */ t(re, { variant: "mark" }), value: /* @__PURE__ */ t(re, { variant: "caption" }) }),
      /* @__PURE__ */ t(wt, { label: "…", leading: /* @__PURE__ */ t(re, { variant: "mark" }), value: /* @__PURE__ */ t(re, { variant: "caption" }) })
    ] })
  ] }, x)) }) : v.length === 0 ? /* @__PURE__ */ t(
    ar,
    {
      label: d("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(un, { size: 24 })
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: h,
      id: p,
      style: c,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...f,
      children: [
        a,
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-agenda-list-scroll", w ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: k,
            onScroll: b,
            children: v.map((x) => /* @__PURE__ */ m("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ m("span", { children: [
                typeof x.label == "string" && o && x.label.startsWith(o) ? /* @__PURE__ */ m(J, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: o }),
                  fe({ text: x.label.slice(o.length) })
                ] }) : fe({ text: x.label }),
                /* @__PURE__ */ m("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  d("sr.listSeparator"),
                  x.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(qe, { children: x.rows.map((A) => (
                /* المطابقة مع الصورة/أ6: الوقت في نهاية السطر الأول بنفس
                   صيغة ووزن صفوف التقويم — caption ثانوي لا قيمة مالية
                   (16/600 كان يقلب «ص 10:00» بعزل ltr على السطر كله
                   ويثقله) — وR3 يفصل أرقام الوقت في عزلها والصاد/الميم
                   خارجَيه، والشارة تحتها في سطر النهاية الثاني؛
                   layout="share" يبقي وقت السطر الأول فوق النص دائماً
                   (الوصف الطويل كان يُنزله سطراً — طلب 1192). */
                /* @__PURE__ */ t(
                  wt,
                  {
                    label: A.label,
                    caption: A.caption,
                    value: A.time ? /* @__PURE__ */ t("span", { className: "mds-agenda-list-time", children: fe({ text: A.time }) }) : void 0,
                    layout: "share",
                    trailing: A.badge ?? (A.tone ? /* @__PURE__ */ t(Le, { tone: A.tone }) : void 0),
                    onPress: A.onPress,
                    leading: i === !1 ? !1 : A.label
                  },
                  `${A.label}-${A.time}`
                )
              )) })
            ] }, x.label))
          }
        )
      ]
    }
  );
}
const V8 = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function I8({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const c = s === "loading", h = e.some((f) => f.slots.length > 0);
  return !c && !h ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: d("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...p,
      children: e.map((f) => /* @__PURE__ */ m("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: f.label }),
        c ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (g, v) => /* @__PURE__ */ t(re, { variant: "caption" }, v)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((g) => {
          const v = f.disabled?.includes(g) ?? !1, k = n === g;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": v ? `${g} ${d("sr.slotUnavailable")}` : g,
              disabled: v,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(g),
              children: /* @__PURE__ */ t("span", { className: "mds-slot-picker-slot-label", children: fe({ text: g }) })
            },
            g
          );
        }) })
      ] }, f.label))
    }
  );
}
const D8 = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], _m = Math.max(
  He.track.fill,
  He.track["dot-delay"] + He.track.dot,
  He.track["text-delay"] + He.track.text
), Om = He.duration.sm;
function Gr({
  items: e,
  current: n,
  fillFrom: a
}) {
  return /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((r, s) => {
    const i = s === n ? "current" : s < n ? "done" : "", o = s === n && r.tone === "problem";
    return /* @__PURE__ */ m(
      "div",
      {
        className: [
          "mds-status-track-step",
          i ? `mds-status-track-step--${i}` : "",
          o ? "mds-status-track-step--problem" : ""
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ m("span", { className: "mds-status-track-dot-row", children: [
            s < e.length - 1 ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-status-track-line",
                  s < n ? "mds-status-track-line--done" : ""
                ].filter(Boolean).join(" "),
                "data-ds-fill": a !== void 0 && s >= a && s < n ? "new" : void 0
              }
            ) : null,
            /* @__PURE__ */ t("span", { className: "mds-status-track-dot" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-status-track-label mds-type-micro", children: r.label })
        ]
      },
      `${r.label}-${s}`
    );
  }) });
}
function F8({
  items: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = Math.max(0, Math.min(n, e.length - 1)), u = e[l]?.label ?? "", p = [
    d("sr.statusTrackStages"),
    d("sr.statusTrackStep", { n: l + 1, m: e.length }),
    u
  ].join(d("sr.listSeparator")), [c, h] = R(null), [f, g] = R(null), v = e[l]?.tone, k = `${l}|${v ?? ""}|${e.map((y) => `${y.label}|${y.tone ?? ""}`).join("§")}`;
  if (c === null || c.sig !== k) {
    const y = (f?.key ?? 0) + 1, b = c !== null && l > c.value && v !== "problem" && v !== "neutral", x = c === null ? null : b ? { kind: "advance", from: c.value, key: y } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: c.value, items: c.items, key: y }
    );
    h({ sig: k, value: l, tone: v, items: e }), x !== null ? g(x) : f !== null && g(null);
  }
  return K(() => {
    if (!f) return;
    const y = f.kind === "advance" ? _m : Om, b = window.setTimeout(() => g(null), y + 80);
    return () => window.clearTimeout(b);
  }, [f]), /* @__PURE__ */ m(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "group",
      "aria-label": p,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": f ? f.kind === "advance" ? "advancing" : "settling" : void 0,
      ...o,
      children: [
        f?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(Gr, { items: f.items, current: f.from }) }) : null,
        /* @__PURE__ */ t(
          Gr,
          {
            items: e,
            current: l,
            fillFrom: f?.kind === "advance" ? f.from : void 0
          }
        )
      ]
    }
  );
}
const _8 = ["early", "mid", "last", "problem"];
function Pn(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Xr(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function qm({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  showNumber: i = !1,
  message: o,
  whatsAppLabel: l,
  channels: u = "both",
  canCall: p = !0,
  placement: c = "inline",
  primaryChannel: h,
  status: f,
  disabled: g = !1,
  numberLine: v = "top",
  onBeforeOpen: k,
  className: w,
  id: y,
  style: b,
  ref: x,
  ...A
}) {
  const M = Pn(e), [H, P] = R(!1), [N, S] = R(!1), [C, B] = R(null), [Z, T] = R(null), [V, L] = R(!1), I = async () => {
    try {
      await navigator.clipboard.writeText(e.replace(/[^\d]/g, ""));
    } catch {
    }
    P(!0), window.setTimeout(() => P(!1), 2e3);
  };
  if (s)
    return /* @__PURE__ */ m(
      "div",
      {
        ref: x,
        id: y,
        style: b,
        className: ["mds-contact-bar", "mds-contact-bar--locked", w].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": d("contact.marketNote"),
        ...A,
        children: [
          /* @__PURE__ */ m("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
        ]
      }
    );
  const U = Z ? Pn(Z) : M, E = C !== null, D = V ? { text: d("contact.numberError"), icon: null } : f ?? null, X = (ie) => (pe) => {
    !k || Z || (pe.preventDefault(), B(ie), L(!1), k().then((ue) => {
      T(ue), B(null);
      const oe = ie === "call" ? `tel:${Pn(ue)}` : Xr(Pn(ue), o);
      window.open(oe, ie === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      B(null), L(!0);
    }));
  }, ne = /* @__PURE__ */ m(
    "a",
    {
      className: [
        "mds-button",
        h === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: p ? `tel:${U}` : void 0,
      role: p ? void 0 : "button",
      onClick: p ? X("call") : (ie) => {
        ie.preventDefault(), S(!0);
      },
      "aria-disabled": g || E ? "true" : void 0,
      "aria-busy": C === "call" ? "true" : void 0,
      "aria-label": d("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(fl, { size: 20 }) }),
        d("contact.call")
      ]
    }
  ), q = /* @__PURE__ */ m(
    "a",
    {
      className: [
        "mds-button",
        h === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: Xr(U, o),
      target: "_blank",
      rel: "noreferrer",
      onClick: X("whatsapp"),
      "aria-disabled": g || E ? "true" : void 0,
      "aria-busy": C === "whatsapp" ? "true" : void 0,
      "aria-label": d("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(bl, { size: 20 }) }),
        l || d("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ m(
    "div",
    {
      ref: x,
      id: y,
      style: b,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        u === "call" ? "mds-contact-bar--call-only" : "",
        c === "sticky" ? "mds-contact-bar--sticky" : "",
        w
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...A,
      children: [
        D ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ m("p", { className: "mds-contact-bar-status", children: [
            D.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: D.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: D.text })
          ] })
        ) : null,
        i && v === "top" ? /* @__PURE__ */ m("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: fe({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: I,
              "aria-label": d("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: H ? /* @__PURE__ */ t(We, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t(ur, { size: 20, "aria-hidden": "true" })
            }
          ),
          H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: d("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: u === "call" ? ne : h === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ m(J, { children: [
            q,
            ne
          ] })
        ) : h === "call" ? /* @__PURE__ */ m(J, { children: [
          ne,
          q
        ] }) : l ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ m(J, { children: [
            q,
            ne
          ] })
        ) : /* @__PURE__ */ m(J, { children: [
          ne,
          q
        ] }) }),
        i && v === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ m("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: Z ?? e }),
            /* @__PURE__ */ m(
              Be,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": d("contact.copyNumber", { name: n }),
                onPress: I,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: H ? /* @__PURE__ */ t(We, { size: 16 }) : /* @__PURE__ */ t(ur, { size: 16 }) }),
                  d("contact.copyNumberAction")
                ]
              }
            ),
            H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: d("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null,
        N ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ m(
            je,
            {
              label: d("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => S(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: d("contact.cannotCallHere") }),
                /* @__PURE__ */ m("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    Be,
                    {
                      variant: "primary",
                      onPress: I,
                      children: d(H ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    Be,
                    {
                      variant: "secondary",
                      onPress: () => S(!1),
                      children: d("contact.closeSheet")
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
const O8 = ["plain", "market", "driver", "locked"], zm = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Wm = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function q8({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = d(zm[e]), p = a ?? (e === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      role: "group",
      "aria-label": [u, p ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ t(Le, { tone: Wm[e], label: u }),
        p ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: p }) : null,
        e === "rejected" ? /* @__PURE__ */ t(rr, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const z8 = ["waiting", "approved", "rejected"];
function Um(e) {
  return e.byRequest || e.amount === void 0 ? d("listing.priceOnRequest") : Ie(e.amount, { texts: we() }).aria;
}
function W8({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  icon: o,
  unavailable: l = !1,
  locked: u = !1,
  onPress: p,
  state: c = "idle",
  aspect: h = "4:3",
  price: f,
  saved: g,
  onSave: v,
  verified: k = !1,
  tag: w,
  lines: y,
  stale: b = !1,
  notice: x,
  size: A = "md",
  flip: M = !1,
  onRemove: H,
  className: P,
  id: N,
  style: S,
  ref: C,
  ...B
}) {
  const Z = c === "loading", T = c === "unavailable", V = c === "preview", L = A === "mini", I = g ?? !1, U = !!(f || w || x || g !== void 0 || v || k || y !== void 0 || b || L || T || V), E = L && f && f.amount !== void 0 ? Ie(f.amount, { texts: we() }) : null, { isPressed: D, pressProps: X } = ee({
    onPress: () => p?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: Z || V
  });
  if (Z && !U)
    return /* @__PURE__ */ m("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: N, style: S, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(re, { variant: "body" }) }),
      /* @__PURE__ */ m("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "caption" })
      ] })
    ] });
  if (U) {
    const q = [
      "mds-listing-card",
      "mds-listing-card--market",
      h === "square" || L ? "mds-listing-card--square" : "",
      L ? "mds-listing-card--mini" : "",
      M ? "mds-listing-card--flip" : "",
      T ? "mds-listing-card--unavailable" : "",
      V ? "mds-listing-card--preview" : "",
      D ? "mds-listing-card--pressed" : "",
      P
    ].filter(Boolean).join(" ");
    if (Z)
      return /* @__PURE__ */ m("div", { className: q, "aria-busy": "true", id: N, style: S, "data-ds-check": "listing-card", ...B, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(re, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ m("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(re, { variant: "body", className: "mds-listing-card-skeleton-1" }),
          /* @__PURE__ */ t(re, { variant: "body", className: "mds-listing-card-skeleton-2" }),
          /* @__PURE__ */ t(re, { variant: "caption", className: "mds-listing-card-skeleton-3" })
        ] })
      ] });
    const ie = [
      e,
      T ? d("listing.unavailablePrice") : f ? Um(f) : "",
      ...T ? [] : y ?? [],
      w && !T ? w.fullLabel ?? w.label : "",
      k ? d("listing.verifiedWord") : ""
    ].filter(Boolean).join(d("sr.listSeparator")), pe = !V && !L && !T && (v || I) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", I ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": I,
        "aria-label": d("listing.saveOf", { name: e }),
        onClick: (ue) => {
          ue.stopPropagation(), v?.();
        },
        onPointerDown: (ue) => ue.stopPropagation(),
        onPointerUp: (ue) => ue.stopPropagation(),
        children: /* @__PURE__ */ m("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(hr, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(hr, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: C,
        id: N,
        style: S,
        className: q,
        "data-ds-check": "listing-card",
        ...p && !V ? {
          role: "link",
          tabIndex: 0,
          "aria-label": ie
        } : {},
        ...X,
        onKeyDown: (ue) => {
          ue.key === "Enter" && p && !V && (ue.preventDefault(), p?.());
        },
        ...B,
        children: /* @__PURE__ */ m("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ m("span", { className: ["mds-listing-card-figure", "mds-listing-card-figure--square"].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t(Ym, { image: i, categoryIcon: o }),
            k && !L ? /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", children: /* @__PURE__ */ t(dd, { size: 16, "aria-hidden": "true" }) }) : null,
            pe,
            (w || T) && !V && !L ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              Le,
              {
                tone: "neutral",
                label: T ? d("listing.noLonger") : w.label,
                icon: T ? /* @__PURE__ */ t(Ql, { size: 14 }) : w.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ m("span", { className: "mds-listing-card-body", children: [
            w && !T && !V && !L ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(Le, { tone: "neutral", label: w.label, icon: w.icon }) }) : null,
            L ? (
              /* Mini: keeps its own anatomy — the one-line title FIRST,
                 then the prefix + digits island (R2 §2 is the GRID card;
                 the strip's mini rides the 75هـ.2+R2-D3 contract). */
              /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                /* @__PURE__ */ m("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                  f?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: f.prefix }) : null,
                  E ? /* @__PURE__ */ m("span", { className: "mds-listing-card-price-amount mds-type-label-strong", children: [
                    /* @__PURE__ */ m("bdi", { className: "mds-listing-card-price-digits", dir: "ltr", children: [
                      E.sign,
                      E.int,
                      E.frac ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-frac", children: E.frac }) : null
                    ] }),
                    E.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit-mini", children: E.unit }) : null
                  ] }) : null
                ] })
              ] })
            ) : (
              /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
                 سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
              /* @__PURE__ */ m(J, { children: [
                T ? (
                  /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                     عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--unavailable mds-type-label", children: d("listing.unavailablePrice") })
                ) : f ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: f.byRequest || f.amount === void 0 ? (
                  /* «السعر عند التواصل» replaces the whole line. */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: d("listing.priceOnRequest") })
                ) : /* @__PURE__ */ m(J, { children: [
                  f.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: f.prefix }) : null,
                  /* @__PURE__ */ t(En, { hidden: !1, children: /* @__PURE__ */ t(Ne, { value: f.amount, size: "md" }) }),
                  f.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: d("listing.perUnit", { unit: f.unit }) }) : null
                ] }) }) : null,
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                y?.length ? /* @__PURE__ */ t("span", { className: "mds-listing-card-meta mds-type-caption", children: y.map((ue, oe) => /* @__PURE__ */ m("span", { className: "mds-listing-card-meta-part", children: [
                  `${oe > 0 ? " · " : ""}`,
                  fe({ text: ue })
                ] }, oe)) }) : null,
                T && H ? (
                  /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                     §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                     (R2 §2). */
                  /* @__PURE__ */ t(Be, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: H, children: d("listing.remove") })
                ) : null
              ] })
            ),
            !L && !T && b ? /* @__PURE__ */ m("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(ks, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              d("listing.staleHint")
            ] }) : null,
            !L && !T && x ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(Le, { tone: x.tone, label: x.label, icon: x.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const ne = [
    e,
    l ? d("listing.unavailable") : u ? "" : n !== void 0 ? Ie(n, { texts: we() }).aria : "",
    l || u || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ m(
    "button",
    {
      ref: C,
      type: "button",
      id: N,
      style: S,
      className: [
        "mds-listing-card",
        D ? "mds-listing-card--pressed" : "",
        P
      ].filter(Boolean).join(" "),
      "aria-label": ne,
      "data-ds-check": "listing-card",
      ...X,
      ...B,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: i ? /* @__PURE__ */ t(
          "img",
          {
            className: [
              "mds-media-fill",
              /* small-image heuristic is the app's */
              ""
            ].filter(Boolean).join(" "),
            src: i,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ t(Qa, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ m("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          l ? /* @__PURE__ */ t(Le, { tone: "neutral", label: d("listing.unavailable") }) : u ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ m("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ t(En, { hidden: !1, children: /* @__PURE__ */ t(Ne, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ m("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(Oe, { value: s, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
function Ym({ image: e, categoryIcon: n }) {
  const [a, r] = R(
    e ? "loading" : "failed"
  ), [s, i] = R(e);
  return s !== e && (i(e), r(e ? "loading" : "failed")), /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(Qa, { size: 24, className: "mds-listing-card-figure-empty" }) }),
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
const U8 = [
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
], st = 1, xa = 4, Hn = 1.5, Gm = 2, Xm = 8, Bn = (e, n, a) => Math.min(a, Math.max(n, e));
function Y8({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: s = !1,
  overlays: i,
  onDismiss: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const f = $(null), g = Math.max(0, Math.min(n ?? 0, e.length - 1)), v = e.length <= 1, k = $(!1);
  K(() => {
    const b = f.current;
    if (!b) return;
    const x = b.children[g];
    if (x && typeof b.scrollTo == "function") {
      k.current = !0;
      const A = b.children[0].offsetLeft;
      b.scrollTo({ left: x.offsetLeft - A, behavior: "smooth" }), window.setTimeout(() => {
        k.current = !1;
      }, 420);
    }
  }, [g]);
  const w = () => {
    const b = f.current;
    if (!b || !a || k.current) return;
    const x = Math.round(Math.abs(b.scrollLeft) / Math.max(b.clientWidth, 1));
    x !== g && x >= 0 && x < e.length && a(x);
  }, y = (b) => {
    const x = e.length, A = ((g + b) % x + x) % x;
    a?.(A);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    Km,
    {
      items: e,
      current: g,
      onChange: a,
      onDismiss: o,
      className: l,
      id: u,
      style: p,
      ref: c,
      ...h
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: [
        "mds-gallery",
        v ? "mds-gallery--single" : "",
        s ? "mds-gallery--bleed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...h,
      children: [
        i && (i.start || i.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ m("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: i.start }),
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: i.end })
          ] })
        ) : null,
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: f, onScroll: v ? void 0 : w, children: e.map((b, x) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: x + 1, total: e.length }) + (b.caption ? `${d("sr.listSeparator")}${b.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: b.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${b.value}-${x}`
        )) }),
        v ? null : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((b, x) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", x === g ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${b.value}-dot-${x}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function Km({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const [p, c] = R(st), [h, f] = R({ x: 0, y: 0 }), [g, v] = R("loading"), [k, w] = R(0), [y, b] = R(!1), x = $(null), A = $(null), M = $(/* @__PURE__ */ new Map()), H = $(0), P = $(st), N = $(0), S = $(null);
  K(() => (A.current = document.activeElement, x.current?.focus(), () => {
    const E = A.current;
    E instanceof HTMLElement && E.focus();
  }), []);
  const C = (E) => {
    if (p !== st) return;
    const D = n + E;
    D >= 0 && D < e.length && (a?.(D), v("loading"));
  }, B = (E) => {
    c((D) => {
      const X = Bn(D * E, st, xa);
      return X === st && f({ x: 0, y: 0 }), X;
    });
  }, Z = () => {
    y || (b(!0), window.setTimeout(() => r?.(), 200));
  };
  K(() => {
    const E = (D) => {
      D.key === "Escape" ? (D.stopPropagation(), Z()) : D.key === "+" || D.key === "=" ? B(Hn) : D.key === "-" ? B(1 / Hn) : D.key === "ArrowLeft" ? C(1) : D.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [p, n]);
  const T = (E) => {
    if (M.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), M.current.size === 2) {
      const [D, X] = Array.from(M.current.values());
      H.current = Math.hypot(D.x - X.x, D.y - X.y), P.current = p, S.current = null;
    } else
      S.current = { x: E.clientX, y: E.clientY, zoom: p, pan: h, t: performance.now() };
  }, V = (E) => {
    if (!M.current.has(E.pointerId)) return;
    if (M.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), M.current.size >= 2 && H.current > Xm) {
      const [q, ie] = Array.from(M.current.values()), pe = Math.hypot(q.x - ie.x, q.y - ie.y);
      c(Bn(P.current * pe / H.current, st, xa));
      return;
    }
    const D = S.current;
    if (!D) return;
    const X = E.clientX - D.x, ne = E.clientY - D.y;
    if (D.zoom > st) {
      const q = (D.zoom - 1) * 160, ie = (D.zoom - 1) * 120;
      f({ x: Bn(D.pan.x + X, -q, q), y: Bn(D.pan.y + ne, -ie, ie) });
      return;
    }
    Math.abs(ne) > Math.abs(X) && w(Math.max(0, ne));
  }, L = (E) => {
    const D = M.current.delete(E.pointerId);
    if (M.current.size > 0) return;
    const X = S.current;
    if (S.current = null, !D || !X) return;
    const ne = E.clientX - X.x, q = E.clientY - X.y;
    if (X.zoom > st) return;
    if (Math.abs(q) > Math.abs(ne)) {
      const pe = Math.max(1, performance.now() - X.t), ue = q > 0 && q / pe >= 0.6;
      q > 0 && (q > 234 || ue) && Z(), w(0);
      return;
    }
    if (Math.abs(ne) > 40) {
      C(ne > 0 ? 1 : -1);
      return;
    }
    const ie = performance.now();
    if (ie - N.current < 300) {
      const pe = p === st ? Gm : st;
      c(pe), f(pe === st ? { x: 0, y: 0 } : h), N.current = 0;
    } else
      N.current = ie;
  }, I = e[n], U = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": d("editor.photos"),
      className: [
        "mds-gallery-viewer",
        y ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ m(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: U },
            onPointerDown: T,
            onPointerMove: V,
            onPointerUp: L,
            onPointerCancel: L,
            children: [
              g === "failed" ? /* @__PURE__ */ m("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(Kn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: d("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: I?.value,
                  alt: d("gallery.imageOf", { current: n + 1, total: e.length }) + (I?.caption ? `${d("sr.listSeparator")}${I.caption}` : ""),
                  style: { transform: `translate(${h.x}px, ${h.y}px) scale(${p})` },
                  onLoad: () => v("loaded"),
                  onError: () => v("failed")
                }
              ),
              g === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ m("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t($e, { label: d("gallery.close"), onPress: Z, className: "mds-gallery-viewer-close", ref: x, children: /* @__PURE__ */ t(Ut, { size: 20 }) })
        ] }),
        /* @__PURE__ */ m("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            $e,
            {
              label: d("gallery.zoomOut"),
              disabled: p <= st,
              onPress: () => B(1 / Hn),
              children: /* @__PURE__ */ t(Sl, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            $e,
            {
              label: d("gallery.zoomIn"),
              disabled: p >= xa,
              onPress: () => B(Hn),
              children: /* @__PURE__ */ t(Al, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const G8 = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function X8({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: s = !1,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  return s ? /* @__PURE__ */ m(
    "div",
    {
      ref: u,
      id: o,
      style: l,
      "aria-label": d("tier.tableName"),
      className: ["mds-price-tier-table-locked", i].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...p,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ m(
    "table",
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-price-tier-table", i].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...p,
      children: [
        /* @__PURE__ */ t("caption", { children: d("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.unitPrice") })
        ] }) : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((c, h) => {
          const f = h === e.length - 1, g = r === h;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: g ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": g ? d("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ m("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: d("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: d("tier.fromQty", { n: c.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(Ne, { value: c.price }) })
              ] }) : /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ m("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: d("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: c.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: f || c.to === void 0 ? d("tier.andAbove") : c.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(Ne, { value: c.price }) })
              ] })
            },
            `${c.from}-${h}`
          );
        }) })
      ]
    }
  );
}
const K8 = ["plain", "locked"];
function ya(e) {
  return e === 1 ? d("supplier.oneOffer") : e === 2 ? d("supplier.twoOffers") : e >= 3 && e <= 10 ? d("supplier.offers", { n: e }) : d("supplier.offersMany", { n: e });
}
function Q8({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: s,
  size: i = "md",
  link: o,
  state: l = "idle",
  onPress: u,
  actionLabel: p,
  className: c,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const k = l === "loading", { isPressed: w, pressProps: y } = ee({ onPress: u }), b = [
    e,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? ya(a) : "",
    u && p ? p : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: h,
      style: f,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        i === "sm" ? "mds-supplier-header--sm" : "",
        k ? "mds-supplier-header--loading" : "",
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        u ? "mds-supplier-header--pressable" : "",
        w ? "mds-supplier-header--pressed" : "",
        c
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
      ...v,
      children: k ? /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t(Oe, { children: /* @__PURE__ */ t(re, { variant: "mark" }) }),
        /* @__PURE__ */ m("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(re, { variant: "body" }),
          /* @__PURE__ */ t(re, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(J, { children: i === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t(Oe, { value: e, src: s, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ m("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ m("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: d("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: fe({
              text: [n, a !== void 0 ? ya(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `)
            }) }) : null,
            o ? /* @__PURE__ */ m("a", { className: "mds-supplier-header-link", href: o.href, children: [
              o.label,
              /* @__PURE__ */ t(lt, { size: 16 })
            ] }) : null
          ] }),
          u && p ? (
            /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
             * والصف كله فوقهما زر واحد. */
            /* @__PURE__ */ m("span", { className: "mds-supplier-header-action", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-supplier-header-action-label", children: p }),
              /* @__PURE__ */ t(lt, { size: 16 })
            ] })
          ) : null
        ] })
      ) : /* @__PURE__ */ m(J, { children: [
        /* @__PURE__ */ t(Oe, { value: e, src: s, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ m("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: fe({
            text: [n, a !== void 0 ? ya(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `)
          }) }) : null,
          o ? /* @__PURE__ */ m("a", { className: "mds-supplier-header-link", href: o.href, children: [
            o.label,
            /* @__PURE__ */ t(lt, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const J8 = ["plain", "approved", "loading"];
function e6({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: s,
  onDismiss: i,
  onChange: o,
  save: l,
  className: u,
  id: p,
  style: c,
  ref: h,
  ...f
}) {
  const [g, v] = R(n ?? -1), [k, w] = R(a ?? ""), [y, b] = R(!1), [x, A] = R(!1), [M, H] = R("idle"), P = s !== void 0 && g >= 0 && e[g] === s, N = () => {
    if (g < 0) {
      b(!0);
      return;
    }
    if (P && k.trim() === "") {
      A(!0);
      return;
    }
    if (r === "button") {
      o?.(g, k), H("saved");
      return;
    }
    o?.(g, k);
  };
  return /* @__PURE__ */ t(
    je,
    {
      label: d("report.title"),
      onDismiss: i,
      className: u,
      id: p,
      style: c,
      ref: h,
      "data-ds-check": "report-sheet",
      ...f,
      children: /* @__PURE__ */ m("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": d("report.title"),
            children: e.map((S, C) => /* @__PURE__ */ m(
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
                  g === C ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20 }) }) : null
                ]
              },
              S
            ))
          }
        ),
        y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          ta,
          {
            label: d("report.details"),
            caption: x ? d("report.detailsRequired") : P ? void 0 : d("report.detailsOptional"),
            value: k,
            state: x ? "error" : void 0,
            onChange: (S) => {
              w(S), x && S.trim() !== "" && A(!1);
            }
          }
        ),
        l,
        /* @__PURE__ */ t(
          bt,
          {
            label: d("report.send"),
            onPress: N,
            saveState: M,
            onSaveShown: r === "button" ? i : void 0
          }
        )
      ] })
    }
  );
}
const t6 = ["idle", "chosen", "error"], Qm = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Jm = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, Kr = {
  draft: { tone: "neutral", icon: Fd },
  inReview: { tone: "info", icon: Od },
  needsEdits: { tone: "waiting", icon: zd },
  rejected: { tone: "problem", icon: Ud },
  published: { tone: "done", icon: Gd },
  needsAvailability: { tone: "waiting", icon: Kd },
  hiddenUnconfirmed: { tone: "waiting", icon: Jd },
  paused: { tone: "neutral", icon: tc },
  pausedByAdmin: { tone: "problem", icon: ac }
}, eu = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function n6({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? eu.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const p = n ? a ?? "" : d(Qm[e]), c = n ? Kr[n].tone : Jm[e], h = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      role: "status",
      "aria-label": [p, h ?? ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-listing-status", s].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...u,
      children: [
        n ? /* @__PURE__ */ t(Le, { tone: c, label: p, icon: (() => {
          const f = Kr[n].icon;
          return /* @__PURE__ */ t(f, {});
        })() }) : /* @__PURE__ */ t(Le, { tone: c, label: p }),
        h ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: h }) : null
      ]
    }
  );
}
const a6 = ["waiting", "done", "rejected"];
function r6({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  landed: i,
  onLandedEnd: o,
  presence: l,
  onPresenceEnd: u,
  onPress: p,
  disabled: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const w = [
    r ? d("sr.unread") : "",
    e,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    wt,
    {
      label: e,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ m("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: d("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: p,
      disabled: c,
      landed: i,
      onLandedEnd: o,
      presence: l,
      onPresenceEnd: u,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", h].filter(Boolean).join(" "),
      id: f,
      style: g,
      ref: v,
      "data-ds-check": "review-queue-item",
      "aria-label": w,
      ...k
    }
  );
}
const s6 = ["unread", "opened", "no-age"];
function i6({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const [h, f] = R(() => e.checks.map(() => !1)), [g, v] = R("review"), [k, w] = R([]), [y, b] = R(""), [x, A] = R(!1), M = dt(), H = h.length > 0 && h.every(Boolean), P = () => {
    i?.("approve", { reasons: [], text: "" });
  }, N = () => {
    if (k.length === 0 && !y.trim()) {
      A(!0);
      return;
    }
    A(!1), i?.("reject", { reasons: k, text: y });
  };
  return /* @__PURE__ */ t(
    je,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: u,
      ref: p,
      "data-ds-check": "decision-card",
      ...c,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ m("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Os, { label: d("decision.before"), children: /* @__PURE__ */ t(qe, { children: e.checks.map((S, C) => /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[C] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((B) => B.map((Z, T) => T === C ? !Z : Z));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: S }),
              h[C] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20 }) }) : null
            ]
          },
          S
        )) }) }),
        H ? null : /* @__PURE__ */ t("span", { id: M, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          bt,
          {
            label: d("review.approve"),
            onPress: P,
            disabled: !H,
            loading: a === "sending",
            describedBy: H ? void 0 : M,
            caption: d("review.reject"),
            onRetry: () => {
              s?.(), v("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ m("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Ws,
          {
            label: d("review.reject"),
            leading: e.reasons.map((S) => ({ value: S, label: S })),
            value: k,
            onChange: (S) => {
              w(S), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          ta,
          {
            label: d("decision.reason"),
            caption: d(x ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: x ? "error" : "idle",
            onChange: (S) => {
              b(S), S.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          bt,
          {
            label: d("review.sendRejection"),
            onPress: N,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const o6 = ["fresh", "all-checked", "reject", "reject-error"];
function l6({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: o,
  onRetry: l,
  onChange: u,
  className: p,
  id: c,
  style: h,
  ref: f,
  ...g
}) {
  const [v, k] = R("review"), [w, y] = R([]), [b, x] = R(""), [A, M] = R(!1), H = () => {
    u?.("approve", { reasons: [], text: "" });
  }, P = () => {
    if (w.length === 0 && !b.trim()) {
      M(!0);
      return;
    }
    M(!1), u?.("reject", { reasons: w, text: b });
  };
  return /* @__PURE__ */ t(
    je,
    {
      label: d("driver.title"),
      onDismiss: o,
      className: p,
      id: c,
      style: h,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...g,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: v === "review" ? /* @__PURE__ */ m("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ m("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(Oe, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ m("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(qe, { children: r }) : null,
        /* @__PURE__ */ t(
          bt,
          {
            label: d("driverReview.approve"),
            onPress: H,
            loading: i === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => {
              l?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ m("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Ws,
          {
            label: d("review.reject"),
            leading: e.reasons.map((N) => ({ value: N, label: N })),
            value: w,
            onChange: (N) => {
              y(N), M(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          ta,
          {
            label: d("decision.reason"),
            caption: d(A ? "review.writeReason" : "decision.reasonOptional"),
            value: b,
            state: A ? "error" : "idle",
            onChange: (N) => {
              x(N), N.trim() && M(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          bt,
          {
            label: d("review.sendRejection"),
            onPress: P,
            loading: i === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const d6 = ["review", "reject"];
function c6({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = qt(a, ui.reports), f = a >= 3 ? /* @__PURE__ */ t(Le, { tone: "waiting" }) : null, g = [e, `${d("report.reasonPrefix")}${n}`, h].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    wt,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: h }),
      trailing: f,
      onPress: s,
      disabled: i,
      className: ["mds-report-item", o].filter(Boolean).join(" "),
      id: l,
      style: u,
      ref: p,
      "data-ds-check": "report-item",
      "aria-label": g,
      ...c
    }
  );
}
const m6 = ["one", "two", "three"];
function tu({
  label: e,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = (n ?? "") !== "", u = [
    "mds-ask-context-chip",
    l ? "mds-ask-context-chip--caption" : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: u,
      "data-ds-check": "ask-context-chip",
      "aria-label": l ? void 0 : d("ask.contextPrefix", { context: e }),
      ...o,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-ask-context-chip-line", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-ask-context-chip-text",
                l ? "mds-type-label-strong" : "mds-type-label"
              ].join(" "),
              children: e
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caret", "aria-hidden": "true", children: /* @__PURE__ */ t(kt, { size: l ? 16 : 14 }) })
        ] }),
        l ? /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caption", children: n }) : null
      ]
    }
  );
}
const u6 = ["idle"];
function nu({ ref: e }) {
  const [n, a] = R(!1);
  return K(() => {
    const r = window.setTimeout(() => a(!0), j("motion.brand.think.caption-after"));
    return () => window.clearTimeout(r);
  }, []), /* @__PURE__ */ m(
    "span",
    {
      ref: e,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": d("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(mn, { size: 24 }) }),
        n ? /* @__PURE__ */ t("span", { className: "mds-ask-thinking-late mds-type-caption", children: d("ask.thinkingStill") }) : null
      ]
    }
  );
}
const h6 = ["idle"], au = 224;
function p6({
  label: e,
  caption: n,
  value: a,
  state: r = "idle",
  busy: s = !1,
  empty: i = !1,
  welcome: o,
  suggestions: l,
  placeholder: u,
  inputMode: p = "text",
  onModeChange: c,
  recording: h,
  capture: f,
  transcript: g,
  onRecordingChange: v,
  supported: k = !0,
  permissionDenied: w = !1,
  voiceNotice: y,
  onSuggestion: b,
  onHistory: x,
  onStop: A,
  children: M,
  onChange: H,
  onSend: P,
  onDismiss: N,
  onClosed: S,
  className: C,
  id: B,
  style: Z,
  ref: T,
  ...V
}) {
  const [L, I] = R(a ?? ""), [U, E] = R(""), D = p === "amount", [X, ne] = R(D), [q, ie] = R(D);
  D !== q && (ie(D), ne(D));
  const pe = $(!1), ue = $(null), oe = () => {
    const W = ue.current;
    if (!W || W.scrollWidth <= W.clientWidth + 1) return;
    const ye = Re.layout["scroll-peek-min"], Ue = Re.layout["chip-gap"], Fe = W.getBoundingClientRect(), ct = getComputedStyle(W).direction === "rtl", gn = [...W.querySelectorAll(":scope > .mds-ask-suggestion")].map((nt) => nt.getBoundingClientRect()), Rt = gn.filter((nt) => ct ? nt.left < Fe.left - 1 && nt.right > Fe.left : nt.right > Fe.right + 1 && nt.left < Fe.right)[0];
    if (Rt) {
      const nt = ct ? Rt.right - Fe.left : Fe.right - Rt.left;
      if (nt >= ye - 0.5) return;
      const Et = Math.ceil(ye - nt), bn = () => {
        W.scrollLeft = W.scrollLeft + (ct ? -Et : Et);
      };
      bn(), requestAnimationFrame(() => requestAnimationFrame(bn));
    } else {
      const nt = gn.filter((kn) => kn.left >= Fe.left && kn.right <= Fe.right), Et = nt[nt.length - 1], bn = Et ? ct ? Et.left - Fe.left : Fe.right - Et.right : 0, lr = Math.ceil(Math.min(ye + bn, ye + Ue));
      W.scrollLeft = W.scrollLeft + (ct ? -lr : lr);
    }
  };
  Ce(oe, [l]), K(() => {
    const W = ue.current;
    if (!W || typeof ResizeObserver > "u") return;
    const ye = new ResizeObserver(() => requestAnimationFrame(oe));
    ye.observe(W);
    for (const Fe of W.querySelectorAll(":scope > .mds-ask-suggestion"))
      ye.observe(Fe);
    const Ue = document.fonts;
    return Ue && Ue.ready.then(() => oe()), () => ye.disconnect();
  }, []);
  const be = $(a ?? ""), Te = $(null), [Ae, Ze] = R(!1), ge = $(null), O = $(null), xe = fs(), me = xe.keyboardHeight > 0 ? xe.keyboardHeight : 0, le = $(!0), F = $({ y: 0, active: !1 }), Q = $(null);
  Ce(() => {
    const W = Q.current, ye = ge.current?.closest(".mds-ask-panel") ?? null;
    if (!W || !ye) return;
    const Ue = () => {
      ye.style.setProperty("--mds-ask-writing-size", `${W.offsetHeight + me}px`);
    };
    if (Ue(), typeof ResizeObserver > "u") return;
    const Fe = new ResizeObserver(Ue);
    return Fe.observe(W), () => Fe.disconnect();
  }, [me]);
  const [ce, z] = R(!1);
  K(() => {
    z(!!ge.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const _ = Jn() || ce, [G, ae] = R(!1), de = () => {
    const W = ge.current;
    if (!W) return;
    const ye = W.scrollHeight - W.scrollTop - W.clientHeight;
    ae(ye > j("layout.ask-scroll-jump-after"));
  }, Me = () => de(), Y = () => {
    const W = ge.current;
    if (!W) return;
    const ye = Math.max(0, W.scrollHeight - W.clientHeight);
    typeof W.scrollTo == "function" ? W.scrollTo({ top: ye, behavior: _ ? "auto" : "smooth" }) : W.scrollTop = ye;
  };
  K(() => {
    const W = a ?? "";
    W !== be.current && (be.current = W, I(W));
  }, [a]), K(() => {
    h || Te.current?.focus();
  }, []);
  const te = (W) => {
    be.current = W, I(W), H?.(W);
  }, ve = $(null), Pe = (W, ye) => {
    Ze(W), v?.(W, ye), !W && ye === "ended" && requestAnimationFrame(() => ve.current?.focus());
  }, Qe = (W) => {
    E((ye) => W === "backspace" ? ye.slice(0, -1) : W === "." ? ye.includes(".") ? ye : ye === "" ? "0." : `${ye}.` : an(ye + W));
  }, Ge = D && Number(U) > 0, tt = () => {
    if (!Ge || r === "offline") return;
    const W = Ie(U, { texts: we() });
    P?.(W.display), E(""), ne(!1);
  }, Je = Ie(U === "" ? null : U, { texts: we() }), St = U === "" ? "" : `${Je.int}${Je.frac}`;
  Ce(() => {
    const W = ge.current;
    if (!W) return;
    const ye = W.querySelectorAll(".mds-ask-user-message"), Ue = ye.length > 0 ? ye[ye.length - 1] : null;
    if (!Ue || Ue === O.current) return;
    O.current = Ue;
    const Fe = Ue.getBoundingClientRect().top - W.getBoundingClientRect().top + W.scrollTop - W.clientTop, ct = getComputedStyle(Ue).translate, gn = ct && ct !== "none" && parseFloat(ct.split(/\s+/)[1] ?? ct.split(/\s+/)[0]) || 0, Rt = Math.max(0, Math.min(Fe - gn, W.scrollHeight - W.clientHeight));
    typeof W.scrollTo == "function" ? W.scrollTo({ top: Rt, behavior: _ ? "auto" : "smooth" }) : W.scrollTop = Rt;
  }), Ce(() => {
    const W = ge.current;
    if (!W || me <= 0 || !le.current) return;
    const ye = Math.max(0, W.scrollHeight - W.clientHeight);
    W.scrollTop >= ye - 1 || (typeof W.scrollTo == "function" ? W.scrollTo({ top: ye, behavior: "auto" }) : W.scrollTop = ye);
  }, [me]), Ce(() => {
    const W = ge.current;
    W && (le.current = W.scrollTop + W.clientHeight >= W.scrollHeight - 1, de());
  });
  const Xt = (W) => {
    W.pointerType === "touch" && (F.current = { y: W.clientY, active: !0 }), !W.target.closest(
      'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'
    ) && W.preventDefault();
  }, xt = (W) => {
    if (!F.current.active || W.pointerType !== "touch") return;
    W.clientY - F.current.y >= j("motion.gesture.overdrag-max") && (F.current.active = !1, document.activeElement === Te.current && Te.current?.blur());
  }, Zt = () => {
    F.current.active = !1;
  }, ii = () => {
    !L.trim() || r === "offline" || (P?.(L), I(""), be.current = "", H?.(""));
  };
  return /* @__PURE__ */ t(
    je,
    {
      label: d("ask.title"),
      className: ["mds-ask-panel-sheet--screen", C].filter(Boolean).join(" "),
      hideClose: !0,
      onDismiss: N,
      onClosed: S,
      id: B,
      style: Z,
      ref: T,
      "data-ds-check": "ask-panel",
      ...V,
      children: /* @__PURE__ */ m("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ m("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-header-lead", children: /* @__PURE__ */ t(tu, { label: e, caption: n }) }),
          /* @__PURE__ */ m("div", { className: "mds-ask-panel-header-trail", children: [
            x ? /* @__PURE__ */ t($e, { label: d("ask.historyTitle"), onPress: x, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(Ja, { size: 20 }) }) : null,
            /* @__PURE__ */ t($e, { label: d("ask.close"), onPress: N, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(Ut, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ m(
          "div",
          {
            ref: ge,
            onPointerDown: Xt,
            onPointerMove: xt,
            onPointerUp: Zt,
            onPointerCancel: Zt,
            onScroll: Me,
            className: [
              "mds-ask-panel-conversation",
              /* R4-9 (العين الجديدة): the empty conversation distributes its
               * welcome — never a bottom-glued first impression. */
              i ? "mds-ask-panel-conversation--empty" : ""
            ].filter(Boolean).join(" "),
            children: [
              r === "offline" ? /* @__PURE__ */ t(qs, { tone: "offline", label: d("ask.offline") }) : null,
              i && o !== void 0 ? /* @__PURE__ */ m("div", { className: "mds-ask-panel-welcome", "data-ds-exempt": "", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-ask-panel-welcome-mark",
                    "aria-hidden": "true",
                    style: {
                      /* البند 198: الوحدة داخل الرمز نفسه — القيمة «Npx» لا
                       * عددًا مجردًا، فيسقط حامل ‏1px من ملف CSS (قيمة الرمز
                       * نفسها لم تتغير قيد أنملة). */
                      "--mds-ask-landing-unit": `${j("motion.brand.assemble.offset") * au / j("size.ask-landing-symbol")}px`
                    },
                    children: /* @__PURE__ */ t(mn, { size: j("size.ask-landing-symbol") })
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-welcome-text mds-type-title-screen", children: o })
              ] }) : null,
              M,
              s ? /* @__PURE__ */ t("div", { className: "mds-ask-panel-reserve", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ m(
          "div",
          {
            ref: Q,
            className: "mds-ask-panel-writing",
            style: me > 0 ? { marginBlockEnd: `${me}px` } : void 0,
            children: [
              l && l.length && !Ae ? (
                /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
                   الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
                   ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
                   40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
                   وأيقونة 16 بلون text-secondary، ونص type.label بلون
                   text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-suggestions", role: "group", "aria-label": d("ask.suggestions"), ref: ue, children: l.slice(0, 6).map((W) => {
                  const ye = typeof W == "string" ? W : W.text, Ue = typeof W == "object" && W.icon === "calendar" ? /* @__PURE__ */ t(un, { size: 16 }) : typeof W == "object" && W.icon === "chart" ? /* @__PURE__ */ t(wl, { size: 16 }) : typeof W == "object" && W.icon === "debt" ? /* @__PURE__ */ t(zo, { size: 16 }) : typeof W == "object" && W.icon === "fund-cash" ? /* @__PURE__ */ t(ys, { size: 16 }) : typeof W == "object" && W.icon === "note" ? /* @__PURE__ */ t(Tl, { size: 16 }) : null;
                  return /* @__PURE__ */ m(
                    "button",
                    {
                      type: "button",
                      className: "mds-ask-suggestion",
                      onClick: () => b?.(ye),
                      children: [
                        Ue ? /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-icon", "aria-hidden": "true", children: Ue }) : null,
                        /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: ye })
                      ]
                    },
                    ye
                  );
                }) })
              ) : null,
              y ? /* @__PURE__ */ t("p", { className: "mds-ask-panel-voice-notice mds-type-caption", "data-voice-notice": y, children: d(y === "hint" ? "ask.voiceHint" : "voice.pressToRecord") }) : null,
              /* @__PURE__ */ t("div", { className: "mds-ask-panel-box", "data-ask-recording": Ae || void 0, children: D ? (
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
                /* @__PURE__ */ m(J, { children: [
                  /* @__PURE__ */ m("div", { className: "mds-ask-panel-amount", children: [
                    /* @__PURE__ */ t(
                      "input",
                      {
                        className: "mds-ask-panel-amount-input mds-number-lg",
                        inputMode: "none",
                        readOnly: !0,
                        "aria-label": d("ask.amountEntry"),
                        placeholder: d("ask.amountPlaceholder"),
                        value: St,
                        onPointerDown: () => {
                          pe.current = !0, ne((W) => !W);
                        },
                        onFocus: () => {
                          pe.current || ne(!0);
                        },
                        onClick: () => {
                          pe.current = !1;
                        },
                        onBlur: () => {
                          pe.current = !1;
                        }
                      }
                    ),
                    /* @__PURE__ */ t("span", { className: "mds-ask-panel-amount-unit", children: we().unit })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || h ? /* @__PURE__ */ t(
                    yn,
                    {
                      presentation: "inline",
                      value: "",
                      recording: h,
                      capture: f,
                      transcript: g,
                      supported: k,
                      permissionDenied: w,
                      onChange: (W) => E(an(W)),
                      onRecordingChange: Pe,
                      disabled: r === "offline"
                    }
                  ) : Ge ? /* @__PURE__ */ t(
                    $e,
                    {
                      ref: ve,
                      label: d("ask.send"),
                      onPress: tt,
                      disabled: r === "offline",
                      className: "mds-ask-panel-send",
                      children: /* @__PURE__ */ t(mr, { size: 24 })
                    }
                  ) : /* @__PURE__ */ m(J, { children: [
                    /* @__PURE__ */ t(
                      yn,
                      {
                        presentation: "inline",
                        value: "",
                        transcript: g,
                        supported: k,
                        permissionDenied: w,
                        onChange: (W) => E(an(W)),
                        onRecordingChange: Pe,
                        disabled: r === "offline"
                      }
                    ),
                    /* @__PURE__ */ t(
                      $e,
                      {
                        label: d("ask.backToWriting"),
                        onPress: () => c?.("text"),
                        disabled: r === "offline",
                        className: "mds-ask-panel-keyboard",
                        children: /* @__PURE__ */ t(bc, { size: 24 })
                      }
                    )
                  ] }) })
                ] })
              ) : /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    ref: Te,
                    className: "mds-ask-panel-field mds-type-body",
                    "aria-label": d("ask.askMicro"),
                    placeholder: u ?? d("ask.fieldPlaceholder"),
                    value: L,
                    enterKeyHint: "send",
                    rows: 1,
                    onChange: (W) => te(W.target.value)
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || h ? /* @__PURE__ */ t(
                  yn,
                  {
                    presentation: "inline",
                    value: L,
                    onChange: te,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    supported: k,
                    permissionDenied: w,
                    onRecordingChange: Pe
                  }
                ) : s && A ? /* @__PURE__ */ t(
                  $e,
                  {
                    label: d("ask.stopAnswer"),
                    onPress: A,
                    className: "mds-ask-panel-stop",
                    children: /* @__PURE__ */ t(dl, { size: 24 })
                  }
                ) : L.trim() === "" ? /* @__PURE__ */ t(
                  yn,
                  {
                    presentation: "inline",
                    value: L,
                    onChange: te,
                    disabled: r === "offline",
                    recording: h,
                    capture: f,
                    transcript: g,
                    supported: k,
                    permissionDenied: w,
                    onRecordingChange: Pe
                  }
                ) : /* @__PURE__ */ t(
                  $e,
                  {
                    ref: ve,
                    label: d("ask.send"),
                    onPress: ii,
                    disabled: r === "offline",
                    className: "mds-ask-panel-send",
                    children: /* @__PURE__ */ t(mr, { size: 24 })
                  }
                ) })
              ] }) }),
              D && X ? (
                /* §4.2: the decimal keypad under the box — the field's own
                 * press opens it (never by itself); the keys land in the raw
                 * amount and the pad reads it back for its impossible keys. */
                /* @__PURE__ */ t(
                  Hs,
                  {
                    value: U,
                    onChange: Qe,
                    disabled: r === "offline",
                    className: "mds-ask-panel-keypad"
                  }
                )
              ) : null
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-ask-panel-fade", "aria-hidden": "true" }),
        G ? /* @__PURE__ */ t($e, { label: d("ask.jumpLatest"), onPress: Y, className: "mds-ask-panel-jump", children: /* @__PURE__ */ t(kt, { size: 20 }) }) : null
      ] })
    }
  );
}
const f6 = ["first-open", "conversation", "offline"];
function g6({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", s].filter(Boolean).join(" "),
      "aria-label": `${d("ask.you")} ${e}`,
      "data-ds-check": "ask-user-message",
      ...u,
      children: [
        /* @__PURE__ */ t(rr, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ m("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(ws, { size: 16 }) }) : null,
          e
        ] }) }),
        n === "error" ? /* @__PURE__ */ m("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: d("ask.notSent") }),
          /* @__PURE__ */ t(Be, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: d("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const b6 = ["sent", "voice", "error"];
function k6({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  actions: s,
  onRetry: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const h = dt();
  return /* @__PURE__ */ m(
    "div",
    {
      ref: p,
      id: l,
      style: u,
      className: ["mds-ask-answer", o].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...c,
      children: [
        n === "loading" ? /* @__PURE__ */ t(nu, {}) : /* @__PURE__ */ m(J, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(mn, { size: 16 }) }) }),
          /* @__PURE__ */ t("span", { id: h, className: "mds-ask-answer-body", children: e }),
          n === "error" ? /* @__PURE__ */ m("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-ask-answer-error-text mds-type-caption", children: d("ask.incomplete") }),
            /* @__PURE__ */ t(Be, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: i, children: d("ask.retry") })
          ] }) : null
        ] }),
        n === "idle" && s && s.length ? /* @__PURE__ */ t("div", { className: "mds-ask-actions", role: "group", "aria-label": d("ask.actions"), children: s.map((f, g) => /* @__PURE__ */ t(
          $e,
          {
            label: f.label,
            onPress: f.onPress,
            className: "mds-ask-action",
            children: f.icon
          },
          `${f.label}-${g}`
        )) }) : null,
        n !== "loading" && a && a.length ? /* @__PURE__ */ t("div", { className: "mds-ask-suggestions", role: "group", "aria-label": d("ask.suggestions"), children: a.slice(0, 4).map((f) => {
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
const v6 = ["idle", "loading", "error"], Qr = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;
function Jr(e) {
  return e.split(Qr).map(
    (a, r) => Qr.test(a) ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: a }, r) : /* @__PURE__ */ t(Wa, { children: a }, r)
  );
}
function x6({
  label: e,
  value: n,
  direction: a,
  items: r,
  trailing: s,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  const [c, h] = R(!1);
  return r ? /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ m(
      "div",
      {
        ref: u,
        id: o,
        style: l,
        className: ["mds-ask-computed", i].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...p,
        children: [
          /* @__PURE__ */ m("div", { className: "mds-ask-computed-row", children: [
            /* @__PURE__ */ m("span", { className: "mds-ask-computed-value mds-number-lg", children: [
              /* @__PURE__ */ t(
                "bdi",
                {
                  className: a !== void 0 ? `mds-ask-computed-value--${a}` : void 0,
                  dir: "ltr",
                  children: n
                }
              ),
              s ? /* @__PURE__ */ t("span", { className: "mds-ask-computed-unit", children: s }) : null
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-ask-computed-link mds-type-label",
                "aria-label": d("sr.howCalculated", { label: e }),
                onClick: () => h(!0),
                children: d("ask.howCalculated")
              }
            )
          ] }),
          r.caption ? /* @__PURE__ */ t("p", { className: "mds-ask-computed-context mds-type-caption", children: Jr(r.caption) }) : null
        ]
      }
    ),
    c ? /* @__PURE__ */ t(je, { label: d("ask.numberSource"), onDismiss: () => h(!1), children: /* @__PURE__ */ m("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: Jr(r.caption) }),
      /* @__PURE__ */ t(qe, { children: r.rows })
    ] }) }) : null
  ] }) : null;
}
const y6 = ["idle", "source-open"];
function w6({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const { isPressed: p, pressProps: c } = ee({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? d("manage.gonePair", { label: e, gone: d("ask.gone") }) : e,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        p ? "mds-ask-nav-result--pressed" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...c,
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: d("ask.gone") }) : null
      ]
    }
  );
}
const N6 = ["live", "gone"];
function A6({
  label: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-ask-limit", n].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${d("ask.microPrefix")} ${e}`,
      "data-ds-check": "ask-limit",
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(xs, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: e })
      ]
    }
  );
}
const M6 = ["permission", "data"];
function ru({
  label: e,
  value: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  return /* @__PURE__ */ t(
    $e,
    {
      ref: o,
      id: s,
      style: i,
      label: d("sr.askAbout", { label: e }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ t(mn, { size: 16 })
    }
  );
}
const S6 = ["idle"], su = j("motion.response-max-ms"), iu = ["saved", "cancelled", "undone", "held", "expired"], ou = 4, lu = 5;
function du({ state: e }) {
  return /* @__PURE__ */ t("span", { className: e === "saved" ? "mds-ask-draft-mark mds-ask-draft-mark--done" : "mds-ask-draft-mark", "aria-hidden": "true", children: e === "cancelled" ? /* @__PURE__ */ t(Ut, { size: 24 }) : e === "undone" ? /* @__PURE__ */ t(Ja, { size: 24 }) : e === "held" ? /* @__PURE__ */ t(Qn, { size: 20 }) : e === "expired" ? /* @__PURE__ */ t(Xa, { size: 20 }) : /* @__PURE__ */ t(Ns, { size: 24 }) });
}
function C6({
  title: e,
  icon: n,
  value: a,
  direction: r,
  rows: s,
  items: i,
  state: o = "pending",
  irreversible: l = !1,
  actionLabel: u,
  note: p,
  onChange: c,
  onPress: h,
  onEdit: f,
  onCancel: g,
  onUndo: v,
  className: k,
  id: w,
  style: y,
  ref: b,
  ...x
}) {
  const [A, M] = R(!1), H = $(0), P = $(a), [N, S] = R(0);
  K(() => {
    P.current !== a && (P.current = a, S((ge) => ge + 1));
  }, [a]);
  const C = iu.includes(o), B = i ?? s ?? [], Z = (s ?? []).find((ge) => ge.state === "missing"), T = (i ?? []).find((ge) => ge.state === "missing"), V = !!(Z ?? T), L = (i ?? []).some((ge) => ge.state === "saved"), I = (i ?? []).some((ge) => ge.state === "failed"), U = o === "sending", E = !!(i && L && I);
  let D;
  o === "sending" ? D = d("askDraft.saving") : o === "editing" ? D = d("askDraft.done") : o === "unknown" ? D = d("askDraft.verify") : E ? D = d("askDraft.retryRest") : o === "failed" ? D = d("ask.retry") : V ? D = d("askDraft.completeMissing") : i ? D = d("askDraft.confirmAll").replace("{count}", String(i.length)) : l ? D = u ?? d("askDraft.confirm") : D = d("askDraft.confirm");
  const X = () => {
    if (U) return;
    const ge = Date.now();
    if (!(ge - H.current < su)) {
      if (H.current = ge, V) {
        (Z ?? T)?.onPress?.();
        return;
      }
      if (l && o !== "saved") {
        M(!0);
        return;
      }
      h?.();
    }
  }, ne = (() => {
    if (E)
      return { tone: "problem", label: d("askDraft.badgeUnsaved") };
    if (l && o === "pending")
      return { tone: "waiting", label: d("askDraft.badgeNotDone") };
    switch (o) {
      case "pending":
      case "sending":
      case "offline":
        return V ? { tone: "waiting", label: d("askDraft.badgeMissing") } : { tone: "waiting", label: d("askDraft.badgeUnsaved") };
      case "editing":
        return { tone: "info", label: d("askDraft.badgeEditing") };
      case "failed":
        return { tone: "problem", label: d("askDraft.badgeUnsaved") };
      case "unknown":
        return { tone: "waiting", label: d("askDraft.badgeUnknown") };
      case "saved":
      case "cancelled":
      case "undone":
      case "held":
      case "expired":
        return;
    }
  })(), q = (() => {
    if (p !== void 0)
      return o === "saved" ? `${d("askDraft.receiptSaved")} · ${p}` : p;
    switch (o) {
      case "saved":
        return d("askDraft.receiptSaved");
      case "cancelled":
        return d("askDraft.receiptCancelled");
      case "undone":
        return d("askDraft.receiptUndone");
      case "held":
        return d("askDraft.receiptHeld");
      case "expired":
        return d("askDraft.receiptExpired");
      default:
        return "";
    }
  })(), ie = N > 0 ? "mds-ask-draft-value--flash" : "", pe = () => a === void 0 ? null : typeof a == "number" ? o === "editing" ? /* @__PURE__ */ t("div", { className: "mds-ask-draft-value-field", children: /* @__PURE__ */ t(
    Ps,
    {
      label: e,
      value: String(a),
      onChange: c,
      disabled: U
    }
  ) }) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--amount", ie].filter(Boolean).join(" "), children: /* @__PURE__ */ t(Ne, { value: a, size: "hero", direction: r, muted: o === "cancelled" || o === "undone" || o === "expired" }) }, N) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section", ie].filter(Boolean).join(" "), children: a }, N), ue = [];
  let oe = 0, be = 0;
  for (const ge of B) {
    const O = ge.state === "missing" || ge.state === "uncertain";
    O || oe < (i ? lu : ou) ? (ue.push(ge), O || (oe += 1)) : be += 1;
  }
  const Te = d(i ? "askDraft.allThings" : "askDraft.allDetails").replace("{count}", String(be)), Ae = [
    "mds-ask-draft-card",
    `mds-ask-draft-card--${o}`,
    l ? "mds-ask-draft-card--irreversible" : "",
    C ? "mds-ask-draft-card--receipt" : "",
    k
  ].filter(Boolean).join(" ");
  if (C) {
    const ge = o === "saved" ? v ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: v, disabled: U, children: d("askDraft.undo") }) : null : o === "held" ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: d("askDraft.open") }) : o === "expired" ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), h?.();
    }, children: d("askDraft.prepare") }) : null;
    return /* @__PURE__ */ t(
      "section",
      {
        ref: b,
        id: w,
        style: y,
        className: Ae,
        "data-ds-check": "ask-draft-card",
        ...x,
        children: /* @__PURE__ */ m("div", { className: "mds-ask-draft-receipt", children: [
          /* @__PURE__ */ m("button", { type: "button", className: "mds-ask-draft-receipt-body", onClick: () => {
            H.current = Date.now(), h?.();
          }, children: [
            /* @__PURE__ */ t(du, { state: o }),
            /* @__PURE__ */ m("span", { className: "mds-ask-draft-receipt-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-title mds-type-body-strong", children: e }),
              a !== void 0 ? typeof a == "number" ? (
                /* §2.6 (القرار 85): الإيصال يأخذ لونه — والمطفأة الرمادية
                 * للإيصالات الميتة وحدها (أُلغي/تراجعت/قديم — §5.3). */
                /* @__PURE__ */ t(
                  Ne,
                  {
                    value: a,
                    size: "md",
                    direction: r,
                    muted: o === "cancelled" || o === "undone" || o === "expired"
                  }
                )
              ) : /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-value mds-type-body-strong", children: a }) : null,
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-note mds-type-caption", children: q })
            ] })
          ] }),
          ge
        ] })
      }
    );
  }
  const Ze = (ge) => ge.map((O, xe) => {
    const me = i !== void 0, le = O.state === "missing", F = O.state === "uncertain", Q = O.state, ce = [
      "mds-ask-draft-row",
      me ? "mds-ask-draft-row--item" : "",
      le ? "mds-ask-draft-row--missing" : "",
      F ? "mds-ask-draft-row--uncertain" : "",
      Q === "saved" ? "mds-ask-draft-row--saved" : "",
      Q === "failed" ? "mds-ask-draft-row--failed" : ""
    ].filter(Boolean).join(" "), z = /* @__PURE__ */ m(J, { children: [
      me && O.icon ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-icon", "aria-hidden": "true", children: O.icon }) : null,
      /* @__PURE__ */ m("span", { className: "mds-ask-draft-row-words", children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: O.label }),
        me && O.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-caption mds-type-caption", children: O.caption }) : null,
        F && O.value ? /* @__PURE__ */ m("span", { className: "mds-ask-draft-row-uncertain-note", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: O.value }),
          /* @__PURE__ */ m("span", { className: "mds-ask-draft-confirm-note mds-type-caption", children: [
            d("askDraft.confirmIt"),
            /* @__PURE__ */ t(lt, { size: 16 })
          ] })
        ] }) : null
      ] }),
      le ? /* @__PURE__ */ m("span", { className: "mds-ask-draft-row-missing-note mds-type-body-strong", children: [
        d("askDraft.choose"),
        /* @__PURE__ */ t(lt, { size: 16 })
      ] }) : Q === "saved" ? /* @__PURE__ */ m("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption", children: [
        /* @__PURE__ */ t(Ga, { size: 14 }),
        d("askDraft.badgeSaved")
      ] }) : Q === "failed" ? /* @__PURE__ */ m("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption", children: [
        /* @__PURE__ */ t(cn, { size: 14 }),
        d("askDraft.badgeUnsaved")
      ] }) : !F && O.value ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: O.value }) : null
    ] });
    return !U && (O.onPress !== void 0 || le) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ce,
        onClick: () => O.onPress?.(),
        disabled: U,
        children: z
      },
      `${O.label}-${xe}`
    ) : /* @__PURE__ */ t("div", { className: ce, role: "row", children: z }, `${O.label}-${xe}`);
  });
  return /* @__PURE__ */ m(
    "section",
    {
      ref: b,
      id: w,
      style: y,
      className: Ae,
      "data-ds-check": "ask-draft-card",
      "aria-busy": o === "sending" || void 0,
      ...x,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-ask-draft-body", "data-ds-presence": "entering", children: [
          /* @__PURE__ */ m("header", { className: "mds-ask-draft-header", children: [
            n ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-header-icon", "aria-hidden": "true", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-ask-draft-title mds-type-label-strong", children: e }),
            ne ? /* @__PURE__ */ t(Le, { tone: ne.tone, label: ne.label }) : null
          ] }),
          pe(),
          l ? /* @__PURE__ */ m("p", { className: "mds-ask-draft-warning mds-type-body", children: [
            /* @__PURE__ */ t(Kn, { size: 24 }),
            d("askDraft.warningIrreversible")
          ] }) : null,
          o === "failed" ? /* @__PURE__ */ m("p", { className: "mds-ask-draft-problem mds-type-body", children: [
            /* @__PURE__ */ t(cn, { size: 14 }),
            d("askDraft.failedLine")
          ] }) : null,
          o === "unknown" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: d("askDraft.unknownLine") }) : null,
          o === "offline" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: d("askDraft.offlineLine") }) : null,
          B.length ? /* @__PURE__ */ m("div", { className: "mds-ask-draft-rows", children: [
            Ze(ue),
            be > 0 ? /* @__PURE__ */ m("button", { type: "button", className: "mds-ask-draft-row mds-ask-draft-row--all", onClick: () => h?.(), disabled: U, children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: Te }),
              /* @__PURE__ */ t(lt, { size: 16 })
            ] }) : null
          ] }) : null,
          /* @__PURE__ */ m("div", { className: "mds-ask-draft-actions", children: [
            /* @__PURE__ */ t(
              Be,
              {
                variant: l ? "danger" : "primary",
                size: "md",
                onPress: X,
                loading: o === "sending",
                disabled: o === "offline" || U,
                className: "mds-ask-draft-primary",
                children: D
              }
            ),
            o === "editing" ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: g, className: "mds-ask-draft-back", children: d("askDraft.undoEdit") }) : o !== "sending" && o !== "unknown" ? /* @__PURE__ */ m("div", { className: "mds-ask-draft-secondaries", children: [
              !l && f ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: f, disabled: o === "offline", children: d("askDraft.edit") }) : null,
              g ? /* @__PURE__ */ t(Be, { variant: "text", size: "sm", onPress: g, disabled: o === "offline", children: d(l ? "askDraft.back" : "askDraft.cancel") }) : null
            ] }) : null
          ] })
        ] }, o === "editing" ? "editing" : "view"),
        l && A ? /* @__PURE__ */ t(
          aa,
          {
            label: u ?? d("askDraft.confirm"),
            caption: d("askDraft.warningIrreversible"),
            value: u ?? d("askDraft.confirm"),
            onPress: () => {
              M(!1), h?.();
            },
            onDismiss: () => M(!1)
          }
        ) : null
      ]
    }
  );
}
const P6 = [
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
], cu = 16, mu = 2, uu = 5;
function hu(e) {
  return e.slice(0, uu).map((n) => typeof n == "string" ? { label: n } : n);
}
function H6({
  options: e,
  onPress: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = hu(e), [u, p] = R(null), c = l.every((g) => !g.caption && g.label.length <= cu), h = (g, v) => {
    u === null && (p(g), n(v));
  }, f = [
    "mds-ask-replies",
    c ? "mds-ask-replies--short" : "mds-ask-replies--long",
    u !== null ? "mds-ask-replies--chosen" : "",
    a
  ].filter(Boolean).join(" ");
  return l.length < mu ? null : /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: f,
      role: "group",
      "aria-label": d("askReplies.group"),
      "data-ds-check": "ask-replies",
      ...o,
      children: l.map((g, v) => {
        const k = u === v, y = [
          "mds-ask-reply",
          k ? "mds-ask-reply--picked" : "",
          u !== null && !k ? "mds-ask-reply--gone" : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: y,
            onClick: () => h(v, g.label),
            disabled: u !== null,
            children: /* @__PURE__ */ m("span", { className: "mds-ask-reply-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-reply-label mds-type-body-strong", children: g.label }),
              !c && g.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-reply-caption mds-type-caption", children: g.caption }) : null
            ] })
          },
          g.label
        );
      })
    }
  );
}
const B6 = ["short", "long", "pressed"];
function T6({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: i,
  id: o,
  style: l,
  ref: u,
  ...p
}) {
  return /* @__PURE__ */ m(
    qe,
    {
      ref: u,
      id: o,
      style: l,
      className: ["mds-chart-card", i].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...p,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? fe({ text: e }) : e }),
          r ? /* @__PURE__ */ t(ru, { label: s ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(re, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: d("chart.empty") }) : n })
      ]
    }
  );
}
const L6 = ["idle", "loading", "empty"];
function es(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function $6({
  items: e,
  latest: n,
  hidden: a = !1,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = $(null), [p, c] = R(null), [h, f] = R("all"), g = $(() => {
  }), v = e.map((N) => N.value), k = Math.min(0, ...v), w = Math.max(0, ...v), y = Math.max(w - k, 1), b = k < 0 ? `${(w - 0) / y * 100}%` : "100%", x = k < 0, A = typeof n == "number" && n >= 0 && n < e.length ? n : e.length - 1, M = e.some((N) => N.incomplete);
  Ce(() => {
    const N = u.current;
    if (!N || e.length < 2 || N.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const Z = u.current;
      if (!Z) return;
      const V = Z.querySelectorAll(".mds-chart-bars-label")[0], L = V?.querySelector(".mds-chart-bars-label-text");
      if (!V || !L) return;
      const I = V.parentElement;
      I && f(L.scrollWidth > I.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const B = new MutationObserver(C);
    return B.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => B.disconnect();
  }, [e]);
  const H = (N) => {
    g.current();
    const S = u.current;
    if (!S) return;
    const C = S.getBoundingClientRect(), B = (N - C.left) / C.width, Z = Math.min(e.length - 1, Math.max(0, Math.floor(B * e.length)));
    c(Z);
  }, P = e.map(
    (N) => [N.label, a ? "" : String(N.value), N.incomplete ? d("chart.incompleteSr") : ""].filter(Boolean).join(d("sr.listSeparator"))
  ).join(d("sr.listSeparator"));
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-chart-bars", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": P,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ m(
          "div",
          {
            ref: u,
            className: "mds-chart-bars-plot",
            onPointerDown: (N) => {
              N.currentTarget.setPointerCapture?.(N.pointerId), H(N.clientX);
            },
            onPointerMove: (N) => {
              p !== null && H(N.clientX);
            },
            onPointerUp: () => c(null),
            onPointerCancel: () => c(null),
            children: [
              x ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-area", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: b } }) }) : null,
              e.map((N, S) => /* @__PURE__ */ m("span", { className: "mds-chart-bars-slot", "data-ds-scrub": p === S || void 0, children: [
                N.value < 0 ? (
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
                        S === A ? "mds-chart-bars-bar--latest-negative" : "",
                        N.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        p === S ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: es(N.value, k, w), insetBlockStart: b }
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
                        S === A ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        N.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        p === S ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: es(N.value, k, w),
                        insetBlockEnd: x ? `calc(100% - ${b})` : "0%"
                      }
                    }
                  ) })
                ),
                p === S && !a ? /* @__PURE__ */ m("span", { className: "mds-chart-bars-badge", children: [
                  N.shortLabel ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge-label", children: N.label }) : null,
                  /* @__PURE__ */ t(Ne, { value: Math.abs(N.value), direction: N.value < 0 ? "loss" : "in", size: "md" })
                ] }) : null,
                N.value < 0 && !a && e.length <= 6 ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value",
                    style: { insetBlockEnd: `calc(100% - ${b} + var(--mds-space-4))` },
                    children: /* @__PURE__ */ t(Ne, { value: Math.abs(N.value), direction: "loss", size: "md" })
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: h === "ends" && S !== 0 && S !== A ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: fe({ text: N.shortLabel ?? N.label }) }) })
              ] }, N.label))
            ]
          }
        ),
        M ? /* @__PURE__ */ m("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: d("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const j6 = ["positive", "negative", "incomplete"], pu = 5;
function Z6({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const u = e.slice(0, pu), p = e.length - u.length, c = Math.max(...e.map((f) => f.value), 1), h = e.map((f) => [f.label, n ? "" : String(f.value)].filter(Boolean).join(d("sr.listSeparator"))).join(d("sr.listSeparator"));
  return /* @__PURE__ */ m(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        u.map((f, g) => /* @__PURE__ */ m("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ m("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: fe({ text: f.label }) }),
            n ? null : /* @__PURE__ */ t("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ t(Ne, { value: f.value, direction: f.direction }) })
          ] }),
          f.caption ? /* @__PURE__ */ t("span", { className: "mds-chart-ranked-caption mds-type-caption", children: f.caption }) : null,
          /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                g === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(f.value / c * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, f.label)),
        p > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: d("chart.all") }) : null
      ]
    }
  );
}
const R6 = ["plain", "captions"], Qt = 320, Tn = 160, Fa = Re.size["dot-signal"] / 2, fu = Re.border["signal-line"], Ft = Fa + fu;
function E6({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = $(null), [u, p] = R(null);
  if (e.length < 12) return null;
  const c = e.map((P) => P.value), h = e.length, f = Math.min(...c), g = Math.max(...c), v = Math.max(g - f, 1), k = (P) => Qt - Ft - P / (h - 1) * (Qt - 2 * Ft), w = (P) => Ft + (1 - (P - f) / v) * (Tn - 2 * Ft), y = e.map((P, N) => `${k(N).toFixed(2)},${w(P.value).toFixed(2)}`).join(" "), b = `M ${k(h - 1).toFixed(2)},${(Tn - Ft).toFixed(2)} L ${e.map((P, N) => `${k(N).toFixed(2)},${w(P.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(Tn - Ft).toFixed(2)} Z`, x = Math.round((h - 1) / 2), A = (h > 7 ? [h - 1, x, 0] : [h - 1, h - 1 - Math.round((h - 1) / 3), h - 1 - Math.round(2 * (h - 1) / 3), 0]).filter((P) => P >= 0 && P < h).filter((P, N, S) => S.indexOf(P) === N), M = (P) => {
    const N = l.current;
    if (!N) return;
    const S = N.getBoundingClientRect(), C = 1 - (P - S.left) / S.width, B = Math.min(h - 1, Math.max(0, Math.round(C * (h - 1))));
    p(B);
  }, H = [e[h - 1].label, String(e[h - 1].value), "…", e[0].label, String(e[0].value)].join(d("manage.arrowSr"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": H,
      "data-ds-check": "chart-line",
      ...o,
      children: /* @__PURE__ */ m(
        "div",
        {
          ref: l,
          className: "mds-chart-line-plot",
          onPointerDown: (P) => {
            P.currentTarget.setPointerCapture?.(P.pointerId), M(P.clientX);
          },
          onPointerMove: (P) => {
            u !== null && M(P.clientX);
          },
          onPointerUp: () => p(null),
          onPointerCancel: () => p(null),
          children: [
            /* @__PURE__ */ m("svg", { viewBox: `0 0 ${Qt} ${Tn}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: b }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: k(h - 1), cy: w(c[h - 1]), r: Fa }),
              u !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: k(u), cy: w(c[u]), r: Fa }) : null
            ] }),
            u !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(u) / Qt * 100}%` }, children: /* @__PURE__ */ t(Ne, { value: c[u], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: A.map((P) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  P === 0 ? "mds-chart-line-label--start" : "",
                  P === h - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: P === 0 ? { insetInlineStart: "0" } : P === h - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${k(P) / Qt * 100}%` },
                children: fe({ text: e[P].label })
              },
              P
            )) })
          ]
        }
      )
    }
  );
}
const V6 = ["year", "scrub"], gu = 4;
function I6({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = e.slice(0, gu), u = Math.max(l.reduce((c, h) => c + h.value, 0), 1), p = l.map((c) => `${c.label} ${c.percent}%`).join(d("manage.arrowSr"));
  return /* @__PURE__ */ m(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": p,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: l.map((c, h) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${h + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(c.value / u * 100).toFixed(2)}%` }
          },
          c.label
        )) }),
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-legend", children: l.map((c) => /* @__PURE__ */ m("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${l.indexOf(c) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: fe({ text: c.label }) }),
          n ? null : /* @__PURE__ */ m("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ t(Ne, { value: c.value }),
            " · ",
            c.percent,
            "%"
          ] })
        ] }, c.label)) })
      ]
    }
  );
}
const D6 = ["idle", "hidden"];
function F6({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = $(null), [u, p] = R(null), c = e.flatMap((k) => [k.value, k.previous]), h = Math.max(...c, 1), f = e.length - 1, g = (k) => {
    const w = l.current;
    if (!w) return;
    const y = w.getBoundingClientRect(), b = (k - y.left) / y.width, x = Math.min(e.length - 1, Math.max(0, Math.floor(b * e.length)));
    p(x);
  }, v = e.map((k) => d("manage.compareSlot", {
    label: k.label,
    current: d("chart.thisWeek"),
    value: String(k.value),
    previous: d("chart.lastWeek"),
    prev: String(k.previous)
  })).join(d("manage.arrowSr"));
  return /* @__PURE__ */ m(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": v,
      "data-ds-check": "chart-compare",
      ...o,
      children: [
        /* @__PURE__ */ m("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ m("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: d("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ m("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: d("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: l,
            className: "mds-chart-compare-plot",
            onPointerDown: (k) => {
              k.currentTarget.setPointerCapture?.(k.pointerId), g(k.clientX);
            },
            onPointerMove: (k) => {
              u !== null && g(k.clientX);
            },
            onPointerUp: () => p(null),
            onPointerCancel: () => p(null),
            children: e.map((k, w) => /* @__PURE__ */ m("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ m("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      w === f ? "mds-chart-compare-bar--latest" : "",
                      u === w ? "mds-chart-compare-bar--scrub" : ""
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
              u === w && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(Ne, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const _6 = ["idle", "scrub"], sa = d("sr.hidden_amount"), ia = d("sr.unknownAmount");
function Nt({
  text: e,
  unit: n,
  missing: a,
  hidden: r,
  hiddenLabel: s,
  missingLabel: i,
  smallFils: o = !1,
  shortMask: l = !1
}) {
  if (a)
    return /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "—" }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: i })
    ] });
  const u = n ? /* @__PURE__ */ t("span", { className: "mds-chart-kit-unit", children: ` ${n}` }) : null;
  if (r)
    return /* @__PURE__ */ m(J, { children: [
      /* @__PURE__ */ m("span", { "aria-hidden": "true", children: [
        l ? "••" : "••••",
        u
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: s })
    ] });
  const p = o ? e.lastIndexOf(".") : -1;
  return /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ m("bdi", { dir: "ltr", children: [
      p < 0 ? e : e.slice(0, p),
      p < 0 ? null : /* @__PURE__ */ t("span", { className: "mds-chart-kit-fils", children: e.slice(p) })
    ] }),
    u
  ] });
}
function or(e) {
  const [n, a] = R({ seen: !1, onScreen: !1 });
  return K(() => {
    const r = e.current;
    if (!r) return;
    if (typeof IntersectionObserver > "u") {
      const i = setTimeout(() => a({ seen: !0, onScreen: !0 }), 0);
      return () => clearTimeout(i);
    }
    const s = new IntersectionObserver(
      (i) => {
        const o = i[i.length - 1]?.isIntersecting ?? !1;
        a((l) => ({ seen: l.seen || o, onScreen: o }));
      },
      { threshold: 0.2 }
    );
    return s.observe(r), () => s.disconnect();
  }, [e]), n;
}
function gt(...e) {
  return e.filter(Boolean).join(" ");
}
function ts({ side: e }) {
  return /* @__PURE__ */ t("svg", { className: "mds-chart-balance-arrow", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: e === "right" ? /* @__PURE__ */ t("path", { d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" }) : /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" }) });
}
const bu = 92, Jt = Math.PI * bu, wa = 22, ns = 0.1;
function ku(e, n) {
  if (e <= 0 && n <= 0) return { income: 0, expense: 0 };
  if (n <= 0) return { income: Jt, expense: 0 };
  if (e <= 0) return { income: 0, expense: Jt };
  const a = n / (e + n), r = Math.min(Jt - wa - ns, Math.max(ns, a * Jt - wa / 2));
  return { income: Jt - r - wa, expense: r };
}
const as = (e) => e.length <= 9 ? 1 : e.length <= 10 ? 2 : 3, rs = (e, n) => ({
  strokeDasharray: `${e.toFixed(1)} 999`,
  opacity: e > 0 ? 1 : 0,
  ...n ? { stroke: n } : null
});
function O6({
  title: e,
  caption: n,
  income: a,
  expense: r,
  center: s,
  emptyText: i,
  hiddenCenterLabel: o,
  hidden: l = !1,
  hiddenLabel: u = sa,
  missingLabel: p = ia,
  previous: c,
  next: h,
  className: f,
  ref: g,
  ...v
}) {
  const k = dt(), w = a.value === null || r.value === null, y = !w && a.value === 0 && r.value === 0, b = l || w ? { income: 0, expense: 0 } : ku(a.value ?? 0, r.value ?? 0), x = { hidden: l, hiddenLabel: u, missingLabel: p, smallFils: !0 }, A = (M, H) => /* @__PURE__ */ m("div", { className: "mds-chart-balance-side", children: [
    /* @__PURE__ */ m("dt", { className: "mds-chart-balance-name", children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: `mds-chart-balance-swatch mds-chart-balance-swatch--${M}`,
          style: H.color ? { backgroundColor: H.color } : void 0,
          "aria-hidden": "true"
        }
      ),
      H.name
    ] }),
    /* @__PURE__ */ t(
      "dd",
      {
        className: `mds-chart-kit-number mds-chart-balance-amount mds-chart-balance-amount--step-${l ? 1 : as(H.text)}`,
        children: /* @__PURE__ */ t(Nt, { text: H.text, unit: H.unit, missing: H.value === null, ...x })
      }
    )
  ] });
  return /* @__PURE__ */ m(
    "section",
    {
      ...v,
      ref: g,
      className: gt("mds-chart-kit-card", "mds-chart-balance", l && "mds-chart-balance--hidden", f),
      "aria-labelledby": k,
      children: [
        /* @__PURE__ */ m("header", { className: "mds-chart-balance-header", children: [
          /* @__PURE__ */ m("div", { children: [
            /* @__PURE__ */ t("h2", { id: k, className: "mds-chart-balance-title", children: e }),
            n ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-caption", children: n }) : null
          ] }),
          c || h ? /* @__PURE__ */ m("div", { className: "mds-chart-balance-steps", children: [
            c ? /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-chart-balance-step",
                "aria-label": c.label,
                disabled: c.disabled,
                onClick: c.onPress,
                children: /* @__PURE__ */ t(ts, { side: "right" })
              }
            ) : null,
            h ? /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-chart-balance-step",
                "aria-label": h.label,
                disabled: h.disabled,
                onClick: h.onPress,
                children: /* @__PURE__ */ t(ts, { side: "left" })
              }
            ) : null
          ] }) : null
        ] }),
        /* @__PURE__ */ m("div", { className: "mds-chart-balance-scale", children: [
          /* @__PURE__ */ m("svg", { className: "mds-chart-balance-art", viewBox: "0 0 220 126", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ t("path", { className: "mds-chart-balance-track", d: "M18 112a92 92 0 0 1 184 0" }),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--expense",
                d: "M18 112a92 92 0 0 1 184 0",
                style: rs(b.expense, r.color)
              }
            ),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--income",
                d: "M202 112a92 92 0 0 0 -184 0",
                style: rs(b.income, a.color)
              }
            ),
            /* @__PURE__ */ t("rect", { className: "mds-chart-balance-half", x: "109", y: "0", width: "2", height: "6", rx: "1" })
          ] }),
          /* @__PURE__ */ t("div", { className: gt("mds-chart-balance-center", y && !l && "mds-chart-balance-center--empty"), "aria-live": "polite", children: y && !l ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: i }) : /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: l ? o : s.label }),
            /* @__PURE__ */ t(
              "p",
              {
                className: `mds-chart-kit-number mds-chart-balance-difference mds-chart-balance-difference--step-${l ? 1 : as(s.text ?? "")}`,
                style: s.color && !l ? { color: s.color } : void 0,
                children: /* @__PURE__ */ t(
                  Nt,
                  {
                    text: s.text ?? "",
                    unit: s.unit,
                    missing: !l && (w || s.text === null),
                    ...x
                  }
                )
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ m("dl", { className: "mds-chart-balance-sides", children: [
          A("income", a),
          A("expense", r)
        ] })
      ]
    }
  );
}
const vu = 0.1, xu = 0.34;
function yu(e, n) {
  return e === null || !(e > 0) || n <= 0 ? 0 : Math.max(vu, e / n);
}
function ss(e, n) {
  return 1 + n.filter((a) => e >= a).length;
}
function q6({
  title: e,
  center: n,
  items: a,
  hidden: r = !1,
  hiddenLabel: s = sa,
  missingLabel: i = ia,
  className: o,
  ref: l,
  ...u
}) {
  const p = dt(), c = $(null), { seen: h } = or(c), f = Math.max(0, ...a.map((y) => y.value ?? 0)), g = Math.max(0, ...a.map((y) => Math.abs(y.value ?? 0))), v = r ? 1 : ss(g, [1e3, 1e4, 1e6]), k = r ? 1 : ss(Math.abs(n.value ?? 0), [1e4, 1e5, 1e6]), w = { hidden: r, hiddenLabel: s, missingLabel: i };
  return /* @__PURE__ */ m(
    "section",
    {
      ...u,
      ref: l,
      className: gt("mds-chart-kit-card", "mds-chart-quad", !h && "mds-chart-kit-waiting", o),
      "aria-labelledby": p,
      children: [
        /* @__PURE__ */ t("h2", { id: p, className: "mds-chart-kit-title", children: e }),
        /* @__PURE__ */ m("ul", { ref: c, role: "list", className: `mds-chart-quad-grid mds-chart-quad-grid--step-${v}`, children: [
          /* @__PURE__ */ m("li", { className: `mds-chart-quad-center mds-chart-quad-center--step-${k}`, children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-quad-center-label", children: n.label }),
            /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-quad-center-number", children: /* @__PURE__ */ t(Nt, { text: n.text, unit: n.unit, missing: n.value === null, ...w }) })
          ] }),
          a.map((y, b) => {
            const x = r && y.value !== null ? xu : yu(y.value, f), A = {
              "--mds-chart-quad-size": x.toFixed(3),
              "--mds-chart-quad-color": y.color
            }, M = /* @__PURE__ */ m(J, { children: [
              /* @__PURE__ */ t("span", { className: "mds-chart-quad-name", children: y.name }),
              /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-quad-number", children: /* @__PURE__ */ t(Nt, { text: y.text, unit: y.unit, missing: y.value === null, ...w }) })
            ] });
            return /* @__PURE__ */ m("li", { className: `mds-chart-quad-cell mds-chart-quad-cell--${b + 1}`, style: A, children: [
              x > 0 ? /* @__PURE__ */ m(J, { children: [
                /* @__PURE__ */ t("span", { className: "mds-chart-quad-bar", "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: "mds-chart-quad-text mds-chart-quad-halo", "aria-hidden": "true", children: M })
              ] }) : /* @__PURE__ */ t("span", { className: "mds-chart-quad-bar mds-chart-quad-bar--none", "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "mds-chart-quad-text", children: M })
            ] }, y.id);
          })
        ] })
      ]
    }
  );
}
function wu({ direction: e }) {
  return /* @__PURE__ */ t("svg", { className: "mds-chart-ring-arrow", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: e === "up" ? /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" }) : /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" }) });
}
const yt = 98, en = 94, tn = 72, is = 3, Nu = 0.03, Au = Math.PI * 2, Ln = (e, n) => `${(yt + e * Math.sin(n)).toFixed(2)} ${(yt - e * Math.cos(n)).toFixed(2)}`;
function Mu(e, n) {
  const a = is / en, r = is / tn, s = n - e > Math.PI ? 1 : 0;
  return [
    `M${Ln(en, e + a)}`,
    `A${en} ${en} 0 ${s} 1 ${Ln(en, n - a)}`,
    `L${Ln(tn, n - r)}`,
    `A${tn} ${tn} 0 ${s} 0 ${Ln(tn, e + r)}Z`
  ].join("");
}
function Su(e) {
  const n = e.filter((o) => o.value !== null && o.value > 0), a = n.reduce((o, l) => o + (l.value ?? 0), 0), r = n.map((o) => Math.max(Nu, (o.value ?? 0) / a)), s = r.reduce((o, l) => o + l, 0);
  let i = 0;
  return n.map((o, l) => {
    const u = i;
    return i += (r[l] ?? 0) / s * Au, { id: o.id, color: o.color, path: Mu(u, i), whole: n.length === 1 };
  });
}
const Cu = (e) => e.length <= 6 ? 1 : e.length <= 8 ? 2 : 3;
function z6({
  title: e,
  center: n,
  items: a,
  hidden: r = !1,
  defaultSelectedId: s,
  onSelectItem: i,
  hiddenLabel: o = sa,
  missingLabel: l = ia,
  className: u,
  ref: p,
  ...c
}) {
  const h = dt(), f = $(null), { seen: g } = or(f), [v, k] = R(s ?? null), w = a.find((A) => A.id === v) ?? null, y = r ? [] : Su(a), b = { hidden: r, hiddenLabel: o, missingLabel: l }, x = (A) => {
    const M = w?.id === A ? null : A;
    k(M), i?.(M);
  };
  return /* @__PURE__ */ m(
    "section",
    {
      ...c,
      ref: p,
      className: gt("mds-chart-kit-card", "mds-chart-ring", !g && "mds-chart-kit-waiting", u),
      "aria-labelledby": `${h}-title`,
      children: [
        /* @__PURE__ */ t("h2", { id: `${h}-title`, className: "mds-chart-kit-title", children: e }),
        /* @__PURE__ */ m("div", { ref: f, className: "mds-chart-ring-figure", children: [
          /* @__PURE__ */ t("svg", { className: "mds-chart-ring-art", viewBox: "0 0 196 196", "aria-hidden": "true", focusable: "false", children: y.length === 0 ? /* @__PURE__ */ t("circle", { className: "mds-chart-ring-empty", cx: yt, cy: yt, r: "83" }) : /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ t("mask", { id: `${h}-sweep`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "196", height: "196", children: /* @__PURE__ */ t("circle", { className: "mds-chart-ring-sweep", cx: yt, cy: yt, r: "83", transform: "rotate(-90 98 98)" }) }),
            /* @__PURE__ */ t("g", { mask: `url(#${h}-sweep)`, children: y.map((A) => {
              const M = gt(
                "mds-chart-ring-slice",
                w && w.id !== A.id && "mds-chart-ring-slice--faded"
              );
              return A.whole ? /* @__PURE__ */ t(
                "circle",
                {
                  className: gt(M, "mds-chart-ring-slice--whole"),
                  cx: yt,
                  cy: yt,
                  r: "83",
                  style: { stroke: A.color }
                },
                A.id
              ) : /* @__PURE__ */ t("path", { className: M, d: A.path, style: { fill: A.color, stroke: A.color } }, A.id);
            }) })
          ] }) }),
          /* @__PURE__ */ m("p", { className: "mds-chart-ring-center", "aria-live": "polite", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: `mds-chart-kit-number mds-chart-ring-total mds-chart-ring-total--step-${r || w ? 1 : Cu(n.text)}`,
                children: w ? /* @__PURE__ */ t(Nt, { text: w.shareText, missing: w.value === null, shortMask: !0, ...b }) : /* @__PURE__ */ t(Nt, { text: n.text, unit: n.unit, missing: n.value === null, ...b })
              }
            ),
            /* @__PURE__ */ t("span", { className: "mds-chart-ring-label", children: w ? w.name : n.label })
          ] })
        ] }),
        /* @__PURE__ */ t("ul", { className: "mds-chart-ring-rows", role: "list", children: a.map((A) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            className: "mds-chart-ring-row",
            "aria-pressed": w?.id === A.id,
            onClick: () => x(A.id),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-chart-ring-swatch", style: { backgroundColor: A.color }, "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "mds-chart-ring-name", children: A.name }),
              A.change && !r && A.value !== null ? /* @__PURE__ */ m("span", { className: `mds-chart-ring-change mds-chart-ring-change--${A.change.tone ?? "bad"}`, children: [
                /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: A.change.label }),
                /* @__PURE__ */ t(wu, { direction: A.change.direction }),
                /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-chart-kit-number", "aria-hidden": "true", children: A.change.text })
              ] }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-ring-amount", children: /* @__PURE__ */ t(Nt, { text: A.text, unit: A.unit, missing: A.value === null, ...b }) })
            ]
          }
        ) }, A.id)) })
      ]
    }
  );
}
const Pu = `M0 4${"q25 -7 50 0q25 7 50 0".repeat(4)}V8H0Z`, Hu = (e) => e.replace(/\d[\d,.]*/g, "••••");
function W6({
  title: e,
  items: n,
  hidden: a = !1,
  defaultSelectedId: r,
  onSelectItem: s,
  hiddenLabel: i = sa,
  missingLabel: o = ia,
  className: l,
  ref: u,
  ...p
}) {
  const c = dt(), h = $(null), { seen: f, onScreen: g } = or(h), [v, k] = R(r ?? null), w = (y) => {
    const b = v === y ? null : y;
    k(b), s?.(b);
  };
  return /* @__PURE__ */ m(
    "section",
    {
      ...p,
      ref: u,
      className: gt(
        "mds-chart-kit-card",
        "mds-chart-tanks",
        !f && "mds-chart-kit-waiting",
        !g && "mds-chart-tanks--still",
        l
      ),
      "aria-labelledby": `${c}-title`,
      children: [
        /* @__PURE__ */ t("h2", { id: `${c}-title`, className: "mds-chart-kit-title", children: e }),
        /* @__PURE__ */ t("ul", { ref: h, className: "mds-chart-tanks-list", role: "list", children: n.map((y) => {
          const b = y.hidden ?? a, x = v === y.id && !!y.detail, A = b ? 0 : Math.min(100, Math.max(0, y.value ?? 0)), M = { "--mds-chart-tanks-level": `${A}%` };
          return y.color && (M["--mds-chart-tanks-color"] = y.color), y.edgeColor && (M["--mds-chart-tanks-edge"] = y.edgeColor), /* @__PURE__ */ m("li", { className: "mds-chart-tanks-item", style: M, children: [
            /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                className: "mds-chart-tanks-button",
                "aria-expanded": y.detail ? x : void 0,
                onClick: () => w(y.id),
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-chart-tanks-box", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-tanks-face", children: A > 0 ? /* @__PURE__ */ t("span", { className: "mds-chart-tanks-liquid", children: /* @__PURE__ */ t("svg", { className: "mds-chart-tanks-wave", viewBox: "0 0 400 8", preserveAspectRatio: "none", children: /* @__PURE__ */ t("path", { d: Pu }) }) }) : null }) }),
                  /* @__PURE__ */ t(
                    "span",
                    {
                      className: gt(
                        "mds-chart-kit-number mds-chart-tanks-value",
                        !b && y.text.length > 5 && "mds-chart-tanks-value--long"
                      ),
                      children: /* @__PURE__ */ t(
                        Nt,
                        {
                          text: y.text,
                          missing: y.value === null,
                          hidden: b,
                          hiddenLabel: i,
                          missingLabel: o,
                          shortMask: !0
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ t("span", { className: "mds-chart-tanks-name", children: y.name })
                ]
              }
            ),
            y.detail ? /* @__PURE__ */ t(
              "span",
              {
                className: gt("mds-chart-tanks-detail", x && "mds-chart-tanks-detail--open"),
                role: "status",
                children: x ? b ? Hu(y.detail) : y.detail : null
              }
            ) : null
          ] }, y.id);
        }) })
      ]
    }
  );
}
const Bu = "https://www.google.com/maps/search/?api=1&query=", Tu = "https://www.google.com/maps/search/?api=1&query=";
function _a(e) {
  return typeof e == "string" ? { title: e } : e;
}
function _t(e) {
  return e ? _a(e).title : "";
}
function Lu(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${Tu}${n},${a}`;
  }
  return `${Bu}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function $u({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: s,
  driver: i = !1,
  fullDayLabel: o,
  className: l,
  id: u,
  style: p,
  ref: c,
  ...h
}) {
  const f = _a(n), g = a ? _a(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ m(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: ["mds-route-line", "mds-route-line--fullday", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-fullday-label mds-type-body", children: o || d("route.fullDay") })
        ]
      }
    );
  if (e === "provinces")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: /* @__PURE__ */ m("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-from mds-one-line", children: _t(n) }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-to mds-one-line", children: _t(a) })
        ] })
      }
    );
  if (e === "compact")
    return /* @__PURE__ */ m(
      "div",
      {
        ref: c,
        id: u,
        style: p,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...h,
        children: [
          /* @__PURE__ */ m("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: _t(n) }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: _t(a) })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: `${d("route.srFrom")} ${_t(n)} ${d("route.srTo")} ${_t(a)}` })
        ]
      }
    );
  const v = s === "problem", k = r === "carrying" || r === "delivered", w = r === "delivered", y = r === "before" ? "mds-route-line-dot--ring-draft" : v ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", b = d("common.comma"), x = [
    `${d("route.srFrom")} ${f.title}${f.address ? `${b} ${f.address}` : ""}`,
    g ? `${d("route.srTo")} ${g.title}${g.address ? `${b} ${g.address}` : ""}` : "",
    d(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(b), A = (M, H) => /* @__PURE__ */ m("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: M.title }),
    M.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: M.address }) : null,
    M.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: M.contactLabel }) : null,
    M.contact && M.phone && M.name ? /* @__PURE__ */ t(qm, { value: M.phone, label: M.name, ...M.contact }) : null,
    i && (M.mapQuery || M.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: Lu(M),
        target: "_blank",
        rel: "noopener noreferrer",
        children: d("route.openMaps", { area: M.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ m(
    "div",
    {
      ref: c,
      id: u,
      style: p,
      className: ["mds-route-line", "mds-route-line--full", l].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...h,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: x }),
        /* @__PURE__ */ m("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ m("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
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
                  w ? "mds-route-line-dot--filled" : y
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ m("div", { className: "mds-route-line-stops", children: [
            A(f, !1),
            g ? A(g, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const nn = 96, ju = 0.5, Na = /* @__PURE__ */ new Set();
function U6({
  label: e,
  labelEnd: n,
  caption: a,
  route: r,
  attention: s = !1,
  status: i,
  statusAtEnd: o = !1,
  statusInline: l = !1,
  labelLines: u = 1,
  leading: p,
  meta: c,
  more: h,
  extraStatus: f,
  trailing: g,
  action: v,
  swipeAction: k,
  onPress: w,
  className: y,
  id: b,
  style: x,
  ref: A,
  ...M
}) {
  const { isPressed: H, pressProps: P } = ee({ onPress: () => w?.(), disabled: !1 }), [N, S] = R(0), [C, B] = R(!1), Z = $(() => B(!1));
  K(() => {
    const q = () => B(!1);
    return Z.current = q, Na.add(q), () => {
      Na.delete(q);
    };
  }, []);
  const T = $(null), V = $(null), L = $(!1), I = (q) => {
    k && (T.current = q.clientX, V.current = q.clientY, L.current = !1);
  }, U = (q) => {
    if (T.current === null || V.current === null) return;
    const ie = T.current - q.clientX, pe = q.clientY - V.current;
    if (!L.current && Math.abs(ie) > 8 && Math.abs(ie) >= 1.5 * Math.abs(pe)) {
      L.current = !0;
      try {
        q.currentTarget.setPointerCapture?.(q.pointerId);
      } catch {
      }
    }
    L.current && S(Math.max(0, Math.min(nn, (C ? nn : 0) + ie)));
  }, E = (q) => {
    if (!L.current) {
      T.current = null;
      return;
    }
    L.current = !1, T.current = null;
    const ie = N >= nn * ju;
    if (ie && !C)
      for (const pe of Na)
        pe !== Z.current && pe();
    B(ie), S(0);
  }, D = [
    s ? d("order.attentionSr") : "",
    /* البندان 215 و216: قارئ الشاشة يسمع العنوان كاملًا مرة
       واحدة — النهاية تلحق بالاسم في النص المسموع نفسه. */
    n !== void 0 ? `${e} ${n}` : e,
    i?.label,
    r ? `${r.from} ${d("order.routeArrow")} ${r.to}` : "",
    a.map(Ru).filter(Boolean).join(" · ")
  ].filter(Boolean).join(d("manage.arrowSr")), X = C ? nn : N, ne = v || h ? /* @__PURE__ */ m(
    "span",
    {
      className: "mds-order-row-action-wrap",
      onClick: (q) => q.stopPropagation(),
      onPointerDown: (q) => q.stopPropagation(),
      onPointerUp: (q) => q.stopPropagation(),
      onPointerCancel: (q) => q.stopPropagation(),
      children: [
        v ? /* @__PURE__ */ t(
          Be,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            size: "sm",
            className: "mds-order-row-action",
            "aria-label": d("manage.actionPair", { action: v.label, name: e }),
            onPress: v.onPress,
            children: v.label
          }
        ) : null,
        h ? (
          /* MARKET 2.1.9: the «⋯» options at the action line's END —
              the row is its 48 zone as the sm button's own note
              above (the same documented exemption). */
          /* @__PURE__ */ t(
            Be,
            {
              variant: "text",
              "data-ds-exempt": "",
              size: "sm",
              className: "mds-order-row-more",
              "aria-label": d("manage.morePair", { action: h.label, name: e }),
              onPress: h.onPress,
              children: /* @__PURE__ */ t(Ka, { size: 20 })
            }
          )
        ) : null
      ]
    }
  ) : null;
  return /* @__PURE__ */ m(
    "div",
    {
      ref: A,
      id: b,
      style: x,
      className: [
        "mds-order-row",
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        p ? "mds-order-row--cover" : "",
        /* هـ.4: الشارة في نهاية الصف، والعنوان بسطرين — خيارا سوق
           «إعلاناتي» (الافتراض كما كان بلا الصنفين). */
        o ? "mds-order-row--status-end" : "",
        /* R2 §5: الشارة داخل سطر السعر — صفوف «إعلاناتي» المجمّعة. */
        l ? "mds-order-row--status-inline" : "",
        /* أ6 (MICRO-ORDERS-CALENDAR): مع عمود النهاية الحر (وقت الطلب
           في سطر العنوان والشارة تحته) يقتسم النصُّ السطرَ الأول
           معه بدل إسقاطه تحت النص: الطلب 1192 كان وقته ينزل سطراً
           تحت النص (سلوك C2.2 للزر — والعمود الحر ليس زراً). */
        g ? "mds-order-row--trailing" : "",
        u === 2 ? "mds-order-row--label-2" : "",
        H ? "mds-order-row--pressed" : "",
        y
      ].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      "data-ds-row": "",
      ...M,
      children: [
        s ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ m(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${X}px)` },
            onPointerDown: (q) => {
              I(q), P.onPointerDown(q);
            },
            onPointerMove: (q) => {
              U(q), P.onPointerMove(q);
            },
            onPointerUp: (q) => {
              E(), P.onPointerUp(q);
            },
            onPointerCancel: (q) => {
              E(), P.onPointerCancel(q);
            },
            children: [
              p ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: p }) : null,
              /* @__PURE__ */ m("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ m("span", { className: "mds-order-row-first", children: [
                  n === void 0 ? /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }) : (
                    /* البندان 215 و216: الاسم يُقص بـ«…» ونهايته
                       (الكمية «× 150») تبقى ظاهرة على السطر نفسه؛
                       النهاية مرئية بصريًا فقط (aria-hidden) والنص
                       المسموع يحملها مع الاسم مرة واحدة (sr أعلاه). */
                    /* @__PURE__ */ m("span", { className: "mds-order-row-name mds-order-row-name--with-end mds-type-body-strong", children: [
                      /* @__PURE__ */ t("span", { className: "mds-order-row-name-main", children: e }),
                      /* @__PURE__ */ m("span", { className: "mds-order-row-name-end", "aria-hidden": "true", children: [
                        " ",
                        n
                      ] })
                    ] })
                  ),
                  o || l ? null : i ? /* @__PURE__ */ t(Le, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  o || l ? null : f ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(Le, { tone: f.tone, label: f.label, icon: f.icon }) })
                  ) : null
                ] }),
                r ? /* @__PURE__ */ t($u, { variant: "compact", from: r.from, to: r.to }) : null,
                /* @__PURE__ */ m(
                  "span",
                  {
                    className: [
                      "mds-order-row-caption",
                      /* R2 §5: سطر السعر بخط label في وضع الشارة الداخلية
                         («StatusBadge · price») لا caption. */
                      l ? "mds-type-label" : "mds-type-caption"
                    ].join(" "),
                    children: [
                      l && i ? /* @__PURE__ */ t(Le, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                      l && f ? /* @__PURE__ */ t(Le, { tone: f.tone, label: f.label, icon: f.icon }) : null,
                      a.map((q, ie) => /* @__PURE__ */ m("span", { className: "mds-order-row-caption-part", children: [
                        ie > 0 || l && (i || f) ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                        Zu(q)
                      ] }, ie))
                    ]
                  }
                ),
                c && c.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                      except the §5 statusInline rows where it clamps at two
                      («حتى سطرين» — the CSS below). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: c.map((q, ie) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: q }, ie)) })
                ) : null,
                l ? ne : null
              ] }),
              g ? (
                /* MICRO-ORDERS-CALENDAR أ6: the row's own end column — the
                 * host's stack (the tracker's day row: the time on the title's
                 * line, the status badge on the caption's line). The text
                 * column owns the row's line grid; this rides its end. */
                /* @__PURE__ */ t("span", { className: "mds-order-row-trailing", children: g })
              ) : null,
              o && (i || f) ? (
                /* هـ.4: شارة الحالة (ومعها الثانية) في نهاية الصف — بعد عمود
                   النص — فالعنوان يملك سطره والشارة تقرأ حكم الصف في آخره. */
                /* @__PURE__ */ m("span", { className: "mds-order-row-end", children: [
                  i ? /* @__PURE__ */ t(Le, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  f ? /* @__PURE__ */ t(Le, { tone: f.tone, label: f.label, icon: f.icon }) : null
                ] })
              ) : null,
              l ? null : ne
            ]
          }
        ),
        k && (C || N > 0) ? /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${nn}px` },
            "aria-label": d("manage.actionPair", { action: k.label, name: e }),
            tabIndex: -1,
            onClick: () => k.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: k.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: fe({ text: D }) })
      ]
    }
  );
}
function Zu(e) {
  return typeof e == "string" ? fe({ text: e }) : /* @__PURE__ */ m(J, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Ne, { value: e.money, size: "md" })
  ] });
}
function Ru(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Y6 = ["now", "tracker", "cancelled"];
function os(e, n) {
  return e[`w${n}`] ?? "";
}
const Eu = {
  w1: d("rating.w1"),
  w2: d("rating.w2"),
  w3: d("rating.w3"),
  w4: d("rating.w4"),
  w5: d("rating.w5")
};
function G6({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = Eu,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...u
}) {
  const { isPressed: p, pressProps: c } = ee({ onPress: () => {
  }, disabled: !1 }), h = [1, 2, 3, 4, 5];
  if (e === "display")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: l,
        id: i,
        style: o,
        className: ["mds-rating-stars", "mds-rating-stars--display", s].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": d("rating.displayOf", { value: String(n) }),
        ...u,
        children: h.map((g) => /* @__PURE__ */ t(Ba, { size: 14, weight: g <= n ? "fill" : "bold", "aria-hidden": "true" }, g))
      }
    );
  const f = n >= 1 && n <= 5 ? os(r, n) : "";
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: ["mds-rating-stars", "mds-rating-stars--input", s].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": d("rating.groupName"),
      ...u,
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
              "aria-label": d("rating.starOf", { value: String(g), label: os(r, g) }),
              ...c,
              onClick: () => a?.(g),
              children: /* @__PURE__ */ t(
                Ba,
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
function X6({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: s,
  routeHint: i,
  favorite: o = !1,
  onFavorite: l,
  isSelf: u = !1,
  preview: p = !1,
  onPress: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { isPressed: w, pressProps: y } = ee({ onPress: () => c?.(), disabled: p }), [b, x] = R(
    n ? "loading" : "failed"
  ), A = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", o ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": o,
      "aria-label": d("driver.favoriteOf", { name: e }),
      onClick: (M) => {
        M.stopPropagation(), l?.();
      },
      ...l ? {
        onPointerDown: (M) => M.stopPropagation(),
        onPointerUp: (M) => M.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t(Zl, { size: 20, weight: o ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ m(
    "div",
    {
      ref: v,
      id: f,
      style: g,
      className: [
        "mds-driver-card",
        w ? "mds-driver-card--pressed" : "",
        p ? "mds-driver-card--preview" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...k,
      ...y,
      children: [
        /* @__PURE__ */ m("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? e : void 0, children: [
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
          u ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(Le, { tone: "neutral", label: d("driver.self") }) }) : !p && (l || o) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            A
          ) : null
        ] }),
        /* @__PURE__ */ m("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(Le, { tone: "info", label: d("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ t(Ba, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ m("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          s ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: s }) : null,
          i ? /* @__PURE__ */ m("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(Le, { tone: "info", label: d("driver.fixedRoute"), icon: /* @__PURE__ */ t(Il, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: fe({ text: `${i.day} ${i.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function Aa(e, n, a = !1) {
  const r = e.variant || "primary";
  return /* @__PURE__ */ t(
    Be,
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
function K6({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: s,
  primary: i,
  secondary: o,
  deadline: l,
  density: u = "regular",
  saving: p = !1,
  loading: c = !1,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  return c ? /* @__PURE__ */ m(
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
  ) : /* @__PURE__ */ m(
    "section",
    {
      ref: v,
      id: f,
      style: g,
      role: "region",
      "aria-label": d("nextAction.region"),
      className: ["mds-next-action-card", u === "large" ? "mds-next-action-card--large" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(Le, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: fe({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: fe({ text: r }) }) : null,
        s,
        i ? /* @__PURE__ */ m("div", { className: "mds-next-action-buttons", children: [
          Aa(i, u, p),
          o ? Aa(o, u) : null
        ] }) : o ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: Aa(o, u) }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: l }) : null
      ]
    }
  );
}
function Q6({ section: e }) {
  return /* @__PURE__ */ m(rr, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      u1,
      {
        items: e.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    e.approve ? /* @__PURE__ */ t(
      Be,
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
function J6({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: s,
  onPress: i,
  className: o,
  id: l,
  style: u,
  ref: p,
  ...c
}) {
  const { isPressed: h, pressProps: f } = ee({ onPress: () => i?.(), disabled: !1 });
  return /* @__PURE__ */ m(
    "div",
    {
      ref: p,
      id: l,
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
      ...c,
      ...f,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(Oe, { value: r }) : null,
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? (
          /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
             petrol (out), the composite terracotta (transfer) — never
             flipped, no EntityMark around it. */
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-circle", "aria-hidden": "true", children: a.direction === "in" ? /* @__PURE__ */ t(Yt, {}) : a.direction === "out" ? /* @__PURE__ */ t(Gt, {}) : /* @__PURE__ */ t(As, {}) })
        ) : null,
        /* @__PURE__ */ m("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ m("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong mds-clamp-2", children: e }),
            s ? /* @__PURE__ */ t(Le, { tone: "neutral", label: s.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, v) => /* @__PURE__ */ m("span", { className: "mds-ledger-row-caption-part", children: [
            v > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            Vu(g)
          ] }, v)) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          Ne,
          {
            value: a.value,
            direction: a.direction === "none" ? void 0 : a.direction,
            disabled: a.muted || s !== void 0
          }
        ) })
      ]
    }
  );
}
function Vu(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ m(J, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Ne, { value: e.money })
  ] });
}
const eg = ["active", "cancelled", "reversal"];
function Iu(e) {
  return e <= 0 ? d("manage.ageToday") : e === 1 ? d("manage.ageYesterday") : e === 2 ? d("manage.ageTwoDays") : e < 11 ? d("manage.ageDays", { days: String(e) }) : d("manage.ageDaysAcc", { days: String(e) });
}
function Du(e) {
  return e <= 0 ? d("manage.ageToday") : e === 1 ? d("manage.ageYesterday") : e === 2 ? d("manage.ageBeforeTwoDays") : e < 11 ? d("manage.ageBeforeDays", { days: String(e) }) : d("manage.ageBeforeDaysAcc", { days: String(e) });
}
function tg({
  label: e,
  caption: n,
  amount: a,
  direction: r,
  ageDays: s,
  mode: i = "compact",
  layout: o = "row",
  mark: l,
  landed: u,
  onLandedEnd: p,
  onPress: c,
  className: h,
  id: f,
  style: g,
  ref: v,
  ...k
}) {
  const { isPressed: w, pressProps: y } = ee({ onPress: () => c?.(), disabled: !1 }), { hidden: b } = ze();
  return vt(u, p), o === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: v,
      id: f,
      style: g,
      className: ["mds-balance-row", "mds-balance-row--sentence", w ? "mds-balance-row--pressed" : "", h].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...pt({ landed: u }),
      ...k,
      ...y,
      children: /* @__PURE__ */ m("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(Ne, { value: a }),
        " ",
        s !== void 0 ? Du(s) : ""
      ] })
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      ref: v,
      id: f,
      style: g,
      className: [
        "mds-balance-row",
        o === "row" && l !== void 0 ? "mds-balance-row--with-mark" : "",
        /* القرار 85 §2.3: the meaning's circle leads the row when the
           host passes no A7 mark — the debt rows previously carried no
           mark at all (القرار 75: «صارت معلومة لا زينة»). */
        o === "row" && l === void 0 && r !== void 0 ? "mds-balance-row--with-circle" : "",
        r === "in" ? "mds-balance-row--in" : "",
        r === "out" ? "mds-balance-row--out" : "",
        w ? "mds-balance-row--pressed" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circle grays
           with them, its shape intact. */
        b ? "mds-balance-row--amounts-hidden" : "",
        h
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...pt({ landed: u }),
      ...k,
      ...y,
      children: [
        o === "row" && l !== void 0 ? /* @__PURE__ */ t(Oe, { value: l }) : null,
        o === "row" && l === void 0 && r !== void 0 ? (
          /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
             HOLLOW petrol for «عليك», never flipped, no EntityMark around
             it. */
          /* @__PURE__ */ t("span", { className: "mds-balance-row-circle", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Gt, {}) })
        ) : null,
        /* @__PURE__ */ m("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong mds-clamp-2", children: e }),
          /* @__PURE__ */ m("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            typeof n == "string" ? fe({ text: n }) : n,
            n && s !== void 0 ? " · " : "",
            s !== void 0 ? Iu(s) : ""
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          Ne,
          {
            value: a,
            size: i === "detailed" ? "lg" : "md",
            direction: o === "row" ? r : void 0,
            srDebt: o === "row" && r !== void 0 ? r === "in" ? "forYou" : "againstYou" : void 0
          }
        ) })
      ]
    }
  );
}
const ng = ["row", "sentence", "hidden"];
function ag({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: s = "none",
  expanded: i,
  onToggle: o,
  onNavigate: l,
  children: u,
  state: p = "idle",
  className: c,
  id: h,
  style: f,
  ref: g,
  ...v
}) {
  const [k, w] = R(!1), y = i ?? k, b = $(null), { phase: x, clipStyle: A, holding: M } = ea({
    open: y,
    containerRef: b,
    clipRadiusVar: "--mds-radius-lg"
  }), H = s === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [e, a.map(Fu).join("")].filter(Boolean).join(d("manage.arrowSr")),
    onClick: () => {
      o?.(), w((P) => !P);
    }
  } : s === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": e,
    onClick: l
  } : {};
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: h,
      style: f,
      className: ["mds-insight-card-wrap", c].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...H,
      ...v,
      children: /* @__PURE__ */ m(
        qe,
        {
          ref: b,
          "data-ds-expand": x,
          style: A,
          className: [
            "mds-insight-card",
            `mds-insight-card--${s}`,
            s !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ m("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-insight-card-title mds-type-label", children: e }),
              s === "inline" ? /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-insight-card-indicator",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(zt, { size: 20 })
                }
              ) : s === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(lt, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: p === "loading" ? /* @__PURE__ */ m("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(re, { variant: "body" }),
              /* @__PURE__ */ t(re, { variant: "caption" })
            ] }) : a.map((P, N) => /* @__PURE__ */ t("span", { children: ls(P) }, N)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((P, N) => /* @__PURE__ */ m("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${P.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              P.tone === "waiting" && P.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: P.icon }) : null,
              P.parts.map((S, C) => /* @__PURE__ */ t("span", { children: typeof S == "string" ? S : ls(S) }, C))
            ] }, N)) }) : null,
            s === "inline" && (y || M) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: u }) : null
          ]
        }
      )
    }
  );
}
function ls(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ m(J, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Ne, { value: e.money, direction: e.direction })
  ] });
}
function Fu(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const rg = ["plain", "expandable", "loading"];
function sg({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return n === "loading" ? /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ t(qe, { children: /* @__PURE__ */ m("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "body" }),
        /* @__PURE__ */ t(re, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-statement-empty mds-type-body", children: d("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: e.map((l, u) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ m(qe, { children: [
        l.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((p, c) => /* @__PURE__ */ t(_u, { row: p }, c))
      ] }) }, u))
    }
  );
}
function _u({ row: e }) {
  if (e.mode === "note")
    return /* @__PURE__ */ t("span", { className: "mds-statement-note mds-type-caption", children: e.label });
  const n = e.mode === "total";
  return /* @__PURE__ */ m(
    "span",
    {
      className: [
        "mds-statement-row",
        `mds-statement-row--${e.mode}`,
        e.indent ? "mds-statement-row--indent" : ""
      ].filter(Boolean).join(" "),
      role: "row",
      children: [
        /* @__PURE__ */ m(
          "span",
          {
            className: [
              "mds-statement-row-label",
              e.mode === "item" ? "mds-type-body" : n ? "mds-type-title-card" : "mds-type-body-strong"
            ].filter(Boolean).join(" "),
            role: "rowheader",
            children: [
              n ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("manage.srTotal") }) : null,
              e.label
            ]
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: e.amount?.unknown ? /* @__PURE__ */ t("span", { className: "mds-statement-unknown mds-type-caption", children: d("manage.unknownBalance") }) : /* @__PURE__ */ t(Ne, { value: e.amount?.value ?? 0, direction: e.amount?.direction }) })
      ]
    }
  );
}
const ig = ["income", "loading", "empty"];
function Ou(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((o) => !o.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), s = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + s + a.length) % a.length]?.focus(), e.preventDefault();
}
function qu({ item: e, onPress: n }) {
  const { pressProps: a } = ee({ disabled: e.disabled });
  return /* @__PURE__ */ m(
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
function Oa({
  item: e,
  onPress: n,
  more: a,
  moreHref: r,
  categorized: s
}) {
  const { pressProps: i } = ee({ disabled: e.disabled }), o = a ? r ? d("qa.all_categories_count", { count: a.count }) : d("qa.all_operations_count", { label: d("qa.all_operations"), count: a.count }) : e.fullLabel ?? e.label, l = [
    "mds-quick-actions-tile",
    e.featured ? "mds-quick-actions-tile--featured" : "",
    e.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), u = /* @__PURE__ */ m(J, { children: [
    e.icon ? /* @__PURE__ */ t(
      "span",
      {
        className: ["mds-quick-actions-tile-icon", s ? "mds-mark-circle" : ""].filter(Boolean).join(" "),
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
      className: l,
      "aria-label": o,
      children: u
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": o,
      disabled: e.disabled,
      ...i,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: u
    }
  );
}
function zu(e) {
  const n = e.querySelectorAll(".mds-quick-actions-tile-label");
  let a = 0;
  return n.forEach((r) => {
    const s = r.parentElement;
    if (!s) return;
    const i = r.cloneNode(!0);
    i.style.setProperty("position", "absolute"), i.style.setProperty("visibility", "hidden"), i.style.setProperty("white-space", "nowrap"), i.style.setProperty("-webkit-line-clamp", "unset"), i.style.setProperty("line-clamp", "unset"), i.style.setProperty("width", "auto"), i.style.setProperty("max-width", "none"), i.style.setProperty("overflow", "visible"), s.appendChild(i);
    const o = i.getBoundingClientRect().width;
    i.remove(), o > a && (a = o);
  }), a;
}
function Wu(e) {
  const { container: n, perRow: a, nTiles: r, gap: s, padInline: i, touchMin: o, widestLabel: l } = e;
  if (r <= 2) return !1;
  const u = (n - (a - 1) * s) / a;
  if (u < o) return !0;
  const p = u - 2 * i;
  return l > 2 * p;
}
function Uu({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: s = 1,
  moreHref: i,
  onPress: o,
  className: l,
  id: u,
  style: p,
  ref: c
}) {
  const h = e.findIndex((C) => C.featured), f = h >= 0 ? [
    e[h],
    ...e.filter((C, B) => B !== h).map((C) => ({ ...C, featured: !1 }))
  ] : e, g = s === 2 ? 8 : a, v = f.length > g, k = v ? g - 1 : f.length, w = v ? f.slice(0, k) : f, [y, b] = R(!1), x = r ?? d("qa.more"), A = $(null), M = v ? w.length + 1 : w.length, H = s === 2 ? Math.max(1, Math.ceil(M / 2)) : M, [P, N] = R(!1);
  Ce(() => {
    const C = A.current;
    if (!C || typeof ResizeObserver > "u") return;
    const B = 8, Z = () => {
      const L = C.querySelector(".mds-quick-actions-grid-track"), I = C.querySelector(".mds-quick-actions-tile-label"), U = C.querySelector(".mds-quick-actions-tile");
      if (!L) return;
      const E = L.parentElement?.clientWidth ?? L.clientWidth, D = (ne) => (E - (ne - 1) * B) / ne;
      let X;
      if (M <= 2)
        X = !1;
      else if (s === 2) {
        const ne = getComputedStyle(L), q = U ? getComputedStyle(U) : null, ie = parseFloat(ne.columnGap) || B, pe = parseFloat(ne.getPropertyValue("--mds-size-touch-min")) || 48, ue = q && parseFloat(q.paddingInlineStart) || 4;
        X = Wu({
          container: E,
          perRow: H,
          nTiles: M,
          gap: ie,
          padInline: ue,
          touchMin: pe,
          widestLabel: zu(C)
        });
      } else {
        const q = 4.5 * parseFloat(getComputedStyle(I ?? L).fontSize);
        X = D(M) < q;
      }
      N(X);
    }, T = new ResizeObserver(Z);
    T.observe(C);
    const V = C.querySelector(".mds-quick-actions-grid-track");
    return V && T.observe(V), window.addEventListener("resize", Z), Z(), () => {
      T.disconnect(), window.removeEventListener("resize", Z);
    };
  }, [w.length, v, s, H, M]);
  const S = P ? 2 : s === 2 ? H : w.length + (v ? 1 : 0);
  return /* @__PURE__ */ m(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (C) => {
        A.current = C, typeof c == "function" ? c(C) : c && typeof c == "object" && (c.current = C);
      },
      id: u,
      style: p,
      className: [
        "mds-quick-actions-grid",
        s === 2 ? "mds-quick-actions-grid--rows-2" : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ m(
          "div",
          {
            className: "mds-quick-actions-grid-track",
            role: "group",
            "aria-label": n,
            style: { gridTemplateColumns: `repeat(${S}, minmax(0, 1fr))` },
            children: [
              w.map((C) => /* @__PURE__ */ t(Oa, { item: C, onPress: o, categorized: s === 2 }, C.value)),
              v ? /* @__PURE__ */ t(
                Oa,
                {
                  item: { value: "__more", label: x, icon: null },
                  more: { count: f.length, label: x },
                  moreHref: i,
                  categorized: s === 2,
                  onPress: () => b(!0)
                }
              ) : null
            ]
          }
        ),
        y && !i ? /* @__PURE__ */ t(je, { label: d("qa.all_operations"), size: "auto", onDismiss: () => b(!1), children: /* @__PURE__ */ t(Xu, { items: f, layout: "list", label: n, onPress: o }) }) : null
      ]
    }
  );
}
function Yu({
  items: e,
  groupName: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o
}) {
  const l = e.findIndex((p) => p.featured), u = l >= 0 ? [
    e[l],
    ...e.filter((p, c) => c !== l).map((p) => ({ ...p, featured: !1 }))
  ] : e;
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      id: s,
      style: i,
      ref: o,
      className: ["mds-quick-actions-drawer", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-quick-actions-drawer-scroller",
          onFocusCapture: (p) => {
            const c = p.target;
            c instanceof HTMLElement && typeof c.scrollIntoView == "function" && c.scrollIntoView({ inline: "nearest", block: "nearest" });
          },
          children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-drawer-track", role: "list", "aria-label": n, children: u.map((p) => /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ t(Oa, { item: p, onPress: a }) }, p.value)) })
        }
      )
    }
  );
}
function Gu({ item: e, onPress: n }) {
  const { pressProps: a } = ee({ disabled: e.disabled });
  return /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ m(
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
function Xu({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: s,
  rows: i = 1,
  moreHref: o,
  onPress: l,
  className: u,
  id: p,
  style: c,
  ref: h
}) {
  const f = $(null);
  if (!e || e.length === 0)
    return null;
  const g = a ?? d("s.quick_actions");
  return n === "drawer" ? /* @__PURE__ */ t(
    Yu,
    {
      items: e,
      groupName: g,
      onPress: l,
      className: u,
      id: p,
      style: c,
      ref: h
    }
  ) : n === "grid" ? /* @__PURE__ */ t(
    Uu,
    {
      items: e,
      groupName: g,
      maxVisible: r,
      moreLabel: s,
      rows: i,
      moreHref: o,
      onPress: l,
      className: u,
      id: p,
      style: c,
      ref: h
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: h,
      id: p,
      style: c,
      className: ["mds-quick-actions-list", u].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(qe, { label: g, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": g, children: e.map((v) => /* @__PURE__ */ t(Gu, { item: v, onPress: l }, v.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: h,
      id: p,
      style: c,
      className: ["mds-quick-actions", u].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: f,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": g,
          "aria-orientation": "horizontal",
          onKeyDown: Ou,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((v) => /* @__PURE__ */ t(qu, { item: v, onPress: l }, v.value)) })
        }
      )
    }
  );
}
function Ku({
  item: e,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: s } = ee({ disabled: a });
  return /* @__PURE__ */ m(
    "button",
    {
      "data-ds-check": "choice-grid",
      type: "button",
      role: "radio",
      "aria-checked": n,
      "aria-label": e.label,
      disabled: a,
      ...s,
      onClick: a ? void 0 : () => r?.(e.value),
      className: [
        "mds-choice-cell",
        n ? "mds-choice-cell--selected" : ""
      ].join(" "),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 14, weight: "bold" }) }),
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-label", children: e.label })
      ]
    }
  );
}
function og({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: s = !1,
  error: i,
  className: o,
  id: l,
  style: u,
  ref: p
}) {
  const c = $(null), h = (f) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(f.key)) return;
    const v = Array.from(
      (c.current ?? f.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((b) => !b.disabled);
    if (v.length === 0) return;
    const k = v.indexOf(document.activeElement), w = f.key === "ArrowLeft" || f.key === "ArrowDown" ? 1 : -1;
    v[(k + w + v.length) % v.length]?.focus(), f.preventDefault();
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: p,
      id: l,
      style: u,
      className: ["mds-choice-grid", o].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-choice-grid-label", children: e }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: c,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": e,
            onKeyDown: h,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((f) => /* @__PURE__ */ t(
              Ku,
              {
                item: f,
                selected: a === f.value,
                disabled: s || f.disabled === !0,
                onSelect: r
              },
              f.value
            )) })
          }
        ),
        i ? /* @__PURE__ */ m("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null
      ]
    }
  );
}
function Qu(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function si(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    if (/[\u064B-\u0650\u0670]/.test(o)) continue;
    const l = o.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const u of l)
      r += u, a.push(i);
  }
  const s = r.indexOf(Qu(n));
  return s >= 0 ? a[s] ?? -1 : -1;
}
function Ju({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: s
}) {
  const i = si(e.value, n);
  let o = e.value;
  return i > 0 ? o = /* @__PURE__ */ m(J, { children: [
    /* @__PURE__ */ t("span", { children: e.value.slice(0, i) }),
    /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value.slice(i) })
  ] }) : i === 0 && (o = /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value })), /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (l) => l.preventDefault(),
      onMouseEnter: s,
      onClick: r,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-name-field-row-value mds-type-body", children: o }),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-name-field-row-caption", children: e.caption }) : null
      ]
    }
  );
}
const eh = 5;
function lg({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: s,
  suggestions: i = [],
  onSelect: o,
  className: l,
  id: u,
  style: p,
  ref: c
}) {
  const h = dt(), f = $(null), [g, v] = R(!1), [k, w] = R(0), [y, b] = R(!1), x = g && !s && !r && !y, M = (n ? i.filter((S) => si(S.value, n) >= 0) : i).slice(0, eh), H = x && M.length > 0, P = (S) => {
    a(S.value), o?.(S.value), b(!0), f.current?.focus();
  }, N = (S) => {
    H && (S.key === "ArrowDown" || S.key === "ArrowLeft" ? (w((C) => (C + 1) % M.length), S.preventDefault()) : S.key === "ArrowUp" || S.key === "ArrowRight" ? (w((C) => (C - 1 + M.length) % M.length), S.preventDefault()) : S.key === "Enter" && (P(M[k] ?? M[0]), S.preventDefault()));
  };
  return /* @__PURE__ */ m(
    "div",
    {
      "data-ds-check": "name-field",
      ref: c,
      id: u,
      style: p,
      className: [
        "mds-name-field",
        s ? "mds-name-field--error" : "",
        l ?? ""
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
            "aria-invalid": s ? !0 : void 0,
            onChange: (S) => {
              a(S.target.value), w(0), b(!1);
            },
            onFocus: () => v(!0),
            onBlur: () => v(!1),
            onKeyDown: N
          }
        ),
        s ? /* @__PURE__ */ m("div", { className: "mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        H ? /* @__PURE__ */ m("div", { className: "mds-name-field-list", id: h, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: d("sr.suggestions", { n: M.length }) }),
          M.map((S, C) => /* @__PURE__ */ t(
            Ju,
            {
              suggestion: S,
              query: n,
              active: C === k,
              onPick: () => P(S),
              onHover: () => w(C)
            },
            S.value
          ))
        ] }) : null
      ]
    }
  );
}
function ds(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, s] = n, i = Number.parseInt(a, 10), o = Number.parseInt(r, 10), l = Number.parseInt(s, 10);
  if (!(!Number.isFinite(i) || !Number.isFinite(o) || !Number.isFinite(l)))
    return { year: i, month: o, day: l };
}
function dg({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: s = !1,
  error: i,
  className: o,
  id: l,
  style: u,
  ref: p
}) {
  const [c, h] = R(!1), f = $(null), { phase: g, clipStyle: v, holding: k } = ea({ open: c, containerRef: f }), w = (N) => {
    f.current = N, typeof p == "function" ? p(N) : p && (p.current = N);
  };
  if (r)
    return null;
  const y = e === n, b = ds(e), x = y ? d("t.date_today") : d("t.date_value", { date: b ? Ee(b) : e }), A = b ? Ee(b) : e, M = (() => {
    const N = ds(n);
    return N ? Ee(N) : n;
  })(), H = b ? d(`sr.month.${b.month}`) : "", P = b ? `${b.day} ${H} ${b.year}` : e;
  return /* @__PURE__ */ m(
    "div",
    {
      "data-ds-check": "date-line",
      ref: w,
      id: l,
      style: { ...u, ...v },
      "data-ds-expand": g,
      className: [
        "mds-date-line",
        i ? "mds-date-line--error" : "",
        o ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", s ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": c,
            "aria-label": [x, P].filter(Boolean).join(d("sr.listSeparator")),
            disabled: s,
            onClick: () => !s && h((N) => !N),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(un, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: fe({ text: x }) }),
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-date-line-chevron",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(kt, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        i ? /* @__PURE__ */ m("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        c || k ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          Rs,
          {
            mode: "single",
            month: b ? `${String(b.month).padStart(2, "0")}/${b.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: A,
            max: M,
            onChange: (N) => {
              typeof N == "string" && (a?.(N), h(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function $n(e) {
  e.stopPropagation();
}
function cg({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: s,
  onEdit: i,
  locked: o = !1,
  onLockedPress: l,
  error: u,
  className: p,
  id: c,
  style: h,
  ref: f
}) {
  const { pressProps: g } = ee({
    disabled: o ? !l : !i,
    onPress: o ? l : i
  }), v = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ m(
    "div",
    {
      "data-ds-check": "line-item-row",
      "data-ds-row": "",
      ref: f,
      id: c,
      style: h,
      className: [
        "mds-line-item-row",
        o ? "mds-line-item-row--locked" : "",
        p ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ m("div", { className: "mds-line-item-row-main", ...g, children: [
          /* @__PURE__ */ m("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !o && i ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: $n, onClick: $n, children: /* @__PURE__ */ t(
              $e,
              {
                label: [d("manage.aEdit"), e].filter(Boolean).join(d("sr.listSeparator")),
                onPress: i,
                density: "large",
                children: /* @__PURE__ */ t(po, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ m("div", { className: "mds-line-item-row-line2", children: [
            o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${d("lineItem.quantity")} ${v}`, d("sr.read_only")].filter(Boolean).join(d("sr.listSeparator")) }) : /* @__PURE__ */ m("span", { className: "mds-line-item-row-editor", onPointerDown: $n, onClick: $n, children: [
              /* @__PURE__ */ t(
                Ts,
                {
                  label: d("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            s && !o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-caption", children: s }) : null
          ] })
        ] }),
        u ? /* @__PURE__ */ m("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: u })
        ] }) : null
      ]
    }
  );
}
function mg({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: s = null,
  resultLabel: i,
  onChoose: o,
  onReopen: l,
  saveState: u = "idle",
  className: p,
  id: c,
  style: h,
  ref: f
}) {
  const { pressProps: g } = ee({}), v = s !== null, k = u === "sending", w = $(null), { phase: y, clipStyle: b, holding: x } = ea({
    open: !v,
    containerRef: w,
    clipRadiusVar: "--mds-radius-lg"
  }), A = !v || x;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: c,
      style: h,
      className: ["mds-review-card", p ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: w,
          "data-ds-expand": y,
          style: b,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: v && !x ? /* @__PURE__ */ m(
            "div",
            {
              className: [
                "mds-review-card-collapsed",
                l ? "mds-review-card-collapsed--pressable" : ""
              ].join(" "),
              role: l ? "button" : void 0,
              "aria-label": [e, i].filter(Boolean).join(d("sr.listSeparator")),
              "aria-disabled": !l || void 0,
              ...l ? g : {},
              onClick: l,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-label", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-result", children: i }),
                /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [e, i].filter(Boolean).join(d("sr.listSeparator")) })
              ]
            }
          ) : A ? /* @__PURE__ */ m(J, { children: [
            /* @__PURE__ */ m("div", { className: "mds-review-card-header", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t("span", { className: "mds-review-card-title", children: e }),
              a ? (
                /* البند 191: the meaning's color passes to Money — لك green
                   (in) and عليك / payment schedules petrol (out); omitted
                   keeps the ordinary number (the orders' price, §2.5). */
                /* @__PURE__ */ t(Ne, { value: a.value, direction: a.direction, className: "mds-review-card-amount" })
              ) : null
            ] }),
            n ? /* @__PURE__ */ t("div", { className: "mds-review-card-caption", "data-ds-expand-content": "", children: n }) : null,
            /* @__PURE__ */ t("div", { className: "mds-review-card-buttons", role: "group", "data-ds-expand-content": "", children: r.map((M) => {
              const H = k && M.value === s;
              return /* @__PURE__ */ t(
                Be,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: H || void 0,
                  disabled: k || void 0,
                  onPress: k ? void 0 : () => o?.(M.value),
                  children: M.label
                },
                M.value
              );
            }) }),
            u === "failed" ? /* @__PURE__ */ m("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: d("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const th = He.presence["enter-delay"] + He.presence.enter, nh = He.presence.leave;
function ug(e, n) {
  const [a, r] = R(null), [s, i] = R(/* @__PURE__ */ new Map()), o = Xe(() => e.map((A) => A.id), [e]);
  if (!(a !== null && a.ids.length === o.length && a.ids.every((A, M) => A === o[M]))) {
    const A = a?.index ?? /* @__PURE__ */ new Map(), M = a ? o.filter((N) => !a.ids.includes(N)) : [], H = a ? a.ids.filter((N) => !o.includes(N)) : [], P = new Map(s);
    for (const N of M)
      P.set(N, { state: "entering", index: o.indexOf(N) });
    for (const N of H)
      P.set(N, {
        state: "leaving",
        index: A.get(N) ?? 0,
        item: a?.items.get(N)
      });
    i(P), r({
      ids: [...o],
      items: new Map(e.map((N) => [N.id, N])),
      index: new Map(o.map((N, S) => [N, S]))
    });
  }
  const u = $(n?.onLeaveEnd), p = $(s);
  K(() => {
    u.current = n?.onLeaveEnd, p.current = s;
  });
  const c = $(/* @__PURE__ */ new Set()), h = he((A) => {
    if (c.current.has(A)) return;
    c.current.add(A);
    const M = p.current.get(A)?.index ?? 0;
    u.current?.(A, M);
  }, []), f = he(
    (A) => {
      const M = p.current.get(A)?.state === "leaving";
      i((H) => {
        const P = H.get(A);
        if (!P) return H;
        const N = new Map(H);
        return P.state === "leaving" ? N.delete(A) : N.set(A, { ...P, state: "present" }), N;
      }), M && h(A);
    },
    [h]
  ), g = Xe(() => [...s].filter(([, A]) => A.state === "leaving").map(([A]) => A), [s]), v = Xe(() => [...s].filter(([, A]) => A.state === "entering").map(([A]) => A), [s]), k = `${g.join(",")}|${v.join(",")}`;
  K(() => {
    if (!g.length && !v.length) return;
    const A = window.setTimeout(() => {
      const M = g.filter((H) => !c.current.has(H));
      i((H) => {
        const P = new Map(H);
        return g.forEach((N) => P.delete(N)), v.forEach((N) => {
          const S = P.get(N);
          S && S.state === "entering" && P.set(N, { ...S, state: "present" });
        }), P;
      }), M.forEach((H) => h(H));
    }, Math.max(nh, th) + 60);
    return () => window.clearTimeout(A);
  }, [k]);
  const w = Xe(() => {
    const A = /* @__PURE__ */ new Map();
    for (const [N, S] of s)
      S.state === "leaving" && !o.includes(N) && S.item !== void 0 && A.set(N, S.item);
    const M = [];
    e.forEach((N, S) => M.push({ id: N.id, item: N, pos: S, leaving: !1 })), A.forEach((N, S) => M.push({ id: S, item: N, pos: s.get(S)?.index ?? 0, leaving: !0 })), M.sort((N, S) => N.pos - S.pos || (N.leaving ? -1 : 1) - (S.leaving ? -1 : 1));
    const H = [], P = /* @__PURE__ */ new Set();
    for (const N of M)
      P.has(N.id) || N.leaving && o.includes(N.id) || (H.push(N.item), P.add(N.id));
    return H;
  }, [e, s, o]), y = he(
    (A) => {
      const M = s.get(A);
      return M && (M.state === "entering" || M.state === "leaving") ? M.state : o.includes(A) ? "present" : void 0;
    },
    [s, o]
  ), b = g.length, x = v.length;
  return { held: w, presenceOf: y, onPresenceEnd: f, leavingCount: b, enteringCount: x };
}
const ah = 1e3;
function hg(e) {
  const n = $(null), a = $({
    pairs: /* @__PURE__ */ new Map(),
    lastDown: null,
    armed: !1
  });
  return K(() => {
    if (!e) return;
    const r = n.current;
    if (!r) return;
    const { pairs: s } = a.current, i = (u) => {
      a.current.armed = !0, s.set(u.pointerId, u.target), s.size > 32 && s.clear(), a.current.lastDown = { el: u.target, at: performance.now() };
    }, o = () => {
      a.current.armed = !0;
    }, l = (u) => {
      if (!a.current.armed) return;
      const p = u.pointerId;
      if (p !== void 0) {
        const c = s.get(p) ?? null;
        if (c && r.contains(c)) return;
      } else {
        const { lastDown: c } = a.current;
        if (c && performance.now() - c.at < ah && c.el && r.contains(c.el))
          return;
      }
      u.preventDefault(), u.stopPropagation();
    };
    return r.addEventListener("pointerdown", i, !0), r.addEventListener("mousedown", o, !0), r.addEventListener("click", l, !0), () => {
      r.removeEventListener("pointerdown", i, !0), r.removeEventListener("mousedown", o, !0), r.removeEventListener("click", l, !0);
    };
  }, [e]), n;
}
function rh({ distanceLeft: e, distanceFull: n, velocityPxMs: a, baseMs: r }) {
  const s = Math.abs(a), { "release-min": i, "release-max": o, "velocity-floor": l, "release-slope": u } = He.gesture;
  if (s >= l && e > 0) {
    const c = Math.round(u * e / s);
    return Math.min(o, Math.max(i, c));
  }
  if (n <= 0) return Math.max(i, Math.round(r));
  const p = Math.round(r * Math.min(1, Math.max(0, e / n)));
  return Math.max(i, p);
}
const it = 96, Ma = () => typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), qa = He.gesture["overdrag-max"], cs = it + qa;
function pg({ onAction: e, openId: n, setOpenId: a, id: r, disabled: s = !1 }) {
  const [i, o] = R(0), [l, u] = R(!1), [p, c] = R(null), h = $(null), f = $("none"), g = $(null), v = $(0), k = n === r, w = l ? i : k ? it : 0, y = he((S) => {
    const C = Math.abs(S - w), B = Math.max(v.current, He.gesture["velocity-floor"]), Z = rh({
      distanceLeft: Math.max(C, 1),
      distanceFull: cs,
      velocityPxMs: B,
      baseMs: He.duration.sm
    });
    c({ to: S, dur: Z }), o(S), window.setTimeout(() => {
      c(null), a(S >= it ? r : null);
    }, Math.max(Z, 60) + 20);
  }, [w, a, r]), b = he((S) => {
    if (s) return;
    const C = S.currentTarget.getBoundingClientRect(), B = C.width > 0 && S.clientX <= C.right && S.clientX >= C.left, Z = C.right - S.clientX;
    if (!k && B && Z <= He.gesture["back-edge"]) return;
    const T = Ma();
    h.current = { x: S.clientX, y: S.clientY, t: T }, f.current = "none", v.current = 0, g.current = { x: S.clientX, t: T };
  }, [s, k]), x = he((S) => {
    const C = h.current;
    if (!C || s) return;
    const B = S.clientX - C.x, Z = S.clientY - C.y;
    if (f.current === "none") {
      if ((Math.abs(B) >= He.swipe.slop || Math.abs(Z) >= He.swipe.slop) && (f.current = Math.abs(B) >= He.swipe["axis-ratio"] * Math.abs(Z) ? "horizontal" : "vertical", f.current === "horizontal")) {
        u(!0);
        try {
          S.currentTarget.setPointerCapture(S.pointerId);
        } catch {
        }
      }
      if (f.current !== "horizontal") return;
    }
    if (f.current !== "horizontal") return;
    if (g.current) {
      const I = Math.max(Ma() - g.current.t, 1);
      v.current = Math.abs(S.clientX - g.current.x) / I;
    }
    g.current = { x: S.clientX, t: Ma() };
    const T = Math.max(0, Math.min(B, it)), V = B > it ? Math.min((B - it) * He.gesture["overdrag-factor"], qa) : 0, L = B < 0 ? Math.max(B * He.gesture["overdrag-factor"], -qa) : 0;
    o(Math.max(0, Math.min(T + V + L + (k ? it - B * 0 : 0), cs)));
  }, [s, k]), A = he(() => {
    const S = h.current;
    if (h.current = null, !S || f.current !== "horizontal") {
      u(!1), o(k ? it : 0);
      return;
    }
    u(!1);
    const C = i >= it * He.swipe["open-ratio"] || v.current >= He.swipe.velocity;
    y(C ? it : 0);
  }, [i, k, y]), M = he(() => A(), [A]), H = he(() => {
    h.current = null, u(!1), o(k ? it : 0);
  }, [k]), P = he(() => {
    a(null), e();
  }, [e, a]), N = he(
    (S) => {
      if (k) {
        y(0);
        return;
      }
      S();
    },
    [k, y]
  );
  return {
    translateX: w,
    actionOpacity: Math.min(Math.max(w / it, 0), 1),
    open: k,
    dragging: l,
    onPointerDown: b,
    onPointerMove: x,
    onPointerUp: M,
    onPointerCancel: H,
    actionPress: P,
    rowPress: N,
    settle: p
  };
}
function fg(e) {
  if (e)
    return { transition: `transform ${e.dur}ms var(--ds-motion-ease-micro, ease)` };
}
export {
  bt as ActionBar,
  $2 as ActionBarStates,
  gf as ActivityLog,
  bf as ActivityLogStates,
  bp as AddIcon,
  E8 as AgendaList,
  V8 as AgendaListStates,
  Ps as AmountField,
  N2 as AmountFieldStates,
  Hs as AmountKeypad,
  A2 as AmountKeypadStates,
  En as AmountVisibilityProvider,
  fr as AmountVisibilityToggle,
  p2 as AmountVisibilityToggleStates,
  Oi as AmountsHiddenIcon,
  Fi as AmountsShownIcon,
  Wh as AppointmentIcon,
  Dh as ArrowDownLeftIcon,
  Fh as ArrowUpRightIcon,
  ru as AskAboutThis,
  S6 as AskAboutThisStates,
  k6 as AskAnswer,
  v6 as AskAnswerStates,
  Qf as AskButton,
  Jf as AskButtonStates,
  x6 as AskComputedResult,
  y6 as AskComputedResultStates,
  tu as AskContextChip,
  u6 as AskContextChipStates,
  C6 as AskDraftCard,
  P6 as AskDraftCardStates,
  A6 as AskLimit,
  M6 as AskLimitStates,
  w6 as AskNavResult,
  N6 as AskNavResultStates,
  p6 as AskPanel,
  f6 as AskPanelStates,
  H6 as AskReplies,
  B6 as AskRepliesStates,
  mn as AskSymbolIcon,
  nu as AskThinking,
  h6 as AskThinkingStates,
  g6 as AskUserMessage,
  b6 as AskUserMessageStates,
  vp as AvailabilityIcon,
  zt as BackIcon,
  el as BackspaceIcon,
  tg as BalanceRow,
  ng as BalanceRowStates,
  id as BecomesIcon,
  mf as BeforeAfter,
  uf as BeforeAfterStates,
  Be as Button,
  P2 as ButtonStates,
  un as CalendarIcon,
  e2 as CalendarPlusIcon,
  Qa as CameraIcon,
  o2 as CarIcon,
  $h as CatAdsIcon,
  Zh as CatEquipmentIcon,
  Bh as CatGasIcon,
  Ph as CatMaterialsIcon,
  Rh as CatOtherIcon,
  Th as CatRentIcon,
  jh as CatToolsIcon,
  Lh as CatTransportIcon,
  Hh as CatUtilitiesIcon,
  zp as CategoryBusinessIcon,
  jp as CategoryCleaningIcon,
  Lp as CategoryConstructionIcon,
  qp as CategoryContractingIcon,
  Zp as CategoryCosmeticsIcon,
  Pp as CategoryFoodIcon,
  Vp as CategoryIndustrialIcon,
  _p as CategoryMaintenanceIcon,
  Wp as CategoryOtherIcon,
  Cp as CategoryPackagingIcon,
  $p as CategoryPrintingIcon,
  Hp as CategoryProduceIcon,
  Ep as CategoryRestaurantIcon,
  Dp as CategorySalonIcon,
  Ip as CategoryStoreIcon,
  Fp as CategoryTechIcon,
  Bp as CategoryTextilesIcon,
  Rp as CategoryToolsIcon,
  Op as CategoryTransportIcon,
  Tp as CategoryWoodIcon,
  O6 as ChartBalance,
  $6 as ChartBars,
  j6 as ChartBarsStates,
  T6 as ChartCard,
  L6 as ChartCardStates,
  F6 as ChartCompare,
  _6 as ChartCompareStates,
  wl as ChartIcon,
  E6 as ChartLine,
  V6 as ChartLineStates,
  q6 as ChartQuad,
  Z6 as ChartRanked,
  R6 as ChartRankedStates,
  z6 as ChartRing,
  I6 as ChartStacked,
  D6 as ChartStackedStates,
  W6 as ChartTanks,
  f2 as Checkbox,
  g2 as CheckboxStates,
  og as ChoiceGrid,
  Tt as ClearIcon,
  Qn as ClockIcon,
  Ut as CloseIcon,
  aa as ConfirmSheet,
  Q2 as ConfirmSheetStates,
  qm as ContactBar,
  O8 as ContactBarStates,
  r8 as ContextBar,
  s8 as ContextBarStates,
  ur as CopyIcon,
  Kn as DangerIcon,
  hf as DataTable,
  pf as DataTableStates,
  dg as DateLine,
  R2 as DatePicker,
  E2 as DatePickerStates,
  V2 as DateQuickChips,
  I2 as DateQuickChipsStates,
  Z8 as DayTimeline,
  R8 as DayTimelineStates,
  C8 as DebtCard,
  P8 as DebtCardStates,
  zo as DebtIcon,
  H8 as DebtSummary,
  B8 as DebtSummaryStates,
  i6 as DecisionCard,
  o6 as DecisionCardStates,
  xp as DeliveryIcon,
  Ih as DeltaDownIcon,
  Vh as DeltaUpIcon,
  uh as DensityProvider,
  g1 as Disclosure,
  ff as DisclosureStates,
  Co as DraftIcon,
  l6 as DriverApprovalCard,
  d6 as DriverApprovalCardStates,
  q8 as DriverApprovalStatus,
  z8 as DriverApprovalStatusStates,
  X6 as DriverCard,
  cp as DriverIcon,
  _2 as DurationPicker,
  O2 as DurationPickerStates,
  po as EditIcon,
  ar as EmptyState,
  q2 as EmptyStateStates,
  jo as EntityApprovedIcon,
  Oe as EntityMark,
  z2 as EntityMarkStates,
  Ro as EntityPendingIcon,
  A1 as ErrorState,
  wf as ErrorStatesStates,
  kt as ExpandIcon,
  Zl as FavoriteIcon,
  At as FieldErrorIcon,
  ep as FileIcon,
  Ws as FilterChips,
  If as FilterChipsStates,
  ad as FiltersIcon,
  lt as ForwardIcon,
  Do as FundBankIcon,
  A8 as FundCard,
  M8 as FundCardStates,
  ys as FundCashIcon,
  X2 as FundPicker,
  K2 as FundPickerStates,
  _o as FundWalletIcon,
  Y8 as Gallery,
  G8 as GalleryStates,
  zs as GoogleSignInSlot,
  Sf as GoogleSignInSlotStates,
  Tf as GuestShell,
  Lf as GuestShellStates,
  r2 as HandArrowDownIcon,
  s2 as HandArrowUpIcon,
  ip as HelpIcon,
  Of as HeroSurface,
  qf as HeroSurfaceStates,
  Ja as HistoryIcon,
  $e as IconButton,
  C2 as IconButtonStates,
  l2 as IdCardIcon,
  xs as InfoIcon,
  qs as InlineBanner,
  yf as InlineBannerStates,
  ag as InsightCard,
  rg as InsightCardStates,
  Jp as InsightsIcon,
  Np as InstallIcon,
  fe as IsolatedText,
  qh as JobFailedIcon,
  d2 as KeyIcon,
  u1 as KeyValueList,
  cf as KeyValueListStates,
  bc as KeyboardIcon,
  wi as LONG_PRESS_MS,
  hh as LayersProvider,
  J6 as LedgerRow,
  eg as LedgerRowStates,
  cg as LineItemRow,
  Hl as LinkIcon,
  vf as LinkedObjects,
  xf as LinkedObjectsStates,
  W8 as ListingCard,
  U8 as ListingCardStates,
  Fd as ListingDraftIcon,
  Jd as ListingHiddenIcon,
  Od as ListingInReviewIcon,
  Kd as ListingNeedsAvailabilityIcon,
  zd as ListingNeedsEditsIcon,
  ac as ListingPausedAdminIcon,
  tc as ListingPausedIcon,
  Gd as ListingPublishedIcon,
  Ud as ListingRejectedIcon,
  n6 as ListingStatusBadge,
  a6 as ListingStatusBadgeStates,
  up as ListingsIcon,
  Cf as LockedDetails,
  Pf as LockedDetailsStates,
  Vn as LockedIcon,
  Mp as MadeInJordanIcon,
  Qh as MapPinIcon,
  dp as MenuIcon,
  Y1 as Metric,
  Yf as MetricSmall,
  Gf as MetricSmallStates,
  Uf as MetricStates,
  ws as MicIcon,
  b8 as MicroLogo,
  k8 as MicroLogoTip,
  v8 as MicroLogoWrite,
  kp as MinOrderIcon,
  al as MinusIcon,
  Ne as Money,
  As as MoneyBetweenIcon,
  Yt as MoneyInIcon,
  Gt as MoneyOutIcon,
  mp as MoneyReviewIcon,
  h2 as MoneyStates,
  Rs as MonthGrid,
  T2 as MonthGridStates,
  Vs as MonthSheet,
  Ka as MoreIcon,
  Xh as MovementInIcon,
  Kh as MovementOutIcon,
  x8 as MovementRow,
  y8 as MovementRowStates,
  M2 as MovementTypeControl,
  S2 as MovementTypeControlStates,
  lg as NameField,
  wh as NavDeliveryIcon,
  xh as NavFinanceIcon,
  Nh as NavMarketIcon,
  yh as NavOrdersIcon,
  vh as NavTodayIcon,
  K6 as NextActionCard,
  Tl as NoteIcon,
  Hf as NotificationCenter,
  Bf as NotificationCenterStates,
  e8 as NotificationsButton,
  t8 as NotificationsButtonStates,
  Ha as NotificationsIcon,
  zf as ObjectCard,
  Wf as ObjectCardStates,
  wt as ObjectRow,
  W2 as ObjectRowStates,
  Af as ObjectSheet,
  Mf as ObjectSheetStates,
  vs as OfflineIcon,
  Mh as OpCollectPayIcon,
  Sh as OpExpenseIcon,
  Ch as OpOwnerIcon,
  Ah as OpSaleIcon,
  i2 as OpenOutIcon,
  T8 as OrderCard,
  L8 as OrderCardStates,
  zh as OrderIcon,
  U6 as OrderRow,
  Y6 as OrderRowStates,
  th as PRESENCE_ENTER_TOTAL,
  nh as PRESENCE_LEAVE_MS,
  d8 as PageHeader,
  c8 as PageHeaderStates,
  Y2 as PartyPicker,
  G2 as PartyPickerStates,
  np as PauseIcon,
  a2 as PaymentDatesIcon,
  wp as PaymentIcon,
  Rm as PaymentProgress,
  S8 as PaymentProgressStates,
  u0 as PeriodSwitcher,
  Z2 as PeriodSwitcherStates,
  M1 as PermissionNotice,
  Nf as PermissionNoticeStates,
  fl as PhoneIcon,
  Vf as PhotoCrop,
  ef as PhotoUploader,
  tf as PhotoUploaderStates,
  In as PlusIcon,
  lf as PriceTierBuilder,
  df as PriceTierBuilderStates,
  Uh as PriceTierIcon,
  X8 as PriceTierTable,
  K8 as PriceTierTableStates,
  hp as ProfileIcon,
  Ql as ProhibitIcon,
  n8 as ProjectSwitcher,
  a8 as ProjectSwitcherStates,
  Ts as QuantityStepper,
  B2 as QuantityStepperStates,
  Xu as QuickActions,
  Oh as QuoteIcon,
  u2 as RTL_FLIP_ICONS,
  b2 as Radio,
  k2 as RadioStates,
  Ba as RatingIcon,
  G6 as RatingStars,
  Ns as RecordingDoneIcon,
  Gh as ReportIcon,
  c6 as ReportItem,
  m6 as ReportItemStates,
  e6 as ReportSheet,
  t6 as ReportSheetStates,
  Xa as RetryIcon,
  mg as ReviewCard,
  Yh as ReviewIcon,
  r6 as ReviewQueueItem,
  s6 as ReviewQueueItemStates,
  Il as RouteIcon,
  $u as RouteLine,
  Zf as STEPLIST_STATE_ITEMS,
  gp as SafetyIcon,
  hr as SaveIcon,
  m8 as SaveState,
  u8 as SaveStateStates,
  Cs as SearchField,
  y2 as SearchFieldStates,
  bs as SearchIcon,
  Os as Section,
  kf as SectionStates,
  nr as SegmentedControl,
  j2 as SegmentedControlStates,
  We as SelectedIcon,
  mr as SendIcon,
  yp as ServiceAreaIcon,
  sp as SettingsAccountIcon,
  rp as SettingsAppIcon,
  ap as SettingsProjectIcon,
  pp as ShareIcon,
  je as Sheet,
  H2 as SheetStates,
  Xf as SidePanel,
  Kf as SidePanelStates,
  op as SignOutIcon,
  re as Skeleton,
  U2 as SkeletonStates,
  af as SlideToConfirm,
  rf as SlideToConfirmStates,
  tp as SlidersIcon,
  I8 as SlotPicker,
  D8 as SlotPickerStates,
  fp as SortIcon,
  Ef as StartArt,
  Rf as StartCard,
  sg as Statement,
  ig as StatementStates,
  Le as StatusBadge,
  J2 as StatusBadgeStates,
  Eh as StatusScheduledIcon,
  F8 as StatusTrack,
  _8 as StatusTrackStates,
  $f as StepList,
  jf as StepListStates,
  dl as StopIcon,
  Q6 as SuggestionWell,
  Q8 as SupplierHeader,
  J8 as SupplierHeaderStates,
  qe as Surface,
  sf as SurfaceStates,
  fp as SwapFundsIcon,
  o8 as TabBar,
  l8 as TabBarStates,
  i8 as TabBarTab,
  Jh as TableIcon,
  mp as TasksIcon,
  ta as TextArea,
  w2 as TextAreaStates,
  ua as TextField,
  of as TextFieldStates,
  Ff as Tile,
  _f as TileStates,
  D2 as TimePicker,
  F2 as TimePickerStates,
  h8 as Toast,
  p8 as ToastStates,
  v2 as Toggle,
  x2 as ToggleStates,
  Ga as ToneDoneIcon,
  No as ToneInfoIcon,
  Mo as ToneNeutralIcon,
  cn as ToneProblemIcon,
  ks as ToneWaitingIcon,
  Xp as ToolHourIcon,
  Qp as ToolIdeaIcon,
  Yp as ToolPricingIcon,
  f8 as ToolRow,
  g8 as ToolRowStates,
  Kp as ToolShareIcon,
  Gp as ToolTargetIcon,
  Up as ToolsIcon,
  _h as TransferIcon,
  w8 as TransferRow,
  N8 as TransferRowStates,
  ml as TrashIcon,
  Ap as UsedIcon,
  t2 as UserCircleMinusIcon,
  n2 as UserCirclePlusIcon,
  c2 as UserPlusIcon,
  m2 as UserSwitchIcon,
  dd as VerifiedIcon,
  lp as ViewListIcon,
  Sp as ViewsIcon,
  yn as VoiceInput,
  nf as VoiceInputStates,
  $8 as WeekStrip,
  j8 as WeekStripStates,
  rr as Well,
  Df as WellStates,
  bl as WhatsappIcon,
  Al as ZoomInIcon,
  Sl as ZoomOutIcon,
  Iu as ageWords,
  pi as ar,
  hi as arBase,
  Ia as captureMicroLogo,
  Uc as currentPeriod,
  ot as dateKey,
  tr as daysInMonth,
  _e as epochDays,
  mh as formatCount,
  Ee as formatDateParts,
  $a as formatDuration,
  kh as formatManageAge,
  cr as formatManageDate,
  bh as formatManagePeriod,
  Ie as formatMoney,
  js as formatPeriod,
  vi as formatTime12,
  Is as formatTimeValue,
  Bt as fromEpochDays,
  we as getMoneyTexts,
  j as getToken,
  Yc as isSamePeriod,
  gh as manageAgeText,
  Lu as mapsHref,
  Wc as monthEndOf,
  $s as monthStartOf,
  an as normalizeAmount,
  na as normalizePeriod,
  ya as offersCountWord,
  ch as overriddenText,
  lh as overrideTexts,
  ht as parseDateParts,
  Dn as periodEnd,
  qt as pluralAr,
  on as pluralNouns,
  rh as releaseDuration,
  dh as resetTextOverrides,
  Si as splitIsolatedRuns,
  fn as startOfToday,
  oa as stepPeriod,
  fg as swipeTransitionStyle,
  d as t,
  Pn as toInternational,
  Re as tokens,
  ze as useAmountVisibility,
  Ua as useDensity,
  hg as useGhostClickShield,
  L2 as useMonthFold,
  fh as useOpenSheetCount,
  gs as usePendingDelay,
  ug as usePresence,
  ee as usePress,
  ph as useSheetLayer,
  pg as useSwipeAction,
  fs as useVisualViewport,
  Ls as weekStartOf
};
