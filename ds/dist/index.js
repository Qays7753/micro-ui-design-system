import { useMemo as Xe, useContext as Xn, createContext as Ua, useState as j, useRef as B, useCallback as fe, useEffect as Q, useReducer as gi, useId as tt, useLayoutEffect as Se, useImperativeHandle as gs, Children as bs, isValidElement as Kn, Fragment as Ga, useSyncExternalStore as bi } from "react";
import { jsx as t, Fragment as ee, jsxs as d } from "react/jsx-runtime";
import { flushSync as ki } from "react-dom";
const Ee = {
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
    "value-flash-on-anchor": "rgb(255 255 255 / 14%)",
    "art-bell-spark": "#E9B55F",
    "notification-pressed": "rgb(16 23 25 / 5%)"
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
    },
    "notification-notice-line": 21,
    "notification-row-line": 22,
    "notifications-empty-line": 28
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
    "chart-title-gap": 14,
    "notification-actions-gap": 10,
    "notification-banner-padding": 10,
    "notification-divider-start": 74,
    "notification-icon-gap": 6,
    "notification-row-padding": 14,
    "notification-stack-shift": 10,
    "notifications-empty-top": 96,
    "page-search-clear": 58,
    "page-search-padding": 14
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
    float: "0 12px 32px rgb(16 23 25 / 12%)",
    "notification-banner": "0 8px 24px rgb(16 23 25 / 18%)"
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
    topmost: 90,
    "notification-banner": 60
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
    "logo-write-height": 20,
    "notification-arrow": 18,
    "notification-banner-max": 544,
    "notification-count-text": 11,
    "notification-day": 44,
    "notification-due": 24,
    "notification-media-box": 48,
    "notification-result-icon": 18,
    "notification-skeleton-line": 14,
    "notification-stack": 36,
    "notifications-art": 120,
    "page-search-end": 104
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
    "start-art-welcome-cycle": 1e4,
    "notification-returned": 1070,
    "page-search-guest-return": 100,
    "page-search-return": 140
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
function L(e) {
  let n = Ee;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const vi = {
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
}, xi = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, yi = {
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
  /* micro-r5/2-notifications-search (القرار 91 — النسخ أولاً): نصوص
     مكوّنات الإشعارات والبحث الخمسة. مفاتيح الدفعة القديمة التي
     استبدلتها (countBell وtopCard وpageDemo وdueIn وapproveAt
     وemptyOwnerHint) حُذفت مع الخيارات الميتة التي كانت تخدمها،
     وبند 206 (سقف كلمات approveAt) أُغلق بالحذف لا بالصياغة. */
  "notify.yesterday": { kind: "title", text: "أمس" },
  "notify.markAllRead": { kind: "button", text: "اجعل الكل مقروءاً" },
  "notify.emptyPage": { kind: "empty", text: "لا إشعارات بعد" },
  "notifications.arrive": { kind: "button", text: "وصل إشعار" },
  "notify.pageReset": { kind: "button", text: "أعد العينة" },
  "notify.pageApproved": { kind: "sentence", text: "وافقت. تأكد الحجز." },
  "notify.pageAllFine": { kind: "sentence", text: "كل شيء سليم." },
  "notify.reject": { kind: "button", text: "ارفض" },
  "notify.allFine": { kind: "button", text: "كل شيء سليم" },
  "notify.problem": { kind: "button", text: "فيه مشكلة" },
  "notify.empty": { kind: "empty", text: "الإشعارات تظهر هنا." },
  "notify.newItem": { kind: "button", text: "إشعار جديد" },
  "notify.footerLine": { kind: "sentence", text: "تبقى الإشعارات 30 يوماً" },
  "notify.emptyDriver": { kind: "help", text: "هنا تصلك ردود السائقين، وأخبار التوصيل." },
  "notify.noticeDemo": { kind: "button", text: "خبر الشبكة" },
  "notify.replayBanner": { kind: "button", text: "أعد البطاقة" },
  "notify.bannerDemo": { kind: "badge", text: "البطاقة النازلة" },
  "state.waitingYou": { kind: "badge", text: "بانتظارك" },
  "state.decided": { kind: "badge", text: "مستحسم" },
  "state.gone": { kind: "badge", text: "محذوف الهدف" },
  "state.returnedRow": { kind: "badge", text: "راجع إليه" },
  "title.notificationsBell": { kind: "title", text: "جرس الإشعارات" },
  "title.notificationBanner": { kind: "title", text: "بطاقة الإشعار" },
  "title.notificationsPage": { kind: "title", text: "صفحة الإشعارات" },
  "title.notificationRow": { kind: "title", text: "صف الإشعار" },
  "title.pageSearch": { kind: "title", text: "بحث الصفحة" },
  "lab.h.notificationsBell": { kind: "title", text: "جرس العدد" },
  "lab.h.notificationBanner": { kind: "title", text: "البطاقة النازلة" },
  "lab.h.notificationsPage": { kind: "title", text: "صفحة الإشعارات" },
  "lab.h.notificationRow": { kind: "title", text: "صف الإشعار" },
  "lab.h.pageSearch": { kind: "title", text: "مربع بحث الصفحة" },
  "lab.notificationBannerHint": { kind: "help", text: "تبقى خمس ثوانٍ ثم تصعد، وسحبها لأعلى يخفيها." },
  "lab.notificationRowHint": { kind: "help", text: "الاسم عريض والمبلغ يخفى مع الصفحة." },
  "lab.notificationsPageHint": { kind: "help", text: "مجموعات زمنية وبطاقة شبكة وفارغة برسم الجرس." },
  "lab.pageSearchHint": { kind: "help", text: "الحقل دائماً موجود فلوحة المفاتيح تفتح فوراً." },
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
  /* M-08 §2.2.3: عنوان عينة سطر الفلاتر المطبقة في المختبر. */
  "lab.chipsApplied": { kind: "title", text: "المطبقة، تُزال بضغطها" },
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
  /* M-08 §2.2.3: فعل إزالة رقاقة المختار — اسم الوصول لكل رقاقة مطبقة. */
  "filter.remove": { kind: "button", text: "أزل" },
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
}, wi = { ...yi, ...vi };
let Qn = {};
function Bh(e) {
  Qn = { ...e };
}
function Th() {
  Qn = {};
}
function Zh(e) {
  return Qn[e];
}
function m(e, n) {
  let a = Qn[e] ?? wi[e].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const In = {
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
function Ne() {
  return {
    unit: m("money.unit"),
    dinar: m("money.ariaDinar"),
    fils: m("money.ariaFils"),
    and: m("money.ariaAnd"),
    forYou: m("money.forYou"),
    againstYou: m("money.againstYou"),
    hidden: m("money.ariaHidden"),
    missing: m("money.ariaMissing"),
    inWord: m("sr.in"),
    outWord: m("sr.out"),
    transferWord: m("sr.transfer"),
    belowZero: m("money.ariaBelowZero"),
    hiddenGlyph: m("money.hiddenGlyph"),
    missingGlyph: m("money.missing")
  };
}
const Ni = new Intl.PluralRules("ar");
function ln(e, n) {
  switch (Ni.select(e)) {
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
const Ai = "ص", Mi = "م";
function mr(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Si(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Ci(e) {
  const { h: n, m: a } = Si(e), r = n < 12 ? Ai : Mi, s = n % 12 === 0 ? 12 : n % 12;
  return `${mr(s)}:${mr(a)} ${r}`;
}
const dn = "−", cn = 3;
function Pi(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(dn), r = a ? n.slice(1) : n, [s = "0", o = ""] = r.split("."), i = s.replace(/[^0-9]/g, "") || "0", l = (o + "000").slice(0, cn), u = BigInt(i) * 10n ** BigInt(cn) + BigInt(l || "0");
  return { negative: a, fils: u };
}
function ks(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Lh(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(dn), r = n.replace(/[^0-9]/g, "") || "0";
  return `${a ? dn : ""}${ks(r)}`;
}
function Hi(e) {
  const n = 10n ** BigInt(cn), a = e / n, s = `.${(e % n).toString().padStart(cn, "0")}`;
  return { int: ks(a.toString()), frac: s };
}
function Ct(e, n) {
  const a = 10n ** BigInt(cn), r = e / a, s = e % a;
  let o = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (o += ` ${n.and}${s.toString()} ${n.fils}`), o;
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", x = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: x,
      aria: a.hidden
    };
  }
  const { negative: s, fils: o } = Pi(e), i = Hi(o), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", u = n.direction ?? n.flow ?? null, h = l || u ? "" : s ? dn : "", c = `${h}${i.int}${i.frac}`, p = l ? `${l} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let f;
  return l ? f = `${l} ${Ct(o, a)}` : u === "in" ? f = `${a.inWord} ${Ct(o, a)}` : u === "out" ? f = `${a.outWord} ${Ct(o, a)}` : u === "transfer" ? f = `${a.transferWord} ${Ct(o, a)}` : u === "loss" ? f = Ct(o, a) : h === dn ? f = `${a.belowZero}${Ct(o, a)}` : f = Ct(o, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: h,
    int: i.int,
    frac: i.frac,
    unit: a.unit,
    debtWord: l,
    display: p,
    aria: f
  };
}
const vs = Ua({ hidden: !1 });
function mn({ children: e, hidden: n = !1 }) {
  const a = Xe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(vs.Provider, { value: a, children: e });
}
function Oe() {
  const { hidden: e } = Xn(vs);
  return { hidden: e, visible: !e };
}
const xs = Ua({ density: "regular" });
function $h({ children: e, density: n = "regular" }) {
  const a = Xe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(xs.Provider, { value: a, children: e });
}
function Ya() {
  return Xn(xs);
}
const Bi = 500, Ti = 100, Zi = L("motion.press-cancel-px");
function ae(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [s, o] = j(!1), i = B(null), l = B(null), u = B(!1), h = B(-1 / 0), c = fe(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), p = fe(() => {
    c(), i.current = null, u.current = !1, o(!1);
  }, [c]), f = fe(
    (y) => {
      if (!r && !(y.pointerType === "mouse" && y.button !== 0)) {
        if (y.pointerType !== "touch" && typeof y.currentTarget.setPointerCapture == "function")
          try {
            y.currentTarget.setPointerCapture(y.pointerId);
          } catch {
          }
        i.current = { x: y.clientX, y: y.clientY }, u.current = !1, o(!0), a && (l.current = setTimeout(() => {
          u.current = !0, a();
        }, Bi));
      }
    },
    [r, a]
  ), g = fe(
    (y) => {
      if (!s || i.current === null) return;
      const b = y.clientX - i.current.x, k = y.clientY - i.current.y;
      Math.hypot(b, k) > Zi && p();
    },
    [s, p]
  ), x = fe(
    (y) => {
      if (h.current = Date.now(), !s) return;
      const b = u.current;
      p(), !b && !r && n?.();
    },
    [s, r, n, p]
  ), v = fe(
    (y) => {
      h.current = Date.now(), p();
    },
    [p]
  ), N = fe(
    (y) => {
      r || y.detail === 0 && (Date.now() - h.current < Ti || n?.());
    },
    [r, n]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: x,
      onPointerCancel: v,
      onClick: N
    }
  };
}
const Li = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function $i(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(Li)) {
    const s = r.index ?? 0;
    s > a && n.push({ text: e.slice(a, s), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = s + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function ge({ text: e }) {
  const n = $i(e);
  let a = !1;
  for (const r of n)
    if (r.isolated) {
      a = !0;
      break;
    }
  return a ? /* @__PURE__ */ t(ee, { children: n.map(
    (r, s) => r.isolated ? /* @__PURE__ */ t("bdi", { className: "mds-isolated-value", dir: "ltr", children: r.text }, s) : r.text
  ) }) : e;
}
const ji = 3, Ri = 10, Ei = 150, Vi = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Pa(window.visualViewport);
function Pa(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function ys() {
  const [e, n] = j(Vi);
  return Q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Pa(a));
    let s = 0, o = 0, i = 0, l = null, u = null;
    const h = () => {
      const c = Pa(a);
      (!u || c.height !== u.height || c.offsetTop !== u.offsetTop || c.keyboardHeight !== u.keyboardHeight || c.scale !== u.scale) && (u = c, n(c));
      const p = `${c.height}|${c.offsetTop}|${c.keyboardHeight}`;
      o = p === l ? o + 1 : 0, l = p, i += 1;
      const f = window.innerHeight === c.height + c.offsetTop;
      !(c.keyboardHeight > 0 ? o >= Ri : f && o >= ji) && i < Ei && (s = requestAnimationFrame(h));
    };
    return s = requestAnimationFrame(h), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(s), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function ws(e) {
  const [n, a] = j(!1);
  return Q(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), Ee.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const Xa = Ua({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Ii(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function jh({ children: e }) {
  const [n, a] = gi(Ii, []), r = fe((i) => a({ type: "register", id: i }), []), s = fe((i) => a({ type: "unregister", id: i }), []), o = Xe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ t(Xa.Provider, { value: o, children: e });
}
function Rh() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = Xn(Xa), r = tt();
  Se(() => (n(r), () => a(r)), [r, n, a]);
  const s = e.indexOf(r) + 1 || e.length + 1, o = Math.min(s, 2), i = s === e.length;
  return {
    level: o,
    overLimit: s > 2,
    sheetZ: o === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: o === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: i
  };
}
function Eh() {
  const { sheetIds: e } = Xn(Xa);
  return e.length;
}
function Vh(e) {
  return m(e.key, e.vars);
}
const Di = "–";
function Ha(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), s = Number(n[3]);
  if (!(r < 1 || r > 12 || s < 1 || s > 31))
    return { year: a, month: r, day: s };
}
const Ba = (e) => e < 10 ? `0${e}` : String(e);
function ur(e) {
  const n = Ha(e);
  return n ? `${Ba(n.day)}/${Ba(n.month)}/${n.year}` : e;
}
function Ih(e) {
  const n = ur(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${Di} ${ur(e.end ?? e.start)}`;
    case "month": {
      const a = Ha(e.start);
      return a ? `${Ba(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Ha(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function Dh(e) {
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
const Fi = /* @__PURE__ */ d("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function hn({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Fi
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      children: _i[n]
    }
  );
}
const Oi = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Oi[n]
    }
  );
}
const qi = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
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
      children: qi[n]
    }
  );
}
const zi = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: zi[n]
    }
  );
}
const Wi = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: Wi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Gi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Xi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ki = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Qi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ji = {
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
      children: Ji[n]
    }
  );
}
const eo = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function dt({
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
      children: eo[n]
    }
  );
}
const to = {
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
      children: to[n]
    }
  );
}
const no = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Gt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
      children: ao[n]
    }
  );
}
const ro = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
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
      children: ro[n]
    }
  );
}
const so = {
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
      children: so[n]
    }
  );
}
const io = {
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
      children: io[n]
    }
  );
}
const oo = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM128,160a48.05,48.05,0,0,1-48-48,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,160ZM40,72V56H216V72Z" })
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
      children: oo[n]
    }
  );
}
const lo = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: lo[n]
    }
  );
}
const co = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      children: co[n]
    }
  );
}
const mo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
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
      children: mo[n]
    }
  );
}
const uo = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: uo[n]
    }
  );
}
const ho = {
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function Qh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: fo[n]
    }
  );
}
const go = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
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
      children: go[n]
    }
  );
}
const bo = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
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
      children: bo[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: ko[n]
    }
  );
}
const vo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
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
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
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
      children: xo[n]
    }
  );
}
const yo = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function s2({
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
      children: yo[n]
    }
  );
}
const wo = {
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function No({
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
      children: wo[n]
    }
  );
}
const Ao = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function i2({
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
const Mo = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function o2({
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
      children: Mo[n]
    }
  );
}
const So = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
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
      children: So[n]
    }
  );
}
const Co = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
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
      children: Co[n]
    }
  );
}
const Po = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Ka({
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
      children: Po[n]
    }
  );
}
const Ho = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function As({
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
      children: Ho[n]
    }
  );
}
const Bo = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function un({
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
      children: Bo[n]
    }
  );
}
const To = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Zo({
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
      children: To[n]
    }
  );
}
const Lo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function $o({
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
      children: Lo[n]
    }
  );
}
const jo = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Ro({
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
      children: jo[n]
    }
  );
}
const Eo = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Qa({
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
      children: Eo[n]
    }
  );
}
const Vo = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Ms({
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
      children: Vo[n]
    }
  );
}
const Io = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Dn({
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
      children: Io[n]
    }
  );
}
const Do = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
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
      children: Do[n]
    }
  );
}
const Fo = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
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
      children: Fo[n]
    }
  );
}
const _o = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Oo({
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
      children: _o[n]
    }
  );
}
const qo = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function zo({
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
      children: qo[n]
    }
  );
}
const Wo = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      children: Wo[n]
    }
  );
}
const Uo = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Cs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Go = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Yo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ko({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Qo = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Qo[n]
    }
  );
}
const Jo = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: tl[n]
    }
  );
}
const nl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function u2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function h2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function p2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function f2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function g2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
};
function b2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Fn({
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
      children: cl[n]
    }
  );
}
const ml = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ul({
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
      children: ml[n]
    }
  );
}
const hl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function pn({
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
      children: hl[n]
    }
  );
}
const pl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function ea({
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
const fl = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function er({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ps({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function kl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function xl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function k2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: yl[n]
    }
  );
}
const wl = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function v2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Al({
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
      children: Nl[n]
    }
  );
}
const Ml = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Sl({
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
      children: Ml[n]
    }
  );
}
const Cl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function x2({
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
      children: Cl[n]
    }
  );
}
const Pl = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Pl[n]
    }
  );
}
const Hl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function y2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
const Zl = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ll({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const $l = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function jl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Rl = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function w2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Vl({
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
      children: El[n]
    }
  );
}
const Il = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Dl({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Fl = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function N2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function A2({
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
      children: _l[n]
    }
  );
}
const Ol = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function ql({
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
      children: Ol[n]
    }
  );
}
const zl = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function Ta({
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
      children: zl[n]
    }
  );
}
const Wl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function pr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function Gl({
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
      children: Ul[n]
    }
  );
}
const Yl = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function M2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Xl = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function S2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function C2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function P2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function H2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
};
function B2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
};
function T2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function tr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const ad = {
  regular: /* @__PURE__ */ t("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
};
function Z2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ad[n]
    }
  );
}
const rd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
};
function L2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: rd[n]
    }
  );
}
const sd = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function fr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const id = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function od({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const ld = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
};
function $2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
};
function j2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function R2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function ud({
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
      children: md[n]
    }
  );
}
const hd = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function E2({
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
      children: hd[n]
    }
  );
}
const pd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" })
};
function fd({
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
      children: pd[n]
    }
  );
}
const gd = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function V2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function kd({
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
      children: bd[n]
    }
  );
}
const vd = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function I2({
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
      children: vd[n]
    }
  );
}
const xd = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function D2({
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
      children: xd[n]
    }
  );
}
const yd = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function F2({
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
      children: yd[n]
    }
  );
}
const wd = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function _2({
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
      children: wd[n]
    }
  );
}
const Nd = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function O2({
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
      children: Nd[n]
    }
  );
}
const Ad = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function q2({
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
      children: Ad[n]
    }
  );
}
const Md = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function z2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
};
function W2({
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
      children: Sd[n]
    }
  );
}
const Cd = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function U2({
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
      children: Cd[n]
    }
  );
}
const Pd = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function G2({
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
      children: Pd[n]
    }
  );
}
const Hd = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Y2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function X2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function K2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Zd = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function Q2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Ld = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function J2({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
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
      children: $d[n]
    }
  );
}
const jd = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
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
      children: jd[n]
    }
  );
}
const Rd = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
};
function np({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Rd[n]
    }
  );
}
const Ed = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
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
      children: Ed[n]
    }
  );
}
const Vd = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: Vd[n]
    }
  );
}
const Id = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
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
      children: Id[n]
    }
  );
}
const Dd = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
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
      children: Dd[n]
    }
  );
}
const Fd = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Fd[n]
    }
  );
}
const _d = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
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
      children: _d[n]
    }
  );
}
const Od = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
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
      children: Od[n]
    }
  );
}
const qd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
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
      children: qd[n]
    }
  );
}
const zd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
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
      children: zd[n]
    }
  );
}
const Wd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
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
      children: Wd[n]
    }
  );
}
const Ud = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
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
      children: Ud[n]
    }
  );
}
const Gd = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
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
      children: Gd[n]
    }
  );
}
const Yd = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Xd({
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
const Kd = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Qd({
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
      children: Kd[n]
    }
  );
}
const Jd = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function ec({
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
      children: Jd[n]
    }
  );
}
const tc = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function nc({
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
      children: tc[n]
    }
  );
}
const ac = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function rc({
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
      children: ac[n]
    }
  );
}
const sc = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function ic({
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
      children: sc[n]
    }
  );
}
const oc = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function lc({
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
      children: oc[n]
    }
  );
}
const dc = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function cc({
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
      children: dc[n]
    }
  );
}
const mc = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function uc({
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
      children: mc[n]
    }
  );
}
const hc = {
  regular: /* @__PURE__ */ t("path", { d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z" })
};
function fp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: pc[n]
    }
  );
}
const fc = {
  regular: /* @__PURE__ */ t("path", { d: "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z" })
};
function bp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z" })
};
function kp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const bc = {
  regular: /* @__PURE__ */ t("path", { d: "M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z" })
};
function vp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: bc[n]
    }
  );
}
const kc = {
  regular: /* @__PURE__ */ t("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" })
};
function xp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" })
};
function yp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const xc = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z" })
};
function wp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xc[n]
    }
  );
}
const yc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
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
      children: yc[n]
    }
  );
}
const wc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h16V32a8,8,0,0,1,16,0V48h16a8,8,0,0,1,0,16H208V80a8,8,0,0,1-16,0V64H176A8,8,0,0,1,168,56Zm62.56,54.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
};
function Ap({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" })
};
function Mp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Hs({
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
      children: Ac[n]
    }
  );
}
const Mc = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z" })
};
function Sc({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Cc = {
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
      children: Cc[n]
    }
  );
}
const Pc = {
  regular: /* @__PURE__ */ t("path", { d: "M168,96v48a8,8,0,0,1-16,0V115.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L140.69,104H112a8,8,0,0,1,0-16h48A8,8,0,0,1,168,96Zm64,32A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function Xt({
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
      children: Pc[n]
    }
  );
}
const Hc = /* @__PURE__ */ t("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }), Bc = /* @__PURE__ */ t("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" });
function Bs({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ d(
    "svg",
    {
      viewBox: "0 0 256 256",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: [
        /* @__PURE__ */ t("g", { fill: "currentColor", children: Hc }),
        /* @__PURE__ */ t("g", { fill: "var(--mds-color-on-dark)", children: Bc })
      ]
    }
  );
}
const Tc = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.4,24.4,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,77.66a8,8,0,0,1,11.32-11.32L184,84.69V24a8,8,0,0,1,16,0V84.69l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0Z" })
};
function Sp({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Tc[n]
    }
  );
}
const Zc = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a7.35,7.35,0,0,0,1.2-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM40,200H16V160H40Zm179.43-31.79-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L200,43.31V104a8,8,0,0,1-16,0V43.31L165.66,61.66A8,8,0,0,1,154.34,61.66Z" })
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
      children: Zc[n]
    }
  );
}
const Lc = {
  regular: /* @__PURE__ */ t("path", { d: "M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z" })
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
      children: Lc[n]
    }
  );
}
const $c = {
  regular: /* @__PURE__ */ t("path", { d: "M240,112H211.31L168,68.69A15.86,15.86,0,0,0,156.69,64H44.28A16,16,0,0,0,31,71.12L1.34,115.56A8.07,8.07,0,0,0,0,120v48a16,16,0,0,0,16,16H33a32,32,0,0,0,62,0h66a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V128A16,16,0,0,0,240,112ZM44.28,80H156.69l32,32H23ZM64,192a16,16,0,1,1,16-16A16,16,0,0,1,64,192Zm128,0a16,16,0,1,1,16-16A16,16,0,0,1,192,192Zm48-24H223a32,32,0,0,0-62,0H95a32,32,0,0,0-62,0H16V128H240Z" })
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
      children: $c[n]
    }
  );
}
const jc = {
  regular: /* @__PURE__ */ t("path", { d: "M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z" })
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
      children: jc[n]
    }
  );
}
const Rc = {
  regular: /* @__PURE__ */ t("path", { d: "M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" })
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
      children: Rc[n]
    }
  );
}
const Ec = {
  regular: /* @__PURE__ */ t("path", { d: "M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z" })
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
      children: Ec[n]
    }
  );
}
const Vc = {
  regular: /* @__PURE__ */ t("path", { d: "M253.66,133.66l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L216,132.69V128A88,88,0,0,0,56.49,76.67a8,8,0,0,1-13-9.34A104,104,0,0,1,232,128v4.69l10.34-10.35a8,8,0,0,1,11.32,11.32Zm-41.18,55A104,104,0,0,1,24,128v-4.69L13.66,133.66A8,8,0,0,1,2.34,122.34l24-24a8,8,0,0,1,11.32,0l24,24a8,8,0,0,1-11.32,11.32L40,123.31V128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.59,79.59,0,0,1,36.08,28.78,89.68,89.68,0,0,0,5.71-7.11,8,8,0,0,1,13,9.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a88.2,88.2,0,0,0,53.92-18.49,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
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
      children: Vc[n]
    }
  );
}
const $p = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport", "money-review"], gr = 1632, Ic = 1641, Dc = 1643;
function rn(e) {
  let n = "", a = !1;
  for (const s of e) {
    const o = s.codePointAt(0);
    if (o >= gr && o <= Ic) {
      const i = String(o - gr);
      n = r(n, i);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((o === Dc || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, o) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && o === "0" ? s : s === "0" ? o : s + o;
  }
}
const Be = {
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
}, mt = Be.brand.invite, Rn = Be.exit.sm;
function Fc() {
  return {
    "--ds-motion-invite-idle": `${mt.idle}ms`,
    "--ds-motion-invite-max-wait": `${mt["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${mt.ms}ms`,
    "--ds-motion-invite-signal-extra": `${mt["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${mt.offset}px`,
    "--ds-motion-exit-sm": `${Rn}ms`
  };
}
function fn(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: s } = n, [o, i] = j(e), [l, u] = j(s), [h, c] = j(null);
  if (o !== e) {
    if (r) {
      const f = e != null && o !== null && o !== void 0 ? e > o ? "up" : "down" : "up", g = l ?? null;
      c((x) => ({ n: (x?.n ?? 0) + 1, dir: f, from: g }));
    }
    i(e), u(s);
  }
  const p = h?.n ?? null;
  return Q(() => {
    if (p === null) return;
    const f = window.setTimeout(() => c(null), Be.value.flash + 240);
    return () => window.clearTimeout(f);
  }, [p]), h ? {
    n: h.n,
    dir: h.dir,
    from: h.from,
    attrs: {
      "data-ds-value-swap": h.dir,
      "data-ds-value-n": String(h.n),
      ...a ? { "data-ds-value-flash": "anchor" } : null
    }
  } : { n: null, dir: "up", from: null, attrs: {} };
}
function gn(e) {
  if (typeof e == "number" || e == null) return e;
  const n = rn(e);
  if (n === "") return null;
  const a = Number(n);
  return Number.isFinite(a) ? a : null;
}
function Me({
  value: e,
  flow: n,
  debt: a,
  srDebt: r,
  direction: s = "none",
  muted: o = !1,
  unknown: i = !1,
  size: l = "md",
  unit: u = "shown",
  fils: h = "default",
  state: c = "idle",
  disabled: p = !1,
  className: f,
  id: g,
  style: x,
  ref: v,
  ...N
}) {
  const { hidden: y } = Oe(), b = y && e !== null && e !== void 0, k = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let w = s !== "none" ? s : n ?? "none";
  w !== "none" && (k || b) && (k && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0)."), w = "none");
  const A = w !== "none" ? w : void 0, H = je(e, { direction: A, debt: a, hidden: b, texts: Ne() }), S = r ? je(e, { debt: r, hidden: b, texts: Ne() }).aria : H.aria, M = !H.missing && !H.hidden && H.sign === "" && H.int === "0", P = l !== "inherit" && !H.missing && !H.hidden && (H.int + H.frac).length > 7, C = fn(gn(e), {
    enabled: !b && c !== "loading",
    raw: e
  }), T = [
    "mds-money",
    `mds-money--${l}`,
    l === "lg" ? "mds-number-lg" : "",
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    w === "in" && !M ? "mds-money--in" : "",
    w === "out" && !M ? "mds-money--out" : "",
    w === "transfer" && !M ? "mds-money--transfer" : "",
    w === "loss" && !M ? "mds-money--loss" : "",
    H.sign === "−" ? "mds-money--below" : "",
    b ? "mds-money--hidden" : "",
    /* القرار 88 (بطاقات المال §6): the small fils ride their own class —
     * CSS owns the 68%/500/0.9 and the one-color rest (§5's ordinary
     * text-secondary steps aside; «جزء من المبلغ»). */
    h === "small" ? "mds-money--fils-small" : "",
    /* §8-1: the step-down rides EVERY size now — md 16→14 (label-strong)
       joins lg 28→22 and hero 40→28: «1,472.000 د» never leaves its tile
       nor drops below the name (the §8-2 200% row measurement). */
    P ? "mds-money--shrunk" : "",
    o ? "mds-money--muted" : "",
    i ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  if (Q(() => {
    if (w === "none" || !v || typeof v == "function") return;
    v.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).");
  }, [w, v]), c === "loading")
    return /* @__PURE__ */ t("span", { ref: v, id: g, style: x, className: T, "aria-busy": "true", "data-ds-check": "money", ...N, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const R = (Z) => {
    const I = Z === e ? H : je(Z, { direction: A, debt: a, hidden: b, texts: Ne() });
    return _c(I, { hidden: b, unknown: i, unitShown: u !== "none" });
  };
  return /* @__PURE__ */ d("span", { ref: v, id: g, style: x, className: T, "data-ds-check": "money", ...N, children: [
    /* @__PURE__ */ d(
      "span",
      {
        className: ["mds-money-visual", C.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...C.attrs,
        children: [
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: R(C.from ?? null) }, `o${C.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: R(e) }, `n${C.n ?? 0}`),
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${C.n}`) : null
        ]
      },
      b ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: b || !i ? S : m("l.unknown_balance") })
  ] });
}
function _c(e, n) {
  const a = n.unitShown !== !1;
  return /* @__PURE__ */ d(ee, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: m("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: Ne().missingGlyph }) : /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: e.hidden ? Ne().hiddenGlyph : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ d("span", { className: "mds-money-integer", children: [
          e.sign,
          e.int
        ] }),
        e.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: e.frac }) : null
      ] }) }),
      a ? /* @__PURE__ */ t("span", { className: "mds-money-unit", children: e.unit }) : null
    ] })
  ] });
}
const jp = [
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
function br({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const { hidden: u, visible: h } = Oe(), c = u ? Qi : Xi, p = m(u ? "button.showAmounts" : "button.hideAmounts"), f = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: i,
      id: s,
      style: o,
      "data-ds-check": "amount-visibility-toggle",
      ...l,
      type: "button",
      className: f,
      "aria-label": p,
      disabled: n,
      onClick: () => e?.(!h),
      children: /* @__PURE__ */ t(c, { size: 24 })
    }
  );
}
const Rp = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Ep({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  className: i,
  id: l,
  style: u,
  ref: h,
  "aria-label": c,
  ...p
}) {
  const f = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    s ? "mds-checkbox--disabled" : "",
    o === "error" ? "mds-checkbox--error" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("label", { ref: h, id: l, style: u, className: f, "data-ds-check": "checkbox", ...p, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (g) => r?.(g.target.checked),
        "aria-label": c,
        "aria-invalid": o === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 14 }) }),
    /* @__PURE__ */ d("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const Vp = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function ta() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function Ts() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function Zs(e) {
  const n = B(/* @__PURE__ */ new Map());
  Se(() => {
    const a = e.current;
    if (!a) return;
    if (ta() || Ts()) {
      const i = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((l) => {
        const u = l.getAttribute("data-flip-key");
        u && i.set(u, l.getBoundingClientRect().top);
      }), n.current = i;
      return;
    }
    const r = /* @__PURE__ */ new Map(), s = a.querySelectorAll("[data-flip-key]");
    s.forEach((i) => {
      const l = i.getAttribute("data-flip-key");
      l && r.set(l, i.getBoundingClientRect().top);
    });
    const o = n.current;
    s.forEach((i) => {
      const l = i.getAttribute("data-flip-key");
      if (!l) return;
      const u = o.get(l), h = r.get(l);
      if (u === void 0 || h === void 0) return;
      const c = u - h;
      if (Math.abs(c) < 0.5) return;
      i.style.transition = "none", i.style.transform = `translateY(${c}px)`, (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (g) => window.setTimeout(() => g(performance.now()), 0))(() => {
        i.style.transition = "transform var(--mds-motion-presence-reflow) var(--mds-motion-ease-micro)", i.style.transform = "";
      });
      const f = (g) => {
        g.propertyName === "transform" && (i.style.transition = "", i.style.transform = "", i.removeEventListener("transitionend", f));
      };
      i.addEventListener("transitionend", f);
    }), n.current = r;
  });
}
const Oc = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function kr(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function na({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [s, o] = j(null), [i, l] = j(null), [u, h] = j(null), c = B(null), p = B(null);
  if (i !== e) {
    const x = i === null;
    l(e), x || o(e ? "grow" : a ? "shrink" : null);
  }
  Se(() => {
    if (s === null) {
      const x = n.current;
      x && (c.current = x.getBoundingClientRect().height);
    }
  }), Se(() => {
    if (s === null) return;
    const x = n.current, v = ta() || Ts(), N = (M, P) => `inset(0 0 ${Math.max(Math.round(P), 0)}px 0${M})`;
    if (v) {
      const M = window.setTimeout(() => o(null), Be.duration.xs + 80);
      return () => window.clearTimeout(M);
    }
    if (!x) {
      const M = window.setTimeout(() => o(null), Be.duration.sm + 60);
      return () => window.clearTimeout(M);
    }
    if (s === "grow") {
      const M = c.current ?? x.getBoundingClientRect().height, P = x.getBoundingClientRect().height;
      p.current = { h0: M, h1: P };
      const C = Math.max(P - M, 0), T = r ? ` round var(${r})` : "";
      if (C < 1) {
        const I = window.setTimeout(() => o(null), Be.duration.sm + 80);
        return () => window.clearTimeout(I);
      }
      h({ inset: N(T, C), animate: !1 });
      let R = () => {
      }, Z = 0;
      return R = kr(() => {
        h({ inset: N(T, 0), animate: !0 }), Z = window.setTimeout(() => {
          h(null), o(null);
        }, Be.duration.md + 40);
      }), () => {
        R(), window.clearTimeout(Z);
      };
    }
    const y = x.getBoundingClientRect().height, b = p.current?.h0 ?? y, k = Math.max(y - b, 0), w = r ? ` round var(${r})` : "";
    let A = () => {
    }, H = 0, S = 0;
    return k < 1 ? (H = window.setTimeout(() => {
      h(null), o(null);
    }, Be.exit.sm + 40), () => window.clearTimeout(H)) : (H = window.setTimeout(() => {
      h({ inset: N(w, 0), animate: !1 }), A = kr(() => {
        h({ inset: N(w, k), animate: !0 }), S = window.setTimeout(() => {
          h(null), o(null);
        }, Be.duration.md + 40);
      });
    }, Be.exit.sm), () => {
      window.clearTimeout(H), A(), window.clearTimeout(S);
    });
  }, [s, n, r]);
  const f = u ? {
    clipPath: u.inset,
    ...u.animate ? { transition: Oc } : { transition: "none" }
  } : void 0;
  return { phase: s === "grow" ? "growing" : s === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: f, holding: s === "shrink" };
}
function qc({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: s
}) {
  const o = B(null), i = n && e.reveal !== void 0, { phase: l, clipStyle: u } = na({
    open: i,
    containerRef: o,
    collapsible: !1
  });
  return /* @__PURE__ */ d(
    "div",
    {
      className: "mds-radio-item",
      "data-ds-check": "radio",
      "data-ds-expand": l,
      "data-flip-key": e.value,
      style: u,
      ref: o,
      children: [
        /* @__PURE__ */ d("label", { className: "mds-control-row mds-radio-row", children: [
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
          /* @__PURE__ */ d("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: ge({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        i ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function Ip({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = tt(), f = B(null);
  Zs(f);
  const g = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: h, id: l, style: u, className: g, "data-ds-check": "radio", ...c, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: ge({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: f, children: n.map((x) => /* @__PURE__ */ t(
      qc,
      {
        item: x,
        selected: x.value === a,
        disabled: s,
        groupName: p,
        onChange: r
      },
      x.value
    )) }),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Dp = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function Fp({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("label", { ref: u, id: i, style: l, className: c, "data-ds-check": "toggle", ...h, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: s,
        onChange: (p) => r?.(p.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ d("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(We, { size: 14 }) }) }) })
  ] });
}
const _p = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Ls({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = a.length > 0, p = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: u, id: i, style: l, className: p, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ t(Ns, { size: 20 }),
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
      zc,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function zc({ onClear: e }) {
  const { isPressed: n, pressProps: a } = ae({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Tt, { size: 20 })
    }
  );
}
const Op = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function aa({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: o = "idle",
  disabled: i = !1,
  optional: l = !1,
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const g = tt(), x = Xe(() => `${g}-error`, [g]), v = [
    "mds-field",
    "mds-text-area",
    o === "error" ? "mds-text-area--error" : "",
    i ? "mds-text-area--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { id: h, style: c, className: v, "data-ds-check": "text-area", ...f, children: [
    /* @__PURE__ */ d("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? g, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: p,
        id: h ?? g,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: i,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": o === "error" || void 0,
        "aria-describedby": o === "error" ? x : void 0,
        enterKeyHint: "enter",
        onChange: (N) => r?.(N.target.value),
        onInput: (N) => {
          const y = N.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    o === "error" ? /* @__PURE__ */ d("span", { id: x, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(At, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? ge({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: ge({ text: n }) }) }) : null
  ] });
}
const qp = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function $s({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  draft: i = !1,
  className: l,
  id: u,
  style: h,
  ref: c,
  useSystemKeyboard: p = !0,
  allowZero: f = !1,
  ...g
}) {
  const [x, v] = j(!1), N = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    o === "error" ? "mds-amount-field--error" : "",
    i ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), y = x || a === "" ? a : (() => {
    const w = je(a, { texts: Ne() });
    return w.int + w.frac;
  })(), b = (w) => w === "" || !/^[0.]+$/.test(w) ? !1 : !f, k = (w) => {
    if (w.includes("-") || w.includes("−")) return;
    const A = rn(w);
    b(A) || r?.(A);
  };
  return /* @__PURE__ */ d("div", { id: u, style: h, className: N, "data-ds-check": "amount-field", ...g, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ d("div", { className: "mds-amount-field-box", children: [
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
          inputMode: p ? "decimal" : "none",
          enterKeyHint: "next",
          value: y,
          disabled: s,
          "aria-label": e,
          "aria-invalid": o === "error" || void 0,
          onFocus: () => v(!0),
          onBlur: () => v(!1),
          "data-long": y.length > 13 ? "true" : void 0,
          onChange: (w) => k(w.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: Ne().unit })
    ] }),
    o === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const zp = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], rt = {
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
function st({ value: e, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: o, pressProps: i } = ae({ onPress: s, disabled: r }), l = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    o ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "amount-keypad",
      type: "button",
      className: l,
      style: a,
      "aria-label": m(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function Wc({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: o } = ae({ onPress: a, onLongPress: r, disabled: n }), i = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: i,
      style: e,
      "aria-label": m("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...o,
      children: /* @__PURE__ */ t(dl, { size: 24 })
    }
  );
}
function js({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const h = e.includes("."), c = h ? (e.split(".")[1] ?? "").length : 0, p = h && c >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), g = (x) => r || x === "." && h || x !== "." && p;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": m("keypad.srGroup"),
      "data-value": e,
      "data-ds-check": "amount-keypad",
      ...u,
      children: [
        /* @__PURE__ */ t(st, { value: "1", label: rt[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: g("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(st, { value: "2", label: rt[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: g("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(st, { value: "3", label: rt[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: g("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          Wc,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(st, { value: "4", label: rt[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: g("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(st, { value: "5", label: rt[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: g("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(st, { value: "6", label: rt[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: g("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(st, { value: "7", label: rt[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: g("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(st, { value: "8", label: rt[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: g("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(st, { value: "9", label: rt[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: g("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(st, { value: ".", label: rt["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: g("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(st, { value: "0", label: rt[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: g("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(st, { value: "000", label: rt["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: g("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Wp = [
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
function Up({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const h = [
    "mds-movement-type",
    s
  ].filter(Boolean).join(" "), c = (p, f) => {
    const g = p === void 0 ? -1 : Pt.findIndex((x) => x.value === p);
    return Pt[(g + f + Pt.length) % Pt.length] ?? Pt[0];
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      className: h,
      role: "radiogroup",
      "aria-label": m("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: Pt.map((p) => /* @__PURE__ */ t(
          Uc,
          {
            segment: p,
            selected: p.value === e,
            disabled: a,
            onChange: n,
            walk: c
          },
          p.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function Uc({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: o, pressProps: i } = ae({ onPress: () => r?.(e.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    o ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "movement-type-control",
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": m(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (u) => {
        const h = u.key === "ArrowLeft" || u.key === "ArrowDown" ? 1 : u.key === "ArrowRight" || u.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        u.preventDefault();
        const c = s(e.value, h);
        r?.(c.value);
        const p = u.currentTarget.parentElement;
        (p ? Array.from(p.querySelectorAll('[role="radio"]')) : [])[Pt.findIndex((g) => g.value === c.value)]?.focus();
      },
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const Gp = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function Le({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s,
  variant: o = "plain",
  className: i,
  id: l,
  style: u,
  ref: h,
  children: c,
  ...p
}) {
  const { isPressed: f, pressProps: g } = ae({ onPress: n, onLongPress: a, disabled: r }), { density: x } = Ya(), N = [
    "mds-icon-button",
    (s ?? x) === "large" ? "mds-icon-button--large" : "",
    o === "secondary" ? "mds-icon-button--secondary" : "",
    o === "primary" ? "mds-icon-button--primary" : "",
    f ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ d(
      "button",
      {
        ref: h,
        id: l,
        style: u,
        "data-ds-check": "icon-button",
        ...g,
        ...p,
        type: "button",
        className: N,
        "aria-label": e,
        disabled: r,
        children: [
          o === "secondary" || o === "primary" ? /* @__PURE__ */ t("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
          c
        ]
      }
    )
  );
}
const Yp = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function Te({
  variant: e = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: s,
  loading: o = !1,
  saveState: i = "idle",
  onSaveShown: l,
  leading: u,
  trailing: h,
  onPress: c,
  onLongPress: p,
  disabled: f = !1,
  className: g,
  id: x,
  style: v,
  ref: N,
  children: y,
  ...b
}) {
  const k = i === "sending", w = o || k, { isPressed: A, pressProps: H } = ae({
    onPress: c,
    onLongPress: p,
    disabled: f || w
  }), S = ws(w), M = i === "saved", P = B(l);
  Q(() => {
    P.current = l;
  }, [l]);
  const C = B({ timer: null, fired: !0 });
  Q(() => {
    if (!M || C.current.timer !== null && !C.current.fired) return;
    const I = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, $ = I ? Ee.motion["save-hold-reduced"] : Ee.motion["save-hold"], D = I ? $ : Ee.motion["check-draw"] + $, z = { timer: null, fired: !1 };
    z.timer = window.setTimeout(() => {
      z.fired = !0, C.current = { timer: null, fired: !0 }, P.current?.();
    }, D), C.current = z;
  }, [M]), Q(() => {
    i === "failed" && C.current.timer !== null && !C.current.fired && (window.clearTimeout(C.current.timer), C.current = { timer: null, fired: !0 });
  }, [i]);
  const T = Ya().density, R = s ?? T, Z = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    R === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    A ? "mds-button--pressed" : "",
    k ? "mds-button--saving" : "",
    M ? "mds-button--saved" : "",
    g
  ].filter(Boolean).join(" ");
  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) is
       the single activation path for that instance and must win over the
       hook's keyboard fallback (one press, one call). */
    /* @__PURE__ */ d(
      "button",
      {
        ref: N,
        id: x,
        style: v,
        "data-ds-check": "button",
        ...H,
        ...b,
        type: "button",
        className: Z,
        disabled: f,
        "aria-busy": w || void 0,
        children: [
          S && !k ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : u ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: u }) : null,
          /* @__PURE__ */ t("span", { className: "mds-button-label", children: y }),
          h ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: h }) : null,
          k && S ? (
            /* ح24: the spinner replaces the LABEL — the label keeps its box
                (hidden) so the width never moves (criterion 1). */
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
          ) : null,
          M ? (
            /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
                revealed by the check-draw clip — left to right, never
                mirrored; reduced motion lands it complete. The polite
                announcement rides sr.saved. */
            /* @__PURE__ */ d(ee, { children: [
              /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20, className: "mds-button-check" }) }),
              /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: m("sr.saved") })
            ] })
          ) : null
        ]
      }
    )
  );
}
const Xp = [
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
], nr = /* @__PURE__ */ new Set();
function Gc(e) {
  nr.add(e);
}
function Yc(e) {
  nr.delete(e);
}
function Xc() {
  return nr.size;
}
const Qt = /* @__PURE__ */ new Set(), Rs = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Rs.seen = !0;
  },
  !0
);
const En = { until: 0 }, Kc = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    En.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > En.until || (En.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function Re({
  label: e,
  accessibilityLabel: n,
  variant: a = "detail",
  size: r = "auto",
  children: s,
  pages: o,
  onPageChange: i,
  header: l,
  headerActions: u,
  hideClose: h = !1,
  onDismiss: c,
  onClosed: p,
  className: f,
  id: g,
  style: x,
  ref: v,
  ...N
}) {
  const y = r === "full", b = B(null), k = B(null), [w, A] = j(0), [H, S] = j(!1), [M, P] = j(!1), [C, T] = j(!1), R = B(0), Z = B(0), I = B(0), $ = B(null), D = B(0), z = B(0), V = B(null), E = B(null), {
    onPointerDownCapture: G,
    onPointerUpCapture: O,
    ...J
  } = N, se = B(c);
  Q(() => {
    se.current = c;
  }, [c]);
  const be = B(p);
  Q(() => {
    be.current = p;
  }, [p]);
  const ue = fe(() => {
    if (!b.current) return;
    P(!1), A(0), S(!1);
    const Y = b.current.querySelector(".mds-sheet-panel");
    Y && (Y.style.transform = ""), D.current = performance.now();
  }, []), X = B(ue);
  Q(() => {
    X.current = ue;
  }, [ue]);
  const he = fe(() => {
    $.current?.focus?.(), se.current(), be.current?.(), b.current && Promise.resolve().then(() => X.current());
  }, []), ye = fe(() => {
    y && ($.current = document.activeElement ?? null);
  }, [y]), [Ae] = j(() => /* @__PURE__ */ Symbol("sheet")), [$e] = j(() => (Qt.add(Ae), Qt.size >= 2 || Xc() > 0 ? 2 : 1));
  Q(
    () => (Qt.add(Ae), () => {
      Qt.delete(Ae);
    }),
    [Ae]
  );
  const pe = () => {
    const Y = b.current?.querySelector(".mds-sheet-panel");
    return Y ? Y.getBoundingClientRect().height * L("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [q, ke] = j(0), de = B(0), le = o !== void 0 && o.length > 0;
  Q(() => {
    de.current = q, i?.(q);
  }, [q, i]);
  const F = fe(() => {
    if (M) return;
    y || ($.current = document.activeElement ?? null), P(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (ne) => setTimeout(() => ne(performance.now()), 0))(() => {
      const ne = b.current?.querySelector(".mds-sheet-panel");
      if (!ne) {
        he();
        return;
      }
      const xe = getComputedStyle(ne).transitionDuration, He = xe && xe !== "0s" && xe !== "";
      if (ne.style.transform = "translateY(100%)", !He) {
        he();
        return;
      }
      const Qe = String(xe).split(",");
      let Ye = 0;
      for (const xt of Qe) {
        const Rt = parseFloat(xt);
        Number.isNaN(Rt) || (Ye = Math.max(Ye, xt.includes("ms") ? Rt : Rt * 1e3));
      }
      let nt = !1;
      const Je = () => {
        nt || (nt = !0, ne.removeEventListener("transitionend", St), clearTimeout(Kt), he());
      }, St = (xt) => {
        xt.target === ne && Je();
      }, Kt = setTimeout(Je, Math.ceil(Ye * 1.25) + 40);
      ne.addEventListener("transitionend", St);
    });
  }, [M, he, y]), te = fe(() => {
    if (le && de.current > 0) {
      ke((Y) => Math.max(0, Y - 1));
      return;
    }
    F();
  }, [le, F]), me = B(() => {
  });
  Q(() => {
    me.current = te;
  }, [te]);
  const W = (Y) => {
    if (!H) return;
    const ne = performance.now(), xe = ne - I.current;
    xe > 0 && (R.current = (Y.clientY - Z.current) / xe), Z.current = Y.clientY, I.current = ne, A(Math.max(0, Y.clientY - _.current));
  }, _ = B(0), K = (Y) => {
    const ne = Y.target, xe = b.current?.querySelector(".mds-sheet-body");
    if (!(xe?.contains(ne) && xe && xe.scrollTop > 0)) {
      if (M) {
        const Qe = b.current?.querySelector(".mds-sheet-panel");
        Qe && (Qe.style.transform = w ? `translateY(${w}px)` : ""), P(!1);
      }
      R.current = 0, Z.current = Y.clientY, I.current = performance.now(), S(!0), Y.currentTarget.setPointerCapture?.(Y.pointerId);
    }
  }, re = () => {
    if (!H) return;
    S(!1);
    const Y = w > pe(), ne = R.current > L("motion.gesture.sheet-dismiss-velocity");
    Y || ne ? te() : A(0);
  };
  Q(() => {
    const Y = (ne) => {
      if (ne.key !== "Escape") return;
      let xe = null;
      for (const He of Qt) xe = He;
      xe === Ae && te();
    };
    return window.addEventListener("keydown", Y), () => window.removeEventListener("keydown", Y);
  }, [te, Ae]), Q(() => {
    if (!y) return;
    const Y = b.current?.querySelector(".mds-sheet-body");
    if (!Y) return;
    const ne = () => T(Y.scrollTop > 0);
    return Y.addEventListener("scroll", ne, { passive: !0 }), () => Y.removeEventListener("scroll", ne);
  }, [y]), Q(() => {
    if (!y) return;
    ye();
    const Y = typeof requestAnimationFrame == "function" ? (He) => requestAnimationFrame(() => He()) : (He) => setTimeout(He, 0), ne = typeof cancelAnimationFrame == "function" ? (He) => cancelAnimationFrame(He) : (He) => clearTimeout(He), xe = Y(() => E.current?.focus());
    return () => ne(xe);
  }, []), Q(() => {
    if (!y) return;
    const Y = b.current;
    if (!Y || typeof window > "u" || typeof document > "u" || getComputedStyle(Y).position !== "fixed") return;
    const ne = [];
    let xe = Y.parentElement;
    for (; xe; ) {
      for (const He of Array.from(xe.parentElement?.children ?? []))
        He !== xe && He instanceof HTMLElement && !He.contains(Y) && (He.setAttribute("inert", ""), ne.push(He));
      xe = xe.parentElement;
    }
    return () => {
      for (const He of ne) He.removeAttribute("inert");
    };
  }, []);
  const ce = B(null);
  Q(() => {
    if (D.current = performance.now(), typeof document > "u") return;
    const Y = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", ne = parseFloat(Y);
    z.current = Number.isNaN(ne) ? 0 : Y.includes("ms") ? ne : ne * 1e3;
  }, []);
  const Ce = [
    "mds-sheet",
    a === "form" ? "mds-sheet--form" : "",
    a === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    $e === 2 ? "mds-sheet--stacked" : "",
    H ? "mds-sheet--dragging" : "",
    M ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (Y) => {
        b.current = Y, Y && (Y.close = () => me.current()), typeof v == "function" ? v(Y) : v && (v.current = Y);
      },
      id: g,
      style: x,
      className: Ce,
      "data-ds-sheet-level": String($e),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": le ? o[q].title : n ?? e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (Y) => {
        V.current = E.current?.contains(Y.target) ? Y.pointerId : null, G?.(Y);
      },
      onPointerUpCapture: (Y) => {
        V.current === Y.pointerId && (En.until = performance.now() + Kc), V.current = null, O?.(Y);
      },
      ...J,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (Y) => {
              ce.current = Y.pointerId;
            },
            onPointerUp: (Y) => {
              ce.current === Y.pointerId && (ce.current = null, !(performance.now() - D.current < z.current) && te());
            },
            onPointerCancel: () => {
              ce.current = null;
            },
            onClick: () => {
              Rs.seen || performance.now() - D.current < z.current || te();
            }
          }
        ),
        /* @__PURE__ */ d(
          "div",
          {
            ref: E,
            className: "mds-sheet-panel",
            tabIndex: -1,
            style: w ? { transform: `translateY(${w}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ d("header", { className: C ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ d(Te, { variant: "text", className: "mds-sheet-back", onPress: te, children: [
                    /* @__PURE__ */ t(zt, {}),
                    m("a.back")
                  ] }),
                  /* @__PURE__ */ t(
                    "h2",
                    {
                      ref: k,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      children: e
                    }
                  )
                ] })
              ) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ d(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (Y) => {
                      _.current = Y.clientY - w, K(Y);
                    },
                    onPointerMove: W,
                    onPointerUp: re,
                    onPointerCancel: re,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ d("header", { className: "mds-sheet-header", children: [
                        le && q > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ d(
                            Te,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: te,
                              children: [
                                /* @__PURE__ */ t(zt, {}),
                                m("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: le ? o[q].title : e })
                      ] })
                    ]
                  }
                ),
                h ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Le, { label: m("sheet.close"), onPress: te, children: /* @__PURE__ */ t(Gt, {}) }) }),
                u ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: u }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: le ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(q),
                  children: o.map((Y, ne) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        ne === q ? "mds-sheet-page--current" : "",
                        ne < q ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(ne - q) },
                      "aria-label": Y.title,
                      "aria-hidden": ne === q ? void 0 : !0,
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
const Kp = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Qc = L("motion.response-max-ms");
function Es({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: s,
  step: o = 1,
  fractional: i = !1,
  unit: l,
  disabled: u = !1,
  className: h,
  id: c,
  style: p,
  ref: f,
  ...g
}) {
  const x = r ?? (i ? 1 : 0), v = n ?? x, N = u || (i ? v - 1 < x : v <= x), y = u || s !== void 0 && v >= s, b = () => String(i ? parseFloat(v.toFixed(3)) : v), [k, w] = j(!1), [A, H] = j(null), S = (V) => {
    const E = A ?? String(parseFloat(v.toFixed(3)));
    let G;
    if (V === "backspace")
      G = E.slice(0, -1);
    else {
      G = E + V;
      const J = G.split(".");
      if (J.length > 2 || J[1] !== void 0 && J[1].length > 3) return;
    }
    H(G);
    const O = Number.parseFloat(G);
    Number.isFinite(O) && (O < x || s !== void 0 && O > s || a?.(parseFloat(O.toFixed(3))));
  }, [M, P] = j(null), C = M ?? String(v), T = B(null), R = B(() => {
  }), Z = B(n), I = fe(() => {
    T.current !== null && (clearInterval(T.current), T.current = null);
  }, []), $ = fe(
    (V) => {
      P(null);
      const E = Z.current ?? x, G = i ? E + V : E + V * o;
      G < x || s !== void 0 && G > s || a?.(Number.isInteger(G) ? G : Number(G.toFixed(3)));
    },
    [x, s, o, a, i]
  );
  Q(() => {
    R.current = $, Z.current = n;
  });
  const D = fe((V) => {
    I(), R.current(V), T.current = setInterval(() => R.current(V), Qc);
  }, [I]);
  Q(() => I, [I]);
  const z = ["mds-quantity-stepper", u ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: f,
      id: c,
      style: p,
      className: z,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": v,
      "data-ds-check": "quantity-stepper",
      ...g,
      children: [
        /* @__PURE__ */ t(
          vr,
          {
            icon: /* @__PURE__ */ t(ul, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: N,
            step: () => $(-1),
            startRepeat: () => D(-1),
            stopRepeat: I
          }
        ),
        i ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ d("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: u,
                "aria-label": l ? `${e} ${b()} ${l}` : `${e} ${b()}`,
                "data-ds-check": "quantity-value",
                onClick: () => w(!0),
                children: b()
              }
            ),
            l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": e,
              value: C,
              disabled: u,
              onFocus: () => P(String(v)),
              onChange: (V) => {
                const E = V.currentTarget.value;
                P(E);
                const G = Number.parseInt(E, 10);
                Number.isFinite(G) && G >= x && (s === void 0 || G <= s) && a?.(G);
              },
              onBlur: () => {
                const V = Number.parseInt(M ?? "", 10), E = Number.isFinite(V) ? Math.min(Math.max(V, x), s ?? Number.MAX_SAFE_INTEGER) : v, G = Math.round(E / o) * o, O = Math.min(Math.max(G, x), s ?? Number.MAX_SAFE_INTEGER);
                O !== v && a?.(O), P(null);
              }
            }
          ),
          l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
        ] }),
        /* @__PURE__ */ t(
          vr,
          {
            icon: /* @__PURE__ */ t(Fn, { size: 20 }),
            name: m("quantity.increase"),
            disabled: y,
            step: () => $(1),
            startRepeat: () => D(1),
            stopRepeat: I
          }
        ),
        i && k ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            Re,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                w(!1), H(null);
              },
              children: /* @__PURE__ */ t(
                js,
                {
                  value: A ?? String(parseFloat(v.toFixed(3))),
                  onChange: S,
                  onLongPress: () => {
                    H(null), a?.(x);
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
function vr({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: o
}) {
  const { isPressed: i, pressProps: l } = ae({
    onPress: r,
    onLongPress: s,
    disabled: a
  }), u = [
    "mds-quantity-stepper-button",
    i ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: u,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (h) => {
        (h.key === " " || h.key === "Enter") && !h.repeat && (h.preventDefault(), s());
      },
      onKeyUp: (h) => {
        (h.key === " " || h.key === "Enter") && o();
      },
      ...l,
      onPointerUp: (h) => {
        o(), l.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        o(), l.onPointerCancel(h);
      },
      children: e
    }
  );
}
const Qp = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Jc = {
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
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > ar(s, r)))
    return { year: s, month: r, day: a };
}
function ar(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Ve(e) {
  return `${Za(e.day)}/${Za(e.month)}/${e.year}`;
}
function _e(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function Bt(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function lt(e) {
  const n = ht(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Za(e) {
  return e < 10 ? `0${e}` : String(e);
}
function e0(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Vs(e, n) {
  const a = (e0(e) - n + 7) % 7;
  return Bt(_e(e) - a);
}
function Is(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function t0(e) {
  return { year: e.year, month: e.month, day: ar(e.year, e.month) };
}
function ra(e, n) {
  const a = ht(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Ve(Vs(a, n)) };
  if (e.size === "month")
    return { ...e, start: Ve(Is(a)) };
  if (e.size === "custom") {
    const r = ht(e.end ?? e.start) ?? a, [s, o] = _e(a) <= _e(r) ? [a, r] : [r, a];
    return { size: "custom", start: Ve(s), end: Ve(o) };
  }
  return { ...e, start: Ve(a) };
}
function _n(e) {
  const n = ht(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? Bt(_e(n) + 6) : e.size === "month" ? t0(n) : ht(e.end ?? e.start) ?? n : bn();
}
function da(e, n, a) {
  const r = ra(e, n), s = ht(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const o = s.month + a, i = o < 1 ? { year: s.year - 1, month: 12, day: 1 } : o > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: o, day: 1 };
    return { size: "month", start: Ve(i) };
  }
  if (r.size === "week")
    return { size: "week", start: Ve(Bt(_e(s) + a * 7)) };
  if (r.size === "custom") {
    const o = _e(_n(r)) - _e(s) + 1, i = a * o;
    return {
      size: "custom",
      start: Ve(Bt(_e(s) + i)),
      end: Ve(Bt(_e(_n(r)) + i))
    };
  }
  return { size: "day", start: Ve(Bt(_e(s) + a)) };
}
function n0(e, n, a) {
  return e === "month" ? { size: "month", start: Ve(Is(a)) } : e === "week" ? { size: "week", start: Ve(Vs(a, n)) } : { size: "day", start: Ve(a) };
}
function a0(e, n) {
  return lt(e.start) === lt(n.start) && e.size === n.size;
}
function bn() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function On(e) {
  return m(Jc[e]);
}
function qn(e) {
  return `${e.day} ${On(e.month)}`;
}
function Ds(e, n, a = bn()) {
  const r = ra(e, n), s = ht(r.start);
  if (!s) return { text: "", spoken: "" };
  const o = _n(r);
  return r.size === "month" ? {
    text: `${Za(s.month)}/${s.year}`,
    spoken: `${On(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${Ve(s)} – ${Ve(o)}`,
    spoken: `${qn(s)} ${m("period.spokenTo")} ${xr(o, s)}`
  } : r.size === "custom" ? {
    text: `${Ve(s)} – ${Ve(o)}`,
    spoken: `${qn(s)} ${m("period.spokenTo")} ${xr(o, s)}`
  } : {
    text: _e(s) === _e(a) ? m("dateWord.today") : Ve(s),
    spoken: `${s.day} ${On(s.month)} ${s.year}`
  };
}
function xr(e, n) {
  return e.year !== n.year ? `${qn(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${qn(e)} ${e.year}` : `${e.day} ${On(e.month)} ${e.year}`;
}
const La = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Fs = {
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
function yr(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: e.count ?? 1, attention: e.attention === !0 };
}
function _s({
  month: e,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: o = 0,
  mode: i = "single",
  cellShape: l = "circle",
  today: u,
  collapsible: h = !1,
  collapsed: c,
  onCollapsedChange: p,
  collapseProgress: f,
  foldRef: g,
  onToggle: x,
  onChange: v,
  className: N,
  id: y,
  style: b,
  ref: k,
  ...w
}) {
  const A = Xe(() => {
    if (u !== void 0) {
      const F = /^(\d{4})-(\d{2})-(\d{2})$/.exec(u);
      if (F) return { year: +F[1], month: +F[2], day: +F[3] };
    }
    return bn();
  }, [u]), H = Xe(() => {
    const F = e.split("/");
    if (F.length === 2) {
      const te = Number.parseInt(F[1], 10), me = Number.parseInt(F[0], 10);
      if (Number.isFinite(te) && Number.isFinite(me) && me >= 1 && me <= 12)
        return { year: te, month: me };
    }
    return { year: A.year, month: A.month };
  }, [e, A.year, A.month]), S = Xe(
    () => o0(H.year, H.month, o),
    [H.year, H.month, o]
  ), M = i === "single" && typeof n == "string" ? n : void 0, P = i === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [C, T] = j(!1), R = c ?? C, Z = (F) => {
    c === void 0 && T(F), p?.(F);
  }, I = f === void 0 ? void 0 : Math.min(1, Math.max(0, f)), $ = I !== void 0 && I > 0 && I < 1, D = I !== void 0 ? I >= 1 : R, z = M ?? P?.start ?? void 0, V = Xe(() => {
    const F = z ?? Ve(A);
    return S.findIndex((te) => te.some((me) => me.date === F));
  }, [S, z, A]), E = l === "tile", G = B(null), O = B(0), J = B(0), se = B(null);
  Q(() => {
    if (!E) return;
    const F = G.current;
    if (!F) return;
    const te = () => {
      const W = F.querySelector(".mds-month-week");
      if (!W) return;
      const _ = W.offsetHeight;
      _ !== O.current && (O.current = _, se.current?.(J.current));
    };
    if (te(), typeof ResizeObserver > "u") return;
    const me = new ResizeObserver(te);
    return me.observe(F), () => me.disconnect();
  }, [E, S.length]);
  const be = () => Math.max(0, S.length - 1) * O.current, ue = (F) => {
    const te = G.current;
    if (!te) return;
    const me = be(), W = Math.max(0, Math.min(F, me));
    J.current = W;
    const _ = me > 0 ? W / me : 0, K = _ >= 0.99, re = _ * Math.max(0, V) * O.current;
    te.style.setProperty("--mds-month-clip", `${Math.round(W * 100) / 100}px`), te.style.setProperty("--mds-month-p", String(Math.round(_ * 1e4) / 1e4)), te.style.setProperty("--mds-month-shift", `${-Math.round(re * 100) / 100}px`), te.style.setProperty("--mds-month-handle-shift", `${-Math.round(W * 100) / 100}px`), K ? te.setAttribute("data-fold-week", "1") : te.removeAttribute("data-fold-week");
    const ce = te.querySelector(".mds-month-collapse");
    ce && (ce.setAttribute("aria-expanded", String(!K)), ce.setAttribute("aria-label", m(K ? "month.expandToMonth" : "month.collapseToWeek")));
  };
  Se(() => {
    se.current = ue;
  }), Se(() => {
    E && ue(J.current);
  }, [E, S.length, V]);
  const X = Xe(() => ({
    setFold: (F) => ue(F),
    foldDistance: be,
    isFolded: () => G.current?.hasAttribute("data-fold-week") === !0,
    root: () => G.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [S.length, V]);
  gs(g, () => X, [X]);
  const he = $ ? V >= 0 ? V : 0 : -1, ye = $ ? Math.max(he, S.length - 1 - he) : 0, Ae = (F) => {
    if (!$ || F === he) return 0;
    const te = ye - Math.abs(F - he);
    return Math.min(1, Math.max(0, (I ?? 0) * ye - te));
  }, $e = (F) => String(Math.round(F * 1e6) / 1e6), pe = S.flat().find((F) => F.month === H.month)?.date, q = [
    "mds-month-grid",
    `mds-month-grid--${i}`,
    `mds-month-grid--${l}`,
    h ? "mds-month-grid--collapsible" : "",
    D ? "mds-month-grid--collapsed" : "",
    $ ? "mds-month-grid--collapsing" : "",
    N
  ].filter(Boolean).join(" "), ke = m("month.srGrid", { month: m(Fs[H.month]), year: H.year }), de = $ ? { ...b, "--mds-month-progress": $e(I ?? 0) } : b, le = (F) => {
    if (i === "single") {
      v?.(F.date);
      return;
    }
    if (i === "range") {
      if (P === void 0 || P.start === void 0 || P.end !== void 0) {
        v?.({ start: F.date });
        return;
      }
      if (lt(F.date) <= lt(P.start)) {
        v?.({ start: F.date });
        return;
      }
      v?.({ start: P.start, end: F.date });
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (F) => {
        G.current = F, typeof k == "function" ? k(F) : k && (k.current = F);
      },
      id: y,
      style: de,
      className: q,
      role: "grid",
      "aria-label": ke,
      "data-month": `${String(H.month).padStart(2, "0")}/${H.year}`,
      "data-collapse-progress": I !== void 0 ? $e(I) : void 0,
      onKeyDown: i === "view" ? void 0 : (F) => c0(F),
      "data-ds-check": "month-grid",
      ...w,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: La.map((F, te) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m(La[(te + o) % 7]) }, te)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-month-body", E ? "mds-month-body--fold" : ""].filter(Boolean).join(" "),
            ...D ? { "data-collapsed-week": V } : {},
            children: (D ? [S[V >= 0 ? V : 0]] : S).map(
              (F, te) => {
                const me = $ ? Ae(te) : 0, W = [
                  "mds-month-week",
                  D ? "mds-month-week--collapsed" : "",
                  $ && te === he ? "mds-month-week--anchor" : "",
                  $ && me >= 1 ? "mds-month-week--folded" : "",
                  $ && me > 0 && me < 1 ? "mds-month-week--folding" : ""
                ].filter(Boolean).join(" "), _ = $ && me > 0 && me < 1 ? { "--mds-month-fold": $e(me) } : D && te === 0 && V > 0 ? { transform: "translateY(0)" } : void 0;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: W,
                    role: "row",
                    style: _,
                    children: F.map((K, re) => {
                      const ce = K.month !== H.month;
                      if (ce && (!E || te !== V))
                        return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, re);
                      const Ce = K.date === pe;
                      return /* @__PURE__ */ t(
                        i0,
                        {
                          day: K,
                          selected: M === K.date,
                          rangeStart: P?.start === K.date,
                          rangeEnd: P?.end === K.date,
                          inRange: P?.start !== void 0 && P?.end !== void 0 && lt(P.start) <= lt(K.date) && lt(K.date) <= lt(P.end),
                          count: yr(a?.[K.date]).count,
                          attention: yr(a?.[K.date]).attention,
                          cellShape: l,
                          adjacent: E && ce,
                          collapsed: D,
                          disabled: r !== void 0 && lt(K.date) < lt(r) || s !== void 0 && lt(K.date) > lt(s),
                          focusable: Ce,
                          mode: i,
                          isToday: _e(K) === _e(A),
                          onPick: le
                        },
                        K.date
                      );
                    })
                  },
                  te
                );
              }
            )
          }
        ),
        E ? /* @__PURE__ */ t(r0, { onPress: () => x?.() }) : h ? /* @__PURE__ */ t(s0, { collapsed: R, onToggle: () => Z(!R) }) : null
      ]
    }
  );
}
function r0({ onPress: e }) {
  const { isPressed: n, pressProps: a } = ae({ onPress: e });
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
      "aria-label": m("month.collapseToWeek"),
      "data-ds-check": "month-grid-collapse",
      ...a,
      children: /* @__PURE__ */ t("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function s0({ collapsed: e, onToggle: n }) {
  const { isPressed: a, pressProps: r } = ae({ onPress: n }), s = m(e ? "month.expandToMonth" : "month.collapseToWeek");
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
function i0({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: o,
  attention: i,
  cellShape: l,
  adjacent: u,
  collapsed: h,
  disabled: c,
  focusable: p,
  mode: f,
  isToday: g,
  onPick: x
}) {
  const v = f !== "view" && !c, { isPressed: N, pressProps: y } = ae({
    onPress: () => x(e),
    disabled: !v
  }), b = l === "square", k = l === "plain", w = l === "tile", A = b ? 1 : w ? o > 0 ? 1 : 0 : o, H = l0(e, g, o, i, b, n, w), S = [
    "mds-month-cell-button",
    u ? "mds-month-cell-button--adjacent" : "",
    h ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    N ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), M = k && A < 1 ? null : /* @__PURE__ */ d(
    "span",
    {
      className: [
        "mds-month-dots",
        A >= 1 ? "" : "mds-month-dots--empty",
        (b || w) && i ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        A >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), P = w ? /* @__PURE__ */ d("span", { className: "mds-month-tile", children: [
    /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }),
    M
  ] }) : b ? /* @__PURE__ */ d("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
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
    M
  ] }) : k ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ d("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    P,
    b || w ? null : M
  ] }) : /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: S,
      "aria-label": H,
      disabled: c,
      tabIndex: p ? 0 : -1,
      "data-day": e.date,
      ...v ? y : {},
      children: [
        P,
        b || w ? null : M
      ]
    }
  ) });
}
function o0(e, n, a) {
  const r = ar(e, n), s = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, o = Date.UTC(e, n - 1, 1 - s), i = Math.ceil((s + r) / 7) * 7, l = [];
  for (let u = 0; u < i; u += 7)
    l.push(
      Array.from({ length: 7 }, (h, c) => {
        const p = new Date(o + (u + c) * 864e5), f = { year: p.getUTCFullYear(), month: p.getUTCMonth() + 1, day: p.getUTCDate() };
        return { ...f, date: Ve(f) };
      })
    );
  return l;
}
function l0(e, n, a, r = !1, s = !1, o = !1, i = !1) {
  let l = m("month.srCell", {
    day: e.day,
    month: m(Fs[e.month]),
    weekday: m(La[d0(e)])
  });
  return n && (l = m("month.srCellToday", { name: l, today: m("dateWord.today") })), i ? (o && (l = m("month.srCellSelected", { name: l })), a > 0 && (l = m("month.srCellCount", { name: l, counted: ln(a, In.dayOrders) })), r && (l = m("month.srCellAttention", { name: l })), l) : s && r ? m("month.srCellAttention", { name: l }) : (a > 0 && (l = m("month.srCellCount", { name: l, counted: ln(a, In.dayItems) })), l);
}
function d0(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function c0(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = u0(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, s = Ve(Bt(_e(a) + r)), o = e.currentTarget, i = o.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && m0(i, o) && i.focus();
}
function m0(e, n) {
  if (e.classList.contains("mds-month-cell-button--adjacent") && !n.hasAttribute("data-fold-week"))
    return !1;
  const a = e.closest(".mds-month-body");
  if (!a) return !0;
  const r = a.getBoundingClientRect();
  if (r.top === 0 && r.bottom === 0) return !0;
  const s = Number.parseFloat(
    n.style.getPropertyValue("--mds-month-clip") || "0"
  ) || 0, o = r.bottom - s, i = e.getBoundingClientRect();
  return i.top < o && i.bottom > r.top;
}
function u0(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const Jp = [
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
], h0 = 90, wr = 10, p0 = 48, f0 = 2, g0 = 0.99;
function Nr(e, n) {
  if (typeof document > "u") return n;
  const a = getComputedStyle(document.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(a);
  return Number.isFinite(r) ? r : n;
}
function Ar(e, n) {
  const a = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(e);
  if (!a) return n;
  const [, r, s, o, i] = a, l = Number.parseFloat(r ?? "0"), u = Number.parseFloat(s ?? "0"), h = Number.parseFloat(o ?? "1"), c = Number.parseFloat(i ?? "1");
  let p = 0, f = 1;
  for (let x = 0; x < 24; x += 1) {
    const v = (p + f) / 2;
    3 * v * (1 - v) * (1 - v) * l + 3 * v * v * (1 - v) * h + v * v * v < n ? p = v : f = v;
  }
  const g = (p + f) / 2;
  return 3 * g * (1 - g) * (1 - g) * u + 3 * g * g * (1 - g) * c + g * g * g;
}
function Mr() {
  return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function b0(e, n) {
  const a = e.current;
  if (!a) return !1;
  const r = a.foldDistance(), s = n(), o = Math.max(0, Math.min(s, r));
  return a.setFold(o), r > 0 && o / r >= g0;
}
function k0(e) {
  const n = e.current;
  return n ? n.isFolded() ? 0 : n.foldDistance() : null;
}
function v0(e, n) {
  const a = e.current;
  return a ? n === "week" ? a.foldDistance() : 0 : null;
}
function e8(e) {
  const { grid: n, onMonthStep: a, onWeekStep: r, scroller: s } = e, [o, i] = j(!1), l = fe(() => s ? (s() ?? { scrollTop: 0 }).scrollTop : (document.scrollingElement ?? document.documentElement).scrollTop, [s]), u = fe((M) => {
    if (s) {
      const C = s();
      C && (C.scrollTop = M);
      return;
    }
    const P = document.scrollingElement;
    P ? P.scrollTop = M : document.documentElement.scrollTop = M;
  }, [s]), h = B(1), c = B(0), p = B(!1), f = B(null), g = B(null), x = B(null), v = B(null), N = fe(() => {
    const M = b0(n, l);
    i((P) => P === M ? P : M);
  }, [n, l]), y = fe(() => {
    const M = n.current;
    if (!M || p.current) return;
    const P = M.foldDistance(), C = l();
    if (C <= 0 || C >= P) return;
    const T = h.current > 0 ? P : 0;
    if (Mr()) {
      u(T);
      return;
    }
    const R = Nr("--mds-motion-duration-lg", 360), Z = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", I = C, $ = performance.now();
    v.current?.();
    const D = (z) => {
      const V = Math.min(1, (z - $) / R), E = Ar(Z, V);
      u(I + (T - I) * E), V < 1 ? x.current = requestAnimationFrame(D) : v.current = null;
    };
    v.current = () => {
      x.current !== null && cancelAnimationFrame(x.current), x.current = null, v.current = null;
    }, x.current = requestAnimationFrame(D);
  }, [n, l, u]), b = fe(() => {
    v.current?.(), v.current = null;
  }, []), k = fe(() => {
    f.current !== null && window.clearTimeout(f.current), f.current = window.setTimeout(() => {
      f.current = null, y();
    }, h0);
  }, [y]);
  Q(() => {
    const M = s?.() ?? window, P = () => {
      const C = l();
      C !== c.current && (h.current = C > c.current ? 1 : -1, c.current = C), g.current === null && (g.current = requestAnimationFrame(() => {
        g.current = null, N();
      })), k();
    };
    return M.addEventListener("scroll", P, { passive: !0 }), g.current = requestAnimationFrame(() => {
      g.current = null, N();
    }), () => {
      M.removeEventListener("scroll", P), g.current !== null && cancelAnimationFrame(g.current), f.current !== null && window.clearTimeout(f.current), b();
    };
  }, [N, k, l, b, s]), Q(() => {
    const M = () => {
      p.current = !0, b(), f.current !== null && window.clearTimeout(f.current);
    }, P = () => {
      p.current = !1, k();
    };
    window.addEventListener("touchstart", M, { passive: !0 }), window.addEventListener("touchend", P, { passive: !0 }), window.addEventListener("touchcancel", P, { passive: !0 });
    const C = () => b();
    return window.addEventListener("wheel", C, { passive: !0 }), () => {
      window.removeEventListener("touchstart", M), window.removeEventListener("touchend", P), window.removeEventListener("touchcancel", P), window.removeEventListener("wheel", C);
    };
  }, [b, k]);
  const w = B(null);
  Q(() => {
    const M = n.current?.root() ?? null, P = M !== w.current;
    if (w.current = M, P && M && N(), !M) return;
    let C = null, T = null;
    const R = ($) => {
      const D = $.touches[0];
      D && (C = { x: D.clientX, y: D.clientY }, T = null);
    }, Z = ($) => {
      if (!C || T) return;
      const D = $.touches[0];
      if (!D) return;
      const z = Math.abs(D.clientX - C.x), V = Math.abs(D.clientY - C.y);
      z < wr && V < wr || (T = V > z ? "v" : "h");
    }, I = ($) => {
      const D = C;
      C = null;
      const z = T;
      if (T = null, !D || z !== "h") return;
      const V = $.changedTouches[0];
      if (!V) return;
      const E = V.clientX - D.x, G = Math.abs(V.clientY - D.y);
      if (Math.abs(E) < p0 || Math.abs(E) <= f0 * G) return;
      const O = E > 0 ? 1 : -1;
      n.current?.isFolded() ? r?.(O) : a?.(O);
    };
    return M.addEventListener("touchstart", R, { passive: !0 }), M.addEventListener("touchmove", Z, { passive: !0 }), M.addEventListener("touchend", I, { passive: !0 }), () => {
      M.removeEventListener("touchstart", R), M.removeEventListener("touchmove", Z), M.removeEventListener("touchend", I);
    };
  });
  const A = fe((M) => {
    if (Mr()) {
      u(M), N();
      return;
    }
    b();
    const P = Nr("--mds-motion-duration-lg", 360), C = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", T = l(), R = performance.now(), Z = (I) => {
      const $ = Math.min(1, (I - R) / P), D = Ar(C, $);
      u(T + (M - T) * D), $ < 1 ? x.current = requestAnimationFrame(Z) : v.current = null;
    };
    v.current = () => {
      x.current !== null && cancelAnimationFrame(x.current), x.current = null, v.current = null;
    }, x.current = requestAnimationFrame(Z);
  }, [l, u, b, N]), H = fe(() => {
    const M = k0(n);
    M !== null && A(M);
  }, [n, A]), S = fe((M, P = "auto") => {
    const C = v0(n, M);
    if (C !== null) {
      if (P === "animated") {
        A(C);
        return;
      }
      b(), u(C), N();
    }
  }, [n, u, N, b, A]);
  return { isWeek: o, toggle: H, scrollTo: S };
}
function bt({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: s,
  disabled: o = !1,
  emphasis: i = "primary",
  describedBy: l,
  caption: u,
  onRetry: h,
  leadingContent: c,
  leading: p = !0,
  trailing: f,
  className: g,
  id: x,
  style: v,
  ref: N,
  ...y
}) {
  const b = ys(), k = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, w = ["mds-action-bar", p ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: N,
      id: x,
      style: { ...k, ...v },
      className: w,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        c ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: c }) : null,
        u ? h ? /* @__PURE__ */ t(Te, { variant: "text", onPress: h, className: "mds-action-bar-secondary", children: u }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: u })
        ) : null,
        /* @__PURE__ */ t(
          Te,
          {
            variant: i === "secondary" ? "secondary" : "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: s,
            disabled: o,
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
const t8 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function rr({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  let c = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), c = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-segmented", o].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "segmented-control",
      ...h,
      children: c.map((p) => /* @__PURE__ */ t(
        x0,
        {
          segment: p,
          selected: p.value === n,
          disabled: r || p.disabled === !0,
          onChange: a
        },
        p.value
      ))
    }
  );
}
function x0({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: () => r(e.value), disabled: a }), i = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      "data-ds-check": "segmented-control",
      type: "button",
      className: i,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...o,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const n8 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Os = ["day", "week", "month"];
function y0({
  value: e,
  items: n = Os,
  max: a,
  weekStart: r = 0,
  today: s,
  hideJump: o = !1,
  weekArrows: i,
  trailing: l,
  placement: u = "inline",
  cardTitle: h,
  cardSubtitle: c,
  onChange: p,
  className: f,
  id: g,
  style: x,
  ref: v,
  ...N
}) {
  const [y, b] = j(!1), k = ra(e, r), w = Xe(() => {
    if (s !== void 0) {
      const Z = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (Z) return { year: +Z[1], month: +Z[2], day: +Z[3] };
    }
    return bn();
  }, [s]), A = Ds(k, r, w), H = da(k, r, 1), S = ht(a), M = (() => {
    if (!i || S === void 0) return !1;
    const Z = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i.from);
    return Z ? _e({ year: Number.parseInt(Z[1] ?? "0", 10), month: Number.parseInt(Z[2] ?? "0", 10), day: Number.parseInt(Z[3] ?? "0", 10) }) + 7 > _e(S) : !1;
  })(), P = i ? M : S !== void 0 && _e(_n(H)) > _e(S), C = k.size === "day" || k.size === "week" || k.size === "month" ? n0(k.size, r, w) : void 0, T = u === "inline" && !o && C !== void 0 && !a0(k, C), R = ["mds-period-switcher", u === "card" ? "mds-period-switcher--card" : "", f].filter(Boolean).join(" ");
  return u === "card" ? /* @__PURE__ */ d("div", { ref: v, id: g, style: x, className: R, "data-size": k.size, "data-ds-check": "period-switcher", ...N, children: [
    /* @__PURE__ */ d("div", { className: "mds-period-card-head", children: [
      h !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-title mds-type-title-card mds-truncate", children: h }, h) : null,
      c !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-sub mds-type-label mds-truncate", children: ge({ text: c }) }, c) : null
    ] }),
    /* @__PURE__ */ t(
      Le,
      {
        label: m(i ? "period.srWeekPrev" : yn(k.size, -1)),
        onPress: () => {
          i ? i.onStep(-1) : p?.(da(k, r, -1));
        },
        children: /* @__PURE__ */ t(zt, {})
      }
    ),
    /* @__PURE__ */ t(
      Le,
      {
        label: m(i ? "period.srWeekNext" : yn(k.size, 1)),
        onPress: () => {
          i ? i.onStep(1) : p?.(H);
        },
        disabled: P,
        children: /* @__PURE__ */ t(dt, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken })
  ] }) : /* @__PURE__ */ d("div", { ref: v, id: g, style: x, className: R, "data-size": k.size, "data-ds-check": "period-switcher", ...N, children: [
    /* @__PURE__ */ t(
      Le,
      {
        label: m(i ? "period.srWeekPrev" : yn(k.size, -1)),
        onPress: () => {
          i ? i.onStep(-1) : p?.(da(k, r, -1));
        },
        children: /* @__PURE__ */ t(zt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(N0, { text: A.text }) : /* @__PURE__ */ t(
      w0,
      {
        name: m("period.srName", { spoken: A.spoken }),
        text: A.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      Le,
      {
        label: m(i ? "period.srWeekNext" : yn(k.size, 1)),
        onPress: () => {
          i ? i.onStep(1) : p?.(H);
        },
        disabled: P,
        children: /* @__PURE__ */ t(dt, { size: 24 })
      }
    ),
    T && C ? /* @__PURE__ */ t(
      Te,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => p?.(C),
        children: m(C0(k.size))
      }
    ) : null,
    l,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken }),
    y && n.length > 1 ? /* @__PURE__ */ t(
      A0,
      {
        value: k,
        items: n,
        weekStart: r,
        onResize: (Z) => {
          p?.(Z), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function w0({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("button", { type: "button", className: o, "aria-label": e, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ge({ text: n }) }, n),
    /* @__PURE__ */ t(kt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function N0({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ge({ text: e }) }, e) });
}
function A0({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [o, i] = j(!1), l = Os.filter((u) => n.includes(u)).map((u) => ({
    value: u,
    label: m(S0(u))
  }));
  return /* @__PURE__ */ d(Re, { label: m("period.sheetTitle"), onDismiss: s, children: [
    l.length > 1 ? /* @__PURE__ */ t(
      rr,
      {
        label: m("period.sizeGroup"),
        leading: l,
        value: e.size === "custom" ? "" : e.size,
        onChange: (u) => {
          r(ra({ size: u, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(M0, { armed: o, onArm: () => i(!0) }) : null,
    o ? /* @__PURE__ */ t(bt, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function M0({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = ae({ onPress: n }), s = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: s, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function S0(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function yn(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function C0(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const a8 = [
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
function qs({ label: e, value: n, min: a, max: r, onChange: s, onDismiss: o }) {
  const [i, l] = j(() => {
    const h = ht(n) ?? bn();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), u = i.start.slice(3);
  return /* @__PURE__ */ d(Re, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t(y0, { items: ["month"], value: i, onChange: l }),
    /* @__PURE__ */ t(
      _s,
      {
        className: "mds-date-sheet-grid",
        month: u,
        mode: "single",
        weekStart: 0,
        value: P0(n, u) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && s?.(h)
      },
      u
    )
  ] });
}
function P0(e, n) {
  const a = ht(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function r8({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: o = !1,
  disabled: i = !1,
  state: l = "idle",
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const [g, x] = j(!1), v = [
    "mds-date-field",
    i ? "mds-date-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), N = n !== void 0 ? Ds({ size: "day", start: n }, 0).spoken : void 0, y = N !== void 0 ? m("datePicker.srName", { label: e, date: N }) : e;
  return /* @__PURE__ */ d("span", { ref: p, id: h, style: c, className: v, "data-ds-check": "date-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      H0,
      {
        name: y,
        text: n,
        disabled: i,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        optional: o,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: m("dateQuick.choose") }) : null,
    g ? /* @__PURE__ */ t(
      qs,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (b) => {
          s?.(b), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function H0({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: o,
  optional: i,
  onClearValue: l
}) {
  const { isPressed: u, pressProps: h } = ae({ onPress: s, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    u ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: a,
        ...h,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: ge({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(pn, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    i && o ? /* @__PURE__ */ t(Le, { label: m("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
const s8 = [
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
function ca(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function i8({
  label: e,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: o,
  disabled: i = !1,
  state: l = "idle",
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const [g, x] = j(!1), v = a.some((k) => k.value === n), N = n !== void 0 && !v ? n : void 0, y = (k) => {
    const w = ca(k), A = ca(r), H = ca(s);
    return !!(Number.isFinite(w) && Number.isFinite(A) && w < A || Number.isFinite(w) && Number.isFinite(H) && w > H);
  }, b = [
    "mds-date-quick",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: h,
      style: c,
      className: b,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...f,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-date-quick-row", children: [
          a.map((k) => /* @__PURE__ */ t(
            B0,
            {
              item: k,
              selected: k.value === n,
              disabled: i || y(k.value),
              onChange: o
            },
            k.value
          )),
          /* @__PURE__ */ t(
            T0,
            {
              customDate: N,
              disabled: i,
              onChange: o,
              onOpenSheet: () => x(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        g ? /* @__PURE__ */ t(
          qs,
          {
            label: m("dateQuick.other"),
            value: N,
            min: r,
            max: s,
            onChange: (k) => {
              o?.(k), x(!1);
            },
            onDismiss: () => x(!1)
          }
        ) : null
      ]
    }
  );
}
function B0({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: () => r?.(e.value), disabled: a }), i = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "radio",
      className: i,
      "aria-checked": n,
      "aria-label": m("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...o,
      children: [
        n ? /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function T0({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = e !== void 0, { isPressed: o, pressProps: i } = ae({
    onPress: () => s ? a?.(e) : r(),
    disabled: n
  }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    s ? "mds-filter-chip--selected" : "",
    o ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": s,
      "aria-label": s ? e : m("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: s ? /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: ge({ text: e }) })
      ] }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ t(pn, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const o8 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Z0(e) {
  return e < 10 ? `0${e}` : String(e);
}
function zs(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = a < 12, i = `${a % 12 === 0 ? 12 : a % 12}:${Z0(r)}`;
  return {
    text: `${i} ${m(s ? "time.am" : "time.pm")}`,
    spoken: `${i} ${m(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Sr = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function l8({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: o,
  disabled: i = !1,
  state: l = "idle",
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const [g, x] = j(!1), v = n !== void 0 ? zs(n) : void 0, N = [
    "mds-time-field",
    i ? "mds-time-field--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: p, id: h, style: c, className: N, "data-ds-check": "time-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      L0,
      {
        label: e,
        formatted: v,
        disabled: i,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        onClearValue: () => o?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: m("timePicker.choose") }) : null,
    g ? /* @__PURE__ */ t(
      $0,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (y) => {
          o?.(y), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function L0({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: o,
  onClearValue: i
}) {
  const { isPressed: l, pressProps: u } = ae({ onPress: s, disabled: a }), h = n ? m("timePicker.srName", { label: e, time: n.spoken }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": h,
        disabled: a,
        "data-ds-exempt": "",
        ...u,
        children: [
          n ? (
            /* ع4: العزل للأرقام وحدها (bdi dir="ltr" عبر IsolatedText) — الحرف
              ص/م خارجه في سياق RTL فيقع على يسار الرقم؛ عزل السطر كله بـltr
                كان يقلب الصيغة «ص 4:00». */
            /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: ge({ text: n.text }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(ea, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    o ? /* @__PURE__ */ t(Le, { label: m("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function $0({
  label: e,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: o,
  onDismiss: i
}) {
  const [l, u] = j(n), [h, c] = j(n !== void 0 && n >= 720 ? "pm" : "am"), p = l !== void 0 ? zs(l) : void 0, f = h === "am", g = j0(a), x = (b) => (r === void 0 || b >= r) && (s === void 0 || b <= s), v = (b) => g.some((k) => x(ma(b, k, f))), N = (b) => Sr.some((k) => x(ma(k, b, f))), y = () => {
    l !== void 0 && o(l);
  };
  return /* @__PURE__ */ d(Re, { variant: "form", label: e, onDismiss: i, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: p ? ge({ text: p.text }) : m("money.missing") }) }),
    /* @__PURE__ */ t(
      rr,
      {
        label: m("time.periodGroup"),
        leading: [
          { value: "am", label: m("time.am") },
          { value: "pm", label: m("time.pm") }
        ],
        value: h,
        onChange: (b) => {
          if (c(b === "pm" ? "pm" : "am"), l === void 0) return;
          const k = Math.floor(l / 60), w = k % 12 === 0 ? 12 : k % 12, A = b === "pm" ? 12 : 0, H = w % 12 + A;
          u(H * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      Cr,
      {
        title: m("time.hour"),
        options: Sr.map((b) => ({
          value: String(b),
          label: String(b),
          disabled: !v(b)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (b) => {
          const k = Number.parseInt(b, 10), w = l === void 0 ? 0 : l % 60;
          u(ma(k, w, f));
        }
      }
    ),
    /* @__PURE__ */ t(
      Cr,
      {
        title: m("time.minutes"),
        options: g.map((b) => ({
          value: String(b),
          label: b < 10 ? `0${b}` : String(b),
          disabled: !N(b)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (b) => {
          const k = Number.parseInt(b, 10), w = l === void 0 ? 12 : Math.floor(l / 60);
          u(w * 60 + k);
        }
      }
    ),
    /* @__PURE__ */ t(bt, { label: m("timePicker.apply"), onPress: y, disabled: l === void 0, leading: !0 })
  ] });
}
function ma(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function j0(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Cr({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ d("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ t(
      R0,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function R0({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: () => a(e.value), disabled: e.disabled }), o = [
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
      className: o,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const d8 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function E0(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function V0(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function $a(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(E0(a)), r === 30 && a > 0 ? s.push(m("duration.half")) : r > 0 && s.push(`${a > 0 ? m("duration.and") : ""}${V0(r)}`), s.join(" ");
}
const I0 = [15, 30, 45, 60, 90, 120, 180, 240];
function c8({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: o,
  disabled: i = !1,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const [f, g] = j(!1), x = [
    "mds-duration-field",
    i ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: c, id: u, style: h, className: x, "data-ds-check": "duration-picker", ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      D0,
      {
        label: e,
        text: n !== void 0 ? $a(n) : void 0,
        disabled: i,
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => o?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ t(
      F0,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (v) => {
          o?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function D0({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: i, pressProps: l } = ae({ onPress: r, disabled: a }), u = n ? m("durationPicker.srName", { label: e, duration: n }) : e, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ t(Le, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function F0({
  label: e,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: o,
  onDismiss: i
}) {
  const [l, u] = j(n), h = l !== void 0 ? $a(l) : void 0;
  return /* @__PURE__ */ d(Re, { label: e, onDismiss: i, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? m("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: I0.map((c) => /* @__PURE__ */ t(
      _0,
      {
        label: $a(c),
        selected: l === c,
        onChange: () => u(c)
      },
      c
    )) }),
    /* @__PURE__ */ d("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ t(
        Es,
        {
          label: m("duration.other"),
          value: l,
          min: a,
          max: r,
          step: s,
          onChange: (c) => u(Math.min(Math.max(c, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ t(
      bt,
      {
        label: m("durationPicker.apply"),
        onPress: () => l !== void 0 && o(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function _0({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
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
      className: o,
      "aria-checked": n,
      "aria-label": e,
      "data-ds-exempt": "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const m8 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function sr({
  label: e,
  icon: n,
  trailing: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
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
const u8 = ["default", "withIcon", "withAction"], O0 = {
  done: Oo,
  waiting: zo
};
function q0(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function qe({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: s,
  children: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = s === "done" || s === "waiting" ? O0[s] : null, [f, g] = j(
    r ? "loading" : "loaded"
  ), [x, v] = j(r);
  x !== r && (v(r), g(r ? "loading" : "loaded"));
  const N = !!r && f !== "failed", y = o ? void 0 : a ? q0(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: h, id: l, style: u, className: b, "aria-hidden": "true", "data-ds-check": "entity-mark", ...c, children: [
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
    ) : o ?? (y ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: y }) : null),
    p ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(p, { size: 14 }) }) : null
  ] });
}
const h8 = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function z0(e, n) {
  if (n) return Be.landed.reduced.hold + Be.landed.reduced.fade;
  const a = Be.landed[e];
  return a.hold + a.fade;
}
function W0(e, n, a) {
  const [r, s] = j(!1);
  Q(() => {
    if (typeof window.matchMedia != "function") return;
    const i = window.matchMedia("(prefers-reduced-motion: reduce)"), l = () => s(ta());
    return l(), i.addEventListener("change", l), () => i.removeEventListener("change", l);
  }, []);
  const o = B(() => {
  });
  Q(() => {
    o.current = a;
  }, [a]), Q(() => {
    if (!e) return;
    const i = z0(n, r), l = window.setTimeout(() => o.current(), i);
    return () => window.clearTimeout(l);
  }, [e, n, r]);
}
function vt(e, n) {
  W0(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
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
function Pr(e) {
  return e != null && typeof e != "string";
}
function Hr(e) {
  if (e == null || typeof e != "object" || !("props" in e)) return !1;
  const n = e.props;
  return n ? "onPress" in n || "onClick" in n : !1;
}
function wt({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  highlight: o,
  trailing: i,
  selected: l = !1,
  danger: u = !1,
  layout: h = "wrap",
  onPress: c,
  landed: p = !1,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: x,
  disabled: v = !1,
  className: N,
  id: y,
  style: b,
  ref: k,
  ...w
}) {
  const { isPressed: A, pressProps: H } = ae({ onPress: () => c?.(), disabled: v }), S = c !== void 0, M = i != null && typeof i == "object" && (Array.isArray(i) ? i.some(Hr) : Hr(i));
  vt(p, f);
  const P = [
    "mds-object-row",
    Pr(e) ? "mds-object-row--icon" : "",
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof e == "string" ? "mds-object-row--mark" : "",
    A ? "mds-object-row--pressed" : "",
    p ? "mds-object-row--landed" : "",
    l ? "mds-object-row--current" : "",
    v ? "mds-object-row--disabled" : "",
    S ? "" : "mds-object-row--passive",
    h === "share" ? "mds-object-row--share" : "",
    /* ع5 (COMPONENTS-AUDIT-20261225): الصف التدميري — العنوان
       بلون problem-fg (نُقل من قواعد المحاكاة الجانبية). */
    u ? "mds-object-row--danger" : "",
    N
  ].filter(Boolean).join(" "), C = S && !M ? "button" : "div", T = /* @__PURE__ */ d(ee, { children: [
    e === void 0 || e === !1 ? null : Pr(e) ? (
      /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
         icon 20 in text-secondary — no 44 mark box, a row-plain height. */
      /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
    ) : (
      /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
         string leading = the letter) — an operational row never grows
         an EntityMark from its label by default. */
      /* @__PURE__ */ t(
        qe,
        {
          size: "md",
          tone: n,
          value: typeof e == "string" ? e : void 0
        }
      )
    ),
    /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && o && a.includes(o) ? a.split(o).flatMap((I, $, D) => [
        I,
        $ < D.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: o }, $) : null
      ]) : a }),
      r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof r == "string" ? ge({ text: r }) : r }) : null
    ] })
  ] }), R = /* @__PURE__ */ d(ee, { children: [
    s !== void 0 ? /* @__PURE__ */ t(
      "span",
      {
        className: [
          "mds-object-row-value",
          "mds-type-amount-row",
          /* القرار 21 (#51): «والمجموع بلونه» — a plain
           * rides the same accent as the label's word. */
          o && typeof s == "string" ? "mds-object-row-value--hl" : ""
        ].filter(Boolean).join(" "),
        children: typeof s == "string" ? (
          /* ع4: أرقام القيمة وحدها في العزل المشترك (IsolatedText) والحرف
              ص/م أو الكلمة العربية خارجه — عزل السطر كله بـbdi ltr كان
              يقلب «11:00 ص» إلى «ص 11:00» ويعكس ترتيب أي قيمة تحمل
              كلمة عربية. */
          ge({ text: s })
        ) : (
          /* A Money node renders itself (its own LTR isolation, sign,
             unit and hidden-amounts behaviour) — never re-wrapped. */
          s
        )
      }
    ) : null,
    i ? (
      /* conf97 ب1-1: مصفوفة trailing — كل عنصر في span مستقل
       *  داخل span العمود (.mds-object-row-end بalign-items:
       *  flex-end) فتصفّ حواف كل العناصر على خط واحد من
       *  جهة نهاية الصف (المبلغ والشارة وزر «دفعت» في
       *  مواعيد الدفع). الرسم القديم كان يلفّ المصفوفة
       *  كلها داخل .mds-object-row-time واحد — بلوك نص،
       *  سطوره منسّقة لجهة بداية السطر فتفاوتت البدايات.
       *  السلسلة الواحدة تبقى كما كانت تمامًا. */
      Array.isArray(i) ? i.filter((I) => I != null && I !== !1).map((I, $) => /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof I == "string" ? ge({ text: I }) : I }, $)) : /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof i == "string" ? ge({ text: i }) : i })
    ) : null
  ] }), Z = M && S ? /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: (
        /* 204: منطقة الصف تحمل شكل ضغطها الخاص — صنف الضغط على الزر
            نفسه فيرى الفاحص تغير أسلوبه المحسوب (خلفية surface-pressed
            فوق رسم الجذر نفسه فلا يتغير الشكل المرئي). */
        "mds-object-row-area" + (A ? " mds-object-row-area--pressed" : "")
      ),
      disabled: v,
      ...H,
      children: T
    }
  ) : /* @__PURE__ */ t(ee, { children: T });
  return /* @__PURE__ */ d(
    C,
    {
      ref: k,
      id: y,
      style: b,
      type: C === "button" ? "button" : void 0,
      className: P,
      disabled: C === "button" ? v : void 0,
      ...S && !M ? H : {},
      "aria-current": l ? "true" : void 0,
      "data-ds-check": "object-row",
      "data-ds-row": "",
      ...pt({ id: y, landed: p, presence: g }),
      onAnimationEnd: jt(x),
      ...w,
      children: [
        Z,
        s !== void 0 || i ? /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: R }) : null
      ]
    }
  );
}
const p8 = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function oe({
  variant: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...o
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
      ...o
    }
  );
}
const f8 = ["body", "caption", "hero", "mark"], U0 = [0, 1, 2];
function g8({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: o,
  disabled: i = !1,
  state: l = "idle",
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const [g, x] = j(!1), v = [
    "mds-party-field",
    i ? "mds-party-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), N = n !== void 0 ? m("party.srName", { label: e, name: n.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ d("span", { ref: p, id: h, style: c, className: v, "data-ds-check": "party-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      G0,
      {
        name: N,
        party: n,
        disabled: i,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        onClearValue: () => o?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: m("party.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Y0,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (y) => {
          o?.(y), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function G0({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: o,
  onClearValue: i
}) {
  const { isPressed: l, pressProps: u } = ae({ onPress: s, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": e,
        disabled: a,
        ...u,
        children: n ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t(qe, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    o ? /* @__PURE__ */ t(Le, { label: m("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ t(Tt, { size: 20 }) }) : null
  ] });
}
function Y0({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: o,
  onDismiss: i
}) {
  const [l, u] = j(""), h = B(null);
  Q(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const c = l.trim().toLowerCase(), p = c ? a.filter((v) => v.label.toLowerCase().includes(c)) : a, f = c && a.some((v) => v.label.trim().toLowerCase() === c), g = l.trim(), x = g !== "" && !f;
  return /* @__PURE__ */ t(Re, { label: e, onDismiss: i, children: /* @__PURE__ */ d("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Ls,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: l,
        onChange: u
      }
    ),
    s ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: U0.map((v) => /* @__PURE__ */ d("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(oe, { variant: "mark" }),
      /* @__PURE__ */ d("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] })
    ] }, v)) }) : p.length === 0 && !x ? a.length === 0 ? /* @__PURE__ */ t(sr, { label: m("party.empty") }) : null : /* @__PURE__ */ d("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      x ? /* @__PURE__ */ t(
        K0,
        {
          name: g,
          role: r,
          onPick: () => o({ value: g, label: g })
        }
      ) : null,
      p.map((v) => /* @__PURE__ */ t(
        X0,
        {
          party: v,
          selected: n?.value === v.value,
          onPick: () => o(v)
        },
        v.value
      ))
    ] })
  ] }) });
}
function X0({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: o, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    wt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(Me, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(We, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function K0({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), i = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", l = m("party.add", { name: e, role: m(i) }), u = m("party.srAdd", { name: e, role: m(i) });
  return /* @__PURE__ */ d(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: o,
      "aria-label": u,
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Fn, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const b8 = [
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
function k8({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: o = !1,
  state: i = "idle",
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const [f, g] = j(!1), x = [
    "mds-fund-picker",
    o ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: c, id: u, style: h, className: x, "data-count": n.length, "data-ds-check": "fund-picker", ...p, children: [
    n.length === 1 ? /* @__PURE__ */ t(Q0, { fund: n[0], direction: r, disabled: o, onOpen: () => g(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      J0,
      {
        label: e,
        items: n,
        value: a,
        disabled: o,
        onChange: s
      }
    ) : /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t(
      t1,
      {
        label: e,
        fund: n.find((v) => v.value === a),
        disabled: o,
        onOpen: () => g(!0)
      }
    ) }),
    i === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    f ? /* @__PURE__ */ t(
      n1,
      {
        label: e,
        items: n,
        value: a,
        onPick: (v) => {
          s?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Q0({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: r, disabled: a }), i = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("button", { type: "button", className: i, disabled: a, ...o, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: m(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function J0({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: o } = Oe();
  return /* @__PURE__ */ d("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      "div",
      {
        className: n.length === 2 ? "mds-fund-chips mds-fund-chips--pair" : "mds-fund-chips",
        role: "radiogroup",
        "aria-label": e,
        children: n.map((i) => /* @__PURE__ */ t(
          e1,
          {
            fund: i,
            selected: i.value === a,
            hidden: o,
            disabled: r,
            onChange: () => s?.(i.value)
          },
          i.value
        ))
      }
    )
  ] });
}
function e1({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: o, pressProps: i } = ae({ onPress: s, disabled: r || e.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    o ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let u = e.label;
  if (e.balance !== void 0) {
    const h = je(e.balance, { hidden: a, texts: Ne() });
    u = m("fund.srChip", { name: u, balance: h.aria });
  }
  return e.disabled && (u = m("fund.srChipDisabled", { name: u })), /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": u,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...i,
      children: [
        e.leading !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ d("span", { className: "mds-fund-chip-stack", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
          e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(Me, { value: e.balance }) }) : null
        ] })
      ]
    }
  );
}
function t1({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: r, disabled: a }), i = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: i, "aria-label": e, disabled: a, ...o, children: n ? /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function n1({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ t(Re, { label: e, onDismiss: s, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((o) => {
    const i = o.disabled;
    return /* @__PURE__ */ t(
      wt,
      {
        label: o.label,
        leading: o.leading,
        value: o.balance !== void 0 ? /* @__PURE__ */ t(Me, { value: o.balance }) : void 0,
        trailing: o.value === a ? /* @__PURE__ */ t(We, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: i,
        onPress: i ? void 0 : () => r(o.value)
      },
      o.value
    );
  }) }) });
}
const v8 = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function sa({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  dismissLabel: s,
  onPress: o,
  onDismiss: i,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const f = B(null);
  return Q(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: c,
      id: u,
      style: h,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...p,
      children: /* @__PURE__ */ d(
        Re,
        {
          label: e,
          header: null,
          onDismiss: i,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ d("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(Jn, {}) }) : null,
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ d("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                Te,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: i,
                  children: s ?? m("button.back")
                }
              ),
              /* @__PURE__ */ t(
                Te,
                {
                  variant: r ? "danger" : "primary",
                  className: "mds-confirm-sheet-confirm",
                  onPress: o,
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
const x8 = [
  "default",
  "focused",
  "pressed"
], a1 = {
  done: Ka,
  waiting: As,
  problem: un,
  info: Zo,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: $o
}, r1 = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Ze({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  children: l,
  ...u
}) {
  const h = a1[e], c = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  let p, f;
  if (n === void 0 && l !== null && l !== void 0) {
    const v = [];
    let N;
    bs.forEach(l, (y) => {
      if (typeof y == "string" || typeof y == "number") {
        const b = String(y).trim();
        b && v.push(b);
      } else N === void 0 && Kn(y) && (N = y);
    }), v.length && (p = v.join(" "), f = N);
  }
  const g = n ?? p ?? m(r1[e]);
  return /* @__PURE__ */ t("span", { ref: i, id: s, style: o, className: c, "data-ds-check": "status-badge", ...u, children: /* @__PURE__ */ d("span", { className: "mds-status-badge-content", children: [
    a !== void 0 ? a : f !== void 0 ? f : h ? /* @__PURE__ */ t(h, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: g })
  ] }, e) });
}
const y8 = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], s1 = 5 * 1024 * 1024, ua = "image/jpeg,image/png,image/webp", i1 = ["image/jpeg", "image/png", "image/webp"], Br = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function w8({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: s,
  disabled: o = !1,
  state: i = "idle",
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const [f, g] = j([]), [x, v] = j(void 0), [N, y] = j(void 0), [b, k] = j(void 0), w = B(null), A = B(null), H = ["mds-photo-uploader", o ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), S = B(""), [M, P] = j(""), C = (Z) => {
    if (!Z || Z.length === 0) return;
    const I = [], $ = [];
    for (const D of Array.from(Z)) {
      if (D.size > s1) {
        I.includes("photo.tooBig") || I.push("photo.tooBig");
        continue;
      }
      if (!i1.includes(D.type)) {
        I.includes("photo.badType") || I.push("photo.badType");
        continue;
      }
      if (!r && n.length + $.length >= a) {
        I.includes("photo.tooMany") || I.push("photo.tooMany");
        continue;
      }
      $.push({ value: `${D.name}-${D.size}`, url: URL.createObjectURL(D), state: "uploading" });
    }
    $.length > 0 ? (g(I.filter((D) => D !== "photo.tooMany" || $.length === 0)), S.current = m("photo.srUploading"), P(S.current), s?.(r ? [$[0]] : [...n, ...$]), I.length > 0 && g(I)) : g(I);
  }, T = (Z, I) => {
    const $ = n.findIndex((V) => V.value === Z), D = $ + I;
    if ($ < 0 || D < 0 || D >= n.length) return n;
    const z = [...n];
    return [z[$], z[D]] = [z[D], z[$]], z;
  }, R = n.find((Z) => Z.value === x);
  if (r) {
    const Z = n[0], I = Z && Z.state !== "uploading" && Z.state !== "failed";
    return /* @__PURE__ */ d("div", { ref: c, id: u, style: h, className: H, ...p, children: [
      /* @__PURE__ */ d("div", { className: "mds-photo-single", children: [
        Z ? /* @__PURE__ */ t(
          Zr,
          {
            item: Z,
            index: 0,
            total: 1,
            disabled: o,
            dragging: !1,
            single: !0,
            onMenu: () => v(Z.value),
            onRetry: () => s?.(
              n.map(($) => $.value === Z.value ? { ...$, state: "uploading" } : $)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Tr, { disabled: o, onOpen: () => w.current?.click(), single: !0 }),
        I ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          Te,
          {
            variant: "secondary",
            size: "sm",
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => w.current?.click(),
            children: m("photo.changePhoto")
          }
        ) }) : Z ? null : /* @__PURE__ */ d("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            Te,
            {
              variant: "secondary",
              size: "sm",
              disabled: o,
              "data-ds-exempt": o ? void 0 : "",
              onPress: () => A.current?.click(),
              children: m("photo.shootNow")
            }
          ),
          /* @__PURE__ */ t(
            Te,
            {
              variant: "secondary",
              size: "sm",
              disabled: o,
              "data-ds-exempt": o ? void 0 : "",
              onPress: () => w.current?.click(),
              children: m("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map(($) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: m(Br[$]) }, $)) }) : null,
      i === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: w,
          type: "file",
          accept: ua,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: o,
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
          accept: ua,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: o,
          onChange: ($) => {
            C($.target.files), $.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ d("div", { ref: c, id: u, style: h, className: H, ...p, children: [
    /* @__PURE__ */ d("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Tr,
        {
          disabled: o,
          onOpen: () => w.current?.click()
        }
      ) : null,
      n.map((Z, I) => /* @__PURE__ */ t(
        Zr,
        {
          item: Z,
          index: I,
          total: n.length,
          disabled: o,
          dragging: b === Z.value,
          onMenu: () => v(Z.value),
          onRetry: () => s?.(
            n.map(($) => $.value === Z.value ? { ...$, state: "uploading" } : $)
          ),
          onDragStart: () => k(Z.value),
          onDragOver: ($) => {
            if ($ !== Z.value) {
              const D = n.findIndex((V) => V.value === Z.value), z = n.findIndex((V) => V.value === $);
              if (D >= 0 && z >= 0) {
                const V = [...n];
                [V[D], V[z]] = [V[z], V[D]], s?.(V);
              }
            }
          },
          onDragEnd: () => k(void 0)
        },
        Z.value
      ))
    ] }),
    f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((Z) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: m(Br[Z]) }, Z)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: w,
        type: "file",
        accept: ua,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: o,
        onChange: (Z) => {
          C(Z.target.files), Z.target.value = "";
        }
      }
    ),
    R ? /* @__PURE__ */ t(Re, { label: e, onDismiss: () => v(void 0), children: /* @__PURE__ */ d("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      ha(R, n) > 0 ? /* @__PURE__ */ t(wn, { label: m("photo.makeCover"), onPress: () => {
        s?.([R, ...n.filter((Z) => Z.value !== R.value)]), v(void 0);
      } }) : null,
      ha(R, n) > 0 ? /* @__PURE__ */ t(wn, { label: m("photo.moveEarlier"), onPress: () => {
        s?.(T(R.value, -1)), v(void 0);
      } }) : null,
      ha(R, n) < n.length - 1 ? /* @__PURE__ */ t(wn, { label: m("photo.moveLater"), onPress: () => {
        s?.(T(R.value, 1)), v(void 0);
      } }) : null,
      /* @__PURE__ */ t(wn, { label: m("photo.delete"), danger: !0, onPress: () => {
        y(R.value), v(void 0);
      } })
    ] }) }) : null,
    N ? /* @__PURE__ */ t(
      sa,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          s?.(n.filter((Z) => Z.value !== N)), y(void 0);
        },
        onDismiss: () => y(void 0)
      }
    ) : null
  ] });
}
function ha(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Tr({ disabled: e, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: s } = ae({ onPress: n, disabled: e }), o = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: o,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...s,
      children: [
        /* @__PURE__ */ t(er, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function Zr({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  single: o,
  onMenu: i,
  onRetry: l,
  onDragStart: u,
  onDragOver: h,
  onDragEnd: c
}) {
  const p = n === 0 && !o, f = e.state === "uploading", g = e.state === "failed", x = o ? m("photo.srSingle") : p ? m("photo.srTileCover", { index: n + 1, total: a, cover: m("photo.cover") }) : m("photo.srTile", { index: n + 1, total: a }), { pressProps: v } = ae({
    onPress: () => {
    },
    onLongPress: o ? void 0 : u,
    disabled: r || f
  }), N = [
    "mds-photo-tile",
    o ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    f ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return Q(() => {
    if (g) {
      const y = document.createElement("span");
      y.className = "mds-visually-hidden", y.setAttribute("role", "alert"), y.textContent = m("photo.srFailed"), document.body.appendChild(y);
      const b = window.setTimeout(() => y.remove(), 100);
      return () => {
        window.clearTimeout(b), y.remove();
      };
    }
  }, [g]), /* @__PURE__ */ d(
    "div",
    {
      className: N,
      role: o ? void 0 : "listitem",
      "aria-label": g ? m("photo.srTileFailed", { name: x }) : x,
      onPointerOver: !o && s ? (y) => {
        const b = y.currentTarget.dataset.photo;
        b && h(b);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...s ? {} : v, onPointerUp: s ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Ze, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !f && !g && !o ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Le, { label: m("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ja, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Le, { label: m("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Qa, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function wn({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: o, ...s, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const N8 = [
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
], Lr = 60, o1 = 50, l1 = 10, d1 = [0.4, 0.7, 1, 0.6, 0.35];
function Nn({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: o = !0,
  presentation: i = "bar",
  recording: l,
  capture: u,
  transcript: h,
  onRecordingChange: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const [N, y] = j("off"), [b, k] = j(!1), [w, A] = j(0), [H, S] = j(!0), [M, P] = j(void 0), [C, T] = j(""), R = B(null), Z = B(null), I = B(null), $ = B(null), D = B(!1), z = l === !0 && !b, V = N !== "off" || z, E = N === "live" || z && u === !0, G = (h ?? "").trim(), O = [
    "mds-voice-input",
    r ? "mds-voice-input--disabled" : "",
    i === "inline" ? "mds-voice-input--inline" : "",
    V ? "mds-voice-input--recording" : "",
    p
  ].filter(Boolean).join(" ");
  Q(() => {
    if (l === !0)
      return () => {
        k(!1);
      };
  }, [l]), Q(() => {
    if (!V) return;
    const F = window.setTimeout(() => A(0), 0);
    return () => window.clearTimeout(F);
  }, [V]);
  const J = B(!1);
  Q(() => {
    const F = V && !J.current, te = !V && J.current;
    J.current = V, F ? (D.current = !1, c?.(!0), E || requestAnimationFrame(() => Z.current?.focus())) : te && !D.current && c?.(!1, "cancelled");
  }, [V]);
  const se = B(!1);
  Q(() => {
    const F = E && !se.current;
    se.current = E, F && (c?.(!0, "started"), requestAnimationFrame(() => I.current?.focus()));
  }, [E]);
  const be = B(!1);
  Q(() => {
    be.current || (be.current = !0, V || c?.(!1));
  }, []), Q(() => {
    if (!E) return;
    const F = window.setInterval(() => {
      A((te) => Math.min(te + 1, Lr));
    }, 1e3);
    return () => window.clearInterval(F);
  }, [E]);
  const ue = () => {
    const F = e ?? "";
    return F === "" ? G : `${F} ${G}`;
  }, X = (F = !1) => {
    if (y("off"), k(!0), A(0), F && P(m("voice.endedAtMinute")), G === "")
      S(!1);
    else {
      const te = ue();
      a?.(te), S(!0), T(m("voice.reviewAnnouncement").replace("{text}", te)), i === "bar" && requestAnimationFrame(() => $.current?.focus());
    }
    D.current = !0, c?.(!1, "ended");
  };
  Q(() => {
    if (E) {
      if (w >= Lr) {
        const F = window.setTimeout(() => X(!0), 0);
        return () => window.clearTimeout(F);
      }
      if (w >= l1 && G === "") {
        const F = window.setTimeout(() => {
          y("off"), k(!0), A(0), S(!1), D.current = !0, c?.(!1, "ended");
        }, 0);
        return () => window.clearTimeout(F);
      }
    }
  }, [w, E, G]);
  const he = B(!1);
  Q(() => {
    const F = r && !he.current;
    if (he.current = r, !F || !E || z) return;
    const te = window.setTimeout(() => {
      y("off"), k(!0), A(0), D.current = !0, c?.(!1, "cancelled");
    }, 0);
    return () => window.clearTimeout(te);
  }, [r, E]);
  const ye = () => {
    y("off"), k(!0), A(0), D.current = !0, c?.(!1, "cancelled");
  }, Ae = () => {
    S(!0), P(void 0), T(""), y("live");
  }, $e = `${Math.floor(w / 60)}:${String(w % 60).padStart(2, "0")}`, pe = w >= o1, q = G !== "" ? h : m("voice.recordingWord"), ke = m(E ? "voice.recording" : "voice.moment"), de = E ? m("voice.started") : V ? "" : C, le = (F) => /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t(
      Le,
      {
        ref: Z,
        label: m("voice.cancel"),
        onPress: ye,
        disabled: r,
        className: "mds-voice-cancel",
        children: /* @__PURE__ */ t(Gt, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("div", { className: F ? "mds-voice-inline" : "mds-voice-bar-body", role: "status", "aria-label": ke, children: E ? /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: d1.map((te, me) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": te }, me)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: q }),
      /* @__PURE__ */ d(
        "span",
        {
          className: pe ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption",
          "aria-hidden": "true",
          children: [
            $e,
            pe ? ` ${m("voice.tenLeft")}` : ""
          ]
        }
      )
    ] }) : /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: m("voice.moment") }) }),
    E ? /* @__PURE__ */ t(
      Le,
      {
        ref: I,
        label: m("voice.stop"),
        onPress: () => X(!1),
        disabled: r,
        className: "mds-voice-finish",
        children: /* @__PURE__ */ t(Hs, { size: 24 })
      }
    ) : null
  ] });
  return /* @__PURE__ */ d("div", { ref: x, id: f, style: g, className: O, "data-ds-check": "voice-input", ...v, children: [
    V ? i === "inline" ? (
      /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
       * place — the host's box is the surface (no bar floor). */
      le(!0)
    ) : /* @__PURE__ */ t("div", { className: "mds-voice-bar", role: "status", "aria-label": ke, children: le(!1) }) : /* @__PURE__ */ d("div", { className: "mds-voice-row", children: [
      o ? /* @__PURE__ */ t(Le, { label: m("voice.start"), onPress: Ae, disabled: r || s || n === "loading", children: /* @__PURE__ */ t(Ps, { size: 24 }) }) : null,
      i === "bar" && (e !== void 0 || !H || w > 0) ? /* @__PURE__ */ d("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          aa,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: R
          }
        ),
        /* @__PURE__ */ t(Te, { variant: "primary", ref: $, onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    H ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    M ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: M }) : null,
    s ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    o ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.unsupported") }),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: de })
  ] });
}
const A8 = [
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
], $r = L("quality.slide-confirm-ratio"), c1 = L("motion.hold-confirm.ms"), m1 = L("motion.press-cancel-px");
function u1() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const h1 = { max: 0, direction: "rtl" };
function M8({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const h = B(null), c = B(null), [p, f] = j(0), [g, x] = j(!1), [v, N] = j(!1), [y, b] = j(!1), [k, w] = j(h1), [A, H] = j(!1), S = B({ x: 0, moved: !1 }), M = B(void 0), P = fe(() => {
    const X = h.current?.getBoundingClientRect(), he = c.current?.getBoundingClientRect();
    if (!X || !he || X.width <= he.width) return k;
    const ye = {
      max: X.width - he.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ye.max !== k.max || ye.direction !== k.direction) && w(ye), ye;
  }, [k]);
  Se(() => {
    P();
  }), Se(() => {
    if (typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(() => P());
    return h.current && X.observe(h.current), () => X.disconnect();
  }, [P]);
  const C = r !== "idle", [T, R] = j(C);
  T !== C && (R(C), C || (f(0), H(!1))), Q(
    () => () => window.clearTimeout(M.current),
    []
  );
  const Z = () => {
    window.clearTimeout(M.current), N(!1), b(!1), H(!0), S.current.moved = !0;
    const X = P();
    f(X.max), n?.();
  }, I = () => {
    N(!0), M.current = window.setTimeout(() => {
      Z();
    }, c1);
  }, $ = () => {
    window.clearTimeout(M.current), N(!1);
  }, D = (X) => {
    a || r !== "idle" || (P(), S.current = { x: X.clientX, moved: !1 }, H(!1), x(!0), X.currentTarget.setPointerCapture?.(X.pointerId), I());
  }, z = (X) => {
    if (!g) return;
    const he = X.clientX - S.current.x;
    Math.abs(he) > m1 && (S.current.moved = !0, $());
    const ye = k.direction === "rtl" ? -he : he, Ae = Math.min(Math.max(ye, 0), k.max);
    f(Ae);
  }, V = (X, he) => {
    if (!g || (X.currentTarget.releasePointerCapture?.(X.pointerId), x(!1), $(), A)) return;
    const ye = k.max > 0 ? p / k.max : 0;
    he && ye >= $r ? (f(k.max), Z()) : (he || (S.current.moved = !1), f(0));
  }, E = () => {
    if (S.current.moved) {
      S.current.moved = !1;
      return;
    }
    a || r !== "idle" || g || A || ($(), b(!0));
  }, G = (X) => {
    h.current = X, typeof l == "function" ? l(X) : l && (l.current = X);
  }, O = C || A ? k.max : p, J = k.max > 0 ? O / k.max : 0, se = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    g ? "mds-slide-confirm--dragging" : "",
    v ? "mds-slide-confirm--holding" : "",
    !C && !A && J >= $r && k.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), ue = {
    transform: `translateX(${(k.direction === "rtl" ? -1 : 1) * O}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: g || u1() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: G,
        type: "button",
        id: o,
        style: i,
        className: se,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: E,
        "data-ds-check": "slide-to-confirm",
        ...u,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - J, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ d(
            "span",
            {
              ref: c,
              className: "mds-slide-confirm-handle",
              style: ue,
              onPointerDown: D,
              onPointerMove: z,
              onPointerUp: (X) => V(X, !0),
              onPointerCancel: (X) => V(X, !1),
              children: [
                v ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 24 }) }) : /* @__PURE__ */ t(dt, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ t(
      sa,
      {
        label: e,
        caption: m("slide.confirmCaption"),
        value: m("slide.confirmValue"),
        onPress: Z,
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
const S8 = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function ze({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: s = "regular",
  flip: o = !1,
  onPress: i,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const f = B(null);
  Zs(f);
  const g = i !== void 0, { isPressed: x, pressProps: v } = ae({ onPress: i, disabled: !1 }), N = 'button, a, input, select, textarea, [role="button"]', y = (H) => {
    const S = H.target, M = H.currentTarget;
    if (!S || !M || S === M) return !1;
    for (let P = S; P && P !== M; P = P.parentElement)
      if (P.matches(N)) return !0;
    return !1;
  }, b = g ? {
    onPointerDown: (H) => {
      y(H) || v.onPointerDown(H);
    },
    onPointerMove: v.onPointerMove,
    onPointerUp: v.onPointerUp,
    onPointerCancel: v.onPointerCancel
  } : {}, k = g ? (H) => {
    (H.key === "Enter" || H.key === " ") && (H.preventDefault(), i?.());
  } : void 0, w = (H) => {
    f.current = o ? H : null, typeof c == "function" ? c(H) : c && (c.current = H);
  }, A = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    s === "list" ? "mds-surface--list" : "",
    g ? "mds-surface--pressable" : "",
    x ? "mds-surface--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: o ? w : c,
      id: u,
      style: h,
      className: A,
      "data-ds-check": "surface",
      role: g ? "button" : void 0,
      tabIndex: g ? 0 : void 0,
      onKeyDown: k,
      ...b,
      ...p,
      children: [
        n || a ? /* @__PURE__ */ d("div", { className: "mds-surface-header", children: [
          n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
          a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
        ] }) : null,
        e
      ]
    }
  );
}
const C8 = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function pa({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: o = "idle",
  disabled: i = !1,
  optional: l = !1,
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const g = [
    "mds-field",
    "mds-text-field",
    o === "error" ? "mds-text-field--error" : "",
    i ? "mds-text-field--disabled mds-field--disabled" : "",
    u
  ].filter(Boolean).join(" "), x = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ d("span", { ref: p, id: h, style: c, className: g, "data-ds-check": "text-field", ...f, children: [
    /* @__PURE__ */ d("label", { className: "mds-text-field-label mds-type-label", htmlFor: x, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: x,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: i,
        placeholder: s,
        "aria-label": h ? void 0 : e,
        "aria-invalid": o === "error" || void 0,
        onChange: (v) => r?.(v.target.value)
      }
    ),
    n ? /* @__PURE__ */ d("span", { className: o === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      o === "error" ? /* @__PURE__ */ t(un, { size: 14 }) : null,
      /* @__PURE__ */ t("span", { children: ge({ text: n }) })
    ] }) : null
  ] });
}
const P8 = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function fa(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const p1 = /\D+/g;
function f1(e) {
  const n = e.replace(p1, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const g1 = /^\d+(?:\.\d{1,3})?$/;
function b1(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !g1.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function jr(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function H8({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  model: i = "range",
  firstFrom: l,
  minItems: u,
  maxItems: h,
  lockStructure: c = !1,
  unitForms: p,
  className: f,
  id: g,
  style: x,
  ref: v,
  ...N
}) {
  const y = i === "from", b = y ? a.map((W) => ({ ...W, to: void 0 })).sort((W, _) => W.from - _.from).map((W, _) => _ === 0 && l !== void 0 ? { ...W, from: l } : W) : fa(a), [k, w] = j(null), [A, H] = j(!1), [S, M] = j(""), [P, C] = j(""), [T, R] = j(""), [Z, I] = j(void 0), [$, D] = j(void 0), [z, V] = j(void 0), E = B(0), G = h !== void 0 && b.length >= h, O = u !== void 0 && b.length > 0 && b.length < u, J = !y && (k === "new" || typeof k == "number" && k === b.length - 1), se = k === "new" ? b.length > 0 && b[b.length - 1]?.to !== void 0 ? b[b.length - 1]?.to + 1 : 1 : typeof k == "number" ? b[k]?.from ?? 1 : 1, be = y && (k === 0 || k === "new" && b.length === 0), ue = (W) => {
    const _ = typeof W == "number" ? b[W] : void 0;
    M(_?.to !== void 0 ? String(_.to) : ""), C(_ ? String(_.from) : ""), R(_ && _.price !== null && _.price !== void 0 ? String(_.price) : ""), I(void 0), D(void 0), V(void 0), H(!1), w(W);
  }, X = () => {
    w(null), H(!1);
  }, he = m(k === "new" ? "tier.addRow" : "tier.editRow"), ye = () => k === null || k === "new" ? {} : { prev: b[k - 1], next: b[k + 1] }, Ae = () => {
    const W = b1(P);
    if (W === void 0) {
      D(m("tier.errorNeedStart"));
      return;
    }
    const { prev: _, next: K } = ye();
    if (_ && W <= _.from) {
      D(m("tier.errorAbovePrev", { n: _.from }));
      return;
    }
    if (K && W >= K.from) {
      D(m("tier.errorBelowNext", { n: K.from }));
      return;
    }
    return D(void 0), W;
  }, $e = () => {
    const W = Number(T);
    if (T === "" || !Number.isFinite(W) || W <= 0) {
      V(m("amount.biggerThanZero"));
      return;
    }
    const { prev: _ } = ye();
    if (_ && W > Number(_.price)) {
      V(m("tier.errorPriceAbove", { price: je(_.price, { texts: Ne() }).display }));
      return;
    }
    return V(void 0), W;
  }, pe = () => {
    if (y) {
      const _ = Ae(), K = $e();
      return { ok: _ !== void 0 && K !== void 0 };
    }
    const W = f1(S);
    return W === void 0 ? (I(J ? void 0 : m("tier.errorNeedEnd")), V(T === "" || Number(T) <= 0 ? m("amount.biggerThanZero") : void 0), { ok: !1 }) : W <= se ? (I(m("tier.errorBelow", { min: se })), V(T === "" || Number(T) <= 0 ? m("amount.biggerThanZero") : void 0), { ok: !1 }) : T === "" || Number(T) <= 0 ? (I(void 0), V(m("amount.biggerThanZero")), { ok: !1 }) : (I(void 0), V(void 0), { to: W, ok: !0 });
  }, q = () => {
    if (y) {
      const ce = Ae(), Ce = $e();
      if (ce === void 0 || Ce === void 0 || k === null) return;
      let Y;
      k === "new" ? (E.current += 1, Y = [...b, { value: `tier-${E.current}`, from: 1, price: Ce }]) : Y = b.map((ne, xe) => xe === k ? { ...ne, from: ce, price: Ce } : ne), Y = Y.sort((ne, xe) => ne.from - xe.from).map((ne, xe) => xe === 0 && l !== void 0 ? { ...ne, from: l } : ne), r?.(Y), X();
      return;
    }
    const { to: W, ok: _ } = pe();
    if (!_ || k === null) return;
    const K = Number(T);
    let re;
    k === "new" ? (E.current += 1, re = [
      ...b,
      { value: `tier-${E.current}`, from: 1, to: W, price: K }
    ]) : re = b.map((ce, Ce) => Ce === k ? { ...ce, to: W, price: K } : ce), r?.(fa(re)), X();
  }, ke = () => {
    if (k === null || k === "new" || y && k === 0) return;
    const W = b.filter((_, K) => K !== k);
    r?.(y ? W.sort((_, K) => _.from - K.from) : fa(W)), X();
  }, de = (W) => y ? m("tier.fromRow", { from: W.from, unit: jr(W.from, n, p) }) : W.to === void 0 ? m("tier.rangeUp", { from: W.from }) : `${m("tier.range", { from: W.from, to: W.to })} ${n}`, le = (W) => {
    if (y) {
      const re = m("tier.fromRow", { from: W.from, unit: jr(W.from, n, p) }), ce = je(W.price, { texts: Ne() }).aria;
      return m("tier.srRow", { range: re, price: ce });
    }
    const _ = W.to === void 0 ? m("tier.srRangeUp", { from: W.from }) : `${m("tier.srRange", { from: W.from, to: W.to })} ${n}`, K = je(W.price, { texts: Ne() }).aria;
    return m("tier.srRow", { range: _, price: K });
  }, F = (W) => {
    if (!y || W === 0) return;
    const _ = b[W - 1], K = b[W];
    if (_ && K && K.from <= _.from)
      return m("tier.errorAbovePrev", { n: _.from });
  }, te = !y && b.length > 0 && b[b.length - 1]?.to === void 0, me = [
    "mds-price-tier",
    /* الحارس (فحص المكوّنات 25/12/2026): صنفا الحالة والتعطيل على الجذر
     * كانا ميتين — لا قاعدة لهما في CSS قط (الأشكال الحية على الأبناء:
     * price-tier-loading/-skeleton عند التحميل) — فحُذفا. */
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: v,
      id: g,
      style: x,
      className: me,
      role: "group",
      "aria-label": e,
      "aria-busy": o === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...N,
      children: [
        /* @__PURE__ */ t(mn, { hidden: !1, children: o === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((W) => /* @__PURE__ */ d("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] }, W)) }) : b.length === 0 ? /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s || c,
            "aria-label": m("tier.addFirst"),
            onClick: () => ue("new"),
            children: [
              /* @__PURE__ */ t(Fn, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: m("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(ze, { children: b.map((W, _) => /* @__PURE__ */ d("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: s,
              "aria-label": le(W),
              "data-ds-check": _ === 0 ? "price-tier-row" : void 0,
              onClick: () => ue(_),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: de(W) }),
                /* @__PURE__ */ t(Me, { value: W.price })
              ]
            }
          ),
          F(_) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: F(_) }) : null
        ] }, W.value)) }) }),
        O ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: m("tier.minItemsHint", { count: ln(u, In.tiers) }) }) : null,
        o === "idle" && !c && !te && !G && b.length > 0 ? /* @__PURE__ */ t(
          Te,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ t(Fn, { size: 20 }),
            onPress: () => ue("new"),
            children: m("tier.addRow")
          }
        ) : null,
        k !== null ? /* @__PURE__ */ t(
          Re,
          {
            variant: "form",
            label: he,
            headerActions: k !== "new" && !c && !be && !(u !== void 0 && b.length <= u) ? /* @__PURE__ */ t(
              Le,
              {
                label: m("tier.deleteRow"),
                onPress: () => H(!0),
                children: /* @__PURE__ */ t(xl, { size: 24 })
              }
            ) : void 0,
            onDismiss: X,
            children: /* @__PURE__ */ d("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: y ? $e : void 0,
                  children: /* @__PURE__ */ t(
                    $s,
                    {
                      label: y && p ? m("tier.priceOfUnit", { unit: p.defined }) : m("tier.price"),
                      value: T,
                      state: z ? "error" : "idle",
                      caption: z,
                      onChange: (W) => {
                        R(W), V(void 0);
                      }
                    }
                  )
                }
              ),
              y ? /* @__PURE__ */ t(
                pa,
                {
                  label: m("tier.from"),
                  value: be && l !== void 0 ? String(l) : P,
                  disabled: be || c,
                  inputMode: "decimal",
                  state: $ ? "error" : "idle",
                  caption: $ ?? (be && l !== void 0 ? m("tier.firstFromCaption") : void 0),
                  onChange: (W) => {
                    C(W), D(void 0);
                  },
                  onBlur: Ae
                }
              ) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t(
                  pa,
                  {
                    label: m("tier.from"),
                    value: String(se),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  pa,
                  {
                    label: m("tier.to"),
                    value: S,
                    state: Z ? "error" : "idle",
                    caption: Z ?? (J ? m("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (W) => {
                      M(W), I(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(bt, { label: m("tier.saveRow"), onPress: q })
            ] })
          }
        ) : null,
        A ? /* @__PURE__ */ t(
          sa,
          {
            label: m("tier.confirmTitle"),
            caption: m("tier.confirmCaption"),
            value: m("tier.deleteRow"),
            onPress: ke,
            onDismiss: () => H(!1)
          }
        ) : null
      ]
    }
  );
}
const B8 = [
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
], k1 = "—", v1 = 3;
function x1({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ d("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      k1,
      e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
    ] });
  const n = e.direction !== void 0 && (typeof e.value == "string" || typeof e.value == "number") ? (
    // القرار 85 §2.5: a direction declares the string an amount —
    // Money owns its shape, color and reader text.
    /* @__PURE__ */ t(Me, { value: e.value, direction: e.direction })
  ) : typeof e.value == "string" || typeof e.value == "number" ? (
    // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
    // the container's start alignment (a left-hugging phone broke the
    // value column), while the digits' own order stays LTR.
    /* @__PURE__ */ t("bdi", { dir: "auto", children: e.value })
  ) : e.value;
  return /* @__PURE__ */ d("dd", { className: "mds-key-value-value mds-type-body", children: [
    n,
    e.trailing ? /* @__PURE__ */ t("span", { className: "mds-key-value-trailing", children: e.trailing }) : null
  ] });
}
function y1({
  items: e,
  variant: n = "default",
  columns: a = 1,
  state: r = "idle",
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const h = [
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
      id: o,
      style: i,
      className: h,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...u,
      children: r === "loading" ? Array.from({ length: v1 }, (c, p) => /* @__PURE__ */ d("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(oe, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(oe, { variant: "body" }) })
      ] }, p)) : e.map((c, p) => /* @__PURE__ */ d(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": p === 0 ? n === "icon" ? "key-value-pair-icon" : "key-value-pair" : void 0,
          children: [
            n === "icon" && c.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: c.label })
            ) : /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: c.label }),
            n === "icon" && c.icon ? /* @__PURE__ */ t("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: c.icon }) : null,
            /* @__PURE__ */ t(x1, { item: c })
          ]
        },
        c.label
      ))
    }
  );
}
const T8 = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
];
function Z8({
  heading: e,
  items: n,
  balancesHidden: a = !1,
  belowZeroHint: r,
  state: s = "idle",
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const { hidden: c } = Oe(), p = a || c, f = n.length === 0, g = s === "idle" && !p && n.some((x) => (Number(x.after) || 0) < 0);
  return /* @__PURE__ */ d(
    "dl",
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-before-after", o].filter(Boolean).join(" "),
      "data-ds-check": "before-after",
      "aria-busy": s === "loading" || void 0,
      ...h,
      children: [
        /* @__PURE__ */ t("dt", { className: "mds-before-after-heading mds-type-label-strong", children: e }),
        s === "loading" ? /* @__PURE__ */ d("dd", { className: "mds-before-after-loading", children: [
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] }) : f ? (
          /* §3: «لم تغيّر شيئاً بعد.» — the idle line under the heading. */
          /* @__PURE__ */ t("dd", { className: "mds-before-after-idle mds-type-body", children: m("beforeAfter.idle") })
        ) : /* @__PURE__ */ t("dd", { className: "mds-before-after-rows", children: p ? /* @__PURE__ */ t(mn, { hidden: !0, children: n.map((x) => /* @__PURE__ */ t(Rr, { row: x, hidden: !0 }, x.label)) }) : n.map((x) => /* @__PURE__ */ t(Rr, { row: x, hidden: !1 }, x.label)) }),
        g && r ? /* @__PURE__ */ t("dd", { className: "mds-before-after-hint mds-type-caption", children: r }) : null
      ]
    }
  );
}
function Rr({ row: e, hidden: n }) {
  const a = Number(e.after), r = !n && Number.isFinite(a) && a < 0;
  return /* @__PURE__ */ d("div", { className: "mds-before-after-row", "data-below": r ? "" : void 0, children: [
    /* @__PURE__ */ t("dt", { className: "mds-before-after-name mds-type-label", children: e.label }),
    /* @__PURE__ */ d("dd", { className: "mds-before-after-values", children: [
      /* @__PURE__ */ t(Me, { value: e.now, muted: !0, size: "md", className: "mds-before-after-now" }),
      /* @__PURE__ */ t(fd, { size: 16, className: "mds-before-after-arrow" }),
      /* @__PURE__ */ d("span", { className: "mds-before-after-after", children: [
        /* @__PURE__ */ t(Me, { value: e.after, size: "md", className: "mds-before-after-after-money" }),
        r ? /* @__PURE__ */ t(Ze, { tone: "problem", label: m("beforeAfter.belowZero") }) : null
      ] })
    ] })
  ] });
}
const L8 = [
  "changes",
  "idle",
  "belowZero",
  "hiddenBalances",
  "loading"
], Ws = "—", w1 = 3;
function Us(e) {
  return typeof e == "number" ? !0 : Kn(e) && e.type === Me;
}
function N1(e) {
  const n = e.reduce((r, s) => Math.max(r, s.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let s = !0;
    for (const o of e) {
      const i = o[r];
      if (!(i == null || i === "") && !Us(i)) {
        s = !1;
        break;
      }
    }
    a.push(s);
  }
  return a;
}
function A1({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Ws }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : typeof e == "object" && e !== null && "money" in e ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t(Me, { value: e.money, direction: e.direction }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function $8({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const [u, h] = j(!1), c = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    u ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), p = n.length > 0, f = p ? n[0] : [], g = a === "loading" || a === "empty" ? [] : n.slice(1), x = N1(g), v = a === "empty" || a === "idle" && n.length <= 1, N = Math.max(f.length, 3), y = f.length > 0 ? f.length : 1, b = g.length > 0 && g[0].every((k) => Us(k));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: c,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ t(ze, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (k) => h(k.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ d("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            p ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: f.map((k) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(k) }) }, String(k))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: w1 }, (k, w) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: N }, (A, H) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(oe, { variant: "body" }) }, H)) }, w)) : v ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Ws
              }
            ) }) : g.map((k, w) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": w === 0 && b ? "data-table-row" : void 0,
                children: k.map((A, H) => /* @__PURE__ */ t(A1, { cell: A, numeric: x[H] ?? !1 }, H))
              },
              `${w}-${k.map((A) => typeof A == "object" ? "" : String(A)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const j8 = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function M1({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: s,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = tt(), p = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: u, id: i, style: l, className: p, "data-ds-check": "disclosure", ...h, children: [
    /* @__PURE__ */ d(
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
const R8 = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Er = 5, S1 = 3;
function Gs() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Vr({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const s of e)
    a.push(s.day !== void 0 && s.day !== r), r = s.day;
  return /* @__PURE__ */ t(ee, { children: e.map((s, o) => /* @__PURE__ */ d(Ga, { children: [
    a[o] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: s.day ? ge({ text: s.day }) : null }) : null,
    /* @__PURE__ */ d(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": o === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Gs, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: s.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: ge({ text: s.time }) })
        ]
      }
    )
  ] }, `${n}-${o}-${s.day ?? ""}`)) });
}
function E8({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const [l, u] = j(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), c = n === "loading" ? [] : e.slice(0, Er), p = n === "loading" ? [] : e.slice(Er);
  return /* @__PURE__ */ d(
    "ol",
    {
      ref: o,
      id: r,
      style: s,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...i,
      children: [
        n === "loading" ? Array.from({ length: S1 }, (f, g) => /* @__PURE__ */ d("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Gs, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(oe, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
        ] }, g)) : /* @__PURE__ */ t(Vr, { events: c, keyPrefix: "top" }),
        p.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          M1,
          {
            label: m("activity.fullLog"),
            caption: String(p.length),
            selected: l,
            onChange: u,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(Vr, { events: p, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const V8 = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Ys({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  action: s,
  children: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = o == null, f = s, { isPressed: g, pressProps: x } = ae({ onPress: () => f ? f.onPress() : r?.(), disabled: p }), v = f !== void 0 || !p && r !== void 0, N = fn(gn(n), {
    raw: n
  }), y = ["mds-section", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("section", { ref: h, id: l, style: u, className: y, "data-ds-check": "section", ...c, children: [
    /* @__PURE__ */ d("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: ge({ text: e }) }),
      n !== void 0 ? /* @__PURE__ */ d(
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
      v ? /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", g ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...x,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: f ? f.label : m("button.all") }),
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-icon", children: f?.icon ?? /* @__PURE__ */ t(dt, { size: 16 }) })
          ]
        }
      ) : null
    ] }),
    o
  ] });
}
const I8 = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "withAction",
  "empty"
];
function Zt(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(Zt).join(" ") : Kn(e) ? Zt(e.props.children) : "";
}
function C1({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: () => a?.(e), disabled: n }), { hidden: i } = Oe(), l = [
    "mds-linked-chip",
    !i && e.direction !== void 0 ? `mds-linked-chip--${e.direction}` : "",
    s ? "mds-linked-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": Zt(e.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...o,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function P1({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: s, pressProps: o } = ae({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), { hidden: i } = Oe(), l = [
    "mds-linked-row",
    !i && e.direction !== void 0 ? `mds-linked-row--${e.direction}` : "",
    s ? "mds-linked-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": Zt(e.label),
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        e.trailing ? /* @__PURE__ */ t("span", { className: "mds-linked-row-status", children: e.trailing }) : null
      ]
    }
  );
}
function H1({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: s
}) {
  const [o, i] = j(e[0]?.value ?? ""), [l, u] = j(""), h = l.trim().toLowerCase(), c = n.filter((p) => e.length > 0 && o !== "" && p.mode !== void 0 && p.mode !== o ? !1 : h === "" || Zt(p.label).toLowerCase().includes(h));
  return /* @__PURE__ */ t(Re, { label: m("linked.add"), onDismiss: r, children: /* @__PURE__ */ d("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      rr,
      {
        leading: e.map((p) => ({ value: p.value, label: p.label })),
        value: o,
        onChange: i,
        label: m("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Ls,
      {
        label: m("linked.add"),
        placeholder: m("search.in", { area: m("linked.section") }),
        value: l,
        onChange: u
      }
    ) : null,
    c.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: m("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": m("linked.add"), children: c.map((p) => /* @__PURE__ */ t(Ga, { children: /* @__PURE__ */ t(
      B1,
      {
        item: p,
        linked: a.some((f) => f.value === p.value),
        onPick: () => s(p)
      }
    ) }, p.value)) })
  ] }) });
}
function B1({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: a }), o = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: o,
      "aria-label": Zt(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: m("linked.linked") }) : null
      ]
    }
  );
}
function T1({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(Re, { label: Zt(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": m("linked.unlink"), children: /* @__PURE__ */ t(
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
function D8({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: s,
  onChange: o,
  disabled: i,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const [f, g] = j(!1), [x, v] = j(null);
  if (n === "sm" && e.length === 0)
    return null;
  const N = [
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
      style: h,
      className: N,
      "data-ds-check": "linked-objects",
      ...p,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": m("linked.section"), children: e.map((y, b) => /* @__PURE__ */ t(
        C1,
        {
          item: y,
          disabled: i,
          onPress: s,
          probe: b === 0
        },
        y.value
      )) })
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: u,
      style: h,
      className: N,
      "data-ds-check": "linked-objects",
      ...p,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Ys, { label: m("linked.section"), caption: e.length, children: /* @__PURE__ */ t(ze, { children: e.map((y) => /* @__PURE__ */ t(
          P1,
          {
            item: y,
            disabled: i,
            onPress: s,
            onLongPress: v
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          Te,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(Vl, { size: 20 }),
            disabled: i,
            "data-ds-exempt": i ? void 0 : "",
            onPress: () => g(!0),
            children: m("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ t(
          H1,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => g(!1),
            onLink: (y) => {
              g(!1), o?.([...e, y]);
            }
          }
        ) : null,
        x ? /* @__PURE__ */ t(
          T1,
          {
            item: x,
            onDismiss: () => v(null),
            onUnlink: () => {
              v(null), o?.(e.filter((y) => y.value !== x.value));
            }
          }
        ) : null
      ]
    }
  );
}
const F8 = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Z1 = {
  offline: Ms,
  locked: Dn,
  info: Ss,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: ea,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: Jn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Xs({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: s,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = Z1[e];
  let p = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), p = r.slice(0, 2));
  const f = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    p && p.length > 0 ? "mds-inline-banner--actions" : "",
    o
  ].filter(Boolean).join(" "), g = c ? /* @__PURE__ */ t(c, {}) : null, x = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? ge({ text: n }) : n });
  return !p || p.length === 0 ? /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        g,
        x,
        s ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: s }) : null
      ]
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-inline-banner-row", children: [
          g,
          x,
          s ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: s }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: p.map((v, N) => /* @__PURE__ */ t(
          Te,
          {
            variant: N === 0 ? "secondary" : "text",
            size: "sm",
            onPress: v.onPress,
            "data-ds-exempt": "",
            children: v.label
          },
          v.label
        )) })
      ]
    }
  );
}
const _8 = [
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
function L1({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: s = "idle",
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = ["mds-error", o].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: c,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ t(
        Xs,
        {
          tone: "locked",
          label: `${m("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ t(
            Te,
            {
              variant: "text",
              size: "sm",
              loading: s === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: m("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: c,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(Ms, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? m("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          Te,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(Qa, { size: 20 }),
            loading: s === "loading",
            onPress: r,
            children: m("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const O8 = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function $1({
  label: e,
  leading: n,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(Dn, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? m("permissionNotice.sentence") })
      ]
    }
  );
}
const q8 = [
  "default",
  "inSurface"
];
function z8({
  label: e,
  accessibilityLabel: n,
  leading: a,
  value: r,
  trailing: s,
  state: o = "idle",
  onRetry: i,
  headerActions: l,
  onDismiss: u,
  onClosed: h,
  children: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const N = B(null);
  Q(() => {
    if (o !== "idle") return;
    const k = N.current;
    if (!k || typeof document > "u" || typeof k.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const H = document.activeElement?.querySelector(".mds-entity-mark");
    if (!H || H === k) return;
    const S = H.getBoundingClientRect(), M = k.getBoundingClientRect();
    if (S.width < 1 || S.height < 1 || M.width < 1 || M.height < 1) return;
    const P = S.left + S.width / 2 - (M.left + M.width / 2), C = S.top + S.height / 2 - (M.top + M.height / 2), T = S.width / M.width, R = S.height / M.height;
    if (Math.abs(P) < 1 && Math.abs(C) < 1 && Math.abs(T - 1) < 0.02) return;
    const Z = getComputedStyle(document.documentElement), I = parseFloat(Z.getPropertyValue("--mds-motion-duration-lg")) || 360, $ = Z.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    k.animate(
      [
        { transform: `translate(${P}px, ${C}px) scale(${T}, ${R})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: I, easing: $, fill: "backwards" }
    );
  }, [o]);
  const y = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return o === "error" ? /* @__PURE__ */ t(
    Re,
    {
      label: e,
      onDismiss: u,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...v,
      children: /* @__PURE__ */ t(L1, { onRetry: i })
    }
  ) : o === "loading" ? /* @__PURE__ */ d(
    Re,
    {
      label: e,
      onDismiss: u,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...v,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(oe, { variant: "mark" }),
          /* @__PURE__ */ d("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(oe, { variant: "body" }),
            /* @__PURE__ */ t(oe, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(ze, { "aria-busy": "true", children: /* @__PURE__ */ d("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(ze, { "aria-busy": "true", children: /* @__PURE__ */ d("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    Re,
    {
      label: e,
      accessibilityLabel: n ?? e,
      header: /* @__PURE__ */ d("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: N, children: a }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ d("div", { className: "mds-object-header-meta", children: [
          r,
          s
        ] })
      ] }),
      headerActions: l,
      onDismiss: u,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...v,
      children: o === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(ze, { children: /* @__PURE__ */ t($1, {}) })
      ) : c
    }
  );
}
const W8 = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Ks({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: u,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...l,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-google-slot-box", children: [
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
          a ? /* @__PURE__ */ d("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ t(At, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
          ] }) : /* @__PURE__ */ d("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(At, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const U8 = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function G8({
  size: e = "md",
  className: n,
  id: a,
  style: r,
  ref: s,
  ...o
}) {
  const i = [
    "mds-locked",
    e === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return e === "sm" ? /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: i,
      role: "img",
      "aria-label": m("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(Dn, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: i,
      "data-ds-check": "locked-details",
      ...o,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ d("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ t(Dn, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: m("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(Ks, {}) })
        ] })
      ]
    }
  );
}
const Y8 = [
  "default",
  "compact"
], Ir = ["today", "earlier"];
function Dr() {
  return /* @__PURE__ */ d("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(oe, { variant: "mark" }),
    /* @__PURE__ */ d("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(oe, { variant: "body" }),
      /* @__PURE__ */ t(oe, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
  ] });
}
function X8({
  items: e,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const [h, c] = j(() => /* @__PURE__ */ new Set()), [p, f] = j(() => /* @__PURE__ */ new Set()), g = B(/* @__PURE__ */ new Set());
  Q(
    () => () => {
      for (const k of g.current) clearTimeout(k);
    },
    []
  );
  const x = (k) => {
    if (h.has(k)) return;
    const w = new Set(h);
    if (w.add(k), c(w), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const H = new Set(p);
      H.add(k), f(H);
      const S = typeof document < "u" && parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
      ) || 120, M = setTimeout(() => {
        g.current.delete(M), f((P) => {
          const C = new Set(P);
          return C.delete(k), C;
        });
      }, S);
      g.current.add(M);
    }
  }, v = (k) => {
    k.unread === !0 && x(k.value), a?.(k);
  }, N = B(null);
  Se(() => {
    if (n === "loading") return;
    const k = N.current;
    if (!k) return;
    const w = k.closest(".mds-sheet-body"), A = () => {
      if (!w) return;
      const H = w.getBoundingClientRect().top;
      for (const S of k.querySelectorAll(".mds-notification-head")) {
        const M = w.scrollTop > 0 && S.getBoundingClientRect().top <= H + 1;
        S.classList.toggle("mds-notification-head--stuck", M);
      }
    };
    return A(), w?.addEventListener("scroll", A, { passive: !0 }), window.addEventListener("resize", A), () => {
      w?.removeEventListener("scroll", A), window.removeEventListener("resize", A);
    };
  }, [n, e]);
  const y = ["mds-notification-center", s].filter(Boolean).join(" "), b = Ir.map((k) => ({
    key: k,
    items: e.filter(
      (w) => (w.mode === "yesterday" ? "earlier" : w.mode ?? "today") === k
    )
  })).filter((k) => k.items.length > 0);
  return n === "empty" ? /* @__PURE__ */ t(
    Re,
    {
      label: m("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: o,
      style: i,
      ref: l,
      "data-ds-check": "notification-center",
      ...u,
      children: /* @__PURE__ */ t(sr, { label: m("notify.empty") })
    }
  ) : n === "loading" ? /* @__PURE__ */ t(
    Re,
    {
      label: m("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: o,
      style: i,
      ref: l,
      "data-ds-check": "notification-center",
      ...u,
      children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: Ir.map((k) => /* @__PURE__ */ d("div", { className: "mds-notification-group", children: [
        /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(oe, { variant: "caption" }) }),
        /* @__PURE__ */ d(ze, { "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Dr, {}),
          /* @__PURE__ */ t(Dr, {})
        ] })
      ] }, k)) })
    }
  ) : /* @__PURE__ */ t(
    Re,
    {
      label: m("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: o,
      style: i,
      ref: l,
      "data-ds-check": "notification-center",
      ...u,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: N, children: b.map((k) => /* @__PURE__ */ d("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ d("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: m(k.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: k.items.length })
        ] }),
        /* @__PURE__ */ t(ze, { children: k.items.map((w) => {
          const A = w.unread === !0 && !h.has(w.value), H = p.has(w.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              wt,
              {
                leading: w.leading,
                label: A ? /* @__PURE__ */ d(ee, { children: [
                  /* @__PURE__ */ d("span", { className: "mds-visually-hidden", children: [
                    m("sr.unread"),
                    "، "
                  ] }),
                  w.label
                ] }) : w.label,
                value: A || H ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (H ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: w.time,
                className: "mds-notification-row" + (A ? "" : " mds-notification-row--read"),
                onPress: () => v(w)
              },
              w.value
            )
          );
        }) })
      ] }, k.key)) })
    }
  );
}
const K8 = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], An = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function j1() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ d("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: An, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: An, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: An, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: An, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Q8({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...o
}) {
  const i = B(null), [l, u] = j(!1);
  Q(() => {
    const c = i.current;
    if (!c) return;
    const p = () => u(c.scrollTop > 0);
    return p(), c.addEventListener("scroll", p, { passive: !0 }), () => c.removeEventListener("scroll", p);
  }, []);
  const h = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: h,
      "data-ds-check": "guest-shell",
      ...o,
      children: [
        /* @__PURE__ */ d(
          "header",
          {
            className: "mds-guest-bar" + (l ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(j1, {}),
              /* @__PURE__ */ t(Ks, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: i, children: e })
      ]
    }
  );
}
const J8 = [
  "default",
  "scrolled"
];
function R1(e) {
  return e.state ?? "next";
}
function ef({ items: e, label: n, ref: a, ...r }) {
  return /* @__PURE__ */ t(
    "ol",
    {
      ref: a,
      className: "mds-step-list",
      "aria-label": `${n} · ${m("steps-count", { n: e.length })}`,
      ...r,
      children: e.map((s, o) => {
        const i = R1(s);
        return /* @__PURE__ */ d(
          "li",
          {
            className: `mds-step-list-item mds-step-list-item--${i}`,
            "aria-current": i === "now" ? "step" : void 0,
            children: [
              /* @__PURE__ */ t("span", { className: "mds-step-list-circle", "aria-hidden": "true", children: o + 1 }),
              /* @__PURE__ */ t("span", { className: "mds-step-list-label", children: s.label })
            ]
          },
          o
        );
      })
    }
  );
}
const ga = m("start.stepBrowser"), ba = m("start.stepGoogle"), Fr = m("start.stepEmail"), tf = ["early", "mid", "last", "single"], nf = {
  early: [{ label: ga }],
  mid: [
    { label: ga, state: "done" },
    { label: ba, state: "now" },
    { label: Fr, state: "next" }
  ],
  last: [
    { label: ga, state: "done" },
    { label: ba, state: "done" },
    { label: Fr, state: "done" }
  ],
  single: [{ label: ba, state: "now" }]
};
function af({
  variant: e = "choice",
  label: n,
  line: a,
  art: r,
  selected: s = !1,
  ref: o,
  type: i = "button",
  onPress: l,
  ...u
}) {
  const { isPressed: h, pressProps: c } = ae({ onPress: l }), p = [
    "mds-start-card",
    `mds-start-card--${e}`,
    s ? "mds-start-card--selected" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: o,
      type: i,
      className: p + (h ? " mds-start-card--pressed" : ""),
      "aria-pressed": e === "choice" ? s : void 0,
      "aria-label": e === "choice" && s ? m("startCard.selectedSr", { label: n }) : void 0,
      ...c,
      ...u,
      children: [
        /* @__PURE__ */ t("span", { className: `mds-start-card-art mds-start-card-art--${e}${e === "tile" ? " mds-art-fill" : ""}`, "aria-hidden": "true", children: r }),
        /* @__PURE__ */ d("span", { className: "mds-start-card-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-start-card-label mds-type-title-card", children: n }),
          /* @__PURE__ */ t("span", { className: "mds-start-card-line", children: a })
        ] }),
        e === "choice" ? /* @__PURE__ */ t("span", { className: "mds-start-card-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(We, {}) }) : null
      ]
    }
  );
}
function rf({
  variant: e = "band",
  art: n,
  label: a,
  paused: r = !1,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      className: `mds-start-art mds-start-art--${e}`,
      "data-paused": r ? "true" : "false",
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-start-art-frame mds-art-fill", role: "img", "aria-label": a, children: n })
    }
  );
}
const Vn = 1, ja = 3;
function E1(e, n, a) {
  const r = (a - 1) / 2, s = (o) => Math.min(r, Math.max(-r, o));
  return { x: s(e), y: s(n) };
}
function V1(e) {
  return Math.min(ja, Math.max(Vn, e));
}
function sf({
  shape: e = "square",
  label: n,
  src: a,
  alt: r,
  value: s,
  onChange: o,
  ref: i,
  ...l
}) {
  const [u, h] = j({ x: 0, y: 0, scale: 1 }), c = s ?? u, p = B(null), f = B(null), g = fe(
    (b) => {
      const k = { ...E1(b.x, b.y, b.scale), scale: V1(b.scale) };
      s || h(k), o?.(k);
    },
    [o, s]
  ), x = (b) => {
    b.pointerType === "mouse" && b.button !== 0 || (f.current = { id: b.pointerId, lastX: b.clientX, lastY: b.clientY }, b.target.setPointerCapture?.(b.pointerId));
  }, v = (b) => {
    const k = f.current;
    if (!k || k.id !== b.pointerId || !p.current) return;
    const A = p.current.getBoundingClientRect().width || 1;
    g({
      ...c,
      x: c.x - (b.clientX - k.lastX) / A,
      y: c.y - (b.clientY - k.lastY) / A
    }), k.lastX = b.clientX, k.lastY = b.clientY;
  }, N = (b) => {
    f.current?.id === b.pointerId && (f.current = null);
  }, y = (b) => {
    const k = 8 / (p.current?.getBoundingClientRect().width || 296);
    b.key === "ArrowUp" ? (g({ ...c, y: c.y - k }), b.preventDefault()) : b.key === "ArrowDown" ? (g({ ...c, y: c.y + k }), b.preventDefault()) : b.key === "ArrowRight" ? (g({ ...c, x: c.x + k }), b.preventDefault()) : b.key === "ArrowLeft" ? (g({ ...c, x: c.x - k }), b.preventDefault()) : b.key === "+" || b.key === "=" ? (g({ ...c, scale: c.scale + 0.1 }), b.preventDefault()) : b.key === "-" && (g({ ...c, scale: c.scale - 0.1 }), b.preventDefault());
  };
  return Q(() => () => {
    f.current = null;
  }, []), /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      className: `mds-photo-crop mds-photo-crop--${e}`,
      ...l,
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            ref: p,
            className: "mds-photo-crop-stage",
            role: "application",
            "aria-label": `${n} · ${m("photo.crop.hint")}`,
            tabIndex: 0,
            onKeyDown: y,
            onPointerDown: x,
            onPointerMove: v,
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
                    transform: `translate(${(-c.x * 100).toFixed(3)}cqw, ${(-c.y * 100).toFixed(3)}cqh) scale(${c.scale.toFixed(3)})`
                  }
                }
              ),
              /* @__PURE__ */ t("span", { className: "mds-photo-crop-frame", "aria-hidden": "true" })
            ]
          }
        ),
        /* @__PURE__ */ d("div", { className: "mds-photo-crop-zoom", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": m("photo.crop.zoomOut"),
              onClick: () => g({ ...c, scale: c.scale - 0.2 }),
              children: "−"
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-photo-crop-track",
              role: "slider",
              "aria-label": m("photo.crop.zoom"),
              "aria-valuemin": Vn,
              "aria-valuemax": ja,
              "aria-valuenow": Number(c.scale.toFixed(2)),
              tabIndex: 0,
              onKeyDown: y,
              children: /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-photo-crop-track-fill",
                  style: { inlineSize: `${(c.scale - Vn) / (ja - Vn) * 100}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": m("photo.crop.zoomIn"),
              onClick: () => g({ ...c, scale: c.scale + 0.2 }),
              children: "+"
            }
          )
        ] })
      ]
    }
  );
}
const I1 = Ee.quality["menu-max-options"];
function Qs({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  layout: o,
  cells: i,
  allLabel: l,
  allFiltersLabel: u,
  appliedCount: h,
  onAllFilters: c,
  onCellOpen: p,
  onChipOpen: f,
  counter: g,
  trailing: x,
  className: v,
  id: N,
  style: y,
  ref: b,
  ...k
}) {
  if (o === "cells") {
    if (l === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      z1,
      {
        ref: b,
        cells: i ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: s,
        allLabel: l,
        allFiltersLabel: u,
        appliedCount: h,
        onAllFilters: c,
        onCellOpen: p,
        className: v,
        id: N,
        style: y,
        rest: k
      }
    );
  }
  if (o === "applied")
    return /* @__PURE__ */ t(
      O1,
      {
        ref: b,
        leading: e,
        value: n,
        onChange: a,
        disabled: r,
        label: s,
        trailing: x,
        className: v,
        id: N,
        style: y,
        rest: k
      }
    );
  if (o === "links" && e.length > 6)
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  return /* @__PURE__ */ t(
    D1,
    {
      ref: b,
      leading: e,
      value: n,
      disabled: r,
      label: s,
      toggle: (A) => {
        const H = n.includes(A) ? n.filter((S) => S !== A) : [...n, A];
        a(H);
      },
      links: o === "links",
      counter: o === "links" ? void 0 : g,
      appliedCount: h,
      onAllFilters: c,
      onChipOpen: f,
      className: v,
      id: N,
      style: y,
      rest: k
    }
  );
}
function D1({
  leading: e,
  value: n,
  disabled: a,
  label: r,
  toggle: s,
  links: o,
  counter: i,
  appliedCount: l,
  onAllFilters: u,
  onChipOpen: h,
  className: c,
  id: p,
  style: f,
  rest: g,
  ref: x
}) {
  const v = B(null), N = (b) => {
    v.current = b, typeof x == "function" ? x(b) : x && typeof x == "object" && (x.current = b);
  }, y = () => {
    const b = v.current;
    if (!b) return;
    const k = Ee.layout["scroll-peek-min"], w = Ee.layout["chip-gap"], A = b.querySelector(":scope > .mds-filter-chip");
    if (!A || b.scrollWidth <= b.clientWidth + 1) {
      A && A.classList.remove("mds-filter-chip--peek-lead"), b.scrollLeft = 0;
      return;
    }
    A.classList.add("mds-filter-chip--peek-lead");
    const H = b.getBoundingClientRect(), S = getComputedStyle(b).direction === "rtl", M = [...b.querySelectorAll(":scope > .mds-filter-chip")].map((C) => C.getBoundingClientRect()), P = M.filter((C) => S ? C.left < H.left - 1 && C.right > H.left : C.right > H.right + 1 && C.left < H.right)[0];
    if (P) {
      const C = S ? P.right - H.left : H.right - P.left;
      if (C >= k - 0.5) return;
      const T = Math.ceil(k - C);
      b.scrollLeft = b.scrollLeft + (S ? -T : T);
    } else {
      const C = M.filter((I) => I.left >= H.left && I.right <= H.right), T = C[C.length - 1], R = T ? S ? T.left - H.left : H.right - T.right : 0, Z = Math.ceil(Math.min(k + R, k + w));
      b.scrollLeft = b.scrollLeft + (S ? -Z : Z);
    }
  };
  return Se(y, [e, n]), Q(() => {
    const b = v.current;
    if (!b || typeof ResizeObserver > "u") return;
    const k = new ResizeObserver(() => requestAnimationFrame(y));
    k.observe(b);
    for (const A of b.querySelectorAll(":scope > .mds-filter-chip"))
      k.observe(A);
    const w = document.fonts;
    return w && w.ready.then(() => y()), () => k.disconnect();
  }, []), /* @__PURE__ */ d(
    "div",
    {
      ref: N,
      id: p,
      style: f,
      className: ["mds-filter-chips", o ? "mds-filter-chips--links" : "", c].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      "data-ds-check": "filter-chips",
      ...g,
      children: [
        e.map((b) => /* @__PURE__ */ t(
          F1,
          {
            chip: b,
            selected: n.includes(b.value),
            disabled: a || b.disabled === !0,
            onToggle: s,
            onChipOpen: h
          },
          b.value
        )),
        i ? /* @__PURE__ */ t(
          _1,
          {
            label: i.label,
            count: l ?? 0,
            disabled: a === !0,
            onPress: u
          }
        ) : null
      ]
    }
  );
}
function F1({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r,
  onChipOpen: s
}) {
  const o = e.variant === "select", i = o && e.selectedLabel !== void 0, l = o ? i === !0 : n, { isPressed: u, pressProps: h } = ae({
    onPress: () => {
      o ? s?.(e) : r(e.value);
    },
    disabled: a
  }), c = [
    "mds-filter-chip",
    l ? "mds-filter-chip--selected" : "",
    u ? "mds-filter-chip--pressed" : "",
    o && e.open ? "mds-filter-chip--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: c,
      "aria-pressed": o ? void 0 : n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...h,
      children: [
        l && !o ? /* @__PURE__ */ t(We, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: o && e.selectedLabel !== void 0 ? e.selectedLabel : e.label }),
        o ? (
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
function _1({
  label: e,
  count: n,
  disabled: a,
  onPress: r
}) {
  const s = n > 0, { isPressed: o, pressProps: i } = ae({ onPress: () => r?.(), disabled: a }), l = [
    "mds-filter-chip",
    s ? "mds-filter-chip--selected" : "",
    o ? "mds-filter-chip--pressed" : "",
    "mds-filter-chip--counter"
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": s === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        /* @__PURE__ */ t(ud, { size: 16, className: "mds-filter-chip-counter-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: s ? `${e} · ${n}` : e })
      ]
    }
  );
}
function O1({
  leading: e,
  value: n,
  onChange: a,
  disabled: r,
  label: s,
  trailing: o,
  className: i,
  id: l,
  style: u,
  rest: h,
  ref: c
}) {
  const p = (f) => {
    a(n.filter((g) => g !== f));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: l,
      style: u,
      className: ["mds-filter-chips", "mds-filter-chips--applied", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips",
      ...h,
      children: [
        e.map((f) => /* @__PURE__ */ t(
          q1,
          {
            chip: f,
            disabled: r || f.disabled === !0,
            onRemove: p
          },
          f.value
        )),
        o
      ]
    }
  );
}
function q1({
  chip: e,
  disabled: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: s } = ae({
    onPress: () => a(e.value),
    disabled: n
  }), o = [
    "mds-filter-chip",
    "mds-filter-chip--applied-chip",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      "aria-label": `${m("filter.remove")} ${e.label}`,
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ d("span", { className: "mds-filter-chip-label", children: [
        e.label,
        " ✕"
      ] })
    }
  );
}
function z1({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: s,
  label: o,
  allLabel: i,
  allFiltersLabel: l,
  appliedCount: u,
  onAllFilters: h,
  onCellOpen: c,
  className: p,
  id: f,
  style: g,
  rest: x
}) {
  const v = n.length > 4, N = v ? n.slice(0, 3) : n, [y, b] = j(null), k = B(null), w = (A, H) => {
    H === "" ? (r(a.filter((S) => S !== A.value)), A.menu?.onClear?.()) : r([...a.filter((S) => S !== A.value), H]), b(null);
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (A) => {
        k.current = A, typeof e == "function" ? e(A) : e && (e.current = A);
      },
      id: f,
      style: g,
      className: ["mds-filter-cells", p].filter(Boolean).join(" "),
      role: "group",
      "aria-label": o,
      "data-ds-check": "filter-chips-cells",
      ...x,
      children: [
        N.map((A, H) => /* @__PURE__ */ t(
          W1,
          {
            cell: A,
            selectedValue: a.find((S) => S === A.value) ?? null,
            selectedLabel: A.selectedLabel,
            allLabel: i,
            disabled: s || A.disabled === !0,
            open: y === A.value,
            onOpenChange: (S) => b(S ? A.value : null),
            onChoose: (S) => w(A, S),
            onCellOpen: c
          },
          `cell-${H}`
        )),
        v && l ? /* @__PURE__ */ t(
          Y1,
          {
            label: l,
            count: u ?? 0,
            allZeroLabel: i,
            disabled: s,
            onPress: h
          }
        ) : null
      ]
    }
  );
}
function W1({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: s,
  open: o,
  onOpenChange: i,
  onChoose: l,
  onCellOpen: u
}) {
  const { isPressed: h, pressProps: c } = ae({
    onPress: () => {
      g ? i(!o) : u?.(e);
    },
    disabled: s
  }), p = B(null), f = e.menu, g = !s && f !== void 0 && f.options.length <= I1, x = n !== null;
  if (e.shortLabel !== void 0 && e.selectedLabel === void 0)
    throw new Error("FilterChips: shortLabel needs its full name — set selectedLabel too (the reader hears it).");
  const v = e.label, N = x && a ? [v, a].join(m("sr.listSeparator")) : [v, r].join(m("sr.listSeparator")), y = [
    "mds-filter-cell",
    x ? "mds-filter-cell--selected" : "",
    h ? "mds-filter-cell--pressed" : "",
    o ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: p,
        type: "button",
        className: y,
        disabled: s,
        "aria-haspopup": "listbox",
        "aria-expanded": o,
        "aria-label": N,
        "data-ds-check": "filter-cell",
        ...c,
        children: [
          /* @__PURE__ */ d("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: v }),
            g ? /* @__PURE__ */ t(kt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: x && e.shortLabel ? e.shortLabel : x && a ? a : r })
        ]
      }
    ),
    g && o ? /* @__PURE__ */ t(
      U1,
      {
        cellRef: p,
        menu: f,
        selectedValue: n,
        onChoose: l,
        onClose: () => i(!1)
      }
    ) : null
  ] });
}
function U1({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: s
}) {
  const o = B(null), i = B(null), [l, u] = j(null), [h, c] = j(!1), p = n.size, f = p === "wide" ? Ee.size["menu-width-wide"] : p === "standard" ? Ee.size["menu-width"] : null;
  Se(() => {
    const N = e.current, y = o.current;
    if (!N || !y) return;
    const b = N.getBoundingClientRect(), k = window.innerWidth, w = window.innerHeight, A = Ee.layout["screen-margin-phone"], H = Ee.size["menu-min-width"], S = Ee.layout["chip-gap"], M = f ?? Math.max(b.width, H, y.offsetWidth), P = (N.ownerDocument.documentElement.dir || "ltr") === "rtl";
    let C;
    if (P) {
      let $ = Math.min(b.right, k - A);
      $ - M < A && ($ = Math.min(k - A, A + M)), C = $ - M;
    } else
      C = b.left, C + M > k - A && (C = Math.max(A, k - A - M));
    const T = w - b.bottom, R = y.offsetHeight, Z = T < R + S && b.top > R + S, I = Z ? w - b.top + S : b.bottom + S;
    if (u({ left: C, block: I, above: Z }), c(f === null && R > w * 0.7), f !== null && i.current) {
      const $ = Math.max(0, w - b.bottom - S - A);
      i.current.style.maxHeight = `${Math.min(
        $,
        parseFloat(getComputedStyle(i.current).maxHeight) || $
      )}px`;
    }
  }, [e, n, f]), Q(() => {
    l !== null && i.current && (i.current.querySelector('[aria-selected="true"]') ?? i.current.querySelector('[role="option"]'))?.focus();
  }, [l]), Q(() => {
    const N = (y) => {
      y.key === "Escape" && s();
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [s]);
  const g = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], x = (N) => {
    r(N), e.current?.focus();
  }, v = /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: i, role: "listbox", tabIndex: -1, children: g.map((N) => {
    const y = N.value !== "" && N.value === a;
    return /* @__PURE__ */ t(
      G1,
      {
        option: N,
        selected: y,
        stacked: f !== null,
        onChoose: () => x(N.value)
      },
      N.value
    );
  }) }) });
  return h ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: o, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: v }) }) : /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (N) => {
          N.preventDefault(), N.stopPropagation(), s();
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
          p === "standard" ? "mds-filter-menu--width-standard" : "",
          p === "wide" ? "mds-filter-menu--width-wide" : ""
        ].filter(Boolean).join(" "),
        ref: o,
        role: "presentation",
        style: l ? { left: l.left, insetBlockStart: l.block } : void 0,
        children: v
      }
    )
  ] });
}
function G1({
  option: e,
  selected: n,
  stacked: a,
  onChoose: r
}) {
  const { isPressed: s, pressProps: o } = ae({ onPress: r, disabled: e.disabled === !0 }), i = [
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
      className: i,
      ...o,
      children: a ? (
        /* §2.2: الاسم، وتحته الشرح — the name's line carries the chosen
           mark at its end, the explanation spans under it. */
        /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d("span", { className: "mds-filter-menu-option-line", children: [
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
      ) : /* @__PURE__ */ d(ee, { children: [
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
function Y1({
  label: e,
  count: n,
  allZeroLabel: a,
  disabled: r,
  onPress: s
}) {
  const { isPressed: o, pressProps: i } = ae({ onPress: () => s?.(), disabled: r }), l = [
    "mds-filter-cell",
    "mds-filter-cell--all",
    n > 0 ? "mds-filter-cell--selected" : "",
    o ? "mds-filter-cell--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: l,
      disabled: r,
      "data-ds-check": "filter-cell-all",
      ...i,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-filter-cell-name", children: [
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: e }),
          /* @__PURE__ */ t(kt, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: n > 0 ? `· ${n}` : a })
      ]
    }
  );
}
const of = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips",
  "selectChips",
  "counterChip"
];
function ir({ children: e, className: n, id: a, style: r, ref: s, ...o }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      "data-ds-check": "well",
      ...o,
      children: e
    }
  );
}
const lf = [
  "default",
  "inSurface"
], zn = 80, Js = Ee.size["dot-signal"] / 2, X1 = Ee.border["signal-line"], It = Js + X1 / 2;
function K1(e, n, a = "period") {
  const r = e.length, s = Math.min(...e), o = Math.max(...e), i = a === "zero" ? 0 : s, l = o - i, u = (p) => r === 1 ? zn - It : It + p / (r - 1) * (zn - 2 * It), h = (p) => l === 0 ? a === "zero" ? n - It : n / 2 : It + (1 - (p - i) / l) * (n - 2 * It);
  return { points: e.map((p, f) => `${u(f).toFixed(2)},${h(p).toFixed(2)}`).join(" "), endX: u(r - 1), endY: h(e[r - 1]) };
}
function ei({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: o = !1,
  dotSize: i,
  baseline: l = "period"
}) {
  const u = s ?? Ee.size["sparkline-height"], h = !r && e.length >= 1 ? K1(e, u, l) : null;
  return /* @__PURE__ */ d(
    "svg",
    {
      viewBox: `0 0 ${zn} ${u}`,
      width: o ? "100%" : zn,
      height: u,
      preserveAspectRatio: o ? "none" : void 0,
      focusable: "false",
      children: [
        h && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: h.points,
            vectorEffect: o ? "non-scaling-stroke" : void 0
          }
        ) : null,
        h ? o ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${h.endX.toFixed(2)} ${h.endY.toFixed(2)} L ${h.endX.toFixed(2)} ${h.endY.toFixed(2)}`,
              strokeWidth: i ?? Ee.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: h.endX, cy: h.endY, r: Js }) : null
      ]
    }
  );
}
function df({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  valueVariant: o = "number-lg",
  valueTone: i = "neutral",
  valueSlot: l = "number",
  trailing: u,
  draft: h,
  tone: c = "start",
  corner: p,
  contentHeight: f = !1,
  align: g = "start",
  direction: x,
  status: v,
  amountBand: N,
  empty: y = !1,
  landed: b,
  onLandedEnd: k,
  onPress: w,
  disabled: A = !1,
  className: H,
  id: S,
  style: M,
  ref: P,
  ...C
}) {
  const { isPressed: T, pressProps: R } = ae({ onPress: () => w?.(), disabled: A });
  vt(b, k);
  const Z = l !== "none", { hidden: I } = Oe(), $ = h !== void 0, D = s != null && typeof s != "string", z = s === void 0 ? Ne().missingGlyph : D ? s : I && $ ? Ne().hiddenGlyph : s, V = fn(gn(typeof s == "string" ? s : void 0), {
    enabled: !D && !(I && $),
    raw: typeof s == "string" ? s : void 0
  }), E = (J) => J === void 0 ? Ne().missingGlyph : I && $ ? Ne().hiddenGlyph : J, G = [
    "mds-tile",
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched. */
    p === void 0 ? `mds-tile--${c}` : "",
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
    y ? "mds-tile--empty" : "",
    T ? "mds-tile--pressed" : "",
    A ? "mds-tile--disabled" : "",
    H
  ].filter(Boolean).join(" "), O = e ?? (x ? /* @__PURE__ */ t(
    "span",
    {
      className: [
        "mds-tile-money-circle",
        x === "in" ? "mds-tile-money-circle--in" : "mds-tile-money-circle--out",
        I ? "mds-tile-money-circle--hidden" : ""
      ].filter(Boolean).join(" "),
      children: x === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Xt, {})
    }
  ) : null);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: P,
      id: S,
      style: M,
      type: "button",
      className: G,
      disabled: A,
      "data-ds-exempt": A ? void 0 : "",
      ...p !== void 0 ? { "data-ds-corner": p } : {},
      ...R,
      "data-ds-check": "tile",
      ...pt({ landed: b }),
      ...C,
      children: y ? (
        /* القرار 89 (micro-r3-2/5-funds §2 — MICRO-FUNDS-1.0): the ghost
         * card — the icon and the word (label) on one centered row, the
         * sub-line (trailing) under it, all inside the dashed frame; NO
         * name row, NO value slot, NO word-line reservation (the ghost
         * reads nothing — it IS the action: «أضف الحساب»/«افصل الحساب»). */
        /* @__PURE__ */ d("span", { className: "mds-tile-ghost", children: [
          /* @__PURE__ */ d("span", { className: "mds-tile-ghost-main", children: [
            e ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-icon", "aria-hidden": "true", children: e }) : null,
            /* @__PURE__ */ t("span", { className: "mds-tile-ghost-word", children: n })
          ] }),
          u ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-sub mds-type-caption", children: ge({ text: u }) }) : null
        ] })
      ) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ d("span", { className: "mds-tile-header", children: [
          O ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: O }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-tile-content", children: [
          h ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            ei,
            {
              values: h,
              hidden: I,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          Z ? /* @__PURE__ */ t(
            "span",
            {
              className: [
                "mds-tile-value",
                /* القرار 75(ج): the fund tile's Money line + the negative
                 * balance's problem tone (text color only — never a
                 * background). */
                o === "amount-row" ? "mds-tile-value--amount-row" : "",
                i === "problem" ? "mds-tile-value--problem" : "",
                V.n !== null ? "mds-value-swap" : ""
              ].filter(Boolean).join(" "),
              ...D ? {} : V.attrs,
              children: D ? z : /* @__PURE__ */ d(ee, { children: [
                V.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: E(V.from ?? void 0) }) }, `o${V.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: E(typeof s == "string" ? s : void 0) }) }, `n${V.n ?? 0}`),
                V.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${V.n}`) : null
              ] })
            }
          ) : null,
          g === "center" || u ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: v ?? (u ? /* @__PURE__ */ t("span", { className: "mds-tile-line-text", children: ge({ text: u }) }) : null) }) : null
        ] })
      ] })
    }
  );
}
const cf = [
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
function Q1(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Mn({ value: e }) {
  const { hidden: n } = Oe(), r = e === void 0 ? Ne().missingGlyph : n ? Ne().hiddenGlyph : null, { whole: s, cents: o } = Q1(e ?? Ne().missingGlyph), i = (e ?? "").length > 9, [l, u] = j(!1), h = B(null);
  return Se(() => {
    const f = h.current, g = f?.closest(".mds-hero-amount") ?? f?.parentElement;
    if (!g || !f) return;
    const x = document.createElement("span");
    x.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", x.setAttribute("aria-hidden", "true"), x.dir = "ltr", x.textContent = r !== null ? r : `${s}${o}`;
    const v = f.parentElement?.querySelector(":scope > .mds-hero-unit");
    v && x.appendChild(v.cloneNode(!0)), f.appendChild(x);
    const N = x.offsetWidth > g.clientWidth + 1;
    x.remove(), u((y) => y === N ? y : N);
  }), /* @__PURE__ */ t("span", { ref: h, className: `mds-hero-value ${i || l ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: s }),
    o ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: o }) : null
  ] }) }) });
}
function _r({
  values: e,
  fill: n = !1,
  baseline: a
}) {
  const { hidden: r } = Oe(), s = B(null), [o, i] = j(
    Ee.size["hero-sparkline-height"]
  );
  return Se(() => {
    if (!n) return;
    const l = s.current;
    if (!l) return;
    const u = () => {
      const c = l.getBoundingClientRect().height;
      c > 0 && i((p) => Math.abs(p - c) < 1 ? p : c);
    };
    if (u(), typeof ResizeObserver > "u") return;
    const h = new ResizeObserver(u);
    return h.observe(l), () => h.disconnect();
  }, [n]), /* @__PURE__ */ t(
    "span",
    {
      ref: s,
      className: "mds-hero-sparkline" + (n ? " mds-hero-headline-spark" : ""),
      "aria-hidden": "true",
      children: /* @__PURE__ */ t(
        ei,
        {
          values: e,
          hidden: r,
          height: n ? o : Ee.size["hero-sparkline-height"],
          fullWidth: !0,
          baseline: a,
          lineClassName: "mds-hero-sparkline-line",
          dotClassName: "mds-hero-sparkline-dot",
          dotSize: Ee.size["chart-now-point"]
        }
      )
    }
  );
}
function J1({ action: e }) {
  const { isPressed: n, pressProps: a } = ae({ onPress: e.onPress });
  return /* @__PURE__ */ d(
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
function mf({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: s,
  direction: o,
  debt: i,
  draft: l,
  draftScale: u,
  layout: h = "stack",
  actions: c,
  onDismiss: p,
  onChange: f,
  className: g,
  id: x,
  style: v,
  ref: N,
  ...y
}) {
  const { isPressed: b, pressProps: k } = ae({ onPress: () => p?.() }), { hidden: w } = Oe(), A = a === "status", H = w && n !== void 0 && !A, S = fn(gn(n), {
    enabled: !A && !H && !r,
    raw: n,
    onAnchor: !0
  }), M = h === "headline", P = M ? (c ?? []).slice(0, 2) : [], C = B(null), [T, R] = j(!1);
  Se(() => {
    if (!M || !o) return;
    const $ = C.current;
    if (!$) return;
    const D = () => {
      const E = C.current;
      if (!E) return;
      const G = E.querySelector(".mds-hero-headline-name"), O = E.querySelector(".mds-hero-headline-diff");
      if (!G || !O) {
        R((X) => X === !1 ? X : !1);
        return;
      }
      const J = O.style.flexBasis;
      O.style.flexBasis = "auto";
      const se = G.getBoundingClientRect(), be = O.getBoundingClientRect(), ue = se.height === 0 && be.height === 0 ? !1 : be.top >= se.bottom - 2 || be.bottom <= se.top + 2;
      O.style.flexBasis = J, R((X) => X === ue ? X : ue);
    };
    if (D(), document.fonts?.ready?.then(() => D()).catch(() => {
    }), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(D);
    if (z.observe($), typeof MutationObserver > "u") return;
    const V = new MutationObserver(D);
    return V.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["style"]
    }), () => {
      z.disconnect(), V.disconnect();
    };
  }, [M, o, e]);
  const Z = !A && !w && typeof n == "string" && (n.trim().startsWith("-") || n.trim().startsWith("−")), I = [
    "mds-hero-surface",
    A ? "mds-hero-surface--status" : "",
    M ? "mds-hero-surface--headline" : "",
    M && !P.length ? "mds-hero-surface--no-actions" : "",
    M && o ? "mds-hero-surface--with-diff" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "section",
    {
      ref: N,
      id: x,
      style: v,
      className: I,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...y,
      children: M ? (
        /* ============================================================
         * لوحة المؤشرات §2.1/§2.4 — ترتيب القسم 2 حرفياً: الاسم والفرق
         * والعين، فالرقم والمصدر، فخط التراكوتا (ما يبقى من الارتفاع)،
         * فالفاصل، فالزران (إن وجدا). التحميل (§2.2): الاسم ظاهر
         * والفرق والمصدر غائبان ومكان التراكوتا محجوز والفاصل ظاهر
         * والزران يعملان — فلا شيء يتحرك.
         * ========================================================== */
        /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d(
            "div",
            {
              className: "mds-hero-headline",
              ref: C,
              "data-diff-below": T ? "on" : void 0,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-hero-headline-name mds-type-title-section", children: e }),
                r || !o ? null : /* @__PURE__ */ t("span", { className: "mds-hero-headline-diff mds-type-caption", children: o }),
                A ? null : /* @__PURE__ */ t(
                  br,
                  {
                    className: "mds-hero-toggle",
                    onChange: f
                  }
                )
              ]
            }
          ),
          r ? /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount mds-hero-amount--headline", children: /* @__PURE__ */ t(oe, { variant: "hero" }) }),
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-hero-headline-spark mds-hero-headline-spark--placeholder",
                "aria-hidden": "true"
              }
            )
          ] }) : /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ d("p", { className: "mds-hero-amount mds-hero-amount--headline", children: [
              /* @__PURE__ */ d(
                "span",
                {
                  className: "mds-hero-visual",
                  "aria-hidden": H || void 0,
                  children: [
                    /* @__PURE__ */ d(
                      "span",
                      {
                        className: [
                          "mds-hero-value-swap",
                          S.n !== null ? "mds-value-swap" : ""
                        ].filter(Boolean).join(" "),
                        ...S.attrs,
                        children: [
                          S.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-old",
                              children: /* @__PURE__ */ t(Mn, { value: S.from ?? void 0 })
                            },
                            `o${S.n}`
                          ) : null,
                          /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-new",
                              children: /* @__PURE__ */ t(Mn, { value: n })
                            },
                            `n${S.n ?? 0}`
                          ),
                          S.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-flash"
                            },
                            `f${S.n}`
                          ) : null
                        ]
                      }
                    ),
                    s && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: s }) : null
                  ]
                },
                H ? "hidden" : "shown"
              ),
              i ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: [
                    "mds-hero-source",
                    b ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...k,
                  children: i
                }
              ) : null,
              H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: Ne().hidden }) : null
            ] }),
            l ? /* @__PURE__ */ t(_r, { values: l, fill: !0, baseline: u }) : /* @__PURE__ */ t("span", { className: "mds-hero-headline-spark", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-hero-divider", "aria-hidden": "true" }),
          P.length ? /* @__PURE__ */ t(
            "div",
            {
              className: "mds-hero-actions",
              role: "group",
              "aria-label": m("hero.shortcutsSr"),
              children: P.map(($) => /* @__PURE__ */ t(J1, { action: $ }, $.label))
            }
          ) : null
        ] })
      ) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ d("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          Z ? /* @__PURE__ */ t(Ze, { tone: "problem", label: m("money.badgeBelowZero") }) : null,
          A ? null : /* @__PURE__ */ t(
            br,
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
          /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(oe, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d("p", { className: "mds-hero-amount", children: [
            A ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
              on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ t("span", { className: "mds-hero-visual", children: /* @__PURE__ */ t("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ d(
              "span",
              {
                className: "mds-hero-visual",
                "aria-hidden": H || void 0,
                children: [
                  /* @__PURE__ */ d(
                    "span",
                    {
                      className: [
                        "mds-hero-value-swap",
                        S.n !== null ? "mds-value-swap" : ""
                      ].filter(Boolean).join(" "),
                      ...S.attrs,
                      children: [
                        S.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-old",
                            children: /* @__PURE__ */ t(Mn, { value: S.from ?? void 0 })
                          },
                          `o${S.n}`
                        ) : null,
                        /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-new",
                            children: /* @__PURE__ */ t(Mn, { value: n })
                          },
                          `n${S.n ?? 0}`
                        ),
                        S.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-flash"
                          },
                          `f${S.n}`
                        ) : null
                      ]
                    }
                  ),
                  s && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: s }) : null
                ]
              },
              H ? "hidden" : "shown"
            ),
            H ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: Ne().hidden }) : null
          ] }),
          o || i ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
            on-anchor-secondary), then « · », then the source link
            (caption-strong 13/20/600 on-anchor, underline) at the line's
            end. */
            /* @__PURE__ */ d("p", { className: "mds-hero-line", children: [
              o ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: o }) : null,
              o && i ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
              i ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: [
                    "mds-hero-source",
                    b ? "mds-hero-source--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...k,
                  children: i
                }
              ) : null
            ] })
          ) : null,
          l ? /* @__PURE__ */ t(_r, { values: l, baseline: u }) : null
        ] })
      ] })
    }
  );
}
const uf = [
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
function hf({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: o,
  href: i,
  children: l,
  onPress: u,
  landed: h,
  onLandedEnd: c,
  presence: p,
  onPresenceEnd: f,
  disabled: g = !1,
  className: x,
  id: v,
  style: N,
  ref: y,
  ...b
}) {
  const { isPressed: k, pressProps: w } = ae({ onPress: () => u?.(), disabled: g });
  vt(h, c);
  const A = u !== void 0 || i !== void 0, H = l != null, S = i ? "a" : A ? "button" : "div", M = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    g ? "mds-object-card--disabled" : "",
    H ? "mds-object-card--with-action" : "",
    A ? "" : "mds-object-card--passive",
    x
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: y, id: v, style: N, className: ["mds-object-card-wrap", g ? "mds-object-card-wrap--disabled" : "", x].filter(Boolean).join(" "), "data-ds-check": "object-card", ...pt({ id: v, landed: h, presence: p }), onAnimationEnd: jt(f), ...b, children: [
    /* @__PURE__ */ d(
      S,
      {
        className: M,
        href: i,
        type: S === "button" ? "button" : void 0,
        disabled: S === "button" ? g : void 0,
        ...A ? w : {},
        children: [
          /* @__PURE__ */ d("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(qe, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            o ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: o }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? ge({ text: r }) : r }) : null,
            s !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof s == "string" ? (
              /* ع4: أرقام القيمة وحدها في العزل المشترك والحرف خارجه —
                 عزل السطر كله بـbdi ltr كان يقلب «11:00 ص» إلى «ص 11:00». */
              ge({ text: s })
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
const pf = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function em(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function tm({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: o,
  onDismiss: i,
  loading: l = !1,
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const { isPressed: g, pressProps: x } = ae({ onPress: () => i?.() }), { hidden: v } = Oe(), N = Kn(a), y = v && !N && a !== void 0 && a !== null && !l, b = N ? null : a, k = fn(gn(b), {
    enabled: !y && !l && !N,
    raw: b
  }), w = ["mds-metric", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: p, id: h, style: c, className: w, "data-ds-check": "metric", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ d(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: Ne().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: Ne().hidden })
    ] }) : N ? /* @__PURE__ */ d(ee, { children: [
      a,
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) : /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ d(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero",
            k.n !== null ? "mds-value-swap" : ""
          ].filter(Boolean).join(" "),
          ...k.attrs,
          children: [
            k.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: Or(k.from) }, `o${k.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: Or(b) }, `n${k.n ?? 0}`),
            k.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${k.n}`) : null
          ]
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !l ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: s }) : null,
    o && !l ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", g ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...x,
        children: o
      }
    ) : null
  ] });
}
function Or(e) {
  const { whole: n, cents: a } = em(e ?? "—");
  return /* @__PURE__ */ d("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const ff = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function gf({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    tm,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const bf = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], ka = /* @__PURE__ */ new Set(), ti = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    ti.seen = !0;
  },
  !0
);
const nm = L("motion.press-cancel-px"), Sn = { current: null };
function kf({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: s,
  children: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = B(null), f = B(null), g = B(null), [x, v] = j(e ? "shown" : "hidden"), [N, y] = j(e);
  e !== N && (y(e), e && x !== "shown" ? v("shown") : !e && x === "shown" && v("closing"));
  const b = x !== "hidden", k = x === "closing", [w, A] = j(!1), [H, S] = j(!1), [M, P] = j(!1), [C, T] = j(0), R = B(a);
  Q(() => {
    R.current = a;
  }, [a]);
  const Z = B(r);
  Q(() => {
    Z.current = r;
  }, [r]);
  const I = B(null), $ = B(0), D = B(0), z = B(!1), V = B(!1), [E] = j(() => /* @__PURE__ */ Symbol("side-panel")), G = fe(() => {
    const q = f.current;
    return !q || typeof window > "u" ? 1 : window.getComputedStyle(q).direction === "ltr" ? -1 : 1;
  }, []), O = fe((q) => {
    v("hidden"), A(!1), T(0), S(!1), P(!1), z.current = !1, I.current?.focus?.(), q && R.current?.(), Z.current?.();
  }, []), J = B(!1), se = fe(() => {
    V.current || (J.current = !0, v((q) => q === "shown" ? "closing" : q));
  }, []), be = B(() => {
  });
  Q(() => {
    be.current = se;
  }, [se]);
  const ue = B(G);
  Q(() => {
    ue.current = G;
  }, [G]), Q(() => {
    if (x !== "closing") return;
    const q = J.current;
    J.current = !1;
    const ke = f.current, de = g.current;
    ke && (ke.style.transform = `translateX(${100 * ue.current()}%)`), de && (de.style.opacity = "0");
    let le = !1, F = null, te = null, me = null;
    const W = () => {
      le || _ || (_ = !0, F && te && F.removeEventListener("transitionend", te), me !== null && clearTimeout(me), O(q));
    };
    let _ = !1;
    const K = typeof requestAnimationFrame == "function" ? (ne) => requestAnimationFrame(ne) : (ne) => setTimeout(ne, 0), ce = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", Ce = parseFloat(ce), Y = Number.isNaN(Ce) ? 0 : Math.ceil((ce.includes("ms") ? Ce : Ce * 1e3) * 4) + 120;
    return me = setTimeout(W, Y), K(() => {
      if (le) return;
      if (F = f.current, !F) {
        W();
        return;
      }
      const xe = (typeof getComputedStyle == "function" ? getComputedStyle(F) : null)?.transitionDuration ?? "";
      if (!(xe && xe !== "0s" && xe !== "")) {
        W();
        return;
      }
      const Qe = String(xe).split(",");
      let Ye = 0;
      for (const nt of Qe) {
        const Je = parseFloat(nt);
        Number.isNaN(Je) || (Ye = Math.max(Ye, nt.includes("ms") ? Je : Je * 1e3));
      }
      te = (nt) => {
        nt.target === F && W();
      }, me !== null && clearTimeout(me), me = setTimeout(W, Math.ceil(Ye * 1.25) + 40), F.addEventListener("transitionend", te);
    }), () => {
      le = !0, F && te && F.removeEventListener("transitionend", te), me !== null && clearTimeout(me);
    };
  }, [x, O]), Q(() => {
    if (!b) return;
    if (V.current = n, ka.add(E), n || Gc(E), $.current = performance.now(), typeof document < "u") {
      const le = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", F = parseFloat(le);
      D.current = Number.isNaN(F) ? 0 : le.includes("ms") ? F : F * 1e3;
    }
    let q = null;
    const ke = p.current;
    if (!n && ke && typeof window < "u" && typeof document < "u" && window.getComputedStyle(ke).position === "fixed") {
      q = [];
      let de = ke.parentElement;
      for (; de; ) {
        for (const le of Array.from(de.parentElement?.children ?? []))
          le !== de && le instanceof HTMLElement && !le.contains(ke) && (le.setAttribute("inert", ""), q.push(le));
        de = de.parentElement;
      }
    }
    return () => {
      if (ka.delete(E), n || Yc(E), q) for (const de of q) de.removeAttribute("inert");
    };
  }, [b, E]), Q(() => {
    if (!b || !e || x === "closing") return;
    const q = document.activeElement ?? null;
    q && p.current && !p.current.contains(q) && (I.current = q);
  }, [b]), Q(() => {
    if (!b || x === "closing") return;
    const q = f.current, ke = g.current;
    q && (q.style.transform = ""), ke && (ke.style.opacity = "");
    const de = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (F) => setTimeout(() => F(performance.now()), 0), le = de(() => {
      de(() => A(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(le);
    };
  }, [b, x]), Q(() => {
    if (!w || !b || x === "closing" || V.current) return;
    const q = f.current;
    if (!q) return;
    const ke = q;
    let de = !1;
    const le = () => {
      de || (de = !0, q.removeEventListener("transitionend", F), clearTimeout(_), ke.focus?.());
    }, F = (re) => {
      re.target === q && le();
    }, me = (typeof getComputedStyle == "function" ? getComputedStyle(q) : null)?.transitionDuration ?? "", W = me && me !== "0s" && me !== "";
    let _ = setTimeout(() => {
    }, 0);
    if (!W)
      return le(), clearTimeout(_), () => {
      };
    let K = 0;
    for (const re of String(me).split(",")) {
      const ce = parseFloat(re);
      Number.isNaN(ce) || (K = Math.max(K, re.includes("ms") ? ce : ce * 1e3));
    }
    return _ = setTimeout(le, Math.ceil(K * 1.25) + 40), q.addEventListener("transitionend", F), () => {
      de = !0, q.removeEventListener("transitionend", F), clearTimeout(_);
    };
  }, [w, k, b]), Q(() => {
    if (!b || x === "closing") return;
    const q = f.current;
    if (!q) return;
    const ke = (de) => {
      if (de.key !== "Tab") return;
      const le = Array.from(
        q.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (_) => _.getAttribute("aria-hidden") !== "true" && !_.hasAttribute("inert") && window.getComputedStyle(_).visibility !== "hidden"
      );
      if (!le.length) return;
      const F = le[0], te = le[le.length - 1], me = document.activeElement, W = me !== null && q.contains(me);
      de.shiftKey && (!W || me === F) ? (de.preventDefault(), te.focus()) : !de.shiftKey && (!W || me === te) && (de.preventDefault(), F.focus());
    };
    return q.addEventListener("keydown", ke), () => q.removeEventListener("keydown", ke);
  }, [b, x]), Q(() => {
    const q = (ke) => {
      if (ke.key !== "Escape" || !b || x === "closing" || V.current) return;
      const de = f.current;
      if (!de) return;
      let le = null;
      for (const te of ka) le = te;
      if (le !== E) return;
      const F = de.getBoundingClientRect();
      if (F.width > 0 && typeof document.elementFromPoint == "function") {
        const te = F.left + F.width / 2, me = F.top + Math.min(F.height / 2, 400), W = document.elementFromPoint(te, me);
        if (W && !de.contains(W) && !(p.current?.contains(W) ?? !1)) return;
      }
      se();
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [b, x, E, se]);
  const X = B(null), he = () => f.current?.getBoundingClientRect().width ?? 0, ye = (q) => {
    if (!V.current && !(q.pointerType === "mouse" && q.button !== 0) && (X.current = {
      id: q.pointerId,
      startX: q.clientX,
      startY: q.clientY,
      lastX: q.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, x === "closing")) {
      const ke = f.current;
      ke && (ke.style.transform = C ? `translateX(${C}px)` : "");
      const de = g.current;
      de && (de.style.opacity = ""), J.current = !1, v("shown"), A(!0);
    }
  };
  Q(() => {
    const q = (le) => {
      const F = X.current;
      if (!F || F.id !== le.pointerId || x === "closing") return;
      const te = le.clientX - F.startX, me = le.clientY - F.startY, W = G();
      if (!F.locked)
        if (w && Math.abs(te) >= nm && Math.abs(te) > Math.abs(me))
          F.locked = !0, z.current = !0, S(!0);
        else
          return;
      const _ = performance.now(), K = _ - F.lastT;
      K > 0 && (F.velocity = W * (le.clientX - F.lastX) / K), F.lastX = le.clientX, F.lastT = _;
      const re = W * te;
      let ce;
      re >= 0 ? ce = re : ce = Math.max(-24, re * 0.25), T(ce);
      const Ce = he(), Y = g.current;
      Y && Ce > 0 && (Y.style.opacity = String(Math.max(0, Math.min(1, 1 - ce / Ce))));
    }, ke = () => {
      const le = X.current;
      if (!le || (X.current = null, !le.locked)) return;
      S(!1);
      const F = he(), te = C, me = F > 0 && te > F * 0.3, W = le.velocity > 0.6;
      if (me || W)
        se();
      else {
        T(0), P(!0);
        const _ = g.current;
        _ && (_.style.opacity = "");
        const K = f.current, re = () => {
          P(!1), K && K.removeEventListener("transitionend", ce);
        }, ce = (Ce) => {
          Ce.target === K && re();
        };
        K && typeof K.addEventListener == "function" && (K.addEventListener("transitionend", ce), setTimeout(re, 400));
      }
    }, de = () => {
      const le = X.current;
      if (!le || (X.current = null, !le.locked)) return;
      S(!1), T(0), P(!0);
      const F = g.current;
      F && (F.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", q), window.addEventListener("pointerup", ke), window.addEventListener("pointercancel", de), () => {
      window.removeEventListener("pointermove", q), window.removeEventListener("pointerup", ke), window.removeEventListener("pointercancel", de);
    };
  }, [x, w, C, G, se]);
  const Ae = (q) => {
    z.current && (q.preventDefault(), q.stopPropagation(), z.current = !1);
  }, { density: $e } = Ya(), pe = [
    "mds-side-panel",
    $e === "large" ? "mds-side-panel--driver" : "",
    w && !k ? "mds-side-panel--open" : "",
    k ? "mds-side-panel--closing" : "",
    H ? "mds-side-panel--dragging" : "",
    M ? "mds-side-panel--returning" : "",
    i
  ].filter(Boolean).join(" ");
  return b ? /* @__PURE__ */ d(
    "div",
    {
      ref: (q) => {
        p.current = q, q && (q.close = () => be.current()), typeof h == "function" ? h(q) : h && (h.current = q);
      },
      id: l,
      style: u,
      className: pe,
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
            onPointerDown: (q) => {
              Sn.current = q.pointerId;
            },
            onPointerUp: (q) => {
              Sn.current === q.pointerId && (Sn.current = null, !(performance.now() - $.current < D.current) && se());
            },
            onPointerCancel: () => {
              Sn.current = null;
            },
            onClick: () => {
              ti.seen || performance.now() - $.current < D.current || se();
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
            onPointerDown: ye,
            onClickCapture: Ae,
            children: o
          }
        )
      ]
    }
  ) : null;
}
const vf = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], am = L("motion.brand.invite.tip-ms"), rm = L("quality.invite-tip-tap-guard-ms"), sm = L("motion.press-cancel-px"), im = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function qr() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of im)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function om(e, n) {
  if (typeof document > "u" || typeof document.elementsFromPoint != "function") return !1;
  const a = [
    [e.left + 1, e.top + 1],
    [e.left + e.width - 1, e.top + 1],
    [e.left + 1, e.top + e.height - 1],
    [e.left + e.width - 1, e.top + e.height - 1],
    [e.left + e.width / 2, e.top + e.height / 2]
  ];
  for (const [r, s] of a)
    for (const o of document.elementsFromPoint(r, s)) {
      const i = o;
      if (!(n && (o === n || n.contains(i))) && i.closest("[data-ds-ask-tip]") === null && (i.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null || i.closest(".mds-money, .mds-metric, [data-ds-value]") !== null))
        return !0;
    }
  return !1;
}
function xf({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: s = !1,
  onInviteEnd: o,
  inviteAllowed: i,
  inviteTip: l,
  inviteTipAllowed: u,
  onInviteTipEnd: h,
  className: c,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const v = B(null), [N, y] = j("idle"), [b, k] = j(null), w = B(null), A = B({ inviteTip: l, inviteTipAllowed: u, onInviteTipEnd: h, onPress: n });
  Q(() => {
    A.current = { inviteTip: l, inviteTipAllowed: u, onInviteTipEnd: h, onPress: n };
  });
  const H = B([]), S = B(0), M = B(!0), P = B(!1), C = B(null), T = fe(() => {
    H.current.forEach((_) => window.clearTimeout(_)), H.current = [];
  }, []), R = fe(
    (_) => {
      if (!(!P.current && _ !== "blocked") && (T(), !M.current)) {
        if (M.current = !0, P.current = !1, A.current.onInviteTipEnd?.(_), _ === "opened" && A.current.onPress?.(), _ === "blocked") {
          y("idle"), k(null);
          return;
        }
        y((K) => K === "idle" ? K : "leaving"), H.current.push(window.setTimeout(() => {
          y("idle"), k(null);
        }, Rn + 60));
      }
    },
    [T]
  ), Z = fe(() => {
    const _ = A.current;
    if (_.inviteTip && _.inviteTipAllowed !== !1) {
      if (qr()) {
        _.onInviteTipEnd?.("blocked");
        return;
      }
      M.current = !1, P.current = !0, k(null), y("measuring");
    }
  }, []);
  Q(() => T, [T]);
  const [I, $] = j(!0);
  Q(() => {
    const _ = () => {
      const K = v.current?.closest(".mds-context-bar"), re = K ? K.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      $((ce) => ce === re >= 360 ? ce : re >= 360);
    };
    return _(), window.addEventListener("resize", _), () => window.removeEventListener("resize", _);
  }, []);
  const [D, z] = j(!1), V = B(r);
  Q(() => {
    const _ = V.current;
    if (V.current = r, !_ || r) return;
    z(!0);
    const K = window.setTimeout(() => z(!1), Rn);
    return () => window.clearTimeout(K);
  }, [r]);
  const E = I && (r || D), [G, O] = j(!1), J = B(!1);
  Q(() => {
    J.current = G;
  });
  const [se, be] = j(!1), [ue, X] = j(s);
  ue !== s && (X(s), s || be(!1));
  const he = B(!1), ye = !s || se ? "idle" : G ? "playing" : "waiting", Ae = B([]), $e = fe(() => {
    Ae.current.forEach((_) => window.clearTimeout(_)), Ae.current = [];
  }, []), pe = fe(
    (_) => {
      $e();
      const K = v.current?.querySelector("svg");
      if (K)
        if (_)
          K.style.transition = "none", K.style.transform = "";
        else {
          const re = getComputedStyle(K).transform;
          K.style.transition = "none", K.style.transform = re === "none" ? "" : re, K.getBoundingClientRect(), K.style.transition = `transform ${Rn}ms var(--ds-motion-ease-move, ease)`, K.style.transform = "rotate(0deg)";
        }
      O(!1), J.current = !1, he.current = !1, be(!0), o?.(_), _ && Z();
    },
    [$e, o, Z]
  );
  Q(() => {
    if (!s) return;
    he.current = !0;
    let _ = 0;
    const K = () => (_ = window.setTimeout(() => {
      if (i && !i()) {
        Ae.current.push(K());
        return;
      }
      re();
    }, mt.idle), _), re = () => {
      O(!0), J.current = !0;
      const Y = v.current?.querySelector("svg");
      Y && (Y.style.transition = `transform ${mt.ms}ms var(--ds-motion-ease-move, ease)`, Y.style.transform = `rotate(${mt.turn}deg)`);
      const ne = mt.ms + mt["signal-extra"];
      Ae.current.push(window.setTimeout(() => pe(!0), ne + 20));
    }, ce = () => {
      !he.current || J.current || (window.clearTimeout(_), Ae.current.push(K()));
    }, Ce = () => {
      he.current && document.hidden && pe(!1);
    };
    return Ae.current.push(K()), Ae.current.push(
      window.setTimeout(() => {
        he.current && !J.current && pe(!1);
      }, mt["max-wait"])
    ), window.addEventListener("pointerdown", ce, !0), window.addEventListener("scroll", ce, !0), window.addEventListener("keydown", ce, !0), document.addEventListener("visibilitychange", Ce), () => {
      window.removeEventListener("pointerdown", ce, !0), window.removeEventListener("scroll", ce, !0), window.removeEventListener("keydown", ce, !0), document.removeEventListener("visibilitychange", Ce), $e(), he.current = !1, J.current = !1;
    };
  }, [s]), Se(() => {
    if (N !== "measuring") return;
    const _ = v.current, K = w.current, re = K?.querySelector(".mds-ask-tip-body");
    if (!_ || !K || !re) {
      M.current = !0, P.current = !1, y("idle");
      return;
    }
    const ce = _.querySelector(".mds-ask-symbol"), Y = (_.querySelector(".mds-ask-face") ?? _).getBoundingClientRect(), ne = ce ? ce.getBoundingClientRect() : Y, xe = document.documentElement.clientWidth || Y.right, He = getComputedStyle(_), Qe = parseFloat(He.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, Ye = re.offsetWidth, nt = ne.left + ne.width / 2, Je = Math.max(Qe, Math.min(nt - Ye / 2, xe - Qe - Ye)), St = Y.bottom, Kt = Math.max(0, nt - Je), xt = K.offsetHeight || 24;
    if (om({ left: Je, top: St + 4, width: Math.max(Ye, 1), height: Math.max(xt - 4, 1) }, K)) {
      R("blocked");
      return;
    }
    k({ left: Je, top: St, arrowX: Kt }), y("showing"), S.current = performance.now(), H.current.push(window.setTimeout(() => R("timeout"), am));
  }, [N, R]), Q(() => {
    if (N !== "showing") return;
    const _ = (Y) => {
      const ne = Y.target;
      if (!ne) return;
      const He = w.current?.querySelector(".mds-ask-tip-body");
      He instanceof Node && (He === ne || He.contains(ne)) || v.current?.contains(ne) || R("dismissed");
    }, K = () => R("dismissed"), re = () => R("dismissed"), ce = (Y) => {
      const ne = Y.target;
      ne && (ne.tagName === "INPUT" || ne.tagName === "TEXTAREA" || ne.tagName === "SELECT" || ne.isContentEditable) && R("interrupted");
    }, Ce = window.setInterval(() => {
      qr() && R("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", _, !0), window.addEventListener("scroll", K, !0), window.addEventListener("keydown", re, !0), document.addEventListener("focusin", ce, !0), () => {
      window.clearInterval(Ce), window.removeEventListener("pointerdown", _, !0), window.removeEventListener("scroll", K, !0), window.removeEventListener("keydown", re, !0), document.removeEventListener("focusin", ce, !0);
    };
  }, [N, R]);
  const q = (_) => {
    if (_.stopPropagation(), C.current = { x: _.clientX, y: _.clientY }, performance.now() - S.current < rm) {
      R("dismissed");
      return;
    }
  }, ke = (_) => {
    _.stopPropagation();
    const K = C.current;
    if (C.current = null, !K) return;
    Math.hypot(_.clientX - K.x, _.clientY - K.y) < sm ? R("opened") : R("dismissed");
  }, de = fe(() => {
    if (P.current) {
      R("opened");
      return;
    }
    J.current && pe(!1), n?.();
  }, [pe, n, R]), { isPressed: le, pressProps: F } = ae({ onPress: de, onLongPress: a }), te = fe(
    (_) => {
      _.key !== "Enter" && _.key !== " " || (_.preventDefault(), J.current && pe(!1), n?.());
    },
    [pe, n]
  ), me = m(e ? "sr.askUnread" : "sr.ask"), W = fe(
    (_) => {
      v.current = _, typeof g == "function" ? g(_) : g && (g.current = _);
    },
    [g]
  );
  return /* @__PURE__ */ d(
    "button",
    {
      ref: W,
      id: p,
      type: "button",
      className: ["mds-ask-button", c].filter(Boolean).join(" "),
      "aria-label": me,
      "data-ds-check": "ask-button",
      "data-pressed": le ? "" : void 0,
      "data-ds-invite": ye === "idle" ? void 0 : ye,
      "data-ds-ask-labeled": E ? "" : void 0,
      "data-ds-ask-label-fold": D ? "true" : void 0,
      style: { ...Fc(), ...f },
      onKeyDown: te,
      ...F,
      ...x,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ d("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t(hn, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          E ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: m("ask.label") }) : null
        ] }),
        N !== "idle" ? /* @__PURE__ */ d(
          "span",
          {
            ref: w,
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
                  onPointerDown: q,
                  onPointerUp: ke,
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
const yf = [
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
function wf({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const { isPressed: u, pressProps: h } = ae({ onPress: a }), c = ln(e, In.unread), p = n ?? (e > 0 ? m("sr.notificationsCount", { counted: c }) : m("sr.notifications")), f = [
    "mds-notifications-button",
    u ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: i,
      id: s,
      style: o,
      type: "button",
      className: f,
      "aria-label": p,
      "data-ds-check": "notifications-button",
      ...l,
      ...h,
      children: [
        /* @__PURE__ */ t(Gi, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Nf = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], lm = {
  truck: "M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z",
  check: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
  x: "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z",
  tag: "M246.15,133.18,146.83,33.86A19.85,19.85,0,0,0,132.69,28H40A12,12,0,0,0,28,40v92.69a19.85,19.85,0,0,0,5.86,14.14l99.32,99.32a20,20,0,0,0,28.28,0l84.69-84.69A20,20,0,0,0,246.15,133.18Zm-98.83,93.17L52,131V52h79l95.32,95.32ZM104,88A16,16,0,1,1,88,72,16,16,0,0,1,104,88Z",
  clock: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"
}, dm = {
  flag: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z",
  prohibit: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z",
  "steering-wheel": "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z",
  user: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z",
  bell: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z",
  "wifi-slash": "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z",
  "caret-left": "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z",
  "arrow-right": "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z",
  clock: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z",
  result: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
};
function ni({ path: e, className: n }) {
  return /* @__PURE__ */ t("svg", { className: n, viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: e }) });
}
function cm({ name: e, className: n }) {
  return /* @__PURE__ */ t(ni, { path: lm[e], className: n });
}
function Lt({ name: e, className: n }) {
  return /* @__PURE__ */ t(ni, { path: dm[e], className: n });
}
function Wt(...e) {
  return e.filter(Boolean).join(" ");
}
function ai(e, n, a) {
  const r = Ne();
  return e.map((s) => typeof s == "string" ? s : "name" in s ? s.name : n ? a || je(s.amount, { hidden: !0, texts: r }).aria : je(s.amount, { hidden: !1, texts: r }).aria).join("");
}
function mm({ amount: e, hidden: n }) {
  const { hidden: a } = Oe();
  return /* @__PURE__ */ t("span", { className: n || a ? "mds-notification-kit-hidden" : "mds-notification-kit-amount", children: /* @__PURE__ */ t(mn, { hidden: a || n, children: /* @__PURE__ */ t(Me, { value: e, size: "inherit" }) }) });
}
function Ra({ parts: e, hidden: n }) {
  return e.map((a, r) => typeof a == "string" ? /* @__PURE__ */ t("span", { children: a }, r) : "name" in a ? /* @__PURE__ */ t("b", { children: a.name }, r) : /* @__PURE__ */ t(mm, { amount: a.amount, hidden: n }, r));
}
function ri({ media: e, stamp: n }) {
  return /* @__PURE__ */ d(
    "span",
    {
      className: Wt("mds-notification-kit-media", e.kind === "stack" && "mds-notification-kit-media--stack"),
      "aria-hidden": "true",
      children: [
        e.kind === "photo" ? /* @__PURE__ */ t("img", { className: "mds-notification-kit-photo", src: e.src, alt: "" }) : null,
        e.kind === "stack" ? e.src.map((a) => /* @__PURE__ */ t("img", { className: "mds-notification-kit-photo", src: a, alt: "" }, a)) : null,
        e.kind === "icon" ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-photo", children: /* @__PURE__ */ t(Lt, { name: e.icon, className: "mds-notification-kit-icon" }) }) : null,
        n && e.kind !== "stack" ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-stamp", children: /* @__PURE__ */ t(cm, { name: n, className: "mds-notification-kit-stamp-icon" }) }) : null
      ]
    }
  );
}
function Af({
  count: e,
  label: n,
  arrivalKey: a,
  onPress: r,
  className: s,
  ref: o,
  ...i
}) {
  const [l, u] = j(e);
  e > 0 && e !== l && u(e);
  const [h, c] = j({ key: a, times: 0 });
  return h.key !== a && c({ key: a, times: h.times + 1 }), /* @__PURE__ */ t(
    "button",
    {
      ...i,
      ref: o,
      type: "button",
      className: Wt("mds-notifications-bell", e > 0 && "mds-notifications-bell--new", s),
      "aria-label": n,
      onClick: r,
      children: /* @__PURE__ */ d("span", { className: "mds-notifications-bell-tile", "aria-hidden": "true", children: [
        /* @__PURE__ */ t(
          "span",
          {
            className: Wt("mds-notifications-bell-swing", h.times > 0 && "mds-notifications-bell-swing--on"),
            children: /* @__PURE__ */ t(Lt, { name: "bell", className: "mds-notifications-bell-icon" })
          },
          h.times
        ),
        /* @__PURE__ */ t("span", { className: "mds-notifications-bell-count", dir: "ltr", children: l > 9 ? "9+" : l })
      ] })
    }
  );
}
const um = 5e3, hm = 16;
function Mf({
  item: e,
  hidden: n = !1,
  /* قاعدة المكتبة (ds-copy أ): النص من القاموس عبر t() — نفس نص النموذج. */
  hiddenLabel: a = m("money.ariaHidden"),
  duration: r = um,
  onOpen: s,
  onDismiss: o,
  className: i,
  ref: l,
  ...u
}) {
  const [h, c] = j(e), [p, f] = j(!1), g = B(null), x = B(!1), v = B(o), N = e?.id ?? null;
  e && e !== h && c(e), Q(() => {
    v.current = o;
  }), Q(() => {
    let w = 0;
    const A = requestAnimationFrame(() => {
      w = requestAnimationFrame(() => f(N !== null));
    }), H = N === null ? void 0 : setTimeout(() => v.current(N), r);
    return () => {
      cancelAnimationFrame(A), cancelAnimationFrame(w), clearTimeout(H);
    };
  }, [N, r]);
  const y = e ?? h, b = p && e !== null, k = (w) => {
    g.current === null || !e || g.current - w.clientY <= hm || (g.current = null, x.current = !0, o(e.id));
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ...u,
      ref: l,
      className: Wt("mds-notification-banner", b && "mds-notification-banner--open", i),
      role: "status",
      children: y ? /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: "mds-notification-banner-card",
          tabIndex: b ? 0 : -1,
          "aria-label": [ai(y.text, n, a), y.context].filter(Boolean).join(". "),
          onPointerDown: (w) => {
            g.current = w.clientY, x.current = !1;
          },
          onPointerMove: k,
          onPointerUp: () => {
            g.current = null;
          },
          onPointerCancel: () => {
            g.current = null;
          },
          onClick: () => {
            e && !x.current && s(e.id);
          },
          children: [
            /* @__PURE__ */ t(ri, { media: y.media, stamp: y.stamp }),
            /* @__PURE__ */ d("span", { className: "mds-notification-banner-body", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-notification-banner-text", children: /* @__PURE__ */ t(Ra, { parts: y.text, hidden: n }) }),
              y.context ? /* @__PURE__ */ t("span", { className: "mds-notification-banner-context", children: y.context }) : null
            ] }),
            /* @__PURE__ */ t(Lt, { name: "caret-left", className: "mds-notification-banner-arrow" })
          ]
        }
      ) : null
    }
  );
}
function pm({
  item: e,
  /* قاعدة المكتبة (ds-copy أ): نصوص المكوّن من القاموس عبر t() — النصان
     أنفسهما اللذان سلّمهما النموذج («جديد» و«المبلغ مخفي»). */
  unreadLabel: n = m("button.new"),
  hiddenLabel: a = m("money.ariaHidden"),
  hidden: r = !1,
  offline: s = !1,
  returned: o = !1,
  onOpen: i,
  onAction: l,
  className: u,
  ref: h,
  ...c
}) {
  const p = r && e.actionsWhenHidden || e.actions || [], f = [
    e.unread ? `${n}. ` : "",
    ai(e.text, r, a),
    e.context ? `. ${e.context}` : "",
    `. ${e.time}`
  ].join("");
  return /* @__PURE__ */ d(
    "li",
    {
      ...c,
      ref: h,
      className: Wt(
        "mds-notification-row",
        /* الفاصل المشترك (notification-kit): الخط بين الصفين المتجاورين
            يعيش في المكتبة المشتركة لا في ملف الصف وحده. */
        "mds-notification-kit-row",
        e.unread && "mds-notification-row--unread",
        e.gone && "mds-notification-row--gone",
        o && "mds-notification-row--returned",
        u
      ),
      children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "mds-notification-row-open",
            "aria-label": f,
            onClick: () => i(e.id)
          }
        ),
        /* @__PURE__ */ d("div", { className: "mds-notification-row-grid", children: [
          /* @__PURE__ */ t(ri, { media: e.media, stamp: e.stamp }),
          /* @__PURE__ */ d("div", { className: "mds-notification-row-body", "aria-hidden": "true", children: [
            /* @__PURE__ */ t("p", { className: "mds-notification-row-text", children: /* @__PURE__ */ t(Ra, { parts: e.text, hidden: r }) }),
            e.context ? /* @__PURE__ */ t("span", { className: "mds-notification-row-context", children: e.context }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-notification-row-time", "aria-hidden": "true", children: [
            e.time,
            /* @__PURE__ */ t("span", { className: "mds-notification-row-dot" })
          ] }),
          e.due && !e.result ? /* @__PURE__ */ t("div", { className: "mds-notification-row-line", children: /* @__PURE__ */ d("span", { className: "mds-notification-row-due", children: [
            /* @__PURE__ */ t(Lt, { name: "clock", className: "mds-notification-row-due-icon" }),
            e.due
          ] }) }) : null,
          e.result ? /* @__PURE__ */ d("div", { className: "mds-notification-row-line mds-notification-row-result", role: "status", children: [
            /* @__PURE__ */ t(Lt, { name: "result", className: "mds-notification-row-result-icon" }),
            e.result
          ] }) : null,
          !e.result && p.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-notification-row-line mds-notification-row-actions", children: p.map((g) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: `mds-notification-row-action mds-notification-row-action--${g.tone}`,
              disabled: s,
              onClick: () => l?.(e.id, g.id),
              children: /* @__PURE__ */ t(Ra, { parts: g.text, hidden: r })
            },
            g.id
          )) }) : null
        ] })
      ]
    }
  );
}
const fm = `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" focusable="false" viewBox="0 0 64 64"><circle class="mds-notifications-page-art-back" cx="32" cy="32" r="28" fill="var(--mds-color-brand-selected-bg, #E6EFF1)"/><path class="mds-notifications-page-art-bell" d="M32 14a13 13 0 0 1 13 13v9l4 6a2 2 0 0 1-1.700 3H16.700A2 2 0 0 1 15 42l4-6v-9a13 13 0 0 1 13-13z" fill="var(--mds-color-brand-logo, #164D59)" /><rect x="29" y="10" width="6" height="6" rx="3" fill="var(--mds-color-brand-data, #507F8B)" /><path class="mds-notifications-page-art-clapper" d="M26 45h12a6 6 0 0 1-12 0z" fill="var(--mds-color-brand-signal, #D97757)" /><path d="M24 27a8 8 0 0 1 6-7.700" fill="none" stroke="var(--mds-color-on-anchor-secondary, #A8C4C9)" stroke-width="2.600" stroke-linecap="round"/><circle class="mds-notifications-page-art-spark" cx="48" cy="17" r="6" fill="var(--mds-color-art-bell-spark, #E9B55F)"/></svg>
`, zr = 40, gm = { overflowAnchor: "none" }, bm = [0, 1, 2, 3, 4];
function Sf({
  title: e,
  backLabel: n,
  end: a,
  state: r = "ready",
  groups: s,
  notices: o = [],
  offline: i = !1,
  hidden: l = !1,
  loadingTitle: u,
  emptyTitle: h,
  emptyText: c,
  markAllText: p,
  newItemText: f,
  footer: g,
  returnedId: x,
  unreadLabel: v,
  hiddenLabel: N,
  onBack: y,
  onOpen: b,
  onAction: k,
  onMarkAllRead: w,
  onNoticeAction: A,
  scrollRef: H,
  className: S,
  ref: M,
  ...P
}) {
  const C = tt(), T = B(null), R = B({ first: null, height: 0 }), [Z, I] = j(!1);
  gs(H, () => T.current, []);
  const $ = s.filter((E) => E.items.length > 0), D = r === "ready" ? $[0]?.items[0]?.id ?? null : null, z = $.reduce((E, G) => E + G.items.filter((O) => O.unread).length, 0);
  Se(() => {
    const E = T.current;
    if (!E) return;
    const G = R.current;
    G.first !== null && D !== null && G.first !== D && $.some((J) => J.items.some((se) => se.id === G.first)) && E.scrollTop > zr && (E.scrollTop += E.scrollHeight - G.height, I(!0)), R.current = { first: D, height: E.scrollHeight };
  }, [D, $]);
  const V = () => {
    I(!1);
    const E = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    T.current?.scrollTo({ top: 0, behavior: E ? "auto" : "smooth" });
  };
  return /* @__PURE__ */ d("section", { ...P, ref: M, className: Wt("mds-notifications-page", S), "aria-labelledby": C, children: [
    /* @__PURE__ */ d("header", { className: "mds-notifications-page-bar", children: [
      /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-back", "aria-label": n, onClick: y, children: /* @__PURE__ */ t("span", { className: "mds-notifications-page-tile", children: /* @__PURE__ */ t(Lt, { name: "arrow-right", className: "mds-notifications-page-back-icon" }) }) }),
      /* @__PURE__ */ t("h1", { id: C, className: "mds-notifications-page-title", children: e }),
      a
    ] }),
    /* @__PURE__ */ d(
      "div",
      {
        ref: T,
        className: "mds-notifications-page-list",
        style: gm,
        "aria-busy": r === "loading",
        onScroll: (E) => {
          Z && E.currentTarget.scrollTop <= zr && I(!1);
        },
        children: [
          o.map((E) => /* @__PURE__ */ d("div", { className: "mds-notifications-page-notice", children: [
            /* @__PURE__ */ t("span", { className: "mds-notifications-page-notice-icon", children: /* @__PURE__ */ t(Lt, { name: E.icon, className: "mds-notifications-page-notice-glyph" }) }),
            /* @__PURE__ */ d("div", { className: "mds-notifications-page-notice-body", children: [
              /* @__PURE__ */ t("p", { className: "mds-notifications-page-notice-title", children: E.title }),
              /* @__PURE__ */ t("p", { className: "mds-notifications-page-notice-text", children: E.text }),
              E.actionText ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: "mds-notifications-page-notice-action",
                  onClick: () => A?.(E.id),
                  children: E.actionText
                }
              ) : null
            ] })
          ] }, E.id)),
          r === "loading" ? /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("div", { className: "mds-notifications-page-day", children: /* @__PURE__ */ t("h2", { className: "mds-notifications-page-day-title", children: u }) }),
            /* @__PURE__ */ t("ul", { className: "mds-notifications-page-group", "aria-hidden": "true", children: bm.map((E) => /* @__PURE__ */ d("li", { className: "mds-notifications-page-skeleton mds-notification-kit-row", children: [
              /* @__PURE__ */ t("span", { className: "mds-notifications-page-skeleton-photo" }),
              /* @__PURE__ */ t("span", { className: "mds-notifications-page-skeleton-lines" })
            ] }, E)) })
          ] }) : null,
          r === "empty" ? /* @__PURE__ */ d("div", { className: "mds-notifications-page-empty", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-notifications-page-art",
                "aria-hidden": "true",
                dangerouslySetInnerHTML: { __html: fm }
              }
            ),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-empty-title", children: h }),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-empty-text", children: c })
          ] }) : null,
          r === "ready" ? /* @__PURE__ */ d(ee, { children: [
            $.map((E, G) => /* @__PURE__ */ d("section", { "aria-labelledby": `${C}-${E.id}`, children: [
              /* @__PURE__ */ d("div", { className: "mds-notifications-page-day", children: [
                /* @__PURE__ */ t("h2", { id: `${C}-${E.id}`, className: "mds-notifications-page-day-title", children: E.title }),
                G === 0 && z > 1 ? /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-mark", onClick: w, children: p }) : null
              ] }),
              /* @__PURE__ */ t("ul", { className: "mds-notifications-page-group", role: "list", children: E.items.map((O) => /* @__PURE__ */ t(
                pm,
                {
                  item: O,
                  hidden: l,
                  offline: i,
                  returned: x === O.id,
                  unreadLabel: v,
                  hiddenLabel: N,
                  onOpen: b,
                  onAction: k
                },
                O.id
              )) })
            ] }, E.id)),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-footer", children: g })
          ] }) : null
        ]
      }
    ),
    Z ? /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-new", onClick: V, children: f }) : null
  ] });
}
function km() {
  return /* @__PURE__ */ t("svg", { className: "mds-page-search-lens", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" }) });
}
function vm() {
  return /* @__PURE__ */ t("svg", { className: "mds-page-search-clear-icon", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }) });
}
const xm = 12, ym = 4, Wr = 40, wm = 56, va = { side: 4, down: 60 };
function Cf({
  title: e,
  prefix: n,
  openLabel: a,
  inputLabel: r,
  cancelText: s,
  clearLabel: o,
  open: i,
  value: l,
  applied: u = !1,
  placement: h = "bar",
  start: c,
  end: p,
  guestBar: f,
  children: g,
  results: x,
  navigation: v,
  onOpen: N,
  onCancel: y,
  onValueChange: b,
  onSubmit: k,
  scrollRef: w,
  className: A,
  style: H,
  ref: S,
  ...M
}) {
  const P = B(null), C = B(null), T = B(null), R = B(null), Z = B(null), I = B(null), $ = B(null), D = B(i), [z, V] = j(null), [E, G] = j(0), [O, J] = j(!1), se = h === "below";
  Se(() => {
    const X = () => {
      const ye = P.current?.clientWidth ?? 0;
      if (!ye) return;
      const Ae = (de) => de?.offsetWidth ? de.offsetWidth + ym : 0, $e = se ? va.side : Ae(C.current), pe = se ? va.side : Ae(T.current), q = ye - 2 * xm, ke = {
        right: $e,
        left: pe,
        scale: (q - $e - pe - Wr) / (q - Wr),
        prefix: se ? 0 : R.current?.offsetWidth ?? 0,
        tight: !se && (Z.current?.offsetWidth ?? 0) > q - $e - pe - wm
      };
      V(
        (de) => de && Object.keys(ke).every((le) => de[le] === ke[le]) ? de : ke
      );
    };
    if (X(), typeof ResizeObserver > "u") return;
    const he = new ResizeObserver(X);
    for (const ye of [P, C, T, R, Z])
      ye.current && he.observe(ye.current);
    return () => he.disconnect();
  }, [se, e, n]), Q(() => {
    if (D.current === i) return;
    D.current = i;
    const X = I.current;
    i ? (document.activeElement !== X && X?.focus({ preventScroll: !0 }), X?.setSelectionRange(X.value.length, X.value.length)) : (X?.blur(), $.current?.focus({ preventScroll: !0 }));
  }, [i]), Q(() => {
    const X = window.visualViewport;
    if (!i || !X) return;
    let he;
    const ye = () => {
      clearTimeout(he), he = setTimeout(() => G(Math.max(0, Math.round(window.innerHeight - X.height))), 120);
    };
    return ye(), X.addEventListener("resize", ye), () => {
      clearTimeout(he), X.removeEventListener("resize", ye);
    };
  }, [i]);
  const be = {
    ...H,
    "--mds-page-search-right": `${z?.right ?? 0}px`,
    "--mds-page-search-left": `${z?.left ?? 0}px`,
    "--mds-page-search-down": `${se ? va.down : 0}px`,
    "--mds-page-search-scale": String(z?.scale ?? 1),
    "--mds-page-search-prefix": `${z?.prefix ?? 0}px`,
    "--mds-page-search-keyboard": `${i ? E : 0}px`
  }, ue = () => {
    I.current?.focus({ preventScroll: !0 }), J(!0), N();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ...M,
      ref: S,
      style: be,
      className: [
        "mds-page-search",
        i && "mds-page-search--open",
        l && "mds-page-search--typed",
        u && !i && "mds-page-search--applied",
        se && "mds-page-search--below",
        z?.tight && "mds-page-search--tight",
        !z && "mds-page-search--measuring",
        A
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d("header", { ref: P, className: "mds-page-search-bar", role: "search", children: [
          se ? /* @__PURE__ */ t("div", { className: "mds-page-search-guest", inert: i, children: f }) : /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("div", { ref: C, className: "mds-page-search-start", inert: i, children: c }),
            /* @__PURE__ */ t("div", { ref: T, className: "mds-page-search-end", inert: i, children: p })
          ] }),
          /* @__PURE__ */ d("div", { className: "mds-page-search-field", children: [
            /* @__PURE__ */ t("span", { className: "mds-page-search-cap mds-page-search-cap--right" }),
            /* @__PURE__ */ t("span", { className: "mds-page-search-middle" }),
            /* @__PURE__ */ t("span", { className: "mds-page-search-cap mds-page-search-cap--left" }),
            /* @__PURE__ */ d("div", { className: "mds-page-search-content", children: [
              /* @__PURE__ */ t(km, {}),
              /* @__PURE__ */ d("div", { className: "mds-page-search-words", children: [
                /* @__PURE__ */ d("div", { className: "mds-page-search-phrase", "aria-hidden": "true", children: [
                  /* @__PURE__ */ t("span", { ref: R, className: "mds-page-search-prefix", children: `${n} ` }),
                  /* @__PURE__ */ d("span", { ref: Z, className: "mds-page-search-name", children: [
                    /* @__PURE__ */ t("span", { className: "mds-page-search-name-strong", children: e }),
                    /* @__PURE__ */ t("span", { className: "mds-page-search-name-quiet", children: e })
                  ] })
                ] }),
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: I,
                    className: "mds-page-search-input",
                    type: "search",
                    enterKeyHint: "search",
                    autoComplete: "off",
                    "aria-label": r,
                    "aria-hidden": !i,
                    tabIndex: i ? 0 : -1,
                    value: l,
                    onChange: (X) => b(X.target.value),
                    onKeyDown: (X) => {
                      X.nativeEvent.isComposing || (X.key === "Enter" && l.trim() && k(l.trim()), X.key === "Escape" && (X.preventDefault(), J(!1), y()));
                    }
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-page-search-clear",
                "aria-label": o,
                tabIndex: i && l ? 0 : -1,
                "aria-hidden": !i || !l,
                disabled: !i || !l,
                onClick: () => {
                  b(""), I.current?.focus({ preventScroll: !0 });
                },
                children: /* @__PURE__ */ t(vm, {})
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-page-search-cancel",
                tabIndex: i ? 0 : -1,
                "aria-hidden": !i,
                disabled: !i,
                onClick: (X) => {
                  J(X.detail > 0), y();
                },
                children: s
              }
            )
          ] }),
          /* @__PURE__ */ t("h1", { className: "mds-page-search-heading", children: /* @__PURE__ */ t(
            "button",
            {
              ref: $,
              type: "button",
              className: `mds-page-search-opener${O ? " mds-page-search-opener--calm" : ""}`,
              "aria-label": a,
              "aria-expanded": i,
              tabIndex: i ? -1 : 0,
              onClick: ue,
              onBlur: () => J(!1)
            }
          ) })
        ] }),
        /* @__PURE__ */ t("main", { ref: w, className: "mds-page-search-page", inert: i, children: g }),
        v ? /* @__PURE__ */ t("div", { className: "mds-page-search-navigation", inert: i, children: v }) : null,
        /* @__PURE__ */ t("section", { className: "mds-page-search-results", "aria-live": "polite", "aria-label": r, inert: !i, children: x })
      ]
    }
  );
}
function Pf({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: s,
  target: o = "sheet",
  appearance: i = "default",
  expanded: l,
  onPress: u,
  className: h,
  id: c,
  style: p,
  ref: f,
  ...g
}) {
  const { isPressed: x, pressProps: v } = ae({ onPress: u }), N = i === "panel", y = [
    "mds-project-switcher",
    N ? "mds-project-switcher--panel" : "",
    x ? "mds-project-switcher--pressed" : "",
    h
  ].filter(Boolean).join(" "), b = o === "panel" || N ? !0 : !a;
  return /* @__PURE__ */ d(
    "button",
    {
      ref: f,
      id: c,
      style: p,
      type: "button",
      className: y,
      "data-ds-check": "project-switcher",
      "aria-haspopup": o === "panel" ? "dialog" : void 0,
      "aria-expanded": l,
      ...g,
      ...v,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-project-switcher-mark", children: /* @__PURE__ */ t(
          qe,
          {
            size: "sm",
            variant: "canvas",
            value: e,
            src: r === "person" ? s : void 0
          }
        ) }),
        /* @__PURE__ */ d("span", { className: "mds-project-switcher-text", children: [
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
          kt,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              N && l ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const Hf = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
], Nm = L("quality.search-debounce-ms"), Am = L("motion.exit.md");
function Bf({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: s,
  search: o,
  query: i,
  results: l,
  recent: u,
  onRecentPress: h,
  onRecentRemove: c,
  searchState: p = "idle",
  applied: f,
  onClearApplied: g,
  onMore: x,
  className: v,
  id: N,
  style: y,
  ref: b,
  children: k,
  ...w
}) {
  const [A, H] = j(!1), [S, M] = j(""), [P, C] = j(null), T = B(null), R = B(null), Z = B(null), I = B(null), $ = B(null), D = B(null), z = B({ L: 0, R: 0 }), V = B(null), E = B(!0), G = tt(), [O, J] = j(!1);
  Se(() => {
    const re = R.current;
    if (!re || typeof ResizeObserver > "u") return;
    const ce = 20 + L("layout.button-icon-gap"), Ce = () => {
      const ne = re.clientWidth - re.scrollWidth;
      J((xe) => xe ? ne < ce : ne < 0);
    };
    Ce();
    const Y = new ResizeObserver(Ce);
    return Y.observe(re), typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(() => Ce()).catch(() => {
    }), () => Y.disconnect();
  }, [A, s]);
  const se = fe(
    (re) => {
      H(!1), C(null), M(""), D.current !== null && clearTimeout(D.current), re && o?.onCancel?.();
    },
    [o]
  ), be = fe(() => {
    V.current !== null && (window.clearTimeout(V.current), V.current = null), se(E.current);
  }, [se]), ue = fe(
    (re) => {
      if (!A) return;
      if (E.current = re, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        se(re);
        return;
      }
      const { L: Ce, R: Y } = z.current;
      C({ mode: "closing", L: Ce, R: Y }), V.current !== null && window.clearTimeout(V.current), V.current = window.setTimeout(be, Am + 120);
    },
    [A, se, be]
  );
  Q(
    () => () => {
      V.current !== null && window.clearTimeout(V.current);
    },
    []
  ), Q(() => {
    if (!A) return;
    const re = (ce) => {
      ce.key === "Escape" && ue(!0);
    };
    return window.addEventListener("keydown", re), () => window.removeEventListener("keydown", re);
  }, [A, ue]);
  const X = () => {
    S && (D.current !== null && clearTimeout(D.current), o?.onQueryChange?.(S), o?.onSubmit?.(S));
  }, he = () => {
    if (A) return;
    let re = 0, ce = 0;
    const Ce = Z.current?.getBoundingClientRect(), Y = $.current;
    if (Ce && Y) {
      const ne = window.getComputedStyle(Y), xe = Y.getBoundingClientRect(), He = parseFloat(ne.paddingLeft) || 0, Qe = parseFloat(ne.paddingRight) || 0;
      re = Math.max(0, Ce.left - (xe.left + He)), ce = Math.max(0, xe.right - Qe - Ce.right);
    }
    z.current = { L: re, R: ce }, M(i ?? ""), ki(() => {
      H(!0), C({ mode: "from", L: re, R: ce });
    }), o?.onOpen?.(), T.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        C((ne) => ne && ne.mode === "from" ? { ...ne, mode: "open" } : ne);
      });
    });
  }, ye = (re) => {
    M(re), D.current !== null && clearTimeout(D.current), D.current = setTimeout(() => o?.onQueryChange?.(re), Nm);
  }, { isPressed: Ae, pressProps: $e } = ae({ onPress: he }), { isPressed: pe, pressProps: q } = ae({ onPress: () => ue(!0) }), { isPressed: ke, pressProps: de } = ae({ onPress: x }), { isPressed: le, pressProps: F } = ae({
    onPress: () => {
      M(""), D.current !== null && clearTimeout(D.current), o?.onQueryChange?.(""), T.current?.focus();
    }
  }), { pressProps: te } = ae({ onPress: () => o?.onQueryChange?.(S) }), { pressProps: me } = ae({ onPress: () => g?.() }), W = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    A ? "mds-context-bar--searching" : "",
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    A && P?.mode === "closing" ? "mds-context-bar--closing" : "",
    v
  ].filter(Boolean).join(" "), _ = A && (p !== "idle" || !!l), K = A && !S && !!u?.length;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (re) => {
        $.current = re, typeof b == "function" ? b(re) : b && (b.current = re);
      },
      id: N,
      style: y,
      className: W,
      role: "banner",
      "aria-label": s,
      "data-ds-check": "context-bar",
      ...w,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": A || void 0, children: e ?? k }),
        /* @__PURE__ */ d("div", { className: "mds-context-bar-center", children: [
          o ? /* @__PURE__ */ t(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                A ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ d(
                "button",
                {
                  ref: Z,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    O ? "mds-context-bar-box--icon-hidden" : "",
                    Ae ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": s,
                  "aria-describedby": G,
                  "aria-hidden": A || void 0,
                  inert: A || void 0,
                  ...$e,
                  children: [
                    O ? null : /* @__PURE__ */ t(Ns, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: R, className: "mds-context-bar-name", children: s }),
                    /* @__PURE__ */ t("span", { id: G, className: "mds-context-bar-hint", children: m("search.openHint", { screen: s }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: R, className: "mds-context-bar-name mds-context-bar-name--bare", children: s }) }),
          A ? /* @__PURE__ */ d(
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
              onTransitionEnd: (re) => {
                re.propertyName === "clip-path" && P?.mode === "closing" && be();
              },
              children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: T,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: m("search.placeholder", { screen: s }),
                    value: S,
                    onChange: (re) => ye(re.target.value),
                    onKeyDown: (re) => {
                      re.key === "Enter" && X();
                    },
                    "aria-label": m("search.placeholder", { screen: s })
                  }
                ),
                S ? /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      le ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": m("sr.clearSearch"),
                    ...F,
                    children: /* @__PURE__ */ t(Tt, {})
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
                pe ? "mds-context-bar-cancel--pressed" : ""
              ].filter(Boolean).join(" "),
              ...q,
              children: m("button.cancel")
            }
          ) : null
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-context-bar-end", "aria-hidden": A || void 0, children: [
          n,
          a === "sub" && x ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                ke ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": m("sr.more"),
              ...de,
              children: /* @__PURE__ */ t(Ja, {})
            }
          ) : null
        ] }),
        A ? (
          /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
             يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
             الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
          /* @__PURE__ */ d("div", { className: "mds-context-bar-below", children: [
            K ? /* @__PURE__ */ d("div", { className: "mds-context-bar-recent", children: [
              /* @__PURE__ */ t("p", { className: "mds-context-bar-recent-title mds-type-caption-strong", children: m("search.recentTitle") }),
              u.slice(0, 5).map((re) => /* @__PURE__ */ t(Mm, { text: re, onPress: h, onRemove: c }, re))
            ] }) : null,
            _ ? /* @__PURE__ */ d("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
              p === "loading" ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                /* @__PURE__ */ t("div", { className: "mds-context-bar-loading", "aria-hidden": "true", children: [0, 1, 2].map((re) => /* @__PURE__ */ t(oe, { variant: "body", className: "mds-context-bar-loading-row" }, re)) })
              ) : null,
              p === "empty" ? /* @__PURE__ */ d("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: m("search.empty", { query: S, screen: s }) }),
                /* @__PURE__ */ t("p", { className: "mds-type-caption", children: m("search.emptyHint") })
              ] }) : null,
              p === "error" ? /* @__PURE__ */ d("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: m("search.error") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "mds-context-bar-retry",
                    ...te,
                    children: m("button.retry")
                  }
                )
              ] }) : null,
              l
            ] }) : null
          ] })
        ) : f ? /* @__PURE__ */ d("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ t("span", { className: "mds-context-bar-applied-text mds-type-caption", children: m("search.applied", { query: f }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": m("sr.clearSearch"),
              ...me,
              children: /* @__PURE__ */ t(Tt, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function Mm({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: s } = ae({ onPress: () => n?.(e) }), { pressProps: o } = ae({ onPress: () => a?.(e) });
  return /* @__PURE__ */ d("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ d("button", { type: "button", className: "mds-context-bar-recent-hit", ...s, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(tr, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": m("sr.removeRecent", { text: e }),
        ...o,
        children: /* @__PURE__ */ t(Gt, { size: 20 })
      }
    ) : null
  ] });
}
const Tf = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function Sm({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function Zf({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: s,
  onPress: o,
  className: i,
  ref: l,
  ...u
}) {
  const { isPressed: h, pressProps: c } = ae({ onPress: o }), p = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    h ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: l,
      type: "button",
      role: "tab",
      className: p,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && s ? s : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...u,
      ...c,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(Sm, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function Lf({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = bs.toArray(e), h = u.some(
    (p) => p && typeof p == "object" && "props" in p && p.props.selected !== void 0
  ), c = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...l,
      children: u.map((p, f) => {
        if (p && typeof p == "object" && "props" in p) {
          const g = p.props, x = h ? g.selected === !0 : f === c;
          return {
            ...p,
            props: { ...g, selected: x, onPress: () => {
              g.onPress?.(), a?.(f);
            } }
          };
        }
        return p;
      })
    }
  );
}
const $f = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function jf({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("header", { ref: l, id: o, style: i, className: h, "data-ds-check": "page-header", ...u, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Rf = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Cm = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function Ef({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...o
}) {
  const i = ws(e === "sending"), l = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !i ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      className: l,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      "data-ds-check": "save-state",
      ...o,
      children: [
        e === "draft" ? /* @__PURE__ */ t(Ro, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Ka, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(un, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: Cm[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const Vf = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function If({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = B(null), h = B(0), c = B(0), p = n ? 5e3 : 3e3;
  Q(() => (h.current = p, c.current = Date.now(), u.current = window.setTimeout(() => a?.(), p), () => {
    u.current && window.clearTimeout(u.current), u.current = null;
  }), [e, p]);
  const f = () => {
    u.current && (window.clearTimeout(u.current), u.current = null, h.current -= Date.now() - c.current);
  }, g = () => {
    u.current || (c.current = Date.now(), u.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  }, x = ["mds-toast", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: x,
      role: "status",
      onFocus: f,
      onBlur: g,
      "data-ds-check": "toast",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text mds-clamp-2", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Df = [
  "default",
  "withAction",
  "focusedPaused"
];
function Ff({
  start: e,
  tools: n,
  end: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = ["mds-tool-row", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: u,
      "data-ds-check": "tool-row",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-tool-row-start", children: e }),
        n?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--tools", children: n.map((h, c) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: h }, c)) }) : null,
        a?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--end", children: a.map((h, c) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: h }, c)) }) : null
      ]
    }
  );
}
const _f = [
  "default",
  "calendarMode",
  "listMode",
  "marketRow"
], ie = {
  curve: {
    power: L("motion.brand.logo.curve.power"),
    settleDecay: L("motion.brand.logo.curve.settle-decay"),
    settleTurns: L("motion.brand.logo.curve.settle-turns"),
    settleSoftTurns: L("motion.brand.logo.curve.settle-soft-turns")
  },
  joinMs: L("motion.brand.logo.join-ms"),
  joinLongMs: L("motion.brand.logo.join-long-ms"),
  maxFrameMs: L("motion.brand.logo.max-frame-ms"),
  pinStepMs: L("motion.brand.logo.pin-step-ms"),
  listenAttackMs: L("motion.brand.logo.listen-attack-ms"),
  travel: {
    startMs: L("motion.brand.logo.travel.start-ms"),
    armMs: L("motion.brand.logo.travel.arm-ms"),
    openMs: L("motion.brand.logo.travel.open-ms"),
    openDailyMs: L("motion.brand.logo.travel.open-daily-ms"),
    followMs: L("motion.brand.logo.travel.follow-ms"),
    spread: L("motion.brand.logo.travel.spread"),
    spreadRatio: L("motion.brand.logo.travel.spread-ratio"),
    climb: L("motion.brand.logo.travel.climb"),
    land: L("motion.brand.logo.travel.land"),
    landLeadMs: L("motion.brand.logo.travel.land-lead-ms"),
    landStepMs: L("motion.brand.logo.travel.land-step-ms"),
    landTailMs: L("motion.brand.logo.travel.land-tail-ms")
  },
  openFirst: {
    seed: L("motion.brand.logo.open-first.seed"),
    seedMs: L("motion.brand.logo.open-first.seed-ms"),
    moveAtMs: L("motion.brand.logo.open-first.move-at-ms"),
    moveMs: L("motion.brand.logo.open-first.move-ms"),
    stretchAtMs: L("motion.brand.logo.open-first.stretch-at-ms"),
    stretchMs: L("motion.brand.logo.open-first.stretch-ms"),
    stretchEndMs: L("motion.brand.logo.open-first.stretch-end-ms"),
    bornTopAtMs: L("motion.brand.logo.open-first.born-top-at-ms"),
    bornLeftAtMs: L("motion.brand.logo.open-first.born-left-at-ms"),
    bornBottomAtMs: L("motion.brand.logo.open-first.born-bottom-at-ms"),
    bornMs: L("motion.brand.logo.open-first.born-ms"),
    bornWidenMs: L("motion.brand.logo.open-first.born-widen-ms"),
    bornFrom: L("motion.brand.logo.open-first.born-from"),
    bornOver: L("motion.brand.logo.open-first.born-over"),
    bornOverAtMs: L("motion.brand.logo.open-first.born-over-at-ms"),
    bornOverMs: L("motion.brand.logo.open-first.born-over-ms"),
    closeAtMs: L("motion.brand.logo.open-first.close-at-ms"),
    closeMs: L("motion.brand.logo.open-first.close-ms"),
    close: L("motion.brand.logo.open-first.close"),
    closeTopAtMs: L("motion.brand.logo.open-first.close-top-at-ms"),
    closeTopMs: L("motion.brand.logo.open-first.close-top-ms"),
    closeTop: L("motion.brand.logo.open-first.close-top"),
    symbolMs: L("motion.brand.logo.open-first.symbol-ms"),
    nameAtMs: L("motion.brand.logo.open-first.name-at-ms"),
    nameMs: L("motion.brand.logo.open-first.name-ms"),
    nameRevealMs: L("motion.brand.logo.open-first.name-reveal-ms"),
    nameShift: L("motion.brand.logo.open-first.name-shift"),
    nameHidden: L("motion.brand.logo.open-first.name-hidden"),
    departAtMs: L("motion.brand.logo.open-first.depart-at-ms")
  },
  openReturn: {
    appearMs: L("motion.brand.logo.open-return.appear-ms"),
    openAtMs: L("motion.brand.logo.open-return.open-at-ms"),
    openMs: L("motion.brand.logo.open-return.open-ms"),
    closed: L("motion.brand.logo.open-return.closed"),
    slide: L("motion.brand.logo.open-return.slide"),
    slideMs: L("motion.brand.logo.open-return.slide-ms"),
    symbolMs: L("motion.brand.logo.open-return.symbol-ms"),
    nameAtMs: L("motion.brand.logo.open-return.name-at-ms"),
    nameMs: L("motion.brand.logo.open-return.name-ms"),
    nameShowMs: L("motion.brand.logo.open-return.name-show-ms"),
    nameShowLeadMs: L("motion.brand.logo.open-return.name-show-lead-ms"),
    nameShift: L("motion.brand.logo.open-return.name-shift"),
    nameBackLeadMs: L("motion.brand.logo.open-return.name-back-lead-ms"),
    nameBackMs: L("motion.brand.logo.open-return.name-back-ms"),
    nameGoneAtMs: L("motion.brand.logo.open-return.name-gone-at-ms"),
    nameGoneMs: L("motion.brand.logo.open-return.name-gone-ms"),
    departAtMs: L("motion.brand.logo.open-return.depart-at-ms")
  },
  openDaily: {
    nameFadeMs: L("motion.brand.logo.open-daily.name-fade-ms"),
    departAtMs: L("motion.brand.logo.open-daily.depart-at-ms")
  },
  opening: {
    dotsAtMs: L("motion.brand.logo.opening.dots-at-ms"),
    dotsMs: L("motion.brand.logo.opening.dots-ms"),
    dotsDrop: L("motion.brand.logo.opening.dots-drop"),
    nameFadeMs: L("motion.brand.logo.opening.name-fade-ms"),
    nameEdge: L("motion.brand.logo.opening.name-edge"),
    pageAtMs: L("motion.brand.logo.opening.page-at-ms"),
    pageMs: L("motion.brand.logo.opening.page-ms"),
    reducedDepartAtMs: L("motion.brand.logo.opening.reduced-depart-at-ms"),
    reducedMs: L("motion.brand.logo.opening.reduced-ms"),
    reducedPageAt: L("motion.brand.logo.opening.reduced-page-at"),
    splashMs: L("motion.brand.logo.opening.splash-ms")
  },
  invite: {
    tight: L("motion.brand.logo.invite.tight"),
    tightMs: L("motion.brand.logo.invite.tight-ms"),
    openMs: L("motion.brand.logo.invite.open-ms"),
    burst: L("motion.brand.logo.invite.burst"),
    burstAtMs: L("motion.brand.logo.invite.burst-at-ms"),
    burstMs: L("motion.brand.logo.invite.burst-ms"),
    burstStepMs: L("motion.brand.logo.invite.burst-step-ms"),
    lookX: L("motion.brand.logo.invite.look-x"),
    lookY: L("motion.brand.logo.invite.look-y"),
    lookAtMs: L("motion.brand.logo.invite.look-at-ms"),
    lookMs: L("motion.brand.logo.invite.look-ms"),
    backAtMs: L("motion.brand.logo.invite.back-at-ms"),
    backMs: L("motion.brand.logo.invite.back-ms")
  },
  start: {
    lookY: L("motion.brand.logo.start.look-y"),
    lookAtMs: L("motion.brand.logo.start.look-at-ms"),
    lookMs: L("motion.brand.logo.start.look-ms"),
    backAtMs: L("motion.brand.logo.start.back-at-ms"),
    backMs: L("motion.brand.logo.start.back-ms")
  },
  holdPress: {
    tight: L("motion.brand.logo.hold-press.tight"),
    tightMs: L("motion.brand.logo.hold-press.tight-ms"),
    longMs: L("motion.brand.logo.hold-press.long-ms")
  },
  arm: {
    open: L("motion.brand.logo.arm.open"),
    openMs: L("motion.brand.logo.arm.open-ms")
  },
  wait: {
    open: L("motion.brand.logo.wait.open"),
    openMs: L("motion.brand.logo.wait.open-ms")
  },
  saved: {
    tight: L("motion.brand.logo.saved.tight"),
    tightMs: L("motion.brand.logo.saved.tight-ms"),
    openMs: L("motion.brand.logo.saved.open-ms")
  },
  answer: {
    tight: L("motion.brand.logo.answer.tight"),
    tightMs: L("motion.brand.logo.answer.tight-ms"),
    openMs: L("motion.brand.logo.answer.open-ms")
  },
  think: {
    turnMs: L("motion.brand.logo.think.turn-ms"),
    reach: L("motion.brand.logo.think.reach"),
    rampMs: L("motion.brand.logo.think.ramp-ms"),
    phase: L("motion.brand.logo.think.phase"),
    reducedStepMs: L("motion.brand.logo.think.reduced-step-ms"),
    reducedTint: L("motion.brand.logo.think.reduced-tint")
  },
  listen: {
    rest: L("motion.brand.logo.listen.rest"),
    talk: L("motion.brand.logo.listen.talk"),
    reach: L("motion.brand.logo.listen.reach"),
    push: L("motion.brand.logo.listen.push"),
    beatMs: L("motion.brand.logo.listen.beat-ms"),
    rise: L("motion.brand.logo.listen.rise"),
    wakeMs: L("motion.brand.logo.listen.wake-ms"),
    calmMs: L("motion.brand.logo.listen.calm-ms"),
    floor: L("motion.brand.logo.listen.floor"),
    ringNear: L("motion.brand.logo.listen.ring-near"),
    ringReach: L("motion.brand.logo.listen.ring-reach"),
    ringGain: L("motion.brand.logo.listen.ring-gain"),
    ringAttack: L("motion.brand.logo.listen.ring-attack"),
    ringRest: L("motion.brand.logo.listen.ring-rest"),
    ringRestOpacity: L("motion.brand.logo.listen.ring-rest-opacity"),
    ringStroke: L("motion.brand.logo.listen.ring-stroke"),
    reducedTint: L("motion.brand.logo.listen.reduced-tint")
  },
  write: {
    showAtMs: L("motion.brand.logo.write.show-at-ms"),
    showMs: L("motion.brand.logo.write.show-ms"),
    firstAtMs: L("motion.brand.logo.write.first-at-ms"),
    firstMs: L("motion.brand.logo.write.first-ms"),
    nextAtMs: L("motion.brand.logo.write.next-at-ms"),
    nextMs: L("motion.brand.logo.write.next-ms"),
    hopMs: L("motion.brand.logo.write.hop-ms"),
    hopShowMs: L("motion.brand.logo.write.hop-show-ms"),
    leaveAtMs: L("motion.brand.logo.write.leave-at-ms"),
    leaveMs: L("motion.brand.logo.write.leave-ms"),
    easeShare: L("motion.brand.logo.write.ease-share"),
    overshootStart: L("motion.brand.logo.write.overshoot-start"),
    overshootEnd: L("motion.brand.logo.write.overshoot-end")
  }
}, Ie = 192, et = Ie / 2, Wn = 116, ia = 64, Cn = 12, ft = et - ia, Pn = () => ({ x0: 0, y0: 0, x1: Wn, y1: ia, dx: 0, dy: 0, hidden: !1 });
function Ke() {
  return { pieces: [Pn(), Pn(), Pn(), Pn()], ring: { gap: 0, opacity: 0 }, lit: -1, glow: 0, opacity: 1 };
}
const Mt = (e, n = 0, a = 1) => Math.min(a, Math.max(n, e)), ve = (e, n, a) => Mt((e - n) / a), Pe = (e, n, a) => e + (n - e) * a, sn = ie.curve.power, $t = (e) => 1 - Math.pow(1 - e, sn), Ea = (e) => Math.pow(e, sn), De = (e) => e < 0.5 ? Math.pow(2, sn - 1) * Math.pow(e, sn) : 1 - Math.pow(2 - 2 * e, sn) / 2, qt = (e) => Math.sin(Math.PI * Mt(e)), Ut = (e, n = ie.curve.settleTurns) => e <= 0 ? 0 : e >= 1 ? 1 : 1 - Math.exp(-ie.curve.settleDecay * e) * Math.cos(2 * Math.PI * n * e);
function ut(e, n, a = 0, r = 0) {
  const s = et - n + a, o = et - n + r, i = et + n + a, l = et + n + r, [u, h, c, p] = e.pieces;
  return u.x1 = i - Cn, u.y1 = o, h.x1 = l - Cn, h.y1 = Ie - i, c.x1 = Ie - s - Cn, c.y1 = Ie - l, p.x1 = Ie - o - Cn, p.y1 = s, e;
}
function Pm(e) {
  const [n, a, r, s] = e.pieces;
  return { x: (s.y1 + Ie - a.y1) / 2, y: (n.y1 + Ie - r.y1) / 2 };
}
const Dt = (e, n) => Math.abs(e - n) < 0.01;
function Hm(e) {
  return Dt(e.x0, 0) && Dt(e.y0, 0) && Dt(e.dx, 0) && Dt(e.dy, 0) && Dt(e.x1, Wn) && Dt(e.y1, ia);
}
function Bm(e) {
  const n = e.x0 + e.dx, a = e.y0 + e.dy, r = e.x1 + e.dx, s = e.y1 + e.dy, o = Math.min(1, Math.max(0.01, r - n) / 60, Math.max(0.01, s - a) / 52), i = 36 * o, l = 8 * o, u = 12 * o, h = i * 0.447, c = (p) => p.toFixed(2);
  return `M${c(n + i)} ${c(a)}H${c(r - l)}Q${c(r)} ${c(a)} ${c(r)} ${c(a + l)}V${c(s - l)}Q${c(r)} ${c(s)} ${c(r - l)} ${c(s)}H${c(n + u)}Q${c(n)} ${c(s)} ${c(n)} ${c(s - u)}V${c(a + i)}C${c(n)} ${c(a + h)} ${c(n + h)} ${c(a)} ${c(n + i)} ${c(a)}Z`;
}
function Tm(e) {
  const n = -e, a = Ie + e, r = 36, s = Ie - r, o = (r + e) * 0.553, i = (l) => l.toFixed(2);
  return `M${r} ${i(n)}H${s}C${i(s + o)} ${i(n)} ${i(a)} ${i(r - o)} ${i(a)} ${r}V${s}C${i(a)} ${i(s + o)} ${i(s + o)} ${i(a)} ${s} ${i(a)}H${r}C${i(r - o)} ${i(a)} ${i(n)} ${i(s + o)} ${i(n)} ${s}V${r}C${i(n)} ${i(r - o)} ${i(r - o)} ${i(n)} ${r} ${i(n)}Z`;
}
function si(e, n, a) {
  const r = Ke();
  return r.pieces.forEach((s, o) => {
    const i = e.pieces[o], l = n.pieces[o];
    s.x0 = Pe(i.x0, l.x0, a), s.y0 = Pe(i.y0, l.y0, a), s.x1 = Pe(i.x1, l.x1, a), s.y1 = Pe(i.y1, l.y1, a), s.dx = Pe(i.dx, l.dx, a), s.dy = Pe(i.dy, l.dy, a), s.hidden = a < 1 ? i.hidden && a < ie.travel.spreadRatio / 2 : l.hidden;
  }), r.ring = n.ring.opacity > 0 ? { gap: n.ring.gap, opacity: n.ring.opacity * a } : { gap: e.ring.gap, opacity: e.ring.opacity * (1 - a) }, r.opacity = Pe(e.opacity, n.opacity, a), r.glow = Pe(e.glow, n.glow, a), r.lit = n.lit, r;
}
const xa = (e, n, a, r, s) => e < r ? Pe(n, a, De(ve(e, 0, r))) : Pe(a, ft, Ut(ve(e, r, s)));
function Ur(e, n) {
  const a = Ke();
  switch (e) {
    case "invite": {
      const r = ie.invite, s = De(ve(n, r.lookAtMs, r.lookMs)) - De(ve(n, r.backAtMs, r.backMs));
      return ut(a, xa(n, ft, r.tight, r.tightMs, r.openMs), r.lookX * s, r.lookY * s), a.pieces.forEach((o, i) => {
        o.dy -= r.burst * qt(ve(n, r.burstAtMs + i * r.burstStepMs, r.burstMs));
      }), a;
    }
    case "start": {
      const r = ie.start, s = De(ve(n, r.lookAtMs, r.lookMs)) - De(ve(n, r.backAtMs, r.backMs));
      return ut(a, ft, 0, r.lookY * s);
    }
    case "press":
      return ut(a, Pe(ft, ie.holdPress.tight, De(ve(n, 0, ie.holdPress.tightMs))));
    case "arm":
      return ut(a, Pe(ft, ie.arm.open, Ut(ve(n, 0, ie.arm.openMs))));
    case "wait":
      return ut(a, Pe(ft, ie.wait.open, Ut(ve(n, 0, ie.wait.openMs))));
    case "saved":
      return ut(a, xa(n, ie.wait.open, ie.saved.tight, ie.saved.tightMs, ie.saved.openMs));
    case "answer":
      return ut(a, xa(n, ft, ie.answer.tight, ie.answer.tightMs, ie.answer.openMs));
    case "think": {
      const r = ie.think, s = -(n / r.turnMs) * 2 * Math.PI - r.phase, o = r.reach * De(ve(n, 0, r.rampMs));
      return ut(a, ft, o * Math.cos(s), o * Math.sin(s));
    }
    default:
      return a;
  }
}
function ii(e) {
  switch (e) {
    case "invite":
      return ie.invite.backAtMs + ie.invite.backMs;
    case "start":
      return ie.start.backAtMs + ie.start.backMs;
    case "saved":
      return ie.saved.tightMs + ie.saved.openMs;
    case "answer":
      return ie.answer.tightMs + ie.answer.openMs;
    default:
      return null;
  }
}
function Zm(e) {
  switch (e) {
    case "press":
      return ie.holdPress.tightMs;
    case "arm":
      return ie.arm.openMs;
    case "wait":
      return ie.wait.openMs;
    case "think":
    case "listen":
      return null;
    default:
      return ii(e) ?? 0;
  }
}
const Hn = (e) => e === "none" || e === "think" || e === "wait" ? ie.joinLongMs : ie.joinMs;
function ya() {
  const e = ie.listen;
  let n = -1, a = 0, r = 0, s = 0;
  return {
    step(o, i) {
      const l = Mt(i), u = l > e.floor;
      n >= 0 && (n += o), n >= e.beatMs ? n = u ? n - e.beatMs : -1 : n < 0 && u && (n = o), n >= 0 && n <= o ? (a = l, r = l) : n >= 0 && n < e.beatMs * e.rise && (r = Math.max(r, l), a = Math.min(r, a + o / ie.listenAttackMs));
      const c = n < 0 || !u && e.beatMs - n <= e.calmMs;
      s = Mt(c ? s - o / e.calmMs : s + o / e.wakeMs);
    },
    state(o) {
      const i = Ke(), l = n < 0 ? 0 : n / e.beatMs, u = n < 0 ? 0 : a * (l < e.rise ? De(l / e.rise) : 1 - De((l - e.rise) / (1 - e.rise)));
      if (o)
        return i.glow = e.reducedTint * u, i.ring = { gap: e.ringRest, opacity: e.ringRestOpacity }, i;
      const h = De(s);
      ut(i, Pe(e.rest, e.talk, h) + e.reach * u), i.pieces.forEach((f) => {
        f.dy -= e.push * u;
      });
      const c = n < 0 ? 0 : a * e.ringGain * Math.min(1, l * e.ringAttack) * (1 - l) * h, p = e.ringRestOpacity * (1 - h);
      return i.ring = c > p ? { gap: e.ringNear + e.ringReach * $t(l), opacity: c } : { gap: e.ringRest, opacity: p }, i;
    }
  };
}
function oi(e, n, a, r, s) {
  const o = ie.travel, i = (u) => {
    const h = Mt(u / r);
    return { x: Pe(e.x, n.x, De(h)), y: Pe(e.y, n.y, De(Math.pow(h, o.climb))), k: Pe(e.k, n.k, De(h)) };
  }, l = i(a);
  return [1, 2, 3, 0].forEach((u, h) => {
    const c = i(a - h * o.followMs), p = (y, b) => Mt((y - b) / l.k * o.spreadRatio, -o.spread, o.spread), f = p(c.x + et * c.k, l.x + et * l.k), g = p(c.y + et * c.k, l.y + et * l.k), [x, v] = [[f, g], [g, -f], [-f, -g], [-g, f]][u], N = s.pieces[u];
    N.dx += x, N.dy += v, N.dy += o.land * qt(ve(a, r + h * o.landStepMs - o.landLeadMs, o.landLeadMs + o.landTailMs));
  }), l;
}
const li = (e) => e + 3 * ie.travel.landStepMs + ie.travel.landTailMs;
function Lm(e) {
  const n = ie.openFirst, a = Ke(), [r, s, o, i] = a.pieces, l = n.seed * Ut(ve(e, 0, n.seedMs), ie.curve.settleSoftTurns), u = De(ve(e, n.moveAtMs, n.moveMs));
  e < n.stretchEndMs && (s.x0 = Pe(et - l, 0, $t(ve(e, n.stretchAtMs, n.stretchMs))), s.x1 = Pe(et + l, Wn, u), s.y0 = Pe(et - l, 0, u), s.y1 = Pe(et + l, ia, u));
  const h = (c, p) => {
    const f = ve(e, p, n.bornMs);
    c.hidden = f <= 0, c.x1 = Pe(n.bornFrom, Wn, De(ve(e, p, n.bornWidenMs))), c.x0 = Pe(n.bornFrom, 0, $t(f)) - n.bornOver * qt(ve(e, p + n.bornOverAtMs, n.bornOverMs));
  };
  return h(r, n.bornTopAtMs), h(i, n.bornLeftAtMs), h(o, n.bornBottomAtMs), s.dx -= n.close * qt(ve(e, n.closeAtMs, n.closeMs)), r.dx -= n.closeTop * qt(ve(e, n.closeTopAtMs, n.closeTopMs)), a;
}
function $m(e) {
  const n = ie.openReturn, a = Ke();
  a.opacity = ve(e, 0, n.appearMs), ut(a, Pe(n.closed, ft, Ut(ve(e, n.openAtMs, n.openMs))));
  const r = -n.slide * qt(ve(e, n.openAtMs, n.slideMs));
  return a.pieces.forEach((s) => {
    s.dx = r;
  }), a;
}
const Va = (e) => ({ "open-first": ie.openFirst, "open-daily": ie.openDaily, "open-return": ie.openReturn })[e].departAtMs, Gr = (e) => e === "open-daily" ? ie.travel.openDailyMs : ie.travel.openMs;
function jm(e, n) {
  const a = Va(e), r = ie.opening, s = ve(n, a + r.pageAtMs, r.pageMs);
  if (e === "open-daily")
    return {
      symbol: Ke(),
      name: { shift: 0, hidden: 0, opacity: 1 - ve(n, a, ie.openDaily.nameFadeMs), dots: 0, behind: !1 },
      page: s
    };
  const o = e === "open-first", i = o ? ie.openFirst.nameAtMs : ie.openReturn.nameAtMs, l = -r.dotsDrop * (1 - $t(ve(n, i + r.dotsAtMs, r.dotsMs)));
  if (o) {
    const c = ie.openFirst;
    return {
      symbol: n < c.symbolMs ? Lm(n) : Ke(),
      name: {
        shift: c.nameShift * (1 - $t(ve(n, i, c.nameMs))),
        hidden: c.nameHidden * (1 - De(ve(n, i, c.nameRevealMs))),
        opacity: n > i ? 1 - ve(n, a, r.nameFadeMs) : 0,
        dots: l,
        behind: !0
      },
      page: s
    };
  }
  const u = ie.openReturn, h = Ut(ve(n, i, u.nameMs)) - Ea(ve(n, a - u.nameBackLeadMs, u.nameBackMs));
  return {
    symbol: n < u.symbolMs ? $m(n) : Ke(),
    name: {
      shift: u.nameShift * (1 - h),
      hidden: 0,
      opacity: ve(n, i - u.nameShowLeadMs, u.nameShowMs) * (1 - ve(n, a + u.nameGoneAtMs, u.nameGoneMs)),
      dots: l,
      behind: !0
    },
    page: s
  };
}
const di = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", Ge = {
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
}, Rm = [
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
], Em = [2, 3, 0, 1], Vm = ["base", "signal", "base", "data"];
function Ia({ size: e, unread: n = !1, className: a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: ["mds-micro-logo-symbol", a].filter(Boolean).join(" "),
      viewBox: `16 16 ${Ie} ${Ie}`,
      width: e,
      height: e,
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ d("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("path", { className: "mds-micro-logo-ring" }),
        Em.map((r) => /* @__PURE__ */ t(
          "path",
          {
            "data-piece": r,
            className: `mds-micro-logo-piece mds-micro-logo-piece--${Vm[r]}`,
            d: di,
            transform: `rotate(${r * 90} 96 96)`
          },
          r
        )),
        n ? /* @__PURE__ */ t("circle", { className: "mds-micro-logo-unread", cx: Ie / 2, cy: Ie / 2, r: L("size.dot-ask") / 2 * (Ie / e) }) : null
      ] })
    }
  );
}
function Im() {
  return /* @__PURE__ */ t("svg", { className: "mds-micro-logo-name", viewBox: Ge.viewBox, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("g", { transform: Ge.frame, children: /* @__PURE__ */ t("g", { transform: Ge.lettering, children: /* @__PURE__ */ t("g", { className: "mds-micro-logo-letters", children: Rm.map((e) => /* @__PURE__ */ t("g", { transform: e.transform, children: e.paths.map(
    (n) => n.dot ? /* @__PURE__ */ t("g", { className: "mds-micro-logo-dot", children: /* @__PURE__ */ t("path", { d: n.d, transform: n.transform, fillRule: "evenodd" }) }, n.transform) : /* @__PURE__ */ t("path", { d: n.d, transform: n.transform, fillRule: "evenodd" }, n.transform)
  ) }, e.name)) }) }) }) });
}
function Un(e) {
  const n = e / Ge.width, a = n * Ge.frameScale, r = Ie * Ge.symbolScale * a;
  return {
    x: Ge.frameX * n + Ge.symbolX * a,
    y: Ge.frameY * n + Ge.symbolY * a,
    size: r,
    box: Math.max(1, Math.round(r))
  };
}
function ci({ width: e, children: n }) {
  const a = Un(e);
  return /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t(Im, {}),
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-spot", style: { transform: `translate(${a.x}px, ${a.y}px) scale(${a.size / a.box})` }, children: n ?? /* @__PURE__ */ t(Ia, { size: a.box }) })
  ] });
}
const Dm = ie.maxFrameMs, Fm = "mds-micro-logo--away", mi = (e) => [1, 3, 5].map((n) => parseInt(e.slice(n, n + 2), 16)), _m = [
  L("color.brand-logo"),
  L("color.brand-signal"),
  L("color.brand-logo"),
  L("color.brand-data")
].map(mi), Om = mi(L("color.surface")), qm = (e, n) => `rgb(${_m[e].map((a, r) => Math.round(Pe(a, Om[r], n))).join(" ")})`;
function or(e) {
  let n = 0, a = 0;
  const r = (s) => {
    const o = Math.min(Dm, a ? s - a : 0);
    a = s, n = e(o) ? requestAnimationFrame(r) : 0;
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
function Da(e) {
  const n = Array.from({ length: 4 }, (s, o) => e.querySelector(`[data-piece="${o}"]`)), a = e.querySelector(".mds-micro-logo-ring"), r = e.querySelector(".mds-micro-logo-unread");
  return (s) => {
    if (s.pieces.forEach((o, i) => {
      const l = n[i];
      if (!l) return;
      l.setAttribute("d", Hm(o) ? di : Bm(o));
      const u = o.hidden || o.x1 - o.x0 < 0.5;
      l.style.visibility = u ? "hidden" : "", l.style.opacity = s.opacity < 1 ? String(s.opacity) : "";
      let h = s.glow;
      if (s.lit >= 0) {
        const c = Math.min((i - s.lit + 4) % 4, (s.lit - i + 4) % 4);
        h = ie.think.reducedTint * Math.max(0, 1 - c);
      }
      l.style.fill = h > 0 ? qm(i, h) : "";
    }), a && (a.style.opacity = String(s.ring.opacity), s.ring.opacity > 0 && a.setAttribute("d", Tm(s.ring.gap))), r) {
      const o = Pm(s);
      r.setAttribute("cx", o.x.toFixed(2)), r.setAttribute("cy", o.y.toFixed(2));
    }
  };
}
const Ht = /* @__PURE__ */ new WeakMap();
function Gn(e) {
  return e ? "current" in e ? e.current : e instanceof Element ? e : null : null;
}
function on(e) {
  const n = e.getBoundingClientRect();
  return { left: n.left, top: n.top, size: n.width };
}
function Fa(e) {
  const n = Gn(e);
  if (!n) return e && "size" in e && !(e instanceof Element) ? e : null;
  const a = Ht.get(n), r = a ? a.box() : on(n);
  return r.size > 0 ? { ...r, shape: a?.shape() } : null;
}
function ui(e, n) {
  const a = Ht.get(e);
  return Ht.set(e, n), () => {
    Ht.get(e) === n && (a ? Ht.set(e, a) : Ht.delete(e));
  };
}
const Yr = /* @__PURE__ */ new WeakMap();
function Yn(e, n) {
  if (!e) return;
  const a = Math.max(0, (Yr.get(e) ?? 0) + (n ? 1 : -1));
  Yr.set(e, a), e.classList.toggle(Fm, a > 0);
}
const Xr = { start: ie.travel.startMs, arm: ie.travel.armMs };
function zm(e, n) {
  const a = Da(n);
  let r = null, s = "none", o = 0, i = Ke(), l = Ke(), u = null, h = ya(), c = null, p = !0, f = !1, g = 0;
  const x = (C) => {
    const T = r?.level ?? 0;
    return typeof T == "function" ? T(C) : T;
  };
  function v() {
    if (s === "listen") return h.state(!0);
    const C = s === "wait" ? Ur("wait", ie.wait.openMs) : Ke();
    return s === "think" && (C.lit = o / ie.think.reducedStepMs % 4), C;
  }
  function N() {
    c && (c.layer.remove(), Yn(c.source, !1), n.style.visibility = "", c = null, u = null);
  }
  function y(C, T) {
    const R = document.createElement("span");
    R.className = "mds-micro-logo-layer", R.setAttribute("aria-hidden", "true");
    const Z = n.cloneNode(!0);
    Z.classList.add("mds-micro-logo-moving"), R.append(Z), (e.closest("[data-mds-micro-logo-stage]") ?? document.body).append(R), n.style.visibility = "hidden", T && Ht.get(T)?.taken?.(), Yn(T, !0), c = { from: C, layer: R, body: Z, paint: Da(Z), source: T, ms: Xr[s] ?? Hn(s), lead: s in Xr };
  }
  function b(C, T, R) {
    let Z = null;
    const I = R ? C.from : void 0, $ = Gn(I);
    I && (Z = Fa(I)), !Z && u && (Z = u), i = (I ? Z?.shape : void 0) ?? (T ? Ke() : l), N(), s = C.motion, o = 0, p = T && s === "none" && !Z, h = ya(), Z && !C.reduced && y(Z, $ === e ? null : $);
    const z = ++g;
    I && !Z && "current" in I && queueMicrotask(() => {
      !f || z !== g || !r || !Fa(r.from) || (b(r, T, !0), r.at === void 0 ? w() : M(r.at));
    });
  }
  function k() {
    const C = o, T = r?.reduced ?? !1;
    let R = T ? v() : s === "listen" ? h.state(!1) : Ur(s, C), Z = null;
    const I = T ? 1 : De(ve(C, 0, Hn(s)));
    if (c) {
      const $ = on(c.layer), D = on(n), z = { x: c.from.left - $.left, y: c.from.top - $.top, k: c.from.size / Ie }, V = { x: D.left - $.left, y: D.top - $.top, k: D.size / Ie };
      if (c.lead)
        Z = oi(z, V, C, c.ms, R), s === "start" && (Z = { x: Pe(z.x, Z.x, I), y: Pe(z.y, Z.y, I), k: Pe(z.k, Z.k, I) });
      else {
        const E = De(ve(C, 0, c.ms));
        Z = { x: Pe(z.x, V.x, E), y: Pe(z.y, V.y, E), k: Pe(z.k, V.k, E) };
      }
      u = { left: Z.x + $.left, top: Z.y + $.top, size: Z.k * Ie };
    }
    return I < 1 && (R = si(i, R, I)), l = R, Z;
  }
  function w() {
    const C = k();
    if (c && C) {
      const T = Number(n.getAttribute("width")) || 1;
      c.body.style.transform = `translate(${C.x}px, ${C.y}px) scale(${C.k * Ie / T})`, c.paint(l);
    }
    a(l);
  }
  function A() {
    const C = r?.reduced ?? !1, T = Zm(s);
    return T === null ? null : C ? 0 : Math.max(T, Hn(s), c ? c.lead ? li(c.ms) : c.ms : 0);
  }
  function H(C) {
    o += C, s === "listen" && h.step(C, x(o));
    const T = A(), R = T !== null && o >= T;
    R && c && N(), w();
    const Z = s === "none" ? r?.reduced ? 0 : Hn("none") : ii(s), I = Z === null ? null : r?.reduced ? L("motion.duration.xs") : Z;
    return !p && I !== null && o >= I && (p = !0, r?.onEnd?.(s)), !R || !p && I !== null;
  }
  const S = or((C) => !r || r.paused || r.at !== void 0 ? !1 : H(C * r.rate));
  function M(C) {
    if (o = C, s === "listen") {
      h = ya();
      for (let T = 0; T < C; T += ie.pinStepMs) {
        const R = Math.min(ie.pinStepMs, C - T);
        h.step(R, x(T + R));
      }
    }
    w();
  }
  const P = ui(e, { shape: () => l, box: () => u ?? on(n) });
  return {
    update(C) {
      const T = !f, R = T || !r || r.motion !== C.motion || r.run !== C.run || r.reduced !== C.reduced, Z = T || !r || r.run !== C.run || r.from !== C.from;
      if (r = C, R && b(C, T, Z), f = !0, C.at !== void 0) {
        S.stop(), M(C.at);
        return;
      }
      R && w(), C.paused ? S.stop() : p && s === "none" || S.start();
    },
    destroy() {
      g++, S.stop(), N(), P(), f = !1;
    }
  };
}
function Wm(e, n, a) {
  const r = e.querySelector(".mds-micro-logo-spot"), s = e.querySelector(".mds-micro-logo-name"), o = e.querySelector(".mds-micro-logo-letters"), i = e.querySelectorAll(".mds-micro-logo-dot"), l = e.querySelector(".mds-micro-logo-back"), u = e.querySelector(".mds-micro-logo-board"), h = Da(e);
  let c = "open-daily", p = 0, f = null, g = { point: { x: 0, y: 0, k: 1 }, state: Ke(), page: 0, name: 1 }, x = null, v = null;
  const N = () => {
    const S = e.getBoundingClientRect(), { size: M } = n.current, P = { x: (S.width - M) / 2, y: (S.height - M * Ge.height / Ge.width) / 2 }, C = Un(M), T = { x: P.x + C.x, y: P.y + C.y, k: C.size / Ie }, R = Gn(n.current.to), Z = R ? on(R) : Fa(n.current.to), I = Z && Z.size > 0 ? { x: Z.left - S.left, y: Z.top - S.top, k: Z.size / Ie } : T;
    return { a: T, b: I, corner: P };
  }, y = () => n.current.splash && c !== "open-daily" && !n.current.reduced ? ie.opening.splashMs : 0;
  function b(S) {
    s.style.opacity = String(S.opacity), s.style.clipPath = S.behind ? `inset(-100% ${ie.opening.nameEdge}% -100% ${S.hidden > 0 ? S.hidden : -100}%)` : "", o?.setAttribute("transform", `translate(${S.shift} 0)`), i.forEach((M) => M.setAttribute("transform", `translate(0 ${S.dots})`));
  }
  function k() {
    const { a: S, b: M, corner: P } = N(), C = n.current.reduced;
    let T = Ke(), R = S, Z = 0;
    if (f) {
      const $ = De(ve(p, 0, ie.joinMs));
      T = si(f.state, T, $), R = { x: Pe(f.point.x, M.x, $), y: Pe(f.point.y, M.y, $), k: Pe(f.point.k, M.k, $) }, Z = Pe(f.page, 1, $), s.style.opacity = String(f.name * (1 - Mt($ * 2)));
    } else if (C) {
      const $ = ve(p, ie.opening.reducedDepartAtMs, ie.opening.reducedMs);
      Z = ve($, ie.opening.reducedPageAt, 1 - ie.opening.reducedPageAt), R = $ < 0.5 ? S : M, T.opacity = Math.abs(1 - 2 * $), b({ shift: 0, hidden: 0, dots: 0, behind: !1, opacity: 1 - ve($, 0, ie.opening.reducedPageAt) });
    } else if (p < y())
      T.opacity = 1 - ve(p, 0, y()), b({ shift: 0, hidden: 0, dots: 0, behind: !1, opacity: T.opacity });
    else {
      const $ = p - y(), D = jm(c, $);
      T = D.symbol, Z = D.page;
      const z = Va(c);
      $ >= z && (R = oi(S, M, $ - z, Gr(c), T)), b(D.name);
    }
    g = { point: R, state: T, page: Z, name: Number(s.style.opacity || 1) }, l.style.opacity = String(1 - Z), u.style.transform = `translate(${P.x}px, ${P.y}px)`;
    const { box: I } = Un(n.current.size);
    r.style.transform = `translate(${R.x - P.x}px, ${R.y - P.y}px) scale(${R.k * Ie / I})`, h(T);
  }
  const w = () => f ? ie.joinMs : n.current.reduced ? ie.opening.reducedDepartAtMs + ie.opening.reducedMs : y() + Va(c) + li(Gr(c)), A = or((S) => {
    const M = n.current;
    return M.paused || M.at !== void 0 ? !1 : (p += S * M.rate, k(), p < w() ? !0 : (H(), a(), M.onEnd?.(f ? "none" : c), !1));
  });
  function H() {
    v?.(), v = null, Yn(x, !1), x = null;
  }
  return {
    begin(S) {
      H(), c = S, p = 0, f = null, r.style.visibility = "", x = Gn(n.current.to), Yn(x, !0), x && (v = ui(x, {
        shape: () => g.state,
        box: () => {
          const M = e.getBoundingClientRect();
          return { left: M.left + g.point.x, top: M.top + g.point.y, size: g.point.k * Ie };
        },
        taken: () => {
          r.style.visibility = "hidden";
        }
      }));
    },
    finish() {
      f || (f = g, p = 0);
    },
    refresh() {
      const { at: S, paused: M } = n.current;
      S !== void 0 ? (A.stop(), p = S, k()) : (k(), M ? A.stop() : A.start());
    },
    destroy() {
      A.stop(), H();
    }
  };
}
const Um = "(prefers-reduced-motion: reduce)", hi = () => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia(Um) : null;
function Gm(e) {
  const n = hi();
  return n?.addEventListener("change", e), () => n?.removeEventListener("change", e);
}
function lr(e) {
  const n = bi(Gm, () => hi()?.matches ?? !1, () => !1);
  return e ?? n;
}
function Ym(e) {
  const n = e.getBoundingClientRect(), a = document.createRange();
  a.selectNodeContents(e);
  const r = [];
  for (const s of Array.from(a.getClientRects())) {
    if (s.width < 1) continue;
    const o = (s.top + s.bottom) / 2 - n.top, i = r.find((u) => o > u.top && o < u.bottom), l = { left: s.left - n.left, right: s.right - n.left, top: s.top - n.top, bottom: s.bottom - n.top };
    i ? (i.left = Math.min(i.left, l.left), i.right = Math.max(i.right, l.right), i.top = Math.min(i.top, l.top), i.bottom = Math.max(i.bottom, l.bottom)) : r.push(l);
  }
  return r.sort((s, o) => s.top - o.top);
}
function Xm(e, n) {
  const a = ie.write;
  let r = [];
  const s = (i, l, u) => {
    const h = ve(u, i, l);
    return De(h) * a.easeShare + (1 - a.easeShare) * h;
  }, o = () => (r.length > 1 ? a.nextAtMs + a.nextMs : a.firstAtMs + a.firstMs) + a.leaveAtMs + a.leaveMs;
  return {
    measure() {
      r = Ym(e);
    },
    end: o,
    hide() {
      e.style.clipPath = "inset(0 0 100% 0)", n.style.opacity = "0";
    },
    show() {
      e.style.clipPath = "", n.style.opacity = "0";
    },
    draw(i) {
      const [l, u] = r;
      if (!l || i >= o()) {
        this.show();
        return;
      }
      const h = a.firstAtMs + a.firstMs + a.hopMs, c = u !== void 0 && i >= h, p = c ? u : l, f = c ? s(a.nextAtMs, a.nextMs, i) : s(a.firstAtMs, a.firstMs, i), g = e.clientWidth, x = l.bottom - l.top, v = p.right - (p.right - p.left) * f, N = c ? (l.bottom + u.top) / 2 : -x, y = u === void 0 ? p.bottom + x : c ? u.bottom : (l.bottom + u.top) / 2;
      if (c && f >= 1) e.style.clipPath = "";
      else {
        const w = (A) => `${A.toFixed(2)}px`;
        e.style.clipPath = `polygon(${w(-x)} ${w(-x)}, ${w(g + x)} ${w(-x)}, ${w(g + x)} ${w(y)}, ${w(v)} ${w(y)}, ${w(v)} ${w(N)}, ${w(-x)} ${w(N)})`;
      }
      const b = c ? $t(ve(i, h, a.hopShowMs)) * (1 - Ea(ve(i, a.nextAtMs + a.nextMs + a.leaveAtMs, a.leaveMs))) : $t(ve(i, a.showAtMs, a.showMs)) * (1 - Ea(u === void 0 ? ve(i, a.firstAtMs + a.firstMs + a.leaveAtMs, a.leaveMs) : ve(i, a.firstAtMs + a.firstMs, a.hopMs))), k = Pe(p.right + a.overshootStart, p.left - a.overshootEnd, f);
      n.style.opacity = b > 0 ? "1" : "0", n.style.transform = `translate(${k}px, ${(p.top + p.bottom) / 2}px) translate(-50%, -50%) scaleY(${Mt(b)})`;
    }
  };
}
function Km({ motion: e, size: n, to: a, run: r, reduced: s, paused: o = !1, at: i, rate: l = 1, onEnd: u, splash: h = !1, className: c }) {
  const p = `${e}|${r ?? ""}`, [f, g] = j(null), x = B(null), v = B({ motion: e, to: a, reduced: s, at: i, onEnd: u, size: n, splash: h, paused: o, rate: l }), N = B(null), y = B(null), [b, k] = j(p), w = e === "none";
  !w && b !== p && k(p);
  const A = w ? b !== p && f !== b : f !== p;
  return Se(() => {
    v.current = { motion: e, to: a, reduced: s, at: i, onEnd: u, size: n, splash: h, paused: o, rate: l };
    const H = x.current;
    !H || !A || (N.current || (N.current = Wm(H, v, () => {
      N.current = null, g(y.current);
    })), e === "none" ? N.current.finish() : y.current !== p && (y.current = p, N.current.begin(e)), N.current.refresh());
  }), Se(
    () => () => {
      N.current?.destroy(), N.current = null, y.current = null;
    },
    []
  ), A ? /* @__PURE__ */ d("span", { ref: x, className: ["mds-micro-logo-opening", c].filter(Boolean).join(" "), "aria-hidden": "true", children: [
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-back" }),
    /* @__PURE__ */ t("span", { className: "mds-micro-logo-board", style: { width: n, height: n * Ge.height / Ge.width }, children: /* @__PURE__ */ t(ci, { width: n }) })
  ] }) : null;
}
const Kr = (e) => e.startsWith("open-");
function Of({ shape: e = "symbol", motion: n = "none", size: a, to: r, reduced: s, ...o }) {
  const i = lr(s);
  return r !== void 0 ? /* @__PURE__ */ t(
    Km,
    {
      motion: Kr(n) ? n : "none",
      size: a ?? L("size.splash-lockup"),
      to: r,
      reduced: i,
      ...o
    }
  ) : /* @__PURE__ */ t(
    Qm,
    {
      shape: e,
      motion: Kr(n) ? "none" : n,
      size: a ?? L(e === "lockup" ? "size.splash-lockup" : "size.ask-button"),
      reduced: i,
      ...o
    }
  );
}
function Qm({
  shape: e,
  motion: n,
  size: a,
  from: r,
  run: s,
  paused: o = !1,
  level: i = 0,
  unread: l = !1,
  onEnd: u,
  reduced: h,
  at: c,
  rate: p = 1,
  label: f,
  className: g,
  ref: x
}) {
  const v = B(null), N = B(null);
  Se(() => {
    const k = v.current, w = k?.querySelector(".mds-micro-logo-symbol");
    if (!k || !w) return;
    const A = zm(k, w);
    return N.current = A, () => {
      A.destroy(), N.current = null;
    };
  }, [e, l]), Se(() => {
    N.current?.update({ motion: n, run: s, from: r, paused: o, level: i, reduced: h, at: c, rate: p, onEnd: u });
  });
  const y = e === "lockup", b = y ? a * Ge.height / Ge.width : a;
  return /* @__PURE__ */ t(
    "span",
    {
      ref: (k) => {
        v.current = k, typeof x == "function" ? x(k) : x && (x.current = k);
      },
      className: ["mds-micro-logo", y ? "mds-micro-logo--lockup" : "", g].filter(Boolean).join(" "),
      style: { width: a, height: b },
      "data-motion": n,
      role: f ? "img" : void 0,
      "aria-label": f,
      "aria-hidden": f ? void 0 : !0,
      children: y ? /* @__PURE__ */ t(ci, { width: a, children: /* @__PURE__ */ t(Ia, { size: Un(a).box, unread: l }) }) : /* @__PURE__ */ t(Ia, { size: a, unread: l })
    }
  );
}
const _a = L("motion.brand.logo.tip.appear-at-ms"), Jm = L("motion.brand.logo.tip.appear-ms"), eu = L("motion.brand.logo.tip.leave-ms"), tu = L("motion.brand.logo.tip.stay-ms");
function qf({ open: e, anchor: n, title: a, children: r, onDismiss: s, reduced: o, at: i }) {
  const l = lr(o), u = B(null), h = B(s), [c, p] = j(e ? "in" : "off"), [f, g] = j(e);
  return f !== e && (g(e), p(e ? "in" : c === "in" ? "out" : "off")), Q(() => {
    h.current = s;
  }), Se(() => {
    const x = u.current, v = n.current, N = x?.offsetParent ?? document.documentElement;
    if (!x || !v) return;
    const y = v.getBoundingClientRect(), b = N.getBoundingClientRect(), k = L("space")[3], w = y.left - b.left + y.width / 2, A = Math.max(k, Math.min(y.left - b.left, b.width - k - x.offsetWidth));
    x.style.left = `${A}px`, x.style.top = `${y.bottom - b.top + k}px`, x.style.setProperty("--mds-micro-logo-tip-point", `${w - A}px`);
  }, [c, n]), Q(() => {
    if (c !== "in" || i !== void 0) return;
    const x = l ? 0 : _a, v = () => h.current();
    let N = !1;
    const y = window.setTimeout(() => {
      N = !0;
    }, x), b = window.setTimeout(v, x + tu), k = () => {
      N && v();
    };
    return window.addEventListener("pointerdown", k, !0), window.addEventListener("keydown", k, !0), () => {
      window.clearTimeout(y), window.clearTimeout(b), window.removeEventListener("pointerdown", k, !0), window.removeEventListener("keydown", k, !0);
    };
  }, [c, l, i]), Q(() => {
    if (c !== "out") return;
    const x = window.setTimeout(() => p("off"), eu);
    return () => window.clearTimeout(x);
  }, [c]), c === "off" ? null : /* @__PURE__ */ d(
    "span",
    {
      ref: u,
      "aria-hidden": "true",
      className: ["mds-micro-logo-tip", `mds-micro-logo-tip--${c}`, l ? "mds-micro-logo-tip--calm" : ""].filter(Boolean).join(" "),
      style: i === void 0 ? void 0 : nu(i, l),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-micro-logo-tip-title", children: a }),
        r
      ]
    }
  );
}
function nu(e, n) {
  return { animationPlayState: "paused", animationDelay: `${(n ? 0 : _a) - Math.min(e, _a + Jm)}ms` };
}
function zf({ play: e, children: n, onEnd: a, paused: r = !1, reduced: s, at: o, rate: i = 1, className: l }) {
  const u = lr(s), h = B(null), c = B(null), p = B({ onEnd: a, rate: i }), f = B(0);
  return Se(() => {
    p.current = { onEnd: a, rate: i };
  }), Se(() => {
    f.current = 0;
  }, [e]), Se(() => {
    if (!h.current || !c.current) return;
    const g = Xm(h.current, c.current);
    if (!e) {
      g.hide();
      return;
    }
    if (u) {
      g.show(), p.current.onEnd?.();
      return;
    }
    if (g.measure(), g.draw(o ?? f.current), o !== void 0 || r) return;
    const x = or((v) => f.current >= g.end() ? !1 : (f.current += v * p.current.rate, g.draw(f.current), f.current < g.end() ? !0 : (p.current.onEnd?.(), !1)));
    return x.start(), x.stop;
  }, [e, r, u, o]), /* @__PURE__ */ d("span", { className: ["mds-micro-logo-write", l].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t("span", { ref: h, className: "mds-micro-logo-write-text", children: n }),
    /* @__PURE__ */ t("span", { ref: c, className: "mds-micro-logo-write-line", "aria-hidden": "true" })
  ] });
}
function Wf({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: s,
  draft: o = !1,
  cancelled: i = !1,
  badge: l,
  time: u,
  onPress: h,
  onLongPress: c,
  landed: p,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: x,
  state: v = "idle",
  disabled: N = !1,
  trailing: y,
  className: b,
  id: k,
  style: w,
  ref: A,
  ...H
}) {
  const { isPressed: S, pressProps: M } = ae({ onPress: h, onLongPress: c, disabled: N }), { hidden: P } = Oe();
  if (vt(p, f), v === "loading")
    return /* @__PURE__ */ d("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: k, style: w, ref: A, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(oe, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
    ] });
  const C = [
    "mds-movement-row",
    "mds-object-row",
    S ? "mds-object-row--pressed" : "",
    N ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    i ? "mds-movement-row--cancelled" : "",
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
    P ? "mds-movement-row--amounts-hidden" : "",
    b
  ].filter(Boolean).join(" "), T = je(a, {
    direction: i ? void 0 : r,
    hidden: P,
    texts: Ne()
  }).aria, R = [
    ...i ? [m("movement.badgeCancelled"), `${m("movement.wasAmount")} ${T}`] : [
      o && !l ? m("movement.badgeUnsaved") : "",
      T
    ],
    e,
    n,
    !i && l ? l.label : "",
    u ?? ""
  ].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: A,
      id: k,
      style: w,
      type: "button",
      className: C,
      disabled: N,
      "aria-label": R,
      "data-ds-check": "movement-row",
      "data-ds-row": "",
      ...M,
      ...pt({ id: k, landed: p, presence: g }),
      onAnimationEnd: jt(x),
      ...H,
      children: [
        s !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. Money rows lead with the CIRCLE (القرار 85 §3: the
             circle is the only mark a money amount may carry); `mark`
             stays the A7 exception the host decides. */
          /* @__PURE__ */ t(qe, { value: s })
        ) : (
          /* القرار 85 §3 (replacing C5's bare 20 arrow — decision 58's
             «سهم رمادي بلا حاوية» becomes «الدائرة بألوانها»): the
             movement circle at 28 (size.icon-movement) — money-in FILLED
             green for in, money-out HOLLOW petrol for out — never flipped
             in RTL (↙ in / ↗ out stay fixed), and a cancelled row's circle
             turns text-secondary with its amount (§2.1). */
          /* @__PURE__ */ t("span", { className: "mds-movement-row-icon", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Xt, {}) })
        ),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong mds-clamp-2", children: e }),
          (n ?? "") || o || i || l ? (
            /* §5 (القرار 85): the badge is the LAST thing on the SECOND
               line — after the caption, dropping to its own line when it
               does not fit, never truncated. ONE badge per row: the
               problem badge (the `badge` slot) over the draft's waiting
               one; a cancelled row keeps «ملغاة» alone. */
            /* @__PURE__ */ d("span", { className: "mds-object-row-caption mds-type-caption", children: [
              typeof n == "string" ? ge({ text: n }) : n,
              i ? /* @__PURE__ */ t(Ze, { tone: "neutral", label: m("movement.badgeCancelled") }) : !i && l ? /* @__PURE__ */ t(Ze, { tone: l.tone ?? "problem", label: l.label }) : o ? /* @__PURE__ */ t(Ze, { tone: "waiting", label: m("movement.badgeUnsaved") }) : null
            ] })
          ) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(Me, { value: a, direction: r, muted: i }) }),
          typeof (y ?? u) == "string" || (y ?? u) ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof (y ?? u) == "string" ? ge({ text: y ?? u }) : y ?? u }) : null
        ] })
      ]
    }
  );
}
const Uf = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Gf({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: s,
  time: o,
  onPress: i,
  onLongPress: l,
  landed: u,
  onLandedEnd: h,
  presence: c,
  onPresenceEnd: p,
  state: f = "idle",
  disabled: g = !1,
  className: x,
  id: v,
  style: N,
  ref: y,
  ...b
}) {
  const { isPressed: k, pressProps: w } = ae({ onPress: i, onLongPress: l, disabled: g }), { hidden: A } = Oe();
  if (vt(u, h), f === "loading")
    return /* @__PURE__ */ d("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: v, style: N, ref: y, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(oe, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
    ] });
  const H = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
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
    A ? "mds-transfer-row--amounts-hidden" : "",
    x
  ].filter(Boolean).join(" "), S = [
    je(r, { direction: "transfer", hidden: A, texts: Ne() }).aria,
    m("sr.transferRoute", { from: e, to: n }),
    a,
    o ?? ""
  ].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: y,
      type: "button",
      id: v,
      style: N,
      className: H,
      disabled: g,
      "aria-label": S,
      "data-ds-check": "transfer-row",
      "data-ds-row": "",
      ...w,
      ...pt({ id: v, landed: u, presence: c }),
      onAnimationEnd: jt(p),
      ...b,
      children: [
        s !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(qe, { value: s })
        ) : (
          /* القرار 85 §3: the composite transfer circle at 28 — the filled
             brand-signal circle with the white Bold arrows on top, never
             flipped, on a white surface alone. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Bs, {}) })
        ),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ d("span", { className: "mds-transfer-row-route", children: [
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-from", children: e }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: m("transfer.arrow") }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-to", children: n })
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(Me, { value: r, direction: "transfer" }) }),
          o ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: ge({ text: o }) }) : null
        ] })
      ]
    }
  );
}
const Yf = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], au = {
  cash: Cs,
  bank: Yo,
  wallet: Ko
};
function Xf({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: o,
  state: i = "idle",
  landed: l,
  onLandedEnd: u,
  presence: h,
  onPresenceEnd: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const { hidden: N } = Oe(), y = !N && (typeof a == "number" ? a < 0 : typeof a == "string" ? a.trim().startsWith("-") || a.trim().startsWith("−") : !1), b = i === "loading", k = au[n], { isPressed: w, pressProps: A } = ae({ onPress: o, disabled: b });
  vt(l, u);
  const H = [
    e,
    m("fund.balanceWord"),
    s ? m("sr.fundHasDraft") : ""
  ].filter(Boolean).join(m("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-fund-card",
    w ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: x,
      type: "button",
      id: f,
      style: g,
      className: S,
      "aria-label": H,
      disabled: b,
      "data-ds-check": "fund-card",
      ...pt({ id: f, landed: l, presence: h }),
      onAnimationEnd: jt(c),
      ...A,
      ...v,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(qe, { size: "sm", children: /* @__PURE__ */ t(k, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          s ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t(oe, { variant: "hero" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] }) : N ? /* @__PURE__ */ t(Me, { value: a, size: "lg" }) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t(Me, { value: a, size: "lg" }),
          /* @__PURE__ */ d("span", { className: "mds-fund-card-last mds-type-caption", children: [
            r,
            y ? /* @__PURE__ */ t(Ze, { tone: "problem", label: m("money.badgeBelowZero") }) : null
          ] })
        ] }) })
      ]
    }
  );
}
const Kf = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Qr(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function ru({
  value: e,
  total: n,
  direction: a,
  state: r = "idle",
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const { hidden: h } = Oe(), c = h && r !== "loading", p = r === "loading", f = Qr(e), g = Qr(n), x = g !== null && g > 0 && f !== null && f >= 0, v = x ? Math.min(f, g) : 0, N = x ? g : 1, y = Math.round(v / N * 1e3) / 10, b = Math.max(N - v, 0), k = B(null), w = B(null);
  Se(() => {
    const H = k.current, S = w.current;
    if (w.current = y, !H || S === null || S === y || S <= 0 || y <= 0) {
      H && H.removeAttribute("data-fill-anim");
      return;
    }
    H.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(S / y * 1e4) / 1e4)
    ), H.setAttribute("data-fill-anim", "from");
    const M = () => H.setAttribute("data-fill-anim", "settled"), P = requestAnimationFrame(() => requestAnimationFrame(M));
    return () => cancelAnimationFrame(P);
  });
  const A = [
    "mds-payment-progress",
    c ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: l,
      id: o,
      style: i,
      className: A,
      role: c || p ? void 0 : "progressbar",
      "aria-label": m("sr.debtProgress", {
        paid: je(e, { texts: Ne() }).aria,
        total: je(n, { texts: Ne() }).aria
      }),
      "aria-valuenow": c || p ? void 0 : y,
      "aria-valuemin": c || p ? void 0 : 0,
      "aria-valuemax": c || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...u,
      children: c ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: Ne().hidden }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: k,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ d("span", { className: "mds-payment-progress-line", children: [
          m("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(Me, { value: v / 1e3, direction: a }) }),
          " · ",
          m("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(Me, { value: b / 1e3, direction: a }) })
        ] })
      ] })
    }
  );
}
const Qf = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Jf({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: o,
  tone: i,
  markTone: l,
  mark: u = !0,
  action: h,
  onPress: c,
  state: p = "idle",
  landed: f,
  onLandedEnd: g,
  presence: x,
  onPresenceEnd: v,
  className: N,
  id: y,
  style: b,
  ref: k,
  ...w
}) {
  const { hidden: A } = Oe(), H = p === "loading", { isPressed: S, pressProps: M } = ae({ onPress: c, disabled: H });
  vt(f, g);
  const P = a === "owed-to-you" ? "forYou" : "againstYou", C = a === "owed-to-you" ? "in" : "out";
  if (H)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: y, style: b, ref: k, children: /* @__PURE__ */ d("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(qe, { children: /* @__PURE__ */ t(oe, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
    ] }) });
  const T = [
    e,
    je(n, { debt: P, texts: Ne() }).aria,
    r,
    s !== void 0 && o !== void 0 ? m("sr.debtProgress", {
      paid: je(s, { texts: Ne() }).aria,
      total: je(o, { texts: Ne() }).aria
    }) : "",
    i === "overdue" ? m("debt.overdue") : "",
    i === "done" ? m("debt.settled") : ""
  ].filter(Boolean).join(m("sr.listSeparator")), R = [
    "mds-card-shell",
    "mds-debt-card",
    S ? "mds-card-shell--pressed" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    A ? "mds-debt-card--amounts-hidden" : "",
    N
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: k,
      type: "button",
      id: y,
      style: b,
      className: R,
      "aria-label": T,
      "data-ds-check": "debt-card",
      ...pt({ id: y, landed: f, presence: x }),
      onAnimationEnd: jt(v),
      ...M,
      ...w,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-debt-card-head", children: [
          u ? /* @__PURE__ */ t(qe, { tone: l, value: e }) : null,
          /* @__PURE__ */ d("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong mds-clamp-2", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? ge({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ d("span", { className: "mds-type-amount-row mds-debt-card-value", children: [
              /* @__PURE__ */ t("span", { className: `mds-debt-card-circle mds-debt-card-circle--${C}`, "aria-hidden": "true", children: C === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Xt, {}) }),
              /* @__PURE__ */ t(Me, { value: n, debt: P, direction: C })
            ] }),
            i === "overdue" ? /* @__PURE__ */ t(Ze, { tone: "waiting", label: m("debt.overdue") }) : null,
            i === "done" ? /* @__PURE__ */ t(Ze, { tone: "done", label: m("debt.settled") }) : null
          ] })
        ] }),
        !A && s !== void 0 && o !== void 0 && i !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(ru, { value: s, total: o, direction: C }) }) : null,
        i !== "done" && h ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: h }) : null
      ]
    }
  );
}
const e6 = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Jr({
  label: e,
  counted: n,
  value: a,
  side: r,
  loading: s,
  compact: o,
  colRef: i
}) {
  return /* @__PURE__ */ d("span", { ref: i, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ d("span", { className: "mds-debt-summary-label mds-type-label", children: [
      /* @__PURE__ */ t("span", { className: `mds-debt-summary-circle mds-debt-summary-circle--${r === "forYou" ? "for-you" : "against-you"}`, "aria-hidden": "true", children: r === "forYou" ? /* @__PURE__ */ t(Yt, { size: 24 }) : /* @__PURE__ */ t(Xt, { size: 24 }) }),
      e
    ] }),
    s ? /* @__PURE__ */ t(oe, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). §2.3: the total takes the
         circle's color through the unified direction. */
      /* @__PURE__ */ t(Me, { value: a, size: o ? "md" : "lg", direction: r === "forYou" ? "in" : "out" })
    ),
    s ? /* @__PURE__ */ t(oe, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function t6({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = a === "loading", { hidden: h } = Oe(), [c, p] = j([!1, !1]), f = B([null, null]), g = B(null), x = B(""), v = B(0), N = B(() => {
  }), y = fe(() => {
    const w = g.current;
    if (!w || u) return;
    const H = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(w.clientWidth)}`, S = H !== x.current;
    if (x.current = H, S) {
      v.current = 0, p([!1, !1]), v.current < 4 && (v.current += 1, requestAnimationFrame(() => N.current()));
      return;
    }
    let M = !1;
    const P = [!1, !1];
    f.current.forEach((C, T) => {
      C && C.getBoundingClientRect().width > w.clientWidth + 1 && (P[T] = !0, M = !0);
    }), p((C) => {
      const T = [C[0] || P[0], C[1] || P[1]];
      return T[0] === C[0] && T[1] === C[1] ? C : T;
    }), M && v.current < 4 ? (v.current += 1, requestAnimationFrame(() => N.current())) : v.current = 0;
  }, [u]);
  Se(() => {
    N.current = y;
  }, [y]), Se(() => {
    if (y(), typeof MutationObserver > "u") return;
    const w = new MutationObserver(() => N.current());
    return w.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => w.disconnect();
  }, [y]);
  const b = [
    m("debt.forYou"),
    je(e.value, { texts: Ne() }).aria,
    e.counted
  ].join(" "), k = [
    m("debt.againstYou"),
    je(n.value, { texts: Ne() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (w) => {
        g.current = w, typeof i == "function" ? i(w) : i && typeof i == "object" && (i.current = w);
      },
      id: s,
      style: o,
      className: [
        "mds-debt-summary",
        u ? "mds-debt-summary--loading" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        h ? "mds-debt-summary--amounts-hidden" : "",
        r
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${b}. ${k}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ t(
          Jr,
          {
            label: m("debt.forYou"),
            counted: e.counted,
            value: e.value,
            side: "forYou",
            loading: u,
            compact: c[0],
            colRef: (w) => {
              f.current[0] = w;
            }
          }
        ),
        /* @__PURE__ */ t(
          Jr,
          {
            label: m("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            side: "againstYou",
            loading: u,
            compact: c[1],
            colRef: (w) => {
              f.current[1] = w;
            }
          }
        )
      ]
    }
  );
}
const n6 = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function su(e) {
  return m(`badge.${e}`);
}
function a6({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: o,
  cancelled: i = !1,
  action: l,
  onPress: u,
  state: h = "idle",
  landed: c,
  onLandedEnd: p,
  presence: f,
  onPresenceEnd: g,
  className: x,
  id: v,
  style: N,
  ref: y,
  ...b
}) {
  const k = h === "loading", w = k || i, { isPressed: A, pressProps: H } = ae({ onPress: u, disabled: w });
  if (vt(c, p), k)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: v, style: N, ref: y, children: /* @__PURE__ */ d("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(qe, { children: /* @__PURE__ */ t(oe, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(oe, { variant: "caption" }) })
    ] }) });
  const S = [
    e,
    n,
    a != null ? je(a, { texts: Ne() }).aria : "",
    r,
    o ? o.props.label ?? "" : s ? su(s) : "",
    i ? m("badge.cancelled") : ""
  ].filter(Boolean).join(m("sr.listSeparator")), M = [
    "mds-card-shell",
    "mds-order-card",
    A ? "mds-card-shell--pressed" : "",
    i ? "mds-order-card--cancelled" : "",
    x
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: y,
      type: "button",
      id: v,
      style: N,
      className: M,
      "aria-label": S,
      "data-ds-check": "order-card",
      ...pt({ id: v, landed: c, presence: f }),
      onAnimationEnd: jt(g),
      disabled: w || void 0,
      ...H,
      ...b,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(qe, { value: e }),
          /* @__PURE__ */ d("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(Me, { value: a }) }) : null
        ] }),
        r || s || o ? /* @__PURE__ */ d("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ea, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? ge({ text: r }) : r }),
          o ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: o }) : s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(Ze, { tone: s }) }) : null
        ] }) : null,
        !i && l ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const r6 = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function iu(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function ou(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? e - 1 : e;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function s6({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  header: o,
  state: i = "idle",
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const f = i === "loading";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: u,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", o ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...p,
      children: [
        o ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ d("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ t(
              Le,
              {
                label: m("manage.srPrevWeek"),
                onPress: o.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ t(zt, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": o.monthSr ?? o.monthLabel,
                onClick: o.onMonthPress,
                children: ge({ text: o.monthLabel })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: o.isCurrentWeek,
                onClick: o.onToday,
                children: m("manage.today")
              }
            ),
            /* @__PURE__ */ t(
              Le,
              {
                label: m("manage.srNextWeek"),
                onPress: o.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ t(dt, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((g) => {
          const x = iu(g.date);
          if (!x) return null;
          const v = ou(x.y, x.m, x.d), N = n === g.date, y = a === g.date, b = g.items ?? 0, k = m(`day.${v}`) ?? String(v), w = m(`month.${x.m}`) ?? String(x.m), A = [
            `${k} ${x.d} ${w}`,
            y ? m("sr.weekStripToday") : "",
            b > 0 ? m("sr.weekStripItems", { counted: b }) : ""
          ].filter(Boolean).join(m("sr.listSeparator"));
          return /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": N,
              "aria-label": A,
              className: [
                "mds-week-strip-day",
                N ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: f || void 0,
              onClick: () => s?.(g.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: k }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: x.d }),
                !f && b > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: o ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : b <= 3 ? Array.from({ length: b }, (H, S) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, S)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: b }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            g.date
          );
        })
      ]
    }
  );
}
const i6 = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function lu(e) {
  const n = `badge.${e}`;
  return m(n);
}
const Ft = 64;
function du(e) {
  return Ci({ h: e, m: 0 });
}
function o6({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = s === "loading", p = Array.from({ length: Math.max(0, a - n) }, (v, N) => n + N), f = (v) => (v / 60 - n) * Ft;
  if (!c && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: m("agenda.emptyDay") });
  const g = [...e].sort((v, N) => v.hour * 60 + (v.startMinutes ?? 0) - (N.hour * 60 + (N.startMinutes ?? 0))), x = [];
  return g.forEach((v, N) => {
    const y = v.hour * 60 + (v.startMinutes ?? 0), b = v.minutes ? y + v.minutes : y, k = x.find((w) => y < w.end && b > w.start);
    k ? (k.items.push(N), k.end = Math.max(k.end, b)) : x.push({ start: y, end: b, items: [N] });
  }), /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-day-timeline", c ? "mds-day-timeline--loading" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: p.map((v) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: ge({ text: du(v) }) }, v)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": m("sr.timelineItems"),
            style: { height: p.length * Ft },
            children: c ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Ft, insetInline: 0, height: Ft * 1.5 }, children: /* @__PURE__ */ t(oe, { variant: "body" }) }) : /* @__PURE__ */ d(ee, { children: [
              x.map((v) => {
                const N = 100 / v.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: f(v.start),
                      height: Math.max(v.end - v.start, 0) * (Ft / 60)
                    },
                    children: v.items.map((y, b) => {
                      const k = g[y], w = k.hour * 60 + (k.startMinutes ?? 0), A = k.minutes ? w + k.minutes : w, H = [
                        k.time,
                        k.label,
                        k.tone && k.tone !== "neutral" ? lu(k.tone) : ""
                      ].filter(Boolean).join(m("sr.listSeparator"));
                      return k.minutes ? /* @__PURE__ */ d(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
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
                            top: f(w) - f(v.start),
                            insetInlineStart: `${b * N}%`,
                            width: `calc(${N}% - ${b === 0 ? 0 : 4}px)`,
                            height: Math.max((A - w) * (Ft / 60), 32)
                          },
                          onClick: () => k.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: k.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: k.time ? ge({ text: k.time }) : null })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ d(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": H,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(w) - f(v.start),
                            insetInlineStart: `${b * N}%`,
                            maxWidth: `${N}%`
                          },
                          onClick: () => k.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-chip", children: /* @__PURE__ */ d("span", { className: "mds-day-timeline-moment-chip-text", children: [
                              k.time ? /* @__PURE__ */ t(ee, { children: ge({ text: `${k.time} · ` }) }) : null,
                              k.label
                            ] }) })
                          ]
                        },
                        y
                      );
                    })
                  },
                  v.start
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
const l6 = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function d6({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: s,
  mark: o = !0,
  highlight: i,
  state: l = "idle",
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const g = l === "loading", x = e.filter((k) => k.rows.length > 0), v = B(null), [N, y] = j(!1);
  Se(() => {
    const k = v.current;
    if (!k) return;
    const w = () => {
      const H = k.scrollHeight > k.clientHeight + 1;
      y((S) => S === H ? S : H);
    };
    if (w(), typeof ResizeObserver > "u") return;
    const A = new ResizeObserver(w);
    return A.observe(k), Array.from(k.children).forEach((H) => A.observe(H)), () => A.disconnect();
  }, [x.length, g]), Q(() => {
    if (!r || !v.current) return;
    const k = v.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    k instanceof HTMLElement && (v.current.scrollTop = k.offsetTop);
  }, [r]);
  const b = () => {
    !s || !v.current || v.current.scrollTop < v.current.clientHeight && s();
  };
  return g ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: h, style: c, ref: p, ...f, children: [0, 1].map((k) => /* @__PURE__ */ d("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(oe, { variant: "caption" }) }),
    /* @__PURE__ */ d(ze, { children: [
      /* @__PURE__ */ t(wt, { label: "…", leading: /* @__PURE__ */ t(oe, { variant: "mark" }), value: /* @__PURE__ */ t(oe, { variant: "caption" }) }),
      /* @__PURE__ */ t(wt, { label: "…", leading: /* @__PURE__ */ t(oe, { variant: "mark" }), value: /* @__PURE__ */ t(oe, { variant: "caption" }) })
    ] })
  ] }, k)) }) : x.length === 0 ? /* @__PURE__ */ t(
    sr,
    {
      label: m("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(pn, { size: 24 })
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: h,
      style: c,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...f,
      children: [
        a,
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-agenda-list-scroll", N ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: v,
            onScroll: b,
            children: x.map((k) => /* @__PURE__ */ d("div", { className: "mds-agenda-list-group", "data-agenda-date": k.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ d("span", { children: [
                typeof k.label == "string" && i && k.label.startsWith(i) ? /* @__PURE__ */ d(ee, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: i }),
                  ge({ text: k.label.slice(i.length) })
                ] }) : ge({ text: k.label }),
                /* @__PURE__ */ d("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  m("sr.listSeparator"),
                  k.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(ze, { children: k.rows.map((w) => (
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
                    label: w.label,
                    caption: w.caption,
                    value: w.time ? /* @__PURE__ */ t("span", { className: "mds-agenda-list-time", children: ge({ text: w.time }) }) : void 0,
                    layout: "share",
                    trailing: w.badge ?? (w.tone ? /* @__PURE__ */ t(Ze, { tone: w.tone }) : void 0),
                    onPress: w.onPress,
                    leading: o === !1 ? !1 : w.label
                  },
                  `${w.label}-${w.time}`
                )
              )) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const c6 = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function m6({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const c = s === "loading", p = e.some((f) => f.slots.length > 0);
  return !c && !p ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: m("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-slot-picker", o].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: e.map((f) => /* @__PURE__ */ d("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: f.label }),
        c ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (g, x) => /* @__PURE__ */ t(oe, { variant: "caption" }, x)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((g) => {
          const x = f.disabled?.includes(g) ?? !1, v = n === g;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": v,
              "aria-label": x ? `${g} ${m("sr.slotUnavailable")}` : g,
              disabled: x,
              className: ["mds-slot-picker-slot", v ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(g),
              children: /* @__PURE__ */ t("span", { className: "mds-slot-picker-slot-label", children: ge({ text: g }) })
            },
            g
          );
        }) })
      ] }, f.label))
    }
  );
}
const u6 = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], cu = Math.max(
  Be.track.fill,
  Be.track["dot-delay"] + Be.track.dot,
  Be.track["text-delay"] + Be.track.text
), mu = Be.duration.sm;
function es({
  items: e,
  current: n,
  fillFrom: a
}) {
  return /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((r, s) => {
    const o = s === n ? "current" : s < n ? "done" : "", i = s === n && r.tone === "problem";
    return /* @__PURE__ */ d(
      "div",
      {
        className: [
          "mds-status-track-step",
          o ? `mds-status-track-step--${o}` : "",
          i ? "mds-status-track-step--problem" : ""
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ d("span", { className: "mds-status-track-dot-row", children: [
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
function h6({
  items: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = Math.max(0, Math.min(n, e.length - 1)), u = e[l]?.label ?? "", h = [
    m("sr.statusTrackStages"),
    m("sr.statusTrackStep", { n: l + 1, m: e.length }),
    u
  ].join(m("sr.listSeparator")), [c, p] = j(null), [f, g] = j(null), x = e[l]?.tone, v = `${l}|${x ?? ""}|${e.map((y) => `${y.label}|${y.tone ?? ""}`).join("§")}`;
  if (c === null || c.sig !== v) {
    const y = (f?.key ?? 0) + 1, b = c !== null && l > c.value && x !== "problem" && x !== "neutral", k = c === null ? null : b ? { kind: "advance", from: c.value, key: y } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: c.value, items: c.items, key: y }
    );
    p({ sig: v, value: l, tone: x, items: e }), k !== null ? g(k) : f !== null && g(null);
  }
  return Q(() => {
    if (!f) return;
    const y = f.kind === "advance" ? cu : mu, b = window.setTimeout(() => g(null), y + 80);
    return () => window.clearTimeout(b);
  }, [f]), /* @__PURE__ */ d(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      role: "group",
      "aria-label": h,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": f ? f.kind === "advance" ? "advancing" : "settling" : void 0,
      ...i,
      children: [
        f?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(es, { items: f.items, current: f.from }) }) : null,
        /* @__PURE__ */ t(
          es,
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
const p6 = ["early", "mid", "last", "problem"];
function Bn(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function ts(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function uu({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  showNumber: o = !1,
  message: i,
  whatsAppLabel: l,
  channels: u = "both",
  canCall: h = !0,
  placement: c = "inline",
  primaryChannel: p,
  status: f,
  disabled: g = !1,
  numberLine: x = "top",
  onBeforeOpen: v,
  className: N,
  id: y,
  style: b,
  ref: k,
  ...w
}) {
  const A = Bn(e), [H, S] = j(!1), [M, P] = j(!1), [C, T] = j(null), [R, Z] = j(null), [I, $] = j(!1), D = async () => {
    try {
      await navigator.clipboard.writeText(e.replace(/[^\d]/g, ""));
    } catch {
    }
    S(!0), window.setTimeout(() => S(!1), 2e3);
  };
  if (s)
    return /* @__PURE__ */ d(
      "div",
      {
        ref: k,
        id: y,
        style: b,
        className: ["mds-contact-bar", "mds-contact-bar--locked", N].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": m("contact.marketNote"),
        ...w,
        children: [
          /* @__PURE__ */ d("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: m("contact.marketNote") }) : null
        ]
      }
    );
  const z = R ? Bn(R) : A, V = C !== null, E = I ? { text: m("contact.numberError"), icon: null } : f ?? null, G = (se) => (be) => {
    !v || R || (be.preventDefault(), T(se), $(!1), v().then((ue) => {
      Z(ue), T(null);
      const X = se === "call" ? `tel:${Bn(ue)}` : ts(Bn(ue), i);
      window.open(X, se === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      T(null), $(!0);
    }));
  }, O = /* @__PURE__ */ d(
    "a",
    {
      className: [
        "mds-button",
        p === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: h ? `tel:${z}` : void 0,
      role: h ? void 0 : "button",
      onClick: h ? G("call") : (se) => {
        se.preventDefault(), P(!0);
      },
      "aria-disabled": g || V ? "true" : void 0,
      "aria-busy": C === "call" ? "true" : void 0,
      "aria-label": m("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Al, { size: 20 }) }),
        m("contact.call")
      ]
    }
  ), J = /* @__PURE__ */ d(
    "a",
    {
      className: [
        "mds-button",
        p === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: ts(z, i),
      target: "_blank",
      rel: "noreferrer",
      onClick: G("whatsapp"),
      "aria-disabled": g || V ? "true" : void 0,
      "aria-busy": C === "whatsapp" ? "true" : void 0,
      "aria-label": m("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Sl, { size: 20 }) }),
        l || m("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ d(
    "div",
    {
      ref: k,
      id: y,
      style: b,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        u === "call" ? "mds-contact-bar--call-only" : "",
        c === "sticky" ? "mds-contact-bar--sticky" : "",
        N
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...w,
      children: [
        E ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ d("p", { className: "mds-contact-bar-status", children: [
            E.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: E.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: E.text })
          ] })
        ) : null,
        o && x === "top" ? /* @__PURE__ */ d("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: ge({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: D,
              "aria-label": m("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: H ? /* @__PURE__ */ t(We, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t(pr, { size: 20, "aria-hidden": "true" })
            }
          ),
          H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: m("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: u === "call" ? O : p === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ d(ee, { children: [
            J,
            O
          ] })
        ) : p === "call" ? /* @__PURE__ */ d(ee, { children: [
          O,
          J
        ] }) : l ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ d(ee, { children: [
            J,
            O
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          O,
          J
        ] }) }),
        o && x === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ d("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: R ?? e }),
            /* @__PURE__ */ d(
              Te,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": m("contact.copyNumber", { name: n }),
                onPress: D,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: H ? /* @__PURE__ */ t(We, { size: 16 }) : /* @__PURE__ */ t(pr, { size: 16 }) }),
                  m("contact.copyNumberAction")
                ]
              }
            ),
            H ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: m("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: m("contact.marketNote") }) : null,
        M ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ d(
            Re,
            {
              label: m("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: m("contact.cannotCallHere") }),
                /* @__PURE__ */ d("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    Te,
                    {
                      variant: "primary",
                      onPress: D,
                      children: m(H ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    Te,
                    {
                      variant: "secondary",
                      onPress: () => P(!1),
                      children: m("contact.closeSheet")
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
const f6 = ["plain", "market", "driver", "locked"], hu = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, pu = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function g6({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = m(hu[e]), h = a ?? (e === "waiting" ? m("driver.pendingSentence") : null);
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      role: "group",
      "aria-label": [u, h ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(m("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ t(Ze, { tone: pu[e], label: u }),
        h ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        e === "rejected" ? /* @__PURE__ */ t(ir, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const b6 = ["waiting", "approved", "rejected"];
function fu(e) {
  return e.byRequest || e.amount === void 0 ? m("listing.priceOnRequest") : je(e.amount, { texts: Ne() }).aria;
}
function k6({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: o,
  icon: i,
  unavailable: l = !1,
  locked: u = !1,
  onPress: h,
  state: c = "idle",
  aspect: p = "4:3",
  price: f,
  saved: g,
  onSave: x,
  verified: v = !1,
  tag: N,
  lines: y,
  stale: b = !1,
  notice: k,
  size: w = "md",
  flip: A = !1,
  onRemove: H,
  className: S,
  id: M,
  style: P,
  ref: C,
  ...T
}) {
  const R = c === "loading", Z = c === "unavailable", I = c === "preview", $ = w === "mini", D = g ?? !1, z = !!(f || N || k || g !== void 0 || x || v || y !== void 0 || b || $ || Z || I), V = $ && f && f.amount !== void 0 ? je(f.amount, { texts: Ne() }) : null, { isPressed: E, pressProps: G } = ae({
    onPress: () => h?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: R || I
  });
  if (R && !z)
    return /* @__PURE__ */ d("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: M, style: P, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(oe, { variant: "body" }) }),
      /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "caption" })
      ] })
    ] });
  if (z) {
    const J = [
      "mds-listing-card",
      "mds-listing-card--market",
      p === "square" || $ ? "mds-listing-card--square" : "",
      $ ? "mds-listing-card--mini" : "",
      A ? "mds-listing-card--flip" : "",
      Z ? "mds-listing-card--unavailable" : "",
      I ? "mds-listing-card--preview" : "",
      E ? "mds-listing-card--pressed" : "",
      S
    ].filter(Boolean).join(" ");
    if (R)
      return /* @__PURE__ */ d("div", { className: J, "aria-busy": "true", id: M, style: P, "data-ds-check": "listing-card", ...T, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(oe, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(oe, { variant: "body", className: "mds-listing-card-skeleton-1" }),
          /* @__PURE__ */ t(oe, { variant: "body", className: "mds-listing-card-skeleton-2" }),
          /* @__PURE__ */ t(oe, { variant: "caption", className: "mds-listing-card-skeleton-3" })
        ] })
      ] });
    const se = [
      e,
      Z ? m("listing.unavailablePrice") : f ? fu(f) : "",
      ...Z ? [] : y ?? [],
      N && !Z ? N.fullLabel ?? N.label : "",
      v ? m("listing.verifiedWord") : ""
    ].filter(Boolean).join(m("sr.listSeparator")), be = !I && !$ && !Z && (x || D) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", D ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": D,
        "aria-label": m("listing.saveOf", { name: e }),
        onClick: (ue) => {
          ue.stopPropagation(), x?.();
        },
        onPointerDown: (ue) => ue.stopPropagation(),
        onPointerUp: (ue) => ue.stopPropagation(),
        children: /* @__PURE__ */ d("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(fr, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(fr, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: C,
        id: M,
        style: P,
        className: J,
        "data-ds-check": "listing-card",
        ...h && !I ? {
          role: "link",
          tabIndex: 0,
          "aria-label": se
        } : {},
        ...G,
        onKeyDown: (ue) => {
          ue.key === "Enter" && h && !I && (ue.preventDefault(), h?.());
        },
        ...T,
        children: /* @__PURE__ */ d("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ d("span", { className: ["mds-listing-card-figure", "mds-listing-card-figure--square"].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t(gu, { image: o, categoryIcon: i }),
            v && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", children: /* @__PURE__ */ t(kd, { size: 16, "aria-hidden": "true" }) }) : null,
            be,
            (N || Z) && !I && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              Ze,
              {
                tone: "neutral",
                label: Z ? m("listing.noLonger") : N.label,
                icon: Z ? /* @__PURE__ */ t(od, { size: 14 }) : N.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
            N && !Z && !I && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(Ze, { tone: "neutral", label: N.label, icon: N.icon }) }) : null,
            $ ? (
              /* Mini: keeps its own anatomy — the one-line title FIRST,
                 then the prefix + digits island (R2 §2 is the GRID card;
                 the strip's mini rides the 75هـ.2+R2-D3 contract). */
              /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                /* @__PURE__ */ d("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                  f?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: f.prefix }) : null,
                  V ? /* @__PURE__ */ d("span", { className: "mds-listing-card-price-amount mds-type-label-strong", children: [
                    /* @__PURE__ */ d("bdi", { className: "mds-listing-card-price-digits", dir: "ltr", children: [
                      V.sign,
                      V.int,
                      V.frac ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-frac", children: V.frac }) : null
                    ] }),
                    V.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit-mini", children: V.unit }) : null
                  ] }) : null
                ] })
              ] })
            ) : (
              /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
                 سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
              /* @__PURE__ */ d(ee, { children: [
                Z ? (
                  /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                     عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--unavailable mds-type-label", children: m("listing.unavailablePrice") })
                ) : f ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: f.byRequest || f.amount === void 0 ? (
                  /* «السعر عند التواصل» replaces the whole line. */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: m("listing.priceOnRequest") })
                ) : /* @__PURE__ */ d(ee, { children: [
                  f.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: f.prefix }) : null,
                  /* @__PURE__ */ t(mn, { hidden: !1, children: /* @__PURE__ */ t(Me, { value: f.amount, size: "md" }) }),
                  f.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: m("listing.perUnit", { unit: f.unit }) }) : null
                ] }) }) : null,
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                y?.length ? /* @__PURE__ */ t("span", { className: "mds-listing-card-meta mds-type-caption", children: y.map((ue, X) => /* @__PURE__ */ d("span", { className: "mds-listing-card-meta-part", children: [
                  `${X > 0 ? " · " : ""}`,
                  ge({ text: ue })
                ] }, X)) }) : null,
                Z && H ? (
                  /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                     §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                     (R2 §2). */
                  /* @__PURE__ */ t(Te, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: H, children: m("listing.remove") })
                ) : null
              ] })
            ),
            !$ && !Z && b ? /* @__PURE__ */ d("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(As, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              m("listing.staleHint")
            ] }) : null,
            !$ && !Z && k ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(Ze, { tone: k.tone, label: k.label, icon: k.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const O = [
    e,
    l ? m("listing.unavailable") : u ? "" : n !== void 0 ? je(n, { texts: Ne() }).aria : "",
    l || u || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: C,
      type: "button",
      id: M,
      style: P,
      className: [
        "mds-listing-card",
        E ? "mds-listing-card--pressed" : "",
        S
      ].filter(Boolean).join(" "),
      "aria-label": O,
      "data-ds-check": "listing-card",
      ...G,
      ...T,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: o ? /* @__PURE__ */ t(
          "img",
          {
            className: [
              "mds-media-fill",
              /* small-image heuristic is the app's */
              ""
            ].filter(Boolean).join(" "),
            src: o,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ t(er, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          l ? /* @__PURE__ */ t(Ze, { tone: "neutral", label: m("listing.unavailable") }) : u ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ d("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: m("listing.from") }) : null,
            /* @__PURE__ */ t(mn, { hidden: !1, children: /* @__PURE__ */ t(Me, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: m("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ d("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(qe, { value: s, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
function gu({ image: e, categoryIcon: n }) {
  const [a, r] = j(
    e ? "loading" : "failed"
  ), [s, o] = j(e);
  return s !== e && (o(e), r(e ? "loading" : "failed")), /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(er, { size: 24, className: "mds-listing-card-figure-empty" }) }),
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
const v6 = [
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
], it = 1, wa = 4, Tn = 1.5, bu = 2, ku = 8, Zn = (e, n, a) => Math.min(a, Math.max(n, e));
function x6({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: s = !1,
  overlays: o,
  onDismiss: i,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const f = B(null), g = Math.max(0, Math.min(n ?? 0, e.length - 1)), x = e.length <= 1, v = B(!1);
  Q(() => {
    const b = f.current;
    if (!b) return;
    const k = b.children[g];
    if (k && typeof b.scrollTo == "function") {
      v.current = !0;
      const w = b.children[0].offsetLeft;
      b.scrollTo({ left: k.offsetLeft - w, behavior: "smooth" }), window.setTimeout(() => {
        v.current = !1;
      }, 420);
    }
  }, [g]);
  const N = () => {
    const b = f.current;
    if (!b || !a || v.current) return;
    const k = Math.round(Math.abs(b.scrollLeft) / Math.max(b.clientWidth, 1));
    k !== g && k >= 0 && k < e.length && a(k);
  }, y = (b) => {
    const k = e.length, w = ((g + b) % k + k) % k;
    a?.(w);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    vu,
    {
      items: e,
      current: g,
      onChange: a,
      onDismiss: i,
      className: l,
      id: u,
      style: h,
      ref: c,
      ...p
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: u,
      style: h,
      role: "region",
      "aria-roledescription": m("sr.galleryRegion"),
      className: [
        "mds-gallery",
        x ? "mds-gallery--single" : "",
        s ? "mds-gallery--bleed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...p,
      children: [
        o && (o.start || o.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ d("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: o.start }),
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: o.end })
          ] })
        ) : null,
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: f, onScroll: x ? void 0 : N, children: e.map((b, k) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": m("gallery.imageOf", { current: k + 1, total: e.length }) + (b.caption ? `${m("sr.listSeparator")}${b.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: b.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${b.value}-${k}`
        )) }),
        x ? null : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((b, k) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", k === g ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${b.value}-dot-${k}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(-1), children: m("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(1), children: m("gallery.next") })
        ] })
      ]
    }
  );
}
function vu({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const [h, c] = j(it), [p, f] = j({ x: 0, y: 0 }), [g, x] = j("loading"), [v, N] = j(0), [y, b] = j(!1), k = B(null), w = B(null), A = B(/* @__PURE__ */ new Map()), H = B(0), S = B(it), M = B(0), P = B(null);
  Q(() => (w.current = document.activeElement, k.current?.focus(), () => {
    const V = w.current;
    V instanceof HTMLElement && V.focus();
  }), []);
  const C = (V) => {
    if (h !== it) return;
    const E = n + V;
    E >= 0 && E < e.length && (a?.(E), x("loading"));
  }, T = (V) => {
    c((E) => {
      const G = Zn(E * V, it, wa);
      return G === it && f({ x: 0, y: 0 }), G;
    });
  }, R = () => {
    y || (b(!0), window.setTimeout(() => r?.(), 200));
  };
  Q(() => {
    const V = (E) => {
      E.key === "Escape" ? (E.stopPropagation(), R()) : E.key === "+" || E.key === "=" ? T(Tn) : E.key === "-" ? T(1 / Tn) : E.key === "ArrowLeft" ? C(1) : E.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", V), () => window.removeEventListener("keydown", V);
  }, [h, n]);
  const Z = (V) => {
    if (A.current.set(V.pointerId, { x: V.clientX, y: V.clientY }), A.current.size === 2) {
      const [E, G] = Array.from(A.current.values());
      H.current = Math.hypot(E.x - G.x, E.y - G.y), S.current = h, P.current = null;
    } else
      P.current = { x: V.clientX, y: V.clientY, zoom: h, pan: p, t: performance.now() };
  }, I = (V) => {
    if (!A.current.has(V.pointerId)) return;
    if (A.current.set(V.pointerId, { x: V.clientX, y: V.clientY }), A.current.size >= 2 && H.current > ku) {
      const [J, se] = Array.from(A.current.values()), be = Math.hypot(J.x - se.x, J.y - se.y);
      c(Zn(S.current * be / H.current, it, wa));
      return;
    }
    const E = P.current;
    if (!E) return;
    const G = V.clientX - E.x, O = V.clientY - E.y;
    if (E.zoom > it) {
      const J = (E.zoom - 1) * 160, se = (E.zoom - 1) * 120;
      f({ x: Zn(E.pan.x + G, -J, J), y: Zn(E.pan.y + O, -se, se) });
      return;
    }
    Math.abs(O) > Math.abs(G) && N(Math.max(0, O));
  }, $ = (V) => {
    const E = A.current.delete(V.pointerId);
    if (A.current.size > 0) return;
    const G = P.current;
    if (P.current = null, !E || !G) return;
    const O = V.clientX - G.x, J = V.clientY - G.y;
    if (G.zoom > it) return;
    if (Math.abs(J) > Math.abs(O)) {
      const be = Math.max(1, performance.now() - G.t), ue = J > 0 && J / be >= 0.6;
      J > 0 && (J > 234 || ue) && R(), N(0);
      return;
    }
    if (Math.abs(O) > 40) {
      C(O > 0 ? 1 : -1);
      return;
    }
    const se = performance.now();
    if (se - M.current < 300) {
      const be = h === it ? bu : it;
      c(be), f(be === it ? { x: 0, y: 0 } : p), M.current = 0;
    } else
      M.current = se;
  }, D = e[n], z = v > 0 ? `translateY(${v}px)` : "";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": m("editor.photos"),
      className: [
        "mds-gallery-viewer",
        y ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(v / 600, 0.8) } }),
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: z },
            onPointerDown: Z,
            onPointerMove: I,
            onPointerUp: $,
            onPointerCancel: $,
            children: [
              g === "failed" ? /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(Jn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: m("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: D?.value,
                  alt: m("gallery.imageOf", { current: n + 1, total: e.length }) + (D?.caption ? `${m("sr.listSeparator")}${D.caption}` : ""),
                  style: { transform: `translate(${p.x}px, ${p.y}px) scale(${h})` },
                  onLoad: () => x("loaded"),
                  onError: () => x("failed")
                }
              ),
              g === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Le, { label: m("gallery.close"), onPress: R, className: "mds-gallery-viewer-close", ref: k, children: /* @__PURE__ */ t(Gt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            Le,
            {
              label: m("gallery.zoomOut"),
              disabled: h <= it,
              onPress: () => T(1 / Tn),
              children: /* @__PURE__ */ t(jl, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Le,
            {
              label: m("gallery.zoomIn"),
              disabled: h >= wa,
              onPress: () => T(Tn),
              children: /* @__PURE__ */ t(Ll, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const y6 = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function w6({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: s = !1,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  return s ? /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: i,
      style: l,
      "aria-label": m("tier.tableName"),
      className: ["mds-price-tier-table-locked", o].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ d(
    "table",
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-price-tier-table", o].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ t("caption", { children: m("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: m("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: m("tier.unitPrice") })
        ] }) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: m("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: m("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: m("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((c, p) => {
          const f = p === e.length - 1, g = r === p;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: g ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": g ? m("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ d("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: m("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: m("tier.fromQty", { n: c.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(Me, { value: c.price }) })
              ] }) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ d("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: m("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: c.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: f || c.to === void 0 ? m("tier.andAbove") : c.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(Me, { value: c.price }) })
              ] })
            },
            `${c.from}-${p}`
          );
        }) })
      ]
    }
  );
}
const N6 = ["plain", "locked"];
function Na(e) {
  return e === 1 ? m("supplier.oneOffer") : e === 2 ? m("supplier.twoOffers") : e >= 3 && e <= 10 ? m("supplier.offers", { n: e }) : m("supplier.offersMany", { n: e });
}
function A6({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: s,
  size: o = "md",
  link: i,
  state: l = "idle",
  onPress: u,
  actionLabel: h,
  className: c,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const v = l === "loading", { isPressed: N, pressProps: y } = ae({ onPress: u }), b = [
    e,
    r ? m("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Na(a) : "",
    u && h ? h : ""
  ].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: p,
      style: f,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        o === "sm" ? "mds-supplier-header--sm" : "",
        v ? "mds-supplier-header--loading" : "",
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        u ? "mds-supplier-header--pressable" : "",
        N ? "mds-supplier-header--pressed" : "",
        c
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...u ? {
        role: "button",
        tabIndex: 0,
        "data-pressed": N || void 0,
        onKeyDown: (k) => {
          (k.key === "Enter" || k.key === " ") && (k.preventDefault(), u());
        },
        ...y
      } : {},
      ...x,
      children: v ? /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ t(qe, { children: /* @__PURE__ */ t(oe, { variant: "mark" }) }),
        /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(oe, { variant: "body" }),
          /* @__PURE__ */ t(oe, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(ee, { children: o === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t(qe, { value: e, src: s, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ d("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: m("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ge({
              text: [n, a !== void 0 ? Na(a) : ""].filter(Boolean).join(` ${m("sr.listSeparator")} `)
            }) }) : null,
            i ? /* @__PURE__ */ d("a", { className: "mds-supplier-header-link", href: i.href, children: [
              i.label,
              /* @__PURE__ */ t(dt, { size: 16 })
            ] }) : null
          ] }),
          u && h ? (
            /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
             * والصف كله فوقهما زر واحد. */
            /* @__PURE__ */ d("span", { className: "mds-supplier-header-action", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-supplier-header-action-label", children: h }),
              /* @__PURE__ */ t(dt, { size: 16 })
            ] })
          ) : null
        ] })
      ) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ t(qe, { value: e, src: s, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ge({
            text: [n, a !== void 0 ? Na(a) : ""].filter(Boolean).join(` ${m("sr.listSeparator")} `)
          }) }) : null,
          i ? /* @__PURE__ */ d("a", { className: "mds-supplier-header-link", href: i.href, children: [
            i.label,
            /* @__PURE__ */ t(dt, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const M6 = ["plain", "approved", "loading"];
function S6({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: s,
  onDismiss: o,
  onChange: i,
  save: l,
  className: u,
  id: h,
  style: c,
  ref: p,
  ...f
}) {
  const [g, x] = j(n ?? -1), [v, N] = j(a ?? ""), [y, b] = j(!1), [k, w] = j(!1), [A, H] = j("idle"), S = s !== void 0 && g >= 0 && e[g] === s, M = () => {
    if (g < 0) {
      b(!0);
      return;
    }
    if (S && v.trim() === "") {
      w(!0);
      return;
    }
    if (r === "button") {
      i?.(g, v), H("saved");
      return;
    }
    i?.(g, v);
  };
  return /* @__PURE__ */ t(
    Re,
    {
      label: m("report.title"),
      onDismiss: o,
      className: u,
      id: h,
      style: c,
      ref: p,
      "data-ds-check": "report-sheet",
      ...f,
      children: /* @__PURE__ */ d("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": m("report.title"),
            children: e.map((P, C) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": g === C,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  x(C), b(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: P }),
                  g === C ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20 }) }) : null
                ]
              },
              P
            ))
          }
        ),
        y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: m("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          aa,
          {
            label: m("report.details"),
            caption: k ? m("report.detailsRequired") : S ? void 0 : m("report.detailsOptional"),
            value: v,
            state: k ? "error" : void 0,
            onChange: (P) => {
              N(P), k && P.trim() !== "" && w(!1);
            }
          }
        ),
        l,
        /* @__PURE__ */ t(
          bt,
          {
            label: m("report.send"),
            onPress: M,
            saveState: A,
            onSaveShown: r === "button" ? o : void 0
          }
        )
      ] })
    }
  );
}
const C6 = ["idle", "chosen", "error"], xu = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, yu = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, ns = {
  draft: { tone: "neutral", icon: Xd },
  inReview: { tone: "info", icon: Qd },
  needsEdits: { tone: "waiting", icon: ec },
  rejected: { tone: "problem", icon: nc },
  published: { tone: "done", icon: rc },
  needsAvailability: { tone: "waiting", icon: ic },
  hiddenUnconfirmed: { tone: "waiting", icon: lc },
  paused: { tone: "neutral", icon: cc },
  pausedByAdmin: { tone: "problem", icon: uc }
}, wu = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function P6({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? wu.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const h = n ? a ?? "" : m(xu[e]), c = n ? ns[n].tone : yu[e], p = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      role: "status",
      "aria-label": [h, p ?? ""].filter(Boolean).join(m("sr.listSeparator")),
      className: ["mds-listing-status", s].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...u,
      children: [
        n ? /* @__PURE__ */ t(Ze, { tone: c, label: h, icon: (() => {
          const f = ns[n].icon;
          return /* @__PURE__ */ t(f, {});
        })() }) : /* @__PURE__ */ t(Ze, { tone: c, label: h }),
        p ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: p }) : null
      ]
    }
  );
}
const H6 = ["waiting", "done", "rejected"];
function B6({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  landed: o,
  onLandedEnd: i,
  presence: l,
  onPresenceEnd: u,
  onPress: h,
  disabled: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const N = [
    r ? m("sr.unread") : "",
    e,
    n,
    a ? m("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ t(
    wt,
    {
      label: e,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ d("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: m("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: h,
      disabled: c,
      landed: o,
      onLandedEnd: i,
      presence: l,
      onPresenceEnd: u,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", p].filter(Boolean).join(" "),
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "review-queue-item",
      "aria-label": N,
      ...v
    }
  );
}
const T6 = ["unread", "opened", "no-age"];
function Z6({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const [p, f] = j(() => e.checks.map(() => !1)), [g, x] = j("review"), [v, N] = j([]), [y, b] = j(""), [k, w] = j(!1), A = tt(), H = p.length > 0 && p.every(Boolean), S = () => {
    o?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (v.length === 0 && !y.trim()) {
      w(!0);
      return;
    }
    w(!1), o?.("reject", { reasons: v, text: y });
  };
  return /* @__PURE__ */ t(
    Re,
    {
      label: m("decision.title"),
      onDismiss: r,
      className: i,
      id: l,
      style: u,
      ref: h,
      "data-ds-check": "decision-card",
      ...c,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ d("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Ys, { label: m("decision.before"), children: /* @__PURE__ */ t(ze, { children: e.checks.map((P, C) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": p[C] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((T) => T.map((R, Z) => Z === C ? !R : R));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              p[C] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(We, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        H ? null : /* @__PURE__ */ t("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: m("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          bt,
          {
            label: m("review.approve"),
            onPress: S,
            disabled: !H,
            loading: a === "sending",
            describedBy: H ? void 0 : A,
            caption: m("review.reject"),
            onRetry: () => {
              s?.(), x("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ d("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Qs,
          {
            label: m("review.reject"),
            leading: e.reasons.map((P) => ({ value: P, label: P })),
            value: v,
            onChange: (P) => {
              N(P), w(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          aa,
          {
            label: m("decision.reason"),
            caption: m(k ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: k ? "error" : "idle",
            onChange: (P) => {
              b(P), P.trim() && w(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          bt,
          {
            label: m("review.sendRejection"),
            onPress: M,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const L6 = ["fresh", "all-checked", "reject", "reject-error"];
function $6({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: o = "idle",
  onDismiss: i,
  onRetry: l,
  onChange: u,
  className: h,
  id: c,
  style: p,
  ref: f,
  ...g
}) {
  const [x, v] = j("review"), [N, y] = j([]), [b, k] = j(""), [w, A] = j(!1), H = () => {
    u?.("approve", { reasons: [], text: "" });
  }, S = () => {
    if (N.length === 0 && !b.trim()) {
      A(!0);
      return;
    }
    A(!1), u?.("reject", { reasons: N, text: b });
  };
  return /* @__PURE__ */ t(
    Re,
    {
      label: m("driver.title"),
      onDismiss: i,
      className: h,
      id: c,
      style: p,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...g,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: x === "review" ? /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(qe, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ d("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(ze, { children: r }) : null,
        /* @__PURE__ */ t(
          bt,
          {
            label: m("driverReview.approve"),
            onPress: H,
            loading: o === "sending",
            caption: m("driverReview.reject"),
            onRetry: () => {
              l?.(), v("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Qs,
          {
            label: m("review.reject"),
            leading: e.reasons.map((M) => ({ value: M, label: M })),
            value: N,
            onChange: (M) => {
              y(M), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          aa,
          {
            label: m("decision.reason"),
            caption: m(w ? "review.writeReason" : "decision.reasonOptional"),
            value: b,
            state: w ? "error" : "idle",
            onChange: (M) => {
              k(M), M.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          bt,
          {
            label: m("review.sendRejection"),
            onPress: S,
            loading: o === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const j6 = ["review", "reject"];
function R6({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = ln(a, xi.reports), f = a >= 3 ? /* @__PURE__ */ t(Ze, { tone: "waiting" }) : null, g = [e, `${m("report.reasonPrefix")}${n}`, p].filter(Boolean).join(m("sr.listSeparator"));
  return /* @__PURE__ */ t(
    wt,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: p }),
      trailing: f,
      onPress: s,
      disabled: o,
      className: ["mds-report-item", i].filter(Boolean).join(" "),
      id: l,
      style: u,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": g,
      ...c
    }
  );
}
const E6 = ["one", "two", "three"];
function Nu({
  label: e,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = (n ?? "") !== "", u = [
    "mds-ask-context-chip",
    l ? "mds-ask-context-chip--caption" : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: u,
      "data-ds-check": "ask-context-chip",
      "aria-label": l ? void 0 : m("ask.contextPrefix", { context: e }),
      ...i,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-ask-context-chip-line", children: [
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
const V6 = ["idle"];
function Au({ ref: e }) {
  const [n, a] = j(!1);
  return Q(() => {
    const r = window.setTimeout(() => a(!0), L("motion.brand.think.caption-after"));
    return () => window.clearTimeout(r);
  }, []), /* @__PURE__ */ d(
    "span",
    {
      ref: e,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": m("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(hn, { size: 24 }) }),
        n ? /* @__PURE__ */ t("span", { className: "mds-ask-thinking-late mds-type-caption", children: m("ask.thinkingStill") }) : null
      ]
    }
  );
}
const I6 = ["idle"], Mu = 224;
function D6({
  label: e,
  caption: n,
  value: a,
  state: r = "idle",
  busy: s = !1,
  empty: o = !1,
  welcome: i,
  suggestions: l,
  placeholder: u,
  inputMode: h = "text",
  onModeChange: c,
  recording: p,
  capture: f,
  transcript: g,
  onRecordingChange: x,
  supported: v = !0,
  permissionDenied: N = !1,
  voiceNotice: y,
  onSuggestion: b,
  onHistory: k,
  onStop: w,
  children: A,
  onChange: H,
  onSend: S,
  onDismiss: M,
  onClosed: P,
  className: C,
  id: T,
  style: R,
  ref: Z,
  ...I
}) {
  const [$, D] = j(a ?? ""), [z, V] = j(""), E = h === "amount", [G, O] = j(E), [J, se] = j(E);
  E !== J && (se(E), O(E));
  const be = B(!1), ue = B(null), X = () => {
    const U = ue.current;
    if (!U || U.scrollWidth <= U.clientWidth + 1) return;
    const we = Ee.layout["scroll-peek-min"], Ue = Ee.layout["chip-gap"], Fe = U.getBoundingClientRect(), ct = getComputedStyle(U).direction === "rtl", kn = [...U.querySelectorAll(":scope > .mds-ask-suggestion")].map((at) => at.getBoundingClientRect()), Et = kn.filter((at) => ct ? at.left < Fe.left - 1 && at.right > Fe.left : at.right > Fe.right + 1 && at.left < Fe.right)[0];
    if (Et) {
      const at = ct ? Et.right - Fe.left : Fe.right - Et.left;
      if (at >= we - 0.5) return;
      const Vt = Math.ceil(we - at), vn = () => {
        U.scrollLeft = U.scrollLeft + (ct ? -Vt : Vt);
      };
      vn(), requestAnimationFrame(() => requestAnimationFrame(vn));
    } else {
      const at = kn.filter((xn) => xn.left >= Fe.left && xn.right <= Fe.right), Vt = at[at.length - 1], vn = Vt ? ct ? Vt.left - Fe.left : Fe.right - Vt.right : 0, cr = Math.ceil(Math.min(we + vn, we + Ue));
      U.scrollLeft = U.scrollLeft + (ct ? -cr : cr);
    }
  };
  Se(X, [l]), Q(() => {
    const U = ue.current;
    if (!U || typeof ResizeObserver > "u") return;
    const we = new ResizeObserver(() => requestAnimationFrame(X));
    we.observe(U);
    for (const Fe of U.querySelectorAll(":scope > .mds-ask-suggestion"))
      we.observe(Fe);
    const Ue = document.fonts;
    return Ue && Ue.ready.then(() => X()), () => we.disconnect();
  }, []);
  const he = B(a ?? ""), ye = B(null), [Ae, $e] = j(!1), pe = B(null), q = B(null), ke = ys(), de = ke.keyboardHeight > 0 ? ke.keyboardHeight : 0, le = B(!0), F = B({ y: 0, active: !1 }), te = B(null);
  Se(() => {
    const U = te.current, we = pe.current?.closest(".mds-ask-panel") ?? null;
    if (!U || !we) return;
    const Ue = () => {
      we.style.setProperty("--mds-ask-writing-size", `${U.offsetHeight + de}px`);
    };
    if (Ue(), typeof ResizeObserver > "u") return;
    const Fe = new ResizeObserver(Ue);
    return Fe.observe(U), () => Fe.disconnect();
  }, [de]);
  const [me, W] = j(!1);
  Q(() => {
    W(!!pe.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const _ = ta() || me, [K, re] = j(!1), ce = () => {
    const U = pe.current;
    if (!U) return;
    const we = U.scrollHeight - U.scrollTop - U.clientHeight;
    re(we > L("layout.ask-scroll-jump-after"));
  }, Ce = () => ce(), Y = () => {
    const U = pe.current;
    if (!U) return;
    const we = Math.max(0, U.scrollHeight - U.clientHeight);
    typeof U.scrollTo == "function" ? U.scrollTo({ top: we, behavior: _ ? "auto" : "smooth" }) : U.scrollTop = we;
  };
  Q(() => {
    const U = a ?? "";
    U !== he.current && (he.current = U, D(U));
  }, [a]), Q(() => {
    p || ye.current?.focus();
  }, []);
  const ne = (U) => {
    he.current = U, D(U), H?.(U);
  }, xe = B(null), He = (U, we) => {
    $e(U), x?.(U, we), !U && we === "ended" && requestAnimationFrame(() => xe.current?.focus());
  }, Qe = (U) => {
    V((we) => U === "backspace" ? we.slice(0, -1) : U === "." ? we.includes(".") ? we : we === "" ? "0." : `${we}.` : rn(we + U));
  }, Ye = E && Number(z) > 0, nt = () => {
    if (!Ye || r === "offline") return;
    const U = je(z, { texts: Ne() });
    S?.(U.display), V(""), O(!1);
  }, Je = je(z === "" ? null : z, { texts: Ne() }), St = z === "" ? "" : `${Je.int}${Je.frac}`;
  Se(() => {
    const U = pe.current;
    if (!U) return;
    const we = U.querySelectorAll(".mds-ask-user-message"), Ue = we.length > 0 ? we[we.length - 1] : null;
    if (!Ue || Ue === q.current) return;
    q.current = Ue;
    const Fe = Ue.getBoundingClientRect().top - U.getBoundingClientRect().top + U.scrollTop - U.clientTop, ct = getComputedStyle(Ue).translate, kn = ct && ct !== "none" && parseFloat(ct.split(/\s+/)[1] ?? ct.split(/\s+/)[0]) || 0, Et = Math.max(0, Math.min(Fe - kn, U.scrollHeight - U.clientHeight));
    typeof U.scrollTo == "function" ? U.scrollTo({ top: Et, behavior: _ ? "auto" : "smooth" }) : U.scrollTop = Et;
  }), Se(() => {
    const U = pe.current;
    if (!U || de <= 0 || !le.current) return;
    const we = Math.max(0, U.scrollHeight - U.clientHeight);
    U.scrollTop >= we - 1 || (typeof U.scrollTo == "function" ? U.scrollTo({ top: we, behavior: "auto" }) : U.scrollTop = we);
  }, [de]), Se(() => {
    const U = pe.current;
    U && (le.current = U.scrollTop + U.clientHeight >= U.scrollHeight - 1, ce());
  });
  const Kt = (U) => {
    U.pointerType === "touch" && (F.current = { y: U.clientY, active: !0 }), !U.target.closest(
      'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'
    ) && U.preventDefault();
  }, xt = (U) => {
    if (!F.current.active || U.pointerType !== "touch") return;
    U.clientY - F.current.y >= L("motion.gesture.overdrag-max") && (F.current.active = !1, document.activeElement === ye.current && ye.current?.blur());
  }, Rt = () => {
    F.current.active = !1;
  }, fi = () => {
    !$.trim() || r === "offline" || (S?.($), D(""), he.current = "", H?.(""));
  };
  return /* @__PURE__ */ t(
    Re,
    {
      label: m("ask.title"),
      className: ["mds-ask-panel-sheet--screen", C].filter(Boolean).join(" "),
      hideClose: !0,
      onDismiss: M,
      onClosed: P,
      id: T,
      style: R,
      ref: Z,
      "data-ds-check": "ask-panel",
      ...I,
      children: /* @__PURE__ */ d("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ d("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-header-lead", children: /* @__PURE__ */ t(Nu, { label: e, caption: n }) }),
          /* @__PURE__ */ d("div", { className: "mds-ask-panel-header-trail", children: [
            k ? /* @__PURE__ */ t(Le, { label: m("ask.historyTitle"), onPress: k, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(tr, { size: 20 }) }) : null,
            /* @__PURE__ */ t(Le, { label: m("ask.close"), onPress: M, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(Gt, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ d(
          "div",
          {
            ref: pe,
            onPointerDown: Kt,
            onPointerMove: xt,
            onPointerUp: Rt,
            onPointerCancel: Rt,
            onScroll: Ce,
            className: [
              "mds-ask-panel-conversation",
              /* R4-9 (العين الجديدة): the empty conversation distributes its
               * welcome — never a bottom-glued first impression. */
              o ? "mds-ask-panel-conversation--empty" : ""
            ].filter(Boolean).join(" "),
            children: [
              r === "offline" ? /* @__PURE__ */ t(Xs, { tone: "offline", label: m("ask.offline") }) : null,
              o && i !== void 0 ? /* @__PURE__ */ d("div", { className: "mds-ask-panel-welcome", "data-ds-exempt": "", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-ask-panel-welcome-mark",
                    "aria-hidden": "true",
                    style: {
                      /* البند 198: الوحدة داخل الرمز نفسه — القيمة «Npx» لا
                       * عددًا مجردًا، فيسقط حامل ‏1px من ملف CSS (قيمة الرمز
                       * نفسها لم تتغير قيد أنملة). */
                      "--mds-ask-landing-unit": `${L("motion.brand.assemble.offset") * Mu / L("size.ask-landing-symbol")}px`
                    },
                    children: /* @__PURE__ */ t(hn, { size: L("size.ask-landing-symbol") })
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-welcome-text mds-type-title-screen", children: i })
              ] }) : null,
              A,
              s ? /* @__PURE__ */ t("div", { className: "mds-ask-panel-reserve", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ d(
          "div",
          {
            ref: te,
            className: "mds-ask-panel-writing",
            style: de > 0 ? { marginBlockEnd: `${de}px` } : void 0,
            children: [
              l && l.length && !Ae ? (
                /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
                   الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
                   ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
                   40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
                   وأيقونة 16 بلون text-secondary، ونص type.label بلون
                   text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-suggestions", role: "group", "aria-label": m("ask.suggestions"), ref: ue, children: l.slice(0, 6).map((U) => {
                  const we = typeof U == "string" ? U : U.text, Ue = typeof U == "object" && U.icon === "calendar" ? /* @__PURE__ */ t(pn, { size: 16 }) : typeof U == "object" && U.icon === "chart" ? /* @__PURE__ */ t(Tl, { size: 16 }) : typeof U == "object" && U.icon === "debt" ? /* @__PURE__ */ t(el, { size: 16 }) : typeof U == "object" && U.icon === "fund-cash" ? /* @__PURE__ */ t(Cs, { size: 16 }) : typeof U == "object" && U.icon === "note" ? /* @__PURE__ */ t(Dl, { size: 16 }) : null;
                  return /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      className: "mds-ask-suggestion",
                      onClick: () => b?.(we),
                      children: [
                        Ue ? /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-icon", "aria-hidden": "true", children: Ue }) : null,
                        /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: we })
                      ]
                    },
                    we
                  );
                }) })
              ) : null,
              y ? /* @__PURE__ */ t("p", { className: "mds-ask-panel-voice-notice mds-type-caption", "data-voice-notice": y, children: m(y === "hint" ? "ask.voiceHint" : "voice.pressToRecord") }) : null,
              /* @__PURE__ */ t("div", { className: "mds-ask-panel-box", "data-ask-recording": Ae || void 0, children: E ? (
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
                /* @__PURE__ */ d(ee, { children: [
                  /* @__PURE__ */ d("div", { className: "mds-ask-panel-amount", children: [
                    /* @__PURE__ */ t(
                      "input",
                      {
                        className: "mds-ask-panel-amount-input mds-number-lg",
                        inputMode: "none",
                        readOnly: !0,
                        "aria-label": m("ask.amountEntry"),
                        placeholder: m("ask.amountPlaceholder"),
                        value: St,
                        onPointerDown: () => {
                          be.current = !0, O((U) => !U);
                        },
                        onFocus: () => {
                          be.current || O(!0);
                        },
                        onClick: () => {
                          be.current = !1;
                        },
                        onBlur: () => {
                          be.current = !1;
                        }
                      }
                    ),
                    /* @__PURE__ */ t("span", { className: "mds-ask-panel-amount-unit", children: Ne().unit })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || p ? /* @__PURE__ */ t(
                    Nn,
                    {
                      presentation: "inline",
                      value: "",
                      recording: p,
                      capture: f,
                      transcript: g,
                      supported: v,
                      permissionDenied: N,
                      onChange: (U) => V(rn(U)),
                      onRecordingChange: He,
                      disabled: r === "offline"
                    }
                  ) : Ye ? /* @__PURE__ */ t(
                    Le,
                    {
                      ref: xe,
                      label: m("ask.send"),
                      onPress: nt,
                      disabled: r === "offline",
                      className: "mds-ask-panel-send",
                      children: /* @__PURE__ */ t(hr, { size: 24 })
                    }
                  ) : /* @__PURE__ */ d(ee, { children: [
                    /* @__PURE__ */ t(
                      Nn,
                      {
                        presentation: "inline",
                        value: "",
                        transcript: g,
                        supported: v,
                        permissionDenied: N,
                        onChange: (U) => V(rn(U)),
                        onRecordingChange: He,
                        disabled: r === "offline"
                      }
                    ),
                    /* @__PURE__ */ t(
                      Le,
                      {
                        label: m("ask.backToWriting"),
                        onPress: () => c?.("text"),
                        disabled: r === "offline",
                        className: "mds-ask-panel-keyboard",
                        children: /* @__PURE__ */ t(Sc, { size: 24 })
                      }
                    )
                  ] }) })
                ] })
              ) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    ref: ye,
                    className: "mds-ask-panel-field mds-type-body",
                    "aria-label": m("ask.askMicro"),
                    placeholder: u ?? m("ask.fieldPlaceholder"),
                    value: $,
                    enterKeyHint: "send",
                    rows: 1,
                    onChange: (U) => ne(U.target.value)
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: Ae || p ? /* @__PURE__ */ t(
                  Nn,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: ne,
                    disabled: r === "offline",
                    recording: p,
                    capture: f,
                    transcript: g,
                    supported: v,
                    permissionDenied: N,
                    onRecordingChange: He
                  }
                ) : s && w ? /* @__PURE__ */ t(
                  Le,
                  {
                    label: m("ask.stopAnswer"),
                    onPress: w,
                    className: "mds-ask-panel-stop",
                    children: /* @__PURE__ */ t(kl, { size: 24 })
                  }
                ) : $.trim() === "" ? /* @__PURE__ */ t(
                  Nn,
                  {
                    presentation: "inline",
                    value: $,
                    onChange: ne,
                    disabled: r === "offline",
                    recording: p,
                    capture: f,
                    transcript: g,
                    supported: v,
                    permissionDenied: N,
                    onRecordingChange: He
                  }
                ) : /* @__PURE__ */ t(
                  Le,
                  {
                    ref: xe,
                    label: m("ask.send"),
                    onPress: fi,
                    disabled: r === "offline",
                    className: "mds-ask-panel-send",
                    children: /* @__PURE__ */ t(hr, { size: 24 })
                  }
                ) })
              ] }) }),
              E && G ? (
                /* §4.2: the decimal keypad under the box — the field's own
                 * press opens it (never by itself); the keys land in the raw
                 * amount and the pad reads it back for its impossible keys. */
                /* @__PURE__ */ t(
                  js,
                  {
                    value: z,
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
        K ? /* @__PURE__ */ t(Le, { label: m("ask.jumpLatest"), onPress: Y, className: "mds-ask-panel-jump", children: /* @__PURE__ */ t(kt, { size: 20 }) }) : null
      ] })
    }
  );
}
const F6 = ["first-open", "conversation", "offline"];
function _6({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", s].filter(Boolean).join(" "),
      "aria-label": `${m("ask.you")} ${e}`,
      "data-ds-check": "ask-user-message",
      ...u,
      children: [
        /* @__PURE__ */ t(ir, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ d("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(Ps, { size: 16 }) }) : null,
          e
        ] }) }),
        n === "error" ? /* @__PURE__ */ d("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: m("ask.notSent") }),
          /* @__PURE__ */ t(Te, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: m("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const O6 = ["sent", "voice", "error"];
function q6({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  actions: s,
  onRetry: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const p = tt();
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      id: l,
      style: u,
      className: ["mds-ask-answer", i].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...c,
      children: [
        n === "loading" ? /* @__PURE__ */ t(Au, {}) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(hn, { size: 16 }) }) }),
          /* @__PURE__ */ t("span", { id: p, className: "mds-ask-answer-body", children: e }),
          n === "error" ? /* @__PURE__ */ d("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-ask-answer-error-text mds-type-caption", children: m("ask.incomplete") }),
            /* @__PURE__ */ t(Te, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: o, children: m("ask.retry") })
          ] }) : null
        ] }),
        n === "idle" && s && s.length ? /* @__PURE__ */ t("div", { className: "mds-ask-actions", role: "group", "aria-label": m("ask.actions"), children: s.map((f, g) => /* @__PURE__ */ t(
          Le,
          {
            label: f.label,
            onPress: f.onPress,
            className: "mds-ask-action",
            children: f.icon
          },
          `${f.label}-${g}`
        )) }) : null,
        n !== "loading" && a && a.length ? /* @__PURE__ */ t("div", { className: "mds-ask-suggestions", role: "group", "aria-label": m("ask.suggestions"), children: a.slice(0, 4).map((f) => {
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
const z6 = ["idle", "loading", "error"], as = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;
function rs(e) {
  return e.split(as).map(
    (a, r) => as.test(a) ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: a }, r) : /* @__PURE__ */ t(Ga, { children: a }, r)
  );
}
function W6({
  label: e,
  value: n,
  direction: a,
  items: r,
  trailing: s,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  const [c, p] = j(!1);
  return r ? /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d(
      "div",
      {
        ref: u,
        id: i,
        style: l,
        className: ["mds-ask-computed", o].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...h,
        children: [
          /* @__PURE__ */ d("div", { className: "mds-ask-computed-row", children: [
            /* @__PURE__ */ d("span", { className: "mds-ask-computed-value mds-number-lg", children: [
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
                "aria-label": m("sr.howCalculated", { label: e }),
                onClick: () => p(!0),
                children: m("ask.howCalculated")
              }
            )
          ] }),
          r.caption ? /* @__PURE__ */ t("p", { className: "mds-ask-computed-context mds-type-caption", children: rs(r.caption) }) : null
        ]
      }
    ),
    c ? /* @__PURE__ */ t(Re, { label: m("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ d("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: rs(r.caption) }),
      /* @__PURE__ */ t(ze, { children: r.rows })
    ] }) }) : null
  ] }) : null;
}
const U6 = ["idle", "source-open"];
function G6({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const { isPressed: h, pressProps: c } = ae({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? m("manage.gonePair", { label: e, gone: m("ask.gone") }) : e,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        h ? "mds-ask-nav-result--pressed" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...c,
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: m("ask.gone") }) : null
      ]
    }
  );
}
const Y6 = ["live", "gone"];
function X6({
  label: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-ask-limit", n].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${m("ask.microPrefix")} ${e}`,
      "data-ds-check": "ask-limit",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ss, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: e })
      ]
    }
  );
}
const K6 = ["permission", "data"];
function Su({
  label: e,
  value: n,
  onPress: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ t(
    Le,
    {
      ref: i,
      id: s,
      style: o,
      label: m("sr.askAbout", { label: e }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ t(hn, { size: 16 })
    }
  );
}
const Q6 = ["idle"], Cu = L("motion.response-max-ms"), Pu = ["saved", "cancelled", "undone", "held", "expired"], Hu = 4, Bu = 5;
function Tu({ state: e }) {
  return /* @__PURE__ */ t("span", { className: e === "saved" ? "mds-ask-draft-mark mds-ask-draft-mark--done" : "mds-ask-draft-mark", "aria-hidden": "true", children: e === "cancelled" ? /* @__PURE__ */ t(Gt, { size: 24 }) : e === "undone" ? /* @__PURE__ */ t(tr, { size: 24 }) : e === "held" ? /* @__PURE__ */ t(ea, { size: 20 }) : e === "expired" ? /* @__PURE__ */ t(Qa, { size: 20 }) : /* @__PURE__ */ t(Hs, { size: 24 }) });
}
function J6({
  title: e,
  icon: n,
  value: a,
  direction: r,
  rows: s,
  items: o,
  state: i = "pending",
  irreversible: l = !1,
  actionLabel: u,
  note: h,
  onChange: c,
  onPress: p,
  onEdit: f,
  onCancel: g,
  onUndo: x,
  className: v,
  id: N,
  style: y,
  ref: b,
  ...k
}) {
  const [w, A] = j(!1), H = B(0), S = B(a), [M, P] = j(0);
  Q(() => {
    S.current !== a && (S.current = a, P((pe) => pe + 1));
  }, [a]);
  const C = Pu.includes(i), T = o ?? s ?? [], R = (s ?? []).find((pe) => pe.state === "missing"), Z = (o ?? []).find((pe) => pe.state === "missing"), I = !!(R ?? Z), $ = (o ?? []).some((pe) => pe.state === "saved"), D = (o ?? []).some((pe) => pe.state === "failed"), z = i === "sending", V = !!(o && $ && D);
  let E;
  i === "sending" ? E = m("askDraft.saving") : i === "editing" ? E = m("askDraft.done") : i === "unknown" ? E = m("askDraft.verify") : V ? E = m("askDraft.retryRest") : i === "failed" ? E = m("ask.retry") : I ? E = m("askDraft.completeMissing") : o ? E = m("askDraft.confirmAll").replace("{count}", String(o.length)) : l ? E = u ?? m("askDraft.confirm") : E = m("askDraft.confirm");
  const G = () => {
    if (z) return;
    const pe = Date.now();
    if (!(pe - H.current < Cu)) {
      if (H.current = pe, I) {
        (R ?? Z)?.onPress?.();
        return;
      }
      if (l && i !== "saved") {
        A(!0);
        return;
      }
      p?.();
    }
  }, O = (() => {
    if (V)
      return { tone: "problem", label: m("askDraft.badgeUnsaved") };
    if (l && i === "pending")
      return { tone: "waiting", label: m("askDraft.badgeNotDone") };
    switch (i) {
      case "pending":
      case "sending":
      case "offline":
        return I ? { tone: "waiting", label: m("askDraft.badgeMissing") } : { tone: "waiting", label: m("askDraft.badgeUnsaved") };
      case "editing":
        return { tone: "info", label: m("askDraft.badgeEditing") };
      case "failed":
        return { tone: "problem", label: m("askDraft.badgeUnsaved") };
      case "unknown":
        return { tone: "waiting", label: m("askDraft.badgeUnknown") };
      case "saved":
      case "cancelled":
      case "undone":
      case "held":
      case "expired":
        return;
    }
  })(), J = (() => {
    if (h !== void 0)
      return i === "saved" ? `${m("askDraft.receiptSaved")} · ${h}` : h;
    switch (i) {
      case "saved":
        return m("askDraft.receiptSaved");
      case "cancelled":
        return m("askDraft.receiptCancelled");
      case "undone":
        return m("askDraft.receiptUndone");
      case "held":
        return m("askDraft.receiptHeld");
      case "expired":
        return m("askDraft.receiptExpired");
      default:
        return "";
    }
  })(), se = M > 0 ? "mds-ask-draft-value--flash" : "", be = () => a === void 0 ? null : typeof a == "number" ? i === "editing" ? /* @__PURE__ */ t("div", { className: "mds-ask-draft-value-field", children: /* @__PURE__ */ t(
    $s,
    {
      label: e,
      value: String(a),
      onChange: c,
      disabled: z
    }
  ) }) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--amount", se].filter(Boolean).join(" "), children: /* @__PURE__ */ t(Me, { value: a, size: "hero", direction: r, muted: i === "cancelled" || i === "undone" || i === "expired" }) }, M) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section", se].filter(Boolean).join(" "), children: a }, M), ue = [];
  let X = 0, he = 0;
  for (const pe of T) {
    const q = pe.state === "missing" || pe.state === "uncertain";
    q || X < (o ? Bu : Hu) ? (ue.push(pe), q || (X += 1)) : he += 1;
  }
  const ye = m(o ? "askDraft.allThings" : "askDraft.allDetails").replace("{count}", String(he)), Ae = [
    "mds-ask-draft-card",
    `mds-ask-draft-card--${i}`,
    l ? "mds-ask-draft-card--irreversible" : "",
    C ? "mds-ask-draft-card--receipt" : "",
    v
  ].filter(Boolean).join(" ");
  if (C) {
    const pe = i === "saved" ? x ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: x, disabled: z, children: m("askDraft.undo") }) : null : i === "held" ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), p?.();
    }, children: m("askDraft.open") }) : i === "expired" ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: () => {
      H.current = Date.now(), p?.();
    }, children: m("askDraft.prepare") }) : null;
    return /* @__PURE__ */ t(
      "section",
      {
        ref: b,
        id: N,
        style: y,
        className: Ae,
        "data-ds-check": "ask-draft-card",
        ...k,
        children: /* @__PURE__ */ d("div", { className: "mds-ask-draft-receipt", children: [
          /* @__PURE__ */ d("button", { type: "button", className: "mds-ask-draft-receipt-body", onClick: () => {
            H.current = Date.now(), p?.();
          }, children: [
            /* @__PURE__ */ t(Tu, { state: i }),
            /* @__PURE__ */ d("span", { className: "mds-ask-draft-receipt-words", children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-title mds-type-body-strong", children: e }),
              a !== void 0 ? typeof a == "number" ? (
                /* §2.6 (القرار 85): الإيصال يأخذ لونه — والمطفأة الرمادية
                 * للإيصالات الميتة وحدها (أُلغي/تراجعت/قديم — §5.3). */
                /* @__PURE__ */ t(
                  Me,
                  {
                    value: a,
                    size: "md",
                    direction: r,
                    muted: i === "cancelled" || i === "undone" || i === "expired"
                  }
                )
              ) : /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-value mds-type-body-strong", children: a }) : null,
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-note mds-type-caption", children: J })
            ] })
          ] }),
          pe
        ] })
      }
    );
  }
  const $e = (pe) => pe.map((q, ke) => {
    const de = o !== void 0, le = q.state === "missing", F = q.state === "uncertain", te = q.state, me = [
      "mds-ask-draft-row",
      de ? "mds-ask-draft-row--item" : "",
      le ? "mds-ask-draft-row--missing" : "",
      F ? "mds-ask-draft-row--uncertain" : "",
      te === "saved" ? "mds-ask-draft-row--saved" : "",
      te === "failed" ? "mds-ask-draft-row--failed" : ""
    ].filter(Boolean).join(" "), W = /* @__PURE__ */ d(ee, { children: [
      de && q.icon ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-icon", "aria-hidden": "true", children: q.icon }) : null,
      /* @__PURE__ */ d("span", { className: "mds-ask-draft-row-words", children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: q.label }),
        de && q.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-caption mds-type-caption", children: q.caption }) : null,
        F && q.value ? /* @__PURE__ */ d("span", { className: "mds-ask-draft-row-uncertain-note", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: q.value }),
          /* @__PURE__ */ d("span", { className: "mds-ask-draft-confirm-note mds-type-caption", children: [
            m("askDraft.confirmIt"),
            /* @__PURE__ */ t(dt, { size: 16 })
          ] })
        ] }) : null
      ] }),
      le ? /* @__PURE__ */ d("span", { className: "mds-ask-draft-row-missing-note mds-type-body-strong", children: [
        m("askDraft.choose"),
        /* @__PURE__ */ t(dt, { size: 16 })
      ] }) : te === "saved" ? /* @__PURE__ */ d("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption", children: [
        /* @__PURE__ */ t(Ka, { size: 14 }),
        m("askDraft.badgeSaved")
      ] }) : te === "failed" ? /* @__PURE__ */ d("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption", children: [
        /* @__PURE__ */ t(un, { size: 14 }),
        m("askDraft.badgeUnsaved")
      ] }) : !F && q.value ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: q.value }) : null
    ] });
    return !z && (q.onPress !== void 0 || le) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: me,
        onClick: () => q.onPress?.(),
        disabled: z,
        children: W
      },
      `${q.label}-${ke}`
    ) : /* @__PURE__ */ t("div", { className: me, role: "row", children: W }, `${q.label}-${ke}`);
  });
  return /* @__PURE__ */ d(
    "section",
    {
      ref: b,
      id: N,
      style: y,
      className: Ae,
      "data-ds-check": "ask-draft-card",
      "aria-busy": i === "sending" || void 0,
      ...k,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-ask-draft-body", "data-ds-presence": "entering", children: [
          /* @__PURE__ */ d("header", { className: "mds-ask-draft-header", children: [
            n ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-header-icon", "aria-hidden": "true", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-ask-draft-title mds-type-label-strong", children: e }),
            O ? /* @__PURE__ */ t(Ze, { tone: O.tone, label: O.label }) : null
          ] }),
          be(),
          l ? /* @__PURE__ */ d("p", { className: "mds-ask-draft-warning mds-type-body", children: [
            /* @__PURE__ */ t(Jn, { size: 24 }),
            m("askDraft.warningIrreversible")
          ] }) : null,
          i === "failed" ? /* @__PURE__ */ d("p", { className: "mds-ask-draft-problem mds-type-body", children: [
            /* @__PURE__ */ t(un, { size: 14 }),
            m("askDraft.failedLine")
          ] }) : null,
          i === "unknown" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: m("askDraft.unknownLine") }) : null,
          i === "offline" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: m("askDraft.offlineLine") }) : null,
          T.length ? /* @__PURE__ */ d("div", { className: "mds-ask-draft-rows", children: [
            $e(ue),
            he > 0 ? /* @__PURE__ */ d("button", { type: "button", className: "mds-ask-draft-row mds-ask-draft-row--all", onClick: () => p?.(), disabled: z, children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: ye }),
              /* @__PURE__ */ t(dt, { size: 16 })
            ] }) : null
          ] }) : null,
          /* @__PURE__ */ d("div", { className: "mds-ask-draft-actions", children: [
            /* @__PURE__ */ t(
              Te,
              {
                variant: l ? "danger" : "primary",
                size: "md",
                onPress: G,
                loading: i === "sending",
                disabled: i === "offline" || z,
                className: "mds-ask-draft-primary",
                children: E
              }
            ),
            i === "editing" ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: g, className: "mds-ask-draft-back", children: m("askDraft.undoEdit") }) : i !== "sending" && i !== "unknown" ? /* @__PURE__ */ d("div", { className: "mds-ask-draft-secondaries", children: [
              !l && f ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: f, disabled: i === "offline", children: m("askDraft.edit") }) : null,
              g ? /* @__PURE__ */ t(Te, { variant: "text", size: "sm", onPress: g, disabled: i === "offline", children: m(l ? "askDraft.back" : "askDraft.cancel") }) : null
            ] }) : null
          ] })
        ] }, i === "editing" ? "editing" : "view"),
        l && w ? /* @__PURE__ */ t(
          sa,
          {
            label: u ?? m("askDraft.confirm"),
            caption: m("askDraft.warningIrreversible"),
            value: u ?? m("askDraft.confirm"),
            onPress: () => {
              A(!1), p?.();
            },
            onDismiss: () => A(!1)
          }
        ) : null
      ]
    }
  );
}
const eg = [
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
], Zu = 16, Lu = 2, $u = 5;
function ju(e) {
  return e.slice(0, $u).map((n) => typeof n == "string" ? { label: n } : n);
}
function tg({
  options: e,
  onPress: n,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = ju(e), [u, h] = j(null), c = l.every((g) => !g.caption && g.label.length <= Zu), p = (g, x) => {
    u === null && (h(g), n(x));
  }, f = [
    "mds-ask-replies",
    c ? "mds-ask-replies--short" : "mds-ask-replies--long",
    u !== null ? "mds-ask-replies--chosen" : "",
    a
  ].filter(Boolean).join(" ");
  return l.length < Lu ? null : /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: f,
      role: "group",
      "aria-label": m("askReplies.group"),
      "data-ds-check": "ask-replies",
      ...i,
      children: l.map((g, x) => {
        const v = u === x, y = [
          "mds-ask-reply",
          v ? "mds-ask-reply--picked" : "",
          u !== null && !v ? "mds-ask-reply--gone" : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: y,
            onClick: () => p(x, g.label),
            disabled: u !== null,
            children: /* @__PURE__ */ d("span", { className: "mds-ask-reply-words", children: [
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
const ng = ["short", "long", "pressed"];
function ag({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: o,
  id: i,
  style: l,
  ref: u,
  ...h
}) {
  return /* @__PURE__ */ d(
    ze,
    {
      ref: u,
      id: i,
      style: l,
      className: ["mds-chart-card", o].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? ge({ text: e }) : e }),
          r ? /* @__PURE__ */ t(Su, { label: s ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(oe, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: m("chart.empty") }) : n })
      ]
    }
  );
}
const rg = ["idle", "loading", "empty"];
function ss(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function sg({
  items: e,
  latest: n,
  hidden: a = !1,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = B(null), [h, c] = j(null), [p, f] = j("all"), g = B(() => {
  }), x = e.map((M) => M.value), v = Math.min(0, ...x), N = Math.max(0, ...x), y = Math.max(N - v, 1), b = v < 0 ? `${(N - 0) / y * 100}%` : "100%", k = v < 0, w = typeof n == "number" && n >= 0 && n < e.length ? n : e.length - 1, A = e.some((M) => M.incomplete);
  Se(() => {
    const M = u.current;
    if (!M || e.length < 2 || M.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const R = u.current;
      if (!R) return;
      const I = R.querySelectorAll(".mds-chart-bars-label")[0], $ = I?.querySelector(".mds-chart-bars-label-text");
      if (!I || !$) return;
      const D = I.parentElement;
      D && f($.scrollWidth > D.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const T = new MutationObserver(C);
    return T.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => T.disconnect();
  }, [e]);
  const H = (M) => {
    g.current();
    const P = u.current;
    if (!P) return;
    const C = P.getBoundingClientRect(), T = (M - C.left) / C.width, R = Math.min(e.length - 1, Math.max(0, Math.floor(T * e.length)));
    c(R);
  }, S = e.map(
    (M) => [M.label, a ? "" : String(M.value), M.incomplete ? m("chart.incompleteSr") : ""].filter(Boolean).join(m("sr.listSeparator"))
  ).join(m("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: ["mds-chart-bars", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": S,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            ref: u,
            className: "mds-chart-bars-plot",
            onPointerDown: (M) => {
              M.currentTarget.setPointerCapture?.(M.pointerId), H(M.clientX);
            },
            onPointerMove: (M) => {
              h !== null && H(M.clientX);
            },
            onPointerUp: () => c(null),
            onPointerCancel: () => c(null),
            children: [
              k ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-area", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: b } }) }) : null,
              e.map((M, P) => /* @__PURE__ */ d("span", { className: "mds-chart-bars-slot", "data-ds-scrub": h === P || void 0, children: [
                M.value < 0 ? (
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
                        P === w ? "mds-chart-bars-bar--latest-negative" : "",
                        M.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        h === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: ss(M.value, v, N), insetBlockStart: b }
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
                        P === w ? k ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        M.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        h === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: ss(M.value, v, N),
                        insetBlockEnd: k ? `calc(100% - ${b})` : "0%"
                      }
                    }
                  ) })
                ),
                h === P && !a ? /* @__PURE__ */ d("span", { className: "mds-chart-bars-badge", children: [
                  M.shortLabel ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge-label", children: M.label }) : null,
                  /* @__PURE__ */ t(Me, { value: Math.abs(M.value), direction: M.value < 0 ? "loss" : "in", size: "md" })
                ] }) : null,
                M.value < 0 && !a && e.length <= 6 ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value",
                    style: { insetBlockEnd: `calc(100% - ${b} + var(--mds-space-4))` },
                    children: /* @__PURE__ */ t(Me, { value: Math.abs(M.value), direction: "loss", size: "md" })
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: p === "ends" && P !== 0 && P !== w ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: ge({ text: M.shortLabel ?? M.label }) }) })
              ] }, M.label))
            ]
          }
        ),
        A ? /* @__PURE__ */ d("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: m("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const ig = ["positive", "negative", "incomplete"], Ru = 5;
function og({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: o,
  ref: i,
  ...l
}) {
  const u = e.slice(0, Ru), h = e.length - u.length, c = Math.max(...e.map((f) => f.value), 1), p = e.map((f) => [f.label, n ? "" : String(f.value)].filter(Boolean).join(m("sr.listSeparator"))).join(m("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: s,
      style: o,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": p,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        u.map((f, g) => /* @__PURE__ */ d("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ d("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: ge({ text: f.label }) }),
            n ? null : /* @__PURE__ */ t("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ t(Me, { value: f.value, direction: f.direction }) })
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
        h > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: m("chart.all") }) : null
      ]
    }
  );
}
const lg = ["plain", "captions"], Jt = 320, Ln = 160, Oa = Ee.size["dot-signal"] / 2, Eu = Ee.border["signal-line"], _t = Oa + Eu;
function dg({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = B(null), [u, h] = j(null);
  if (e.length < 12) return null;
  const c = e.map((S) => S.value), p = e.length, f = Math.min(...c), g = Math.max(...c), x = Math.max(g - f, 1), v = (S) => Jt - _t - S / (p - 1) * (Jt - 2 * _t), N = (S) => _t + (1 - (S - f) / x) * (Ln - 2 * _t), y = e.map((S, M) => `${v(M).toFixed(2)},${N(S.value).toFixed(2)}`).join(" "), b = `M ${v(p - 1).toFixed(2)},${(Ln - _t).toFixed(2)} L ${e.map((S, M) => `${v(M).toFixed(2)},${N(S.value).toFixed(2)}`).join(" L ")} L ${v(0).toFixed(2)},${(Ln - _t).toFixed(2)} Z`, k = Math.round((p - 1) / 2), w = (p > 7 ? [p - 1, k, 0] : [p - 1, p - 1 - Math.round((p - 1) / 3), p - 1 - Math.round(2 * (p - 1) / 3), 0]).filter((S) => S >= 0 && S < p).filter((S, M, P) => P.indexOf(S) === M), A = (S) => {
    const M = l.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), C = 1 - (S - P.left) / P.width, T = Math.min(p - 1, Math.max(0, Math.round(C * (p - 1))));
    h(T);
  }, H = [e[p - 1].label, String(e[p - 1].value), "…", e[0].label, String(e[0].value)].join(m("manage.arrowSr"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": H,
      "data-ds-check": "chart-line",
      ...i,
      children: /* @__PURE__ */ d(
        "div",
        {
          ref: l,
          className: "mds-chart-line-plot",
          onPointerDown: (S) => {
            S.currentTarget.setPointerCapture?.(S.pointerId), A(S.clientX);
          },
          onPointerMove: (S) => {
            u !== null && A(S.clientX);
          },
          onPointerUp: () => h(null),
          onPointerCancel: () => h(null),
          children: [
            /* @__PURE__ */ d("svg", { viewBox: `0 0 ${Jt} ${Ln}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: b }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: v(p - 1), cy: N(c[p - 1]), r: Oa }),
              u !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: v(u), cy: N(c[u]), r: Oa }) : null
            ] }),
            u !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${v(u) / Jt * 100}%` }, children: /* @__PURE__ */ t(Me, { value: c[u], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: w.map((S) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  S === 0 ? "mds-chart-line-label--start" : "",
                  S === p - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: S === 0 ? { insetInlineStart: "0" } : S === p - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${v(S) / Jt * 100}%` },
                children: ge({ text: e[S].label })
              },
              S
            )) })
          ]
        }
      )
    }
  );
}
const cg = ["year", "scrub"], Vu = 4;
function mg({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = e.slice(0, Vu), u = Math.max(l.reduce((c, p) => c + p.value, 0), 1), h = l.map((c) => `${c.label} ${c.percent}%`).join(m("manage.arrowSr"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-stacked",
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: l.map((c, p) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${p + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(c.value / u * 100).toFixed(2)}%` }
          },
          c.label
        )) }),
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-legend", children: l.map((c) => /* @__PURE__ */ d("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${l.indexOf(c) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: ge({ text: c.label }) }),
          n ? null : /* @__PURE__ */ d("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ t(Me, { value: c.value }),
            " · ",
            c.percent,
            "%"
          ] })
        ] }, c.label)) })
      ]
    }
  );
}
const ug = ["idle", "hidden"];
function hg({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  const l = B(null), [u, h] = j(null), c = e.flatMap((v) => [v.value, v.previous]), p = Math.max(...c, 1), f = e.length - 1, g = (v) => {
    const N = l.current;
    if (!N) return;
    const y = N.getBoundingClientRect(), b = (v - y.left) / y.width, k = Math.min(e.length - 1, Math.max(0, Math.floor(b * e.length)));
    h(k);
  }, x = e.map((v) => m("manage.compareSlot", {
    label: v.label,
    current: m("chart.thisWeek"),
    value: String(v.value),
    previous: m("chart.lastWeek"),
    prev: String(v.previous)
  })).join(m("manage.arrowSr"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": x,
      "data-ds-check": "chart-compare",
      ...i,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: m("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: m("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: l,
            className: "mds-chart-compare-plot",
            onPointerDown: (v) => {
              v.currentTarget.setPointerCapture?.(v.pointerId), g(v.clientX);
            },
            onPointerMove: (v) => {
              u !== null && g(v.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: e.map((v, N) => /* @__PURE__ */ d("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ d("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      N === f ? "mds-chart-compare-bar--latest" : "",
                      u === N ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(v.value / p).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(v.previous / p).toFixed(3)})` }
                  }
                )
              ] }),
              u === N && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(Me, { value: v.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: v.label }) })
            ] }, v.label))
          }
        )
      ]
    }
  );
}
const pg = ["idle", "scrub"], oa = m("sr.hidden_amount"), la = m("sr.unknownAmount");
function Nt({
  text: e,
  unit: n,
  missing: a,
  hidden: r,
  hiddenLabel: s,
  missingLabel: o,
  smallFils: i = !1,
  shortMask: l = !1
}) {
  if (a)
    return /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "—" }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: o })
    ] });
  const u = n ? /* @__PURE__ */ t("span", { className: "mds-chart-kit-unit", children: ` ${n}` }) : null;
  if (r)
    return /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ d("span", { "aria-hidden": "true", children: [
        l ? "••" : "••••",
        u
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: s })
    ] });
  const h = i ? e.lastIndexOf(".") : -1;
  return /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d("bdi", { dir: "ltr", children: [
      h < 0 ? e : e.slice(0, h),
      h < 0 ? null : /* @__PURE__ */ t("span", { className: "mds-chart-kit-fils", children: e.slice(h) })
    ] }),
    u
  ] });
}
function dr(e) {
  const [n, a] = j({ seen: !1, onScreen: !1 });
  return Q(() => {
    const r = e.current;
    if (!r) return;
    if (typeof IntersectionObserver > "u") {
      const o = setTimeout(() => a({ seen: !0, onScreen: !0 }), 0);
      return () => clearTimeout(o);
    }
    const s = new IntersectionObserver(
      (o) => {
        const i = o[o.length - 1]?.isIntersecting ?? !1;
        a((l) => ({ seen: l.seen || i, onScreen: i }));
      },
      { threshold: 0.2 }
    );
    return s.observe(r), () => s.disconnect();
  }, [e]), n;
}
function gt(...e) {
  return e.filter(Boolean).join(" ");
}
function is({ side: e }) {
  return /* @__PURE__ */ t("svg", { className: "mds-chart-balance-arrow", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: e === "right" ? /* @__PURE__ */ t("path", { d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" }) : /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" }) });
}
const Iu = 92, en = Math.PI * Iu, Aa = 22, os = 0.1;
function Du(e, n) {
  if (e <= 0 && n <= 0) return { income: 0, expense: 0 };
  if (n <= 0) return { income: en, expense: 0 };
  if (e <= 0) return { income: 0, expense: en };
  const a = n / (e + n), r = Math.min(en - Aa - os, Math.max(os, a * en - Aa / 2));
  return { income: en - r - Aa, expense: r };
}
const ls = (e) => e.length <= 9 ? 1 : e.length <= 10 ? 2 : 3, ds = (e, n) => ({
  strokeDasharray: `${e.toFixed(1)} 999`,
  opacity: e > 0 ? 1 : 0,
  ...n ? { stroke: n } : null
});
function fg({
  title: e,
  caption: n,
  income: a,
  expense: r,
  center: s,
  emptyText: o,
  hiddenCenterLabel: i,
  hidden: l = !1,
  hiddenLabel: u = oa,
  missingLabel: h = la,
  previous: c,
  next: p,
  className: f,
  ref: g,
  ...x
}) {
  const v = tt(), N = a.value === null || r.value === null, y = !N && a.value === 0 && r.value === 0, b = l || N ? { income: 0, expense: 0 } : Du(a.value ?? 0, r.value ?? 0), k = { hidden: l, hiddenLabel: u, missingLabel: h, smallFils: !0 }, w = (A, H) => /* @__PURE__ */ d("div", { className: "mds-chart-balance-side", children: [
    /* @__PURE__ */ d("dt", { className: "mds-chart-balance-name", children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: `mds-chart-balance-swatch mds-chart-balance-swatch--${A}`,
          style: H.color ? { backgroundColor: H.color } : void 0,
          "aria-hidden": "true"
        }
      ),
      H.name
    ] }),
    /* @__PURE__ */ t(
      "dd",
      {
        className: `mds-chart-kit-number mds-chart-balance-amount mds-chart-balance-amount--step-${l ? 1 : ls(H.text)}`,
        children: /* @__PURE__ */ t(Nt, { text: H.text, unit: H.unit, missing: H.value === null, ...k })
      }
    )
  ] });
  return /* @__PURE__ */ d(
    "section",
    {
      ...x,
      ref: g,
      className: gt("mds-chart-kit-card", "mds-chart-balance", l && "mds-chart-balance--hidden", f),
      "aria-labelledby": v,
      children: [
        /* @__PURE__ */ d("header", { className: "mds-chart-balance-header", children: [
          /* @__PURE__ */ d("div", { children: [
            /* @__PURE__ */ t("h2", { id: v, className: "mds-chart-balance-title", children: e }),
            n ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-caption", children: n }) : null
          ] }),
          c || p ? /* @__PURE__ */ d("div", { className: "mds-chart-balance-steps", children: [
            c ? /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-chart-balance-step",
                "aria-label": c.label,
                disabled: c.disabled,
                onClick: c.onPress,
                children: /* @__PURE__ */ t(is, { side: "right" })
              }
            ) : null,
            p ? /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-chart-balance-step",
                "aria-label": p.label,
                disabled: p.disabled,
                onClick: p.onPress,
                children: /* @__PURE__ */ t(is, { side: "left" })
              }
            ) : null
          ] }) : null
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-chart-balance-scale", children: [
          /* @__PURE__ */ d("svg", { className: "mds-chart-balance-art", viewBox: "0 0 220 126", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ t("path", { className: "mds-chart-balance-track", d: "M18 112a92 92 0 0 1 184 0" }),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--expense",
                d: "M18 112a92 92 0 0 1 184 0",
                style: ds(b.expense, r.color)
              }
            ),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--income",
                d: "M202 112a92 92 0 0 0 -184 0",
                style: ds(b.income, a.color)
              }
            ),
            /* @__PURE__ */ t("rect", { className: "mds-chart-balance-half", x: "109", y: "0", width: "2", height: "6", rx: "1" })
          ] }),
          /* @__PURE__ */ t("div", { className: gt("mds-chart-balance-center", y && !l && "mds-chart-balance-center--empty"), "aria-live": "polite", children: y && !l ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: o }) : /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: l ? i : s.label }),
            /* @__PURE__ */ t(
              "p",
              {
                className: `mds-chart-kit-number mds-chart-balance-difference mds-chart-balance-difference--step-${l ? 1 : ls(s.text ?? "")}`,
                style: s.color && !l ? { color: s.color } : void 0,
                children: /* @__PURE__ */ t(
                  Nt,
                  {
                    text: s.text ?? "",
                    unit: s.unit,
                    missing: !l && (N || s.text === null),
                    ...k
                  }
                )
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ d("dl", { className: "mds-chart-balance-sides", children: [
          w("income", a),
          w("expense", r)
        ] })
      ]
    }
  );
}
const Fu = 0.1, _u = 0.34;
function Ou(e, n) {
  return e === null || !(e > 0) || n <= 0 ? 0 : Math.max(Fu, e / n);
}
function cs(e, n) {
  return 1 + n.filter((a) => e >= a).length;
}
function gg({
  title: e,
  center: n,
  items: a,
  hidden: r = !1,
  hiddenLabel: s = oa,
  missingLabel: o = la,
  className: i,
  ref: l,
  ...u
}) {
  const h = tt(), c = B(null), { seen: p } = dr(c), f = Math.max(0, ...a.map((y) => y.value ?? 0)), g = Math.max(0, ...a.map((y) => Math.abs(y.value ?? 0))), x = r ? 1 : cs(g, [1e3, 1e4, 1e6]), v = r ? 1 : cs(Math.abs(n.value ?? 0), [1e4, 1e5, 1e6]), N = { hidden: r, hiddenLabel: s, missingLabel: o };
  return /* @__PURE__ */ d(
    "section",
    {
      ...u,
      ref: l,
      className: gt("mds-chart-kit-card", "mds-chart-quad", !p && "mds-chart-kit-waiting", i),
      "aria-labelledby": h,
      children: [
        /* @__PURE__ */ t("h2", { id: h, className: "mds-chart-kit-title", children: e }),
        /* @__PURE__ */ d("ul", { ref: c, role: "list", className: `mds-chart-quad-grid mds-chart-quad-grid--step-${x}`, children: [
          /* @__PURE__ */ d("li", { className: `mds-chart-quad-center mds-chart-quad-center--step-${v}`, children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-quad-center-label", children: n.label }),
            /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-quad-center-number", children: /* @__PURE__ */ t(Nt, { text: n.text, unit: n.unit, missing: n.value === null, ...N }) })
          ] }),
          a.map((y, b) => {
            const k = r && y.value !== null ? _u : Ou(y.value, f), w = {
              "--mds-chart-quad-size": k.toFixed(3),
              "--mds-chart-quad-color": y.color
            }, A = /* @__PURE__ */ d(ee, { children: [
              /* @__PURE__ */ t("span", { className: "mds-chart-quad-name", children: y.name }),
              /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-quad-number", children: /* @__PURE__ */ t(Nt, { text: y.text, unit: y.unit, missing: y.value === null, ...N }) })
            ] });
            return /* @__PURE__ */ d("li", { className: `mds-chart-quad-cell mds-chart-quad-cell--${b + 1}`, style: w, children: [
              k > 0 ? /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ t("span", { className: "mds-chart-quad-bar", "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: "mds-chart-quad-text mds-chart-quad-halo", "aria-hidden": "true", children: A })
              ] }) : /* @__PURE__ */ t("span", { className: "mds-chart-quad-bar mds-chart-quad-bar--none", "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "mds-chart-quad-text", children: A })
            ] }, y.id);
          })
        ] })
      ]
    }
  );
}
function qu({ direction: e }) {
  return /* @__PURE__ */ t("svg", { className: "mds-chart-ring-arrow", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: e === "up" ? /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" }) : /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" }) });
}
const yt = 98, tn = 94, nn = 72, ms = 3, zu = 0.03, Wu = Math.PI * 2, $n = (e, n) => `${(yt + e * Math.sin(n)).toFixed(2)} ${(yt - e * Math.cos(n)).toFixed(2)}`;
function Uu(e, n) {
  const a = ms / tn, r = ms / nn, s = n - e > Math.PI ? 1 : 0;
  return [
    `M${$n(tn, e + a)}`,
    `A${tn} ${tn} 0 ${s} 1 ${$n(tn, n - a)}`,
    `L${$n(nn, n - r)}`,
    `A${nn} ${nn} 0 ${s} 0 ${$n(nn, e + r)}Z`
  ].join("");
}
function Gu(e) {
  const n = e.filter((i) => i.value !== null && i.value > 0), a = n.reduce((i, l) => i + (l.value ?? 0), 0), r = n.map((i) => Math.max(zu, (i.value ?? 0) / a)), s = r.reduce((i, l) => i + l, 0);
  let o = 0;
  return n.map((i, l) => {
    const u = o;
    return o += (r[l] ?? 0) / s * Wu, { id: i.id, color: i.color, path: Uu(u, o), whole: n.length === 1 };
  });
}
const Yu = (e) => e.length <= 6 ? 1 : e.length <= 8 ? 2 : 3;
function bg({
  title: e,
  center: n,
  items: a,
  hidden: r = !1,
  defaultSelectedId: s,
  onSelectItem: o,
  hiddenLabel: i = oa,
  missingLabel: l = la,
  className: u,
  ref: h,
  ...c
}) {
  const p = tt(), f = B(null), { seen: g } = dr(f), [x, v] = j(s ?? null), N = a.find((w) => w.id === x) ?? null, y = r ? [] : Gu(a), b = { hidden: r, hiddenLabel: i, missingLabel: l }, k = (w) => {
    const A = N?.id === w ? null : w;
    v(A), o?.(A);
  };
  return /* @__PURE__ */ d(
    "section",
    {
      ...c,
      ref: h,
      className: gt("mds-chart-kit-card", "mds-chart-ring", !g && "mds-chart-kit-waiting", u),
      "aria-labelledby": `${p}-title`,
      children: [
        /* @__PURE__ */ t("h2", { id: `${p}-title`, className: "mds-chart-kit-title", children: e }),
        /* @__PURE__ */ d("div", { ref: f, className: "mds-chart-ring-figure", children: [
          /* @__PURE__ */ t("svg", { className: "mds-chart-ring-art", viewBox: "0 0 196 196", "aria-hidden": "true", focusable: "false", children: y.length === 0 ? /* @__PURE__ */ t("circle", { className: "mds-chart-ring-empty", cx: yt, cy: yt, r: "83" }) : /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t("mask", { id: `${p}-sweep`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "196", height: "196", children: /* @__PURE__ */ t("circle", { className: "mds-chart-ring-sweep", cx: yt, cy: yt, r: "83", transform: "rotate(-90 98 98)" }) }),
            /* @__PURE__ */ t("g", { mask: `url(#${p}-sweep)`, children: y.map((w) => {
              const A = gt(
                "mds-chart-ring-slice",
                N && N.id !== w.id && "mds-chart-ring-slice--faded"
              );
              return w.whole ? /* @__PURE__ */ t(
                "circle",
                {
                  className: gt(A, "mds-chart-ring-slice--whole"),
                  cx: yt,
                  cy: yt,
                  r: "83",
                  style: { stroke: w.color }
                },
                w.id
              ) : /* @__PURE__ */ t("path", { className: A, d: w.path, style: { fill: w.color, stroke: w.color } }, w.id);
            }) })
          ] }) }),
          /* @__PURE__ */ d("p", { className: "mds-chart-ring-center", "aria-live": "polite", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: `mds-chart-kit-number mds-chart-ring-total mds-chart-ring-total--step-${r || N ? 1 : Yu(n.text)}`,
                children: N ? /* @__PURE__ */ t(Nt, { text: N.shareText, missing: N.value === null, shortMask: !0, ...b }) : /* @__PURE__ */ t(Nt, { text: n.text, unit: n.unit, missing: n.value === null, ...b })
              }
            ),
            /* @__PURE__ */ t("span", { className: "mds-chart-ring-label", children: N ? N.name : n.label })
          ] })
        ] }),
        /* @__PURE__ */ t("ul", { className: "mds-chart-ring-rows", role: "list", children: a.map((w) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-chart-ring-row",
            "aria-pressed": N?.id === w.id,
            onClick: () => k(w.id),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-chart-ring-swatch", style: { backgroundColor: w.color }, "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "mds-chart-ring-name", children: w.name }),
              w.change && !r && w.value !== null ? /* @__PURE__ */ d("span", { className: `mds-chart-ring-change mds-chart-ring-change--${w.change.tone ?? "bad"}`, children: [
                /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: w.change.label }),
                /* @__PURE__ */ t(qu, { direction: w.change.direction }),
                /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-chart-kit-number", "aria-hidden": "true", children: w.change.text })
              ] }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-kit-number mds-chart-ring-amount", children: /* @__PURE__ */ t(Nt, { text: w.text, unit: w.unit, missing: w.value === null, ...b }) })
            ]
          }
        ) }, w.id)) })
      ]
    }
  );
}
const Xu = `M0 4${"q25 -7 50 0q25 7 50 0".repeat(4)}V8H0Z`, Ku = (e) => e.replace(/\d[\d,.]*/g, "••••");
function kg({
  title: e,
  items: n,
  hidden: a = !1,
  defaultSelectedId: r,
  onSelectItem: s,
  hiddenLabel: o = oa,
  missingLabel: i = la,
  className: l,
  ref: u,
  ...h
}) {
  const c = tt(), p = B(null), { seen: f, onScreen: g } = dr(p), [x, v] = j(r ?? null), N = (y) => {
    const b = x === y ? null : y;
    v(b), s?.(b);
  };
  return /* @__PURE__ */ d(
    "section",
    {
      ...h,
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
        /* @__PURE__ */ t("ul", { ref: p, className: "mds-chart-tanks-list", role: "list", children: n.map((y) => {
          const b = y.hidden ?? a, k = x === y.id && !!y.detail, w = b ? 0 : Math.min(100, Math.max(0, y.value ?? 0)), A = { "--mds-chart-tanks-level": `${w}%` };
          return y.color && (A["--mds-chart-tanks-color"] = y.color), y.edgeColor && (A["--mds-chart-tanks-edge"] = y.edgeColor), /* @__PURE__ */ d("li", { className: "mds-chart-tanks-item", style: A, children: [
            /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: "mds-chart-tanks-button",
                "aria-expanded": y.detail ? k : void 0,
                onClick: () => N(y.id),
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-chart-tanks-box", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-tanks-face", children: w > 0 ? /* @__PURE__ */ t("span", { className: "mds-chart-tanks-liquid", children: /* @__PURE__ */ t("svg", { className: "mds-chart-tanks-wave", viewBox: "0 0 400 8", preserveAspectRatio: "none", children: /* @__PURE__ */ t("path", { d: Xu }) }) }) : null }) }),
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
                          hiddenLabel: o,
                          missingLabel: i,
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
                className: gt("mds-chart-tanks-detail", k && "mds-chart-tanks-detail--open"),
                role: "status",
                children: k ? b ? Ku(y.detail) : y.detail : null
              }
            ) : null
          ] }, y.id);
        }) })
      ]
    }
  );
}
const Qu = "https://www.google.com/maps/search/?api=1&query=", Ju = "https://www.google.com/maps/search/?api=1&query=";
function qa(e) {
  return typeof e == "string" ? { title: e } : e;
}
function Ot(e) {
  return e ? qa(e).title : "";
}
function eh(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${Ju}${n},${a}`;
  }
  return `${Qu}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function th({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: s,
  driver: o = !1,
  fullDayLabel: i,
  className: l,
  id: u,
  style: h,
  ref: c,
  ...p
}) {
  const f = qa(n), g = a ? qa(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: c,
        id: u,
        style: h,
        className: ["mds-route-line", "mds-route-line--fullday", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
        children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-fullday-label mds-type-body", children: i || m("route.fullDay") })
        ]
      }
    );
  if (e === "provinces")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: c,
        id: u,
        style: h,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
        children: /* @__PURE__ */ d("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-from mds-one-line", children: Ot(n) }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ t("span", { className: "mds-route-line-province-to mds-one-line", children: Ot(a) })
        ] })
      }
    );
  if (e === "compact")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: c,
        id: u,
        style: h,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
        children: [
          /* @__PURE__ */ d("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: Ot(n) }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: Ot(a) })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: `${m("route.srFrom")} ${Ot(n)} ${m("route.srTo")} ${Ot(a)}` })
        ]
      }
    );
  const x = s === "problem", v = r === "carrying" || r === "delivered", N = r === "delivered", y = r === "before" ? "mds-route-line-dot--ring-draft" : x ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", b = m("common.comma"), k = [
    `${m("route.srFrom")} ${f.title}${f.address ? `${b} ${f.address}` : ""}`,
    g ? `${m("route.srTo")} ${g.title}${g.address ? `${b} ${g.address}` : ""}` : "",
    m(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(b), w = (A, H) => /* @__PURE__ */ d("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: A.title }),
    A.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: A.address }) : null,
    A.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: A.contactLabel }) : null,
    A.contact && A.phone && A.name ? /* @__PURE__ */ t(uu, { value: A.phone, label: A.name, ...A.contact }) : null,
    o && (A.mapQuery || A.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: eh(A),
        target: "_blank",
        rel: "noopener noreferrer",
        children: m("route.openMaps", { area: A.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: u,
      style: h,
      className: ["mds-route-line", "mds-route-line--full", l].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...p,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: k }),
        /* @__PURE__ */ d("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ d("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  v ? "mds-route-line-dot--filled" : "mds-route-line-dot--ring"
                ].filter(Boolean).join(" ")
              }
            ),
            /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-track",
                  v ? "mds-route-line-track--active" : ""
                ].filter(Boolean).join(" ")
              }
            ),
            g ? /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  N ? "mds-route-line-dot--filled" : y
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ d("div", { className: "mds-route-line-stops", children: [
            w(f, !1),
            g ? w(g, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const an = 96, nh = 0.5, Ma = /* @__PURE__ */ new Set();
function vg({
  label: e,
  caption: n,
  route: a,
  attention: r = !1,
  status: s,
  statusAtEnd: o = !1,
  statusInline: i = !1,
  labelLines: l = 1,
  leading: u,
  meta: h,
  more: c,
  extraStatus: p,
  trailing: f,
  action: g,
  swipeAction: x,
  onPress: v,
  className: N,
  id: y,
  style: b,
  ref: k,
  ...w
}) {
  const { isPressed: A, pressProps: H } = ae({ onPress: () => v?.(), disabled: !1 }), [S, M] = j(0), [P, C] = j(!1), T = B(() => C(!1));
  Q(() => {
    const O = () => C(!1);
    return T.current = O, Ma.add(O), () => {
      Ma.delete(O);
    };
  }, []);
  const R = B(null), Z = B(null), I = B(!1), $ = (O) => {
    x && (R.current = O.clientX, Z.current = O.clientY, I.current = !1);
  }, D = (O) => {
    if (R.current === null || Z.current === null) return;
    const J = R.current - O.clientX, se = O.clientY - Z.current;
    if (!I.current && Math.abs(J) > 8 && Math.abs(J) >= 1.5 * Math.abs(se)) {
      I.current = !0;
      try {
        O.currentTarget.setPointerCapture?.(O.pointerId);
      } catch {
      }
    }
    I.current && M(Math.max(0, Math.min(an, (P ? an : 0) + J)));
  }, z = (O) => {
    if (!I.current) {
      R.current = null;
      return;
    }
    I.current = !1, R.current = null;
    const J = S >= an * nh;
    if (J && !P)
      for (const se of Ma)
        se !== T.current && se();
    C(J), M(0);
  }, V = [
    r ? m("order.attentionSr") : "",
    e,
    s?.label,
    a ? `${a.from} ${m("order.routeArrow")} ${a.to}` : "",
    n.map(rh).filter(Boolean).join(" · ")
  ].filter(Boolean).join(m("manage.arrowSr")), E = P ? an : S, G = g || c ? /* @__PURE__ */ d(
    "span",
    {
      className: "mds-order-row-action-wrap",
      onClick: (O) => O.stopPropagation(),
      onPointerDown: (O) => O.stopPropagation(),
      onPointerUp: (O) => O.stopPropagation(),
      onPointerCancel: (O) => O.stopPropagation(),
      children: [
        g ? /* @__PURE__ */ t(
          Te,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            size: "sm",
            className: "mds-order-row-action",
            "aria-label": m("manage.actionPair", { action: g.label, name: e }),
            onPress: g.onPress,
            children: g.label
          }
        ) : null,
        c ? (
          /* MARKET 2.1.9: the «⋯» options at the action line's END —
              the row is its 48 zone as the sm button's own note
              above (the same documented exemption). */
          /* @__PURE__ */ t(
            Te,
            {
              variant: "text",
              "data-ds-exempt": "",
              size: "sm",
              className: "mds-order-row-more",
              "aria-label": m("manage.morePair", { action: c.label, name: e }),
              onPress: c.onPress,
              children: /* @__PURE__ */ t(Ja, { size: 20 })
            }
          )
        ) : null
      ]
    }
  ) : null;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: k,
      id: y,
      style: b,
      className: [
        "mds-order-row",
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        u ? "mds-order-row--cover" : "",
        /* هـ.4: الشارة في نهاية الصف، والعنوان بسطرين — خيارا سوق
           «إعلاناتي» (الافتراض كما كان بلا الصنفين). */
        o ? "mds-order-row--status-end" : "",
        /* R2 §5: الشارة داخل سطر السعر — صفوف «إعلاناتي» المجمّعة. */
        i ? "mds-order-row--status-inline" : "",
        /* أ6 (MICRO-ORDERS-CALENDAR): مع عمود النهاية الحر (وقت الطلب
           في سطر العنوان والشارة تحته) يقتسم النصُّ السطرَ الأول
           معه بدل إسقاطه تحت النص: الطلب 1192 كان وقته ينزل سطراً
           تحت النص (سلوك C2.2 للزر — والعمود الحر ليس زراً). */
        f ? "mds-order-row--trailing" : "",
        l === 2 ? "mds-order-row--label-2" : "",
        A ? "mds-order-row--pressed" : "",
        N
      ].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      "data-ds-row": "",
      ...w,
      children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${E}px)` },
            onPointerDown: (O) => {
              $(O), H.onPointerDown(O);
            },
            onPointerMove: (O) => {
              D(O), H.onPointerMove(O);
            },
            onPointerUp: (O) => {
              z(), H.onPointerUp(O);
            },
            onPointerCancel: (O) => {
              z(), H.onPointerCancel(O);
            },
            children: [
              u ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: u }) : null,
              /* @__PURE__ */ d("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ d("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }),
                  o || i ? null : s ? /* @__PURE__ */ t(Ze, { tone: s.tone, label: s.label, icon: s.icon }) : null,
                  o || i ? null : p ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(Ze, { tone: p.tone, label: p.label, icon: p.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ t(th, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ d(
                  "span",
                  {
                    className: [
                      "mds-order-row-caption",
                      /* R2 §5: سطر السعر بخط label في وضع الشارة الداخلية
                         («StatusBadge · price») لا caption. */
                      i ? "mds-type-label" : "mds-type-caption"
                    ].join(" "),
                    children: [
                      i && s ? /* @__PURE__ */ t(Ze, { tone: s.tone, label: s.label, icon: s.icon }) : null,
                      i && p ? /* @__PURE__ */ t(Ze, { tone: p.tone, label: p.label, icon: p.icon }) : null,
                      n.map((O, J) => /* @__PURE__ */ d("span", { className: "mds-order-row-caption-part", children: [
                        J > 0 || i && (s || p) ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                        ah(O)
                      ] }, J))
                    ]
                  }
                ),
                h && h.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                      except the §5 statusInline rows where it clamps at two
                      («حتى سطرين» — the CSS below). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: h.map((O, J) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: O }, J)) })
                ) : null,
                i ? G : null
              ] }),
              f ? (
                /* MICRO-ORDERS-CALENDAR أ6: the row's own end column — the
                 * host's stack (the tracker's day row: the time on the title's
                 * line, the status badge on the caption's line). The text
                 * column owns the row's line grid; this rides its end. */
                /* @__PURE__ */ t("span", { className: "mds-order-row-trailing", children: f })
              ) : null,
              o && (s || p) ? (
                /* هـ.4: شارة الحالة (ومعها الثانية) في نهاية الصف — بعد عمود
                   النص — فالعنوان يملك سطره والشارة تقرأ حكم الصف في آخره. */
                /* @__PURE__ */ d("span", { className: "mds-order-row-end", children: [
                  s ? /* @__PURE__ */ t(Ze, { tone: s.tone, label: s.label, icon: s.icon }) : null,
                  p ? /* @__PURE__ */ t(Ze, { tone: p.tone, label: p.label, icon: p.icon }) : null
                ] })
              ) : null,
              i ? null : G
            ]
          }
        ),
        x && (P || S > 0) ? /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${an}px` },
            "aria-label": m("manage.actionPair", { action: x.label, name: e }),
            tabIndex: -1,
            onClick: () => x.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: x.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: ge({ text: V }) })
      ]
    }
  );
}
function ah(e) {
  return typeof e == "string" ? ge({ text: e }) : /* @__PURE__ */ d(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Me, { value: e.money, size: "md" })
  ] });
}
function rh(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const xg = ["now", "tracker", "cancelled"];
function us(e, n) {
  return e[`w${n}`] ?? "";
}
const sh = {
  w1: m("rating.w1"),
  w2: m("rating.w2"),
  w3: m("rating.w3"),
  w4: m("rating.w4"),
  w5: m("rating.w5")
};
function yg({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = sh,
  className: s,
  id: o,
  style: i,
  ref: l,
  ...u
}) {
  const { isPressed: h, pressProps: c } = ae({ onPress: () => {
  }, disabled: !1 }), p = [1, 2, 3, 4, 5];
  if (e === "display")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: l,
        id: o,
        style: i,
        className: ["mds-rating-stars", "mds-rating-stars--display", s].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": m("rating.displayOf", { value: String(n) }),
        ...u,
        children: p.map((g) => /* @__PURE__ */ t(Ta, { size: 14, weight: g <= n ? "fill" : "bold", "aria-hidden": "true" }, g))
      }
    );
  const f = n >= 1 && n <= 5 ? us(r, n) : "";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: o,
      style: i,
      className: ["mds-rating-stars", "mds-rating-stars--input", s].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": m("rating.groupName"),
      ...u,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-rating-stars-row", children: p.map((g) => {
          const x = g <= n;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === g,
              className: ["mds-rating-stars-star", h ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": m("rating.starOf", { value: String(g), label: us(r, g) }),
              ...c,
              onClick: () => a?.(g),
              children: /* @__PURE__ */ t(
                Ta,
                {
                  size: 32,
                  weight: x ? "fill" : "regular",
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
function wg({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: s,
  routeHint: o,
  favorite: i = !1,
  onFavorite: l,
  isSelf: u = !1,
  preview: h = !1,
  onPress: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const { isPressed: N, pressProps: y } = ae({ onPress: () => c?.(), disabled: h }), [b, k] = j(
    n ? "loading" : "failed"
  ), w = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", i ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": i,
      "aria-label": m("driver.favoriteOf", { name: e }),
      onClick: (A) => {
        A.stopPropagation(), l?.();
      },
      ...l ? {
        onPointerDown: (A) => A.stopPropagation(),
        onPointerUp: (A) => A.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t(ql, { size: 20, weight: i ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ d(
    "div",
    {
      ref: x,
      id: f,
      style: g,
      className: [
        "mds-driver-card",
        N ? "mds-driver-card--pressed" : "",
        h ? "mds-driver-card--preview" : "",
        p
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...v,
      ...y,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? e : void 0, children: [
          n && b !== "failed" ? /* @__PURE__ */ t(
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
          u ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(Ze, { tone: "neutral", label: m("driver.self") }) }) : !h && (l || i) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            w
          ) : null
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(Ze, { tone: "info", label: m("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ t(Ta, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ d("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          s ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: s }) : null,
          o ? /* @__PURE__ */ d("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(Ze, { tone: "info", label: m("driver.fixedRoute"), icon: /* @__PURE__ */ t(Gl, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: ge({ text: `${o.day} ${o.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function Sa(e, n, a = !1) {
  const r = e.variant || "primary";
  return /* @__PURE__ */ t(
    Te,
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
function Ng({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: s,
  primary: o,
  secondary: i,
  deadline: l,
  density: u = "regular",
  saving: h = !1,
  loading: c = !1,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  return c ? /* @__PURE__ */ d(
    "section",
    {
      ref: x,
      id: f,
      style: g,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", p].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...v,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-badge", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-line", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-line mds-next-action-skeleton-line--short", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-next-action-skeleton-button", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ d(
    "section",
    {
      ref: x,
      id: f,
      style: g,
      role: "region",
      "aria-label": m("nextAction.region"),
      className: ["mds-next-action-card", u === "large" ? "mds-next-action-card--large" : "", p].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...v,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(Ze, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: ge({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: ge({ text: r }) }) : null,
        s,
        o ? /* @__PURE__ */ d("div", { className: "mds-next-action-buttons", children: [
          Sa(o, u, h),
          i ? Sa(i, u) : null
        ] }) : i ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: Sa(i, u) }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: l }) : null
      ]
    }
  );
}
function Ag({ section: e }) {
  return /* @__PURE__ */ d(ir, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      y1,
      {
        items: e.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    e.approve ? /* @__PURE__ */ t(
      Te,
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
function Mg({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: s,
  onPress: o,
  className: i,
  id: l,
  style: u,
  ref: h,
  ...c
}) {
  const { isPressed: p, pressProps: f } = ae({ onPress: () => o?.(), disabled: !1 });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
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
        p ? "mds-ledger-row--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      "data-ds-row": "",
      ...c,
      ...f,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(qe, { value: r }) : null,
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? (
          /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
             petrol (out), the composite terracotta (transfer) — never
             flipped, no EntityMark around it. */
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-circle", "aria-hidden": "true", children: a.direction === "in" ? /* @__PURE__ */ t(Yt, {}) : a.direction === "out" ? /* @__PURE__ */ t(Xt, {}) : /* @__PURE__ */ t(Bs, {}) })
        ) : null,
        /* @__PURE__ */ d("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ d("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong mds-clamp-2", children: e }),
            s ? /* @__PURE__ */ t(Ze, { tone: "neutral", label: s.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, x) => /* @__PURE__ */ d("span", { className: "mds-ledger-row-caption-part", children: [
            x > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            ih(g)
          ] }, x)) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          Me,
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
function ih(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ d(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Me, { value: e.money })
  ] });
}
const Sg = ["active", "cancelled", "reversal"];
function oh(e) {
  return e <= 0 ? m("manage.ageToday") : e === 1 ? m("manage.ageYesterday") : e === 2 ? m("manage.ageTwoDays") : e < 11 ? m("manage.ageDays", { days: String(e) }) : m("manage.ageDaysAcc", { days: String(e) });
}
function lh(e) {
  return e <= 0 ? m("manage.ageToday") : e === 1 ? m("manage.ageYesterday") : e === 2 ? m("manage.ageBeforeTwoDays") : e < 11 ? m("manage.ageBeforeDays", { days: String(e) }) : m("manage.ageBeforeDaysAcc", { days: String(e) });
}
function Cg({
  label: e,
  caption: n,
  amount: a,
  direction: r,
  ageDays: s,
  mode: o = "compact",
  layout: i = "row",
  mark: l,
  landed: u,
  onLandedEnd: h,
  onPress: c,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...v
}) {
  const { isPressed: N, pressProps: y } = ae({ onPress: () => c?.(), disabled: !1 }), { hidden: b } = Oe();
  return vt(u, h), i === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: x,
      id: f,
      style: g,
      className: ["mds-balance-row", "mds-balance-row--sentence", N ? "mds-balance-row--pressed" : "", p].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...pt({ landed: u }),
      ...v,
      ...y,
      children: /* @__PURE__ */ d("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(Me, { value: a }),
        " ",
        s !== void 0 ? lh(s) : ""
      ] })
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: x,
      id: f,
      style: g,
      className: [
        "mds-balance-row",
        i === "row" && l !== void 0 ? "mds-balance-row--with-mark" : "",
        /* القرار 85 §2.3: the meaning's circle leads the row when the
           host passes no A7 mark — the debt rows previously carried no
           mark at all (القرار 75: «صارت معلومة لا زينة»). */
        i === "row" && l === void 0 && r !== void 0 ? "mds-balance-row--with-circle" : "",
        r === "in" ? "mds-balance-row--in" : "",
        r === "out" ? "mds-balance-row--out" : "",
        N ? "mds-balance-row--pressed" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circle grays
           with them, its shape intact. */
        b ? "mds-balance-row--amounts-hidden" : "",
        p
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...pt({ landed: u }),
      ...v,
      ...y,
      children: [
        i === "row" && l !== void 0 ? /* @__PURE__ */ t(qe, { value: l }) : null,
        i === "row" && l === void 0 && r !== void 0 ? (
          /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
             HOLLOW petrol for «عليك», never flipped, no EntityMark around
             it. */
          /* @__PURE__ */ t("span", { className: "mds-balance-row-circle", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Yt, {}) : /* @__PURE__ */ t(Xt, {}) })
        ) : null,
        /* @__PURE__ */ d("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong mds-clamp-2", children: e }),
          /* @__PURE__ */ d("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            typeof n == "string" ? ge({ text: n }) : n,
            n && s !== void 0 ? " · " : "",
            s !== void 0 ? oh(s) : ""
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ t(
          Me,
          {
            value: a,
            size: o === "detailed" ? "lg" : "md",
            direction: i === "row" ? r : void 0,
            srDebt: i === "row" && r !== void 0 ? r === "in" ? "forYou" : "againstYou" : void 0
          }
        ) })
      ]
    }
  );
}
const Pg = ["row", "sentence", "hidden"];
function Hg({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: s = "none",
  expanded: o,
  onToggle: i,
  onNavigate: l,
  children: u,
  state: h = "idle",
  className: c,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const [v, N] = j(!1), y = o ?? v, b = B(null), { phase: k, clipStyle: w, holding: A } = na({
    open: y,
    containerRef: b,
    clipRadiusVar: "--mds-radius-lg"
  }), H = s === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [e, a.map(dh).join("")].filter(Boolean).join(m("manage.arrowSr")),
    onClick: () => {
      i?.(), N((S) => !S);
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
      id: p,
      style: f,
      className: ["mds-insight-card-wrap", c].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...H,
      ...x,
      children: /* @__PURE__ */ d(
        ze,
        {
          ref: b,
          "data-ds-expand": k,
          style: w,
          className: [
            "mds-insight-card",
            `mds-insight-card--${s}`,
            s !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ d("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-insight-card-title mds-type-label", children: e }),
              s === "inline" ? /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-insight-card-indicator",
                  "data-ds-expand-arrow": "",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(zt, { size: 20 })
                }
              ) : s === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(dt, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ d("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(oe, { variant: "body" }),
              /* @__PURE__ */ t(oe, { variant: "caption" })
            ] }) : a.map((S, M) => /* @__PURE__ */ t("span", { children: hs(S) }, M)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((S, M) => /* @__PURE__ */ d("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${S.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              S.tone === "waiting" && S.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: S.icon }) : null,
              S.parts.map((P, C) => /* @__PURE__ */ t("span", { children: typeof P == "string" ? P : hs(P) }, C))
            ] }, M)) }) : null,
            s === "inline" && (y || A) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: u }) : null
          ]
        }
      )
    }
  );
}
function hs(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ d(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(Me, { value: e.money, direction: e.direction })
  ] });
}
function dh(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Bg = ["plain", "expandable", "loading"];
function Tg({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: o,
  ...i
}) {
  return n === "loading" ? /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...i,
      children: /* @__PURE__ */ t(ze, { children: /* @__PURE__ */ d("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "body" }),
        /* @__PURE__ */ t(oe, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-statement-empty mds-type-body", children: m("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...i,
      children: e.map((l, u) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ d(ze, { children: [
        l.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((h, c) => /* @__PURE__ */ t(ch, { row: h }, c))
      ] }) }, u))
    }
  );
}
function ch({ row: e }) {
  if (e.mode === "note")
    return /* @__PURE__ */ t("span", { className: "mds-statement-note mds-type-caption", children: e.label });
  const n = e.mode === "total";
  return /* @__PURE__ */ d(
    "span",
    {
      className: [
        "mds-statement-row",
        `mds-statement-row--${e.mode}`,
        e.indent ? "mds-statement-row--indent" : ""
      ].filter(Boolean).join(" "),
      role: "row",
      children: [
        /* @__PURE__ */ d(
          "span",
          {
            className: [
              "mds-statement-row-label",
              e.mode === "item" ? "mds-type-body" : n ? "mds-type-title-card" : "mds-type-body-strong"
            ].filter(Boolean).join(" "),
            role: "rowheader",
            children: [
              n ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("manage.srTotal") }) : null,
              e.label
            ]
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: e.amount?.unknown ? /* @__PURE__ */ t("span", { className: "mds-statement-unknown mds-type-caption", children: m("manage.unknownBalance") }) : /* @__PURE__ */ t(Me, { value: e.amount?.value ?? 0, direction: e.amount?.direction }) })
      ]
    }
  );
}
const Zg = ["income", "loading", "empty"];
function mh(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((i) => !i.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), s = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + s + a.length) % a.length]?.focus(), e.preventDefault();
}
function uh({ item: e, onPress: n }) {
  const { pressProps: a } = ae({ disabled: e.disabled });
  return /* @__PURE__ */ d(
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
function za({
  item: e,
  onPress: n,
  more: a,
  moreHref: r,
  categorized: s
}) {
  const { pressProps: o } = ae({ disabled: e.disabled }), i = a ? r ? m("qa.all_categories_count", { count: a.count }) : m("qa.all_operations_count", { label: m("qa.all_operations"), count: a.count }) : e.fullLabel ?? e.label, l = [
    "mds-quick-actions-tile",
    e.featured ? "mds-quick-actions-tile--featured" : "",
    e.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), u = /* @__PURE__ */ d(ee, { children: [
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
      "aria-label": i,
      children: u
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": i,
      disabled: e.disabled,
      ...o,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: u
    }
  );
}
function hh(e) {
  const n = e.querySelectorAll(".mds-quick-actions-tile-label");
  let a = 0;
  return n.forEach((r) => {
    const s = r.parentElement;
    if (!s) return;
    const o = r.cloneNode(!0);
    o.style.setProperty("position", "absolute"), o.style.setProperty("visibility", "hidden"), o.style.setProperty("white-space", "nowrap"), o.style.setProperty("-webkit-line-clamp", "unset"), o.style.setProperty("line-clamp", "unset"), o.style.setProperty("width", "auto"), o.style.setProperty("max-width", "none"), o.style.setProperty("overflow", "visible"), s.appendChild(o);
    const i = o.getBoundingClientRect().width;
    o.remove(), i > a && (a = i);
  }), a;
}
function ph(e) {
  const { container: n, perRow: a, nTiles: r, gap: s, padInline: o, touchMin: i, widestLabel: l } = e;
  if (r <= 2) return !1;
  const u = (n - (a - 1) * s) / a;
  if (u < i) return !0;
  const h = u - 2 * o;
  return l > 2 * h;
}
function fh({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: s = 1,
  moreHref: o,
  onPress: i,
  className: l,
  id: u,
  style: h,
  ref: c
}) {
  const p = e.findIndex((C) => C.featured), f = p >= 0 ? [
    e[p],
    ...e.filter((C, T) => T !== p).map((C) => ({ ...C, featured: !1 }))
  ] : e, g = s === 2 ? 8 : a, x = f.length > g, v = x ? g - 1 : f.length, N = x ? f.slice(0, v) : f, [y, b] = j(!1), k = r ?? m("qa.more"), w = B(null), A = x ? N.length + 1 : N.length, H = s === 2 ? Math.max(1, Math.ceil(A / 2)) : A, [S, M] = j(!1);
  Se(() => {
    const C = w.current;
    if (!C || typeof ResizeObserver > "u") return;
    const T = 8, R = () => {
      const $ = C.querySelector(".mds-quick-actions-grid-track"), D = C.querySelector(".mds-quick-actions-tile-label"), z = C.querySelector(".mds-quick-actions-tile");
      if (!$) return;
      const V = $.parentElement?.clientWidth ?? $.clientWidth, E = (O) => (V - (O - 1) * T) / O;
      let G;
      if (A <= 2)
        G = !1;
      else if (s === 2) {
        const O = getComputedStyle($), J = z ? getComputedStyle(z) : null, se = parseFloat(O.columnGap) || T, be = parseFloat(O.getPropertyValue("--mds-size-touch-min")) || 48, ue = J && parseFloat(J.paddingInlineStart) || 4;
        G = ph({
          container: V,
          perRow: H,
          nTiles: A,
          gap: se,
          padInline: ue,
          touchMin: be,
          widestLabel: hh(C)
        });
      } else {
        const J = 4.5 * parseFloat(getComputedStyle(D ?? $).fontSize);
        G = E(A) < J;
      }
      M(G);
    }, Z = new ResizeObserver(R);
    Z.observe(C);
    const I = C.querySelector(".mds-quick-actions-grid-track");
    return I && Z.observe(I), window.addEventListener("resize", R), R(), () => {
      Z.disconnect(), window.removeEventListener("resize", R);
    };
  }, [N.length, x, s, H, A]);
  const P = S ? 2 : s === 2 ? H : N.length + (x ? 1 : 0);
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (C) => {
        w.current = C, typeof c == "function" ? c(C) : c && typeof c == "object" && (c.current = C);
      },
      id: u,
      style: h,
      className: [
        "mds-quick-actions-grid",
        s === 2 ? "mds-quick-actions-grid--rows-2" : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-quick-actions-grid-track",
            role: "group",
            "aria-label": n,
            style: { gridTemplateColumns: `repeat(${P}, minmax(0, 1fr))` },
            children: [
              N.map((C) => /* @__PURE__ */ t(za, { item: C, onPress: i, categorized: s === 2 }, C.value)),
              x ? /* @__PURE__ */ t(
                za,
                {
                  item: { value: "__more", label: k, icon: null },
                  more: { count: f.length, label: k },
                  moreHref: o,
                  categorized: s === 2,
                  onPress: () => b(!0)
                }
              ) : null
            ]
          }
        ),
        y && !o ? /* @__PURE__ */ t(Re, { label: m("qa.all_operations"), size: "auto", onDismiss: () => b(!1), children: /* @__PURE__ */ t(kh, { items: f, layout: "list", label: n, onPress: i }) }) : null
      ]
    }
  );
}
function gh({
  items: e,
  groupName: n,
  onPress: a,
  className: r,
  id: s,
  style: o,
  ref: i
}) {
  const l = e.findIndex((h) => h.featured), u = l >= 0 ? [
    e[l],
    ...e.filter((h, c) => c !== l).map((h) => ({ ...h, featured: !1 }))
  ] : e;
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      id: s,
      style: o,
      ref: i,
      className: ["mds-quick-actions-drawer", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-quick-actions-drawer-scroller",
          onFocusCapture: (h) => {
            const c = h.target;
            c instanceof HTMLElement && typeof c.scrollIntoView == "function" && c.scrollIntoView({ inline: "nearest", block: "nearest" });
          },
          children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-drawer-track", role: "list", "aria-label": n, children: u.map((h) => /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ t(za, { item: h, onPress: a }) }, h.value)) })
        }
      )
    }
  );
}
function bh({ item: e, onPress: n }) {
  const { pressProps: a } = ae({ disabled: e.disabled });
  return /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ d(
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
function kh({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: s,
  rows: o = 1,
  moreHref: i,
  onPress: l,
  className: u,
  id: h,
  style: c,
  ref: p
}) {
  const f = B(null);
  if (!e || e.length === 0)
    return null;
  const g = a ?? m("s.quick_actions");
  return n === "drawer" ? /* @__PURE__ */ t(
    gh,
    {
      items: e,
      groupName: g,
      onPress: l,
      className: u,
      id: h,
      style: c,
      ref: p
    }
  ) : n === "grid" ? /* @__PURE__ */ t(
    fh,
    {
      items: e,
      groupName: g,
      maxVisible: r,
      moreLabel: s,
      rows: o,
      moreHref: i,
      onPress: l,
      className: u,
      id: h,
      style: c,
      ref: p
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      id: h,
      style: c,
      className: ["mds-quick-actions-list", u].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(ze, { label: g, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": g, children: e.map((x) => /* @__PURE__ */ t(bh, { item: x, onPress: l }, x.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: p,
      id: h,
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
          onKeyDown: mh,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((x) => /* @__PURE__ */ t(uh, { item: x, onPress: l }, x.value)) })
        }
      )
    }
  );
}
function vh({
  item: e,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: s } = ae({ disabled: a });
  return /* @__PURE__ */ d(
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
function Lg({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: s = !1,
  error: o,
  className: i,
  id: l,
  style: u,
  ref: h
}) {
  const c = B(null), p = (f) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(f.key)) return;
    const x = Array.from(
      (c.current ?? f.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((b) => !b.disabled);
    if (x.length === 0) return;
    const v = x.indexOf(document.activeElement), N = f.key === "ArrowLeft" || f.key === "ArrowDown" ? 1 : -1;
    x[(v + N + x.length) % x.length]?.focus(), f.preventDefault();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      id: l,
      style: u,
      className: ["mds-choice-grid", i].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ t("div", { className: "mds-choice-grid-label", children: e }),
        /* @__PURE__ */ t(
          "div",
          {
            ref: c,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": e,
            onKeyDown: p,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((f) => /* @__PURE__ */ t(
              vh,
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
        o ? /* @__PURE__ */ d("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: o })
        ] }) : null
      ]
    }
  );
}
function xh(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function pi(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (/[\u064B-\u0650\u0670]/.test(i)) continue;
    const l = i.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const u of l)
      r += u, a.push(o);
  }
  const s = r.indexOf(xh(n));
  return s >= 0 ? a[s] ?? -1 : -1;
}
function yh({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: s
}) {
  const o = pi(e.value, n);
  let i = e.value;
  return o > 0 ? i = /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ t("span", { children: e.value.slice(0, o) }),
    /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value.slice(o) })
  ] }) : o === 0 && (i = /* @__PURE__ */ t("strong", { className: "mds-name-field-match", children: e.value })), /* @__PURE__ */ d(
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
        /* @__PURE__ */ t("span", { className: "mds-name-field-row-value mds-type-body", children: i }),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-name-field-row-caption", children: e.caption }) : null
      ]
    }
  );
}
const wh = 5;
function $g({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: s,
  suggestions: o = [],
  onSelect: i,
  className: l,
  id: u,
  style: h,
  ref: c
}) {
  const p = tt(), f = B(null), [g, x] = j(!1), [v, N] = j(0), [y, b] = j(!1), k = g && !s && !r && !y, A = (n ? o.filter((P) => pi(P.value, n) >= 0) : o).slice(0, wh), H = k && A.length > 0, S = (P) => {
    a(P.value), i?.(P.value), b(!0), f.current?.focus();
  }, M = (P) => {
    H && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (N((C) => (C + 1) % A.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (N((C) => (C - 1 + A.length) % A.length), P.preventDefault()) : P.key === "Enter" && (S(A[v] ?? A[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "name-field",
      ref: c,
      id: u,
      style: h,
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
            "aria-controls": H ? p : void 0,
            "aria-autocomplete": "list",
            "aria-label": e,
            "aria-invalid": s ? !0 : void 0,
            onChange: (P) => {
              a(P.target.value), N(0), b(!1);
            },
            onFocus: () => x(!0),
            onBlur: () => x(!1),
            onKeyDown: M
          }
        ),
        s ? /* @__PURE__ */ d("div", { className: "mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        H ? /* @__PURE__ */ d("div", { className: "mds-name-field-list", id: p, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: m("sr.suggestions", { n: A.length }) }),
          A.map((P, C) => /* @__PURE__ */ t(
            yh,
            {
              suggestion: P,
              query: n,
              active: C === v,
              onPick: () => S(P),
              onHover: () => N(C)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function ps(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, s] = n, o = Number.parseInt(a, 10), i = Number.parseInt(r, 10), l = Number.parseInt(s, 10);
  if (!(!Number.isFinite(o) || !Number.isFinite(i) || !Number.isFinite(l)))
    return { year: o, month: i, day: l };
}
function jg({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: s = !1,
  error: o,
  className: i,
  id: l,
  style: u,
  ref: h
}) {
  const [c, p] = j(!1), f = B(null), { phase: g, clipStyle: x, holding: v } = na({ open: c, containerRef: f }), N = (M) => {
    f.current = M, typeof h == "function" ? h(M) : h && (h.current = M);
  };
  if (r)
    return null;
  const y = e === n, b = ps(e), k = y ? m("t.date_today") : m("t.date_value", { date: b ? Ve(b) : e }), w = b ? Ve(b) : e, A = (() => {
    const M = ps(n);
    return M ? Ve(M) : n;
  })(), H = b ? m(`sr.month.${b.month}`) : "", S = b ? `${b.day} ${H} ${b.year}` : e;
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "date-line",
      ref: N,
      id: l,
      style: { ...u, ...x },
      "data-ds-expand": g,
      className: [
        "mds-date-line",
        o ? "mds-date-line--error" : "",
        i ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", s ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": c,
            "aria-label": [k, S].filter(Boolean).join(m("sr.listSeparator")),
            disabled: s,
            onClick: () => !s && p((M) => !M),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(pn, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: ge({ text: k }) }),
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
        o ? /* @__PURE__ */ d("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: o })
        ] }) : null,
        c || v ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          _s,
          {
            mode: "single",
            month: b ? `${String(b.month).padStart(2, "0")}/${b.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: w,
            max: A,
            onChange: (M) => {
              typeof M == "string" && (a?.(M), p(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function jn(e) {
  e.stopPropagation();
}
function Rg({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: s,
  onEdit: o,
  locked: i = !1,
  onLockedPress: l,
  error: u,
  className: h,
  id: c,
  style: p,
  ref: f
}) {
  const { pressProps: g } = ae({
    disabled: i ? !l : !o,
    onPress: i ? l : o
  }), x = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "line-item-row",
      "data-ds-row": "",
      ref: f,
      id: c,
      style: p,
      className: [
        "mds-line-item-row",
        i ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d("div", { className: "mds-line-item-row-main", ...g, children: [
          /* @__PURE__ */ d("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !i && o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: jn, onClick: jn, children: /* @__PURE__ */ t(
              Le,
              {
                label: [m("manage.aEdit"), e].filter(Boolean).join(m("sr.listSeparator")),
                onPress: o,
                density: "large",
                children: /* @__PURE__ */ t(No, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ d("div", { className: "mds-line-item-row-line2", children: [
            i ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${m("lineItem.quantity")} ${x}`, m("sr.read_only")].filter(Boolean).join(m("sr.listSeparator")) }) : /* @__PURE__ */ d("span", { className: "mds-line-item-row-editor", onPointerDown: jn, onClick: jn, children: [
              /* @__PURE__ */ t(
                Es,
                {
                  label: m("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            s && !i ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-caption", children: s }) : null
          ] })
        ] }),
        u ? /* @__PURE__ */ d("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: u })
        ] }) : null
      ]
    }
  );
}
function Eg({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: s = null,
  resultLabel: o,
  onChoose: i,
  onReopen: l,
  saveState: u = "idle",
  className: h,
  id: c,
  style: p,
  ref: f
}) {
  const { pressProps: g } = ae({}), x = s !== null, v = u === "sending", N = B(null), { phase: y, clipStyle: b, holding: k } = na({
    open: !x,
    containerRef: N,
    clipRadiusVar: "--mds-radius-lg"
  }), w = !x || k;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: c,
      style: p,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: N,
          "data-ds-expand": y,
          style: b,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: x && !k ? /* @__PURE__ */ d(
            "div",
            {
              className: [
                "mds-review-card-collapsed",
                l ? "mds-review-card-collapsed--pressable" : ""
              ].join(" "),
              role: l ? "button" : void 0,
              "aria-label": [e, o].filter(Boolean).join(m("sr.listSeparator")),
              "aria-disabled": !l || void 0,
              ...l ? g : {},
              onClick: l,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-label", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-result", children: o }),
                /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [e, o].filter(Boolean).join(m("sr.listSeparator")) })
              ]
            }
          ) : w ? /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ d("div", { className: "mds-review-card-header", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t("span", { className: "mds-review-card-title", children: e }),
              a ? (
                /* البند 191: the meaning's color passes to Money — لك green
                   (in) and عليك / payment schedules petrol (out); omitted
                   keeps the ordinary number (the orders' price, §2.5). */
                /* @__PURE__ */ t(Me, { value: a.value, direction: a.direction, className: "mds-review-card-amount" })
              ) : null
            ] }),
            n ? /* @__PURE__ */ t("div", { className: "mds-review-card-caption", "data-ds-expand-content": "", children: n }) : null,
            /* @__PURE__ */ t("div", { className: "mds-review-card-buttons", role: "group", "data-ds-expand-content": "", children: r.map((A) => {
              const H = v && A.value === s;
              return /* @__PURE__ */ t(
                Te,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: H || void 0,
                  disabled: v || void 0,
                  onPress: v ? void 0 : () => i?.(A.value),
                  children: A.label
                },
                A.value
              );
            }) }),
            u === "failed" ? /* @__PURE__ */ d("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(At, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: m("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const Nh = Be.presence["enter-delay"] + Be.presence.enter, Ah = Be.presence.leave;
function Vg(e, n) {
  const [a, r] = j(null), [s, o] = j(/* @__PURE__ */ new Map()), i = Xe(() => e.map((w) => w.id), [e]);
  if (!(a !== null && a.ids.length === i.length && a.ids.every((w, A) => w === i[A]))) {
    const w = a?.index ?? /* @__PURE__ */ new Map(), A = a ? i.filter((M) => !a.ids.includes(M)) : [], H = a ? a.ids.filter((M) => !i.includes(M)) : [], S = new Map(s);
    for (const M of A)
      S.set(M, { state: "entering", index: i.indexOf(M) });
    for (const M of H)
      S.set(M, {
        state: "leaving",
        index: w.get(M) ?? 0,
        item: a?.items.get(M)
      });
    o(S), r({
      ids: [...i],
      items: new Map(e.map((M) => [M.id, M])),
      index: new Map(i.map((M, P) => [M, P]))
    });
  }
  const u = B(n?.onLeaveEnd), h = B(s);
  Q(() => {
    u.current = n?.onLeaveEnd, h.current = s;
  });
  const c = B(/* @__PURE__ */ new Set()), p = fe((w) => {
    if (c.current.has(w)) return;
    c.current.add(w);
    const A = h.current.get(w)?.index ?? 0;
    u.current?.(w, A);
  }, []), f = fe(
    (w) => {
      const A = h.current.get(w)?.state === "leaving";
      o((H) => {
        const S = H.get(w);
        if (!S) return H;
        const M = new Map(H);
        return S.state === "leaving" ? M.delete(w) : M.set(w, { ...S, state: "present" }), M;
      }), A && p(w);
    },
    [p]
  ), g = Xe(() => [...s].filter(([, w]) => w.state === "leaving").map(([w]) => w), [s]), x = Xe(() => [...s].filter(([, w]) => w.state === "entering").map(([w]) => w), [s]), v = `${g.join(",")}|${x.join(",")}`;
  Q(() => {
    if (!g.length && !x.length) return;
    const w = window.setTimeout(() => {
      const A = g.filter((H) => !c.current.has(H));
      o((H) => {
        const S = new Map(H);
        return g.forEach((M) => S.delete(M)), x.forEach((M) => {
          const P = S.get(M);
          P && P.state === "entering" && S.set(M, { ...P, state: "present" });
        }), S;
      }), A.forEach((H) => p(H));
    }, Math.max(Ah, Nh) + 60);
    return () => window.clearTimeout(w);
  }, [v]);
  const N = Xe(() => {
    const w = /* @__PURE__ */ new Map();
    for (const [M, P] of s)
      P.state === "leaving" && !i.includes(M) && P.item !== void 0 && w.set(M, P.item);
    const A = [];
    e.forEach((M, P) => A.push({ id: M.id, item: M, pos: P, leaving: !1 })), w.forEach((M, P) => A.push({ id: P, item: M, pos: s.get(P)?.index ?? 0, leaving: !0 })), A.sort((M, P) => M.pos - P.pos || (M.leaving ? -1 : 1) - (P.leaving ? -1 : 1));
    const H = [], S = /* @__PURE__ */ new Set();
    for (const M of A)
      S.has(M.id) || M.leaving && i.includes(M.id) || (H.push(M.item), S.add(M.id));
    return H;
  }, [e, s, i]), y = fe(
    (w) => {
      const A = s.get(w);
      return A && (A.state === "entering" || A.state === "leaving") ? A.state : i.includes(w) ? "present" : void 0;
    },
    [s, i]
  ), b = g.length, k = x.length;
  return { held: N, presenceOf: y, onPresenceEnd: f, leavingCount: b, enteringCount: k };
}
const Mh = 1e3;
function Ig(e) {
  const n = B(null), a = B({
    pairs: /* @__PURE__ */ new Map(),
    lastDown: null,
    armed: !1
  });
  return Q(() => {
    if (!e) return;
    const r = n.current;
    if (!r) return;
    const { pairs: s } = a.current, o = (u) => {
      a.current.armed = !0, s.set(u.pointerId, u.target), s.size > 32 && s.clear(), a.current.lastDown = { el: u.target, at: performance.now() };
    }, i = () => {
      a.current.armed = !0;
    }, l = (u) => {
      if (!a.current.armed) return;
      const h = u.pointerId;
      if (h !== void 0) {
        const c = s.get(h) ?? null;
        if (c && r.contains(c)) return;
      } else {
        const { lastDown: c } = a.current;
        if (c && performance.now() - c.at < Mh && c.el && r.contains(c.el))
          return;
      }
      u.preventDefault(), u.stopPropagation();
    };
    return r.addEventListener("pointerdown", o, !0), r.addEventListener("mousedown", i, !0), r.addEventListener("click", l, !0), () => {
      r.removeEventListener("pointerdown", o, !0), r.removeEventListener("mousedown", i, !0), r.removeEventListener("click", l, !0);
    };
  }, [e]), n;
}
function Sh({ distanceLeft: e, distanceFull: n, velocityPxMs: a, baseMs: r }) {
  const s = Math.abs(a), { "release-min": o, "release-max": i, "velocity-floor": l, "release-slope": u } = Be.gesture;
  if (s >= l && e > 0) {
    const c = Math.round(u * e / s);
    return Math.min(i, Math.max(o, c));
  }
  if (n <= 0) return Math.max(o, Math.round(r));
  const h = Math.round(r * Math.min(1, Math.max(0, e / n)));
  return Math.max(o, h);
}
const ot = 96, Ca = () => typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), Wa = Be.gesture["overdrag-max"], fs = ot + Wa;
function Dg({ onAction: e, openId: n, setOpenId: a, id: r, disabled: s = !1 }) {
  const [o, i] = j(0), [l, u] = j(!1), [h, c] = j(null), p = B(null), f = B("none"), g = B(null), x = B(0), v = n === r, N = l ? o : v ? ot : 0, y = fe((P) => {
    const C = Math.abs(P - N), T = Math.max(x.current, Be.gesture["velocity-floor"]), R = Sh({
      distanceLeft: Math.max(C, 1),
      distanceFull: fs,
      velocityPxMs: T,
      baseMs: Be.duration.sm
    });
    c({ to: P, dur: R }), i(P), window.setTimeout(() => {
      c(null), a(P >= ot ? r : null);
    }, Math.max(R, 60) + 20);
  }, [N, a, r]), b = fe((P) => {
    if (s) return;
    const C = P.currentTarget.getBoundingClientRect(), T = C.width > 0 && P.clientX <= C.right && P.clientX >= C.left, R = C.right - P.clientX;
    if (!v && T && R <= Be.gesture["back-edge"]) return;
    const Z = Ca();
    p.current = { x: P.clientX, y: P.clientY, t: Z }, f.current = "none", x.current = 0, g.current = { x: P.clientX, t: Z };
  }, [s, v]), k = fe((P) => {
    const C = p.current;
    if (!C || s) return;
    const T = P.clientX - C.x, R = P.clientY - C.y;
    if (f.current === "none") {
      if ((Math.abs(T) >= Be.swipe.slop || Math.abs(R) >= Be.swipe.slop) && (f.current = Math.abs(T) >= Be.swipe["axis-ratio"] * Math.abs(R) ? "horizontal" : "vertical", f.current === "horizontal")) {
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
      const D = Math.max(Ca() - g.current.t, 1);
      x.current = Math.abs(P.clientX - g.current.x) / D;
    }
    g.current = { x: P.clientX, t: Ca() };
    const Z = Math.max(0, Math.min(T, ot)), I = T > ot ? Math.min((T - ot) * Be.gesture["overdrag-factor"], Wa) : 0, $ = T < 0 ? Math.max(T * Be.gesture["overdrag-factor"], -Wa) : 0;
    i(Math.max(0, Math.min(Z + I + $ + (v ? ot - T * 0 : 0), fs)));
  }, [s, v]), w = fe(() => {
    const P = p.current;
    if (p.current = null, !P || f.current !== "horizontal") {
      u(!1), i(v ? ot : 0);
      return;
    }
    u(!1);
    const C = o >= ot * Be.swipe["open-ratio"] || x.current >= Be.swipe.velocity;
    y(C ? ot : 0);
  }, [o, v, y]), A = fe(() => w(), [w]), H = fe(() => {
    p.current = null, u(!1), i(v ? ot : 0);
  }, [v]), S = fe(() => {
    a(null), e();
  }, [e, a]), M = fe(
    (P) => {
      if (v) {
        y(0);
        return;
      }
      P();
    },
    [v, y]
  );
  return {
    translateX: N,
    actionOpacity: Math.min(Math.max(N / ot, 0), 1),
    open: v,
    dragging: l,
    onPointerDown: b,
    onPointerMove: k,
    onPointerUp: A,
    onPointerCancel: H,
    actionPress: S,
    rowPress: M,
    settle: h
  };
}
function Fg(e) {
  if (e)
    return { transition: `transform ${e.dur}ms var(--ds-motion-ease-micro, ease)` };
}
export {
  bt as ActionBar,
  t8 as ActionBarStates,
  E8 as ActivityLog,
  V8 as ActivityLogStates,
  I2 as AddIcon,
  d6 as AgendaList,
  c6 as AgendaListStates,
  $s as AmountField,
  zp as AmountFieldStates,
  js as AmountKeypad,
  Wp as AmountKeypadStates,
  mn as AmountVisibilityProvider,
  br as AmountVisibilityToggle,
  Rp as AmountVisibilityToggleStates,
  Qi as AmountsHiddenIcon,
  Xi as AmountsShownIcon,
  p2 as AppointmentIcon,
  l2 as ArrowDownLeftIcon,
  d2 as ArrowUpRightIcon,
  Su as AskAboutThis,
  Q6 as AskAboutThisStates,
  q6 as AskAnswer,
  z6 as AskAnswerStates,
  xf as AskButton,
  yf as AskButtonStates,
  W6 as AskComputedResult,
  U6 as AskComputedResultStates,
  Nu as AskContextChip,
  V6 as AskContextChipStates,
  J6 as AskDraftCard,
  eg as AskDraftCardStates,
  X6 as AskLimit,
  K6 as AskLimitStates,
  G6 as AskNavResult,
  Y6 as AskNavResultStates,
  D6 as AskPanel,
  F6 as AskPanelStates,
  tg as AskReplies,
  ng as AskRepliesStates,
  hn as AskSymbolIcon,
  Au as AskThinking,
  I6 as AskThinkingStates,
  _6 as AskUserMessage,
  O6 as AskUserMessageStates,
  F2 as AvailabilityIcon,
  zt as BackIcon,
  dl as BackspaceIcon,
  Cg as BalanceRow,
  Pg as BalanceRowStates,
  fd as BecomesIcon,
  Z8 as BeforeAfter,
  L8 as BeforeAfterStates,
  Te as Button,
  Xp as ButtonStates,
  pn as CalendarIcon,
  wp as CalendarPlusIcon,
  er as CameraIcon,
  Hp as CarIcon,
  t2 as CatAdsIcon,
  a2 as CatEquipmentIcon,
  Qh as CatGasIcon,
  Xh as CatMaterialsIcon,
  r2 as CatOtherIcon,
  Jh as CatRentIcon,
  n2 as CatToolsIcon,
  e2 as CatTransportIcon,
  Kh as CatUtilitiesIcon,
  hp as CategoryBusinessIcon,
  np as CategoryCleaningIcon,
  ep as CategoryConstructionIcon,
  up as CategoryContractingIcon,
  ap as CategoryCosmeticsIcon,
  X2 as CategoryFoodIcon,
  ip as CategoryIndustrialIcon,
  cp as CategoryMaintenanceIcon,
  pp as CategoryOtherIcon,
  Y2 as CategoryPackagingIcon,
  tp as CategoryPrintingIcon,
  K2 as CategoryProduceIcon,
  sp as CategoryRestaurantIcon,
  lp as CategorySalonIcon,
  op as CategoryStoreIcon,
  dp as CategoryTechIcon,
  Q2 as CategoryTextilesIcon,
  rp as CategoryToolsIcon,
  mp as CategoryTransportIcon,
  J2 as CategoryWoodIcon,
  fg as ChartBalance,
  sg as ChartBars,
  ig as ChartBarsStates,
  ag as ChartCard,
  rg as ChartCardStates,
  hg as ChartCompare,
  pg as ChartCompareStates,
  Tl as ChartIcon,
  dg as ChartLine,
  cg as ChartLineStates,
  gg as ChartQuad,
  og as ChartRanked,
  lg as ChartRankedStates,
  bg as ChartRing,
  mg as ChartStacked,
  ug as ChartStackedStates,
  kg as ChartTanks,
  Ep as Checkbox,
  Vp as CheckboxStates,
  Lg as ChoiceGrid,
  Tt as ClearIcon,
  ea as ClockIcon,
  Gt as CloseIcon,
  sa as ConfirmSheet,
  x8 as ConfirmSheetStates,
  uu as ContactBar,
  f6 as ContactBarStates,
  Bf as ContextBar,
  Tf as ContextBarStates,
  pr as CopyIcon,
  Jn as DangerIcon,
  $8 as DataTable,
  j8 as DataTableStates,
  jg as DateLine,
  r8 as DatePicker,
  s8 as DatePickerStates,
  i8 as DateQuickChips,
  o8 as DateQuickChipsStates,
  o6 as DayTimeline,
  l6 as DayTimelineStates,
  Jf as DebtCard,
  e6 as DebtCardStates,
  el as DebtIcon,
  t6 as DebtSummary,
  n6 as DebtSummaryStates,
  Z6 as DecisionCard,
  L6 as DecisionCardStates,
  _2 as DeliveryIcon,
  o2 as DeltaDownIcon,
  i2 as DeltaUpIcon,
  $h as DensityProvider,
  M1 as Disclosure,
  R8 as DisclosureStates,
  Ro as DraftIcon,
  $6 as DriverApprovalCard,
  j6 as DriverApprovalCardStates,
  g6 as DriverApprovalStatus,
  b6 as DriverApprovalStatusStates,
  wg as DriverCard,
  Z2 as DriverIcon,
  c8 as DurationPicker,
  m8 as DurationPickerStates,
  No as EditIcon,
  sr as EmptyState,
  u8 as EmptyStateStates,
  Oo as EntityApprovedIcon,
  qe as EntityMark,
  h8 as EntityMarkStates,
  zo as EntityPendingIcon,
  L1 as ErrorState,
  O8 as ErrorStatesStates,
  kt as ExpandIcon,
  ql as FavoriteIcon,
  At as FieldErrorIcon,
  w2 as FileIcon,
  Qs as FilterChips,
  of as FilterChipsStates,
  ud as FiltersIcon,
  dt as ForwardIcon,
  Yo as FundBankIcon,
  Xf as FundCard,
  Kf as FundCardStates,
  Cs as FundCashIcon,
  k8 as FundPicker,
  v8 as FundPickerStates,
  Ko as FundWalletIcon,
  x6 as Gallery,
  y6 as GalleryStates,
  Ks as GoogleSignInSlot,
  U8 as GoogleSignInSlotStates,
  Q8 as GuestShell,
  J8 as GuestShellStates,
  Sp as HandArrowDownIcon,
  Cp as HandArrowUpIcon,
  P2 as HelpIcon,
  mf as HeroSurface,
  uf as HeroSurfaceStates,
  tr as HistoryIcon,
  Le as IconButton,
  Yp as IconButtonStates,
  Bp as IdCardIcon,
  Ss as InfoIcon,
  Xs as InlineBanner,
  _8 as InlineBannerStates,
  Hg as InsightCard,
  Bg as InsightCardStates,
  yp as InsightsIcon,
  z2 as InstallIcon,
  ge as IsolatedText,
  u2 as JobFailedIcon,
  Tp as KeyIcon,
  y1 as KeyValueList,
  T8 as KeyValueListStates,
  Sc as KeyboardIcon,
  Bi as LONG_PRESS_MS,
  jh as LayersProvider,
  Mg as LedgerRow,
  Sg as LedgerRowStates,
  Rg as LineItemRow,
  Vl as LinkIcon,
  D8 as LinkedObjects,
  F8 as LinkedObjectsStates,
  k6 as ListingCard,
  v6 as ListingCardStates,
  Xd as ListingDraftIcon,
  lc as ListingHiddenIcon,
  Qd as ListingInReviewIcon,
  ic as ListingNeedsAvailabilityIcon,
  ec as ListingNeedsEditsIcon,
  uc as ListingPausedAdminIcon,
  cc as ListingPausedIcon,
  rc as ListingPublishedIcon,
  nc as ListingRejectedIcon,
  P6 as ListingStatusBadge,
  H6 as ListingStatusBadgeStates,
  $2 as ListingsIcon,
  G8 as LockedDetails,
  Y8 as LockedDetailsStates,
  Dn as LockedIcon,
  U2 as MadeInJordanIcon,
  x2 as MapPinIcon,
  T2 as MenuIcon,
  tm as Metric,
  gf as MetricSmall,
  bf as MetricSmallStates,
  ff as MetricStates,
  Ps as MicIcon,
  Of as MicroLogo,
  qf as MicroLogoTip,
  zf as MicroLogoWrite,
  D2 as MinOrderIcon,
  ul as MinusIcon,
  Me as Money,
  Bs as MoneyBetweenIcon,
  Yt as MoneyInIcon,
  Xt as MoneyOutIcon,
  L2 as MoneyReviewIcon,
  jp as MoneyStates,
  _s as MonthGrid,
  Jp as MonthGridStates,
  qs as MonthSheet,
  Ja as MoreIcon,
  k2 as MovementInIcon,
  v2 as MovementOutIcon,
  Wf as MovementRow,
  Uf as MovementRowStates,
  Up as MovementTypeControl,
  Gp as MovementTypeControlStates,
  $g as NameField,
  qh as NavDeliveryIcon,
  _h as NavFinanceIcon,
  zh as NavMarketIcon,
  Oh as NavOrdersIcon,
  Fh as NavTodayIcon,
  Ng as NextActionCard,
  Dl as NoteIcon,
  Mf as NotificationBanner,
  X8 as NotificationCenter,
  K8 as NotificationCenterStates,
  pm as NotificationRow,
  Af as NotificationsBell,
  wf as NotificationsButton,
  Nf as NotificationsButtonStates,
  Gi as NotificationsIcon,
  Sf as NotificationsPage,
  hf as ObjectCard,
  pf as ObjectCardStates,
  wt as ObjectRow,
  p8 as ObjectRowStates,
  z8 as ObjectSheet,
  W8 as ObjectSheetStates,
  Ms as OfflineIcon,
  Uh as OpCollectPayIcon,
  Gh as OpExpenseIcon,
  Yh as OpOwnerIcon,
  Wh as OpSaleIcon,
  Pp as OpenOutIcon,
  a6 as OrderCard,
  r6 as OrderCardStates,
  h2 as OrderIcon,
  vg as OrderRow,
  xg as OrderRowStates,
  Nh as PRESENCE_ENTER_TOTAL,
  Ah as PRESENCE_LEAVE_MS,
  jf as PageHeader,
  Rf as PageHeaderStates,
  Cf as PageSearch,
  g8 as PartyPicker,
  b8 as PartyPickerStates,
  A2 as PauseIcon,
  Mp as PaymentDatesIcon,
  q2 as PaymentIcon,
  ru as PaymentProgress,
  Qf as PaymentProgressStates,
  y0 as PeriodSwitcher,
  a8 as PeriodSwitcherStates,
  $1 as PermissionNotice,
  q8 as PermissionNoticeStates,
  Al as PhoneIcon,
  sf as PhotoCrop,
  w8 as PhotoUploader,
  N8 as PhotoUploaderStates,
  Fn as PlusIcon,
  H8 as PriceTierBuilder,
  B8 as PriceTierBuilderStates,
  f2 as PriceTierIcon,
  w6 as PriceTierTable,
  N6 as PriceTierTableStates,
  j2 as ProfileIcon,
  od as ProhibitIcon,
  Pf as ProjectSwitcher,
  Hf as ProjectSwitcherStates,
  Es as QuantityStepper,
  Qp as QuantityStepperStates,
  kh as QuickActions,
  m2 as QuoteIcon,
  $p as RTL_FLIP_ICONS,
  Ip as Radio,
  Dp as RadioStates,
  Ta as RatingIcon,
  yg as RatingStars,
  Hs as RecordingDoneIcon,
  b2 as ReportIcon,
  R6 as ReportItem,
  E6 as ReportItemStates,
  S6 as ReportSheet,
  C6 as ReportSheetStates,
  Qa as RetryIcon,
  Eg as ReviewCard,
  g2 as ReviewIcon,
  B6 as ReviewQueueItem,
  T6 as ReviewQueueItemStates,
  Gl as RouteIcon,
  th as RouteLine,
  nf as STEPLIST_STATE_ITEMS,
  V2 as SafetyIcon,
  fr as SaveIcon,
  Ef as SaveState,
  Vf as SaveStateStates,
  Ls as SearchField,
  Op as SearchFieldStates,
  Ns as SearchIcon,
  Ys as Section,
  I8 as SectionStates,
  rr as SegmentedControl,
  n8 as SegmentedControlStates,
  We as SelectedIcon,
  hr as SendIcon,
  O2 as ServiceAreaIcon,
  C2 as SettingsAccountIcon,
  S2 as SettingsAppIcon,
  M2 as SettingsProjectIcon,
  R2 as ShareIcon,
  Re as Sheet,
  Kp as SheetStates,
  kf as SidePanel,
  vf as SidePanelStates,
  H2 as SignOutIcon,
  oe as Skeleton,
  f8 as SkeletonStates,
  M8 as SlideToConfirm,
  S8 as SlideToConfirmStates,
  N2 as SlidersIcon,
  m6 as SlotPicker,
  u6 as SlotPickerStates,
  E2 as SortIcon,
  rf as StartArt,
  af as StartCard,
  Tg as Statement,
  Zg as StatementStates,
  Ze as StatusBadge,
  y8 as StatusBadgeStates,
  s2 as StatusScheduledIcon,
  h6 as StatusTrack,
  p6 as StatusTrackStates,
  ef as StepList,
  tf as StepListStates,
  kl as StopIcon,
  Ag as SuggestionWell,
  A6 as SupplierHeader,
  M6 as SupplierHeaderStates,
  ze as Surface,
  C8 as SurfaceStates,
  E2 as SwapFundsIcon,
  Lf as TabBar,
  $f as TabBarStates,
  Zf as TabBarTab,
  y2 as TableIcon,
  L2 as TasksIcon,
  aa as TextArea,
  qp as TextAreaStates,
  pa as TextField,
  P8 as TextFieldStates,
  df as Tile,
  cf as TileStates,
  l8 as TimePicker,
  d8 as TimePickerStates,
  If as Toast,
  Df as ToastStates,
  Fp as Toggle,
  _p as ToggleStates,
  Ka as ToneDoneIcon,
  Zo as ToneInfoIcon,
  $o as ToneNeutralIcon,
  un as ToneProblemIcon,
  As as ToneWaitingIcon,
  kp as ToolHourIcon,
  xp as ToolIdeaIcon,
  gp as ToolPricingIcon,
  Ff as ToolRow,
  _f as ToolRowStates,
  vp as ToolShareIcon,
  bp as ToolTargetIcon,
  fp as ToolsIcon,
  c2 as TransferIcon,
  Gf as TransferRow,
  Yf as TransferRowStates,
  xl as TrashIcon,
  W2 as UsedIcon,
  Np as UserCircleMinusIcon,
  Ap as UserCirclePlusIcon,
  Zp as UserPlusIcon,
  Lp as UserSwitchIcon,
  kd as VerifiedIcon,
  B2 as ViewListIcon,
  G2 as ViewsIcon,
  Nn as VoiceInput,
  A8 as VoiceInputStates,
  s6 as WeekStrip,
  i6 as WeekStripStates,
  ir as Well,
  lf as WellStates,
  Sl as WhatsappIcon,
  Ll as ZoomInIcon,
  jl as ZoomOutIcon,
  oh as ageWords,
  wi as ar,
  yi as arBase,
  Fa as captureMicroLogo,
  n0 as currentPeriod,
  lt as dateKey,
  ar as daysInMonth,
  _e as epochDays,
  Lh as formatCount,
  Ve as formatDateParts,
  $a as formatDuration,
  Dh as formatManageAge,
  ur as formatManageDate,
  Ih as formatManagePeriod,
  je as formatMoney,
  Ds as formatPeriod,
  Ci as formatTime12,
  zs as formatTimeValue,
  Bt as fromEpochDays,
  Ne as getMoneyTexts,
  L as getToken,
  a0 as isSamePeriod,
  Vh as manageAgeText,
  eh as mapsHref,
  t0 as monthEndOf,
  Is as monthStartOf,
  rn as normalizeAmount,
  ra as normalizePeriod,
  Na as offersCountWord,
  Zh as overriddenText,
  Bh as overrideTexts,
  ht as parseDateParts,
  _n as periodEnd,
  ln as pluralAr,
  In as pluralNouns,
  Sh as releaseDuration,
  Th as resetTextOverrides,
  $i as splitIsolatedRuns,
  bn as startOfToday,
  da as stepPeriod,
  Fg as swipeTransitionStyle,
  m as t,
  Bn as toInternational,
  Ee as tokens,
  Oe as useAmountVisibility,
  Ya as useDensity,
  Ig as useGhostClickShield,
  e8 as useMonthFold,
  Eh as useOpenSheetCount,
  ws as usePendingDelay,
  Vg as usePresence,
  ae as usePress,
  Rh as useSheetLayer,
  Dg as useSwipeAction,
  ys as useVisualViewport,
  Vs as weekStartOf
};
