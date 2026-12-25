import { useMemo as qe, useContext as bn, createContext as aa, useState as T, useRef as B, useCallback as me, useEffect as Q, useReducer as li, useId as it, useLayoutEffect as Be, useImperativeHandle as kr, Children as vr, isValidElement as kn, Fragment as ra } from "react";
import { jsx as t, Fragment as ee, jsxs as c } from "react/jsx-runtime";
import { flushSync as di } from "react-dom";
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
function $e(e) {
  let n = je;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const ci = {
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
}, mi = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, ui = {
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
}, hi = { ...ui, ...ci };
let vn = {};
function Rm(e) {
  vn = { ...e };
}
function Em() {
  vn = {};
}
function Im(e) {
  return vn[e];
}
function d(e, n) {
  let a = vn[e] ?? hi[e].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const cn = {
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
const pi = new Intl.PluralRules("ar");
function Vt(e, n) {
  switch (pi.select(e)) {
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
const fi = "ص", gi = "م";
function ka(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function bi(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function ki(e) {
  const { h: n, m: a } = bi(e), r = n < 12 ? fi : gi, i = n % 12 === 0 ? 12 : n % 12;
  return `${ka(i)}:${ka(a)} ${r}`;
}
const Rt = "−", Et = 3;
function vi(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(Rt), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), o = i.replace(/[^0-9]/g, "") || "0", l = (s + "000").slice(0, Et), m = BigInt(o) * 10n ** BigInt(Et) + BigInt(l || "0");
  return { negative: a, fils: m };
}
function xr(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Dm(e) {
  const n = String(e).trim(), a = n.startsWith("-") || n.startsWith(Rt), r = n.replace(/[^0-9]/g, "") || "0";
  return `${a ? Rt : ""}${xr(r)}`;
}
function xi(e) {
  const n = 10n ** BigInt(Et), a = e / n, i = `.${(e % n).toString().padStart(Et, "0")}`;
  return { int: xr(a.toString()), frac: i };
}
function ut(e, n) {
  const a = 10n ** BigInt(Et), r = e / a, i = e % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Te(e, n) {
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
  const { negative: i, fils: s } = vi(e), o = xi(s), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = n.direction ?? n.flow ?? null, h = l || m ? "" : i ? Rt : "", u = `${h}${o.int}${o.frac}`, p = l ? `${l} ${u} ${a.unit}` : `${u} ${a.unit}`;
  let f;
  return l ? f = `${l} ${ut(s, a)}` : m === "in" ? f = `${a.inWord} ${ut(s, a)}` : m === "out" ? f = `${a.outWord} ${ut(s, a)}` : m === "transfer" ? f = `${a.transferWord} ${ut(s, a)}` : m === "loss" ? f = ut(s, a) : h === Rt ? f = `${a.belowZero}${ut(s, a)}` : f = ut(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: h,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: l,
    display: p,
    aria: f
  };
}
const yr = aa({ hidden: !1 });
function It({ children: e, hidden: n = !1 }) {
  const a = qe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(yr.Provider, { value: a, children: e });
}
function Ee() {
  const { hidden: e } = bn(yr);
  return { hidden: e, visible: !e };
}
const wr = aa({ density: "regular" });
function Fm({ children: e, density: n = "regular" }) {
  const a = qe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ t(wr.Provider, { value: a, children: e });
}
function ia() {
  return bn(wr);
}
const yi = 500, wi = 100, Ni = $e("motion.press-cancel-px");
function te(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [i, s] = T(!1), o = B(null), l = B(null), m = B(!1), h = B(-1 / 0), u = me(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), p = me(() => {
    u(), o.current = null, m.current = !1, s(!1);
  }, [u]), f = me(
    (y) => {
      if (!r && !(y.pointerType === "mouse" && y.button !== 0)) {
        if (y.pointerType !== "touch" && typeof y.currentTarget.setPointerCapture == "function")
          try {
            y.currentTarget.setPointerCapture(y.pointerId);
          } catch {
          }
        o.current = { x: y.clientX, y: y.clientY }, m.current = !1, s(!0), a && (l.current = setTimeout(() => {
          m.current = !0, a();
        }, yi));
      }
    },
    [r, a]
  ), g = me(
    (y) => {
      if (!i || o.current === null) return;
      const b = y.clientX - o.current.x, v = y.clientY - o.current.y;
      Math.hypot(b, v) > Ni && p();
    },
    [i, p]
  ), x = me(
    (y) => {
      if (h.current = Date.now(), !i) return;
      const b = m.current;
      p(), !b && !r && n?.();
    },
    [i, r, n, p]
  ), k = me(
    (y) => {
      h.current = Date.now(), p();
    },
    [p]
  ), w = me(
    (y) => {
      r || y.detail === 0 && (Date.now() - h.current < wi || n?.());
    },
    [r, n]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: f,
      onPointerMove: g,
      onPointerUp: x,
      onPointerCancel: k,
      onClick: w
    }
  };
}
const Ai = /(\+962[\d\s]{6,}|\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7}|\d{1,2}:\d{2}|\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/g;
function Si(e) {
  const n = [];
  let a = 0;
  for (const r of e.matchAll(Ai)) {
    const i = r.index ?? 0;
    i > a && n.push({ text: e.slice(a, i), isolated: !1 }), n.push({ text: r[0], isolated: !0 }), a = i + r[0].length;
  }
  return a < e.length && n.push({ text: e.slice(a), isolated: !1 }), n;
}
function ue({ text: e }) {
  const n = Si(e);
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
const Pi = 3, Mi = 10, Hi = 150, Ci = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : qn(window.visualViewport);
function qn(e) {
  const n = e.height, a = e.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function Nr() {
  const [e, n] = T(Ci);
  return Q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(qn(a));
    let i = 0, s = 0, o = 0, l = null, m = null;
    const h = () => {
      const u = qn(a);
      (!m || u.height !== m.height || u.offsetTop !== m.offsetTop || u.keyboardHeight !== m.keyboardHeight || u.scale !== m.scale) && (m = u, n(u));
      const p = `${u.height}|${u.offsetTop}|${u.keyboardHeight}`;
      s = p === l ? s + 1 : 0, l = p, o += 1;
      const f = window.innerHeight === u.height + u.offsetTop;
      !(u.keyboardHeight > 0 ? s >= Mi : f && s >= Pi) && o < Hi && (i = requestAnimationFrame(h));
    };
    return i = requestAnimationFrame(h), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function Ar(e) {
  const [n, a] = T(!1);
  return Q(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), je.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
const sa = aa({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Bi(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function _m({ children: e }) {
  const [n, a] = li(Bi, []), r = me((o) => a({ type: "register", id: o }), []), i = me((o) => a({ type: "unregister", id: o }), []), s = qe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ t(sa.Provider, { value: s, children: e });
}
function Om() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = bn(sa), r = it();
  Be(() => (n(r), () => a(r)), [r, n, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function qm() {
  const { sheetIds: e } = bn(sa);
  return e.length;
}
function zm(e) {
  return d(e.key, e.vars);
}
const Ti = "–";
function zn(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const Wn = (e) => e < 10 ? `0${e}` : String(e);
function va(e) {
  const n = zn(e);
  return n ? `${Wn(n.day)}/${Wn(n.month)}/${n.year}` : e;
}
function Wm(e) {
  const n = va(e.start);
  switch (e.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${Ti} ${va(e.end ?? e.start)}`;
    case "month": {
      const a = zn(e.start);
      return a ? `${Wn(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = zn(e.start);
      return a ? String(a.year) : n;
    }
  }
}
function Um(e) {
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
const Zi = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Ft({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Zi
    }
  );
}
const ji = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ji[n]
    }
  );
}
const Li = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Li[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Xm({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Vi[n]
    }
  );
}
const Ri = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: Ri[n]
    }
  );
}
const Ei = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Ii({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: qi[n]
    }
  );
}
const zi = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: zi[n]
    }
  );
}
const Wi = {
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
      children: Wi[n]
    }
  );
}
const Ui = {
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
      children: Ui[n]
    }
  );
}
const Gi = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Fe({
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
      children: Gi[n]
    }
  );
}
const Yi = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Sr({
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
      children: Yi[n]
    }
  );
}
const Xi = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function ft({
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
function mt({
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
      children: Qi[n]
    }
  );
}
const Ji = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: Ji[n]
    }
  );
}
const es = {
  regular: /* @__PURE__ */ t("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      children: es[n]
    }
  );
}
const ts = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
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
      children: ts[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      children: ns[n]
    }
  );
}
const as = {
  regular: /* @__PURE__ */ t("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      children: as[n]
    }
  );
}
const rs = {
  regular: /* @__PURE__ */ t("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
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
      children: rs[n]
    }
  );
}
const is = {
  regular: /* @__PURE__ */ t("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: is[n]
    }
  );
}
const ss = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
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
      children: ss[n]
    }
  );
}
const os = {
  regular: /* @__PURE__ */ t("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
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
      children: os[n]
    }
  );
}
const ls = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: ls[n]
    }
  );
}
const ds = {
  regular: /* @__PURE__ */ t("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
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
      children: ds[n]
    }
  );
}
const cs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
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
      children: cs[n]
    }
  );
}
const ms = {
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
      children: ms[n]
    }
  );
}
const us = {
  regular: /* @__PURE__ */ t("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function hs({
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
      children: us[n]
    }
  );
}
const ps = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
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
      children: ps[n]
    }
  );
}
const fs = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function pu({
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
      children: fs[n]
    }
  );
}
const gs = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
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
      children: gs[n]
    }
  );
}
const bs = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: bs[n]
    }
  );
}
const ks = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function oa({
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
      children: ks[n]
    }
  );
}
const vs = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Pr({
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
      children: vs[n]
    }
  );
}
const xs = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Dt({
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
      children: xs[n]
    }
  );
}
const ys = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function ws({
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
      children: ys[n]
    }
  );
}
const Ns = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function As({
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
      children: Ns[n]
    }
  );
}
const Ss = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Ps({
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
      children: Ss[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function la({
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
      children: Ms[n]
    }
  );
}
const Hs = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Mr({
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
      children: Hs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function mn({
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
      children: Cs[n]
    }
  );
}
const Bs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Hr({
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
      children: Bs[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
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
      children: Ts[n]
    }
  );
}
const Zs = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function js({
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
      children: Zs[n]
    }
  );
}
const Ls = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function $s({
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
      children: Ls[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function xn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Cr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Fs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: _s[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function qs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const zs = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: zs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      children: Ws[n]
    }
  );
}
const Us = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      children: Us[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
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
      children: Gs[n]
    }
  );
}
const Ys = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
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
      children: Ys[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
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
      children: Xs[n]
    }
  );
}
const Ks = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ks[n]
    }
  );
}
const Qs = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Js({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const eo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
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
      children: eo[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function _t({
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function yn({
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
const io = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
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
      children: io[n]
    }
  );
}
const so = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Br({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function lo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const co = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function mo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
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
      children: uo[n]
    }
  );
}
const ho = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: go[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Mu({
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
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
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
      children: xo[n]
    }
  );
}
const yo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function wo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const No = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ao({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const So = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Po({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Mo = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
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
      children: Mo[n]
    }
  );
}
const Ho = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Co({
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
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function To({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Zo = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: Zo[n]
    }
  );
}
const jo = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Tu({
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
const Lo = {
  regular: /* @__PURE__ */ t("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function $o({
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
      children: Lo[n]
    }
  );
}
const Vo = {
  fill: /* @__PURE__ */ t("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ t("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ t("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function Un({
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
      children: Vo[n]
    }
  );
}
const Ro = {
  regular: /* @__PURE__ */ t("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function ya({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Eo = {
  bold: /* @__PURE__ */ t("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function Io({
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
      children: Eo[n]
    }
  );
}
const Do = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Do[n]
    }
  );
}
const Fo = {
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
      children: Fo[n]
    }
  );
}
const _o = {
  regular: /* @__PURE__ */ t("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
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
      children: _o[n]
    }
  );
}
const Oo = {
  regular: /* @__PURE__ */ t("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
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
      children: Oo[n]
    }
  );
}
const qo = {
  regular: /* @__PURE__ */ t("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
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
      children: qo[n]
    }
  );
}
const zo = {
  regular: /* @__PURE__ */ t("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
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
      children: zo[n]
    }
  );
}
const Wo = {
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
      children: Wo[n]
    }
  );
}
const Uo = {
  regular: /* @__PURE__ */ t("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function ma({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
      children: Go[n]
    }
  );
}
const Yo = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Yo[n]
    }
  );
}
const Xo = {
  regular: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function wa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function Qo({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Jo = {
  regular: /* @__PURE__ */ t("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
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
      children: Jo[n]
    }
  );
}
const el = {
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
      children: el[n]
    }
  );
}
const tl = {
  regular: /* @__PURE__ */ t("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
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
      children: tl[n]
    }
  );
}
const nl = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function al({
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
      children: nl[n]
    }
  );
}
const rl = {
  regular: /* @__PURE__ */ t("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function qu({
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
      children: rl[n]
    }
  );
}
const il = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" })
};
function sl({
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
      children: il[n]
    }
  );
}
const ol = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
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
      children: ol[n]
    }
  );
}
const ll = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function dl({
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
      children: ll[n]
    }
  );
}
const cl = {
  fill: /* @__PURE__ */ t("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Wu({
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
      children: cl[n]
    }
  );
}
const ml = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      children: ml[n]
    }
  );
}
const ul = {
  regular: /* @__PURE__ */ t("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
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
      children: ul[n]
    }
  );
}
const hl = {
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
      children: hl[n]
    }
  );
}
const pl = {
  regular: /* @__PURE__ */ t("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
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
      children: pl[n]
    }
  );
}
const fl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ku({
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
      children: fl[n]
    }
  );
}
const gl = {
  regular: /* @__PURE__ */ t("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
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
      children: gl[n]
    }
  );
}
const bl = {
  regular: /* @__PURE__ */ t("path", { d: "M88,104H40a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V76.69L62.63,62.06A95.43,95.43,0,0,1,130,33.94h.53a95.36,95.36,0,0,1,67.07,27.33,8,8,0,0,1-11.18,11.44,79.52,79.52,0,0,0-55.89-22.77h-.45A79.56,79.56,0,0,0,73.94,73.37L59.31,88H88a8,8,0,0,1,0,16Zm128,48H168a8,8,0,0,0,0,16h28.69l-14.63,14.63a79.56,79.56,0,0,1-56.13,23.43h-.45a79.52,79.52,0,0,1-55.89-22.77,8,8,0,1,0-11.18,11.44,95.36,95.36,0,0,0,67.07,27.33H126a95.43,95.43,0,0,0,67.36-28.12L208,179.31V208a8,8,0,0,0,16,0V160A8,8,0,0,0,216,152Z" })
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
      children: bl[n]
    }
  );
}
const kl = {
  regular: /* @__PURE__ */ t("path", { d: "M116,176a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h28A8,8,0,0,1,116,176Zm60-8H148a8,8,0,0,0,0,16h28a8,8,0,0,0,0-16Zm64,48a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16h8V88a8,8,0,0,1,12.8-6.4L96,120V88a8,8,0,0,1,12.8-6.4l38.74,29.05L159.1,29.74A16.08,16.08,0,0,1,174.94,16h18.12A16.08,16.08,0,0,1,208.9,29.74l15,105.13s.08.78.08,1.13v72h8A8,8,0,0,1,240,216Zm-77.86-94.4,8.53,6.4h36.11L193.06,32H174.94ZM48,208H208V144H168a8,8,0,0,1-4.8-1.6l-14.4-10.8,0,0L112,104v32a8,8,0,0,1-12.8,6.4L48,104Z" })
};
function eh({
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
      children: kl[n]
    }
  );
}
const vl = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function th({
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
      children: vl[n]
    }
  );
}
const xl = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      children: xl[n]
    }
  );
}
const yl = {
  regular: /* @__PURE__ */ t("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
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
      children: yl[n]
    }
  );
}
const wl = {
  regular: /* @__PURE__ */ t("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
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
      children: wl[n]
    }
  );
}
const Nl = {
  regular: /* @__PURE__ */ t("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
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
      children: Nl[n]
    }
  );
}
const Al = {
  regular: /* @__PURE__ */ t("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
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
      children: Al[n]
    }
  );
}
const Sl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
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
      children: Sl[n]
    }
  );
}
const Pl = {
  regular: /* @__PURE__ */ t("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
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
      children: Pl[n]
    }
  );
}
const Ml = {
  regular: /* @__PURE__ */ t("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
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
      children: Ml[n]
    }
  );
}
const Hl = {
  regular: /* @__PURE__ */ t("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
};
function ch({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Cl = {
  regular: /* @__PURE__ */ t("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function mh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Bl = {
  regular: /* @__PURE__ */ t("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
};
function uh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Tl = {
  regular: /* @__PURE__ */ t("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
};
function hh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function ph({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const jl = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function fh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
};
function gh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
};
function bh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
  regular: /* @__PURE__ */ t("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
};
function kh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Vl[n]
    }
  );
}
const Rl = {
  regular: /* @__PURE__ */ t("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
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
      children: Rl[n]
    }
  );
}
const El = {
  regular: /* @__PURE__ */ t("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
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
      children: El[n]
    }
  );
}
const Il = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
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
      children: Il[n]
    }
  );
}
const Dl = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Fl({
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
const _l = {
  bold: /* @__PURE__ */ t("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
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
      children: _l[n]
    }
  );
}
const ql = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function zl({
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
      children: ql[n]
    }
  );
}
const Wl = {
  bold: /* @__PURE__ */ t("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Ul({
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
      children: Wl[n]
    }
  );
}
const Gl = {
  bold: /* @__PURE__ */ t("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Yl({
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
      children: Gl[n]
    }
  );
}
const Xl = {
  bold: /* @__PURE__ */ t("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function Kl({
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
      children: Xl[n]
    }
  );
}
const Ql = {
  bold: /* @__PURE__ */ t("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Jl({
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
      children: Ql[n]
    }
  );
}
const ed = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function td({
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
      children: ed[n]
    }
  );
}
const nd = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function ad({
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
      children: nd[n]
    }
  );
}
const rd = {
  regular: /* @__PURE__ */ t("path", { d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: rd[n]
    }
  );
}
const id = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: id[n]
    }
  );
}
const sd = {
  regular: /* @__PURE__ */ t("path", { d: "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z" })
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
      children: sd[n]
    }
  );
}
const od = {
  regular: /* @__PURE__ */ t("path", { d: "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z" })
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
      children: od[n]
    }
  );
}
const ld = {
  regular: /* @__PURE__ */ t("path", { d: "M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z" })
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
      children: ld[n]
    }
  );
}
const dd = {
  regular: /* @__PURE__ */ t("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" })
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
      children: dd[n]
    }
  );
}
const cd = {
  regular: /* @__PURE__ */ t("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" })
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
      children: cd[n]
    }
  );
}
const md = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z" })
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
      children: md[n]
    }
  );
}
const ud = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H176A8,8,0,0,1,168,56Zm58.08,37.33a103.93,103.93,0,1,1-80.76-67.89,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A88,88,0,0,0,211,98.67a8,8,0,0,1,15.09-5.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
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
      children: ud[n]
    }
  );
}
const hd = {
  regular: /* @__PURE__ */ t("path", { d: "M168,56a8,8,0,0,1,8-8h16V32a8,8,0,0,1,16,0V48h16a8,8,0,0,1,0,16H208V80a8,8,0,0,1-16,0V64H176A8,8,0,0,1,168,56Zm62.56,54.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.66,79.66,0,0,1,36.06,28.75A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a87.57,87.57,0,0,0,53.92-18.5,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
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
      children: hd[n]
    }
  );
}
const pd = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z" })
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
      children: pd[n]
    }
  );
}
const fd = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Tr({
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
      children: fd[n]
    }
  );
}
const gd = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z" })
};
function bd({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const kd = {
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
      children: kd[n]
    }
  );
}
const vd = {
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
      children: vd[n]
    }
  );
}
const xd = /* @__PURE__ */ t("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }), yd = /* @__PURE__ */ t("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" });
function Zr({ size: e = 28, className: n, ...a }) {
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
        /* @__PURE__ */ t("g", { fill: "currentColor", children: xd }),
        /* @__PURE__ */ t("g", { fill: "var(--mds-color-on-dark)", children: yd })
      ]
    }
  );
}
const wd = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.4,24.4,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,77.66a8,8,0,0,1,11.32-11.32L184,84.69V24a8,8,0,0,1,16,0V84.69l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0Z" })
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
      children: wd[n]
    }
  );
}
const Nd = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a7.35,7.35,0,0,0,1.2-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM40,200H16V160H40Zm179.43-31.79-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM154.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L200,43.31V104a8,8,0,0,1-16,0V43.31L165.66,61.66A8,8,0,0,1,154.34,61.66Z" })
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
      children: Nd[n]
    }
  );
}
const Ad = {
  regular: /* @__PURE__ */ t("path", { d: "M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z" })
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
      children: Ad[n]
    }
  );
}
const Sd = {
  regular: /* @__PURE__ */ t("path", { d: "M240,112H211.31L168,68.69A15.86,15.86,0,0,0,156.69,64H44.28A16,16,0,0,0,31,71.12L1.34,115.56A8.07,8.07,0,0,0,0,120v48a16,16,0,0,0,16,16H33a32,32,0,0,0,62,0h66a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V128A16,16,0,0,0,240,112ZM44.28,80H156.69l32,32H23ZM64,192a16,16,0,1,1,16-16A16,16,0,0,1,64,192Zm128,0a16,16,0,1,1,16-16A16,16,0,0,1,192,192Zm48-24H223a32,32,0,0,0-62,0H95a32,32,0,0,0-62,0H16V128H240Z" })
};
function Vh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Pd = {
  regular: /* @__PURE__ */ t("path", { d: "M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z" })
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
      children: Pd[n]
    }
  );
}
const Md = {
  regular: /* @__PURE__ */ t("path", { d: "M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" })
};
function Eh({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Hd = {
  regular: /* @__PURE__ */ t("path", { d: "M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z" })
};
function Ih({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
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
const Cd = {
  regular: /* @__PURE__ */ t("path", { d: "M253.66,133.66l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L216,132.69V128A88,88,0,0,0,56.49,76.67a8,8,0,0,1-13-9.34A104,104,0,0,1,232,128v4.69l10.34-10.35a8,8,0,0,1,11.32,11.32Zm-41.18,55A104,104,0,0,1,24,128v-4.69L13.66,133.66A8,8,0,0,1,2.34,122.34l24-24a8,8,0,0,1,11.32,0l24,24a8,8,0,0,1-11.32,11.32L40,123.31V128a87.62,87.62,0,0,0,22.24,58.41A79.66,79.66,0,0,1,98.3,157.66a48,48,0,1,1,59.4,0,79.59,79.59,0,0,1,36.08,28.78,89.68,89.68,0,0,0,5.71-7.11,8,8,0,0,1,13,9.34ZM128,152a32,32,0,1,0-32-32A32,32,0,0,0,128,152Zm0,64a88.2,88.2,0,0,0,53.92-18.49,64,64,0,0,0-107.84,0A87.57,87.57,0,0,0,128,216Z" })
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
      children: Cd[n]
    }
  );
}
const Fh = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport", "money-review"], Na = 1632, Bd = 1641, Td = 1643;
function $t(e) {
  let n = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= Na && s <= Bd) {
      const o = String(s - Na);
      n = r(n, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === Td || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
const Ae = {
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
}, nt = Ae.brand.invite, on = Ae.exit.sm;
function Zd() {
  return {
    "--ds-motion-invite-idle": `${nt.idle}ms`,
    "--ds-motion-invite-max-wait": `${nt["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${nt.ms}ms`,
    "--ds-motion-invite-signal-extra": `${nt["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${nt.offset}px`,
    "--ds-motion-exit-sm": `${on}ms`
  };
}
function Ot(e, n = {}) {
  const { onAnchor: a = !1, enabled: r = !0, raw: i } = n, [s, o] = T(e), [l, m] = T(i), [h, u] = T(null);
  if (s !== e) {
    if (r) {
      const f = e != null && s !== null && s !== void 0 ? e > s ? "up" : "down" : "up", g = l ?? null;
      u((x) => ({ n: (x?.n ?? 0) + 1, dir: f, from: g }));
    }
    o(e), m(i);
  }
  const p = h?.n ?? null;
  return Q(() => {
    if (p === null) return;
    const f = window.setTimeout(() => u(null), Ae.value.flash + 240);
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
function qt(e) {
  if (typeof e == "number" || e == null) return e;
  const n = $t(e);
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
  size: l = "md",
  unit: m = "shown",
  fils: h = "default",
  state: u = "idle",
  disabled: p = !1,
  className: f,
  id: g,
  style: x,
  ref: k,
  ...w
}) {
  const { hidden: y } = Ee(), b = y && e !== null && e !== void 0, v = typeof e == "number" ? e < 0 : typeof e == "string" ? e.trim().startsWith("-") || e.trim().startsWith("−") : !1;
  let N = i !== "none" ? i : n ?? "none";
  N !== "none" && (v || b) && (v && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0)."), N = "none");
  const A = N !== "none" ? N : void 0, M = Te(e, { direction: A, debt: a, hidden: b, texts: xe() }), H = r ? Te(e, { debt: r, hidden: b, texts: xe() }).aria : M.aria, S = !M.missing && !M.hidden && M.sign === "" && M.int === "0", P = l !== "inherit" && !M.missing && !M.hidden && (M.int + M.frac).length > 7, C = Ot(qt(e), {
    enabled: !b && u !== "loading",
    raw: e
  }), V = [
    "mds-money",
    `mds-money--${l}`,
    l === "lg" ? "mds-number-lg" : "",
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    N === "in" && !S ? "mds-money--in" : "",
    N === "out" && !S ? "mds-money--out" : "",
    N === "transfer" && !S ? "mds-money--transfer" : "",
    N === "loss" && !S ? "mds-money--loss" : "",
    M.sign === "−" ? "mds-money--below" : "",
    b ? "mds-money--hidden" : "",
    /* القرار 88 (بطاقات المال §6): the small fils ride their own class —
     * CSS owns the 68%/500/0.9 and the one-color rest (§5's ordinary
     * text-secondary steps aside; «جزء من المبلغ»). */
    h === "small" ? "mds-money--fils-small" : "",
    /* §8-1: the step-down rides EVERY size now — md 16→14 (label-strong)
       joins lg 28→22 and hero 40→28: «1,472.000 د» never leaves its tile
       nor drops below the name (the §8-2 200% row measurement). */
    P ? "mds-money--shrunk" : "",
    s ? "mds-money--muted" : "",
    o ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  if (Q(() => {
    if (N === "none" || !k || typeof k == "function") return;
    k.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).");
  }, [N, k]), u === "loading")
    return /* @__PURE__ */ t("span", { ref: k, id: g, style: x, className: V, "aria-busy": "true", "data-ds-check": "money", ...w, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) });
  const E = (j) => {
    const R = j === e ? M : Te(j, { direction: A, debt: a, hidden: b, texts: xe() });
    return jd(R, { hidden: b, unknown: o, unitShown: m !== "none" });
  };
  return /* @__PURE__ */ c("span", { ref: k, id: g, style: x, className: V, "data-ds-check": "money", ...w, children: [
    /* @__PURE__ */ c(
      "span",
      {
        className: ["mds-money-visual", C.n !== null ? "mds-value-swap" : ""].filter(Boolean).join(" "),
        "aria-hidden": "true",
        ...C.attrs,
        children: [
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-old", children: E(C.from ?? null) }, `o${C.n}`) : null,
          /* @__PURE__ */ t("span", { className: "mds-money-visual mds-value-swap-new", children: E(e) }, `n${C.n ?? 0}`),
          C.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${C.n}`) : null
        ]
      },
      b ? "hidden" : "shown"
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: b || !o ? H : d("l.unknown_balance") })
  ] });
}
function jd(e, n) {
  const a = n.unitShown !== !1;
  return /* @__PURE__ */ c(ee, { children: [
    e.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: e.debtWord }) : null,
    !n.hidden && n.unknown ? /* @__PURE__ */ t("span", { className: "mds-money-unknown-text", children: d("l.unknown_balance") }) : e.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: xe().missingGlyph }) : /* @__PURE__ */ c(ee, { children: [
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
const _h = [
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
function Aa({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const { hidden: m, visible: h } = Ee(), u = m ? Oi : Fi, p = d(m ? "button.showAmounts" : "button.hideAmounts"), f = [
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
      ...l,
      type: "button",
      className: f,
      "aria-label": p,
      disabled: n,
      onClick: () => e?.(!h),
      children: /* @__PURE__ */ t(u, { size: 24 })
    }
  );
}
const Oh = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function qh({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: l,
  style: m,
  ref: h,
  "aria-label": u,
  ...p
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
  return /* @__PURE__ */ c("label", { ref: h, id: l, style: m, className: f, "data-ds-check": "checkbox", ...p, children: [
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
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const zh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function wn() {
  return typeof document < "u" && document.documentElement.getAttribute("data-ds-motion-reduced") === "true" ? !0 : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function jr() {
  return typeof document < "u" ? document.documentElement.getAttribute("data-ds-motion-tier") === "light" : !1;
}
function Lr(e) {
  const n = B(/* @__PURE__ */ new Map());
  Be(() => {
    const a = e.current;
    if (!a) return;
    if (wn() || jr()) {
      const o = /* @__PURE__ */ new Map();
      a.querySelectorAll("[data-flip-key]").forEach((l) => {
        const m = l.getAttribute("data-flip-key");
        m && o.set(m, l.getBoundingClientRect().top);
      }), n.current = o;
      return;
    }
    const r = /* @__PURE__ */ new Map(), i = a.querySelectorAll("[data-flip-key]");
    i.forEach((o) => {
      const l = o.getAttribute("data-flip-key");
      l && r.set(l, o.getBoundingClientRect().top);
    });
    const s = n.current;
    i.forEach((o) => {
      const l = o.getAttribute("data-flip-key");
      if (!l) return;
      const m = s.get(l), h = r.get(l);
      if (m === void 0 || h === void 0) return;
      const u = m - h;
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
const Ld = "clip-path var(--mds-motion-duration-md) var(--mds-motion-ease-micro)";
function Sa(e) {
  if (typeof requestAnimationFrame == "function") {
    const a = requestAnimationFrame(e);
    return () => window.cancelAnimationFrame(a);
  }
  const n = window.setTimeout(e, 0);
  return () => window.clearTimeout(n);
}
function Nn({
  open: e,
  containerRef: n,
  collapsible: a = !0,
  clipRadiusVar: r
}) {
  const [i, s] = T(null), [o, l] = T(null), [m, h] = T(null), u = B(null), p = B(null);
  if (o !== e) {
    const x = o === null;
    l(e), x || s(e ? "grow" : a ? "shrink" : null);
  }
  Be(() => {
    if (i === null) {
      const x = n.current;
      x && (u.current = x.getBoundingClientRect().height);
    }
  }), Be(() => {
    if (i === null) return;
    const x = n.current, k = wn() || jr(), w = (S, P) => `inset(0 0 ${Math.max(Math.round(P), 0)}px 0${S})`;
    if (k) {
      const S = window.setTimeout(() => s(null), Ae.duration.xs + 80);
      return () => window.clearTimeout(S);
    }
    if (!x) {
      const S = window.setTimeout(() => s(null), Ae.duration.sm + 60);
      return () => window.clearTimeout(S);
    }
    if (i === "grow") {
      const S = u.current ?? x.getBoundingClientRect().height, P = x.getBoundingClientRect().height;
      p.current = { h0: S, h1: P };
      const C = Math.max(P - S, 0), V = r ? ` round var(${r})` : "";
      if (C < 1) {
        const R = window.setTimeout(() => s(null), Ae.duration.sm + 80);
        return () => window.clearTimeout(R);
      }
      h({ inset: w(V, C), animate: !1 });
      let E = () => {
      }, j = 0;
      return E = Sa(() => {
        h({ inset: w(V, 0), animate: !0 }), j = window.setTimeout(() => {
          h(null), s(null);
        }, Ae.duration.md + 40);
      }), () => {
        E(), window.clearTimeout(j);
      };
    }
    const y = x.getBoundingClientRect().height, b = p.current?.h0 ?? y, v = Math.max(y - b, 0), N = r ? ` round var(${r})` : "";
    let A = () => {
    }, M = 0, H = 0;
    return v < 1 ? (M = window.setTimeout(() => {
      h(null), s(null);
    }, Ae.exit.sm + 40), () => window.clearTimeout(M)) : (M = window.setTimeout(() => {
      h({ inset: w(N, 0), animate: !1 }), A = Sa(() => {
        h({ inset: w(N, v), animate: !0 }), H = window.setTimeout(() => {
          h(null), s(null);
        }, Ae.duration.md + 40);
      });
    }, Ae.exit.sm), () => {
      window.clearTimeout(M), A(), window.clearTimeout(H);
    });
  }, [i, n, r]);
  const f = m ? {
    clipPath: m.inset,
    ...m.animate ? { transition: Ld } : { transition: "none" }
  } : void 0;
  return { phase: i === "grow" ? "growing" : i === "shrink" ? "shrinking" : e ? "open" : "collapsed", clipStyle: f, holding: i === "shrink" };
}
function $d({
  item: e,
  selected: n,
  disabled: a,
  groupName: r,
  onChange: i
}) {
  const s = B(null), o = n && e.reveal !== void 0, { phase: l, clipStyle: m } = Nn({
    open: o,
    containerRef: s,
    collapsible: !1
  });
  return /* @__PURE__ */ c(
    "div",
    {
      className: "mds-radio-item",
      "data-ds-check": "radio",
      "data-ds-expand": l,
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
            /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: ue({ text: e.label }) }),
            e.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: e.caption }) : null
          ] })
        ] }),
        o ? /* @__PURE__ */ t("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ t("div", { className: "mds-radio-reveal-content", "data-ds-expand-content": "", children: e.reveal }) }) : null
      ]
    }
  );
}
function Wh({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = it(), f = B(null);
  Lr(f);
  const g = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: l, style: m, className: g, "data-ds-check": "radio", ...u, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: ue({ text: e }) }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, ref: f, children: n.map((x) => /* @__PURE__ */ t(
      $d,
      {
        item: x,
        selected: x.value === a,
        disabled: i,
        groupName: p,
        onChange: r
      },
      x.value
    )) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Uh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function Gh({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: o, style: l, className: u, "data-ds-check": "toggle", ...h, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: i,
        onChange: (p) => r?.(p.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(Fe, { size: 14 }) }) }) })
  ] });
}
const Yh = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function $r({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = a.length > 0, p = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: p, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ t(Sr, { size: 20 }),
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
      Vd,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Vd({ onClear: e }) {
  const { isPressed: n, pressProps: a } = te({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(ft, { size: 20 })
    }
  );
}
const Xh = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function An({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const g = it(), x = qe(() => `${g}-error`, [g]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: h, style: u, className: k, "data-ds-check": "text-area", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? g, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: p,
        id: h ?? g,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? x : void 0,
        enterKeyHint: "enter",
        onChange: (w) => r?.(w.target.value),
        onInput: (w) => {
          const y = w.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ c("span", { id: x, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(mt, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n ? ue({ text: n }) : null })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: ue({ text: n }) }) }) : null
  ] });
}
const Kh = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
];
function Vr({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: l,
  id: m,
  style: h,
  ref: u,
  useSystemKeyboard: p = !0,
  allowZero: f = !1,
  ...g
}) {
  const [x, k] = T(!1), w = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), y = x || a === "" ? a : (() => {
    const N = Te(a, { texts: xe() });
    return N.int + N.frac;
  })(), b = (N) => N === "" || !/^[0.]+$/.test(N) ? !1 : !f, v = (N) => {
    if (N.includes("-") || N.includes("−")) return;
    const A = $t(N);
    b(A) || r?.(A);
  };
  return /* @__PURE__ */ c("div", { id: m, style: h, className: w, "data-ds-check": "amount-field", ...g, children: [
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
            y.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: p ? "decimal" : "none",
          enterKeyHint: "next",
          value: y,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => k(!0),
          onBlur: () => k(!1),
          "data-long": y.length > 13 ? "true" : void 0,
          onChange: (N) => v(N.target.value)
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: xe().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Qh = [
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
function Xe({ value: e, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: o } = te({ onPress: i, disabled: r }), l = [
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
function Rd({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = te({ onPress: a, onLongPress: r, disabled: n }), o = [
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
      "aria-label": d("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t(Js, { size: 24 })
    }
  );
}
function Rr({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const h = e.includes("."), u = h ? (e.split(".")[1] ?? "").length : 0, p = h && u >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), g = (x) => r || x === "." && h || x !== "." && p;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": e,
      "data-ds-check": "amount-keypad",
      ...m,
      children: [
        /* @__PURE__ */ t(Xe, { value: "1", label: Ye[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: g("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(Xe, { value: "2", label: Ye[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: g("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(Xe, { value: "3", label: Ye[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: g("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          Rd,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(Xe, { value: "4", label: Ye[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: g("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(Xe, { value: "5", label: Ye[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: g("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(Xe, { value: "6", label: Ye[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: g("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(Xe, { value: "7", label: Ye[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: g("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(Xe, { value: "8", label: Ye[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: g("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(Xe, { value: "9", label: Ye[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: g("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(Xe, { value: ".", label: Ye["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: g("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(Xe, { value: "0", label: Ye[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: g("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(Xe, { value: "000", label: Ye["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: g("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Jh = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], ht = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function e2({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const h = [
    "mds-movement-type",
    i
  ].filter(Boolean).join(" "), u = (p, f) => {
    const g = p === void 0 ? -1 : ht.findIndex((x) => x.value === p);
    return ht[(g + f + ht.length) % ht.length] ?? ht[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      className: h,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": e ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: ht.map((p) => /* @__PURE__ */ t(
          Ed,
          {
            segment: p,
            selected: p.value === e,
            disabled: a,
            onChange: n,
            walk: u
          },
          p.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function Ed({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: o } = te({ onPress: () => r?.(e.value), disabled: a }), l = [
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
      className: l,
      "aria-checked": n,
      "aria-label": d(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const h = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        m.preventDefault();
        const u = i(e.value, h);
        r?.(u.value);
        const p = m.currentTarget.parentElement;
        (p ? Array.from(p.querySelectorAll('[role="radio"]')) : [])[ht.findIndex((g) => g.value === u.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: d(e.word) })
    }
  );
}
const t2 = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function Ce({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: o,
  id: l,
  style: m,
  ref: h,
  children: u,
  ...p
}) {
  const { isPressed: f, pressProps: g } = te({ onPress: n, onLongPress: a, disabled: r }), { density: x } = ia(), w = [
    "mds-icon-button",
    (i ?? x) === "large" ? "mds-icon-button--large" : "",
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
        ref: h,
        id: l,
        style: m,
        "data-ds-check": "icon-button",
        ...g,
        ...p,
        type: "button",
        className: w,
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
const n2 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function Se({
  variant: e = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: o = "idle",
  onSaveShown: l,
  leading: m,
  trailing: h,
  onPress: u,
  onLongPress: p,
  disabled: f = !1,
  className: g,
  id: x,
  style: k,
  ref: w,
  children: y,
  ...b
}) {
  const v = o === "sending", N = s || v, { isPressed: A, pressProps: M } = te({
    onPress: u,
    onLongPress: p,
    disabled: f || N
  }), H = Ar(N), S = o === "saved", P = B(l);
  Q(() => {
    P.current = l;
  }, [l]);
  const C = B({ timer: null, fired: !0 });
  Q(() => {
    if (!S || C.current.timer !== null && !C.current.fired) return;
    const R = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, $ = R ? je.motion["save-hold-reduced"] : je.motion["save-hold"], I = R ? $ : je.motion["check-draw"] + $, K = { timer: null, fired: !1 };
    K.timer = window.setTimeout(() => {
      K.fired = !0, C.current = { timer: null, fired: !0 }, P.current?.();
    }, I), C.current = K;
  }, [S]), Q(() => {
    o === "failed" && C.current.timer !== null && !C.current.fired && (window.clearTimeout(C.current.timer), C.current = { timer: null, fired: !0 });
  }, [o]);
  const V = ia().density, E = i ?? V, j = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    E === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && e === "secondary" ? "mds-button--tone-anchor" : "",
    A ? "mds-button--pressed" : "",
    v ? "mds-button--saving" : "",
    S ? "mds-button--saved" : "",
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
        id: x,
        style: k,
        "data-ds-check": "button",
        ...M,
        ...b,
        type: "button",
        className: j,
        disabled: f,
        "aria-busy": N || void 0,
        children: [
          H && !v ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : m ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: m }) : null,
          /* @__PURE__ */ t("span", { className: "mds-button-label", children: y }),
          h ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: h }) : null,
          v && H ? (
            /* ح24: the spinner replaces the LABEL — the label keeps its box
                (hidden) so the width never moves (criterion 1). */
            /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-button-spinner" }) })
          ) : null,
          S ? (
            /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
                revealed by the check-draw clip — left to right, never
                mirrored; reduced motion lands it complete. The polite
                announcement rides sr.saved. */
            /* @__PURE__ */ c(ee, { children: [
              /* @__PURE__ */ t("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 20, className: "mds-button-check" }) }),
              /* @__PURE__ */ t("span", { className: "mds-visually-hidden", role: "status", children: d("sr.saved") })
            ] })
          ) : null
        ]
      }
    )
  );
}
const a2 = [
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
], ua = /* @__PURE__ */ new Set();
function Id(e) {
  ua.add(e);
}
function Dd(e) {
  ua.delete(e);
}
function Fd() {
  return ua.size;
}
const Tt = /* @__PURE__ */ new Set(), Er = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Er.seen = !0;
  },
  !0
);
const ln = { until: 0 }, _d = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    ln.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (e) => {
    performance.now() > ln.until || (ln.until = 0, !e.isTrusted) || e.target?.closest?.(".mds-sheet") || (e.stopImmediatePropagation(), e.preventDefault());
  },
  !0
));
function Ze({
  label: e,
  accessibilityLabel: n,
  variant: a = "detail",
  size: r = "auto",
  children: i,
  pages: s,
  onPageChange: o,
  header: l,
  headerActions: m,
  hideClose: h = !1,
  onDismiss: u,
  onClosed: p,
  className: f,
  id: g,
  style: x,
  ref: k,
  ...w
}) {
  const y = r === "full", b = B(null), v = B(null), [N, A] = T(0), [M, H] = T(!1), [S, P] = T(!1), [C, V] = T(!1), E = B(0), j = B(0), R = B(0), $ = B(null), I = B(0), K = B(0), Z = B(null), L = B(null), {
    onPointerDownCapture: W,
    onPointerUpCapture: F,
    ...X
  } = w, re = B(u);
  Q(() => {
    re.current = u;
  }, [u]);
  const he = B(p);
  Q(() => {
    he.current = p;
  }, [p]);
  const ce = me(() => {
    if (!b.current) return;
    P(!1), A(0), H(!1);
    const U = b.current.querySelector(".mds-sheet-panel");
    U && (U.style.transform = ""), I.current = performance.now();
  }, []), G = B(ce);
  Q(() => {
    G.current = ce;
  }, [ce]);
  const fe = me(() => {
    $.current?.focus?.(), re.current(), he.current?.(), b.current && Promise.resolve().then(() => G.current());
  }, []), be = me(() => {
    y && ($.current = document.activeElement ?? null);
  }, [y]), [Ne] = T(() => /* @__PURE__ */ Symbol("sheet")), [He] = T(() => (Tt.add(Ne), Tt.size >= 2 || Fd() > 0 ? 2 : 1));
  Q(
    () => (Tt.add(Ne), () => {
      Tt.delete(Ne);
    }),
    [Ne]
  );
  const pe = () => {
    const U = b.current?.querySelector(".mds-sheet-panel");
    return U ? U.getBoundingClientRect().height * $e("motion.gesture.sheet-dismiss-ratio") : 0;
  }, [O, ge] = T(0), le = B(0), J = s !== void 0 && s.length > 0;
  Q(() => {
    le.current = O, o?.(O);
  }, [O, o]);
  const _ = me(() => {
    if (S) return;
    y || ($.current = document.activeElement ?? null), P(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (ae) => setTimeout(() => ae(performance.now()), 0))(() => {
      const ae = b.current?.querySelector(".mds-sheet-panel");
      if (!ae) {
        fe();
        return;
      }
      const ke = getComputedStyle(ae).transitionDuration, Pe = ke && ke !== "0s" && ke !== "";
      if (ae.style.transform = "translateY(100%)", !Pe) {
        fe();
        return;
      }
      const Oe = String(ke).split(",");
      let ze = 0;
      for (const q of Oe) {
        const ve = parseFloat(q);
        Number.isNaN(ve) || (ze = Math.max(ze, q.includes("ms") ? ve : ve * 1e3));
      }
      let We = !1;
      const Ue = () => {
        We || (We = !0, ae.removeEventListener("transitionend", dt), clearTimeout(Bt), fe());
      }, dt = (q) => {
        q.target === ae && Ue();
      }, Bt = setTimeout(Ue, Math.ceil(ze * 1.25) + 40);
      ae.addEventListener("transitionend", dt);
    });
  }, [S, fe, y]), ie = me(() => {
    if (J && le.current > 0) {
      ge((U) => Math.max(0, U - 1));
      return;
    }
    _();
  }, [J, _]), de = B(() => {
  });
  Q(() => {
    de.current = ie;
  }, [ie]);
  const z = (U) => {
    if (!M) return;
    const ae = performance.now(), ke = ae - R.current;
    ke > 0 && (E.current = (U.clientY - j.current) / ke), j.current = U.clientY, R.current = ae, A(Math.max(0, U.clientY - D.current));
  }, D = B(0), Y = (U) => {
    const ae = U.target, ke = b.current?.querySelector(".mds-sheet-body");
    if (!(ke?.contains(ae) && ke && ke.scrollTop > 0)) {
      if (S) {
        const Oe = b.current?.querySelector(".mds-sheet-panel");
        Oe && (Oe.style.transform = N ? `translateY(${N}px)` : ""), P(!1);
      }
      E.current = 0, j.current = U.clientY, R.current = performance.now(), H(!0), U.currentTarget.setPointerCapture?.(U.pointerId);
    }
  }, ne = () => {
    if (!M) return;
    H(!1);
    const U = N > pe(), ae = E.current > $e("motion.gesture.sheet-dismiss-velocity");
    U || ae ? ie() : A(0);
  };
  Q(() => {
    const U = (ae) => {
      if (ae.key !== "Escape") return;
      let ke = null;
      for (const Pe of Tt) ke = Pe;
      ke === Ne && ie();
    };
    return window.addEventListener("keydown", U), () => window.removeEventListener("keydown", U);
  }, [ie, Ne]), Q(() => {
    if (!y) return;
    const U = b.current?.querySelector(".mds-sheet-body");
    if (!U) return;
    const ae = () => V(U.scrollTop > 0);
    return U.addEventListener("scroll", ae, { passive: !0 }), () => U.removeEventListener("scroll", ae);
  }, [y]), Q(() => {
    if (!y) return;
    be();
    const U = typeof requestAnimationFrame == "function" ? (Pe) => requestAnimationFrame(() => Pe()) : (Pe) => setTimeout(Pe, 0), ae = typeof cancelAnimationFrame == "function" ? (Pe) => cancelAnimationFrame(Pe) : (Pe) => clearTimeout(Pe), ke = U(() => L.current?.focus());
    return () => ae(ke);
  }, []), Q(() => {
    if (!y) return;
    const U = b.current;
    if (!U || typeof window > "u" || typeof document > "u" || getComputedStyle(U).position !== "fixed") return;
    const ae = [];
    let ke = U.parentElement;
    for (; ke; ) {
      for (const Pe of Array.from(ke.parentElement?.children ?? []))
        Pe !== ke && Pe instanceof HTMLElement && !Pe.contains(U) && (Pe.setAttribute("inert", ""), ae.push(Pe));
      ke = ke.parentElement;
    }
    return () => {
      for (const Pe of ae) Pe.removeAttribute("inert");
    };
  }, []);
  const oe = B(null);
  Q(() => {
    if (I.current = performance.now(), typeof document > "u") return;
    const U = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-duration-lg"
    ) ?? "", ae = parseFloat(U);
    K.current = Number.isNaN(ae) ? 0 : U.includes("ms") ? ae : ae * 1e3;
  }, []);
  const we = [
    "mds-sheet",
    a === "form" ? "mds-sheet--form" : "",
    a === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    He === 2 ? "mds-sheet--stacked" : "",
    M ? "mds-sheet--dragging" : "",
    S ? "mds-sheet--closing" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (U) => {
        b.current = U, U && (U.close = () => de.current()), typeof k == "function" ? k(U) : k && (k.current = U);
      },
      id: g,
      style: x,
      className: we,
      "data-ds-sheet-level": String(He),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": J ? s[O].title : n ?? e,
      "data-ds-check": "sheet",
      onPointerDownCapture: (U) => {
        Z.current = L.current?.contains(U.target) ? U.pointerId : null, W?.(U);
      },
      onPointerUpCapture: (U) => {
        Z.current === U.pointerId && (ln.until = performance.now() + _d), Z.current = null, F?.(U);
      },
      ...X,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (U) => {
              oe.current = U.pointerId;
            },
            onPointerUp: (U) => {
              oe.current === U.pointerId && (oe.current = null, !(performance.now() - I.current < K.current) && ie());
            },
            onPointerCancel: () => {
              oe.current = null;
            },
            onClick: () => {
              Er.seen || performance.now() - I.current < K.current || ie();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: L,
            className: "mds-sheet-panel",
            tabIndex: -1,
            style: N ? { transform: `translateY(${N}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: C ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(Se, { variant: "text", className: "mds-sheet-back", onPress: ie, children: [
                    /* @__PURE__ */ t(St, {}),
                    d("a.back")
                  ] }),
                  /* @__PURE__ */ t(
                    "h2",
                    {
                      ref: v,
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
                    onPointerDown: (U) => {
                      D.current = U.clientY - N, Y(U);
                    },
                    onPointerMove: z,
                    onPointerUp: ne,
                    onPointerCancel: ne,
                    children: [
                      /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ c("header", { className: "mds-sheet-header", children: [
                        J && O > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ c(
                            Se,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: ie,
                              children: [
                                /* @__PURE__ */ t(St, {}),
                                d("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: J ? s[O].title : e })
                      ] })
                    ]
                  }
                ),
                h ? null : /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Ce, { label: d("sheet.close"), onPress: ie, children: /* @__PURE__ */ t(Mt, {}) }) }),
                m ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: m }) : null
              ] }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: J ? /* @__PURE__ */ t(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(O),
                  children: s.map((U, ae) => /* @__PURE__ */ t(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        ae === O ? "mds-sheet-page--current" : "",
                        ae < O ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(ae - O) },
                      "aria-label": U.title,
                      "aria-hidden": ae === O ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: U.content
                    },
                    U.title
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
const r2 = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Od = $e("motion.response-max-ms");
function Ir({
  label: e,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: o = !1,
  unit: l,
  disabled: m = !1,
  className: h,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const x = r ?? (o ? 1 : 0), k = n ?? x, w = m || (o ? k - 1 < x : k <= x), y = m || i !== void 0 && k >= i, b = () => String(o ? parseFloat(k.toFixed(3)) : k), [v, N] = T(!1), [A, M] = T(null), H = (Z) => {
    const L = A ?? String(parseFloat(k.toFixed(3)));
    let W;
    if (Z === "backspace")
      W = L.slice(0, -1);
    else {
      W = L + Z;
      const X = W.split(".");
      if (X.length > 2 || X[1] !== void 0 && X[1].length > 3) return;
    }
    M(W);
    const F = Number.parseFloat(W);
    Number.isFinite(F) && (F < x || i !== void 0 && F > i || a?.(parseFloat(F.toFixed(3))));
  }, [S, P] = T(null), C = S ?? String(k), V = B(null), E = B(() => {
  }), j = B(n), R = me(() => {
    V.current !== null && (clearInterval(V.current), V.current = null);
  }, []), $ = me(
    (Z) => {
      P(null);
      const L = j.current ?? x, W = o ? L + Z : L + Z * s;
      W < x || i !== void 0 && W > i || a?.(Number.isInteger(W) ? W : Number(W.toFixed(3)));
    },
    [x, i, s, a, o]
  );
  Q(() => {
    E.current = $, j.current = n;
  });
  const I = me((Z) => {
    R(), E.current(Z), V.current = setInterval(() => E.current(Z), Od);
  }, [R]);
  Q(() => R, [R]);
  const K = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: K,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": k,
      "data-ds-check": "quantity-stepper",
      ...g,
      children: [
        /* @__PURE__ */ t(
          Pa,
          {
            icon: /* @__PURE__ */ t(no, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: w,
            step: () => $(-1),
            startRepeat: () => I(-1),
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
                "aria-label": l ? `${e} ${b()} ${l}` : `${e} ${b()}`,
                "data-ds-check": "quantity-value",
                onClick: () => N(!0),
                children: b()
              }
            ),
            l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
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
              onFocus: () => P(String(k)),
              onChange: (Z) => {
                const L = Z.currentTarget.value;
                P(L);
                const W = Number.parseInt(L, 10);
                Number.isFinite(W) && W >= x && (i === void 0 || W <= i) && a?.(W);
              },
              onBlur: () => {
                const Z = Number.parseInt(S ?? "", 10), L = Number.isFinite(Z) ? Math.min(Math.max(Z, x), i ?? Number.MAX_SAFE_INTEGER) : k, W = Math.round(L / s) * s, F = Math.min(Math.max(W, x), i ?? Number.MAX_SAFE_INTEGER);
                F !== k && a?.(F), P(null);
              }
            }
          ),
          l ? /* @__PURE__ */ t("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
        ] }),
        /* @__PURE__ */ t(
          Pa,
          {
            icon: /* @__PURE__ */ t(un, { size: 20 }),
            name: d("quantity.increase"),
            disabled: y,
            step: () => $(1),
            startRepeat: () => I(1),
            stopRepeat: R
          }
        ),
        o && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ t(
            Ze,
            {
              label: e,
              variant: "form",
              onDismiss: () => {
                N(!1), M(null);
              },
              children: /* @__PURE__ */ t(
                Rr,
                {
                  value: A ?? String(parseFloat(k.toFixed(3))),
                  onChange: H,
                  onLongPress: () => {
                    M(null), a?.(x);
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
function Pa({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: l } = te({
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
      onKeyDown: (h) => {
        (h.key === " " || h.key === "Enter") && !h.repeat && (h.preventDefault(), i());
      },
      onKeyUp: (h) => {
        (h.key === " " || h.key === "Enter") && s();
      },
      ...l,
      onPointerUp: (h) => {
        s(), l.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        s(), l.onPointerCancel(h);
      },
      children: e
    }
  );
}
const i2 = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], qd = {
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
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > ha(i, r)))
    return { year: i, month: r, day: a };
}
function ha(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Le(e) {
  return `${Gn(e.day)}/${Gn(e.month)}/${e.year}`;
}
function Re(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function pt(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function Je(e) {
  const n = at(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Gn(e) {
  return e < 10 ? `0${e}` : String(e);
}
function zd(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Dr(e, n) {
  const a = (zd(e) - n + 7) % 7;
  return pt(Re(e) - a);
}
function Fr(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function Wd(e) {
  return { year: e.year, month: e.month, day: ha(e.year, e.month) };
}
function Sn(e, n) {
  const a = at(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Le(Dr(a, n)) };
  if (e.size === "month")
    return { ...e, start: Le(Fr(a)) };
  if (e.size === "custom") {
    const r = at(e.end ?? e.start) ?? a, [i, s] = Re(a) <= Re(r) ? [a, r] : [r, a];
    return { size: "custom", start: Le(i), end: Le(s) };
  }
  return { ...e, start: Le(a) };
}
function hn(e) {
  const n = at(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? pt(Re(n) + 6) : e.size === "month" ? Wd(n) : at(e.end ?? e.start) ?? n : zt();
}
function Mn(e, n, a) {
  const r = Sn(e, n), i = at(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: Le(o) };
  }
  if (r.size === "week")
    return { size: "week", start: Le(pt(Re(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Re(hn(r)) - Re(i) + 1, o = a * s;
    return {
      size: "custom",
      start: Le(pt(Re(i) + o)),
      end: Le(pt(Re(hn(r)) + o))
    };
  }
  return { size: "day", start: Le(pt(Re(i) + a)) };
}
function Ud(e, n, a) {
  return e === "month" ? { size: "month", start: Le(Fr(a)) } : e === "week" ? { size: "week", start: Le(Dr(a, n)) } : { size: "day", start: Le(a) };
}
function Gd(e, n) {
  return Je(e.start) === Je(n.start) && e.size === n.size;
}
function zt() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function pn(e) {
  return d(qd[e]);
}
function fn(e) {
  return `${e.day} ${pn(e.month)}`;
}
function _r(e, n, a = zt()) {
  const r = Sn(e, n), i = at(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = hn(r);
  return r.size === "month" ? {
    text: `${Gn(i.month)}/${i.year}`,
    spoken: `${pn(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Le(i)} – ${Le(s)}`,
    spoken: `${fn(i)} ${d("period.spokenTo")} ${Ma(s, i)}`
  } : r.size === "custom" ? {
    text: `${Le(i)} – ${Le(s)}`,
    spoken: `${fn(i)} ${d("period.spokenTo")} ${Ma(s, i)}`
  } : {
    text: Re(i) === Re(a) ? d("dateWord.today") : Le(i),
    spoken: `${i.day} ${pn(i.month)} ${i.year}`
  };
}
function Ma(e, n) {
  return e.year !== n.year ? `${fn(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${fn(e)} ${e.year}` : `${e.day} ${pn(e.month)} ${e.year}`;
}
const Yn = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Or = {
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
function Ha(e) {
  return e === void 0 ? { count: 0, attention: !1 } : typeof e == "number" ? { count: e, attention: !1 } : { count: e.count ?? 1, attention: e.attention === !0 };
}
function qr({
  month: e,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  cellShape: l = "circle",
  today: m,
  collapsible: h = !1,
  collapsed: u,
  onCollapsedChange: p,
  collapseProgress: f,
  foldRef: g,
  onToggle: x,
  onChange: k,
  className: w,
  id: y,
  style: b,
  ref: v,
  ...N
}) {
  const A = qe(() => {
    if (m !== void 0) {
      const _ = /^(\d{4})-(\d{2})-(\d{2})$/.exec(m);
      if (_) return { year: +_[1], month: +_[2], day: +_[3] };
    }
    return zt();
  }, [m]), M = qe(() => {
    const _ = e.split("/");
    if (_.length === 2) {
      const ie = Number.parseInt(_[1], 10), de = Number.parseInt(_[0], 10);
      if (Number.isFinite(ie) && Number.isFinite(de) && de >= 1 && de <= 12)
        return { year: ie, month: de };
    }
    return { year: A.year, month: A.month };
  }, [e, A.year, A.month]), H = qe(
    () => Qd(M.year, M.month, s),
    [M.year, M.month, s]
  ), S = o === "single" && typeof n == "string" ? n : void 0, P = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [C, V] = T(!1), E = u ?? C, j = (_) => {
    u === void 0 && V(_), p?.(_);
  }, R = f === void 0 ? void 0 : Math.min(1, Math.max(0, f)), $ = R !== void 0 && R > 0 && R < 1, I = R !== void 0 ? R >= 1 : E, K = S ?? P?.start ?? void 0, Z = qe(() => {
    const _ = K ?? Le(A);
    return H.findIndex((ie) => ie.some((de) => de.date === _));
  }, [H, K, A]), L = l === "tile", W = B(null), F = B(0), X = B(0), re = B(null);
  Q(() => {
    if (!L) return;
    const _ = W.current;
    if (!_) return;
    const ie = () => {
      const z = _.querySelector(".mds-month-week");
      if (!z) return;
      const D = z.offsetHeight;
      D !== F.current && (F.current = D, re.current?.(X.current));
    };
    if (ie(), typeof ResizeObserver > "u") return;
    const de = new ResizeObserver(ie);
    return de.observe(_), () => de.disconnect();
  }, [L, H.length]);
  const he = () => Math.max(0, H.length - 1) * F.current, ce = (_) => {
    const ie = W.current;
    if (!ie) return;
    const de = he(), z = Math.max(0, Math.min(_, de));
    X.current = z;
    const D = de > 0 ? z / de : 0, Y = D >= 0.99, ne = D * Math.max(0, Z) * F.current;
    ie.style.setProperty("--mds-month-clip", `${Math.round(z * 100) / 100}px`), ie.style.setProperty("--mds-month-p", String(Math.round(D * 1e4) / 1e4)), ie.style.setProperty("--mds-month-shift", `${-Math.round(ne * 100) / 100}px`), ie.style.setProperty("--mds-month-handle-shift", `${-Math.round(z * 100) / 100}px`), Y ? ie.setAttribute("data-fold-week", "1") : ie.removeAttribute("data-fold-week");
    const oe = ie.querySelector(".mds-month-collapse");
    oe && (oe.setAttribute("aria-expanded", String(!Y)), oe.setAttribute("aria-label", d(Y ? "month.expandToMonth" : "month.collapseToWeek")));
  };
  Be(() => {
    re.current = ce;
  }), Be(() => {
    L && ce(X.current);
  }, [L, H.length, Z]);
  const G = qe(() => ({
    setFold: (_) => ce(_),
    foldDistance: he,
    isFolded: () => W.current?.hasAttribute("data-fold-week") === !0,
    root: () => W.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [H.length, Z]);
  kr(g, () => G, [G]);
  const fe = $ ? Z >= 0 ? Z : 0 : -1, be = $ ? Math.max(fe, H.length - 1 - fe) : 0, Ne = (_) => {
    if (!$ || _ === fe) return 0;
    const ie = be - Math.abs(_ - fe);
    return Math.min(1, Math.max(0, (R ?? 0) * be - ie));
  }, He = (_) => String(Math.round(_ * 1e6) / 1e6), pe = H.flat().find((_) => _.month === M.month)?.date, O = [
    "mds-month-grid",
    `mds-month-grid--${o}`,
    `mds-month-grid--${l}`,
    h ? "mds-month-grid--collapsible" : "",
    I ? "mds-month-grid--collapsed" : "",
    $ ? "mds-month-grid--collapsing" : "",
    w
  ].filter(Boolean).join(" "), ge = d("month.srGrid", { month: d(Or[M.month]), year: M.year }), le = $ ? { ...b, "--mds-month-progress": He(R ?? 0) } : b, J = (_) => {
    if (o === "single") {
      k?.(_.date);
      return;
    }
    if (o === "range") {
      if (P === void 0 || P.start === void 0 || P.end !== void 0) {
        k?.({ start: _.date });
        return;
      }
      if (Je(_.date) <= Je(P.start)) {
        k?.({ start: _.date });
        return;
      }
      k?.({ start: P.start, end: _.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (_) => {
        W.current = _, typeof v == "function" ? v(_) : v && (v.current = _);
      },
      id: y,
      style: le,
      className: O,
      role: "grid",
      "aria-label": ge,
      "data-month": `${String(M.month).padStart(2, "0")}/${M.year}`,
      "data-collapse-progress": R !== void 0 ? He(R) : void 0,
      onKeyDown: o === "view" ? void 0 : (_) => tc(_),
      "data-ds-check": "month-grid",
      ...N,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: Yn.map((_, ie) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(Yn[(ie + s) % 7]) }, ie)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: ["mds-month-body", L ? "mds-month-body--fold" : ""].filter(Boolean).join(" "),
            ...I ? { "data-collapsed-week": Z } : {},
            children: (I ? [H[Z >= 0 ? Z : 0]] : H).map(
              (_, ie) => {
                const de = $ ? Ne(ie) : 0, z = [
                  "mds-month-week",
                  I ? "mds-month-week--collapsed" : "",
                  $ && ie === fe ? "mds-month-week--anchor" : "",
                  $ && de >= 1 ? "mds-month-week--folded" : "",
                  $ && de > 0 && de < 1 ? "mds-month-week--folding" : ""
                ].filter(Boolean).join(" "), D = $ && de > 0 && de < 1 ? { "--mds-month-fold": He(de) } : I && ie === 0 && Z > 0 ? { transform: "translateY(0)" } : void 0;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: z,
                    role: "row",
                    style: D,
                    children: _.map((Y, ne) => {
                      const oe = Y.month !== M.month;
                      if (oe && (!L || ie !== Z))
                        return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, ne);
                      const we = Y.date === pe;
                      return /* @__PURE__ */ t(
                        Kd,
                        {
                          day: Y,
                          selected: S === Y.date,
                          rangeStart: P?.start === Y.date,
                          rangeEnd: P?.end === Y.date,
                          inRange: P?.start !== void 0 && P?.end !== void 0 && Je(P.start) <= Je(Y.date) && Je(Y.date) <= Je(P.end),
                          count: Ha(a?.[Y.date]).count,
                          attention: Ha(a?.[Y.date]).attention,
                          cellShape: l,
                          adjacent: L && oe,
                          collapsed: I,
                          disabled: r !== void 0 && Je(Y.date) < Je(r) || i !== void 0 && Je(Y.date) > Je(i),
                          focusable: we,
                          mode: o,
                          isToday: Re(Y) === Re(A),
                          onPick: J
                        },
                        Y.date
                      );
                    })
                  },
                  ie
                );
              }
            )
          }
        ),
        L ? /* @__PURE__ */ t(Yd, { onPress: () => x?.() }) : h ? /* @__PURE__ */ t(Xd, { collapsed: E, onToggle: () => j(!E) }) : null
      ]
    }
  );
}
function Yd({ onPress: e }) {
  const { isPressed: n, pressProps: a } = te({ onPress: e });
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
function Xd({ collapsed: e, onToggle: n }) {
  const { isPressed: a, pressProps: r } = te({ onPress: n }), i = d(e ? "month.expandToMonth" : "month.collapseToWeek");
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
function Kd({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: o,
  cellShape: l,
  adjacent: m,
  collapsed: h,
  disabled: u,
  focusable: p,
  mode: f,
  isToday: g,
  onPick: x
}) {
  const k = f !== "view" && !u, { isPressed: w, pressProps: y } = te({
    onPress: () => x(e),
    disabled: !k
  }), b = l === "square", v = l === "plain", N = l === "tile", A = b ? 1 : N ? s > 0 ? 1 : 0 : s, M = Jd(e, g, s, o, b, n, N), H = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--adjacent" : "",
    h ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    w ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), S = v && A < 1 ? null : /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-month-dots",
        A >= 1 ? "" : "mds-month-dots--empty",
        (b || N) && o ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        A >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
        A >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), P = N ? /* @__PURE__ */ c("span", { className: "mds-month-tile", children: [
    /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }),
    S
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
    S
  ] }) : v ? /* @__PURE__ */ t("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) }) : /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: f === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    P,
    b || N ? null : S
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: H,
      "aria-label": M,
      disabled: u,
      tabIndex: p ? 0 : -1,
      "data-day": e.date,
      ...k ? y : {},
      children: [
        P,
        b || N ? null : S
      ]
    }
  ) });
}
function Qd(e, n, a) {
  const r = ha(e, n), i = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = Date.UTC(e, n - 1, 1 - i), o = Math.ceil((i + r) / 7) * 7, l = [];
  for (let m = 0; m < o; m += 7)
    l.push(
      Array.from({ length: 7 }, (h, u) => {
        const p = new Date(s + (m + u) * 864e5), f = { year: p.getUTCFullYear(), month: p.getUTCMonth() + 1, day: p.getUTCDate() };
        return { ...f, date: Le(f) };
      })
    );
  return l;
}
function Jd(e, n, a, r = !1, i = !1, s = !1, o = !1) {
  let l = d("month.srCell", {
    day: e.day,
    month: d(Or[e.month]),
    weekday: d(Yn[ec(e)])
  });
  return n && (l = d("month.srCellToday", { name: l, today: d("dateWord.today") })), o ? (s && (l = d("month.srCellSelected", { name: l })), a > 0 && (l = d("month.srCellCount", { name: l, counted: Vt(a, cn.dayOrders) })), r && (l = d("month.srCellAttention", { name: l })), l) : i && r ? d("month.srCellAttention", { name: l }) : (a > 0 && (l = d("month.srCellCount", { name: l, counted: Vt(a, cn.dayItems) })), l);
}
function ec(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function tc(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = ac(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = Le(pt(Re(a) + r)), s = e.currentTarget, o = s.querySelector(`button[data-day="${i}"]`);
  o && !o.disabled && nc(o, s) && o.focus();
}
function nc(e, n) {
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
function ac(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const s2 = [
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
], rc = 90, Ca = 10, ic = 48, sc = 2, oc = 0.99;
function Ba(e, n) {
  if (typeof document > "u") return n;
  const a = getComputedStyle(document.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(a);
  return Number.isFinite(r) ? r : n;
}
function Ta(e, n) {
  const a = /cubic-bezier\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/.exec(e);
  if (!a) return n;
  const [, r, i, s, o] = a, l = Number.parseFloat(r ?? "0"), m = Number.parseFloat(i ?? "0"), h = Number.parseFloat(s ?? "1"), u = Number.parseFloat(o ?? "1");
  let p = 0, f = 1;
  for (let x = 0; x < 24; x += 1) {
    const k = (p + f) / 2;
    3 * k * (1 - k) * (1 - k) * l + 3 * k * k * (1 - k) * h + k * k * k < n ? p = k : f = k;
  }
  const g = (p + f) / 2;
  return 3 * g * (1 - g) * (1 - g) * m + 3 * g * g * (1 - g) * u + g * g * g;
}
function Za() {
  return typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function lc(e, n) {
  const a = e.current;
  if (!a) return !1;
  const r = a.foldDistance(), i = n(), s = Math.max(0, Math.min(i, r));
  return a.setFold(s), r > 0 && s / r >= oc;
}
function dc(e) {
  const n = e.current;
  return n ? n.isFolded() ? 0 : n.foldDistance() : null;
}
function cc(e, n) {
  const a = e.current;
  return a ? n === "week" ? a.foldDistance() : 0 : null;
}
function o2(e) {
  const { grid: n, onMonthStep: a, onWeekStep: r, scroller: i } = e, [s, o] = T(!1), l = me(() => i ? (i() ?? { scrollTop: 0 }).scrollTop : (document.scrollingElement ?? document.documentElement).scrollTop, [i]), m = me((S) => {
    if (i) {
      const C = i();
      C && (C.scrollTop = S);
      return;
    }
    const P = document.scrollingElement;
    P ? P.scrollTop = S : document.documentElement.scrollTop = S;
  }, [i]), h = B(1), u = B(0), p = B(!1), f = B(null), g = B(null), x = B(null), k = B(null), w = me(() => {
    const S = lc(n, l);
    o((P) => P === S ? P : S);
  }, [n, l]), y = me(() => {
    const S = n.current;
    if (!S || p.current) return;
    const P = S.foldDistance(), C = l();
    if (C <= 0 || C >= P) return;
    const V = h.current > 0 ? P : 0;
    if (Za()) {
      m(V);
      return;
    }
    const E = Ba("--mds-motion-duration-lg", 360), j = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", R = C, $ = performance.now();
    k.current?.();
    const I = (K) => {
      const Z = Math.min(1, (K - $) / E), L = Ta(j, Z);
      m(R + (V - R) * L), Z < 1 ? x.current = requestAnimationFrame(I) : k.current = null;
    };
    k.current = () => {
      x.current !== null && cancelAnimationFrame(x.current), x.current = null, k.current = null;
    }, x.current = requestAnimationFrame(I);
  }, [n, l, m]), b = me(() => {
    k.current?.(), k.current = null;
  }, []), v = me(() => {
    f.current !== null && window.clearTimeout(f.current), f.current = window.setTimeout(() => {
      f.current = null, y();
    }, rc);
  }, [y]);
  Q(() => {
    const S = i?.() ?? window, P = () => {
      const C = l();
      C !== u.current && (h.current = C > u.current ? 1 : -1, u.current = C), g.current === null && (g.current = requestAnimationFrame(() => {
        g.current = null, w();
      })), v();
    };
    return S.addEventListener("scroll", P, { passive: !0 }), g.current = requestAnimationFrame(() => {
      g.current = null, w();
    }), () => {
      S.removeEventListener("scroll", P), g.current !== null && cancelAnimationFrame(g.current), f.current !== null && window.clearTimeout(f.current), b();
    };
  }, [w, v, l, b, i]), Q(() => {
    const S = () => {
      p.current = !0, b(), f.current !== null && window.clearTimeout(f.current);
    }, P = () => {
      p.current = !1, v();
    };
    window.addEventListener("touchstart", S, { passive: !0 }), window.addEventListener("touchend", P, { passive: !0 }), window.addEventListener("touchcancel", P, { passive: !0 });
    const C = () => b();
    return window.addEventListener("wheel", C, { passive: !0 }), () => {
      window.removeEventListener("touchstart", S), window.removeEventListener("touchend", P), window.removeEventListener("touchcancel", P), window.removeEventListener("wheel", C);
    };
  }, [b, v]);
  const N = B(null);
  Q(() => {
    const S = n.current?.root() ?? null, P = S !== N.current;
    if (N.current = S, P && S && w(), !S) return;
    let C = null, V = null;
    const E = ($) => {
      const I = $.touches[0];
      I && (C = { x: I.clientX, y: I.clientY }, V = null);
    }, j = ($) => {
      if (!C || V) return;
      const I = $.touches[0];
      if (!I) return;
      const K = Math.abs(I.clientX - C.x), Z = Math.abs(I.clientY - C.y);
      K < Ca && Z < Ca || (V = Z > K ? "v" : "h");
    }, R = ($) => {
      const I = C;
      C = null;
      const K = V;
      if (V = null, !I || K !== "h") return;
      const Z = $.changedTouches[0];
      if (!Z) return;
      const L = Z.clientX - I.x, W = Math.abs(Z.clientY - I.y);
      if (Math.abs(L) < ic || Math.abs(L) <= sc * W) return;
      const F = L > 0 ? 1 : -1;
      n.current?.isFolded() ? r?.(F) : a?.(F);
    };
    return S.addEventListener("touchstart", E, { passive: !0 }), S.addEventListener("touchmove", j, { passive: !0 }), S.addEventListener("touchend", R, { passive: !0 }), () => {
      S.removeEventListener("touchstart", E), S.removeEventListener("touchmove", j), S.removeEventListener("touchend", R);
    };
  });
  const A = me((S) => {
    if (Za()) {
      m(S), w();
      return;
    }
    b();
    const P = Ba("--mds-motion-duration-lg", 360), C = typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-ease-micro") : "linear", V = l(), E = performance.now(), j = (R) => {
      const $ = Math.min(1, (R - E) / P), I = Ta(C, $);
      m(V + (S - V) * I), $ < 1 ? x.current = requestAnimationFrame(j) : k.current = null;
    };
    k.current = () => {
      x.current !== null && cancelAnimationFrame(x.current), x.current = null, k.current = null;
    }, x.current = requestAnimationFrame(j);
  }, [l, m, b, w]), M = me(() => {
    const S = dc(n);
    S !== null && A(S);
  }, [n, A]), H = me((S, P = "auto") => {
    const C = cc(n, S);
    if (C !== null) {
      if (P === "animated") {
        A(C);
        return;
      }
      b(), m(C), w();
    }
  }, [n, m, w, b, A]);
  return { isWeek: s, toggle: M, scrollTo: H };
}
function st({
  label: e,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: i,
  disabled: s = !1,
  emphasis: o = "primary",
  describedBy: l,
  caption: m,
  onRetry: h,
  leadingContent: u,
  leading: p = !0,
  trailing: f,
  className: g,
  id: x,
  style: k,
  ref: w,
  ...y
}) {
  const b = Nr(), v = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, N = ["mds-action-bar", p ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: w,
      id: x,
      style: { ...v, ...k },
      className: N,
      role: "group",
      "aria-label": e,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        u ? /* @__PURE__ */ t("div", { className: "mds-action-bar-info", children: u }) : null,
        m ? h ? /* @__PURE__ */ t(Se, { variant: "text", onPress: h, className: "mds-action-bar-secondary", children: m }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ t("span", { className: "mds-action-bar-caption", children: m })
        ) : null,
        /* @__PURE__ */ t(
          Se,
          {
            variant: o === "secondary" ? "secondary" : "primary",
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
const l2 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function pa({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  let u = e;
  return e.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), u = e.slice(0, 4)), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...h,
      children: u.map((p) => /* @__PURE__ */ t(
        mc,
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
function mc({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: () => r(e.value), disabled: a }), o = [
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
const d2 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], zr = ["day", "week", "month"];
function uc({
  value: e,
  items: n = zr,
  max: a,
  weekStart: r = 0,
  today: i,
  hideJump: s = !1,
  weekArrows: o,
  trailing: l,
  placement: m = "inline",
  cardTitle: h,
  cardSubtitle: u,
  onChange: p,
  className: f,
  id: g,
  style: x,
  ref: k,
  ...w
}) {
  const [y, b] = T(!1), v = Sn(e, r), N = qe(() => {
    if (i !== void 0) {
      const j = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (j) return { year: +j[1], month: +j[2], day: +j[3] };
    }
    return zt();
  }, [i]), A = _r(v, r, N), M = Mn(v, r, 1), H = at(a), S = (() => {
    if (!o || H === void 0) return !1;
    const j = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.from);
    return j ? Re({ year: Number.parseInt(j[1] ?? "0", 10), month: Number.parseInt(j[2] ?? "0", 10), day: Number.parseInt(j[3] ?? "0", 10) }) + 7 > Re(H) : !1;
  })(), P = o ? S : H !== void 0 && Re(hn(M)) > Re(H), C = v.size === "day" || v.size === "week" || v.size === "month" ? Ud(v.size, r, N) : void 0, V = m === "inline" && !s && C !== void 0 && !Gd(v, C), E = ["mds-period-switcher", m === "card" ? "mds-period-switcher--card" : "", f].filter(Boolean).join(" ");
  return m === "card" ? /* @__PURE__ */ c("div", { ref: k, id: g, style: x, className: E, "data-size": v.size, "data-ds-check": "period-switcher", ...w, children: [
    /* @__PURE__ */ c("div", { className: "mds-period-card-head", children: [
      h !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-title mds-type-title-card mds-truncate", children: h }, h) : null,
      u !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-period-card-sub mds-type-label mds-truncate", children: ue({ text: u }) }, u) : null
    ] }),
    /* @__PURE__ */ t(
      Ce,
      {
        label: d(o ? "period.srWeekPrev" : Yt(v.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : p?.(Mn(v, r, -1));
        },
        children: /* @__PURE__ */ t(St, {})
      }
    ),
    /* @__PURE__ */ t(
      Ce,
      {
        label: d(o ? "period.srWeekNext" : Yt(v.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : p?.(M);
        },
        disabled: P,
        children: /* @__PURE__ */ t(et, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken })
  ] }) : /* @__PURE__ */ c("div", { ref: k, id: g, style: x, className: E, "data-size": v.size, "data-ds-check": "period-switcher", ...w, children: [
    /* @__PURE__ */ t(
      Ce,
      {
        label: d(o ? "period.srWeekPrev" : Yt(v.size, -1)),
        onPress: () => {
          o ? o.onStep(-1) : p?.(Mn(v, r, -1));
        },
        children: /* @__PURE__ */ t(St, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(pc, { text: A.text }) : /* @__PURE__ */ t(
      hc,
      {
        name: d("period.srName", { spoken: A.spoken }),
        text: A.text,
        onOpen: () => b(!0)
      }
    ),
    /* @__PURE__ */ t(
      Ce,
      {
        label: d(o ? "period.srWeekNext" : Yt(v.size, 1)),
        onPress: () => {
          o ? o.onStep(1) : p?.(M);
        },
        disabled: P,
        children: /* @__PURE__ */ t(et, { size: 24 })
      }
    ),
    V && C ? /* @__PURE__ */ t(
      Se,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => p?.(C),
        children: d(kc(v.size))
      }
    ) : null,
    l,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A.spoken }),
    y && n.length > 1 ? /* @__PURE__ */ t(
      fc,
      {
        value: v,
        items: n,
        weekStart: r,
        onResize: (j) => {
          p?.(j), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function hc({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ue({ text: n }) }, n),
    /* @__PURE__ */ t(ot, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function pc({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: ue({ text: e }) }, e) });
}
function fc({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, o] = T(!1), l = zr.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: d(bc(m))
  }));
  return /* @__PURE__ */ c(Ze, { label: d("period.sheetTitle"), onDismiss: i, children: [
    l.length > 1 ? /* @__PURE__ */ t(
      pa,
      {
        label: d("period.sizeGroup"),
        leading: l,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r(Sn({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(gc, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ t(st, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function gc({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = te({ onPress: n }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: i, "aria-pressed": e, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function bc(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function Yt(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function kc(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const c2 = [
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
function Wr({ label: e, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [o, l] = T(() => {
    const h = at(n) ?? zt();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = o.start.slice(3);
  return /* @__PURE__ */ c(Ze, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(uc, { items: ["month"], value: o, onChange: l }),
    /* @__PURE__ */ t(
      qr,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: vc(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && i?.(h)
      },
      m
    )
  ] });
}
function vc(e, n) {
  const a = at(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function m2({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const [g, x] = T(!1), k = [
    "mds-date-field",
    o ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), w = n !== void 0 ? _r({ size: "day", start: n }, 0).spoken : void 0, y = w !== void 0 ? d("datePicker.srName", { label: e, date: w }) : e;
  return /* @__PURE__ */ c("span", { ref: p, id: h, style: u, className: k, "data-ds-check": "date-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      xc,
      {
        name: y,
        text: n,
        disabled: o,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: d("dateQuick.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Wr,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (b) => {
          i?.(b), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function xc({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: l
}) {
  const { isPressed: m, pressProps: h } = te({ onPress: i, disabled: a }), u = [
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
        ...h,
        children: [
          n ? (
            // R3 (check 21): the field's date («30/11/2026») isolated LTR.
            /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: ue({ text: n }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(_t, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ t(Ce, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(ft, { size: 20 }) }) : null
  ] });
}
const u2 = [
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
function Hn(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function h2({
  label: e,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const [g, x] = T(!1), k = a.some((v) => v.value === n), w = n !== void 0 && !k ? n : void 0, y = (v) => {
    const N = Hn(v), A = Hn(r), M = Hn(i);
    return !!(Number.isFinite(N) && Number.isFinite(A) && N < A || Number.isFinite(N) && Number.isFinite(M) && N > M);
  }, b = [
    "mds-date-quick",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: h,
      style: u,
      className: b,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...f,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ t(
            yc,
            {
              item: v,
              selected: v.value === n,
              disabled: o || y(v.value),
              onChange: s
            },
            v.value
          )),
          /* @__PURE__ */ t(
            wc,
            {
              customDate: w,
              disabled: o,
              onChange: s,
              onOpenSheet: () => x(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        g ? /* @__PURE__ */ t(
          Wr,
          {
            label: d("dateQuick.other"),
            value: w,
            min: r,
            max: i,
            onChange: (v) => {
              s?.(v), x(!1);
            },
            onDismiss: () => x(!1)
          }
        ) : null
      ]
    }
  );
}
function yc({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: () => r?.(e.value), disabled: a }), o = [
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
      "aria-label": d("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(Fe, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
function wc({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: o } = te({
    onPress: () => i ? a?.(e) : r(),
    disabled: n
  }), l = [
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
      className: l,
      "aria-checked": i,
      "aria-label": i ? e : d("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: i ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(Fe, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: ue({ text: e }) })
      ] }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(_t, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const p2 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Nc(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Ur(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${Nc(r)}`;
  return {
    text: `${o} ${d(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${d(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const ja = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function f2({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const [g, x] = T(!1), k = n !== void 0 ? Ur(n) : void 0, w = [
    "mds-time-field",
    o ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: h, style: u, className: w, "data-ds-check": "time-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Ac,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Sc,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (y) => {
          s?.(y), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function Ac({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = te({ onPress: i, disabled: a }), h = n ? d("timePicker.srName", { label: e, time: n.spoken }) : e, u = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: u,
        "aria-label": h,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? (
            /* ع4: العزل للأرقام وحدها (bdi dir="ltr" عبر IsolatedText) — الحرف
              ص/م خارجه في سياق RTL فيقع على يسار الرقم؛ عزل السطر كله بـltr
                كان يقلب الصيغة «ص 4:00». */
            /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: ue({ text: n.text }) })
          ) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(yn, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(Ce, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(ft, { size: 20 }) }) : null
  ] });
}
function Sc({
  label: e,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [l, m] = T(n), [h, u] = T(n !== void 0 && n >= 720 ? "pm" : "am"), p = l !== void 0 ? Ur(l) : void 0, f = h === "am", g = Pc(a), x = (b) => (r === void 0 || b >= r) && (i === void 0 || b <= i), k = (b) => g.some((v) => x(Cn(b, v, f))), w = (b) => ja.some((v) => x(Cn(v, b, f))), y = () => {
    l !== void 0 && s(l);
  };
  return /* @__PURE__ */ c(Ze, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: p ? ue({ text: p.text }) : d("money.missing") }) }),
    /* @__PURE__ */ t(
      pa,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: h,
        onChange: (b) => {
          if (u(b === "pm" ? "pm" : "am"), l === void 0) return;
          const v = Math.floor(l / 60), N = v % 12 === 0 ? 12 : v % 12, A = b === "pm" ? 12 : 0, M = N % 12 + A;
          m(M * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      La,
      {
        title: d("time.hour"),
        options: ja.map((b) => ({
          value: String(b),
          label: String(b),
          disabled: !k(b)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (b) => {
          const v = Number.parseInt(b, 10), N = l === void 0 ? 0 : l % 60;
          m(Cn(v, N, f));
        }
      }
    ),
    /* @__PURE__ */ t(
      La,
      {
        title: d("time.minutes"),
        options: g.map((b) => ({
          value: String(b),
          label: b < 10 ? `0${b}` : String(b),
          disabled: !w(b)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (b) => {
          const v = Number.parseInt(b, 10), N = l === void 0 ? 12 : Math.floor(l / 60);
          m(N * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ t(st, { label: d("timePicker.apply"), onPress: y, disabled: l === void 0, leading: !0 })
  ] });
}
function Cn(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function Pc(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function La({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((i) => /* @__PURE__ */ t(
      Mc,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Mc({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: () => a(e.value), disabled: e.disabled }), s = [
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
const g2 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Hc(e) {
  return e === 1 ? d("duration.hourOne") : e === 2 ? d("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function Cc(e) {
  return e === 1 ? d("duration.minuteOne") : e === 2 ? d("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function Xn(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(Hc(a)), r === 30 && a > 0 ? i.push(d("duration.half")) : r > 0 && i.push(`${a > 0 ? d("duration.and") : ""}${Cc(r)}`), i.join(" ");
}
const Bc = [15, 30, 45, 60, 90, 120, 180, 240];
function b2({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const [f, g] = T(!1), x = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: m, style: h, className: x, "data-ds-check": "duration-picker", ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Tc,
      {
        label: e,
        text: n !== void 0 ? Xn(n) : void 0,
        disabled: o,
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ t(
      Zc,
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
function Tc({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: l } = te({ onPress: r, disabled: a }), m = n ? d("durationPicker.srName", { label: e, duration: n }) : e, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ t(Ce, { label: d("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(ft, { size: 20 }) }) : null
  ] });
}
function Zc({
  label: e,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [l, m] = T(n), h = l !== void 0 ? Xn(l) : void 0;
  return /* @__PURE__ */ c(Ze, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? d("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: Bc.map((u) => /* @__PURE__ */ t(
      jc,
      {
        label: Xn(u),
        selected: l === u,
        onChange: () => m(u)
      },
      u
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ t(
        Ir,
        {
          label: d("duration.other"),
          value: l,
          min: a,
          max: r,
          step: i,
          onChange: (u) => m(Math.min(Math.max(u, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ t(
      st,
      {
        label: d("durationPicker.apply"),
        onPress: () => l !== void 0 && s(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function jc({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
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
const k2 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function fa({
  label: e,
  icon: n,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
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
const v2 = ["default", "withIcon", "withAction"], Lc = {
  done: js,
  waiting: $s
};
function $c(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Ie({
  size: e = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = i === "done" || i === "waiting" ? Lc[i] : null, [f, g] = T(
    r ? "loading" : "loaded"
  ), [x, k] = T(r);
  x !== r && (k(r), g(r ? "loading" : "loaded"));
  const w = !!r && f !== "failed", y = s ? void 0 : a ? $c(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: l, style: m, className: b, "aria-hidden": "true", "data-ds-check": "entity-mark", ...u, children: [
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
    p ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(p, { size: 14 }) }) : null
  ] });
}
const x2 = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function Vc(e, n) {
  if (n) return Ae.landed.reduced.hold + Ae.landed.reduced.fade;
  const a = Ae.landed[e];
  return a.hold + a.fade;
}
function Rc(e, n, a) {
  const [r, i] = T(!1);
  Q(() => {
    if (typeof window.matchMedia != "function") return;
    const o = window.matchMedia("(prefers-reduced-motion: reduce)"), l = () => i(wn());
    return l(), o.addEventListener("change", l), () => o.removeEventListener("change", l);
  }, []);
  const s = B(() => {
  });
  Q(() => {
    s.current = a;
  }, [a]), Q(() => {
    if (!e) return;
    const o = Vc(n, r), l = window.setTimeout(() => s.current(), o);
    return () => window.clearTimeout(l);
  }, [e, n, r]);
}
function lt(e, n) {
  Rc(e !== void 0 && e !== !1, e === "rare" ? "rare" : "frequent", () => n?.());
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
function $a(e) {
  return e != null && typeof e != "string";
}
function Va(e) {
  if (e == null || typeof e != "object" || !("props" in e)) return !1;
  const n = e.props;
  return n ? "onPress" in n || "onClick" in n : !1;
}
function ct({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  highlight: s,
  trailing: o,
  selected: l = !1,
  danger: m = !1,
  layout: h = "wrap",
  onPress: u,
  landed: p = !1,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: x,
  disabled: k = !1,
  className: w,
  id: y,
  style: b,
  ref: v,
  ...N
}) {
  const { isPressed: A, pressProps: M } = te({ onPress: () => u?.(), disabled: k }), H = u !== void 0, S = o != null && typeof o == "object" && (Array.isArray(o) ? o.some(Va) : Va(o));
  lt(p, f);
  const P = [
    "mds-object-row",
    $a(e) ? "mds-object-row--icon" : "",
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof e == "string" ? "mds-object-row--mark" : "",
    A ? "mds-object-row--pressed" : "",
    p ? "mds-object-row--landed" : "",
    l ? "mds-object-row--current" : "",
    k ? "mds-object-row--disabled" : "",
    H ? "" : "mds-object-row--passive",
    h === "share" ? "mds-object-row--share" : "",
    /* ع5 (COMPONENTS-AUDIT-20261225): الصف التدميري — العنوان
       بلون problem-fg (نُقل من قواعد المحاكاة الجانبية). */
    m ? "mds-object-row--danger" : "",
    w
  ].filter(Boolean).join(" "), C = H && !S ? "button" : "div", V = /* @__PURE__ */ c(ee, { children: [
    e === void 0 || e === !1 ? null : $a(e) ? (
      /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
         icon 20 in text-secondary — no 44 mark box, a row-plain height. */
      /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
    ) : (
      /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
         string leading = the letter) — an operational row never grows
         an EntityMark from its label by default. */
      /* @__PURE__ */ t(
        Ie,
        {
          size: "md",
          tone: n,
          value: typeof e == "string" ? e : void 0
        }
      )
    ),
    /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && s && a.includes(s) ? a.split(s).flatMap((R, $, I) => [
        R,
        $ < I.length - 1 ? /* @__PURE__ */ t("span", { className: "mds-object-row-hl", children: s }, $) : null
      ]) : a }),
      r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: typeof r == "string" ? ue({ text: r }) : r }) : null
    ] })
  ] }), E = /* @__PURE__ */ c(ee, { children: [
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
          ue({ text: i })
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
      Array.isArray(o) ? o.filter((R) => R != null && R !== !1).map((R, $) => /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof R == "string" ? ue({ text: R }) : R }, $)) : /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof o == "string" ? ue({ text: o }) : o })
    ) : null
  ] }), j = S && H ? /* @__PURE__ */ t(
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
      ...M,
      children: V
    }
  ) : /* @__PURE__ */ t(ee, { children: V });
  return /* @__PURE__ */ c(
    C,
    {
      ref: v,
      id: y,
      style: b,
      type: C === "button" ? "button" : void 0,
      className: P,
      disabled: C === "button" ? k : void 0,
      ...H && !S ? M : {},
      "aria-current": l ? "true" : void 0,
      "data-ds-check": "object-row",
      "data-ds-row": "",
      ...rt({ id: y, landed: p, presence: g }),
      onAnimationEnd: kt(x),
      ...N,
      children: [
        j,
        i !== void 0 || o ? /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: E }) : null
      ]
    }
  );
}
const y2 = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function se({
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
const w2 = ["body", "caption", "hero", "mark"], Ec = [0, 1, 2];
function N2({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const [g, x] = T(!1), k = [
    "mds-party-field",
    o ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), w = n !== void 0 ? d("party.srName", { label: e, name: n.label }) : d("party.srNone", { label: e });
  return /* @__PURE__ */ c("span", { ref: p, id: h, style: u, className: k, "data-ds-check": "party-picker", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Ic,
      {
        name: w,
        party: n,
        disabled: o,
        error: l === "error",
        onOpen: () => x(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    g ? /* @__PURE__ */ t(
      Dc,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (y) => {
          s?.(y), x(!1);
        },
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
function Ic({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = te({ onPress: i, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": e,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(Ie, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(Ce, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(ft, { size: 20 }) }) : null
  ] });
}
function Dc({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [l, m] = T(""), h = B(null);
  Q(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const u = l.trim().toLowerCase(), p = u ? a.filter((k) => k.label.toLowerCase().includes(u)) : a, f = u && a.some((k) => k.label.trim().toLowerCase() === u), g = l.trim(), x = g !== "" && !f;
  return /* @__PURE__ */ t(Ze, { label: e, onDismiss: o, children: /* @__PURE__ */ c("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      $r,
      {
        label: e,
        placeholder: d("search.in", { area: e }),
        value: l,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Ec.map((k) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(se, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] })
    ] }, k)) }) : p.length === 0 && !x ? a.length === 0 ? /* @__PURE__ */ t(fa, { label: d("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      x ? /* @__PURE__ */ t(
        _c,
        {
          name: g,
          role: r,
          onPick: () => s({ value: g, label: g })
        }
      ) : null,
      p.map((k) => /* @__PURE__ */ t(
        Fc,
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
function Fc({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    ct,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(ye, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(Fe, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function _c({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", l = d("party.add", { name: e, role: d(o) }), m = d("party.srAdd", { name: e, role: d(o) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(un, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const A2 = [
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
function S2({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const [f, g] = T(!1), x = [
    "mds-fund-picker",
    s ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: m, style: h, className: x, "data-count": n.length, "data-ds-check": "fund-picker", ...p, children: [
    n.length === 1 ? /* @__PURE__ */ t(Oc, { fund: n[0], direction: r, disabled: s, onOpen: () => g(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      qc,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t(
      Wc,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => g(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Uc,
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
function Oc({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function qc({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = Ee();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      "div",
      {
        className: n.length === 2 ? "mds-fund-chips mds-fund-chips--pair" : "mds-fund-chips",
        role: "radiogroup",
        "aria-label": e,
        children: n.map((o) => /* @__PURE__ */ t(
          zc,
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
function zc({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: o } = te({ onPress: i, disabled: r || e.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = e.label;
  if (e.balance !== void 0) {
    const h = Te(e.balance, { hidden: a, texts: xe() });
    m = d("fund.srChip", { name: m, balance: h.aria });
  }
  return e.disabled && (m = d("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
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
function Wc({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: r, disabled: a }), o = [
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
function Uc({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ t(Ze, { label: e, onDismiss: i, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ t(
      ct,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(ye, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(Fe, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const P2 = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Pn({
  label: e,
  caption: n,
  value: a,
  destructive: r = !0,
  dismissLabel: i,
  onPress: s,
  onDismiss: o,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const f = B(null);
  return Q(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      id: m,
      style: h,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...p,
      children: /* @__PURE__ */ c(
        Ze,
        {
          label: e,
          header: null,
          onDismiss: o,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(xn, {}) }) : null,
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                Se,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: o,
                  children: i ?? d("button.back")
                }
              ),
              /* @__PURE__ */ t(
                Se,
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
const M2 = [
  "default",
  "focused",
  "pressed"
], Gc = {
  done: oa,
  waiting: Pr,
  problem: Dt,
  info: ws,
  // The owner decision 2026-12-13: the neutral tone's own icon — the calm
  // Minus, Regular 14 in the tone's color (C6 literally; it replaced the
  // old «بلا أيقونة» exception of BRIEF 23.23/23.6).
  neutral: As
}, Yc = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Me({
  tone: e,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  children: l,
  ...m
}) {
  const h = Gc[e], u = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  let p, f;
  if (n === void 0 && l !== null && l !== void 0) {
    const k = [];
    let w;
    vr.forEach(l, (y) => {
      if (typeof y == "string" || typeof y == "number") {
        const b = String(y).trim();
        b && k.push(b);
      } else w === void 0 && kn(y) && (w = y);
    }), k.length && (p = k.join(" "), f = w);
  }
  const g = n ?? p ?? d(Yc[e]);
  return /* @__PURE__ */ t("span", { ref: o, id: i, style: s, className: u, "data-ds-check": "status-badge", ...m, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    a !== void 0 ? a : f !== void 0 ? f : h ? /* @__PURE__ */ t(h, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: g })
  ] }, e) });
}
const H2 = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Xc = 5 * 1024 * 1024, Bn = "image/jpeg,image/png,image/webp", Kc = ["image/jpeg", "image/png", "image/webp"], Ra = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function C2({
  label: e,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const [f, g] = T([]), [x, k] = T(void 0), [w, y] = T(void 0), [b, v] = T(void 0), N = B(null), A = B(null), M = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), H = B(""), [S, P] = T(""), C = (j) => {
    if (!j || j.length === 0) return;
    const R = [], $ = [];
    for (const I of Array.from(j)) {
      if (I.size > Xc) {
        R.includes("photo.tooBig") || R.push("photo.tooBig");
        continue;
      }
      if (!Kc.includes(I.type)) {
        R.includes("photo.badType") || R.push("photo.badType");
        continue;
      }
      if (!r && n.length + $.length >= a) {
        R.includes("photo.tooMany") || R.push("photo.tooMany");
        continue;
      }
      $.push({ value: `${I.name}-${I.size}`, url: URL.createObjectURL(I), state: "uploading" });
    }
    $.length > 0 ? (g(R.filter((I) => I !== "photo.tooMany" || $.length === 0)), H.current = d("photo.srUploading"), P(H.current), i?.(r ? [$[0]] : [...n, ...$]), R.length > 0 && g(R)) : g(R);
  }, V = (j, R) => {
    const $ = n.findIndex((Z) => Z.value === j), I = $ + R;
    if ($ < 0 || I < 0 || I >= n.length) return n;
    const K = [...n];
    return [K[$], K[I]] = [K[I], K[$]], K;
  }, E = n.find((j) => j.value === x);
  if (r) {
    const j = n[0], R = j && j.state !== "uploading" && j.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: u, id: m, style: h, className: M, ...p, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        j ? /* @__PURE__ */ t(
          Ia,
          {
            item: j,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => k(j.value),
            onRetry: () => i?.(
              n.map(($) => $.value === j.value ? { ...$, state: "uploading" } : $)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ t(Ea, { disabled: s, onOpen: () => N.current?.click(), single: !0 }),
        R ? /* @__PURE__ */ t("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ t(
          Se,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => N.current?.click(),
            children: d("photo.changePhoto")
          }
        ) }) : j ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ t(
            Se,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => A.current?.click(),
              children: d("photo.shootNow")
            }
          ),
          /* @__PURE__ */ t(
            Se,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => N.current?.click(),
              children: d("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map(($) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: d(Ra[$]) }, $)) }) : null,
      o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: N,
          type: "file",
          accept: Bn,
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
          accept: Bn,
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
  return /* @__PURE__ */ c("div", { ref: u, id: m, style: h, className: M, ...p, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Ea,
        {
          disabled: s,
          onOpen: () => N.current?.click()
        }
      ) : null,
      n.map((j, R) => /* @__PURE__ */ t(
        Ia,
        {
          item: j,
          index: R,
          total: n.length,
          disabled: s,
          dragging: b === j.value,
          onMenu: () => k(j.value),
          onRetry: () => i?.(
            n.map(($) => $.value === j.value ? { ...$, state: "uploading" } : $)
          ),
          onDragStart: () => v(j.value),
          onDragOver: ($) => {
            if ($ !== j.value) {
              const I = n.findIndex((Z) => Z.value === j.value), K = n.findIndex((Z) => Z.value === $);
              if (I >= 0 && K >= 0) {
                const Z = [...n];
                [Z[I], Z[K]] = [Z[K], Z[I]], i?.(Z);
              }
            }
          },
          onDragEnd: () => v(void 0)
        },
        j.value
      ))
    ] }),
    f.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: f.map((j) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: d(Ra[j]) }, j)) }) : null,
    o === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: N,
        type: "file",
        accept: Bn,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (j) => {
          C(j.target.files), j.target.value = "";
        }
      }
    ),
    E ? /* @__PURE__ */ t(Ze, { label: e, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Tn(E, n) > 0 ? /* @__PURE__ */ t(Xt, { label: d("photo.makeCover"), onPress: () => {
        i?.([E, ...n.filter((j) => j.value !== E.value)]), k(void 0);
      } }) : null,
      Tn(E, n) > 0 ? /* @__PURE__ */ t(Xt, { label: d("photo.moveEarlier"), onPress: () => {
        i?.(V(E.value, -1)), k(void 0);
      } }) : null,
      Tn(E, n) < n.length - 1 ? /* @__PURE__ */ t(Xt, { label: d("photo.moveLater"), onPress: () => {
        i?.(V(E.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ t(Xt, { label: d("photo.delete"), danger: !0, onPress: () => {
        y(E.value), k(void 0);
      } })
    ] }) }) : null,
    w ? /* @__PURE__ */ t(
      Pn,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          i?.(n.filter((j) => j.value !== w)), y(void 0);
        },
        onDismiss: () => y(void 0)
      }
    ) : null
  ] });
}
function Tn(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Ea({ disabled: e, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = te({ onPress: n, disabled: e }), s = [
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
      "aria-label": d("photo.add"),
      disabled: e,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ t(ca, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function Ia({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: o,
  onRetry: l,
  onDragStart: m,
  onDragOver: h,
  onDragEnd: u
}) {
  const p = n === 0 && !s, f = e.state === "uploading", g = e.state === "failed", x = s ? d("photo.srSingle") : p ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = te({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || f
  }), w = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    f ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return Q(() => {
    if (g) {
      const y = document.createElement("span");
      y.className = "mds-visually-hidden", y.setAttribute("role", "alert"), y.textContent = d("photo.srFailed"), document.body.appendChild(y);
      const b = window.setTimeout(() => y.remove(), 100);
      return () => {
        window.clearTimeout(b), y.remove();
      };
    }
  }, [g]), /* @__PURE__ */ c(
    "div",
    {
      className: w,
      role: s ? void 0 : "listitem",
      "aria-label": g ? d("photo.srTileFailed", { name: x }) : x,
      onPointerOver: !s && i ? (y) => {
        const b = y.currentTarget.dataset.photo;
        b && h(b);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...i ? {} : k, onPointerUp: i ? u : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(Me, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !f && !g && !s ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Ce, { label: d("photo.more"), onPress: o, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(da, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Ce, { label: d("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(la, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Xt({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const B2 = [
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
], Da = 60, Qc = 50, Jc = 10, e0 = [0.4, 0.7, 1, 0.6, 0.35];
function Kt({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  presentation: o = "bar",
  recording: l,
  capture: m,
  transcript: h,
  onRecordingChange: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const [w, y] = T("off"), [b, v] = T(!1), [N, A] = T(0), [M, H] = T(!0), [S, P] = T(void 0), [C, V] = T(""), E = B(null), j = B(null), R = B(null), $ = B(null), I = B(!1), K = l === !0 && !b, Z = w !== "off" || K, L = w === "live" || K && m === !0, W = (h ?? "").trim(), F = [
    "mds-voice-input",
    r ? "mds-voice-input--disabled" : "",
    o === "inline" ? "mds-voice-input--inline" : "",
    Z ? "mds-voice-input--recording" : "",
    p
  ].filter(Boolean).join(" ");
  Q(() => {
    if (l === !0)
      return () => {
        v(!1);
      };
  }, [l]), Q(() => {
    if (!Z) return;
    const J = window.setTimeout(() => A(0), 0);
    return () => window.clearTimeout(J);
  }, [Z]);
  const X = B(!1);
  Q(() => {
    const J = Z && !X.current, _ = !Z && X.current;
    X.current = Z, J ? (I.current = !1, u?.(!0), L || requestAnimationFrame(() => j.current?.focus())) : _ && !I.current && u?.(!1, "cancelled");
  }, [Z]);
  const re = B(!1);
  Q(() => {
    const J = L && !re.current;
    re.current = L, J && (u?.(!0, "started"), requestAnimationFrame(() => R.current?.focus()));
  }, [L]);
  const he = B(!1);
  Q(() => {
    he.current || (he.current = !0, Z || u?.(!1));
  }, []), Q(() => {
    if (!L) return;
    const J = window.setInterval(() => {
      A((_) => Math.min(_ + 1, Da));
    }, 1e3);
    return () => window.clearInterval(J);
  }, [L]);
  const ce = () => {
    const J = e ?? "";
    return J === "" ? W : `${J} ${W}`;
  }, G = (J = !1) => {
    if (y("off"), v(!0), A(0), J && P(d("voice.endedAtMinute")), W === "")
      H(!1);
    else {
      const _ = ce();
      a?.(_), H(!0), V(d("voice.reviewAnnouncement").replace("{text}", _)), o === "bar" && requestAnimationFrame(() => $.current?.focus());
    }
    I.current = !0, u?.(!1, "ended");
  };
  Q(() => {
    if (L) {
      if (N >= Da) {
        const J = window.setTimeout(() => G(!0), 0);
        return () => window.clearTimeout(J);
      }
      if (N >= Jc && W === "") {
        const J = window.setTimeout(() => {
          y("off"), v(!0), A(0), H(!1), I.current = !0, u?.(!1, "ended");
        }, 0);
        return () => window.clearTimeout(J);
      }
    }
  }, [N, L, W]);
  const fe = () => {
    y("off"), v(!0), A(0), I.current = !0, u?.(!1, "cancelled");
  }, be = () => {
    H(!0), P(void 0), V(""), y("live");
  }, Ne = `${Math.floor(N / 60)}:${String(N % 60).padStart(2, "0")}`, He = N >= Qc, pe = W !== "" ? h : d("voice.recordingWord"), O = d(L ? "voice.recording" : "voice.moment"), ge = L ? d("voice.started") : Z ? "" : C, le = (J) => /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t(
      Ce,
      {
        ref: j,
        label: d("voice.cancel"),
        onPress: fe,
        disabled: r,
        className: "mds-voice-cancel",
        children: /* @__PURE__ */ t(Mt, { size: 24 })
      }
    ),
    /* @__PURE__ */ t("div", { className: J ? "mds-voice-inline" : "mds-voice-bar-body", role: "status", "aria-label": O, children: L ? /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: e0.map((_, ie) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": _ }, ie)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: pe }),
      /* @__PURE__ */ c(
        "span",
        {
          className: He ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption",
          "aria-hidden": "true",
          children: [
            Ne,
            He ? ` ${d("voice.tenLeft")}` : ""
          ]
        }
      )
    ] }) : /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", "aria-hidden": "true", children: d("voice.moment") }) }),
    L ? /* @__PURE__ */ t(
      Ce,
      {
        ref: R,
        label: d("voice.stop"),
        onPress: () => G(!1),
        disabled: r,
        className: "mds-voice-finish",
        children: /* @__PURE__ */ t(Tr, { size: 24 })
      }
    ) : null
  ] });
  return /* @__PURE__ */ c("div", { ref: x, id: f, style: g, className: F, "data-ds-check": "voice-input", ...k, children: [
    Z ? o === "inline" ? (
      /* Decision 74(هـ) + §3.2: the FLAT cluster in the HOST's field
       * place — the host's box is the surface (no bar floor). */
      le(!0)
    ) : /* @__PURE__ */ t("div", { className: "mds-voice-bar", role: "status", "aria-label": O, children: le(!1) }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(Ce, { label: d("voice.start"), onPress: be, disabled: r || n === "loading", children: /* @__PURE__ */ t(Br, { size: 24 }) }) : null,
      o === "bar" && (e !== void 0 || !M || N > 0) ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          An,
          {
            label: d("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: E
          }
        ),
        /* @__PURE__ */ t(Se, { variant: "primary", ref: $, onPress: () => {
        }, disabled: e === void 0 || e === "", children: d("voice.send") })
      ] }) : null
    ] }),
    M ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    S ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: S }) : null,
    i ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: ge })
  ] });
}
const T2 = [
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
], Fa = $e("quality.slide-confirm-ratio"), t0 = $e("motion.hold-confirm.ms"), n0 = $e("motion.press-cancel-px");
function a0() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const r0 = { max: 0, direction: "rtl" };
function Z2({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const h = B(null), u = B(null), [p, f] = T(0), [g, x] = T(!1), [k, w] = T(!1), [y, b] = T(!1), [v, N] = T(r0), [A, M] = T(!1), H = B({ x: 0, moved: !1 }), S = B(void 0), P = me(() => {
    const G = h.current?.getBoundingClientRect(), fe = u.current?.getBoundingClientRect();
    if (!G || !fe || G.width <= fe.width) return v;
    const be = {
      max: G.width - fe.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (be.max !== v.max || be.direction !== v.direction) && N(be), be;
  }, [v]);
  Be(() => {
    P();
  }), Be(() => {
    if (typeof ResizeObserver > "u") return;
    const G = new ResizeObserver(() => P());
    return h.current && G.observe(h.current), () => G.disconnect();
  }, [P]);
  const C = r !== "idle", [V, E] = T(C);
  V !== C && (E(C), C || (f(0), M(!1))), Q(
    () => () => window.clearTimeout(S.current),
    []
  );
  const j = () => {
    window.clearTimeout(S.current), w(!1), b(!1), M(!0), H.current.moved = !0;
    const G = P();
    f(G.max), n?.();
  }, R = () => {
    w(!0), S.current = window.setTimeout(() => {
      j();
    }, t0);
  }, $ = () => {
    window.clearTimeout(S.current), w(!1);
  }, I = (G) => {
    a || r !== "idle" || (P(), H.current = { x: G.clientX, moved: !1 }, M(!1), x(!0), G.currentTarget.setPointerCapture?.(G.pointerId), R());
  }, K = (G) => {
    if (!g) return;
    const fe = G.clientX - H.current.x;
    Math.abs(fe) > n0 && (H.current.moved = !0, $());
    const be = v.direction === "rtl" ? -fe : fe, Ne = Math.min(Math.max(be, 0), v.max);
    f(Ne);
  }, Z = (G, fe) => {
    if (!g || (G.currentTarget.releasePointerCapture?.(G.pointerId), x(!1), $(), A)) return;
    const be = v.max > 0 ? p / v.max : 0;
    fe && be >= Fa ? (f(v.max), j()) : (fe || (H.current.moved = !1), f(0));
  }, L = () => {
    if (H.current.moved) {
      H.current.moved = !1;
      return;
    }
    a || r !== "idle" || g || A || ($(), b(!0));
  }, W = (G) => {
    h.current = G, typeof l == "function" ? l(G) : l && (l.current = G);
  }, F = C || A ? v.max : p, X = v.max > 0 ? F / v.max : 0, re = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    g ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !A && X >= Fa && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), ce = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * F}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: g || a0() ? "none" : "transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)"
  };
  return /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: W,
        type: "button",
        id: s,
        style: o,
        className: re,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": d("slide.srName", { label: e }),
        onClick: L,
        "data-ds-check": "slide-to-confirm",
        ...m,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - X, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: u,
              className: "mds-slide-confirm-handle",
              style: ce,
              onPointerDown: I,
              onPointerMove: K,
              onPointerUp: (G) => Z(G, !0),
              onPointerCancel: (G) => Z(G, !1),
              children: [
                k ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 24 }) }) : /* @__PURE__ */ t(et, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ t(
      Pn,
      {
        label: e,
        caption: d("slide.confirmCaption"),
        value: d("slide.confirmValue"),
        onPress: j,
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
const j2 = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function De({
  children: e,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  flip: s = !1,
  onPress: o,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const f = B(null);
  Lr(f);
  const g = o !== void 0, { isPressed: x, pressProps: k } = te({ onPress: o, disabled: !1 }), w = 'button, a, input, select, textarea, [role="button"]', y = (M) => {
    const H = M.target, S = M.currentTarget;
    if (!H || !S || H === S) return !1;
    for (let P = H; P && P !== S; P = P.parentElement)
      if (P.matches(w)) return !0;
    return !1;
  }, b = g ? {
    onPointerDown: (M) => {
      y(M) || k.onPointerDown(M);
    },
    onPointerMove: k.onPointerMove,
    onPointerUp: k.onPointerUp,
    onPointerCancel: k.onPointerCancel
  } : {}, v = g ? (M) => {
    (M.key === "Enter" || M.key === " ") && (M.preventDefault(), o?.());
  } : void 0, N = (M) => {
    f.current = s ? M : null, typeof u == "function" ? u(M) : u && (u.current = M);
  }, A = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    g ? "mds-surface--pressable" : "",
    x ? "mds-surface--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s ? N : u,
      id: m,
      style: h,
      className: A,
      "data-ds-check": "surface",
      role: g ? "button" : void 0,
      tabIndex: g ? 0 : void 0,
      onKeyDown: v,
      ...b,
      ...p,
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
const L2 = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function Zn({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const g = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: p, id: h, style: u, className: g, "data-ds-check": "text-field", ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: x, children: [
      e,
      l ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: x,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: i,
        "aria-label": h ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(Dt, { size: 14 }) : null,
      /* @__PURE__ */ t("span", { children: ue({ text: n }) })
    ] }) : null
  ] });
}
const $2 = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function jn(e) {
  let n = 0;
  return e.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const i0 = /\D+/g;
function s0(e) {
  const n = e.replace(i0, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
const o0 = /^\d+(?:\.\d{1,3})?$/;
function l0(e) {
  const n = e.trim().replace(/[,،]/g, "");
  if (!n || !o0.test(n)) return;
  const a = Number(n);
  return Number.isFinite(a) && a > 0 ? a : void 0;
}
function _a(e, n, a) {
  return a ? Number.isInteger(e) && e >= 3 && e <= 10 ? a.plural : a.singular : n;
}
function V2({
  label: e,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  model: o = "range",
  firstFrom: l,
  minItems: m,
  maxItems: h,
  lockStructure: u = !1,
  unitForms: p,
  className: f,
  id: g,
  style: x,
  ref: k,
  ...w
}) {
  const y = o === "from", b = y ? a.map((z) => ({ ...z, to: void 0 })).sort((z, D) => z.from - D.from).map((z, D) => D === 0 && l !== void 0 ? { ...z, from: l } : z) : jn(a), [v, N] = T(null), [A, M] = T(!1), [H, S] = T(""), [P, C] = T(""), [V, E] = T(""), [j, R] = T(void 0), [$, I] = T(void 0), [K, Z] = T(void 0), L = B(0), W = h !== void 0 && b.length >= h, F = m !== void 0 && b.length > 0 && b.length < m, X = !y && (v === "new" || typeof v == "number" && v === b.length - 1), re = v === "new" ? b.length > 0 && b[b.length - 1]?.to !== void 0 ? b[b.length - 1]?.to + 1 : 1 : typeof v == "number" ? b[v]?.from ?? 1 : 1, he = y && (v === 0 || v === "new" && b.length === 0), ce = (z) => {
    const D = typeof z == "number" ? b[z] : void 0;
    S(D?.to !== void 0 ? String(D.to) : ""), C(D ? String(D.from) : ""), E(D && D.price !== null && D.price !== void 0 ? String(D.price) : ""), R(void 0), I(void 0), Z(void 0), M(!1), N(z);
  }, G = () => {
    N(null), M(!1);
  }, fe = d(v === "new" ? "tier.addRow" : "tier.editRow"), be = () => v === null || v === "new" ? {} : { prev: b[v - 1], next: b[v + 1] }, Ne = () => {
    const z = l0(P);
    if (z === void 0) {
      I(d("tier.errorNeedStart"));
      return;
    }
    const { prev: D, next: Y } = be();
    if (D && z <= D.from) {
      I(d("tier.errorAbovePrev", { n: D.from }));
      return;
    }
    if (Y && z >= Y.from) {
      I(d("tier.errorBelowNext", { n: Y.from }));
      return;
    }
    return I(void 0), z;
  }, He = () => {
    const z = Number(V);
    if (V === "" || !Number.isFinite(z) || z <= 0) {
      Z(d("amount.biggerThanZero"));
      return;
    }
    const { prev: D } = be();
    if (D && z > Number(D.price)) {
      Z(d("tier.errorPriceAbove", { price: Te(D.price, { texts: xe() }).display }));
      return;
    }
    return Z(void 0), z;
  }, pe = () => {
    if (y) {
      const D = Ne(), Y = He();
      return { ok: D !== void 0 && Y !== void 0 };
    }
    const z = s0(H);
    return z === void 0 ? (R(X ? void 0 : d("tier.errorNeedEnd")), Z(V === "" || Number(V) <= 0 ? d("amount.biggerThanZero") : void 0), { ok: !1 }) : z <= re ? (R(d("tier.errorBelow", { min: re })), Z(V === "" || Number(V) <= 0 ? d("amount.biggerThanZero") : void 0), { ok: !1 }) : V === "" || Number(V) <= 0 ? (R(void 0), Z(d("amount.biggerThanZero")), { ok: !1 }) : (R(void 0), Z(void 0), { to: z, ok: !0 });
  }, O = () => {
    if (y) {
      const oe = Ne(), we = He();
      if (oe === void 0 || we === void 0 || v === null) return;
      let U;
      v === "new" ? (L.current += 1, U = [...b, { value: `tier-${L.current}`, from: 1, price: we }]) : U = b.map((ae, ke) => ke === v ? { ...ae, from: oe, price: we } : ae), U = U.sort((ae, ke) => ae.from - ke.from).map((ae, ke) => ke === 0 && l !== void 0 ? { ...ae, from: l } : ae), r?.(U), G();
      return;
    }
    const { to: z, ok: D } = pe();
    if (!D || v === null) return;
    const Y = Number(V);
    let ne;
    v === "new" ? (L.current += 1, ne = [
      ...b,
      { value: `tier-${L.current}`, from: 1, to: z, price: Y }
    ]) : ne = b.map((oe, we) => we === v ? { ...oe, to: z, price: Y } : oe), r?.(jn(ne)), G();
  }, ge = () => {
    if (v === null || v === "new" || y && v === 0) return;
    const z = b.filter((D, Y) => Y !== v);
    r?.(y ? z.sort((D, Y) => D.from - Y.from) : jn(z)), G();
  }, le = (z) => y ? d("tier.fromRow", { from: z.from, unit: _a(z.from, n, p) }) : z.to === void 0 ? d("tier.rangeUp", { from: z.from }) : `${d("tier.range", { from: z.from, to: z.to })} ${n}`, J = (z) => {
    if (y) {
      const ne = d("tier.fromRow", { from: z.from, unit: _a(z.from, n, p) }), oe = Te(z.price, { texts: xe() }).aria;
      return d("tier.srRow", { range: ne, price: oe });
    }
    const D = z.to === void 0 ? d("tier.srRangeUp", { from: z.from }) : `${d("tier.srRange", { from: z.from, to: z.to })} ${n}`, Y = Te(z.price, { texts: xe() }).aria;
    return d("tier.srRow", { range: D, price: Y });
  }, _ = (z) => {
    if (!y || z === 0) return;
    const D = b[z - 1], Y = b[z];
    if (D && Y && Y.from <= D.from)
      return d("tier.errorAbovePrev", { n: D.from });
  }, ie = !y && b.length > 0 && b[b.length - 1]?.to === void 0, de = [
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
      style: x,
      className: de,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...w,
      children: [
        /* @__PURE__ */ t(It, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((z) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] }, z)) }) : b.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i || u,
            "aria-label": d("tier.addFirst"),
            onClick: () => ce("new"),
            children: [
              /* @__PURE__ */ t(un, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: d("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(De, { children: b.map((z, D) => /* @__PURE__ */ c("div", { className: "mds-price-tier-row-wrap", children: [
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "mds-price-tier-row",
              disabled: i,
              "aria-label": J(z),
              "data-ds-check": D === 0 ? "price-tier-row" : void 0,
              onClick: () => ce(D),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: le(z) }),
                /* @__PURE__ */ t(ye, { value: z.price })
              ]
            }
          ),
          _(D) ? /* @__PURE__ */ t("span", { className: "mds-price-tier-row-error mds-type-caption", children: _(D) }) : null
        ] }, z.value)) }) }),
        F ? /* @__PURE__ */ t("span", { className: "mds-price-tier-min-hint mds-type-caption", role: "status", children: d("tier.minItemsHint", { count: Vt(m, cn.tiers) }) }) : null,
        s === "idle" && !u && !ie && !W && b.length > 0 ? /* @__PURE__ */ t(
          Se,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ t(un, { size: 20 }),
            onPress: () => ce("new"),
            children: d("tier.addRow")
          }
        ) : null,
        v !== null ? /* @__PURE__ */ t(
          Ze,
          {
            variant: "form",
            label: fe,
            headerActions: v !== "new" && !u && !he && !(m !== void 0 && b.length <= m) ? /* @__PURE__ */ t(
              Ce,
              {
                label: d("tier.deleteRow"),
                onPress: () => M(!0),
                children: /* @__PURE__ */ t(mo, { size: 24 })
              }
            ) : void 0,
            onDismiss: G,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-price-tier-price-wrap",
                  onBlur: y ? He : void 0,
                  children: /* @__PURE__ */ t(
                    Vr,
                    {
                      label: y && p ? d("tier.priceOfUnit", { unit: p.defined }) : d("tier.price"),
                      value: V,
                      state: K ? "error" : "idle",
                      caption: K,
                      onChange: (z) => {
                        E(z), Z(void 0);
                      }
                    }
                  )
                }
              ),
              y ? /* @__PURE__ */ t(
                Zn,
                {
                  label: d("tier.from"),
                  value: he && l !== void 0 ? String(l) : P,
                  disabled: he || u,
                  inputMode: "decimal",
                  state: $ ? "error" : "idle",
                  caption: $ ?? (he && l !== void 0 ? d("tier.firstFromCaption") : void 0),
                  onChange: (z) => {
                    C(z), I(void 0);
                  },
                  onBlur: Ne
                }
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t(
                  Zn,
                  {
                    label: d("tier.from"),
                    value: String(re),
                    disabled: !0,
                    inputMode: "numeric"
                  }
                ),
                /* @__PURE__ */ t(
                  Zn,
                  {
                    label: d("tier.to"),
                    value: H,
                    state: j ? "error" : "idle",
                    caption: j ?? (X ? d("tier.upTo") : void 0),
                    inputMode: "numeric",
                    onChange: (z) => {
                      S(z), R(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ t(st, { label: d("tier.saveRow"), onPress: O })
            ] })
          }
        ) : null,
        A ? /* @__PURE__ */ t(
          Pn,
          {
            label: d("tier.confirmTitle"),
            caption: d("tier.confirmCaption"),
            value: d("tier.deleteRow"),
            onPress: ge,
            onDismiss: () => M(!1)
          }
        ) : null
      ]
    }
  );
}
const R2 = [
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
], d0 = "—", c0 = 3;
function m0({ item: e }) {
  if (e.value === void 0 || e.value === null || e.value === "")
    return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      d0,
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
function u0({
  items: e,
  variant: n = "default",
  columns: a = 1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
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
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: l,
      id: s,
      style: o,
      className: h,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...m,
      children: r === "loading" ? Array.from({ length: c0 }, (u, p) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(se, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(se, { variant: "body" }) })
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
            /* @__PURE__ */ t(m0, { item: u })
          ]
        },
        u.label
      ))
    }
  );
}
const E2 = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
];
function I2({
  heading: e,
  items: n,
  balancesHidden: a = !1,
  belowZeroHint: r,
  state: i = "idle",
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const { hidden: u } = Ee(), p = a || u, f = n.length === 0, g = i === "idle" && !p && n.some((x) => (Number(x.after) || 0) < 0);
  return /* @__PURE__ */ c(
    "dl",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-before-after", s].filter(Boolean).join(" "),
      "data-ds-check": "before-after",
      "aria-busy": i === "loading" || void 0,
      ...h,
      children: [
        /* @__PURE__ */ t("dt", { className: "mds-before-after-heading mds-type-label-strong", children: e }),
        i === "loading" ? /* @__PURE__ */ c("dd", { className: "mds-before-after-loading", children: [
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] }) : f ? (
          /* §3: «لم تغيّر شيئاً بعد.» — the idle line under the heading. */
          /* @__PURE__ */ t("dd", { className: "mds-before-after-idle mds-type-body", children: d("beforeAfter.idle") })
        ) : /* @__PURE__ */ t("dd", { className: "mds-before-after-rows", children: p ? /* @__PURE__ */ t(It, { hidden: !0, children: n.map((x) => /* @__PURE__ */ t(Oa, { row: x, hidden: !0 }, x.label)) }) : n.map((x) => /* @__PURE__ */ t(Oa, { row: x, hidden: !1 }, x.label)) }),
        g && r ? /* @__PURE__ */ t("dd", { className: "mds-before-after-hint mds-type-caption", children: r }) : null
      ]
    }
  );
}
function Oa({ row: e, hidden: n }) {
  const a = Number(e.after), r = !n && Number.isFinite(a) && a < 0;
  return /* @__PURE__ */ c("div", { className: "mds-before-after-row", "data-below": r ? "" : void 0, children: [
    /* @__PURE__ */ t("dt", { className: "mds-before-after-name mds-type-label", children: e.label }),
    /* @__PURE__ */ c("dd", { className: "mds-before-after-values", children: [
      /* @__PURE__ */ t(ye, { value: e.now, muted: !0, size: "md", className: "mds-before-after-now" }),
      /* @__PURE__ */ t(sl, { size: 16, className: "mds-before-after-arrow" }),
      /* @__PURE__ */ c("span", { className: "mds-before-after-after", children: [
        /* @__PURE__ */ t(ye, { value: e.after, size: "md", className: "mds-before-after-after-money" }),
        r ? /* @__PURE__ */ t(Me, { tone: "problem", label: d("beforeAfter.belowZero") }) : null
      ] })
    ] })
  ] });
}
const D2 = [
  "changes",
  "idle",
  "belowZero",
  "hiddenBalances",
  "loading"
], Gr = "—", h0 = 3;
function Yr(e) {
  return typeof e == "number" ? !0 : kn(e) && e.type === ye;
}
function p0(e) {
  const n = e.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of e) {
      const o = s[r];
      if (!(o == null || o === "") && !Yr(o)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function f0({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Gr }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : typeof e == "object" && e !== null && "money" in e ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function F2({
  label: e,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const [m, h] = T(!1), u = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), p = n.length > 0, f = p ? n[0] : [], g = a === "loading" || a === "empty" ? [] : n.slice(1), x = p0(g), k = a === "empty" || a === "idle" && n.length <= 1, w = Math.max(f.length, 3), y = f.length > 0 ? f.length : 1, b = g.length > 0 && g[0].every((v) => Yr(v));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: u,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ t(De, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            p ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: f.map((v) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: h0 }, (v, N) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: w }, (A, M) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(se, { variant: "body" }) }, M)) }, N)) : k ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Gr
              }
            ) }) : g.map((v, N) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": N === 0 && b ? "data-table-row" : void 0,
                children: v.map((A, M) => /* @__PURE__ */ t(f0, { cell: A, numeric: x[M] ?? !1 }, M))
              },
              `${N}-${v.map((A) => typeof A == "object" ? "" : String(A)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const _2 = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function g0({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = it(), p = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: p, "data-ds-check": "disclosure", ...h, children: [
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
const O2 = [
  "default",
  "closed",
  "open",
  "open-with-count"
], qa = 5, b0 = 3;
function Xr() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function za({ events: e, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of e)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ t(ee, { children: e.map((i, s) => /* @__PURE__ */ c(ra, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: i.day ? ue({ text: i.day }) : null }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Xr, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: ue({ text: i.time }) })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function q2({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const [l, m] = T(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), u = n === "loading" ? [] : e.slice(0, qa), p = n === "loading" ? [] : e.slice(qa);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: b0 }, (f, g) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Xr, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(se, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
        ] }, g)) : /* @__PURE__ */ t(za, { events: u, keyPrefix: "top" }),
        p.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          g0,
          {
            label: d("activity.fullLog"),
            caption: String(p.length),
            selected: l,
            onChange: m,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(za, { events: p, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const z2 = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Kr({
  label: e,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  action: i,
  children: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = s == null, f = i, { isPressed: g, pressProps: x } = te({ onPress: () => f ? f.onPress() : r?.(), disabled: p }), k = f !== void 0 || !p && r !== void 0, w = Ot(qt(n), {
    raw: n
  }), y = ["mds-section", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: h, id: l, style: m, className: y, "data-ds-check": "section", ...u, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: ue({ text: e }) }),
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
      k ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", g ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...x,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: f ? f.label : d("button.all") }),
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-icon", children: f?.icon ?? /* @__PURE__ */ t(et, { size: 16 }) })
          ]
        }
      ) : null
    ] }),
    s
  ] });
}
const W2 = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "withAction",
  "empty"
];
function gt(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(gt).join(" ") : kn(e) ? gt(e.props.children) : "";
}
function k0({
  item: e,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: () => a?.(e), disabled: n }), { hidden: o } = Ee(), l = [
    "mds-linked-chip",
    !o && e.direction !== void 0 ? `mds-linked-chip--${e.direction}` : "",
    i ? "mds-linked-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": gt(e.label),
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
function v0({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = te({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: n
  }), { hidden: o } = Ee(), l = [
    "mds-linked-row",
    !o && e.direction !== void 0 ? `mds-linked-row--${e.direction}` : "",
    i ? "mds-linked-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": gt(e.label),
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
function x0({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, o] = T(e[0]?.value ?? ""), [l, m] = T(""), h = l.trim().toLowerCase(), u = n.filter((p) => e.length > 0 && s !== "" && p.mode !== void 0 && p.mode !== s ? !1 : h === "" || gt(p.label).toLowerCase().includes(h));
  return /* @__PURE__ */ t(Ze, { label: d("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      pa,
      {
        leading: e.map((p) => ({ value: p.value, label: p.label })),
        value: s,
        onChange: o,
        label: d("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      $r,
      {
        label: d("linked.add"),
        placeholder: d("search.in", { area: d("linked.section") }),
        value: l,
        onChange: m
      }
    ) : null,
    u.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: d("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": d("linked.add"), children: u.map((p) => /* @__PURE__ */ t(ra, { children: /* @__PURE__ */ t(
      y0,
      {
        item: p,
        linked: a.some((f) => f.value === p.value),
        onPick: () => i(p)
      }
    ) }, p.value)) })
  ] }) });
}
function y0({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: a }), s = [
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
      "aria-label": gt(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: d("linked.linked") }) : null
      ]
    }
  );
}
function w0({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(Ze, { label: gt(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": d("linked.unlink"), children: /* @__PURE__ */ t(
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
function U2({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: o,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const [f, g] = T(!1), [x, k] = T(null);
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
      ref: u,
      id: m,
      style: h,
      className: w,
      "data-ds-check": "linked-objects",
      ...p,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": d("linked.section"), children: e.map((y, b) => /* @__PURE__ */ t(
        k0,
        {
          item: y,
          disabled: o,
          onPress: i,
          probe: b === 0
        },
        y.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: h,
      className: w,
      "data-ds-check": "linked-objects",
      ...p,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Kr, { label: d("linked.section"), caption: e.length, children: /* @__PURE__ */ t(De, { children: e.map((y) => /* @__PURE__ */ t(
          v0,
          {
            item: y,
            disabled: o,
            onPress: i,
            onLongPress: k
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          Se,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(Co, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => g(!0),
            children: d("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ t(
          x0,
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
        x ? /* @__PURE__ */ t(
          w0,
          {
            item: x,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), s?.(e.filter((y) => y.value !== x.value));
            }
          }
        ) : null
      ]
    }
  );
}
const G2 = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], N0 = {
  offline: Mr,
  locked: mn,
  info: Hr,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: yn,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: xn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Qr({
  tone: e,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = N0[e];
  let p = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), p = r.slice(0, 2));
  const f = [
    "mds-inline-banner",
    `mds-inline-banner--${e}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    p && p.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), g = u ? /* @__PURE__ */ t(u, {}) : null, x = /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: typeof n == "string" ? ue({ text: n }) : n });
  return !p || p.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        g,
        x,
        i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: f,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          g,
          x,
          i ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ t("div", { className: "mds-inline-banner-actions", children: p.map((k, w) => /* @__PURE__ */ t(
          Se,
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
const Y2 = [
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
function A0({
  label: e,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: u,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ t(
        Qr,
        {
          tone: "locked",
          label: `${d("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ t(
            Se,
            {
              variant: "text",
              size: "sm",
              loading: i === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: d("errorState.retry")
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
      style: l,
      className: u,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(Mr, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? d("errorState.offline") }),
        r ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          Se,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ t(la, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: d("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const X2 = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function S0({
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
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(mn, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? d("permissionNotice.sentence") })
      ]
    }
  );
}
const K2 = [
  "default",
  "inSurface"
];
function Q2({
  label: e,
  accessibilityLabel: n,
  leading: a,
  value: r,
  trailing: i,
  state: s = "idle",
  onRetry: o,
  headerActions: l,
  onDismiss: m,
  onClosed: h,
  children: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const w = B(null);
  Q(() => {
    if (s !== "idle") return;
    const v = w.current;
    if (!v || typeof document > "u" || typeof v.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const M = document.activeElement?.querySelector(".mds-entity-mark");
    if (!M || M === v) return;
    const H = M.getBoundingClientRect(), S = v.getBoundingClientRect();
    if (H.width < 1 || H.height < 1 || S.width < 1 || S.height < 1) return;
    const P = H.left + H.width / 2 - (S.left + S.width / 2), C = H.top + H.height / 2 - (S.top + S.height / 2), V = H.width / S.width, E = H.height / S.height;
    if (Math.abs(P) < 1 && Math.abs(C) < 1 && Math.abs(V - 1) < 0.02) return;
    const j = getComputedStyle(document.documentElement), R = parseFloat(j.getPropertyValue("--mds-motion-duration-lg")) || 360, $ = j.getPropertyValue("--mds-motion-ease-micro").trim() || "ease";
    v.animate(
      [
        { transform: `translate(${P}px, ${C}px) scale(${V}, ${E})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: R, easing: $, fill: "backwards" }
    );
  }, [s]);
  const y = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ t(
    Ze,
    {
      label: e,
      onDismiss: m,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...k,
      children: /* @__PURE__ */ t(A0, { onRetry: o })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    Ze,
    {
      label: e,
      onDismiss: m,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...k,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(se, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(se, { variant: "body" }),
            /* @__PURE__ */ t(se, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(De, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(De, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    Ze,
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
      headerActions: l,
      onDismiss: m,
      onClosed: h,
      className: y,
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "object-sheet",
      ...k,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(De, { children: /* @__PURE__ */ t(S0, {}) })
      ) : u
    }
  );
}
const J2 = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Jr({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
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
      ...l,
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
            /* @__PURE__ */ t(mt, { size: 16 }),
            /* @__PURE__ */ t("span", { children: d("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(mt, { size: 16 }),
            /* @__PURE__ */ t("span", { children: d("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const ep = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function tp({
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
      "aria-label": d("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(mn, { size: 16, className: "mds-locked-icon" })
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
          /* @__PURE__ */ t(mn, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: d("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(Jr, {}) })
        ] })
      ]
    }
  );
}
const np = [
  "default",
  "compact"
], Wa = ["today", "earlier"];
function Ua() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ t(se, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ t(se, { variant: "body" }),
      /* @__PURE__ */ t(se, { variant: "caption" })
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
  ] });
}
function ap({
  items: e,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const [h, u] = T(() => /* @__PURE__ */ new Set()), [p, f] = T(() => /* @__PURE__ */ new Set()), g = B(/* @__PURE__ */ new Set());
  Q(
    () => () => {
      for (const v of g.current) clearTimeout(v);
    },
    []
  );
  const x = (v) => {
    if (h.has(v)) return;
    const N = new Set(h);
    if (N.add(v), u(N), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const M = new Set(p);
      M.add(v), f(M);
      const H = typeof document < "u" && parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-duration-xs")
      ) || 120, S = setTimeout(() => {
        g.current.delete(S), f((P) => {
          const C = new Set(P);
          return C.delete(v), C;
        });
      }, H);
      g.current.add(S);
    }
  }, k = (v) => {
    v.unread === !0 && x(v.value), a?.(v);
  }, w = B(null);
  Be(() => {
    if (n === "loading") return;
    const v = w.current;
    if (!v) return;
    const N = v.closest(".mds-sheet-body"), A = () => {
      if (!N) return;
      const M = N.getBoundingClientRect().top;
      for (const H of v.querySelectorAll(".mds-notification-head")) {
        const S = N.scrollTop > 0 && H.getBoundingClientRect().top <= M + 1;
        H.classList.toggle("mds-notification-head--stuck", S);
      }
    };
    return A(), N?.addEventListener("scroll", A, { passive: !0 }), window.addEventListener("resize", A), () => {
      N?.removeEventListener("scroll", A), window.removeEventListener("resize", A);
    };
  }, [n, e]);
  const y = ["mds-notification-center", i].filter(Boolean).join(" "), b = Wa.map((v) => ({
    key: v,
    items: e.filter(
      (N) => (N.mode === "yesterday" ? "earlier" : N.mode ?? "today") === v
    )
  })).filter((v) => v.items.length > 0);
  return n === "empty" ? /* @__PURE__ */ t(
    Ze,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: o,
      ref: l,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ t(fa, { label: d("notify.empty") })
    }
  ) : n === "loading" ? /* @__PURE__ */ t(
    Ze,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: o,
      ref: l,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ t("div", { "aria-busy": "true", className: "mds-notification-center-content", children: Wa.map((v) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
        /* @__PURE__ */ t("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ t(se, { variant: "caption" }) }),
        /* @__PURE__ */ c(De, { "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Ua, {}),
          /* @__PURE__ */ t(Ua, {})
        ] })
      ] }, v)) })
    }
  ) : /* @__PURE__ */ t(
    Ze,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: o,
      ref: l,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ t("div", { className: "mds-notification-center-content", ref: w, children: b.map((v) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-notification-head-title mds-type-label-strong", children: d(v.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ t("span", { className: "mds-notification-head-count mds-type-amount-row", children: v.items.length })
        ] }),
        /* @__PURE__ */ t(De, { children: v.items.map((N) => {
          const A = N.unread === !0 && !h.has(N.value), M = p.has(N.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ t(
              ct,
              {
                leading: N.leading,
                label: A ? /* @__PURE__ */ c(ee, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    d("sr.unread"),
                    "، "
                  ] }),
                  N.label
                ] }) : N.label,
                value: A || M ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-notification-dot" + (M ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: N.time,
                className: "mds-notification-row" + (A ? "" : " mds-notification-row--read"),
                onPress: () => k(N)
              },
              N.value
            )
          );
        }) })
      ] }, v.key)) })
    }
  );
}
const rp = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], Qt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function P0() {
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ t("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { d: Qt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { d: Qt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { d: Qt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ t("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { d: Qt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function ip({
  children: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = B(null), [l, m] = T(!1);
  Q(() => {
    const u = o.current;
    if (!u) return;
    const p = () => m(u.scrollTop > 0);
    return p(), u.addEventListener("scroll", p, { passive: !0 }), () => u.removeEventListener("scroll", p);
  }, []);
  const h = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: h,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (l ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ t(P0, {}),
              /* @__PURE__ */ t(Jr, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-guest-content", ref: o, children: e })
      ]
    }
  );
}
const sp = [
  "default",
  "scrolled"
];
function M0(e) {
  return e.state ?? "next";
}
function op({ items: e, label: n, ref: a, ...r }) {
  return /* @__PURE__ */ t(
    "ol",
    {
      ref: a,
      className: "mds-step-list",
      "aria-label": `${n} · ${d("steps-count", { n: e.length })}`,
      ...r,
      children: e.map((i, s) => {
        const o = M0(i);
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
const Ln = d("start.stepBrowser"), $n = d("start.stepGoogle"), Ga = d("start.stepEmail"), lp = ["early", "mid", "last", "single"], dp = {
  early: [{ label: Ln }],
  mid: [
    { label: Ln, state: "done" },
    { label: $n, state: "now" },
    { label: Ga, state: "next" }
  ],
  last: [
    { label: Ln, state: "done" },
    { label: $n, state: "done" },
    { label: Ga, state: "done" }
  ],
  single: [{ label: $n, state: "now" }]
};
function cp({
  variant: e = "choice",
  label: n,
  line: a,
  art: r,
  selected: i = !1,
  ref: s,
  type: o = "button",
  onPress: l,
  ...m
}) {
  const { isPressed: h, pressProps: u } = te({ onPress: l }), p = [
    "mds-start-card",
    `mds-start-card--${e}`,
    i ? "mds-start-card--selected" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: s,
      type: o,
      className: p + (h ? " mds-start-card--pressed" : ""),
      "aria-pressed": e === "choice" ? i : void 0,
      "aria-label": e === "choice" && i ? d("startCard.selectedSr", { label: n }) : void 0,
      ...u,
      ...m,
      children: [
        /* @__PURE__ */ t("span", { className: `mds-start-card-art mds-start-card-art--${e}${e === "tile" ? " mds-art-fill" : ""}`, "aria-hidden": "true", children: r }),
        /* @__PURE__ */ c("span", { className: "mds-start-card-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-start-card-label mds-type-title-card", children: n }),
          /* @__PURE__ */ t("span", { className: "mds-start-card-line", children: a })
        ] }),
        e === "choice" ? /* @__PURE__ */ t("span", { className: "mds-start-card-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, {}) }) : null
      ]
    }
  );
}
function mp({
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
const dn = 1, Kn = 3;
function H0(e, n, a) {
  const r = (a - 1) / 2, i = (s) => Math.min(r, Math.max(-r, s));
  return { x: i(e), y: i(n) };
}
function C0(e) {
  return Math.min(Kn, Math.max(dn, e));
}
function up({
  shape: e = "square",
  label: n,
  src: a,
  alt: r,
  value: i,
  onChange: s,
  ref: o,
  ...l
}) {
  const [m, h] = T({ x: 0, y: 0, scale: 1 }), u = i ?? m, p = B(null), f = B(null), g = me(
    (b) => {
      const v = { ...H0(b.x, b.y, b.scale), scale: C0(b.scale) };
      i || h(v), s?.(v);
    },
    [s, i]
  ), x = (b) => {
    b.pointerType === "mouse" && b.button !== 0 || (f.current = { id: b.pointerId, lastX: b.clientX, lastY: b.clientY }, b.target.setPointerCapture?.(b.pointerId));
  }, k = (b) => {
    const v = f.current;
    if (!v || v.id !== b.pointerId || !p.current) return;
    const A = p.current.getBoundingClientRect().width || 1;
    g({
      ...u,
      x: u.x - (b.clientX - v.lastX) / A,
      y: u.y - (b.clientY - v.lastY) / A
    }), v.lastX = b.clientX, v.lastY = b.clientY;
  }, w = (b) => {
    f.current?.id === b.pointerId && (f.current = null);
  }, y = (b) => {
    const v = 8 / (p.current?.getBoundingClientRect().width || 296);
    b.key === "ArrowUp" ? (g({ ...u, y: u.y - v }), b.preventDefault()) : b.key === "ArrowDown" ? (g({ ...u, y: u.y + v }), b.preventDefault()) : b.key === "ArrowRight" ? (g({ ...u, x: u.x + v }), b.preventDefault()) : b.key === "ArrowLeft" ? (g({ ...u, x: u.x - v }), b.preventDefault()) : b.key === "+" || b.key === "=" ? (g({ ...u, scale: u.scale + 0.1 }), b.preventDefault()) : b.key === "-" && (g({ ...u, scale: u.scale - 0.1 }), b.preventDefault());
  };
  return Q(() => () => {
    f.current = null;
  }, []), /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      className: `mds-photo-crop mds-photo-crop--${e}`,
      ...l,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: p,
            className: "mds-photo-crop-stage",
            role: "application",
            "aria-label": `${n} · ${d("photo.crop.hint")}`,
            tabIndex: 0,
            onKeyDown: y,
            onPointerDown: x,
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
              "aria-label": d("photo.crop.zoomOut"),
              onClick: () => g({ ...u, scale: u.scale - 0.2 }),
              children: "−"
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-photo-crop-track",
              role: "slider",
              "aria-label": d("photo.crop.zoom"),
              "aria-valuemin": dn,
              "aria-valuemax": Kn,
              "aria-valuenow": Number(u.scale.toFixed(2)),
              tabIndex: 0,
              onKeyDown: y,
              children: /* @__PURE__ */ t(
                "span",
                {
                  className: "mds-photo-crop-track-fill",
                  style: { inlineSize: `${(u.scale - dn) / (Kn - dn) * 100}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": d("photo.crop.zoomIn"),
              onClick: () => g({ ...u, scale: u.scale + 0.2 }),
              children: "+"
            }
          )
        ] })
      ]
    }
  );
}
const B0 = je.quality["menu-max-options"];
function ei({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  layout: s,
  cells: o,
  allLabel: l,
  allFiltersLabel: m,
  appliedCount: h,
  onAllFilters: u,
  onCellOpen: p,
  onChipOpen: f,
  counter: g,
  trailing: x,
  className: k,
  id: w,
  style: y,
  ref: b,
  ...v
}) {
  if (s === "cells") {
    if (l === void 0)
      throw new Error('FilterChips: layout="cells" requires allLabel.');
    return /* @__PURE__ */ t(
      V0,
      {
        ref: b,
        cells: o ?? [],
        value: n,
        onChange: a,
        disabled: r,
        label: i,
        allLabel: l,
        allFiltersLabel: m,
        appliedCount: h,
        onAllFilters: u,
        onCellOpen: p,
        className: k,
        id: w,
        style: y,
        rest: v
      }
    );
  }
  if (s === "applied")
    return /* @__PURE__ */ t(
      L0,
      {
        ref: b,
        leading: e,
        value: n,
        onChange: a,
        disabled: r,
        label: i,
        trailing: x,
        className: k,
        id: w,
        style: y,
        rest: v
      }
    );
  if (s === "links" && e.length > 6)
    throw new Error('FilterChips: layout="links" is for up to 6 quick links (the links cap of decision 75 links).');
  return /* @__PURE__ */ t(
    T0,
    {
      ref: b,
      leading: e,
      value: n,
      disabled: r,
      label: i,
      toggle: (A) => {
        const M = n.includes(A) ? n.filter((H) => H !== A) : [...n, A];
        a(M);
      },
      links: s === "links",
      counter: s === "links" ? void 0 : g,
      appliedCount: h,
      onAllFilters: u,
      onChipOpen: f,
      className: k,
      id: w,
      style: y,
      rest: v
    }
  );
}
function T0({
  leading: e,
  value: n,
  disabled: a,
  label: r,
  toggle: i,
  links: s,
  counter: o,
  appliedCount: l,
  onAllFilters: m,
  onChipOpen: h,
  className: u,
  id: p,
  style: f,
  rest: g,
  ref: x
}) {
  const k = B(null), w = (b) => {
    k.current = b, typeof x == "function" ? x(b) : x && typeof x == "object" && (x.current = b);
  }, y = () => {
    const b = k.current;
    if (!b) return;
    const v = je.layout["scroll-peek-min"], N = je.layout["chip-gap"], A = b.querySelector(":scope > .mds-filter-chip");
    if (!A || b.scrollWidth <= b.clientWidth + 1) {
      A && A.classList.remove("mds-filter-chip--peek-lead"), b.scrollLeft = 0;
      return;
    }
    A.classList.add("mds-filter-chip--peek-lead");
    const M = b.getBoundingClientRect(), H = getComputedStyle(b).direction === "rtl", S = [...b.querySelectorAll(":scope > .mds-filter-chip")].map((C) => C.getBoundingClientRect()), P = S.filter((C) => H ? C.left < M.left - 1 && C.right > M.left : C.right > M.right + 1 && C.left < M.right)[0];
    if (P) {
      const C = H ? P.right - M.left : M.right - P.left;
      if (C >= v - 0.5) return;
      const V = Math.ceil(v - C);
      b.scrollLeft = b.scrollLeft + (H ? -V : V);
    } else {
      const C = S.filter((R) => R.left >= M.left && R.right <= M.right), V = C[C.length - 1], E = V ? H ? V.left - M.left : M.right - V.right : 0, j = Math.ceil(Math.min(v + E, v + N));
      b.scrollLeft = b.scrollLeft + (H ? -j : j);
    }
  };
  return Be(y, [e, n]), Q(() => {
    const b = k.current;
    if (!b || typeof ResizeObserver > "u") return;
    const v = new ResizeObserver(() => requestAnimationFrame(y));
    v.observe(b);
    for (const A of b.querySelectorAll(":scope > .mds-filter-chip"))
      v.observe(A);
    const N = document.fonts;
    return N && N.ready.then(() => y()), () => v.disconnect();
  }, []), /* @__PURE__ */ c(
    "div",
    {
      ref: w,
      id: p,
      style: f,
      className: ["mds-filter-chips", s ? "mds-filter-chips--links" : "", u].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      "data-ds-check": "filter-chips",
      ...g,
      children: [
        e.map((b) => /* @__PURE__ */ t(
          Z0,
          {
            chip: b,
            selected: n.includes(b.value),
            disabled: a || b.disabled === !0,
            onToggle: i,
            onChipOpen: h
          },
          b.value
        )),
        o ? /* @__PURE__ */ t(
          j0,
          {
            label: o.label,
            count: l ?? 0,
            disabled: a === !0,
            onPress: m
          }
        ) : null
      ]
    }
  );
}
function Z0({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r,
  onChipOpen: i
}) {
  const s = e.variant === "select", o = s && e.selectedLabel !== void 0, l = s ? o === !0 : n, { isPressed: m, pressProps: h } = te({
    onPress: () => {
      s ? i?.(e) : r(e.value);
    },
    disabled: a
  }), u = [
    "mds-filter-chip",
    l ? "mds-filter-chip--selected" : "",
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
      ...h,
      children: [
        l && !s ? /* @__PURE__ */ t(Fe, { size: 16, className: "mds-filter-chip-check" }) : null,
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
function j0({
  label: e,
  count: n,
  disabled: a,
  onPress: r
}) {
  const i = n > 0, { isPressed: s, pressProps: o } = te({ onPress: () => r?.(), disabled: a }), l = [
    "mds-filter-chip",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : "",
    "mds-filter-chip--counter"
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": i === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...o,
      children: [
        /* @__PURE__ */ t(al, { size: 16, className: "mds-filter-chip-counter-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: i ? `${e} · ${n}` : e })
      ]
    }
  );
}
function L0({
  leading: e,
  value: n,
  onChange: a,
  disabled: r,
  label: i,
  trailing: s,
  className: o,
  id: l,
  style: m,
  rest: h,
  ref: u
}) {
  const p = (f) => {
    a(n.filter((g) => g !== f));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: l,
      style: m,
      className: ["mds-filter-chips", "mds-filter-chips--applied", o].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips",
      ...h,
      children: [
        e.map((f) => /* @__PURE__ */ t(
          $0,
          {
            chip: f,
            disabled: r || f.disabled === !0,
            onRemove: p
          },
          f.value
        )),
        s
      ]
    }
  );
}
function $0({
  chip: e,
  disabled: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = te({
    onPress: () => a(e.value),
    disabled: n
  }), s = [
    "mds-filter-chip",
    "mds-filter-chip--applied-chip",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": `${d("filter.remove")} ${e.label}`,
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ c("span", { className: "mds-filter-chip-label", children: [
        e.label,
        " ✕"
      ] })
    }
  );
}
function V0({
  ref: e,
  cells: n,
  value: a,
  onChange: r,
  disabled: i,
  label: s,
  allLabel: o,
  allFiltersLabel: l,
  appliedCount: m,
  onAllFilters: h,
  onCellOpen: u,
  className: p,
  id: f,
  style: g,
  rest: x
}) {
  const k = n.length > 4, w = k ? n.slice(0, 3) : n, [y, b] = T(null), v = B(null), N = (A, M) => {
    M === "" ? (r(a.filter((H) => H !== A.value)), A.menu?.onClear?.()) : r([...a.filter((H) => H !== A.value), M]), b(null);
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (A) => {
        v.current = A, typeof e == "function" ? e(A) : e && (e.current = A);
      },
      id: f,
      style: g,
      className: ["mds-filter-cells", p].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips-cells",
      ...x,
      children: [
        w.map((A, M) => /* @__PURE__ */ t(
          R0,
          {
            cell: A,
            selectedValue: a.find((H) => H === A.value) ?? null,
            selectedLabel: A.selectedLabel,
            allLabel: o,
            disabled: i || A.disabled === !0,
            open: y === A.value,
            onOpenChange: (H) => b(H ? A.value : null),
            onChoose: (H) => N(A, H),
            onCellOpen: u
          },
          `cell-${M}`
        )),
        k && l ? /* @__PURE__ */ t(
          D0,
          {
            label: l,
            count: m ?? 0,
            allZeroLabel: o,
            disabled: i,
            onPress: h
          }
        ) : null
      ]
    }
  );
}
function R0({
  cell: e,
  selectedValue: n,
  selectedLabel: a,
  allLabel: r,
  disabled: i,
  open: s,
  onOpenChange: o,
  onChoose: l,
  onCellOpen: m
}) {
  const { isPressed: h, pressProps: u } = te({
    onPress: () => {
      g ? o(!s) : m?.(e);
    },
    disabled: i
  }), p = B(null), f = e.menu, g = !i && f !== void 0 && f.options.length <= B0, x = n !== null;
  if (e.shortLabel !== void 0 && e.selectedLabel === void 0)
    throw new Error("FilterChips: shortLabel needs its full name — set selectedLabel too (the reader hears it).");
  const k = e.label, w = x && a ? [k, a].join(d("sr.listSeparator")) : [k, r].join(d("sr.listSeparator")), y = [
    "mds-filter-cell",
    x ? "mds-filter-cell--selected" : "",
    h ? "mds-filter-cell--pressed" : "",
    s ? "mds-filter-cell--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: p,
        type: "button",
        className: y,
        disabled: i,
        "aria-haspopup": "listbox",
        "aria-expanded": s,
        "aria-label": w,
        "data-ds-check": "filter-cell",
        ...u,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-filter-cell-name", children: [
            /* @__PURE__ */ t("span", { className: "mds-filter-cell-name-text", children: k }),
            g ? /* @__PURE__ */ t(ot, { size: 14, className: "mds-filter-cell-caret", "aria-hidden": "true" }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-filter-cell-value", children: x && e.shortLabel ? e.shortLabel : x && a ? a : r })
        ]
      }
    ),
    g && s ? /* @__PURE__ */ t(
      E0,
      {
        cellRef: p,
        menu: f,
        selectedValue: n,
        onChoose: l,
        onClose: () => o(!1)
      }
    ) : null
  ] });
}
function E0({
  cellRef: e,
  menu: n,
  selectedValue: a,
  onChoose: r,
  onClose: i
}) {
  const s = B(null), o = B(null), [l, m] = T(null), [h, u] = T(!1), p = n.size, f = p === "wide" ? je.size["menu-width-wide"] : p === "standard" ? je.size["menu-width"] : null;
  Be(() => {
    const w = e.current, y = s.current;
    if (!w || !y) return;
    const b = w.getBoundingClientRect(), v = window.innerWidth, N = window.innerHeight, A = je.layout["screen-margin-phone"], M = je.size["menu-min-width"], H = je.layout["chip-gap"], S = f ?? Math.max(b.width, M, y.offsetWidth), P = (w.ownerDocument.documentElement.dir || "ltr") === "rtl";
    let C;
    if (P) {
      let $ = Math.min(b.right, v - A);
      $ - S < A && ($ = Math.min(v - A, A + S)), C = $ - S;
    } else
      C = b.left, C + S > v - A && (C = Math.max(A, v - A - S));
    const V = N - b.bottom, E = y.offsetHeight, j = V < E + H && b.top > E + H, R = j ? N - b.top + H : b.bottom + H;
    if (m({ left: C, block: R, above: j }), u(f === null && E > N * 0.7), f !== null && o.current) {
      const $ = Math.max(0, N - b.bottom - H - A);
      o.current.style.maxHeight = `${Math.min(
        $,
        parseFloat(getComputedStyle(o.current).maxHeight) || $
      )}px`;
    }
  }, [e, n, f]), Q(() => {
    l !== null && o.current && (o.current.querySelector('[aria-selected="true"]') ?? o.current.querySelector('[role="option"]'))?.focus();
  }, [l]), Q(() => {
    const w = (y) => {
      y.key === "Escape" && i();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [i]);
  const g = [
    { value: "", label: n.clearLabel },
    ...n.options
  ], x = (w) => {
    r(w), e.current?.focus();
  }, k = /* @__PURE__ */ t(ee, { children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-list", ref: o, role: "listbox", tabIndex: -1, children: g.map((w) => {
    const y = w.value !== "" && w.value === a;
    return /* @__PURE__ */ t(
      I0,
      {
        option: w,
        selected: y,
        stacked: f !== null,
        onChoose: () => x(w.value)
      },
      w.value
    );
  }) }) });
  return h ? /* @__PURE__ */ t("div", { className: "mds-filter-menu mds-filter-menu--sheet", ref: s, role: "presentation", children: /* @__PURE__ */ t("div", { className: "mds-filter-menu-sheet-surface", children: k }) }) : /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t(
      "div",
      {
        className: "mds-filter-menu-backdrop",
        onPointerDown: (w) => {
          w.preventDefault(), w.stopPropagation(), i();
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
        ref: s,
        role: "presentation",
        style: l ? { left: l.left, insetBlockStart: l.block } : void 0,
        children: k
      }
    )
  ] });
}
function I0({
  option: e,
  selected: n,
  stacked: a,
  onChoose: r
}) {
  const { isPressed: i, pressProps: s } = te({ onPress: r, disabled: e.disabled === !0 }), o = [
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
            n ? /* @__PURE__ */ t(Fe, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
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
        n ? /* @__PURE__ */ t(Fe, { size: 20, className: "mds-filter-menu-option-check", "aria-hidden": "true" }) : null
      ] })
    }
  );
}
function D0({
  label: e,
  count: n,
  allZeroLabel: a,
  disabled: r,
  onPress: i
}) {
  const { isPressed: s, pressProps: o } = te({ onPress: () => i?.(), disabled: r }), l = [
    "mds-filter-cell",
    "mds-filter-cell--all",
    n > 0 ? "mds-filter-cell--selected" : "",
    s ? "mds-filter-cell--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: l,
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
const hp = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips",
  "selectChips",
  "counterChip"
];
function ga({ children: e, className: n, id: a, style: r, ref: i, ...s }) {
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
const pp = [
  "default",
  "inSurface"
], gn = 80, ti = je.size["dot-signal"] / 2, F0 = je.border["signal-line"], yt = ti + F0 / 2;
function _0(e, n, a = "period") {
  const r = e.length, i = Math.min(...e), s = Math.max(...e), o = a === "zero" ? 0 : i, l = s - o, m = (p) => r === 1 ? gn - yt : yt + p / (r - 1) * (gn - 2 * yt), h = (p) => l === 0 ? a === "zero" ? n - yt : n / 2 : yt + (1 - (p - o) / l) * (n - 2 * yt);
  return { points: e.map((p, f) => `${m(f).toFixed(2)},${h(p).toFixed(2)}`).join(" "), endX: m(r - 1), endY: h(e[r - 1]) };
}
function ni({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: o,
  baseline: l = "period"
}) {
  const m = i ?? je.size["sparkline-height"], h = !r && e.length >= 1 ? _0(e, m, l) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${gn} ${m}`,
      width: s ? "100%" : gn,
      height: m,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        h && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: h.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        h ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${h.endX.toFixed(2)} ${h.endY.toFixed(2)} L ${h.endX.toFixed(2)} ${h.endY.toFixed(2)}`,
              strokeWidth: o ?? je.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: h.endX, cy: h.endY, r: ti }) : null
      ]
    }
  );
}
function fp({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  valueVariant: s = "number-lg",
  valueTone: o = "neutral",
  valueSlot: l = "number",
  trailing: m,
  draft: h,
  tone: u = "start",
  corner: p,
  contentHeight: f = !1,
  align: g = "start",
  direction: x,
  status: k,
  amountBand: w,
  empty: y = !1,
  landed: b,
  onLandedEnd: v,
  onPress: N,
  disabled: A = !1,
  className: M,
  id: H,
  style: S,
  ref: P,
  ...C
}) {
  const { isPressed: V, pressProps: E } = te({ onPress: () => N?.(), disabled: A });
  lt(b, v);
  const j = l !== "none", { hidden: R } = Ee(), $ = h !== void 0, I = i != null && typeof i != "string", K = i === void 0 ? xe().missingGlyph : I ? i : R && $ ? xe().hiddenGlyph : i, Z = Ot(qt(typeof i == "string" ? i : void 0), {
    enabled: !I && !(R && $),
    raw: typeof i == "string" ? i : void 0
  }), L = (X) => X === void 0 ? xe().missingGlyph : R && $ ? xe().hiddenGlyph : X, W = [
    "mds-tile",
    /* القرار 78(ب): `corner` OVERRIDES `tone` — with a corner passed
     * the manual tone class never rides (the position rules of the
     * grid, or the explicit corner below, own the radius alone); with
     * no corner the manual `tone` keeps today's behavior untouched. */
    p === void 0 ? `mds-tile--${u}` : "",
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
    V ? "mds-tile--pressed" : "",
    A ? "mds-tile--disabled" : "",
    M
  ].filter(Boolean).join(" "), F = e ?? (x ? /* @__PURE__ */ t(
    "span",
    {
      className: [
        "mds-tile-money-circle",
        x === "in" ? "mds-tile-money-circle--in" : "mds-tile-money-circle--out",
        R ? "mds-tile-money-circle--hidden" : ""
      ].filter(Boolean).join(" "),
      children: x === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {})
    }
  ) : null);
  return /* @__PURE__ */ t(
    "button",
    {
      ref: P,
      id: H,
      style: S,
      type: "button",
      className: W,
      disabled: A,
      "data-ds-exempt": A ? void 0 : "",
      ...p !== void 0 ? { "data-ds-corner": p } : {},
      ...E,
      "data-ds-check": "tile",
      ...rt({ landed: b }),
      ...C,
      children: y ? (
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
          m ? /* @__PURE__ */ t("span", { className: "mds-tile-ghost-sub mds-type-caption", children: ue({ text: m }) }) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          F ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: F }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          h ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            ni,
            {
              values: h,
              hidden: R,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          j ? /* @__PURE__ */ t(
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
              ...I ? {} : Z.attrs,
              children: I ? K : /* @__PURE__ */ c(ee, { children: [
                Z.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-old", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: L(Z.from ?? void 0) }) }, `o${Z.n}`) : null,
                /* @__PURE__ */ t("span", { className: "mds-value-swap-new", children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: L(typeof i == "string" ? i : void 0) }) }, `n${Z.n ?? 0}`),
                Z.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${Z.n}`) : null
              ] })
            }
          ) : null,
          g === "center" || m ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: k ?? (m ? /* @__PURE__ */ t("span", { className: "mds-tile-line-text", children: ue({ text: m }) }) : null) }) : null
        ] })
      ] })
    }
  );
}
const gp = [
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
function O0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Jt({ value: e }) {
  const { hidden: n } = Ee(), r = e === void 0 ? xe().missingGlyph : n ? xe().hiddenGlyph : null, { whole: i, cents: s } = O0(e ?? xe().missingGlyph), o = (e ?? "").length > 9, [l, m] = T(!1), h = B(null);
  return Be(() => {
    const f = h.current, g = f?.closest(".mds-hero-amount") ?? f?.parentElement;
    if (!g || !f) return;
    const x = document.createElement("span");
    x.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", x.setAttribute("aria-hidden", "true"), x.dir = "ltr", x.textContent = r !== null ? r : `${i}${s}`;
    const k = f.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && x.appendChild(k.cloneNode(!0)), f.appendChild(x);
    const w = x.offsetWidth > g.clientWidth + 1;
    x.remove(), m((y) => y === w ? y : w);
  }), /* @__PURE__ */ t("span", { ref: h, className: `mds-hero-value ${o || l ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Ya({
  values: e,
  fill: n = !1,
  baseline: a
}) {
  const { hidden: r } = Ee(), i = B(null), [s, o] = T(
    je.size["hero-sparkline-height"]
  );
  return Be(() => {
    if (!n) return;
    const l = i.current;
    if (!l) return;
    const m = () => {
      const u = l.getBoundingClientRect().height;
      u > 0 && o((p) => Math.abs(p - u) < 1 ? p : u);
    };
    if (m(), typeof ResizeObserver > "u") return;
    const h = new ResizeObserver(m);
    return h.observe(l), () => h.disconnect();
  }, [n]), /* @__PURE__ */ t(
    "span",
    {
      ref: i,
      className: "mds-hero-sparkline" + (n ? " mds-hero-headline-spark" : ""),
      "aria-hidden": "true",
      children: /* @__PURE__ */ t(
        ni,
        {
          values: e,
          hidden: r,
          height: n ? s : je.size["hero-sparkline-height"],
          fullWidth: !0,
          baseline: a,
          lineClassName: "mds-hero-sparkline-line",
          dotClassName: "mds-hero-sparkline-dot",
          dotSize: je.size["chart-now-point"]
        }
      )
    }
  );
}
function q0({ action: e }) {
  const { isPressed: n, pressProps: a } = te({ onPress: e.onPress });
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
function bp({
  label: e,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: o,
  draft: l,
  draftScale: m,
  layout: h = "stack",
  actions: u,
  onDismiss: p,
  onChange: f,
  className: g,
  id: x,
  style: k,
  ref: w,
  ...y
}) {
  const { isPressed: b, pressProps: v } = te({ onPress: () => p?.() }), { hidden: N } = Ee(), A = a === "status", M = N && n !== void 0 && !A, H = Ot(qt(n), {
    enabled: !A && !M && !r,
    raw: n,
    onAnchor: !0
  }), S = h === "headline", P = S ? (u ?? []).slice(0, 2) : [], C = B(null), [V, E] = T(!1);
  Be(() => {
    if (!S || !s) return;
    const $ = C.current;
    if (!$) return;
    const I = () => {
      const L = C.current;
      if (!L) return;
      const W = L.querySelector(".mds-hero-headline-name"), F = L.querySelector(".mds-hero-headline-diff");
      if (!W || !F) {
        E((G) => G === !1 ? G : !1);
        return;
      }
      const X = F.style.flexBasis;
      F.style.flexBasis = "auto";
      const re = W.getBoundingClientRect(), he = F.getBoundingClientRect(), ce = re.height === 0 && he.height === 0 ? !1 : he.top >= re.bottom - 2 || he.bottom <= re.top + 2;
      F.style.flexBasis = X, E((G) => G === ce ? G : ce);
    };
    if (I(), document.fonts?.ready?.then(() => I()).catch(() => {
    }), typeof ResizeObserver > "u") return;
    const K = new ResizeObserver(I);
    if (K.observe($), typeof MutationObserver > "u") return;
    const Z = new MutationObserver(I);
    return Z.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["style"]
    }), () => {
      K.disconnect(), Z.disconnect();
    };
  }, [S, s, e]);
  const j = !A && !N && typeof n == "string" && (n.trim().startsWith("-") || n.trim().startsWith("−")), R = [
    "mds-hero-surface",
    A ? "mds-hero-surface--status" : "",
    S ? "mds-hero-surface--headline" : "",
    S && !P.length ? "mds-hero-surface--no-actions" : "",
    S && s ? "mds-hero-surface--with-diff" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "section",
    {
      ref: w,
      id: x,
      style: k,
      className: R,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...y,
      children: S ? (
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
              "data-diff-below": V ? "on" : void 0,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-hero-headline-name mds-type-title-section", children: e }),
                r || !s ? null : /* @__PURE__ */ t("span", { className: "mds-hero-headline-diff mds-type-caption", children: s }),
                A ? null : /* @__PURE__ */ t(
                  Aa,
                  {
                    className: "mds-hero-toggle",
                    onChange: f
                  }
                )
              ]
            }
          ),
          r ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-hero-amount mds-hero-amount--headline", children: /* @__PURE__ */ t(se, { variant: "hero" }) }),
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
                  "aria-hidden": M || void 0,
                  children: [
                    /* @__PURE__ */ c(
                      "span",
                      {
                        className: [
                          "mds-hero-value-swap",
                          H.n !== null ? "mds-value-swap" : ""
                        ].filter(Boolean).join(" "),
                        ...H.attrs,
                        children: [
                          H.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-old",
                              children: /* @__PURE__ */ t(Jt, { value: H.from ?? void 0 })
                            },
                            `o${H.n}`
                          ) : null,
                          /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-new",
                              children: /* @__PURE__ */ t(Jt, { value: n })
                            },
                            `n${H.n ?? 0}`
                          ),
                          H.n !== null ? /* @__PURE__ */ t(
                            "span",
                            {
                              className: "mds-value-swap-flash"
                            },
                            `f${H.n}`
                          ) : null
                        ]
                      }
                    ),
                    i && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: i }) : null
                  ]
                },
                M ? "hidden" : "shown"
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
                  ...v,
                  children: o
                }
              ) : null,
              M ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden }) : null
            ] }),
            l ? /* @__PURE__ */ t(Ya, { values: l, fill: !0, baseline: m }) : /* @__PURE__ */ t("span", { className: "mds-hero-headline-spark", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-hero-divider", "aria-hidden": "true" }),
          P.length ? /* @__PURE__ */ t(
            "div",
            {
              className: "mds-hero-actions",
              role: "group",
              "aria-label": d("hero.shortcutsSr"),
              children: P.map(($) => /* @__PURE__ */ t(q0, { action: $ }, $.label))
            }
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
          j ? /* @__PURE__ */ t(Me, { tone: "problem", label: d("money.badgeBelowZero") }) : null,
          A ? null : /* @__PURE__ */ t(
            Aa,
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
            /* @__PURE__ */ t("p", { className: "mds-hero-amount", children: /* @__PURE__ */ t(se, { variant: "hero" }) }),
            /* @__PURE__ */ t("p", { className: "mds-hero-line", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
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
                "aria-hidden": M || void 0,
                children: [
                  /* @__PURE__ */ c(
                    "span",
                    {
                      className: [
                        "mds-hero-value-swap",
                        H.n !== null ? "mds-value-swap" : ""
                      ].filter(Boolean).join(" "),
                      ...H.attrs,
                      children: [
                        H.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-old",
                            children: /* @__PURE__ */ t(Jt, { value: H.from ?? void 0 })
                          },
                          `o${H.n}`
                        ) : null,
                        /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-new",
                            children: /* @__PURE__ */ t(Jt, { value: n })
                          },
                          `n${H.n ?? 0}`
                        ),
                        H.n !== null ? /* @__PURE__ */ t(
                          "span",
                          {
                            className: "mds-value-swap-flash"
                          },
                          `f${H.n}`
                        ) : null
                      ]
                    }
                  ),
                  i && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: i }) : null
                ]
              },
              M ? "hidden" : "shown"
            ),
            M ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: xe().hidden }) : null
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
                  ...v,
                  children: o
                }
              ) : null
            ] })
          ) : null,
          l ? /* @__PURE__ */ t(Ya, { values: l, baseline: m }) : null
        ] })
      ] })
    }
  );
}
const kp = [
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
function vp({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: o,
  children: l,
  onPress: m,
  landed: h,
  onLandedEnd: u,
  presence: p,
  onPresenceEnd: f,
  disabled: g = !1,
  className: x,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const { isPressed: v, pressProps: N } = te({ onPress: () => m?.(), disabled: g });
  lt(h, u);
  const A = m !== void 0 || o !== void 0, M = l != null, H = o ? "a" : A ? "button" : "div", S = [
    "mds-object-card",
    v ? "mds-object-card--pressed" : "",
    g ? "mds-object-card--disabled" : "",
    M ? "mds-object-card--with-action" : "",
    A ? "" : "mds-object-card--passive",
    x
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: y, id: k, style: w, className: ["mds-object-card-wrap", g ? "mds-object-card-wrap--disabled" : "", x].filter(Boolean).join(" "), "data-ds-check": "object-card", ...rt({ id: k, landed: h, presence: p }), onAnimationEnd: kt(f), ...b, children: [
    /* @__PURE__ */ c(
      H,
      {
        className: S,
        href: o,
        type: H === "button" ? "button" : void 0,
        disabled: H === "button" ? g : void 0,
        ...A ? N : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Ie, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: typeof r == "string" ? ue({ text: r }) : r }) : null,
            i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? (
              /* ع4: أرقام القيمة وحدها في العزل المشترك والحرف خارجه —
                 عزل السطر كله بـbdi ltr كان يقلب «11:00 ص» إلى «ص 11:00». */
              ue({ text: i })
            ) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    M ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: l }) : null
  ] });
}
const xp = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function z0(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function W0({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: l = !1,
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const { isPressed: g, pressProps: x } = te({ onPress: () => o?.() }), { hidden: k } = Ee(), w = kn(a), y = k && !w && a !== void 0 && a !== null && !l, b = w ? null : a, v = Ot(qt(b), {
    enabled: !y && !l && !w,
    raw: b
  }), N = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: h, style: u, className: N, "data-ds-check": "metric", ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ c(ee, { children: [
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
    ] }) : w ? /* @__PURE__ */ c(ee, { children: [
      a,
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) : /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ c(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero",
            v.n !== null ? "mds-value-swap" : ""
          ].filter(Boolean).join(" "),
          ...v.attrs,
          children: [
            v.n !== null ? /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-old", children: Xa(v.from) }, `o${v.n}`) : null,
            /* @__PURE__ */ t("span", { className: "mds-metric-value mds-value-swap-new", children: Xa(b) }, `n${v.n ?? 0}`),
            v.n !== null ? /* @__PURE__ */ t("span", { className: "mds-value-swap-flash" }, `f${v.n}`) : null
          ]
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !l ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: i }) : null,
    s && !l ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", g ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...x,
        children: s
      }
    ) : null
  ] });
}
function Xa(e) {
  const { whole: n, cents: a } = z0(e ?? "—");
  return /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: n }),
    a ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: a }) : null
  ] });
}
const yp = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function wp({ size: e, ...n }) {
  return /* @__PURE__ */ t(
    W0,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const Np = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Vn = /* @__PURE__ */ new Set(), ai = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    ai.seen = !0;
  },
  !0
);
const U0 = $e("motion.press-cancel-px"), en = { current: null };
function Ap({
  open: e,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = B(null), f = B(null), g = B(null), [x, k] = T(e ? "shown" : "hidden"), [w, y] = T(e);
  e !== w && (y(e), e && x !== "shown" ? k("shown") : !e && x === "shown" && k("closing"));
  const b = x !== "hidden", v = x === "closing", [N, A] = T(!1), [M, H] = T(!1), [S, P] = T(!1), [C, V] = T(0), E = B(a);
  Q(() => {
    E.current = a;
  }, [a]);
  const j = B(r);
  Q(() => {
    j.current = r;
  }, [r]);
  const R = B(null), $ = B(0), I = B(0), K = B(!1), Z = B(!1), [L] = T(() => /* @__PURE__ */ Symbol("side-panel")), W = me(() => {
    const O = f.current;
    return !O || typeof window > "u" ? 1 : window.getComputedStyle(O).direction === "ltr" ? -1 : 1;
  }, []), F = me((O) => {
    k("hidden"), A(!1), V(0), H(!1), P(!1), K.current = !1, R.current?.focus?.(), O && E.current?.(), j.current?.();
  }, []), X = B(!1), re = me(() => {
    Z.current || (X.current = !0, k((O) => O === "shown" ? "closing" : O));
  }, []), he = B(() => {
  });
  Q(() => {
    he.current = re;
  }, [re]);
  const ce = B(W);
  Q(() => {
    ce.current = W;
  }, [W]), Q(() => {
    if (x !== "closing") return;
    const O = X.current;
    X.current = !1;
    const ge = f.current, le = g.current;
    ge && (ge.style.transform = `translateX(${100 * ce.current()}%)`), le && (le.style.opacity = "0");
    let J = !1, _ = null, ie = null, de = null;
    const z = () => {
      J || D || (D = !0, _ && ie && _.removeEventListener("transitionend", ie), de !== null && clearTimeout(de), F(O));
    };
    let D = !1;
    const Y = typeof requestAnimationFrame == "function" ? (ae) => requestAnimationFrame(ae) : (ae) => setTimeout(ae, 0), oe = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-lg") ?? "", we = parseFloat(oe), U = Number.isNaN(we) ? 0 : Math.ceil((oe.includes("ms") ? we : we * 1e3) * 4) + 120;
    return de = setTimeout(z, U), Y(() => {
      if (J) return;
      if (_ = f.current, !_) {
        z();
        return;
      }
      const ke = (typeof getComputedStyle == "function" ? getComputedStyle(_) : null)?.transitionDuration ?? "";
      if (!(ke && ke !== "0s" && ke !== "")) {
        z();
        return;
      }
      const Oe = String(ke).split(",");
      let ze = 0;
      for (const We of Oe) {
        const Ue = parseFloat(We);
        Number.isNaN(Ue) || (ze = Math.max(ze, We.includes("ms") ? Ue : Ue * 1e3));
      }
      ie = (We) => {
        We.target === _ && z();
      }, de !== null && clearTimeout(de), de = setTimeout(z, Math.ceil(ze * 1.25) + 40), _.addEventListener("transitionend", ie);
    }), () => {
      J = !0, _ && ie && _.removeEventListener("transitionend", ie), de !== null && clearTimeout(de);
    };
  }, [x, F]), Q(() => {
    if (!b) return;
    if (Z.current = n, Vn.add(L), n || Id(L), $.current = performance.now(), typeof document < "u") {
      const J = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-duration-lg"
      ) ?? "", _ = parseFloat(J);
      I.current = Number.isNaN(_) ? 0 : J.includes("ms") ? _ : _ * 1e3;
    }
    let O = null;
    const ge = p.current;
    if (!n && ge && typeof window < "u" && typeof document < "u" && window.getComputedStyle(ge).position === "fixed") {
      O = [];
      let le = ge.parentElement;
      for (; le; ) {
        for (const J of Array.from(le.parentElement?.children ?? []))
          J !== le && J instanceof HTMLElement && !J.contains(ge) && (J.setAttribute("inert", ""), O.push(J));
        le = le.parentElement;
      }
    }
    return () => {
      if (Vn.delete(L), n || Dd(L), O) for (const le of O) le.removeAttribute("inert");
    };
  }, [b, L]), Q(() => {
    if (!b || !e || x === "closing") return;
    const O = document.activeElement ?? null;
    O && p.current && !p.current.contains(O) && (R.current = O);
  }, [b]), Q(() => {
    if (!b || x === "closing") return;
    const O = f.current, ge = g.current;
    O && (O.style.transform = ""), ge && (ge.style.opacity = "");
    const le = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (_) => setTimeout(() => _(performance.now()), 0), J = le(() => {
      le(() => A(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(J);
    };
  }, [b, x]), Q(() => {
    if (!N || !b || x === "closing" || Z.current) return;
    const O = f.current;
    if (!O) return;
    const ge = O;
    let le = !1;
    const J = () => {
      le || (le = !0, O.removeEventListener("transitionend", _), clearTimeout(D), ge.focus?.());
    }, _ = (ne) => {
      ne.target === O && J();
    }, de = (typeof getComputedStyle == "function" ? getComputedStyle(O) : null)?.transitionDuration ?? "", z = de && de !== "0s" && de !== "";
    let D = setTimeout(() => {
    }, 0);
    if (!z)
      return J(), clearTimeout(D), () => {
      };
    let Y = 0;
    for (const ne of String(de).split(",")) {
      const oe = parseFloat(ne);
      Number.isNaN(oe) || (Y = Math.max(Y, ne.includes("ms") ? oe : oe * 1e3));
    }
    return D = setTimeout(J, Math.ceil(Y * 1.25) + 40), O.addEventListener("transitionend", _), () => {
      le = !0, O.removeEventListener("transitionend", _), clearTimeout(D);
    };
  }, [N, v, b]), Q(() => {
    if (!b || x === "closing") return;
    const O = f.current;
    if (!O) return;
    const ge = (le) => {
      if (le.key !== "Tab") return;
      const J = Array.from(
        O.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (D) => D.getAttribute("aria-hidden") !== "true" && !D.hasAttribute("inert") && window.getComputedStyle(D).visibility !== "hidden"
      );
      if (!J.length) return;
      const _ = J[0], ie = J[J.length - 1], de = document.activeElement, z = de !== null && O.contains(de);
      le.shiftKey && (!z || de === _) ? (le.preventDefault(), ie.focus()) : !le.shiftKey && (!z || de === ie) && (le.preventDefault(), _.focus());
    };
    return O.addEventListener("keydown", ge), () => O.removeEventListener("keydown", ge);
  }, [b, x]), Q(() => {
    const O = (ge) => {
      if (ge.key !== "Escape" || !b || x === "closing" || Z.current) return;
      const le = f.current;
      if (!le) return;
      let J = null;
      for (const ie of Vn) J = ie;
      if (J !== L) return;
      const _ = le.getBoundingClientRect();
      if (_.width > 0 && typeof document.elementFromPoint == "function") {
        const ie = _.left + _.width / 2, de = _.top + Math.min(_.height / 2, 400), z = document.elementFromPoint(ie, de);
        if (z && !le.contains(z) && !(p.current?.contains(z) ?? !1)) return;
      }
      re();
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [b, x, L, re]);
  const G = B(null), fe = () => f.current?.getBoundingClientRect().width ?? 0, be = (O) => {
    if (!Z.current && !(O.pointerType === "mouse" && O.button !== 0) && (G.current = {
      id: O.pointerId,
      startX: O.clientX,
      startY: O.clientY,
      lastX: O.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, x === "closing")) {
      const ge = f.current;
      ge && (ge.style.transform = C ? `translateX(${C}px)` : "");
      const le = g.current;
      le && (le.style.opacity = ""), X.current = !1, k("shown"), A(!0);
    }
  };
  Q(() => {
    const O = (J) => {
      const _ = G.current;
      if (!_ || _.id !== J.pointerId || x === "closing") return;
      const ie = J.clientX - _.startX, de = J.clientY - _.startY, z = W();
      if (!_.locked)
        if (N && Math.abs(ie) >= U0 && Math.abs(ie) > Math.abs(de))
          _.locked = !0, K.current = !0, H(!0);
        else
          return;
      const D = performance.now(), Y = D - _.lastT;
      Y > 0 && (_.velocity = z * (J.clientX - _.lastX) / Y), _.lastX = J.clientX, _.lastT = D;
      const ne = z * ie;
      let oe;
      ne >= 0 ? oe = ne : oe = Math.max(-24, ne * 0.25), V(oe);
      const we = fe(), U = g.current;
      U && we > 0 && (U.style.opacity = String(Math.max(0, Math.min(1, 1 - oe / we))));
    }, ge = () => {
      const J = G.current;
      if (!J || (G.current = null, !J.locked)) return;
      H(!1);
      const _ = fe(), ie = C, de = _ > 0 && ie > _ * 0.3, z = J.velocity > 0.6;
      if (de || z)
        re();
      else {
        V(0), P(!0);
        const D = g.current;
        D && (D.style.opacity = "");
        const Y = f.current, ne = () => {
          P(!1), Y && Y.removeEventListener("transitionend", oe);
        }, oe = (we) => {
          we.target === Y && ne();
        };
        Y && typeof Y.addEventListener == "function" && (Y.addEventListener("transitionend", oe), setTimeout(ne, 400));
      }
    }, le = () => {
      const J = G.current;
      if (!J || (G.current = null, !J.locked)) return;
      H(!1), V(0), P(!0);
      const _ = g.current;
      _ && (_.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", O), window.addEventListener("pointerup", ge), window.addEventListener("pointercancel", le), () => {
      window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", ge), window.removeEventListener("pointercancel", le);
    };
  }, [x, N, C, W, re]);
  const Ne = (O) => {
    K.current && (O.preventDefault(), O.stopPropagation(), K.current = !1);
  }, { density: He } = ia(), pe = [
    "mds-side-panel",
    He === "large" ? "mds-side-panel--driver" : "",
    N && !v ? "mds-side-panel--open" : "",
    v ? "mds-side-panel--closing" : "",
    M ? "mds-side-panel--dragging" : "",
    S ? "mds-side-panel--returning" : "",
    o
  ].filter(Boolean).join(" ");
  return b ? /* @__PURE__ */ c(
    "div",
    {
      ref: (O) => {
        p.current = O, O && (O.close = () => he.current()), typeof h == "function" ? h(O) : h && (h.current = O);
      },
      id: l,
      style: m,
      className: pe,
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
            onPointerDown: (O) => {
              en.current = O.pointerId;
            },
            onPointerUp: (O) => {
              en.current === O.pointerId && (en.current = null, !(performance.now() - $.current < I.current) && re());
            },
            onPointerCancel: () => {
              en.current = null;
            },
            onClick: () => {
              ai.seen || performance.now() - $.current < I.current || re();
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
            onPointerDown: be,
            onClickCapture: Ne,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const Sp = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], G0 = $e("motion.brand.invite.tip-ms"), Y0 = $e("quality.invite-tip-tap-guard-ms"), X0 = $e("motion.press-cancel-px"), K0 = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function Ka() {
  if (typeof document > "u") return !1;
  const e = document.activeElement;
  if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of K0)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function Q0(e, n) {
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
function Pp({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: o,
  inviteTip: l,
  inviteTipAllowed: m,
  onInviteTipEnd: h,
  className: u,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const k = B(null), [w, y] = T("idle"), [b, v] = T(null), N = B(null), A = B({ inviteTip: l, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n });
  Q(() => {
    A.current = { inviteTip: l, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n };
  });
  const M = B([]), H = B(0), S = B(!0), P = B(!1), C = B(null), V = me(() => {
    M.current.forEach((D) => window.clearTimeout(D)), M.current = [];
  }, []), E = me(
    (D) => {
      if (!(!P.current && D !== "blocked") && (V(), !S.current)) {
        if (S.current = !0, P.current = !1, A.current.onInviteTipEnd?.(D), D === "opened" && A.current.onPress?.(), D === "blocked") {
          y("idle"), v(null);
          return;
        }
        y((Y) => Y === "idle" ? Y : "leaving"), M.current.push(window.setTimeout(() => {
          y("idle"), v(null);
        }, on + 60));
      }
    },
    [V]
  ), j = me(() => {
    const D = A.current;
    if (D.inviteTip && D.inviteTipAllowed !== !1) {
      if (Ka()) {
        D.onInviteTipEnd?.("blocked");
        return;
      }
      S.current = !1, P.current = !0, v(null), y("measuring");
    }
  }, []);
  Q(() => V, [V]);
  const [R, $] = T(!0);
  Q(() => {
    const D = () => {
      const Y = k.current?.closest(".mds-context-bar"), ne = Y ? Y.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      $((oe) => oe === ne >= 360 ? oe : ne >= 360);
    };
    return D(), window.addEventListener("resize", D), () => window.removeEventListener("resize", D);
  }, []);
  const [I, K] = T(!1), Z = B(r);
  Q(() => {
    const D = Z.current;
    if (Z.current = r, !D || r) return;
    K(!0);
    const Y = window.setTimeout(() => K(!1), on);
    return () => window.clearTimeout(Y);
  }, [r]);
  const L = R && (r || I), [W, F] = T(!1), X = B(!1);
  Q(() => {
    X.current = W;
  });
  const [re, he] = T(!1), [ce, G] = T(i);
  ce !== i && (G(i), i || he(!1));
  const fe = B(!1), be = !i || re ? "idle" : W ? "playing" : "waiting", Ne = B([]), He = me(() => {
    Ne.current.forEach((D) => window.clearTimeout(D)), Ne.current = [];
  }, []), pe = me(
    (D) => {
      He();
      const Y = k.current?.querySelector("svg");
      if (Y)
        if (D)
          Y.style.transition = "none", Y.style.transform = "";
        else {
          const ne = getComputedStyle(Y).transform;
          Y.style.transition = "none", Y.style.transform = ne === "none" ? "" : ne, Y.getBoundingClientRect(), Y.style.transition = `transform ${on}ms var(--ds-motion-ease-move, ease)`, Y.style.transform = "rotate(0deg)";
        }
      F(!1), X.current = !1, fe.current = !1, he(!0), s?.(D), D && j();
    },
    [He, s, j]
  );
  Q(() => {
    if (!i) return;
    fe.current = !0;
    let D = 0;
    const Y = () => (D = window.setTimeout(() => {
      if (o && !o()) {
        Ne.current.push(Y());
        return;
      }
      ne();
    }, nt.idle), D), ne = () => {
      F(!0), X.current = !0;
      const U = k.current?.querySelector("svg");
      U && (U.style.transition = `transform ${nt.ms}ms var(--ds-motion-ease-move, ease)`, U.style.transform = `rotate(${nt.turn}deg)`);
      const ae = nt.ms + nt["signal-extra"];
      Ne.current.push(window.setTimeout(() => pe(!0), ae + 20));
    }, oe = () => {
      !fe.current || X.current || (window.clearTimeout(D), Ne.current.push(Y()));
    }, we = () => {
      fe.current && document.hidden && pe(!1);
    };
    return Ne.current.push(Y()), Ne.current.push(
      window.setTimeout(() => {
        fe.current && !X.current && pe(!1);
      }, nt["max-wait"])
    ), window.addEventListener("pointerdown", oe, !0), window.addEventListener("scroll", oe, !0), window.addEventListener("keydown", oe, !0), document.addEventListener("visibilitychange", we), () => {
      window.removeEventListener("pointerdown", oe, !0), window.removeEventListener("scroll", oe, !0), window.removeEventListener("keydown", oe, !0), document.removeEventListener("visibilitychange", we), He(), fe.current = !1, X.current = !1;
    };
  }, [i]), Be(() => {
    if (w !== "measuring") return;
    const D = k.current, Y = N.current, ne = Y?.querySelector(".mds-ask-tip-body");
    if (!D || !Y || !ne) {
      S.current = !0, P.current = !1, y("idle");
      return;
    }
    const oe = D.querySelector(".mds-ask-symbol"), U = (D.querySelector(".mds-ask-face") ?? D).getBoundingClientRect(), ae = oe ? oe.getBoundingClientRect() : U, ke = document.documentElement.clientWidth || U.right, Pe = getComputedStyle(D), Oe = parseFloat(Pe.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, ze = ne.offsetWidth, We = ae.left + ae.width / 2, Ue = Math.max(Oe, Math.min(We - ze / 2, ke - Oe - ze)), dt = U.bottom, Bt = Math.max(0, We - Ue), q = Y.offsetHeight || 24;
    if (Q0({ left: Ue, top: dt + 4, width: Math.max(ze, 1), height: Math.max(q - 4, 1) }, Y)) {
      E("blocked");
      return;
    }
    v({ left: Ue, top: dt, arrowX: Bt }), y("showing"), H.current = performance.now(), M.current.push(window.setTimeout(() => E("timeout"), G0));
  }, [w, E]), Q(() => {
    if (w !== "showing") return;
    const D = (U) => {
      const ae = U.target;
      if (!ae) return;
      const Pe = N.current?.querySelector(".mds-ask-tip-body");
      Pe instanceof Node && (Pe === ae || Pe.contains(ae)) || k.current?.contains(ae) || E("dismissed");
    }, Y = () => E("dismissed"), ne = () => E("dismissed"), oe = (U) => {
      const ae = U.target;
      ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable) && E("interrupted");
    }, we = window.setInterval(() => {
      Ka() && E("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", D, !0), window.addEventListener("scroll", Y, !0), window.addEventListener("keydown", ne, !0), document.addEventListener("focusin", oe, !0), () => {
      window.clearInterval(we), window.removeEventListener("pointerdown", D, !0), window.removeEventListener("scroll", Y, !0), window.removeEventListener("keydown", ne, !0), document.removeEventListener("focusin", oe, !0);
    };
  }, [w, E]);
  const O = (D) => {
    if (D.stopPropagation(), C.current = { x: D.clientX, y: D.clientY }, performance.now() - H.current < Y0) {
      E("dismissed");
      return;
    }
  }, ge = (D) => {
    D.stopPropagation();
    const Y = C.current;
    if (C.current = null, !Y) return;
    Math.hypot(D.clientX - Y.x, D.clientY - Y.y) < X0 ? E("opened") : E("dismissed");
  }, le = me(() => {
    if (P.current) {
      E("opened");
      return;
    }
    X.current && pe(!1), n?.();
  }, [pe, n, E]), { isPressed: J, pressProps: _ } = te({ onPress: le, onLongPress: a }), ie = me(
    (D) => {
      D.key !== "Enter" && D.key !== " " || (D.preventDefault(), X.current && pe(!1), n?.());
    },
    [pe, n]
  ), de = d(e ? "sr.askUnread" : "sr.ask"), z = me(
    (D) => {
      k.current = D, typeof g == "function" ? g(D) : g && (g.current = D);
    },
    [g]
  );
  return /* @__PURE__ */ c(
    "button",
    {
      ref: z,
      id: p,
      type: "button",
      className: ["mds-ask-button", u].filter(Boolean).join(" "),
      "aria-label": de,
      "data-ds-check": "ask-button",
      "data-pressed": J ? "" : void 0,
      "data-ds-invite": be === "idle" ? void 0 : be,
      "data-ds-ask-labeled": L ? "" : void 0,
      "data-ds-ask-label-fold": I ? "true" : void 0,
      style: { ...Zd(), ...f },
      onKeyDown: ie,
      ..._,
      ...x,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ t(Ft, { size: 24 }),
            e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          L ? /* @__PURE__ */ t("span", { className: "mds-ask-label", children: d("ask.label") }) : null
        ] }),
        w !== "idle" ? /* @__PURE__ */ c(
          "span",
          {
            ref: N,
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
                  onPointerUp: ge,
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
const Mp = [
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
function Hp({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const { isPressed: m, pressProps: h } = te({ onPress: a }), u = Vt(e, cn.unread), p = n ?? (e > 0 ? d("sr.notificationsCount", { counted: u }) : d("sr.notifications")), f = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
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
      "aria-label": p,
      "data-ds-check": "notifications-button",
      ...l,
      ...h,
      children: [
        /* @__PURE__ */ t(Ii, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Cp = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], J0 = {
  truck: "M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z",
  check: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
  x: "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z",
  tag: "M246.15,133.18,146.83,33.86A19.85,19.85,0,0,0,132.69,28H40A12,12,0,0,0,28,40v92.69a19.85,19.85,0,0,0,5.86,14.14l99.32,99.32a20,20,0,0,0,28.28,0l84.69-84.69A20,20,0,0,0,246.15,133.18Zm-98.83,93.17L52,131V52h79l95.32,95.32ZM104,88A16,16,0,1,1,88,72,16,16,0,0,1,104,88Z",
  clock: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"
}, e1 = {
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
function ri({ path: e, className: n }) {
  return /* @__PURE__ */ t("svg", { className: n, viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: e }) });
}
function t1({ name: e, className: n }) {
  return /* @__PURE__ */ t(ri, { path: J0[e], className: n });
}
function bt({ name: e, className: n }) {
  return /* @__PURE__ */ t(ri, { path: e1[e], className: n });
}
function Pt(...e) {
  return e.filter(Boolean).join(" ");
}
function ii(e, n, a) {
  const r = xe();
  return e.map((i) => typeof i == "string" ? i : "name" in i ? i.name : n ? a || Te(i.amount, { hidden: !0, texts: r }).aria : Te(i.amount, { hidden: !1, texts: r }).aria).join("");
}
function n1({ amount: e, hidden: n }) {
  const { hidden: a } = Ee();
  return /* @__PURE__ */ t("span", { className: n || a ? "mds-notification-kit-hidden" : void 0, children: /* @__PURE__ */ t(It, { hidden: a || n, children: /* @__PURE__ */ t(ye, { value: e, size: "inherit" }) }) });
}
function Qn({ parts: e, hidden: n }) {
  return e.map((a, r) => typeof a == "string" ? /* @__PURE__ */ t("span", { children: a }, r) : "name" in a ? /* @__PURE__ */ t("b", { children: a.name }, r) : /* @__PURE__ */ t(n1, { amount: a.amount, hidden: n }, r));
}
function si({ media: e, stamp: n }) {
  return /* @__PURE__ */ c(
    "span",
    {
      className: Pt("mds-notification-kit-media", e.kind === "stack" && "mds-notification-kit-media--stack"),
      "aria-hidden": "true",
      children: [
        e.kind === "photo" ? /* @__PURE__ */ t("img", { className: "mds-notification-kit-photo", src: e.src, alt: "" }) : null,
        e.kind === "stack" ? e.src.map((a) => /* @__PURE__ */ t("img", { className: "mds-notification-kit-photo", src: a, alt: "" }, a)) : null,
        e.kind === "icon" ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-photo", children: /* @__PURE__ */ t(bt, { name: e.icon, className: "mds-notification-kit-icon" }) }) : null,
        n && e.kind !== "stack" ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-stamp", children: /* @__PURE__ */ t(t1, { name: n, className: "mds-notification-kit-stamp-icon" }) }) : null
      ]
    }
  );
}
function Bp({
  count: e,
  label: n,
  arrivalKey: a,
  onPress: r,
  className: i,
  ref: s,
  ...o
}) {
  const [l, m] = T(e);
  e > 0 && e !== l && m(e);
  const [h, u] = T({ key: a, times: 0 });
  return h.key !== a && u({ key: a, times: h.times + 1 }), /* @__PURE__ */ t(
    "button",
    {
      ...o,
      ref: s,
      type: "button",
      className: Pt("mds-notifications-bell", e > 0 && "mds-notifications-bell--new", i),
      "aria-label": n,
      onClick: r,
      children: /* @__PURE__ */ c("span", { className: "mds-notifications-bell-tile", "aria-hidden": "true", children: [
        /* @__PURE__ */ t(
          "span",
          {
            className: Pt("mds-notifications-bell-swing", h.times > 0 && "mds-notifications-bell-swing--on"),
            children: /* @__PURE__ */ t(bt, { name: "bell", className: "mds-notifications-bell-icon" })
          },
          h.times
        ),
        /* @__PURE__ */ t("span", { className: "mds-notifications-bell-count", dir: "ltr", children: l > 9 ? "9+" : l })
      ] })
    }
  );
}
const a1 = 5e3, r1 = 16;
function Tp({
  item: e,
  hidden: n = !1,
  /* قاعدة المكتبة (ds-copy أ): النص من القاموس عبر t() — نفس نص النموذج. */
  hiddenLabel: a = d("money.ariaHidden"),
  duration: r = a1,
  onOpen: i,
  onDismiss: s,
  className: o,
  ref: l,
  ...m
}) {
  const [h, u] = T(e), [p, f] = T(!1), g = B(null), x = B(!1), k = B(s), w = e?.id ?? null;
  e && e !== h && u(e), Q(() => {
    k.current = s;
  }), Q(() => {
    let N = 0;
    const A = requestAnimationFrame(() => {
      N = requestAnimationFrame(() => f(w !== null));
    }), M = w === null ? void 0 : setTimeout(() => k.current(w), r);
    return () => {
      cancelAnimationFrame(A), cancelAnimationFrame(N), clearTimeout(M);
    };
  }, [w, r]);
  const y = e ?? h, b = p && e !== null, v = (N) => {
    g.current === null || !e || g.current - N.clientY <= r1 || (g.current = null, x.current = !0, s(e.id));
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ...m,
      ref: l,
      className: Pt("mds-notification-banner", b && "mds-notification-banner--open", o),
      role: "status",
      children: y ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: "mds-notification-banner-card",
          tabIndex: b ? 0 : -1,
          "aria-label": [ii(y.text, n, a), y.context].filter(Boolean).join(". "),
          onPointerDown: (N) => {
            g.current = N.clientY, x.current = !1;
          },
          onPointerMove: v,
          onPointerUp: () => {
            g.current = null;
          },
          onPointerCancel: () => {
            g.current = null;
          },
          onClick: () => {
            e && !x.current && i(e.id);
          },
          children: [
            /* @__PURE__ */ t(si, { media: y.media, stamp: y.stamp }),
            /* @__PURE__ */ c("span", { className: "mds-notification-banner-body", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-notification-banner-text", children: /* @__PURE__ */ t(Qn, { parts: y.text, hidden: n }) }),
              y.context ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-context", children: y.context }) : null
            ] }),
            /* @__PURE__ */ t(bt, { name: "caret-left", className: "mds-notification-banner-arrow" })
          ]
        }
      ) : null
    }
  );
}
function i1({
  item: e,
  /* قاعدة المكتبة (ds-copy أ): نصوص المكوّن من القاموس عبر t() — النصان
     أنفسهما اللذان سلّمهما النموذج («جديد» و«المبلغ مخفي»). */
  unreadLabel: n = d("button.new"),
  hiddenLabel: a = d("money.ariaHidden"),
  hidden: r = !1,
  offline: i = !1,
  returned: s = !1,
  onOpen: o,
  onAction: l,
  className: m,
  ref: h,
  ...u
}) {
  const p = r && e.actionsWhenHidden || e.actions || [], f = [
    e.unread ? `${n}. ` : "",
    ii(e.text, r, a),
    e.context ? `. ${e.context}` : "",
    `. ${e.time}`
  ].join("");
  return /* @__PURE__ */ c(
    "li",
    {
      ...u,
      ref: h,
      className: Pt(
        "mds-notification-row",
        /* الفاصل المشترك (notification-kit): الخط بين الصفين المتجاورين
            يعيش في المكتبة المشتركة لا في ملف الصف وحده. */
        "mds-notification-kit-row",
        e.unread && "mds-notification-row--unread",
        e.gone && "mds-notification-row--gone",
        s && "mds-notification-row--returned",
        m
      ),
      children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "mds-notification-row-open",
            "aria-label": f,
            onClick: () => o(e.id)
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-notification-row-grid", children: [
          /* @__PURE__ */ t(si, { media: e.media, stamp: e.stamp }),
          /* @__PURE__ */ c("div", { className: "mds-notification-row-body", "aria-hidden": "true", children: [
            /* @__PURE__ */ t("p", { className: "mds-notification-row-text", children: /* @__PURE__ */ t(Qn, { parts: e.text, hidden: r }) }),
            e.context ? /* @__PURE__ */ t("span", { className: "mds-notification-kit-context", children: e.context }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-notification-row-time", "aria-hidden": "true", children: [
            e.time,
            /* @__PURE__ */ t("span", { className: "mds-notification-row-dot" })
          ] }),
          e.due && !e.result ? /* @__PURE__ */ t("div", { className: "mds-notification-row-line", children: /* @__PURE__ */ c("span", { className: "mds-notification-row-due", children: [
            /* @__PURE__ */ t(bt, { name: "clock", className: "mds-notification-row-due-icon" }),
            e.due
          ] }) }) : null,
          e.result ? /* @__PURE__ */ c("div", { className: "mds-notification-row-line mds-notification-row-result", role: "status", children: [
            /* @__PURE__ */ t(bt, { name: "result", className: "mds-notification-row-result-icon" }),
            e.result
          ] }) : null,
          !e.result && p.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-notification-row-line mds-notification-row-actions", children: p.map((g) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: `mds-notification-row-action mds-notification-row-action--${g.tone}`,
              disabled: i,
              onClick: () => l?.(e.id, g.id),
              children: /* @__PURE__ */ t(Qn, { parts: g.text, hidden: r })
            },
            g.id
          )) }) : null
        ] })
      ]
    }
  );
}
const s1 = `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" focusable="false" viewBox="0 0 64 64"><circle class="mds-notifications-page-art-back" cx="32" cy="32" r="28" fill="var(--mds-color-brand-selected-bg, #E6EFF1)"/><path class="mds-notifications-page-art-bell" d="M32 14a13 13 0 0 1 13 13v9l4 6a2 2 0 0 1-1.700 3H16.700A2 2 0 0 1 15 42l4-6v-9a13 13 0 0 1 13-13z" fill="var(--mds-color-brand-logo, #164D59)" /><rect x="29" y="10" width="6" height="6" rx="3" fill="var(--mds-color-brand-data, #507F8B)" /><path class="mds-notifications-page-art-clapper" d="M26 45h12a6 6 0 0 1-12 0z" fill="var(--mds-color-brand-signal, #D97757)" /><path d="M24 27a8 8 0 0 1 6-7.700" fill="none" stroke="var(--mds-color-on-anchor-secondary, #A8C4C9)" stroke-width="2.600" stroke-linecap="round"/><circle class="mds-notifications-page-art-spark" cx="48" cy="17" r="6" fill="var(--mds-color-art-bell-spark, #E9B55F)"/></svg>
`, Qa = 40, o1 = { overflowAnchor: "none" }, l1 = [0, 1, 2, 3, 4];
function Zp({
  title: e,
  backLabel: n,
  end: a,
  state: r = "ready",
  groups: i,
  notices: s = [],
  offline: o = !1,
  hidden: l = !1,
  loadingTitle: m,
  emptyTitle: h,
  emptyText: u,
  markAllText: p,
  newItemText: f,
  footer: g,
  returnedId: x,
  unreadLabel: k,
  hiddenLabel: w,
  onBack: y,
  onOpen: b,
  onAction: v,
  onMarkAllRead: N,
  onNoticeAction: A,
  scrollRef: M,
  className: H,
  ref: S,
  ...P
}) {
  const C = it(), V = B(null), E = B({ first: null, height: 0 }), [j, R] = T(!1);
  kr(M, () => V.current, []);
  const $ = i.filter((L) => L.items.length > 0), I = r === "ready" ? $[0]?.items[0]?.id ?? null : null, K = $.reduce((L, W) => L + W.items.filter((F) => F.unread).length, 0);
  Be(() => {
    const L = V.current;
    if (!L) return;
    const W = E.current;
    W.first !== null && I !== null && W.first !== I && $.some((X) => X.items.some((re) => re.id === W.first)) && L.scrollTop > Qa && (L.scrollTop += L.scrollHeight - W.height, R(!0)), E.current = { first: I, height: L.scrollHeight };
  }, [I, $]);
  const Z = () => {
    R(!1);
    const L = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    V.current?.scrollTo({ top: 0, behavior: L ? "auto" : "smooth" });
  };
  return /* @__PURE__ */ c("section", { ...P, ref: S, className: Pt("mds-notifications-page", H), "aria-labelledby": C, children: [
    /* @__PURE__ */ c("header", { className: "mds-notifications-page-bar", children: [
      /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-back", "aria-label": n, onClick: y, children: /* @__PURE__ */ t("span", { className: "mds-notifications-page-tile", children: /* @__PURE__ */ t(bt, { name: "arrow-right", className: "mds-notifications-page-back-icon" }) }) }),
      /* @__PURE__ */ t("h1", { id: C, className: "mds-notifications-page-title", children: e }),
      a
    ] }),
    /* @__PURE__ */ c(
      "div",
      {
        ref: V,
        className: "mds-notifications-page-list",
        style: o1,
        "aria-busy": r === "loading",
        onScroll: (L) => {
          j && L.currentTarget.scrollTop <= Qa && R(!1);
        },
        children: [
          s.map((L) => /* @__PURE__ */ c("div", { className: "mds-notifications-page-notice", children: [
            /* @__PURE__ */ t("span", { className: "mds-notifications-page-notice-icon", children: /* @__PURE__ */ t(bt, { name: L.icon, className: "mds-notifications-page-notice-glyph" }) }),
            /* @__PURE__ */ c("div", { className: "mds-notifications-page-notice-body", children: [
              /* @__PURE__ */ t("p", { className: "mds-notifications-page-notice-title", children: L.title }),
              /* @__PURE__ */ t("p", { className: "mds-notifications-page-notice-text", children: L.text }),
              L.actionText ? /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: "mds-notifications-page-notice-action",
                  onClick: () => A?.(L.id),
                  children: L.actionText
                }
              ) : null
            ] })
          ] }, L.id)),
          r === "loading" ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("div", { className: "mds-notifications-page-day", children: /* @__PURE__ */ t("h2", { className: "mds-notifications-page-day-title", children: m }) }),
            /* @__PURE__ */ t("ul", { className: "mds-notifications-page-group", "aria-hidden": "true", children: l1.map((L) => /* @__PURE__ */ c("li", { className: "mds-notifications-page-skeleton mds-notification-kit-row", children: [
              /* @__PURE__ */ t("span", { className: "mds-notifications-page-skeleton-photo" }),
              /* @__PURE__ */ t("span", { className: "mds-notifications-page-skeleton-lines" })
            ] }, L)) })
          ] }) : null,
          r === "empty" ? /* @__PURE__ */ c("div", { className: "mds-notifications-page-empty", children: [
            /* @__PURE__ */ t(
              "span",
              {
                className: "mds-notifications-page-art",
                "aria-hidden": "true",
                dangerouslySetInnerHTML: { __html: s1 }
              }
            ),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-empty-title", children: h }),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-empty-text", children: u })
          ] }) : null,
          r === "ready" ? /* @__PURE__ */ c(ee, { children: [
            $.map((L, W) => /* @__PURE__ */ c("section", { "aria-labelledby": `${C}-${L.id}`, children: [
              /* @__PURE__ */ c("div", { className: "mds-notifications-page-day", children: [
                /* @__PURE__ */ t("h2", { id: `${C}-${L.id}`, className: "mds-notifications-page-day-title", children: L.title }),
                W === 0 && K > 1 ? /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-mark", onClick: N, children: p }) : null
              ] }),
              /* @__PURE__ */ t("ul", { className: "mds-notifications-page-group", role: "list", children: L.items.map((F) => /* @__PURE__ */ t(
                i1,
                {
                  item: F,
                  hidden: l,
                  offline: o,
                  returned: x === F.id,
                  unreadLabel: k,
                  hiddenLabel: w,
                  onOpen: b,
                  onAction: v
                },
                F.id
              )) })
            ] }, L.id)),
            /* @__PURE__ */ t("p", { className: "mds-notifications-page-footer", children: g })
          ] }) : null
        ]
      }
    ),
    j ? /* @__PURE__ */ t("button", { type: "button", className: "mds-notifications-page-new", onClick: Z, children: f }) : null
  ] });
}
function d1() {
  return /* @__PURE__ */ t("svg", { className: "mds-page-search-lens", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" }) });
}
function c1() {
  return /* @__PURE__ */ t("svg", { className: "mds-page-search-clear-icon", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }) });
}
const m1 = 12, u1 = 4, Ja = 40, h1 = 56, Rn = { side: 4, down: 60 };
function jp({
  title: e,
  prefix: n,
  openLabel: a,
  inputLabel: r,
  cancelText: i,
  clearLabel: s,
  open: o,
  value: l,
  applied: m = !1,
  placement: h = "bar",
  start: u,
  end: p,
  guestBar: f,
  children: g,
  results: x,
  navigation: k,
  onOpen: w,
  onCancel: y,
  onValueChange: b,
  onSubmit: v,
  scrollRef: N,
  className: A,
  style: M,
  ref: H,
  ...S
}) {
  const P = B(null), C = B(null), V = B(null), E = B(null), j = B(null), R = B(null), $ = B(null), I = B(o), [K, Z] = T(null), [L, W] = T(0), [F, X] = T(!1), re = h === "below";
  Be(() => {
    const G = () => {
      const be = P.current?.clientWidth ?? 0;
      if (!be) return;
      const Ne = (le) => le?.offsetWidth ? le.offsetWidth + u1 : 0, He = re ? Rn.side : Ne(C.current), pe = re ? Rn.side : Ne(V.current), O = be - 2 * m1, ge = {
        right: He,
        left: pe,
        scale: (O - He - pe - Ja) / (O - Ja),
        prefix: re ? 0 : E.current?.offsetWidth ?? 0,
        tight: !re && (j.current?.offsetWidth ?? 0) > O - He - pe - h1
      };
      Z(
        (le) => le && Object.keys(ge).every((J) => le[J] === ge[J]) ? le : ge
      );
    };
    if (G(), typeof ResizeObserver > "u") return;
    const fe = new ResizeObserver(G);
    for (const be of [P, C, V, E, j])
      be.current && fe.observe(be.current);
    return () => fe.disconnect();
  }, [re, e, n]), Q(() => {
    if (I.current === o) return;
    I.current = o;
    const G = R.current;
    o ? (document.activeElement !== G && G?.focus({ preventScroll: !0 }), G?.setSelectionRange(G.value.length, G.value.length)) : (G?.blur(), $.current?.focus({ preventScroll: !0 }));
  }, [o]), Q(() => {
    const G = window.visualViewport;
    if (!o || !G) return;
    let fe;
    const be = () => {
      clearTimeout(fe), fe = setTimeout(() => W(Math.max(0, Math.round(window.innerHeight - G.height))), 120);
    };
    return be(), G.addEventListener("resize", be), () => {
      clearTimeout(fe), G.removeEventListener("resize", be);
    };
  }, [o]);
  const he = {
    ...M,
    "--mds-page-search-right": `${K?.right ?? 0}px`,
    "--mds-page-search-left": `${K?.left ?? 0}px`,
    "--mds-page-search-down": `${re ? Rn.down : 0}px`,
    "--mds-page-search-scale": String(K?.scale ?? 1),
    "--mds-page-search-prefix": `${K?.prefix ?? 0}px`,
    "--mds-page-search-keyboard": `${o ? L : 0}px`
  }, ce = () => {
    R.current?.focus({ preventScroll: !0 }), X(!0), w();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ...S,
      ref: H,
      style: he,
      className: [
        "mds-page-search",
        o && "mds-page-search--open",
        l && "mds-page-search--typed",
        m && !o && "mds-page-search--applied",
        re && "mds-page-search--below",
        K?.tight && "mds-page-search--tight",
        !K && "mds-page-search--measuring",
        A
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("header", { ref: P, className: "mds-page-search-bar", role: "search", children: [
          re ? /* @__PURE__ */ t("div", { className: "mds-page-search-guest", inert: o, children: f }) : /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("div", { ref: C, className: "mds-page-search-start", inert: o, children: u }),
            /* @__PURE__ */ t("div", { ref: V, className: "mds-page-search-end", inert: o, children: p })
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-page-search-field", children: [
            /* @__PURE__ */ t("span", { className: "mds-page-search-cap mds-page-search-cap--right" }),
            /* @__PURE__ */ t("span", { className: "mds-page-search-middle" }),
            /* @__PURE__ */ t("span", { className: "mds-page-search-cap mds-page-search-cap--left" }),
            /* @__PURE__ */ c("div", { className: "mds-page-search-content", children: [
              /* @__PURE__ */ t(d1, {}),
              /* @__PURE__ */ c("div", { className: "mds-page-search-words", children: [
                /* @__PURE__ */ c("div", { className: "mds-page-search-phrase", "aria-hidden": "true", children: [
                  /* @__PURE__ */ t("span", { ref: E, className: "mds-page-search-prefix", children: `${n} ` }),
                  /* @__PURE__ */ c("span", { ref: j, className: "mds-page-search-name", children: [
                    /* @__PURE__ */ t("span", { className: "mds-page-search-name-strong", children: e }),
                    /* @__PURE__ */ t("span", { className: "mds-page-search-name-quiet", children: e })
                  ] })
                ] }),
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: R,
                    className: "mds-page-search-input",
                    type: "search",
                    enterKeyHint: "search",
                    autoComplete: "off",
                    "aria-label": r,
                    "aria-hidden": !o,
                    tabIndex: o ? 0 : -1,
                    value: l,
                    onChange: (G) => b(G.target.value),
                    onKeyDown: (G) => {
                      G.nativeEvent.isComposing || (G.key === "Enter" && l.trim() && v(l.trim()), G.key === "Escape" && (G.preventDefault(), X(!1), y()));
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
                "aria-label": s,
                tabIndex: o && l ? 0 : -1,
                "aria-hidden": !o || !l,
                onClick: () => {
                  b(""), R.current?.focus({ preventScroll: !0 });
                },
                children: /* @__PURE__ */ t(c1, {})
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-page-search-cancel",
                tabIndex: o ? 0 : -1,
                "aria-hidden": !o,
                onClick: (G) => {
                  X(G.detail > 0), y();
                },
                children: i
              }
            )
          ] }),
          /* @__PURE__ */ t("h1", { className: "mds-page-search-heading", children: /* @__PURE__ */ t(
            "button",
            {
              ref: $,
              type: "button",
              className: `mds-page-search-opener${F ? " mds-page-search-opener--calm" : ""}`,
              "aria-label": a,
              "aria-expanded": o,
              tabIndex: o ? -1 : 0,
              onClick: ce,
              onBlur: () => X(!1)
            }
          ) })
        ] }),
        /* @__PURE__ */ t("main", { ref: N, className: "mds-page-search-page", inert: o, children: g }),
        k ? /* @__PURE__ */ t("div", { className: "mds-page-search-navigation", inert: o, children: k }) : null,
        /* @__PURE__ */ t("section", { className: "mds-page-search-results", "aria-live": "polite", "aria-label": r, inert: !o, children: x })
      ]
    }
  );
}
function Lp({
  label: e,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: o = "default",
  expanded: l,
  onPress: m,
  className: h,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const { isPressed: x, pressProps: k } = te({ onPress: m }), w = o === "panel", y = [
    "mds-project-switcher",
    w ? "mds-project-switcher--panel" : "",
    x ? "mds-project-switcher--pressed" : "",
    h
  ].filter(Boolean).join(" "), b = s === "panel" || w ? !0 : !a;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: u,
      style: p,
      type: "button",
      className: y,
      "data-ds-check": "project-switcher",
      "aria-haspopup": s === "panel" ? "dialog" : void 0,
      "aria-expanded": l,
      ...g,
      ...k,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-project-switcher-mark", children: /* @__PURE__ */ t(
          Ie,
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
        b ? /* @__PURE__ */ t(
          ot,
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
const $p = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
], p1 = $e("quality.search-debounce-ms"), f1 = $e("motion.exit.md");
function Vp({
  leading: e,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: o,
  results: l,
  recent: m,
  onRecentPress: h,
  onRecentRemove: u,
  searchState: p = "idle",
  applied: f,
  onClearApplied: g,
  onMore: x,
  className: k,
  id: w,
  style: y,
  ref: b,
  children: v,
  ...N
}) {
  const [A, M] = T(!1), [H, S] = T(""), [P, C] = T(null), V = B(null), E = B(null), j = B(null), R = B(null), $ = B(null), I = B(null), K = B({ L: 0, R: 0 }), Z = B(null), L = B(!0), W = it(), [F, X] = T(!1);
  Be(() => {
    const ne = E.current;
    if (!ne || typeof ResizeObserver > "u") return;
    const oe = 20 + $e("layout.button-icon-gap"), we = () => {
      const ae = ne.clientWidth - ne.scrollWidth;
      X((ke) => ke ? ae < oe : ae < 0);
    };
    we();
    const U = new ResizeObserver(we);
    return U.observe(ne), typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(() => we()).catch(() => {
    }), () => U.disconnect();
  }, [A, i]);
  const re = me(
    (ne) => {
      M(!1), C(null), S(""), I.current !== null && clearTimeout(I.current), ne && s?.onCancel?.();
    },
    [s]
  ), he = me(() => {
    Z.current !== null && (window.clearTimeout(Z.current), Z.current = null), re(L.current);
  }, [re]), ce = me(
    (ne) => {
      if (!A) return;
      if (L.current = ne, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        re(ne);
        return;
      }
      const { L: we, R: U } = K.current;
      C({ mode: "closing", L: we, R: U }), Z.current !== null && window.clearTimeout(Z.current), Z.current = window.setTimeout(he, f1 + 120);
    },
    [A, re, he]
  );
  Q(
    () => () => {
      Z.current !== null && window.clearTimeout(Z.current);
    },
    []
  ), Q(() => {
    if (!A) return;
    const ne = (oe) => {
      oe.key === "Escape" && ce(!0);
    };
    return window.addEventListener("keydown", ne), () => window.removeEventListener("keydown", ne);
  }, [A, ce]);
  const G = () => {
    H && (I.current !== null && clearTimeout(I.current), s?.onQueryChange?.(H), s?.onSubmit?.(H));
  }, fe = () => {
    if (A) return;
    let ne = 0, oe = 0;
    const we = j.current?.getBoundingClientRect(), U = $.current;
    if (we && U) {
      const ae = window.getComputedStyle(U), ke = U.getBoundingClientRect(), Pe = parseFloat(ae.paddingLeft) || 0, Oe = parseFloat(ae.paddingRight) || 0;
      ne = Math.max(0, we.left - (ke.left + Pe)), oe = Math.max(0, ke.right - Oe - we.right);
    }
    K.current = { L: ne, R: oe }, S(o ?? ""), di(() => {
      M(!0), C({ mode: "from", L: ne, R: oe });
    }), s?.onOpen?.(), V.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        C((ae) => ae && ae.mode === "from" ? { ...ae, mode: "open" } : ae);
      });
    });
  }, be = (ne) => {
    S(ne), I.current !== null && clearTimeout(I.current), I.current = setTimeout(() => s?.onQueryChange?.(ne), p1);
  }, { isPressed: Ne, pressProps: He } = te({ onPress: fe }), { isPressed: pe, pressProps: O } = te({ onPress: () => ce(!0) }), { isPressed: ge, pressProps: le } = te({ onPress: x }), { isPressed: J, pressProps: _ } = te({
    onPress: () => {
      S(""), I.current !== null && clearTimeout(I.current), s?.onQueryChange?.(""), V.current?.focus();
    }
  }), { pressProps: ie } = te({ onPress: () => s?.onQueryChange?.(H) }), { pressProps: de } = te({ onPress: () => g?.() }), z = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    A ? "mds-context-bar--searching" : "",
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    A && P?.mode === "closing" ? "mds-context-bar--closing" : "",
    k
  ].filter(Boolean).join(" "), D = A && (p !== "idle" || !!l), Y = A && !H && !!m?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (ne) => {
        $.current = ne, typeof b == "function" ? b(ne) : b && (b.current = ne);
      },
      id: w,
      style: y,
      className: z,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...N,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", "aria-hidden": A || void 0, children: e ?? v }),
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
                  ref: j,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    F ? "mds-context-bar-box--icon-hidden" : "",
                    Ne ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": W,
                  "aria-hidden": A || void 0,
                  inert: A || void 0,
                  ...He,
                  children: [
                    F ? null : /* @__PURE__ */ t(Sr, { size: 20 }),
                    /* @__PURE__ */ t("span", { ref: E, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ t("span", { id: W, className: "mds-context-bar-hint", children: d("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ t("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ t("span", { ref: E, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          A ? /* @__PURE__ */ c(
            "div",
            {
              ref: R,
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
              onTransitionEnd: (ne) => {
                ne.propertyName === "clip-path" && P?.mode === "closing" && he();
              },
              children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: V,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: d("search.placeholder", { screen: i }),
                    value: H,
                    onChange: (ne) => be(ne.target.value),
                    onKeyDown: (ne) => {
                      ne.key === "Enter" && G();
                    },
                    "aria-label": d("search.placeholder", { screen: i })
                  }
                ),
                H ? /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      J ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": d("sr.clearSearch"),
                    ..._,
                    children: /* @__PURE__ */ t(ft, {})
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
              ...O,
              children: d("button.cancel")
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": A || void 0, children: [
          n,
          a === "sub" && x ? /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                ge ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": d("sr.more"),
              ...le,
              children: /* @__PURE__ */ t(da, {})
            }
          ) : null
        ] }),
        A ? (
          /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
             يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
             الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
          /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
            Y ? /* @__PURE__ */ c("div", { className: "mds-context-bar-recent", children: [
              /* @__PURE__ */ t("p", { className: "mds-context-bar-recent-title mds-type-caption-strong", children: d("search.recentTitle") }),
              m.slice(0, 5).map((ne) => /* @__PURE__ */ t(g1, { text: ne, onPress: h, onRemove: u }, ne))
            ] }) : null,
            D ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
              p === "loading" ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                /* @__PURE__ */ t("div", { className: "mds-context-bar-loading", "aria-hidden": "true", children: [0, 1, 2].map((ne) => /* @__PURE__ */ t(se, { variant: "body", className: "mds-context-bar-loading-row" }, ne)) })
              ) : null,
              p === "empty" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: d("search.empty", { query: H, screen: i }) }),
                /* @__PURE__ */ t("p", { className: "mds-type-caption", children: d("search.emptyHint") })
              ] }) : null,
              p === "error" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
                /* @__PURE__ */ t("p", { className: "mds-type-body", children: d("search.error") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "mds-context-bar-retry",
                    ...ie,
                    children: d("button.retry")
                  }
                )
              ] }) : null,
              l
            ] }) : null
          ] })
        ) : f ? /* @__PURE__ */ c("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ t("span", { className: "mds-context-bar-applied-text mds-type-caption", children: d("search.applied", { query: f }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": d("sr.clearSearch"),
              ...de,
              children: /* @__PURE__ */ t(ft, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function g1({
  text: e,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = te({ onPress: () => n?.(e) }), { pressProps: s } = te({ onPress: () => a?.(e) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ma, { size: 20 }) }),
      /* @__PURE__ */ t("span", { className: "mds-context-bar-recent-text", children: e })
    ] }),
    a ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": d("sr.removeRecent", { text: e }),
        ...s,
        children: /* @__PURE__ */ t(Mt, { size: 20 })
      }
    ) : null
  ] });
}
const Rp = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function b1({ value: e }) {
  const n = typeof e == "number" ? e : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ t("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ t("span", { className: "mds-tab-badge-text", children: a }) });
}
function Ep({
  label: e,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: o,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: u } = te({ onPress: s }), p = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    h ? "mds-tab--pressed" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: l,
      type: "button",
      role: "tab",
      className: p,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && i ? i : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...m,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ t(b1, { value: r }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tab-icon", children: /* @__PURE__ */ t(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function Ip({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = vr.toArray(e), h = m.some(
    (p) => p && typeof p == "object" && "props" in p && p.props.selected !== void 0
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
      ...l,
      children: m.map((p, f) => {
        if (p && typeof p == "object" && "props" in p) {
          const g = p.props, x = h ? g.selected === !0 : f === u;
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
const Dp = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Fp({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: l, id: s, style: o, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ t("h2", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const _p = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], k1 = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function Op({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = Ar(e === "sending"), l = [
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
      className: l,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      "data-ds-check": "save-state",
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ t(Ps, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(oa, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(Dt, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: k1[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const qp = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function zp({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = B(null), h = B(0), u = B(0), p = n ? 5e3 : 3e3;
  Q(() => (h.current = p, u.current = Date.now(), m.current = window.setTimeout(() => a?.(), p), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [e, p]);
  const f = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, h.current -= Date.now() - u.current);
  }, g = () => {
    m.current || (u.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  }, x = ["mds-toast", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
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
const Wp = [
  "default",
  "withAction",
  "focusedPaused"
];
function Up({
  start: e,
  tools: n,
  end: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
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
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-tool-row-start", children: e }),
        n?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--tools", children: n.map((h, u) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: h }, u)) }) : null,
        a?.length ? /* @__PURE__ */ t("span", { className: "mds-tool-row-group mds-tool-row-group--end", children: a.map((h, u) => /* @__PURE__ */ t("span", { className: "mds-tool-row-slot", children: h }, u)) }) : null
      ]
    }
  );
}
const Gp = [
  "default",
  "calendarMode",
  "listMode",
  "marketRow"
];
function Yp({
  label: e,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  cancelled: o = !1,
  badge: l,
  time: m,
  onPress: h,
  onLongPress: u,
  landed: p,
  onLandedEnd: f,
  presence: g,
  onPresenceEnd: x,
  state: k = "idle",
  disabled: w = !1,
  trailing: y,
  className: b,
  id: v,
  style: N,
  ref: A,
  ...M
}) {
  const { isPressed: H, pressProps: S } = te({ onPress: h, onLongPress: u, disabled: w }), { hidden: P } = Ee();
  if (lt(p, f), k === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: v, style: N, ref: A, children: [
      /* @__PURE__ */ t("span", { className: "mds-movement-row-icon mds-movement-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(se, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
    ] });
  const C = [
    "mds-movement-row",
    "mds-object-row",
    H ? "mds-object-row--pressed" : "",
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
    b
  ].filter(Boolean).join(" "), V = Te(a, {
    direction: o ? void 0 : r,
    hidden: P,
    texts: xe()
  }).aria, E = [
    ...o ? [d("movement.badgeCancelled"), `${d("movement.wasAmount")} ${V}`] : [
      s && !l ? d("movement.badgeUnsaved") : "",
      V
    ],
    e,
    n,
    !o && l ? l.label : "",
    m ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: A,
      id: v,
      style: N,
      type: "button",
      className: C,
      disabled: w,
      "aria-label": E,
      "data-ds-check": "movement-row",
      "data-ds-row": "",
      ...S,
      ...rt({ id: v, landed: p, presence: g }),
      onAnimationEnd: kt(x),
      ...M,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts
             in — the operational exception the app decides, not the
             default. Money rows lead with the CIRCLE (القرار 85 §3: the
             circle is the only mark a money amount may carry); `mark`
             stays the A7 exception the host decides. */
          /* @__PURE__ */ t(Ie, { value: i })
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
          (n ?? "") || s || o || l ? (
            /* §5 (القرار 85): the badge is the LAST thing on the SECOND
               line — after the caption, dropping to its own line when it
               does not fit, never truncated. ONE badge per row: the
               problem badge (the `badge` slot) over the draft's waiting
               one; a cancelled row keeps «ملغاة» alone. */
            /* @__PURE__ */ c("span", { className: "mds-object-row-caption mds-type-caption", children: [
              typeof n == "string" ? ue({ text: n }) : n,
              o ? /* @__PURE__ */ t(Me, { tone: "neutral", label: d("movement.badgeCancelled") }) : !o && l ? /* @__PURE__ */ t(Me, { tone: l.tone ?? "problem", label: l.label }) : s ? /* @__PURE__ */ t(Me, { tone: "waiting", label: d("movement.badgeUnsaved") }) : null
            ] })
          ) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a, direction: r, muted: o }) }),
          typeof (y ?? m) == "string" || (y ?? m) ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: typeof (y ?? m) == "string" ? ue({ text: y ?? m }) : y ?? m }) : null
        ] })
      ]
    }
  );
}
const Xp = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Kp({
  from: e,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: o,
  onLongPress: l,
  landed: m,
  onLandedEnd: h,
  presence: u,
  onPresenceEnd: p,
  state: f = "idle",
  disabled: g = !1,
  className: x,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const { isPressed: v, pressProps: N } = te({ onPress: o, onLongPress: l, disabled: g }), { hidden: A } = Ee();
  if (lt(m, h), f === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: k, style: w, ref: y, children: [
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon mds-transfer-row-icon--loading", "aria-hidden": "true", children: /* @__PURE__ */ t(se, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-object-row-end", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
    ] });
  const M = [
    "mds-transfer-row",
    "mds-object-row",
    v ? "mds-object-row--pressed" : "",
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
    x
  ].filter(Boolean).join(" "), H = [
    Te(r, { direction: "transfer", hidden: A, texts: xe() }).aria,
    d("sr.transferRoute", { from: e, to: n }),
    a,
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: k,
      style: w,
      className: M,
      disabled: g,
      "aria-label": H,
      "data-ds-check": "transfer-row",
      "data-ds-row": "",
      ...N,
      ...rt({ id: k, landed: m, presence: u }),
      onAnimationEnd: kt(p),
      ...b,
      children: [
        i !== void 0 ? (
          /* A7 (`mark`†): the party's real entity mark when the host opts in. */
          /* @__PURE__ */ t(Ie, { value: i })
        ) : (
          /* القرار 85 §3: the composite transfer circle at 28 — the filled
             brand-signal circle with the white Bold arrows on top, never
             flipped, on a white surface alone. */
          /* @__PURE__ */ t("span", { className: "mds-transfer-row-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Zr, {}) })
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-from", children: e }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-to", children: n })
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: r, direction: "transfer" }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: ue({ text: s }) }) : null
        ] })
      ]
    }
  );
}
const Qp = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], v1 = {
  cash: Cr,
  bank: Is,
  wallet: Fs
};
function Jp({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: o = "idle",
  landed: l,
  onLandedEnd: m,
  presence: h,
  onPresenceEnd: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const { hidden: w } = Ee(), y = !w && (typeof a == "number" ? a < 0 : typeof a == "string" ? a.trim().startsWith("-") || a.trim().startsWith("−") : !1), b = o === "loading", v = v1[n], { isPressed: N, pressProps: A } = te({ onPress: s, disabled: b });
  lt(l, m);
  const M = [
    e,
    d("fund.balanceWord"),
    i ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), H = [
    "mds-card-shell",
    "mds-fund-card",
    N ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: x,
      type: "button",
      id: f,
      style: g,
      className: H,
      "aria-label": M,
      disabled: b,
      "data-ds-check": "fund-card",
      ...rt({ id: f, landed: l, presence: h }),
      onAnimationEnd: kt(u),
      ...A,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(Ie, { size: "sm", children: /* @__PURE__ */ t(v, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          i ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(se, { variant: "hero" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] }) : w ? /* @__PURE__ */ t(ye, { value: a, size: "lg" }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(ye, { value: a, size: "lg" }),
          /* @__PURE__ */ c("span", { className: "mds-fund-card-last mds-type-caption", children: [
            r,
            y ? /* @__PURE__ */ t(Me, { tone: "problem", label: d("money.badgeBelowZero") }) : null
          ] })
        ] }) })
      ]
    }
  );
}
const e8 = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function er(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function x1({
  value: e,
  total: n,
  direction: a,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const { hidden: h } = Ee(), u = h && r !== "loading", p = r === "loading", f = er(e), g = er(n), x = g !== null && g > 0 && f !== null && f >= 0, k = x ? Math.min(f, g) : 0, w = x ? g : 1, y = Math.round(k / w * 1e3) / 10, b = Math.max(w - k, 0), v = B(null), N = B(null);
  Be(() => {
    const M = v.current, H = N.current;
    if (N.current = y, !M || H === null || H === y || H <= 0 || y <= 0) {
      M && M.removeAttribute("data-fill-anim");
      return;
    }
    M.style.setProperty(
      "--mds-payment-progress-from-scale",
      String(Math.round(H / y * 1e4) / 1e4)
    ), M.setAttribute("data-fill-anim", "from");
    const S = () => M.setAttribute("data-fill-anim", "settled"), P = requestAnimationFrame(() => requestAnimationFrame(S));
    return () => cancelAnimationFrame(P);
  });
  const A = [
    "mds-payment-progress",
    u ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: l,
      id: s,
      style: o,
      className: A,
      role: u || p ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: Te(e, { texts: xe() }).aria,
        total: Te(n, { texts: xe() }).aria
      }),
      "aria-valuenow": u || p ? void 0 : y,
      "aria-valuemin": u || p ? void 0 : 0,
      "aria-valuemax": u || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...m,
      children: u ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: xe().hidden }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            ref: v,
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          d("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: k / 1e3, direction: a }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(ye, { value: b / 1e3, direction: a }) })
        ] })
      ] })
    }
  );
}
const t8 = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function n8({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: o,
  markTone: l,
  mark: m = !0,
  action: h,
  onPress: u,
  state: p = "idle",
  landed: f,
  onLandedEnd: g,
  presence: x,
  onPresenceEnd: k,
  className: w,
  id: y,
  style: b,
  ref: v,
  ...N
}) {
  const { hidden: A } = Ee(), M = p === "loading", { isPressed: H, pressProps: S } = te({ onPress: u, disabled: M });
  lt(f, g);
  const P = a === "owed-to-you" ? "forYou" : "againstYou", C = a === "owed-to-you" ? "in" : "out";
  if (M)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: y, style: b, ref: v, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(Ie, { children: /* @__PURE__ */ t(se, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
    ] }) });
  const V = [
    e,
    Te(n, { debt: P, texts: xe() }).aria,
    r,
    i !== void 0 && s !== void 0 ? d("sr.debtProgress", {
      paid: Te(i, { texts: xe() }).aria,
      total: Te(s, { texts: xe() }).aria
    }) : "",
    o === "overdue" ? d("debt.overdue") : "",
    o === "done" ? d("debt.settled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), E = [
    "mds-card-shell",
    "mds-debt-card",
    H ? "mds-card-shell--pressed" : "",
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    A ? "mds-debt-card--amounts-hidden" : "",
    w
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: v,
      type: "button",
      id: y,
      style: b,
      className: E,
      "aria-label": V,
      "data-ds-check": "debt-card",
      ...rt({ id: y, landed: f, presence: x }),
      onAnimationEnd: kt(k),
      ...S,
      ...N,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ t(Ie, { tone: l, value: e }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong mds-clamp-2", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: typeof r == "string" ? ue({ text: r }) : r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ c("span", { className: "mds-type-amount-row mds-debt-card-value", children: [
              /* @__PURE__ */ t("span", { className: `mds-debt-card-circle mds-debt-card-circle--${C}`, "aria-hidden": "true", children: C === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {}) }),
              /* @__PURE__ */ t(ye, { value: n, debt: P, direction: C })
            ] }),
            o === "overdue" ? /* @__PURE__ */ t(Me, { tone: "waiting", label: d("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ t(Me, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !A && i !== void 0 && s !== void 0 && o !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(x1, { value: i, total: s, direction: C }) }) : null,
        o !== "done" && h ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: h }) : null
      ]
    }
  );
}
const a8 = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function tr({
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
    i ? /* @__PURE__ */ t(se, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). §2.3: the total takes the
         circle's color through the unified direction. */
      /* @__PURE__ */ t(ye, { value: a, size: s ? "md" : "lg", direction: r === "forYou" ? "in" : "out" })
    ),
    i ? /* @__PURE__ */ t(se, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function r8({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = a === "loading", { hidden: h } = Ee(), [u, p] = T([!1, !1]), f = B([null, null]), g = B(null), x = B(""), k = B(0), w = B(() => {
  }), y = me(() => {
    const N = g.current;
    if (!N || m) return;
    const M = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(N.clientWidth)}`, H = M !== x.current;
    if (x.current = M, H) {
      k.current = 0, p([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => w.current()));
      return;
    }
    let S = !1;
    const P = [!1, !1];
    f.current.forEach((C, V) => {
      C && C.getBoundingClientRect().width > N.clientWidth + 1 && (P[V] = !0, S = !0);
    }), p((C) => {
      const V = [C[0] || P[0], C[1] || P[1]];
      return V[0] === C[0] && V[1] === C[1] ? C : V;
    }), S && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => w.current())) : k.current = 0;
  }, [m]);
  Be(() => {
    w.current = y;
  }, [y]), Be(() => {
    if (y(), typeof MutationObserver > "u") return;
    const N = new MutationObserver(() => w.current());
    return N.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => N.disconnect();
  }, [y]);
  const b = [
    d("debt.forYou"),
    Te(e.value, { texts: xe() }).aria,
    e.counted
  ].join(" "), v = [
    d("debt.againstYou"),
    Te(n.value, { texts: xe() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (N) => {
        g.current = N, typeof o == "function" ? o(N) : o && typeof o == "object" && (o.current = N);
      },
      id: i,
      style: s,
      className: [
        "mds-debt-summary",
        m ? "mds-debt-summary--loading" : "",
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        h ? "mds-debt-summary--amounts-hidden" : "",
        r
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${b}. ${v}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ t(
          tr,
          {
            label: d("debt.forYou"),
            counted: e.counted,
            value: e.value,
            side: "forYou",
            loading: m,
            compact: u[0],
            colRef: (N) => {
              f.current[0] = N;
            }
          }
        ),
        /* @__PURE__ */ t(
          tr,
          {
            label: d("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            side: "againstYou",
            loading: m,
            compact: u[1],
            colRef: (N) => {
              f.current[1] = N;
            }
          }
        )
      ]
    }
  );
}
const i8 = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function y1(e) {
  return d(`badge.${e}`);
}
function s8({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: o = !1,
  action: l,
  onPress: m,
  state: h = "idle",
  landed: u,
  onLandedEnd: p,
  presence: f,
  onPresenceEnd: g,
  className: x,
  id: k,
  style: w,
  ref: y,
  ...b
}) {
  const v = h === "loading", N = v || o, { isPressed: A, pressProps: M } = te({ onPress: m, disabled: N });
  if (lt(u, p), v)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: k, style: w, ref: y, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(Ie, { children: /* @__PURE__ */ t(se, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(se, { variant: "caption" }) })
    ] }) });
  const H = [
    e,
    n,
    a != null ? Te(a, { texts: xe() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? y1(i) : "",
    o ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-order-card",
    A ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    x
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      type: "button",
      id: k,
      style: w,
      className: S,
      "aria-label": H,
      "data-ds-check": "order-card",
      ...rt({ id: k, landed: u, presence: f }),
      onAnimationEnd: kt(g),
      disabled: N || void 0,
      ...M,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(Ie, { value: e }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(ye, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(yn, { size: 16 }) }) : null,
          /* @__PURE__ */ t("span", { children: typeof r == "string" ? ue({ text: r }) : r }),
          s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(Me, { tone: i }) }) : null
        ] }) : null,
        !o && l ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const o8 = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function w1(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function N1(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? e - 1 : e;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function l8({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const f = o === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...p,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ t(
              Ce,
              {
                label: d("manage.srPrevWeek"),
                onPress: s.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ t(St, { size: 20 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": s.monthSr ?? s.monthLabel,
                onClick: s.onMonthPress,
                children: ue({ text: s.monthLabel })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: s.isCurrentWeek,
                onClick: s.onToday,
                children: d("manage.today")
              }
            ),
            /* @__PURE__ */ t(
              Ce,
              {
                label: d("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ t(et, { size: 20 })
              }
            )
          ] })
        ) : null,
        e.map((g) => {
          const x = w1(g.date);
          if (!x) return null;
          const k = N1(x.y, x.m, x.d), w = n === g.date, y = a === g.date, b = g.items ?? 0, v = d(`day.${k}`) ?? String(k), N = d(`month.${x.m}`) ?? String(x.m), A = [
            `${v} ${x.d} ${N}`,
            y ? d("sr.weekStripToday") : "",
            b > 0 ? d("sr.weekStripItems", { counted: b }) : ""
          ].filter(Boolean).join(d("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": w,
              "aria-label": A,
              className: [
                "mds-week-strip-day",
                w ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: f || void 0,
              onClick: () => i?.(g.date),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: x.d }),
                !f && b > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" })
                ) : b <= 3 ? Array.from({ length: b }, (M, H) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, H)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: b }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            g.date
          );
        })
      ]
    }
  );
}
const d8 = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function A1(e) {
  const n = `badge.${e}`;
  return d(n);
}
const wt = 64;
function S1(e) {
  return ki({ h: e, m: 0 });
}
function c8({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = i === "loading", p = Array.from({ length: Math.max(0, a - n) }, (k, w) => n + w), f = (k) => (k / 60 - n) * wt;
  if (!u && e.length === 0)
    return /* @__PURE__ */ t("span", { className: "mds-day-timeline-empty mds-type-body", children: d("agenda.emptyDay") });
  const g = [...e].sort((k, w) => k.hour * 60 + (k.startMinutes ?? 0) - (w.hour * 60 + (w.startMinutes ?? 0))), x = [];
  return g.forEach((k, w) => {
    const y = k.hour * 60 + (k.startMinutes ?? 0), b = k.minutes ? y + k.minutes : y, v = x.find((N) => y < N.end && b > N.start);
    v ? (v.items.push(w), v.end = Math.max(v.end, b)) : x.push({ start: y, end: b, items: [w] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-day-timeline", u ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: p.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: ue({ text: S1(k) }) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: p.length * wt },
            children: u ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: wt, insetInline: 0, height: wt * 1.5 }, children: /* @__PURE__ */ t(se, { variant: "body" }) }) : /* @__PURE__ */ c(ee, { children: [
              x.map((k) => {
                const w = 100 / k.items.length;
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
                    children: k.items.map((y, b) => {
                      const v = g[y], N = v.hour * 60 + (v.startMinutes ?? 0), A = v.minutes ? N + v.minutes : N, M = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? A1(v.tone) : ""
                      ].filter(Boolean).join(d("sr.listSeparator"));
                      return v.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${v.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: f(N) - f(k.start),
                            insetInlineStart: `${b * w}%`,
                            width: `calc(${w}% - ${b === 0 ? 0 : 4}px)`,
                            height: Math.max((A - N) * (wt / 60), 32)
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: v.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: v.time ? ue({ text: v.time }) : null })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(N) - f(k.start),
                            insetInlineStart: `${b * w}%`,
                            maxWidth: `${w}%`
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-chip", children: /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip-text", children: [
                              v.time ? /* @__PURE__ */ t(ee, { children: ue({ text: `${v.time} · ` }) }) : null,
                              v.label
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
const m8 = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function u8({
  items: e,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  highlight: o,
  state: l = "idle",
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const g = l === "loading", x = e.filter((v) => v.rows.length > 0), k = B(null), [w, y] = T(!1);
  Be(() => {
    const v = k.current;
    if (!v) return;
    const N = () => {
      const M = v.scrollHeight > v.clientHeight + 1;
      y((H) => H === M ? H : M);
    };
    if (N(), typeof ResizeObserver > "u") return;
    const A = new ResizeObserver(N);
    return A.observe(v), Array.from(v.children).forEach((M) => A.observe(M)), () => A.disconnect();
  }, [x.length, g]), Q(() => {
    if (!r || !k.current) return;
    const v = k.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    v instanceof HTMLElement && (k.current.scrollTop = v.offsetTop);
  }, [r]);
  const b = () => {
    !i || !k.current || k.current.scrollTop < k.current.clientHeight && i();
  };
  return g ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: h, style: u, ref: p, ...f, children: [0, 1].map((v) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(se, { variant: "caption" }) }),
    /* @__PURE__ */ c(De, { children: [
      /* @__PURE__ */ t(ct, { label: "…", leading: /* @__PURE__ */ t(se, { variant: "mark" }), value: /* @__PURE__ */ t(se, { variant: "caption" }) }),
      /* @__PURE__ */ t(ct, { label: "…", leading: /* @__PURE__ */ t(se, { variant: "mark" }), value: /* @__PURE__ */ t(se, { variant: "caption" }) })
    ] })
  ] }, v)) }) : x.length === 0 ? /* @__PURE__ */ t(
    fa,
    {
      label: d("agenda.emptyAll"),
      icon: /* @__PURE__ */ t(_t, { size: 24 })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: h,
      style: u,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", m].filter(Boolean).join(" "),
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
            children: x.map((v) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": v.label, children: [
              /* @__PURE__ */ t("h4", { className: "mds-agenda-list-heading", children: /* @__PURE__ */ c("span", { children: [
                typeof v.label == "string" && o && v.label.startsWith(o) ? /* @__PURE__ */ c(ee, { children: [
                  /* @__PURE__ */ t("span", { className: "mds-agenda-list-hl", children: o }),
                  ue({ text: v.label.slice(o.length) })
                ] }) : ue({ text: v.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count mds-type-caption", children: [
                  d("sr.listSeparator"),
                  v.rows.length
                ] })
              ] }) }),
              /* @__PURE__ */ t(De, { children: v.rows.map((N) => (
                /* المطابقة مع الصورة/أ6: الوقت في نهاية السطر الأول بنفس
                   صيغة ووزن صفوف التقويم — caption ثانوي لا قيمة مالية
                   (16/600 كان يقلب «ص 10:00» بعزل ltr على السطر كله
                   ويثقله) — وR3 يفصل أرقام الوقت في عزلها والصاد/الميم
                   خارجَيه، والشارة تحتها في سطر النهاية الثاني؛
                   layout="share" يبقي وقت السطر الأول فوق النص دائماً
                   (الوصف الطويل كان يُنزله سطراً — طلب 1192). */
                /* @__PURE__ */ t(
                  ct,
                  {
                    label: N.label,
                    caption: N.caption,
                    value: N.time ? /* @__PURE__ */ t("span", { className: "mds-agenda-list-time", children: ue({ text: N.time }) }) : void 0,
                    layout: "share",
                    trailing: N.badge ?? (N.tone ? /* @__PURE__ */ t(Me, { tone: N.tone }) : void 0),
                    onPress: N.onPress,
                    leading: s === !1 ? !1 : N.label
                  },
                  `${N.label}-${N.time}`
                )
              )) })
            ] }, v.label))
          }
        )
      ]
    }
  );
}
const h8 = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function p8({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const u = i === "loading", p = e.some((f) => f.slots.length > 0);
  return !u && !p ? /* @__PURE__ */ t("span", { className: "mds-slot-picker-empty mds-type-body", children: d("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: e.map((f) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: f.label }),
        u ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (g, x) => /* @__PURE__ */ t(se, { variant: "caption" }, x)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((g) => {
          const x = f.disabled?.includes(g) ?? !1, k = n === g;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": x ? `${g} ${d("sr.slotUnavailable")}` : g,
              disabled: x,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(g),
              children: /* @__PURE__ */ t("span", { className: "mds-slot-picker-slot-label", children: ue({ text: g }) })
            },
            g
          );
        }) })
      ] }, f.label))
    }
  );
}
const f8 = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
], P1 = Math.max(
  Ae.track.fill,
  Ae.track["dot-delay"] + Ae.track.dot,
  Ae.track["text-delay"] + Ae.track.text
), M1 = Ae.duration.sm;
function nr({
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
function g8({
  items: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = Math.max(0, Math.min(n, e.length - 1)), m = e[l]?.label ?? "", h = [
    d("sr.statusTrackStages"),
    d("sr.statusTrackStep", { n: l + 1, m: e.length }),
    m
  ].join(d("sr.listSeparator")), [u, p] = T(null), [f, g] = T(null), x = e[l]?.tone, k = `${l}|${x ?? ""}|${e.map((y) => `${y.label}|${y.tone ?? ""}`).join("§")}`;
  if (u === null || u.sig !== k) {
    const y = (f?.key ?? 0) + 1, b = u !== null && l > u.value && x !== "problem" && x !== "neutral", v = u === null ? null : b ? { kind: "advance", from: u.value, key: y } : (
      // the settle keeps the previous paint for the crossfade's
      // out-half: the old current on the items it was painted with.
      { kind: "settle", from: u.value, items: u.items, key: y }
    );
    p({ sig: k, value: l, tone: x, items: e }), v !== null ? g(v) : f !== null && g(null);
  }
  return Q(() => {
    if (!f) return;
    const y = f.kind === "advance" ? P1 : M1, b = window.setTimeout(() => g(null), y + 80);
    return () => window.clearTimeout(b);
  }, [f]), /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": h,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      "data-ds-track": f ? f.kind === "advance" ? "advancing" : "settling" : void 0,
      ...o,
      children: [
        f?.kind === "settle" ? /* @__PURE__ */ t("div", { className: "mds-status-track-settle-old", "aria-hidden": "true", children: /* @__PURE__ */ t(nr, { items: f.items, current: f.from }) }) : null,
        /* @__PURE__ */ t(
          nr,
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
const b8 = ["early", "mid", "last", "problem"];
function tn(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function ar(e, n) {
  const a = `https://wa.me/${e.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function H1({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: o,
  whatsAppLabel: l,
  channels: m = "both",
  canCall: h = !0,
  placement: u = "inline",
  primaryChannel: p,
  status: f,
  disabled: g = !1,
  numberLine: x = "top",
  onBeforeOpen: k,
  className: w,
  id: y,
  style: b,
  ref: v,
  ...N
}) {
  const A = tn(e), [M, H] = T(!1), [S, P] = T(!1), [C, V] = T(null), [E, j] = T(null), [R, $] = T(!1), I = async () => {
    try {
      await navigator.clipboard.writeText(e.replace(/[^\d]/g, ""));
    } catch {
    }
    H(!0), window.setTimeout(() => H(!1), 2e3);
  };
  if (i)
    return /* @__PURE__ */ c(
      "div",
      {
        ref: v,
        id: y,
        style: b,
        className: ["mds-contact-bar", "mds-contact-bar--locked", w].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": d("contact.marketNote"),
        ...N,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
        ]
      }
    );
  const K = E ? tn(E) : A, Z = C !== null, L = R ? { text: d("contact.numberError"), icon: null } : f ?? null, W = (re) => (he) => {
    !k || E || (he.preventDefault(), V(re), $(!1), k().then((ce) => {
      j(ce), V(null);
      const G = re === "call" ? `tel:${tn(ce)}` : ar(tn(ce), o);
      window.open(G, re === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      V(null), $(!0);
    }));
  }, F = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        p === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: h ? `tel:${K}` : void 0,
      role: h ? void 0 : "button",
      onClick: h ? W("call") : (re) => {
        re.preventDefault(), P(!0);
      },
      "aria-disabled": g || Z ? "true" : void 0,
      "aria-busy": C === "call" ? "true" : void 0,
      "aria-label": d("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(fo, { size: 20 }) }),
        d("contact.call")
      ]
    }
  ), X = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        p === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: ar(K, o),
      target: "_blank",
      rel: "noreferrer",
      onClick: W("whatsapp"),
      "aria-disabled": g || Z ? "true" : void 0,
      "aria-busy": C === "whatsapp" ? "true" : void 0,
      "aria-label": d("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(bo, { size: 20 }) }),
        l || d("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: v,
      id: y,
      style: b,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        m === "call" ? "mds-contact-bar--call-only" : "",
        u === "sticky" ? "mds-contact-bar--sticky" : "",
        w
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...N,
      children: [
        L ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            L.icon ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: L.icon }) : null,
            /* @__PURE__ */ t("span", { className: "mds-type-caption", children: L.text })
          ] })
        ) : null,
        s && x === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: ue({ text: e }) }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: I,
              "aria-label": d("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: M ? /* @__PURE__ */ t(Fe, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ t(ya, { size: 20, "aria-hidden": "true" })
            }
          ),
          M ? /* @__PURE__ */ t("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: d("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ t("div", { className: "mds-contact-bar-row", children: m === "call" ? F : p === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(ee, { children: [
            X,
            F
          ] })
        ) : p === "call" ? /* @__PURE__ */ c(ee, { children: [
          F,
          X
        ] }) : l ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(ee, { children: [
            X,
            F
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          F,
          X
        ] }) }),
        s && x === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ t("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: E ?? e }),
            /* @__PURE__ */ c(
              Se,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": d("contact.copyNumber", { name: n }),
                onPress: I,
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: M ? /* @__PURE__ */ t(Fe, { size: 16 }) : /* @__PURE__ */ t(ya, { size: 16 }) }),
                  d("contact.copyNumberAction")
                ]
              }
            ),
            M ? /* @__PURE__ */ t("span", { role: "status", className: "mds-visually-hidden", children: d("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null,
        S ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            Ze,
            {
              label: d("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ t("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: d("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ t(
                    Se,
                    {
                      variant: "primary",
                      onPress: I,
                      children: d(M ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ t(
                    Se,
                    {
                      variant: "secondary",
                      onPress: () => P(!1),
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
const k8 = ["plain", "market", "driver", "locked"], C1 = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, B1 = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function v8({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = d(C1[e]), h = a ?? (e === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, h ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ t(Me, { tone: B1[e], label: m }),
        h ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        e === "rejected" ? /* @__PURE__ */ t(ga, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const x8 = ["waiting", "approved", "rejected"];
function T1(e) {
  return e.byRequest || e.amount === void 0 ? d("listing.priceOnRequest") : Te(e.amount, { texts: xe() }).aria;
}
function y8({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  icon: o,
  unavailable: l = !1,
  locked: m = !1,
  onPress: h,
  state: u = "idle",
  aspect: p = "4:3",
  price: f,
  saved: g,
  onSave: x,
  verified: k = !1,
  tag: w,
  lines: y,
  stale: b = !1,
  notice: v,
  size: N = "md",
  flip: A = !1,
  onRemove: M,
  className: H,
  id: S,
  style: P,
  ref: C,
  ...V
}) {
  const E = u === "loading", j = u === "unavailable", R = u === "preview", $ = N === "mini", I = g ?? !1, K = !!(f || w || v || g !== void 0 || x || k || y !== void 0 || b || $ || j || R), Z = $ && f && f.amount !== void 0 ? Te(f.amount, { texts: xe() }) : null, { isPressed: L, pressProps: W } = te({
    onPress: () => h?.(),
    /* R2 §2 («وتبقى البطاقة قابلة للفتح»): البطاقة غير المتاحة تُفتح
     * كغيرها — التشبع والشفافية والشارة والسعر المستبدل تشريح بصري
     * فقط. يبقى الإرسال معطلاً في التحميل والمعاينة فقط. */
    disabled: E || R
  });
  if (E && !K)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: S, style: P, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(se, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "caption" })
      ] })
    ] });
  if (K) {
    const X = [
      "mds-listing-card",
      "mds-listing-card--market",
      p === "square" || $ ? "mds-listing-card--square" : "",
      $ ? "mds-listing-card--mini" : "",
      A ? "mds-listing-card--flip" : "",
      j ? "mds-listing-card--unavailable" : "",
      R ? "mds-listing-card--preview" : "",
      L ? "mds-listing-card--pressed" : "",
      H
    ].filter(Boolean).join(" ");
    if (E)
      return /* @__PURE__ */ c("div", { className: X, "aria-busy": "true", id: S, style: P, "data-ds-check": "listing-card", ...V, children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ t(se, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t(se, { variant: "body", className: "mds-listing-card-skeleton-1" }),
          /* @__PURE__ */ t(se, { variant: "body", className: "mds-listing-card-skeleton-2" }),
          /* @__PURE__ */ t(se, { variant: "caption", className: "mds-listing-card-skeleton-3" })
        ] })
      ] });
    const re = [
      e,
      j ? d("listing.unavailablePrice") : f ? T1(f) : "",
      ...j ? [] : y ?? [],
      w && !j ? w.fullLabel ?? w.label : "",
      k ? d("listing.verifiedWord") : ""
    ].filter(Boolean).join(d("sr.listSeparator")), he = !R && !$ && !j && (x || I) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", I ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": I,
        "aria-label": d("listing.saveOf", { name: e }),
        onClick: (ce) => {
          ce.stopPropagation(), x?.();
        },
        onPointerDown: (ce) => ce.stopPropagation(),
        onPointerUp: (ce) => ce.stopPropagation(),
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(wa, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ t(wa, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ t(
      "div",
      {
        ref: C,
        id: S,
        style: P,
        className: X,
        "data-ds-check": "listing-card",
        ...h && !R ? {
          role: "link",
          tabIndex: 0,
          "aria-label": re
        } : {},
        ...W,
        onKeyDown: (ce) => {
          ce.key === "Enter" && h && !R && (ce.preventDefault(), h?.());
        },
        ...V,
        children: /* @__PURE__ */ c("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ c("span", { className: ["mds-listing-card-figure", "mds-listing-card-figure--square"].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ t(Z1, { image: s, categoryIcon: o }),
            k && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-verified", children: /* @__PURE__ */ t(dl, { size: 16, "aria-hidden": "true" }) }) : null,
            he,
            (w || j) && !R && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ t(
              Me,
              {
                tone: "neutral",
                label: j ? d("listing.noLonger") : w.label,
                icon: j ? /* @__PURE__ */ t(Qo, { size: 14 }) : w.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
            w && !j && !R && !$ ? /* @__PURE__ */ t("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ t(Me, { tone: "neutral", label: w.label, icon: w.icon }) }) : null,
            $ ? (
              /* Mini: keeps its own anatomy — the one-line title FIRST,
                 then the prefix + digits island (R2 §2 is the GRID card;
                 the strip's mini rides the 75هـ.2+R2-D3 contract). */
              /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                /* @__PURE__ */ c("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                  f?.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: f.prefix }) : null,
                  Z ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price-amount mds-type-label-strong", children: [
                    /* @__PURE__ */ c("bdi", { className: "mds-listing-card-price-digits", dir: "ltr", children: [
                      Z.sign,
                      Z.int,
                      Z.frac ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-frac", children: Z.frac }) : null
                    ] }),
                    Z.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit-mini", children: Z.unit }) : null
                  ] }) : null
                ] })
              ] })
            ) : (
              /* R2 §2: السعر أول شيء تحت الصورة (قرار السوق)، ثم العنوان
                 سطرين، ثم سطر الميتا الواحد «{المدينة} · {منذ}». */
              /* @__PURE__ */ c(ee, { children: [
                j ? (
                  /* «غير متاح» بلون ثانوي بلا خط السعر العريض — مثل «السعر
                     عند التواصل» لا «—» (R2 §2 «غير متاح»). */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--unavailable mds-type-label", children: d("listing.unavailablePrice") })
                ) : f ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: f.byRequest || f.amount === void 0 ? (
                  /* «السعر عند التواصل» replaces the whole line. */
                  /* @__PURE__ */ t("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: d("listing.priceOnRequest") })
                ) : /* @__PURE__ */ c(ee, { children: [
                  f.prefix ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: f.prefix }) : null,
                  /* @__PURE__ */ t(It, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: f.amount, size: "md" }) }),
                  f.unit ? /* @__PURE__ */ t("span", { className: "mds-listing-card-price-unit mds-type-caption", children: d("listing.perUnit", { unit: f.unit }) }) : null
                ] }) }) : null,
                /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
                y?.length ? /* @__PURE__ */ t("span", { className: "mds-listing-card-meta mds-type-caption", children: y.map((ce, G) => /* @__PURE__ */ c("span", { className: "mds-listing-card-meta-part", children: [
                  `${G > 0 ? " · " : ""}`,
                  ue({ text: ce })
                ] }, G)) }) : null,
                j && M ? (
                  /* «أزل» فعل البطاقة غير المتاحة في المحفوظة (concept
                     §13.1) — تحت السطرين، والبطاقة تبقى قابلة للفتح
                     (R2 §2). */
                  /* @__PURE__ */ t(Se, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: M, children: d("listing.remove") })
                ) : null
              ] })
            ),
            !$ && !j && b ? /* @__PURE__ */ c("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ t(Pr, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              d("listing.staleHint")
            ] }) : null,
            !$ && !j && v ? /* @__PURE__ */ t("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ t(Me, { tone: v.tone, label: v.label, icon: v.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const F = [
    e,
    l ? d("listing.unavailable") : m ? "" : n !== void 0 ? Te(n, { texts: xe() }).aria : "",
    l || m || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: C,
      type: "button",
      id: S,
      style: P,
      className: [
        "mds-listing-card",
        L ? "mds-listing-card--pressed" : "",
        H
      ].filter(Boolean).join(" "),
      "aria-label": F,
      "data-ds-check": "listing-card",
      ...W,
      ...V,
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
        ) : /* @__PURE__ */ t(ca, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          l ? /* @__PURE__ */ t(Me, { tone: "neutral", label: d("listing.unavailable") }) : m ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ t(It, { hidden: !1, children: /* @__PURE__ */ t(ye, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(Ie, { value: i, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
function Z1({ image: e, categoryIcon: n }) {
  const [a, r] = T(
    e ? "loading" : "failed"
  ), [i, s] = T(e);
  return i !== e && (s(e), r(e ? "loading" : "failed")), /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ t(ca, { size: 24, className: "mds-listing-card-figure-empty" }) }),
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
const w8 = [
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
], Ke = 1, En = 4, nn = 1.5, j1 = 2, L1 = 8, an = (e, n, a) => Math.min(a, Math.max(n, e));
function N8({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: o,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const f = B(null), g = Math.max(0, Math.min(n ?? 0, e.length - 1)), x = e.length <= 1, k = B(!1);
  Q(() => {
    const b = f.current;
    if (!b) return;
    const v = b.children[g];
    if (v && typeof b.scrollTo == "function") {
      k.current = !0;
      const N = b.children[0].offsetLeft;
      b.scrollTo({ left: v.offsetLeft - N, behavior: "smooth" }), window.setTimeout(() => {
        k.current = !1;
      }, 420);
    }
  }, [g]);
  const w = () => {
    const b = f.current;
    if (!b || !a || k.current) return;
    const v = Math.round(Math.abs(b.scrollLeft) / Math.max(b.clientWidth, 1));
    v !== g && v >= 0 && v < e.length && a(v);
  }, y = (b) => {
    const v = e.length, N = ((g + b) % v + v) % v;
    a?.(N);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    $1,
    {
      items: e,
      current: g,
      onChange: a,
      onDismiss: o,
      className: l,
      id: m,
      style: h,
      ref: u,
      ...p
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: h,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: [
        "mds-gallery",
        x ? "mds-gallery--single" : "",
        i ? "mds-gallery--bleed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...p,
      children: [
        s && (s.start || s.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ c("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: s.start }),
            /* @__PURE__ */ t("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: s.end })
          ] })
        ) : null,
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: f, onScroll: x ? void 0 : w, children: e.map((b, v) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: v + 1, total: e.length }) + (b.caption ? `${d("sr.listSeparator")}${b.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: b.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${b.value}-${v}`
        )) }),
        x ? null : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((b, v) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", v === g ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${b.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => y(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function $1({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const [h, u] = T(Ke), [p, f] = T({ x: 0, y: 0 }), [g, x] = T("loading"), [k, w] = T(0), [y, b] = T(!1), v = B(null), N = B(null), A = B(/* @__PURE__ */ new Map()), M = B(0), H = B(Ke), S = B(0), P = B(null);
  Q(() => (N.current = document.activeElement, v.current?.focus(), () => {
    const Z = N.current;
    Z instanceof HTMLElement && Z.focus();
  }), []);
  const C = (Z) => {
    if (h !== Ke) return;
    const L = n + Z;
    L >= 0 && L < e.length && (a?.(L), x("loading"));
  }, V = (Z) => {
    u((L) => {
      const W = an(L * Z, Ke, En);
      return W === Ke && f({ x: 0, y: 0 }), W;
    });
  }, E = () => {
    y || (b(!0), window.setTimeout(() => r?.(), 200));
  };
  Q(() => {
    const Z = (L) => {
      L.key === "Escape" ? (L.stopPropagation(), E()) : L.key === "+" || L.key === "=" ? V(nn) : L.key === "-" ? V(1 / nn) : L.key === "ArrowLeft" ? C(1) : L.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", Z), () => window.removeEventListener("keydown", Z);
  }, [h, n]);
  const j = (Z) => {
    if (A.current.set(Z.pointerId, { x: Z.clientX, y: Z.clientY }), A.current.size === 2) {
      const [L, W] = Array.from(A.current.values());
      M.current = Math.hypot(L.x - W.x, L.y - W.y), H.current = h, P.current = null;
    } else
      P.current = { x: Z.clientX, y: Z.clientY, zoom: h, pan: p, t: performance.now() };
  }, R = (Z) => {
    if (!A.current.has(Z.pointerId)) return;
    if (A.current.set(Z.pointerId, { x: Z.clientX, y: Z.clientY }), A.current.size >= 2 && M.current > L1) {
      const [X, re] = Array.from(A.current.values()), he = Math.hypot(X.x - re.x, X.y - re.y);
      u(an(H.current * he / M.current, Ke, En));
      return;
    }
    const L = P.current;
    if (!L) return;
    const W = Z.clientX - L.x, F = Z.clientY - L.y;
    if (L.zoom > Ke) {
      const X = (L.zoom - 1) * 160, re = (L.zoom - 1) * 120;
      f({ x: an(L.pan.x + W, -X, X), y: an(L.pan.y + F, -re, re) });
      return;
    }
    Math.abs(F) > Math.abs(W) && w(Math.max(0, F));
  }, $ = (Z) => {
    const L = A.current.delete(Z.pointerId);
    if (A.current.size > 0) return;
    const W = P.current;
    if (P.current = null, !L || !W) return;
    const F = Z.clientX - W.x, X = Z.clientY - W.y;
    if (W.zoom > Ke) return;
    if (Math.abs(X) > Math.abs(F)) {
      const he = Math.max(1, performance.now() - W.t), ce = X > 0 && X / he >= 0.6;
      X > 0 && (X > 234 || ce) && E(), w(0);
      return;
    }
    if (Math.abs(F) > 40) {
      C(F > 0 ? 1 : -1);
      return;
    }
    const re = performance.now();
    if (re - S.current < 300) {
      const he = h === Ke ? j1 : Ke;
      u(he), f(he === Ke ? { x: 0, y: 0 } : p), S.current = 0;
    } else
      S.current = re;
  }, I = e[n], K = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": d("editor.photos"),
      className: [
        "mds-gallery-viewer",
        y ? "mds-gallery-viewer--closing" : "",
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
            style: { transform: K },
            onPointerDown: j,
            onPointerMove: R,
            onPointerUp: $,
            onPointerCancel: $,
            children: [
              g === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(xn, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: d("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: I?.value,
                  alt: d("gallery.imageOf", { current: n + 1, total: e.length }) + (I?.caption ? `${d("sr.listSeparator")}${I.caption}` : ""),
                  style: { transform: `translate(${p.x}px, ${p.y}px) scale(${h})` },
                  onLoad: () => x("loaded"),
                  onError: () => x("failed")
                }
              ),
              g === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Ce, { label: d("gallery.close"), onPress: E, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ t(Mt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            Ce,
            {
              label: d("gallery.zoomOut"),
              disabled: h <= Ke,
              onPress: () => V(1 / nn),
              children: /* @__PURE__ */ t(Po, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Ce,
            {
              label: d("gallery.zoomIn"),
              disabled: h >= En,
              onPress: () => V(nn),
              children: /* @__PURE__ */ t(Ao, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const A8 = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function S8({
  items: e,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  return i ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      "aria-label": d("tier.tableName"),
      className: ["mds-price-tier-table-locked", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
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
      style: l,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ t("caption", { children: d("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.quantity") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.unitPrice") })
        ] }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((u, p) => {
          const f = p === e.length - 1, g = r === p;
          return /* @__PURE__ */ t(
            "tr",
            {
              className: g ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": g ? d("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: d("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: d("tier.fromQty", { n: u.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: u.price }) })
              ] }) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  g ? /* @__PURE__ */ t("span", { className: "mds-price-tier-table-yours", children: d("tier.yours") }) : null,
                  /* @__PURE__ */ t("span", { children: u.from })
                ] }) }),
                /* @__PURE__ */ t("td", { children: f || u.to === void 0 ? d("tier.andAbove") : u.to }),
                /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(ye, { value: u.price }) })
              ] })
            },
            `${u.from}-${p}`
          );
        }) })
      ]
    }
  );
}
const P8 = ["plain", "locked"];
function In(e) {
  return e === 1 ? d("supplier.oneOffer") : e === 2 ? d("supplier.twoOffers") : e >= 3 && e <= 10 ? d("supplier.offers", { n: e }) : d("supplier.offersMany", { n: e });
}
function M8({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: o,
  state: l = "idle",
  onPress: m,
  actionLabel: h,
  className: u,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const k = l === "loading", { isPressed: w, pressProps: y } = te({ onPress: m }), b = [
    e,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? In(a) : "",
    m && h ? h : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: g,
      id: p,
      style: f,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        k ? "mds-supplier-header--loading" : "",
        /* هـ.3: الصف الواحد الذي يُضغط — مساس كامل ولمس 48 وذيل الفعل. */
        m ? "mds-supplier-header--pressable" : "",
        w ? "mds-supplier-header--pressed" : "",
        u
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...m ? {
        role: "button",
        tabIndex: 0,
        "data-pressed": w || void 0,
        onKeyDown: (v) => {
          (v.key === "Enter" || v.key === " ") && (v.preventDefault(), m());
        },
        ...y
      } : {},
      ...x,
      children: k ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(Ie, { children: /* @__PURE__ */ t(se, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(se, { variant: "body" }),
          /* @__PURE__ */ t(se, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ t(ee, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t(Ie, { value: e, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              e,
              r ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-verified", children: d("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ue({
              text: [n, a !== void 0 ? In(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `)
            }) }) : null,
            o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
              o.label,
              /* @__PURE__ */ t(et, { size: 16 })
            ] }) : null
          ] }),
          m && h ? (
            /* هـ.3: ذيل الفعل في نهاية الصف — التسمية والسهم معاً،
             * والصف كله فوقهما زر واحد. */
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-action", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: "mds-supplier-header-action-label", children: h }),
              /* @__PURE__ */ t(et, { size: 16 })
            ] })
          ) : null
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ t(Ie, { value: e, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("p", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: ue({
            text: [n, a !== void 0 ? In(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `)
          }) }) : null,
          o ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: o.href, children: [
            o.label,
            /* @__PURE__ */ t(et, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const H8 = ["plain", "approved", "loading"];
function C8({
  items: e,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: o,
  save: l,
  className: m,
  id: h,
  style: u,
  ref: p,
  ...f
}) {
  const [g, x] = T(n ?? -1), [k, w] = T(a ?? ""), [y, b] = T(!1), [v, N] = T(!1), [A, M] = T("idle"), H = i !== void 0 && g >= 0 && e[g] === i, S = () => {
    if (g < 0) {
      b(!0);
      return;
    }
    if (H && k.trim() === "") {
      N(!0);
      return;
    }
    if (r === "button") {
      o?.(g, k), M("saved");
      return;
    }
    o?.(g, k);
  };
  return /* @__PURE__ */ t(
    Ze,
    {
      label: d("report.title"),
      onDismiss: s,
      className: m,
      id: h,
      style: u,
      ref: p,
      "data-ds-check": "report-sheet",
      ...f,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": d("report.title"),
            children: e.map((P, C) => /* @__PURE__ */ c(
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
                  g === C ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 20 }) }) : null
                ]
              },
              P
            ))
          }
        ),
        y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          An,
          {
            label: d("report.details"),
            caption: v ? d("report.detailsRequired") : H ? void 0 : d("report.detailsOptional"),
            value: k,
            state: v ? "error" : void 0,
            onChange: (P) => {
              w(P), v && P.trim() !== "" && N(!1);
            }
          }
        ),
        l,
        /* @__PURE__ */ t(
          st,
          {
            label: d("report.send"),
            onPress: S,
            saveState: A,
            onSaveShown: r === "button" ? s : void 0
          }
        )
      ] })
    }
  );
}
const B8 = ["idle", "chosen", "error"], V1 = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, R1 = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, rr = {
  draft: { tone: "neutral", icon: Fl },
  inReview: { tone: "info", icon: Ol },
  needsEdits: { tone: "waiting", icon: zl },
  rejected: { tone: "problem", icon: Ul },
  published: { tone: "done", icon: Yl },
  needsAvailability: { tone: "waiting", icon: Kl },
  hiddenUnconfirmed: { tone: "waiting", icon: Jl },
  paused: { tone: "neutral", icon: td },
  pausedByAdmin: { tone: "problem", icon: ad }
}, E1 = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function T8({
  tone: e,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  if (!n && !e)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? E1.has(n) && !r : e === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const h = n ? a ?? "" : d(V1[e]), u = n ? rr[n].tone : R1[e], p = n || e === "rejected" ? r : void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      role: "status",
      "aria-label": [h, p ?? ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...m,
      children: [
        n ? /* @__PURE__ */ t(Me, { tone: u, label: h, icon: (() => {
          const f = rr[n].icon;
          return /* @__PURE__ */ t(f, {});
        })() }) : /* @__PURE__ */ t(Me, { tone: u, label: h }),
        p ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: p }) : null
      ]
    }
  );
}
const Z8 = ["waiting", "done", "rejected"];
function j8({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  landed: s,
  onLandedEnd: o,
  presence: l,
  onPresenceEnd: m,
  onPress: h,
  disabled: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const w = [
    r ? d("sr.unread") : "",
    e,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    ct,
    {
      label: e,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: d("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: h,
      disabled: u,
      landed: s,
      onLandedEnd: o,
      presence: l,
      onPresenceEnd: m,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", p].filter(Boolean).join(" "),
      id: f,
      style: g,
      ref: x,
      "data-ds-check": "review-queue-item",
      "aria-label": w,
      ...k
    }
  );
}
const L8 = ["unread", "opened", "no-age"];
function $8({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const [p, f] = T(() => e.checks.map(() => !1)), [g, x] = T("review"), [k, w] = T([]), [y, b] = T(""), [v, N] = T(!1), A = it(), M = p.length > 0 && p.every(Boolean), H = () => {
    s?.("approve", { reasons: [], text: "" });
  }, S = () => {
    if (k.length === 0 && !y.trim()) {
      N(!0);
      return;
    }
    N(!1), s?.("reject", { reasons: k, text: y });
  };
  return /* @__PURE__ */ t(
    Ze,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...u,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(Kr, { label: d("decision.before"), children: /* @__PURE__ */ t(De, { children: e.checks.map((P, C) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": p[C] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((V) => V.map((E, j) => j === C ? !E : E));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              p[C] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        M ? null : /* @__PURE__ */ t("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          st,
          {
            label: d("review.approve"),
            onPress: H,
            disabled: !M,
            loading: a === "sending",
            describedBy: M ? void 0 : A,
            caption: d("review.reject"),
            onRetry: () => {
              i?.(), x("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          ei,
          {
            label: d("review.reject"),
            leading: e.reasons.map((P) => ({ value: P, label: P })),
            value: k,
            onChange: (P) => {
              w(P), N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          An,
          {
            label: d("decision.reason"),
            caption: d(v ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: v ? "error" : "idle",
            onChange: (P) => {
              b(P), P.trim() && N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            label: d("review.sendRejection"),
            onPress: S,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const V8 = ["fresh", "all-checked", "reject", "reject-error"];
function R8({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: o,
  onRetry: l,
  onChange: m,
  className: h,
  id: u,
  style: p,
  ref: f,
  ...g
}) {
  const [x, k] = T("review"), [w, y] = T([]), [b, v] = T(""), [N, A] = T(!1), M = () => {
    m?.("approve", { reasons: [], text: "" });
  }, H = () => {
    if (w.length === 0 && !b.trim()) {
      A(!0);
      return;
    }
    A(!1), m?.("reject", { reasons: w, text: b });
  };
  return /* @__PURE__ */ t(
    Ze,
    {
      label: d("driver.title"),
      onDismiss: o,
      className: h,
      id: u,
      style: p,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...g,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: x === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(Ie, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(De, { children: r }) : null,
        /* @__PURE__ */ t(
          st,
          {
            label: d("driverReview.approve"),
            onPress: M,
            loading: s === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => {
              l?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          ei,
          {
            label: d("review.reject"),
            leading: e.reasons.map((S) => ({ value: S, label: S })),
            value: w,
            onChange: (S) => {
              y(S), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          An,
          {
            label: d("decision.reason"),
            caption: d(N ? "review.writeReason" : "decision.reasonOptional"),
            value: b,
            state: N ? "error" : "idle",
            onChange: (S) => {
              v(S), S.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            label: d("review.sendRejection"),
            onPress: H,
            loading: s === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const E8 = ["review", "reject"];
function I8({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = Vt(a, mi.reports), f = a >= 3 ? /* @__PURE__ */ t(Me, { tone: "waiting" }) : null, g = [e, `${d("report.reasonPrefix")}${n}`, p].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    ct,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: p }),
      trailing: f,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", o].filter(Boolean).join(" "),
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": g,
      ...u
    }
  );
}
const D8 = ["one", "two", "three"];
function I1({
  label: e,
  caption: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = (n ?? "") !== "", m = [
    "mds-ask-context-chip",
    l ? "mds-ask-context-chip--caption" : "",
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
      "aria-label": l ? void 0 : d("ask.contextPrefix", { context: e }),
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-context-chip-line", children: [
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
          /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caret", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: l ? 16 : 14 }) })
        ] }),
        l ? /* @__PURE__ */ t("span", { className: "mds-ask-context-chip-caption", children: n }) : null
      ]
    }
  );
}
const F8 = ["idle"];
function D1({ ref: e }) {
  const [n, a] = T(!1);
  return Q(() => {
    const r = window.setTimeout(() => a(!0), $e("motion.brand.think.caption-after"));
    return () => window.clearTimeout(r);
  }, []), /* @__PURE__ */ c(
    "span",
    {
      ref: e,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": d("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(Ft, { size: 24 }) }),
        n ? /* @__PURE__ */ t("span", { className: "mds-ask-thinking-late mds-type-caption", children: d("ask.thinkingStill") }) : null
      ]
    }
  );
}
const _8 = ["idle"], F1 = 224;
function O8({
  label: e,
  caption: n,
  value: a,
  state: r = "idle",
  busy: i = !1,
  empty: s = !1,
  welcome: o,
  suggestions: l,
  placeholder: m,
  inputMode: h = "text",
  onModeChange: u,
  recording: p,
  capture: f,
  transcript: g,
  onRecordingChange: x,
  onSuggestion: k,
  onHistory: w,
  onStop: y,
  children: b,
  onChange: v,
  onSend: N,
  onDismiss: A,
  onClosed: M,
  className: H,
  id: S,
  style: P,
  ref: C,
  ...V
}) {
  const [E, j] = T(a ?? ""), [R, $] = T(""), I = h === "amount", [K, Z] = T(I), [L, W] = T(I);
  I !== L && (W(I), Z(I));
  const F = B(!1), X = B(null), re = () => {
    const q = X.current;
    if (!q || q.scrollWidth <= q.clientWidth + 1) return;
    const ve = je.layout["scroll-peek-min"], _e = je.layout["chip-gap"], Ve = q.getBoundingClientRect(), tt = getComputedStyle(q).direction === "rtl", Wt = [...q.querySelectorAll(":scope > .mds-ask-suggestion")].map((Ge) => Ge.getBoundingClientRect()), vt = Wt.filter((Ge) => tt ? Ge.left < Ve.left - 1 && Ge.right > Ve.left : Ge.right > Ve.right + 1 && Ge.left < Ve.right)[0];
    if (vt) {
      const Ge = tt ? vt.right - Ve.left : Ve.right - vt.left;
      if (Ge >= ve - 0.5) return;
      const xt = Math.ceil(ve - Ge), Ut = () => {
        q.scrollLeft = q.scrollLeft + (tt ? -xt : xt);
      };
      Ut(), requestAnimationFrame(() => requestAnimationFrame(Ut));
    } else {
      const Ge = Wt.filter((Gt) => Gt.left >= Ve.left && Gt.right <= Ve.right), xt = Ge[Ge.length - 1], Ut = xt ? tt ? xt.left - Ve.left : Ve.right - xt.right : 0, ba = Math.ceil(Math.min(ve + Ut, ve + _e));
      q.scrollLeft = q.scrollLeft + (tt ? -ba : ba);
    }
  };
  Be(re, [l]), Q(() => {
    const q = X.current;
    if (!q || typeof ResizeObserver > "u") return;
    const ve = new ResizeObserver(() => requestAnimationFrame(re));
    ve.observe(q);
    for (const Ve of q.querySelectorAll(":scope > .mds-ask-suggestion"))
      ve.observe(Ve);
    const _e = document.fonts;
    return _e && _e.ready.then(() => re()), () => ve.disconnect();
  }, []);
  const he = B(a ?? ""), ce = B(null), [G, fe] = T(!1), be = B(null), Ne = B(null), He = Nr(), pe = He.keyboardHeight > 0 ? He.keyboardHeight : 0, O = B(!0), ge = B({ y: 0, active: !1 }), le = B(null);
  Be(() => {
    const q = le.current, ve = be.current?.closest(".mds-ask-panel") ?? null;
    if (!q || !ve) return;
    const _e = () => {
      ve.style.setProperty("--mds-ask-writing-size", `${q.offsetHeight + pe}px`);
    };
    if (_e(), typeof ResizeObserver > "u") return;
    const Ve = new ResizeObserver(_e);
    return Ve.observe(q), () => Ve.disconnect();
  }, [pe]);
  const [J, _] = T(!1);
  Q(() => {
    _(!!be.current?.closest("[data-ds-motion-reduced='true']"));
  }, []);
  const ie = wn() || J, [de, z] = T(!1), D = () => {
    const q = be.current;
    if (!q) return;
    const ve = q.scrollHeight - q.scrollTop - q.clientHeight;
    z(ve > $e("layout.ask-scroll-jump-after"));
  }, Y = () => D(), ne = () => {
    const q = be.current;
    if (!q) return;
    const ve = Math.max(0, q.scrollHeight - q.clientHeight);
    typeof q.scrollTo == "function" ? q.scrollTo({ top: ve, behavior: ie ? "auto" : "smooth" }) : q.scrollTop = ve;
  };
  Q(() => {
    const q = a ?? "";
    q !== he.current && (he.current = q, j(q));
  }, [a]), Q(() => {
    p || ce.current?.focus();
  }, []);
  const oe = (q) => {
    he.current = q, j(q), v?.(q);
  }, we = B(null), U = (q, ve) => {
    fe(q), x?.(q, ve), !q && ve === "ended" && requestAnimationFrame(() => we.current?.focus());
  }, ae = (q) => {
    $((ve) => q === "backspace" ? ve.slice(0, -1) : q === "." ? ve.includes(".") ? ve : ve === "" ? "0." : `${ve}.` : $t(ve + q));
  }, ke = I && Number(R) > 0, Pe = () => {
    if (!ke || r === "offline") return;
    const q = Te(R, { texts: xe() });
    N?.(q.display), $(""), Z(!1);
  }, Oe = Te(R === "" ? null : R, { texts: xe() }), ze = R === "" ? "" : `${Oe.int}${Oe.frac}`;
  Be(() => {
    const q = be.current;
    if (!q) return;
    const ve = q.querySelectorAll(".mds-ask-user-message"), _e = ve.length > 0 ? ve[ve.length - 1] : null;
    if (!_e || _e === Ne.current) return;
    Ne.current = _e;
    const Ve = _e.getBoundingClientRect().top - q.getBoundingClientRect().top + q.scrollTop - q.clientTop, tt = getComputedStyle(_e).translate, Wt = tt && tt !== "none" && parseFloat(tt.split(/\s+/)[1] ?? tt.split(/\s+/)[0]) || 0, vt = Math.max(0, Math.min(Ve - Wt, q.scrollHeight - q.clientHeight));
    typeof q.scrollTo == "function" ? q.scrollTo({ top: vt, behavior: ie ? "auto" : "smooth" }) : q.scrollTop = vt;
  }), Be(() => {
    const q = be.current;
    if (!q || pe <= 0 || !O.current) return;
    const ve = Math.max(0, q.scrollHeight - q.clientHeight);
    q.scrollTop >= ve - 1 || (typeof q.scrollTo == "function" ? q.scrollTo({ top: ve, behavior: "auto" }) : q.scrollTop = ve);
  }, [pe]), Be(() => {
    const q = be.current;
    q && (O.current = q.scrollTop + q.clientHeight >= q.scrollHeight - 1, D());
  });
  const We = (q) => {
    q.pointerType === "touch" && (ge.current = { y: q.clientY, active: !0 }), !q.target.closest(
      'button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'
    ) && q.preventDefault();
  }, Ue = (q) => {
    if (!ge.current.active || q.pointerType !== "touch") return;
    q.clientY - ge.current.y >= $e("motion.gesture.overdrag-max") && (ge.current.active = !1, document.activeElement === ce.current && ce.current?.blur());
  }, dt = () => {
    ge.current.active = !1;
  }, Bt = () => {
    !E.trim() || r === "offline" || (N?.(E), j(""), he.current = "", v?.(""));
  };
  return /* @__PURE__ */ t(
    Ze,
    {
      label: d("ask.title"),
      className: ["mds-ask-panel-sheet--screen", H].filter(Boolean).join(" "),
      hideClose: !0,
      onDismiss: A,
      onClosed: M,
      id: S,
      style: P,
      ref: C,
      "data-ds-check": "ask-panel",
      ...V,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ t("div", { className: "mds-ask-panel-header-lead", children: /* @__PURE__ */ t(I1, { label: e, caption: n }) }),
          /* @__PURE__ */ c("div", { className: "mds-ask-panel-header-trail", children: [
            w ? /* @__PURE__ */ t(Ce, { label: d("ask.historyTitle"), onPress: w, className: "mds-ask-panel-history", children: /* @__PURE__ */ t(ma, { size: 20 }) }) : null,
            /* @__PURE__ */ t(Ce, { label: d("ask.close"), onPress: A, className: "mds-ask-panel-close", children: /* @__PURE__ */ t(Mt, { size: 20 }) })
          ] })
        ] }),
        /* @__PURE__ */ c(
          "div",
          {
            ref: be,
            onPointerDown: We,
            onPointerMove: Ue,
            onPointerUp: dt,
            onPointerCancel: dt,
            onScroll: Y,
            className: [
              "mds-ask-panel-conversation",
              /* R4-9 (العين الجديدة): the empty conversation distributes its
               * welcome — never a bottom-glued first impression. */
              s ? "mds-ask-panel-conversation--empty" : ""
            ].filter(Boolean).join(" "),
            children: [
              r === "offline" ? /* @__PURE__ */ t(Qr, { tone: "offline", label: d("ask.offline") }) : null,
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
                      "--mds-ask-landing-unit": `${$e("motion.brand.assemble.offset") * F1 / $e("size.ask-landing-symbol")}px`
                    },
                    children: /* @__PURE__ */ t(Ft, { size: $e("size.ask-landing-symbol") })
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-welcome-text mds-type-title-screen", children: o })
              ] }) : null,
              b,
              i ? /* @__PURE__ */ t("div", { className: "mds-ask-panel-reserve", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: le,
            className: "mds-ask-panel-writing",
            style: pe > 0 ? { marginBlockEnd: `${pe}px` } : void 0,
            children: [
              l && l.length && !G ? (
                /* 79د (MICRO-POLISH-R2 §6): صف واحد يتحرك أفقياً فوق كبسولة
                   الكتابة بـ space.12، بلا شريط تمرير (ف1)، مع قطعة ظاهرة
                   ≥ layout.scroll-peek-min من آخر رقاقة. كل اقتراح رقاقة
                   40 (size.chip): خلفية surface-well، بلا إطار، وradius.full،
                   وأيقونة 16 بلون text-secondary، ونص type.label بلون
                   text-primary — لا تراكوتا (ف11). حتى 6 (§6). */
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-suggestions", role: "group", "aria-label": d("ask.suggestions"), ref: X, children: l.slice(0, 6).map((q) => {
                  const ve = typeof q == "string" ? q : q.text, _e = typeof q == "object" && q.icon === "calendar" ? /* @__PURE__ */ t(_t, { size: 16 }) : typeof q == "object" && q.icon === "chart" ? /* @__PURE__ */ t(wo, { size: 16 }) : typeof q == "object" && q.icon === "debt" ? /* @__PURE__ */ t(qs, { size: 16 }) : typeof q == "object" && q.icon === "fund-cash" ? /* @__PURE__ */ t(Cr, { size: 16 }) : typeof q == "object" && q.icon === "note" ? /* @__PURE__ */ t(To, { size: 16 }) : null;
                  return /* @__PURE__ */ c(
                    "button",
                    {
                      type: "button",
                      className: "mds-ask-suggestion",
                      onClick: () => k?.(ve),
                      children: [
                        _e ? /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-icon", "aria-hidden": "true", children: _e }) : null,
                        /* @__PURE__ */ t("span", { className: "mds-ask-suggestion-label", children: ve })
                      ]
                    },
                    ve
                  );
                }) })
              ) : null,
              /* @__PURE__ */ t("div", { className: "mds-ask-panel-box", "data-ask-recording": G || void 0, children: I ? (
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
                        "aria-label": d("ask.amountEntry"),
                        placeholder: d("ask.amountPlaceholder"),
                        value: ze,
                        onPointerDown: () => {
                          F.current = !0, Z((q) => !q);
                        },
                        onFocus: () => {
                          F.current || Z(!0);
                        },
                        onClick: () => {
                          F.current = !1;
                        },
                        onBlur: () => {
                          F.current = !1;
                        }
                      }
                    ),
                    /* @__PURE__ */ t("span", { className: "mds-ask-panel-amount-unit", children: xe().unit })
                  ] }),
                  /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: G || p ? /* @__PURE__ */ t(
                    Kt,
                    {
                      presentation: "inline",
                      value: "",
                      recording: p,
                      capture: f,
                      transcript: g,
                      onChange: (q) => $($t(q)),
                      onRecordingChange: U,
                      disabled: r === "offline"
                    }
                  ) : ke ? /* @__PURE__ */ t(
                    Ce,
                    {
                      ref: we,
                      label: d("ask.send"),
                      onPress: Pe,
                      disabled: r === "offline",
                      className: "mds-ask-panel-send",
                      children: /* @__PURE__ */ t(xa, { size: 24 })
                    }
                  ) : /* @__PURE__ */ c(ee, { children: [
                    /* @__PURE__ */ t(
                      Kt,
                      {
                        presentation: "inline",
                        value: "",
                        transcript: g,
                        onChange: (q) => $($t(q)),
                        onRecordingChange: U,
                        disabled: r === "offline"
                      }
                    ),
                    /* @__PURE__ */ t(
                      Ce,
                      {
                        label: d("ask.backToWriting"),
                        onPress: () => u?.("text"),
                        disabled: r === "offline",
                        className: "mds-ask-panel-keyboard",
                        children: /* @__PURE__ */ t(bd, { size: 24 })
                      }
                    )
                  ] }) })
                ] })
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    ref: ce,
                    className: "mds-ask-panel-field mds-type-body",
                    "aria-label": d("ask.askMicro"),
                    placeholder: m ?? d("ask.fieldPlaceholder"),
                    value: E,
                    enterKeyHint: "send",
                    rows: 1,
                    onChange: (q) => oe(q.target.value)
                  }
                ),
                /* @__PURE__ */ t("div", { className: "mds-ask-panel-actions", children: G || p ? /* @__PURE__ */ t(
                  Kt,
                  {
                    presentation: "inline",
                    value: E,
                    onChange: oe,
                    disabled: r === "offline",
                    recording: p,
                    capture: f,
                    transcript: g,
                    onRecordingChange: U
                  }
                ) : i && y ? /* @__PURE__ */ t(
                  Ce,
                  {
                    label: d("ask.stopAnswer"),
                    onPress: y,
                    className: "mds-ask-panel-stop",
                    children: /* @__PURE__ */ t(lo, { size: 24 })
                  }
                ) : E.trim() === "" ? /* @__PURE__ */ t(
                  Kt,
                  {
                    presentation: "inline",
                    value: E,
                    onChange: oe,
                    disabled: r === "offline",
                    recording: p,
                    capture: f,
                    transcript: g,
                    onRecordingChange: U
                  }
                ) : /* @__PURE__ */ t(
                  Ce,
                  {
                    ref: we,
                    label: d("ask.send"),
                    onPress: Bt,
                    disabled: r === "offline",
                    className: "mds-ask-panel-send",
                    children: /* @__PURE__ */ t(xa, { size: 24 })
                  }
                ) })
              ] }) }),
              I && K ? (
                /* §4.2: the decimal keypad under the box — the field's own
                 * press opens it (never by itself); the keys land in the raw
                 * amount and the pad reads it back for its impossible keys. */
                /* @__PURE__ */ t(
                  Rr,
                  {
                    value: R,
                    onChange: ae,
                    disabled: r === "offline",
                    className: "mds-ask-panel-keypad"
                  }
                )
              ) : null
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "mds-ask-panel-fade", "aria-hidden": "true" }),
        de ? /* @__PURE__ */ t(Ce, { label: d("ask.jumpLatest"), onPress: ne, className: "mds-ask-panel-jump", children: /* @__PURE__ */ t(ot, { size: 20 }) }) : null
      ] })
    }
  );
}
const q8 = ["first-open", "conversation", "offline"];
function z8({
  label: e,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${d("ask.you")} ${e}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ t(ga, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ t("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ t(Br, { size: 16 }) }) : null,
          e
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: d("ask.notSent") }),
          /* @__PURE__ */ t(Se, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: d("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const W8 = ["sent", "voice", "error"];
function U8({
  children: e,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  actions: i,
  onRetry: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const p = it();
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: ["mds-ask-answer", o].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...u,
      children: [
        n === "loading" ? /* @__PURE__ */ t(D1, {}) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ t("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ t(Ft, { size: 16 }) }) }),
          /* @__PURE__ */ t("span", { id: p, className: "mds-ask-answer-body", children: e }),
          n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-ask-answer-error-text mds-type-caption", children: d("ask.incomplete") }),
            /* @__PURE__ */ t(Se, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: s, children: d("ask.retry") })
          ] }) : null
        ] }),
        n === "idle" && i && i.length ? /* @__PURE__ */ t("div", { className: "mds-ask-actions", role: "group", "aria-label": d("ask.actions"), children: i.map((f, g) => /* @__PURE__ */ t(
          Ce,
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
const G8 = ["idle", "loading", "error"], ir = /(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2})/g;
function sr(e) {
  return e.split(ir).map(
    (a, r) => ir.test(a) ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: a }, r) : /* @__PURE__ */ t(ra, { children: a }, r)
  );
}
function Y8({
  label: e,
  value: n,
  direction: a,
  items: r,
  trailing: i,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const [u, p] = T(!1);
  return r ? /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "div",
      {
        ref: m,
        id: o,
        style: l,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...h,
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
                "aria-label": d("sr.howCalculated", { label: e }),
                onClick: () => p(!0),
                children: d("ask.howCalculated")
              }
            )
          ] }),
          r.caption ? /* @__PURE__ */ t("p", { className: "mds-ask-computed-context mds-type-caption", children: sr(r.caption) }) : null
        ]
      }
    ),
    u ? /* @__PURE__ */ t(Ze, { label: d("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ t("span", { className: "mds-ask-computed-way mds-type-caption", children: sr(r.caption) }),
      /* @__PURE__ */ t(De, { children: r.rows })
    ] }) }) : null
  ] }) : null;
}
const X8 = ["idle", "source-open"];
function K8({
  label: e,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: u } = te({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? d("manage.gonePair", { label: e, gone: d("ask.gone") }) : e,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        h ? "mds-ask-nav-result--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...u,
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: d("ask.gone") }) : null
      ]
    }
  );
}
const Q8 = ["live", "gone"];
function J8({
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
      "aria-label": `${d("ask.microPrefix")} ${e}`,
      "data-ds-check": "ask-limit",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Hr, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-ask-limit-text mds-type-body", children: e })
      ]
    }
  );
}
const ef = ["permission", "data"];
function _1({
  label: e,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  return /* @__PURE__ */ t(
    Ce,
    {
      ref: o,
      id: i,
      style: s,
      label: d("sr.askAbout", { label: e }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ t(Ft, { size: 16 })
    }
  );
}
const tf = ["idle"], O1 = $e("motion.response-max-ms"), q1 = ["saved", "cancelled", "undone", "held", "expired"], z1 = 4, W1 = 5;
function U1({ state: e }) {
  return /* @__PURE__ */ t("span", { className: e === "saved" ? "mds-ask-draft-mark mds-ask-draft-mark--done" : "mds-ask-draft-mark", "aria-hidden": "true", children: e === "cancelled" ? /* @__PURE__ */ t(Mt, { size: 24 }) : e === "undone" ? /* @__PURE__ */ t(ma, { size: 24 }) : e === "held" ? /* @__PURE__ */ t(yn, { size: 20 }) : e === "expired" ? /* @__PURE__ */ t(la, { size: 20 }) : /* @__PURE__ */ t(Tr, { size: 24 }) });
}
function nf({
  title: e,
  icon: n,
  value: a,
  direction: r,
  rows: i,
  items: s,
  state: o = "pending",
  irreversible: l = !1,
  actionLabel: m,
  note: h,
  onChange: u,
  onPress: p,
  onEdit: f,
  onCancel: g,
  onUndo: x,
  className: k,
  id: w,
  style: y,
  ref: b,
  ...v
}) {
  const [N, A] = T(!1), M = B(0), H = B(a), [S, P] = T(0);
  Q(() => {
    H.current !== a && (H.current = a, P((pe) => pe + 1));
  }, [a]);
  const C = q1.includes(o), V = s ?? i ?? [], E = (i ?? []).find((pe) => pe.state === "missing"), j = (s ?? []).find((pe) => pe.state === "missing"), R = !!(E ?? j), $ = (s ?? []).some((pe) => pe.state === "saved"), I = (s ?? []).some((pe) => pe.state === "failed"), K = o === "sending", Z = !!(s && $ && I);
  let L;
  o === "sending" ? L = d("askDraft.saving") : o === "editing" ? L = d("askDraft.done") : o === "unknown" ? L = d("askDraft.verify") : Z ? L = d("askDraft.retryRest") : o === "failed" ? L = d("ask.retry") : R ? L = d("askDraft.completeMissing") : s ? L = d("askDraft.confirmAll").replace("{count}", String(s.length)) : l ? L = m ?? d("askDraft.confirm") : L = d("askDraft.confirm");
  const W = () => {
    if (K) return;
    const pe = Date.now();
    if (!(pe - M.current < O1)) {
      if (M.current = pe, R) {
        (E ?? j)?.onPress?.();
        return;
      }
      if (l && o !== "saved") {
        A(!0);
        return;
      }
      p?.();
    }
  }, F = (() => {
    if (Z)
      return { tone: "problem", label: d("askDraft.badgeUnsaved") };
    if (l && o === "pending")
      return { tone: "waiting", label: d("askDraft.badgeNotDone") };
    switch (o) {
      case "pending":
      case "sending":
      case "offline":
        return R ? { tone: "waiting", label: d("askDraft.badgeMissing") } : { tone: "waiting", label: d("askDraft.badgeUnsaved") };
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
  })(), X = (() => {
    if (h !== void 0)
      return o === "saved" ? `${d("askDraft.receiptSaved")} · ${h}` : h;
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
  })(), re = S > 0 ? "mds-ask-draft-value--flash" : "", he = () => a === void 0 ? null : typeof a == "number" ? o === "editing" ? /* @__PURE__ */ t("div", { className: "mds-ask-draft-value-field", children: /* @__PURE__ */ t(
    Vr,
    {
      label: e,
      value: String(a),
      onChange: u,
      disabled: K
    }
  ) }) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--amount", re].filter(Boolean).join(" "), children: /* @__PURE__ */ t(ye, { value: a, size: "hero", direction: r, muted: o === "cancelled" || o === "undone" || o === "expired" }) }, S) : /* @__PURE__ */ t("div", { className: ["mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section", re].filter(Boolean).join(" "), children: a }, S), ce = [];
  let G = 0, fe = 0;
  for (const pe of V) {
    const O = pe.state === "missing" || pe.state === "uncertain";
    O || G < (s ? W1 : z1) ? (ce.push(pe), O || (G += 1)) : fe += 1;
  }
  const be = d(s ? "askDraft.allThings" : "askDraft.allDetails").replace("{count}", String(fe)), Ne = [
    "mds-ask-draft-card",
    `mds-ask-draft-card--${o}`,
    l ? "mds-ask-draft-card--irreversible" : "",
    C ? "mds-ask-draft-card--receipt" : "",
    k
  ].filter(Boolean).join(" ");
  if (C) {
    const pe = o === "saved" ? x ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: x, disabled: K, children: d("askDraft.undo") }) : null : o === "held" ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: () => {
      M.current = Date.now(), p?.();
    }, children: d("askDraft.open") }) : o === "expired" ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: () => {
      M.current = Date.now(), p?.();
    }, children: d("askDraft.prepare") }) : null;
    return /* @__PURE__ */ t(
      "section",
      {
        ref: b,
        id: w,
        style: y,
        className: Ne,
        "data-ds-check": "ask-draft-card",
        ...v,
        children: /* @__PURE__ */ c("div", { className: "mds-ask-draft-receipt", children: [
          /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-receipt-body", onClick: () => {
            M.current = Date.now(), p?.();
          }, children: [
            /* @__PURE__ */ t(U1, { state: o }),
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
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-receipt-note mds-type-caption", children: X })
            ] })
          ] }),
          pe
        ] })
      }
    );
  }
  const He = (pe) => pe.map((O, ge) => {
    const le = s !== void 0, J = O.state === "missing", _ = O.state === "uncertain", ie = O.state, de = [
      "mds-ask-draft-row",
      le ? "mds-ask-draft-row--item" : "",
      J ? "mds-ask-draft-row--missing" : "",
      _ ? "mds-ask-draft-row--uncertain" : "",
      ie === "saved" ? "mds-ask-draft-row--saved" : "",
      ie === "failed" ? "mds-ask-draft-row--failed" : ""
    ].filter(Boolean).join(" "), z = /* @__PURE__ */ c(ee, { children: [
      le && O.icon ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-icon", "aria-hidden": "true", children: O.icon }) : null,
      /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-words", children: [
        /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: O.label }),
        le && O.caption ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-caption mds-type-caption", children: O.caption }) : null,
        _ && O.value ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-uncertain-note", children: [
          /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: O.value }),
          /* @__PURE__ */ c("span", { className: "mds-ask-draft-confirm-note mds-type-caption", children: [
            d("askDraft.confirmIt"),
            /* @__PURE__ */ t(et, { size: 16 })
          ] })
        ] }) : null
      ] }),
      J ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-missing-note mds-type-body-strong", children: [
        d("askDraft.choose"),
        /* @__PURE__ */ t(et, { size: 16 })
      ] }) : ie === "saved" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption", children: [
        /* @__PURE__ */ t(oa, { size: 14 }),
        d("askDraft.badgeSaved")
      ] }) : ie === "failed" ? /* @__PURE__ */ c("span", { className: "mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption", children: [
        /* @__PURE__ */ t(Dt, { size: 14 }),
        d("askDraft.badgeUnsaved")
      ] }) : !_ && O.value ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-value mds-type-body-strong", children: O.value }) : null
    ] });
    return !K && (O.onPress !== void 0 || J) ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: de,
        onClick: () => O.onPress?.(),
        disabled: K,
        children: z
      },
      `${O.label}-${ge}`
    ) : /* @__PURE__ */ t("div", { className: de, role: "row", children: z }, `${O.label}-${ge}`);
  });
  return /* @__PURE__ */ c(
    "section",
    {
      ref: b,
      id: w,
      style: y,
      className: Ne,
      "data-ds-check": "ask-draft-card",
      "aria-busy": o === "sending" || void 0,
      ...v,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-draft-body", "data-ds-presence": "entering", children: [
          /* @__PURE__ */ c("header", { className: "mds-ask-draft-header", children: [
            n ? /* @__PURE__ */ t("span", { className: "mds-ask-draft-header-icon", "aria-hidden": "true", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-ask-draft-title mds-type-label-strong", children: e }),
            F ? /* @__PURE__ */ t(Me, { tone: F.tone, label: F.label }) : null
          ] }),
          he(),
          l ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-warning mds-type-body", children: [
            /* @__PURE__ */ t(xn, { size: 24 }),
            d("askDraft.warningIrreversible")
          ] }) : null,
          o === "failed" ? /* @__PURE__ */ c("p", { className: "mds-ask-draft-problem mds-type-body", children: [
            /* @__PURE__ */ t(Dt, { size: 14 }),
            d("askDraft.failedLine")
          ] }) : null,
          o === "unknown" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: d("askDraft.unknownLine") }) : null,
          o === "offline" ? /* @__PURE__ */ t("p", { className: "mds-ask-draft-note mds-type-body", children: d("askDraft.offlineLine") }) : null,
          V.length ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-rows", children: [
            He(ce),
            fe > 0 ? /* @__PURE__ */ c("button", { type: "button", className: "mds-ask-draft-row mds-ask-draft-row--all", onClick: () => p?.(), disabled: K, children: [
              /* @__PURE__ */ t("span", { className: "mds-ask-draft-row-label", children: be }),
              /* @__PURE__ */ t(et, { size: 16 })
            ] }) : null
          ] }) : null,
          /* @__PURE__ */ c("div", { className: "mds-ask-draft-actions", children: [
            /* @__PURE__ */ t(
              Se,
              {
                variant: l ? "danger" : "primary",
                size: "md",
                onPress: W,
                loading: o === "sending",
                disabled: o === "offline" || K,
                className: "mds-ask-draft-primary",
                children: L
              }
            ),
            o === "editing" ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: g, className: "mds-ask-draft-back", children: d("askDraft.undoEdit") }) : o !== "sending" && o !== "unknown" ? /* @__PURE__ */ c("div", { className: "mds-ask-draft-secondaries", children: [
              !l && f ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: f, disabled: o === "offline", children: d("askDraft.edit") }) : null,
              g ? /* @__PURE__ */ t(Se, { variant: "text", size: "sm", onPress: g, disabled: o === "offline", children: d(l ? "askDraft.back" : "askDraft.cancel") }) : null
            ] }) : null
          ] })
        ] }, o === "editing" ? "editing" : "view"),
        l && N ? /* @__PURE__ */ t(
          Pn,
          {
            label: m ?? d("askDraft.confirm"),
            caption: d("askDraft.warningIrreversible"),
            value: m ?? d("askDraft.confirm"),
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
const af = [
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
], G1 = 16, Y1 = 2, X1 = 5;
function K1(e) {
  return e.slice(0, X1).map((n) => typeof n == "string" ? { label: n } : n);
}
function rf({
  options: e,
  onPress: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = K1(e), [m, h] = T(null), u = l.every((g) => !g.caption && g.label.length <= G1), p = (g, x) => {
    m === null && (h(g), n(x));
  }, f = [
    "mds-ask-replies",
    u ? "mds-ask-replies--short" : "mds-ask-replies--long",
    m !== null ? "mds-ask-replies--chosen" : "",
    a
  ].filter(Boolean).join(" ");
  return l.length < Y1 ? null : /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: f,
      role: "group",
      "aria-label": d("askReplies.group"),
      "data-ds-check": "ask-replies",
      ...o,
      children: l.map((g, x) => {
        const k = m === x, y = [
          "mds-ask-reply",
          k ? "mds-ask-reply--picked" : "",
          m !== null && !k ? "mds-ask-reply--gone" : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: y,
            onClick: () => p(x, g.label),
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
const sf = ["short", "long", "pressed"];
function of({
  label: e,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ c(
    De,
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-chart-card", s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-card-summary mds-type-title-card", children: typeof e == "string" ? ue({ text: e }) : e }),
          r ? /* @__PURE__ */ t(_1, { label: i ?? (typeof e == "string" ? e : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ t(se, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ t("span", { className: "mds-chart-card-empty mds-type-body", children: d("chart.empty") }) : n })
      ]
    }
  );
}
const lf = ["idle", "loading", "empty"];
function or(e, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(e) / r * 100).toFixed(2)}%`;
}
function df({
  items: e,
  latest: n,
  hidden: a = !1,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = B(null), [h, u] = T(null), [p, f] = T("all"), g = B(() => {
  }), x = e.map((S) => S.value), k = Math.min(0, ...x), w = Math.max(0, ...x), y = Math.max(w - k, 1), b = k < 0 ? `${(w - 0) / y * 100}%` : "100%", v = k < 0, N = typeof n == "number" && n >= 0 && n < e.length ? n : e.length - 1, A = e.some((S) => S.incomplete);
  Be(() => {
    const S = m.current;
    if (!S || e.length < 2 || S.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const E = m.current;
      if (!E) return;
      const R = E.querySelectorAll(".mds-chart-bars-label")[0], $ = R?.querySelector(".mds-chart-bars-label-text");
      if (!R || !$) return;
      const I = R.parentElement;
      I && f($.scrollWidth > I.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const V = new MutationObserver(C);
    return V.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => V.disconnect();
  }, [e]);
  const M = (S) => {
    g.current();
    const P = m.current;
    if (!P) return;
    const C = P.getBoundingClientRect(), V = (S - C.left) / C.width, E = Math.min(e.length - 1, Math.max(0, Math.floor(V * e.length)));
    u(E);
  }, H = e.map(
    (S) => [S.label, a ? "" : String(S.value), S.incomplete ? d("chart.incompleteSr") : ""].filter(Boolean).join(d("sr.listSeparator"))
  ).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-chart-bars", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": H,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: m,
            className: "mds-chart-bars-plot",
            onPointerDown: (S) => {
              S.currentTarget.setPointerCapture?.(S.pointerId), M(S.clientX);
            },
            onPointerMove: (S) => {
              h !== null && M(S.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: [
              v ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-area", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: b } }) }) : null,
              e.map((S, P) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": h === P || void 0, children: [
                S.value < 0 ? (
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
                        P === N ? "mds-chart-bars-bar--latest-negative" : "",
                        S.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        h === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: or(S.value, k, w), insetBlockStart: b }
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
                        P === N ? v ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        S.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        h === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: or(S.value, k, w),
                        insetBlockEnd: v ? `calc(100% - ${b})` : "0%"
                      }
                    }
                  ) })
                ),
                h === P && !a ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-badge", children: [
                  S.shortLabel ? /* @__PURE__ */ t("span", { className: "mds-chart-bars-badge-label", children: S.label }) : null,
                  /* @__PURE__ */ t(ye, { value: Math.abs(S.value), direction: S.value < 0 ? "loss" : "in", size: "md" })
                ] }) : null,
                S.value < 0 && !a && e.length <= 6 ? /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value",
                    style: { insetBlockEnd: `calc(100% - ${b} + var(--mds-space-4))` },
                    children: /* @__PURE__ */ t(ye, { value: Math.abs(S.value), direction: "loss", size: "md" })
                  }
                ) : null,
                /* @__PURE__ */ t("span", { className: "mds-chart-bars-label", children: p === "ends" && P !== 0 && P !== N ? null : /* @__PURE__ */ t("span", { className: "mds-chart-bars-label-text mds-type-caption", children: ue({ text: S.shortLabel ?? S.label }) }) })
              ] }, S.label))
            ]
          }
        ),
        A ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: d("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const cf = ["positive", "negative", "incomplete"], Q1 = 5;
function mf({
  items: e,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...l
}) {
  const m = e.slice(0, Q1), h = e.length - m.length, u = Math.max(...e.map((f) => f.value), 1), p = e.map((f) => [f.label, n ? "" : String(f.value)].filter(Boolean).join(d("sr.listSeparator"))).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": p,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        m.map((f, g) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-ranked-name mds-type-label", children: ue({ text: f.label }) }),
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
        h > 0 && a ? /* @__PURE__ */ t("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: d("chart.all") }) : null
      ]
    }
  );
}
const uf = ["plain", "captions"], Zt = 320, rn = 160, Jn = je.size["dot-signal"] / 2, J1 = je.border["signal-line"], Nt = Jn + J1;
function hf({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = B(null), [m, h] = T(null);
  if (e.length < 12) return null;
  const u = e.map((H) => H.value), p = e.length, f = Math.min(...u), g = Math.max(...u), x = Math.max(g - f, 1), k = (H) => Zt - Nt - H / (p - 1) * (Zt - 2 * Nt), w = (H) => Nt + (1 - (H - f) / x) * (rn - 2 * Nt), y = e.map((H, S) => `${k(S).toFixed(2)},${w(H.value).toFixed(2)}`).join(" "), b = `M ${k(p - 1).toFixed(2)},${(rn - Nt).toFixed(2)} L ${e.map((H, S) => `${k(S).toFixed(2)},${w(H.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(rn - Nt).toFixed(2)} Z`, v = Math.round((p - 1) / 2), N = (p > 7 ? [p - 1, v, 0] : [p - 1, p - 1 - Math.round((p - 1) / 3), p - 1 - Math.round(2 * (p - 1) / 3), 0]).filter((H) => H >= 0 && H < p).filter((H, S, P) => P.indexOf(H) === S), A = (H) => {
    const S = l.current;
    if (!S) return;
    const P = S.getBoundingClientRect(), C = 1 - (H - P.left) / P.width, V = Math.min(p - 1, Math.max(0, Math.round(C * (p - 1))));
    h(V);
  }, M = [e[p - 1].label, String(e[p - 1].value), "…", e[0].label, String(e[0].value)].join(d("manage.arrowSr"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": M,
      "data-ds-check": "chart-line",
      ...o,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: l,
          className: "mds-chart-line-plot",
          onPointerDown: (H) => {
            H.currentTarget.setPointerCapture?.(H.pointerId), A(H.clientX);
          },
          onPointerMove: (H) => {
            m !== null && A(H.clientX);
          },
          onPointerUp: () => h(null),
          onPointerCancel: () => h(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${Zt} ${rn}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ t("path", { className: "mds-chart-line-area", d: b }),
              /* @__PURE__ */ t("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ t("circle", { className: "mds-chart-line-dot", cx: k(p - 1), cy: w(u[p - 1]), r: Jn }),
              m !== null ? /* @__PURE__ */ t("circle", { className: "mds-chart-line-scrub-dot", cx: k(m), cy: w(u[m]), r: Jn }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(m) / Zt * 100}%` }, children: /* @__PURE__ */ t(ye, { value: u[m], size: "md" }) }) : null,
            /* @__PURE__ */ t("span", { className: "mds-chart-line-labels", children: N.map((H) => /* @__PURE__ */ t(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  H === 0 ? "mds-chart-line-label--start" : "",
                  H === p - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: H === 0 ? { insetInlineStart: "0" } : H === p - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${k(H) / Zt * 100}%` },
                children: ue({ text: e[H].label })
              },
              H
            )) })
          ]
        }
      )
    }
  );
}
const pf = ["year", "scrub"], em = 4;
function ff({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = e.slice(0, em), m = Math.max(l.reduce((u, p) => u + p.value, 0), 1), h = l.map((u) => `${u.label} ${u.percent}%`).join(d("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-bar", children: l.map((u, p) => /* @__PURE__ */ t(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${p + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(u.value / m * 100).toFixed(2)}%` }
          },
          u.label
        )) }),
        /* @__PURE__ */ t("span", { className: "mds-chart-stacked-legend", children: l.map((u) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${l.indexOf(u) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ t("span", { className: "mds-chart-stacked-name mds-type-label", children: ue({ text: u.label }) }),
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
const gf = ["idle", "hidden"];
function bf({
  items: e,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const l = B(null), [m, h] = T(null), u = e.flatMap((k) => [k.value, k.previous]), p = Math.max(...u, 1), f = e.length - 1, g = (k) => {
    const w = l.current;
    if (!w) return;
    const y = w.getBoundingClientRect(), b = (k - y.left) / y.width, v = Math.min(e.length - 1, Math.max(0, Math.floor(b * e.length)));
    h(v);
  }, x = e.map((k) => d("manage.compareSlot", {
    label: k.label,
    current: d("chart.thisWeek"),
    value: String(k.value),
    previous: d("chart.lastWeek"),
    prev: String(k.previous)
  })).join(d("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": x,
      "data-ds-check": "chart-compare",
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: d("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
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
              m !== null && g(k.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: e.map((k, w) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      w === f ? "mds-chart-compare-bar--latest" : "",
                      m === w ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(k.value / p).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ t(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(k.previous / p).toFixed(3)})` }
                  }
                )
              ] }),
              m === w && !n ? /* @__PURE__ */ t("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ t(ye, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ t("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ t("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const kf = ["idle", "scrub"], tm = "المبلغ مخفي", nm = "غير معروف";
function lr({
  text: e,
  unit: n,
  missing: a,
  hidden: r,
  hiddenLabel: i,
  missingLabel: s,
  smallFils: o = !1,
  shortMask: l = !1
}) {
  if (a)
    return /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "—" }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: s })
    ] });
  const m = n ? /* @__PURE__ */ t("span", { className: "mds-chart-kit-unit", children: ` ${n}` }) : null;
  if (r)
    return /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ c("span", { "aria-hidden": "true", children: [
        l ? "••" : "••••",
        m
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-chart-kit-reader", children: i })
    ] });
  const h = o ? e.lastIndexOf(".") : -1;
  return /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
      h < 0 ? e : e.slice(0, h),
      h < 0 ? null : /* @__PURE__ */ t("span", { className: "mds-chart-kit-fils", children: e.slice(h) })
    ] }),
    m
  ] });
}
function dr(...e) {
  return e.filter(Boolean).join(" ");
}
function cr({ side: e }) {
  return /* @__PURE__ */ t("svg", { className: "mds-chart-balance-arrow", viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", focusable: "false", children: e === "right" ? /* @__PURE__ */ t("path", { d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" }) : /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" }) });
}
const am = 92, jt = Math.PI * am, Dn = 22, mr = 0.1;
function rm(e, n) {
  if (e <= 0 && n <= 0) return { income: 0, expense: 0 };
  if (n <= 0) return { income: jt, expense: 0 };
  if (e <= 0) return { income: 0, expense: jt };
  const a = n / (e + n), r = Math.min(jt - Dn - mr, Math.max(mr, a * jt - Dn / 2));
  return { income: jt - r - Dn, expense: r };
}
const ur = (e) => e.length <= 9 ? 1 : e.length <= 10 ? 2 : 3, hr = (e, n) => ({
  strokeDasharray: `${e.toFixed(1)} 999`,
  opacity: e > 0 ? 1 : 0,
  ...n ? { stroke: n } : null
});
function vf({
  title: e,
  caption: n,
  income: a,
  expense: r,
  center: i,
  emptyText: s,
  hiddenCenterLabel: o,
  hidden: l = !1,
  hiddenLabel: m = tm,
  missingLabel: h = nm,
  previous: u,
  next: p,
  className: f,
  ref: g,
  ...x
}) {
  const k = it(), w = a.value === null || r.value === null, y = !w && a.value === 0 && r.value === 0, b = l || w ? { income: 0, expense: 0 } : rm(a.value ?? 0, r.value ?? 0), v = { hidden: l, hiddenLabel: m, missingLabel: h, smallFils: !0 }, N = (A, M) => /* @__PURE__ */ c("div", { className: "mds-chart-balance-side", children: [
    /* @__PURE__ */ c("dt", { className: "mds-chart-balance-name", children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: `mds-chart-balance-swatch mds-chart-balance-swatch--${A}`,
          style: M.color ? { backgroundColor: M.color } : void 0,
          "aria-hidden": "true"
        }
      ),
      M.name
    ] }),
    /* @__PURE__ */ t(
      "dd",
      {
        className: `mds-chart-kit-number mds-chart-balance-amount mds-chart-balance-amount--step-${l ? 1 : ur(M.text)}`,
        children: /* @__PURE__ */ t(lr, { text: M.text, unit: M.unit, missing: M.value === null, ...v })
      }
    )
  ] });
  return /* @__PURE__ */ c(
    "section",
    {
      ...x,
      ref: g,
      className: dr("mds-chart-kit-card", "mds-chart-balance", l && "mds-chart-balance--hidden", f),
      "aria-labelledby": k,
      children: [
        /* @__PURE__ */ c("header", { className: "mds-chart-balance-header", children: [
          /* @__PURE__ */ c("div", { children: [
            /* @__PURE__ */ t("h2", { id: k, className: "mds-chart-balance-title", children: e }),
            n ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-caption", children: n }) : null
          ] }),
          u || p ? /* @__PURE__ */ c("div", { className: "mds-chart-balance-steps", children: [
            u ? /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: "mds-chart-balance-step",
                "aria-label": u.label,
                disabled: u.disabled,
                onClick: u.onPress,
                children: /* @__PURE__ */ t(cr, { side: "right" })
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
                children: /* @__PURE__ */ t(cr, { side: "left" })
              }
            ) : null
          ] }) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-chart-balance-scale", children: [
          /* @__PURE__ */ c("svg", { className: "mds-chart-balance-art", viewBox: "0 0 220 126", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ t("path", { className: "mds-chart-balance-track", d: "M18 112a92 92 0 0 1 184 0" }),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--expense",
                d: "M18 112a92 92 0 0 1 184 0",
                style: hr(b.expense, r.color)
              }
            ),
            /* @__PURE__ */ t(
              "path",
              {
                className: "mds-chart-balance-arc mds-chart-balance-arc--income",
                d: "M202 112a92 92 0 0 0 -184 0",
                style: hr(b.income, a.color)
              }
            ),
            /* @__PURE__ */ t("rect", { className: "mds-chart-balance-half", x: "109", y: "0", width: "2", height: "6", rx: "1" })
          ] }),
          /* @__PURE__ */ t("div", { className: dr("mds-chart-balance-center", y && !l && "mds-chart-balance-center--empty"), "aria-live": "polite", children: y && !l ? /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: s }) : /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t("p", { className: "mds-chart-balance-word", children: l ? o : i.label }),
            /* @__PURE__ */ t(
              "p",
              {
                className: `mds-chart-kit-number mds-chart-balance-difference mds-chart-balance-difference--step-${l ? 1 : ur(i.text ?? "")}`,
                style: i.color && !l ? { color: i.color } : void 0,
                children: /* @__PURE__ */ t(
                  lr,
                  {
                    text: i.text ?? "",
                    unit: i.unit,
                    missing: !l && (w || i.text === null),
                    ...v
                  }
                )
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ c("dl", { className: "mds-chart-balance-sides", children: [
          N("income", a),
          N("expense", r)
        ] })
      ]
    }
  );
}
const im = "https://www.google.com/maps/search/?api=1&query=", sm = "https://www.google.com/maps/search/?api=1&query=";
function ea(e) {
  return typeof e == "string" ? { title: e } : e;
}
function At(e) {
  return e ? ea(e).title : "";
}
function om(e) {
  if (e.mapLocation) {
    const { lat: n, lng: a } = e.mapLocation;
    return `${sm}${n},${a}`;
  }
  return `${im}${encodeURIComponent(e.mapQuery || e.title)}`;
}
function lm({
  variant: e = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: o,
  className: l,
  id: m,
  style: h,
  ref: u,
  ...p
}) {
  const f = ea(n), g = a ? ea(a) : void 0;
  if (e === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: u,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--fullday", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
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
        ref: u,
        id: m,
        style: h,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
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
        style: h,
        className: ["mds-route-line", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...p,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: At(n) }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ t("span", { className: "mds-route-line-side", children: At(a) })
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: `${d("route.srFrom")} ${At(n)} ${d("route.srTo")} ${At(a)}` })
        ]
      }
    );
  const x = i === "problem", k = r === "carrying" || r === "delivered", w = r === "delivered", y = r === "before" ? "mds-route-line-dot--ring-draft" : x ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", b = d("common.comma"), v = [
    `${d("route.srFrom")} ${f.title}${f.address ? `${b} ${f.address}` : ""}`,
    g ? `${d("route.srTo")} ${g.title}${g.address ? `${b} ${g.address}` : ""}` : "",
    d(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(b), N = (A, M) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ t("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: A.title }),
    A.address ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-address mds-type-caption", children: A.address }) : null,
    A.contactLabel ? /* @__PURE__ */ t("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: A.contactLabel }) : null,
    A.contact && A.phone && A.name ? /* @__PURE__ */ t(H1, { value: A.phone, label: A.name, ...A.contact }) : null,
    s && (A.mapQuery || A.mapLocation) ? /* @__PURE__ */ t(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: om(A),
        target: "_blank",
        rel: "noopener noreferrer",
        children: d("route.openMaps", { area: A.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: m,
      style: h,
      className: ["mds-route-line", "mds-route-line--full", l].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...p,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: v }),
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
                  w ? "mds-route-line-dot--filled" : y
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-route-line-stops", children: [
            N(f, !1),
            g ? N(g, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const Lt = 96, dm = 0.5, Fn = /* @__PURE__ */ new Set();
function xf({
  label: e,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  statusAtEnd: s = !1,
  statusInline: o = !1,
  labelLines: l = 1,
  leading: m,
  meta: h,
  more: u,
  extraStatus: p,
  trailing: f,
  action: g,
  swipeAction: x,
  onPress: k,
  className: w,
  id: y,
  style: b,
  ref: v,
  ...N
}) {
  const { isPressed: A, pressProps: M } = te({ onPress: () => k?.(), disabled: !1 }), [H, S] = T(0), [P, C] = T(!1), V = B(() => C(!1));
  Q(() => {
    const F = () => C(!1);
    return V.current = F, Fn.add(F), () => {
      Fn.delete(F);
    };
  }, []);
  const E = B(null), j = B(null), R = B(!1), $ = (F) => {
    x && (E.current = F.clientX, j.current = F.clientY, R.current = !1);
  }, I = (F) => {
    if (E.current === null || j.current === null) return;
    const X = E.current - F.clientX, re = F.clientY - j.current;
    if (!R.current && Math.abs(X) > 8 && Math.abs(X) >= 1.5 * Math.abs(re)) {
      R.current = !0;
      try {
        F.currentTarget.setPointerCapture?.(F.pointerId);
      } catch {
      }
    }
    R.current && S(Math.max(0, Math.min(Lt, (P ? Lt : 0) + X)));
  }, K = (F) => {
    if (!R.current) {
      E.current = null;
      return;
    }
    R.current = !1, E.current = null;
    const X = H >= Lt * dm;
    if (X && !P)
      for (const re of Fn)
        re !== V.current && re();
    C(X), S(0);
  }, Z = [
    r ? d("order.attentionSr") : "",
    e,
    i?.label,
    a ? `${a.from} ${d("order.routeArrow")} ${a.to}` : "",
    n.map(mm).filter(Boolean).join(" · ")
  ].filter(Boolean).join(d("manage.arrowSr")), L = P ? Lt : H, W = g || u ? /* @__PURE__ */ c(
    "span",
    {
      className: "mds-order-row-action-wrap",
      onClick: (F) => F.stopPropagation(),
      onPointerDown: (F) => F.stopPropagation(),
      onPointerUp: (F) => F.stopPropagation(),
      onPointerCancel: (F) => F.stopPropagation(),
      children: [
        g ? /* @__PURE__ */ t(
          Se,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            size: "sm",
            className: "mds-order-row-action",
            "aria-label": d("manage.actionPair", { action: g.label, name: e }),
            onPress: g.onPress,
            children: g.label
          }
        ) : null,
        u ? (
          /* MARKET 2.1.9: the «⋯» options at the action line's END —
              the row is its 48 zone as the sm button's own note
              above (the same documented exemption). */
          /* @__PURE__ */ t(
            Se,
            {
              variant: "text",
              "data-ds-exempt": "",
              size: "sm",
              className: "mds-order-row-more",
              "aria-label": d("manage.morePair", { action: u.label, name: e }),
              onPress: u.onPress,
              children: /* @__PURE__ */ t(da, { size: 20 })
            }
          )
        ) : null
      ]
    }
  ) : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: v,
      id: y,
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
        l === 2 ? "mds-order-row--label-2" : "",
        A ? "mds-order-row--pressed" : "",
        w
      ].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      "data-ds-row": "",
      ...N,
      children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${L}px)` },
            onPointerDown: (F) => {
              $(F), M.onPointerDown(F);
            },
            onPointerMove: (F) => {
              I(F), M.onPointerMove(F);
            },
            onPointerUp: (F) => {
              K(), M.onPointerUp(F);
            },
            onPointerCancel: (F) => {
              K(), M.onPointerCancel(F);
            },
            children: [
              m ? /* @__PURE__ */ t("span", { className: "mds-order-row-leading", children: m }) : null,
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ t("span", { className: "mds-order-row-name mds-type-body-strong", children: e }),
                  s || o ? null : i ? /* @__PURE__ */ t(Me, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  s || o ? null : p ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ t("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ t(Me, { tone: p.tone, label: p.label, icon: p.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ t(lm, { variant: "compact", from: a.from, to: a.to }) : null,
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
                      o && i ? /* @__PURE__ */ t(Me, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                      o && p ? /* @__PURE__ */ t(Me, { tone: p.tone, label: p.label, icon: p.icon }) : null,
                      n.map((F, X) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                        X > 0 || o && (i || p) ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
                        cm(F)
                      ] }, X))
                    ]
                  }
                ),
                h && h.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                      except the §5 statusInline rows where it clamps at two
                      («حتى سطرين» — the CSS below). */
                  /* @__PURE__ */ t("span", { className: "mds-order-row-meta", children: h.map((F, X) => /* @__PURE__ */ t("span", { className: "mds-order-row-meta-line mds-type-caption", children: F }, X)) })
                ) : null,
                o ? W : null
              ] }),
              f ? (
                /* MICRO-ORDERS-CALENDAR أ6: the row's own end column — the
                 * host's stack (the tracker's day row: the time on the title's
                 * line, the status badge on the caption's line). The text
                 * column owns the row's line grid; this rides its end. */
                /* @__PURE__ */ t("span", { className: "mds-order-row-trailing", children: f })
              ) : null,
              s && (i || p) ? (
                /* هـ.4: شارة الحالة (ومعها الثانية) في نهاية الصف — بعد عمود
                   النص — فالعنوان يملك سطره والشارة تقرأ حكم الصف في آخره. */
                /* @__PURE__ */ c("span", { className: "mds-order-row-end", children: [
                  i ? /* @__PURE__ */ t(Me, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  p ? /* @__PURE__ */ t(Me, { tone: p.tone, label: p.label, icon: p.icon }) : null
                ] })
              ) : null,
              o ? null : W
            ]
          }
        ),
        x && (P || H > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${Lt}px` },
            "aria-label": d("manage.actionPair", { action: x.label, name: e }),
            tabIndex: -1,
            onClick: () => x.onPress(),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ t("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: x.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: ue({ text: Z }) })
      ]
    }
  );
}
function cm(e) {
  return typeof e == "string" ? ue({ text: e }) : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, size: "md" })
  ] });
}
function mm(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const yf = ["now", "tracker", "cancelled"];
function pr(e, n) {
  return e[`w${n}`] ?? "";
}
const um = {
  w1: d("rating.w1"),
  w2: d("rating.w2"),
  w3: d("rating.w3"),
  w4: d("rating.w4"),
  w5: d("rating.w5")
};
function wf({
  mode: e = "display",
  value: n = 0,
  onChange: a,
  labels: r = um,
  className: i,
  id: s,
  style: o,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: u } = te({ onPress: () => {
  }, disabled: !1 }), p = [1, 2, 3, 4, 5];
  if (e === "display")
    return /* @__PURE__ */ t(
      "div",
      {
        ref: l,
        id: s,
        style: o,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": d("rating.displayOf", { value: String(n) }),
        ...m,
        children: p.map((g) => /* @__PURE__ */ t(Un, { size: 14, weight: g <= n ? "fill" : "bold", "aria-hidden": "true" }, g))
      }
    );
  const f = n >= 1 && n <= 5 ? pr(r, n) : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: o,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": d("rating.groupName"),
      ...m,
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
              "aria-label": d("rating.starOf", { value: String(g), label: pr(r, g) }),
              ...u,
              onClick: () => a?.(g),
              children: /* @__PURE__ */ t(
                Un,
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
function Nf({
  name: e,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: o = !1,
  onFavorite: l,
  isSelf: m = !1,
  preview: h = !1,
  onPress: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const { isPressed: w, pressProps: y } = te({ onPress: () => u?.(), disabled: h }), [b, v] = T(
    n ? "loading" : "failed"
  ), N = /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", o ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": o,
      "aria-label": d("driver.favoriteOf", { name: e }),
      onClick: (A) => {
        A.stopPropagation(), l?.();
      },
      ...l ? {
        onPointerDown: (A) => A.stopPropagation(),
        onPointerUp: (A) => A.stopPropagation()
      } : {},
      children: /* @__PURE__ */ t($o, { size: 20, weight: o ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: f,
      style: g,
      className: [
        "mds-driver-card",
        w ? "mds-driver-card--pressed" : "",
        h ? "mds-driver-card--preview" : "",
        p
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...k,
      ...y,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? e : void 0, children: [
          n && b !== "failed" ? /* @__PURE__ */ t(
            "img",
            {
              src: n,
              alt: "",
              draggable: !1,
              className: "mds-driver-card-photo-img",
              onLoad: () => v("loaded"),
              onError: () => v("failed")
            }
          ) : a ? /* @__PURE__ */ t("span", { className: "mds-driver-card-photo-initial mds-type-title-section", "aria-hidden": "true", children: a }) : null,
          m ? /* @__PURE__ */ t("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ t(Me, { tone: "neutral", label: d("driver.self") }) }) : !h && (l || o) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            N
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ t("span", { className: "mds-driver-card-name mds-type-body-strong", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ t(Me, { tone: "info", label: d("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ t(Un, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ t("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ t(Me, { tone: "info", label: d("driver.fixedRoute"), icon: /* @__PURE__ */ t(Io, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ t("span", { className: "mds-driver-card-route-time mds-type-caption", children: ue({ text: `${s.day} ${s.time}` }) })
          ] }) : null
        ] })
      ]
    }
  );
}
function _n(e, n, a = !1) {
  const r = e.variant || "primary";
  return /* @__PURE__ */ t(
    Se,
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
function Af({
  status: e,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: o,
  deadline: l,
  density: m = "regular",
  saving: h = !1,
  loading: u = !1,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  return u ? /* @__PURE__ */ c(
    "section",
    {
      ref: x,
      id: f,
      style: g,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", p].filter(Boolean).join(" "),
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
      ref: x,
      id: f,
      style: g,
      role: "region",
      "aria-label": d("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", p].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ t("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ t(Me, { tone: e.tone, label: e.label, icon: e.icon }),
        /* @__PURE__ */ t("h3", { className: "mds-next-action-sentence mds-type-title-section", children: ue({ text: a }) }),
        r ? /* @__PURE__ */ t("p", { className: "mds-next-action-explanation mds-type-body", children: ue({ text: r }) }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          _n(s, m, h),
          o ? _n(o, m) : null
        ] }) : o ? /* @__PURE__ */ t("div", { className: "mds-next-action-buttons", children: _n(o, m) }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-next-action-deadline mds-type-caption", children: l }) : null
      ]
    }
  );
}
function Sf({ section: e }) {
  return /* @__PURE__ */ c(ga, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ t("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: e.sentence }),
    e.rows && e.rows.length ? /* @__PURE__ */ t(
      u0,
      {
        items: e.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    e.approve ? /* @__PURE__ */ t(
      Se,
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
function Pf({
  label: e,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...u
}) {
  const { isPressed: p, pressProps: f } = te({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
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
        p ? "mds-ledger-row--pressed" : "",
        o
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      "data-ds-row": "",
      ...u,
      ...f,
      children: [
        r !== void 0 ? /* @__PURE__ */ t(Ie, { value: r }) : null,
        r === void 0 && a.direction !== "none" && a.direction !== "loss" ? (
          /* القرار 85 §3: the circle at 28 — FILLED green (in), HOLLOW
             petrol (out), the composite terracotta (transfer) — never
             flipped, no EntityMark around it. */
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-circle", "aria-hidden": "true", children: a.direction === "in" ? /* @__PURE__ */ t(Ht, {}) : a.direction === "out" ? /* @__PURE__ */ t(Ct, {}) : /* @__PURE__ */ t(Zr, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ t("span", { className: "mds-ledger-row-title mds-type-body-strong mds-clamp-2", children: e }),
            i ? /* @__PURE__ */ t(Me, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ t("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, x) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            x > 0 ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: " · " }) : null,
            hm(g)
          ] }, x)) })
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
function hm(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money })
  ] });
}
const Mf = ["active", "cancelled", "reversal"];
function pm(e) {
  return e <= 0 ? d("manage.ageToday") : e === 1 ? d("manage.ageYesterday") : e === 2 ? d("manage.ageTwoDays") : e < 11 ? d("manage.ageDays", { days: String(e) }) : d("manage.ageDaysAcc", { days: String(e) });
}
function fm(e) {
  return e <= 0 ? d("manage.ageToday") : e === 1 ? d("manage.ageYesterday") : e === 2 ? d("manage.ageBeforeTwoDays") : e < 11 ? d("manage.ageBeforeDays", { days: String(e) }) : d("manage.ageBeforeDaysAcc", { days: String(e) });
}
function Hf({
  label: e,
  caption: n,
  amount: a,
  direction: r,
  ageDays: i,
  mode: s = "compact",
  layout: o = "row",
  mark: l,
  landed: m,
  onLandedEnd: h,
  onPress: u,
  className: p,
  id: f,
  style: g,
  ref: x,
  ...k
}) {
  const { isPressed: w, pressProps: y } = te({ onPress: () => u?.(), disabled: !1 }), { hidden: b } = Ee();
  return lt(m, h), o === "sentence" ? /* @__PURE__ */ t(
    "div",
    {
      ref: x,
      id: f,
      style: g,
      className: ["mds-balance-row", "mds-balance-row--sentence", w ? "mds-balance-row--pressed" : "", p].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...rt({ landed: m }),
      ...k,
      ...y,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        e,
        ": ",
        /* @__PURE__ */ t(ye, { value: a }),
        " ",
        i !== void 0 ? fm(i) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: x,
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
        p
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      "data-ds-row": "",
      ...rt({ landed: m }),
      ...k,
      ...y,
      children: [
        o === "row" && l !== void 0 ? /* @__PURE__ */ t(Ie, { value: l }) : null,
        o === "row" && l === void 0 && r !== void 0 ? (
          /* القرار 85 §3: the debt circle at 28 — FILLED green for «لك»,
             HOLLOW petrol for «عليك», never flipped, no EntityMark around
             it. */
          /* @__PURE__ */ t("span", { className: "mds-balance-row-circle", "aria-hidden": "true", children: r === "in" ? /* @__PURE__ */ t(Ht, {}) : /* @__PURE__ */ t(Ct, {}) })
        ) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-balance-row-name mds-type-body-strong mds-clamp-2", children: e }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            typeof n == "string" ? ue({ text: n }) : n,
            n && i !== void 0 ? " · " : "",
            i !== void 0 ? pm(i) : ""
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
const Cf = ["row", "sentence", "hidden"];
function Bf({
  title: e,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: o,
  onNavigate: l,
  children: m,
  state: h = "idle",
  className: u,
  id: p,
  style: f,
  ref: g,
  ...x
}) {
  const [k, w] = T(!1), y = s ?? k, b = B(null), { phase: v, clipStyle: N, holding: A } = Nn({
    open: y,
    containerRef: b,
    clipRadiusVar: "--mds-radius-lg"
  }), M = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [e, a.map(gm).join("")].filter(Boolean).join(d("manage.arrowSr")),
    onClick: () => {
      o?.(), w((H) => !H);
    }
  } : i === "navigate" ? {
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
      className: ["mds-insight-card-wrap", u].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...M,
      ...x,
      children: /* @__PURE__ */ c(
        De,
        {
          ref: b,
          "data-ds-expand": v,
          style: N,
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
                  children: /* @__PURE__ */ t(St, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ t("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ t(et, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ t("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ t("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ t(se, { variant: "body" }),
              /* @__PURE__ */ t(se, { variant: "caption" })
            ] }) : a.map((H, S) => /* @__PURE__ */ t("span", { children: fr(H) }, S)) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-insight-card-lines", children: r.map((H, S) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${H.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              H.tone === "waiting" && H.icon ? /* @__PURE__ */ t("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: H.icon }) : null,
              H.parts.map((P, C) => /* @__PURE__ */ t("span", { children: typeof P == "string" ? P : fr(P) }, C))
            ] }, S)) }) : null,
            i === "inline" && (y || A) ? /* @__PURE__ */ t("span", { className: "mds-insight-card-content", "data-ds-expand-content": "", children: m }) : null
          ]
        }
      )
    }
  );
}
function fr(e) {
  return typeof e == "string" ? e : /* @__PURE__ */ c(ee, { children: [
    e.label ? `${e.label} ` : "",
    /* @__PURE__ */ t(ye, { value: e.money, direction: e.direction })
  ] });
}
function gm(e) {
  return typeof e == "string" ? e : e.label ?? "";
}
const Tf = ["plain", "expandable", "loading"];
function Zf({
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
      children: /* @__PURE__ */ t(De, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "body" }),
        /* @__PURE__ */ t(se, { variant: "body" })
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
      children: /* @__PURE__ */ t("span", { className: "mds-statement-empty mds-type-body", children: d("manage.emptyPeriod") })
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
      children: e.map((l, m) => /* @__PURE__ */ t("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ c(De, { children: [
        l.title ? /* @__PURE__ */ t("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((h, u) => /* @__PURE__ */ t(bm, { row: h }, u))
      ] }) }, m))
    }
  );
}
function bm({ row: e }) {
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
              n ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("manage.srTotal") }) : null,
              e.label
            ]
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: e.amount?.unknown ? /* @__PURE__ */ t("span", { className: "mds-statement-unknown mds-type-caption", children: d("manage.unknownBalance") }) : /* @__PURE__ */ t(ye, { value: e.amount?.value ?? 0, direction: e.amount?.direction }) })
      ]
    }
  );
}
const jf = ["income", "loading", "empty"];
function km(e) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const n = e.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((o) => !o.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = e.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), e.preventDefault();
}
function vm({ item: e, onPress: n }) {
  const { pressProps: a } = te({ disabled: e.disabled });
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
function ta({
  item: e,
  onPress: n,
  more: a,
  moreHref: r,
  categorized: i
}) {
  const { pressProps: s } = te({ disabled: e.disabled }), o = a ? r ? d("qa.all_categories_count", { count: a.count }) : d("qa.all_operations_count", { label: d("qa.all_operations"), count: a.count }) : e.fullLabel ?? e.label, l = [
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
      className: l,
      "aria-label": o,
      children: m
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": o,
      disabled: e.disabled,
      ...s,
      onClick: e.disabled ? void 0 : () => n?.(e.value),
      children: m
    }
  );
}
function xm(e) {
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
function ym(e) {
  const { container: n, perRow: a, nTiles: r, gap: i, padInline: s, touchMin: o, widestLabel: l } = e;
  if (r <= 2) return !1;
  const m = (n - (a - 1) * i) / a;
  if (m < o) return !0;
  const h = m - 2 * s;
  return l > 2 * h;
}
function wm({
  items: e,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: o,
  className: l,
  id: m,
  style: h,
  ref: u
}) {
  const p = e.findIndex((C) => C.featured), f = p >= 0 ? [
    e[p],
    ...e.filter((C, V) => V !== p).map((C) => ({ ...C, featured: !1 }))
  ] : e, g = i === 2 ? 8 : a, x = f.length > g, k = x ? g - 1 : f.length, w = x ? f.slice(0, k) : f, [y, b] = T(!1), v = r ?? d("qa.more"), N = B(null), A = x ? w.length + 1 : w.length, M = i === 2 ? Math.max(1, Math.ceil(A / 2)) : A, [H, S] = T(!1);
  Be(() => {
    const C = N.current;
    if (!C || typeof ResizeObserver > "u") return;
    const V = 8, E = () => {
      const $ = C.querySelector(".mds-quick-actions-grid-track"), I = C.querySelector(".mds-quick-actions-tile-label"), K = C.querySelector(".mds-quick-actions-tile");
      if (!$) return;
      const Z = $.parentElement?.clientWidth ?? $.clientWidth, L = (F) => (Z - (F - 1) * V) / F;
      let W;
      if (A <= 2)
        W = !1;
      else if (i === 2) {
        const F = getComputedStyle($), X = K ? getComputedStyle(K) : null, re = parseFloat(F.columnGap) || V, he = parseFloat(F.getPropertyValue("--mds-size-touch-min")) || 48, ce = X && parseFloat(X.paddingInlineStart) || 4;
        W = ym({
          container: Z,
          perRow: M,
          nTiles: A,
          gap: re,
          padInline: ce,
          touchMin: he,
          widestLabel: xm(C)
        });
      } else {
        const X = 4.5 * parseFloat(getComputedStyle(I ?? $).fontSize);
        W = L(A) < X;
      }
      S(W);
    }, j = new ResizeObserver(E);
    j.observe(C);
    const R = C.querySelector(".mds-quick-actions-grid-track");
    return R && j.observe(R), window.addEventListener("resize", E), E(), () => {
      j.disconnect(), window.removeEventListener("resize", E);
    };
  }, [w.length, x, i, M, A]);
  const P = H ? 2 : i === 2 ? M : w.length + (x ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (C) => {
        N.current = C, typeof u == "function" ? u(C) : u && typeof u == "object" && (u.current = C);
      },
      id: m,
      style: h,
      className: [
        "mds-quick-actions-grid",
        i === 2 ? "mds-quick-actions-grid--rows-2" : "",
        l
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
              w.map((C) => /* @__PURE__ */ t(ta, { item: C, onPress: o, categorized: i === 2 }, C.value)),
              x ? /* @__PURE__ */ t(
                ta,
                {
                  item: { value: "__more", label: v, icon: null },
                  more: { count: f.length, label: v },
                  moreHref: s,
                  categorized: i === 2,
                  onPress: () => b(!0)
                }
              ) : null
            ]
          }
        ),
        y && !s ? /* @__PURE__ */ t(Ze, { label: d("qa.all_operations"), size: "auto", onDismiss: () => b(!1), children: /* @__PURE__ */ t(Sm, { items: f, layout: "list", label: n, onPress: o }) }) : null
      ]
    }
  );
}
function Nm({
  items: e,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o
}) {
  const l = e.findIndex((h) => h.featured), m = l >= 0 ? [
    e[l],
    ...e.filter((h, u) => u !== l).map((h) => ({ ...h, featured: !1 }))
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
          onFocusCapture: (h) => {
            const u = h.target;
            u instanceof HTMLElement && typeof u.scrollIntoView == "function" && u.scrollIntoView({ inline: "nearest", block: "nearest" });
          },
          children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-drawer-track", role: "list", "aria-label": n, children: m.map((h) => /* @__PURE__ */ t("li", { role: "listitem", children: /* @__PURE__ */ t(ta, { item: h, onPress: a }) }, h.value)) })
        }
      )
    }
  );
}
function Am({ item: e, onPress: n }) {
  const { pressProps: a } = te({ disabled: e.disabled });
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
function Sm({
  items: e,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: o,
  onPress: l,
  className: m,
  id: h,
  style: u,
  ref: p
}) {
  const f = B(null);
  if (!e || e.length === 0)
    return null;
  const g = a ?? d("s.quick_actions");
  return n === "drawer" ? /* @__PURE__ */ t(
    Nm,
    {
      items: e,
      groupName: g,
      onPress: l,
      className: m,
      id: h,
      style: u,
      ref: p
    }
  ) : n === "grid" ? /* @__PURE__ */ t(
    wm,
    {
      items: e,
      groupName: g,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: o,
      onPress: l,
      className: m,
      id: h,
      style: u,
      ref: p
    }
  ) : n === "list" ? /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      id: h,
      style: u,
      className: ["mds-quick-actions-list", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(De, { label: g, children: /* @__PURE__ */ t("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": g, children: e.map((x) => /* @__PURE__ */ t(Am, { item: x, onPress: l }, x.value)) }) })
    }
  ) : /* @__PURE__ */ t(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: p,
      id: h,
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
          onKeyDown: km,
          children: /* @__PURE__ */ t("div", { className: "mds-quick-actions-chips", children: e.map((x) => /* @__PURE__ */ t(vm, { item: x, onPress: l }, x.value)) })
        }
      )
    }
  );
}
function Pm({
  item: e,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = te({ disabled: a });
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
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ t(Fe, { size: 14, weight: "bold" }) }),
        e.icon ? /* @__PURE__ */ t("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: e.icon }) : null,
        /* @__PURE__ */ t("span", { className: "mds-choice-cell-label", children: e.label })
      ]
    }
  );
}
function Lf({
  label: e,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: o,
  id: l,
  style: m,
  ref: h
}) {
  const u = B(null), p = (f) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(f.key)) return;
    const x = Array.from(
      (u.current ?? f.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((b) => !b.disabled);
    if (x.length === 0) return;
    const k = x.indexOf(document.activeElement), w = f.key === "ArrowLeft" || f.key === "ArrowDown" ? 1 : -1;
    x[(k + w + x.length) % x.length]?.focus(), f.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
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
            onKeyDown: p,
            children: /* @__PURE__ */ t("div", { className: "mds-choice-grid-cells", children: n.map((f) => /* @__PURE__ */ t(
              Pm,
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
          /* @__PURE__ */ t(mt, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function Mm(e) {
  return e.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function oi(e, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (/[\u064B-\u0650\u0670]/.test(o)) continue;
    const l = o.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of l)
      r += m, a.push(s);
  }
  const i = r.indexOf(Mm(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function Hm({
  suggestion: e,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = oi(e.value, n);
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
      onMouseDown: (l) => l.preventDefault(),
      onMouseEnter: i,
      onClick: r,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-name-field-row-value mds-type-body", children: o }),
        e.caption ? /* @__PURE__ */ t("span", { className: "mds-name-field-row-caption", children: e.caption }) : null
      ]
    }
  );
}
const Cm = 5;
function $f({
  label: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: o,
  className: l,
  id: m,
  style: h,
  ref: u
}) {
  const p = it(), f = B(null), [g, x] = T(!1), [k, w] = T(0), [y, b] = T(!1), v = g && !i && !r && !y, A = (n ? s.filter((P) => oi(P.value, n) >= 0) : s).slice(0, Cm), M = v && A.length > 0, H = (P) => {
    a(P.value), o?.(P.value), b(!0), f.current?.focus();
  }, S = (P) => {
    M && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (w((C) => (C + 1) % A.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (w((C) => (C - 1 + A.length) % A.length), P.preventDefault()) : P.key === "Enter" && (H(A[k] ?? A[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: u,
      id: m,
      style: h,
      className: [
        "mds-name-field",
        i ? "mds-name-field--error" : "",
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
            "aria-expanded": M,
            "aria-controls": M ? p : void 0,
            "aria-autocomplete": "list",
            "aria-label": e,
            "aria-invalid": i ? !0 : void 0,
            onChange: (P) => {
              a(P.target.value), w(0), b(!1);
            },
            onFocus: () => x(!0),
            onBlur: () => x(!1),
            onKeyDown: S
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ t(mt, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        M ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: p, role: "listbox", "aria-label": e, children: [
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: d("sr.suggestions", { n: A.length }) }),
          A.map((P, C) => /* @__PURE__ */ t(
            Hm,
            {
              suggestion: P,
              query: n,
              active: C === k,
              onPick: () => H(P),
              onHover: () => w(C)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function gr(e) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), o = Number.parseInt(r, 10), l = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(o) || !Number.isFinite(l)))
    return { year: s, month: o, day: l };
}
function Vf({
  value: e,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: o,
  id: l,
  style: m,
  ref: h
}) {
  const [u, p] = T(!1), f = B(null), { phase: g, clipStyle: x, holding: k } = Nn({ open: u, containerRef: f }), w = (S) => {
    f.current = S, typeof h == "function" ? h(S) : h && (h.current = S);
  };
  if (r)
    return null;
  const y = e === n, b = gr(e), v = y ? d("t.date_today") : d("t.date_value", { date: b ? Le(b) : e }), N = b ? Le(b) : e, A = (() => {
    const S = gr(n);
    return S ? Le(S) : n;
  })(), M = b ? d(`sr.month.${b.month}`) : "", H = b ? `${b.day} ${M} ${b.year}` : e;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: w,
      id: l,
      style: { ...m, ...x },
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
            "aria-label": [v, H].filter(Boolean).join(d("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && p((S) => !S),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_t, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ t("span", { className: "mds-date-line-text", children: ue({ text: v }) }),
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
          /* @__PURE__ */ t(mt, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        u || k ? /* @__PURE__ */ t("div", { className: "mds-date-line-grid", "data-ds-expand-content": "", children: /* @__PURE__ */ t(
          qr,
          {
            mode: "single",
            month: b ? `${String(b.month).padStart(2, "0")}/${b.year}` : `${e.slice(5, 7)}/${e.slice(0, 4)}`,
            value: N,
            max: A,
            onChange: (S) => {
              typeof S == "string" && (a?.(S), p(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function sn(e) {
  e.stopPropagation();
}
function Rf({
  label: e,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: o = !1,
  onLockedPress: l,
  error: m,
  className: h,
  id: u,
  style: p,
  ref: f
}) {
  const { pressProps: g } = te({
    disabled: o ? !l : !s,
    onPress: o ? l : s
  }), x = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      "data-ds-row": "",
      ref: f,
      id: u,
      style: p,
      className: [
        "mds-line-item-row",
        o ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...g, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ t("span", { className: "mds-line-item-row-label", children: e }),
            !o && s ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-edit", onPointerDown: sn, onClick: sn, children: /* @__PURE__ */ t(
              Ce,
              {
                label: [d("manage.aEdit"), e].filter(Boolean).join(d("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ t(hs, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            o ? /* @__PURE__ */ t("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [e, `${d("lineItem.quantity")} ${x}`, d("sr.read_only")].filter(Boolean).join(d("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: sn, onClick: sn, children: [
              /* @__PURE__ */ t(
                Ir,
                {
                  label: d("lineItem.quantity"),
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
          /* @__PURE__ */ t(mt, { size: 16, weight: "bold" }),
          /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function Ef({
  label: e,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: o,
  onReopen: l,
  saveState: m = "idle",
  className: h,
  id: u,
  style: p,
  ref: f
}) {
  const { pressProps: g } = te({}), x = i !== null, k = m === "sending", w = B(null), { phase: y, clipStyle: b, holding: v } = Nn({
    open: !x,
    containerRef: w,
    clipRadiusVar: "--mds-radius-lg"
  }), N = !x || v;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: u,
      style: p,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: w,
          "data-ds-expand": y,
          style: b,
          className: "mds-surface mds-review-card-surface",
          role: "group",
          "aria-label": e,
          children: x && !v ? /* @__PURE__ */ c(
            "div",
            {
              className: [
                "mds-review-card-collapsed",
                l ? "mds-review-card-collapsed--pressable" : ""
              ].join(" "),
              role: l ? "button" : void 0,
              "aria-label": [e, s].filter(Boolean).join(d("sr.listSeparator")),
              "aria-disabled": !l || void 0,
              ...l ? g : {},
              onClick: l,
              children: [
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-label", children: e }),
                /* @__PURE__ */ t("span", { className: "mds-review-card-collapsed-result", children: s }),
                /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [e, s].filter(Boolean).join(d("sr.listSeparator")) })
              ]
            }
          ) : N ? /* @__PURE__ */ c(ee, { children: [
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
              const M = k && A.value === i;
              return /* @__PURE__ */ t(
                Se,
                {
                  "data-ds-check": "review-card",
                  variant: "secondary",
                  size: "sm",
                  "data-ds-exempt": "",
                  className: "mds-review-card-button",
                  loading: M || void 0,
                  disabled: k || void 0,
                  onPress: k ? void 0 : () => o?.(A.value),
                  children: A.label
                },
                A.value
              );
            }) }),
            m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", "data-ds-expand-content": "", children: [
              /* @__PURE__ */ t(mt, { size: 16, weight: "bold" }),
              /* @__PURE__ */ t("span", { className: "mds-type-caption-strong", children: d("manage.failedSave") })
            ] }) : null
          ] }) : null
        }
      )
    }
  );
}
const Bm = Ae.presence["enter-delay"] + Ae.presence.enter, Tm = Ae.presence.leave;
function If(e, n) {
  const [a, r] = T(null), [i, s] = T(/* @__PURE__ */ new Map()), o = qe(() => e.map((N) => N.id), [e]);
  if (!(a !== null && a.ids.length === o.length && a.ids.every((N, A) => N === o[A]))) {
    const N = a?.index ?? /* @__PURE__ */ new Map(), A = a ? o.filter((S) => !a.ids.includes(S)) : [], M = a ? a.ids.filter((S) => !o.includes(S)) : [], H = new Map(i);
    for (const S of A)
      H.set(S, { state: "entering", index: o.indexOf(S) });
    for (const S of M)
      H.set(S, {
        state: "leaving",
        index: N.get(S) ?? 0,
        item: a?.items.get(S)
      });
    s(H), r({
      ids: [...o],
      items: new Map(e.map((S) => [S.id, S])),
      index: new Map(o.map((S, P) => [S, P]))
    });
  }
  const m = B(n?.onLeaveEnd), h = B(i);
  Q(() => {
    m.current = n?.onLeaveEnd, h.current = i;
  });
  const u = B(/* @__PURE__ */ new Set()), p = me((N) => {
    if (u.current.has(N)) return;
    u.current.add(N);
    const A = h.current.get(N)?.index ?? 0;
    m.current?.(N, A);
  }, []), f = me(
    (N) => {
      const A = h.current.get(N)?.state === "leaving";
      s((M) => {
        const H = M.get(N);
        if (!H) return M;
        const S = new Map(M);
        return H.state === "leaving" ? S.delete(N) : S.set(N, { ...H, state: "present" }), S;
      }), A && p(N);
    },
    [p]
  ), g = qe(() => [...i].filter(([, N]) => N.state === "leaving").map(([N]) => N), [i]), x = qe(() => [...i].filter(([, N]) => N.state === "entering").map(([N]) => N), [i]), k = `${g.join(",")}|${x.join(",")}`;
  Q(() => {
    if (!g.length && !x.length) return;
    const N = window.setTimeout(() => {
      const A = g.filter((M) => !u.current.has(M));
      s((M) => {
        const H = new Map(M);
        return g.forEach((S) => H.delete(S)), x.forEach((S) => {
          const P = H.get(S);
          P && P.state === "entering" && H.set(S, { ...P, state: "present" });
        }), H;
      }), A.forEach((M) => p(M));
    }, Math.max(Tm, Bm) + 60);
    return () => window.clearTimeout(N);
  }, [k]);
  const w = qe(() => {
    const N = /* @__PURE__ */ new Map();
    for (const [S, P] of i)
      P.state === "leaving" && !o.includes(S) && P.item !== void 0 && N.set(S, P.item);
    const A = [];
    e.forEach((S, P) => A.push({ id: S.id, item: S, pos: P, leaving: !1 })), N.forEach((S, P) => A.push({ id: P, item: S, pos: i.get(P)?.index ?? 0, leaving: !0 })), A.sort((S, P) => S.pos - P.pos || (S.leaving ? -1 : 1) - (P.leaving ? -1 : 1));
    const M = [], H = /* @__PURE__ */ new Set();
    for (const S of A)
      H.has(S.id) || S.leaving && o.includes(S.id) || (M.push(S.item), H.add(S.id));
    return M;
  }, [e, i, o]), y = me(
    (N) => {
      const A = i.get(N);
      return A && (A.state === "entering" || A.state === "leaving") ? A.state : o.includes(N) ? "present" : void 0;
    },
    [i, o]
  ), b = g.length, v = x.length;
  return { held: w, presenceOf: y, onPresenceEnd: f, leavingCount: b, enteringCount: v };
}
const Zm = 1e3;
function Df(e) {
  const n = B(null), a = B({
    pairs: /* @__PURE__ */ new Map(),
    lastDown: null,
    armed: !1
  });
  return Q(() => {
    if (!e) return;
    const r = n.current;
    if (!r) return;
    const { pairs: i } = a.current, s = (m) => {
      a.current.armed = !0, i.set(m.pointerId, m.target), i.size > 32 && i.clear(), a.current.lastDown = { el: m.target, at: performance.now() };
    }, o = () => {
      a.current.armed = !0;
    }, l = (m) => {
      if (!a.current.armed) return;
      const h = m.pointerId;
      if (h !== void 0) {
        const u = i.get(h) ?? null;
        if (u && r.contains(u)) return;
      } else {
        const { lastDown: u } = a.current;
        if (u && performance.now() - u.at < Zm && u.el && r.contains(u.el))
          return;
      }
      m.preventDefault(), m.stopPropagation();
    };
    return r.addEventListener("pointerdown", s, !0), r.addEventListener("mousedown", o, !0), r.addEventListener("click", l, !0), () => {
      r.removeEventListener("pointerdown", s, !0), r.removeEventListener("mousedown", o, !0), r.removeEventListener("click", l, !0);
    };
  }, [e]), n;
}
function jm({ distanceLeft: e, distanceFull: n, velocityPxMs: a, baseMs: r }) {
  const i = Math.abs(a), { "release-min": s, "release-max": o, "velocity-floor": l, "release-slope": m } = Ae.gesture;
  if (i >= l && e > 0) {
    const u = Math.round(m * e / i);
    return Math.min(o, Math.max(s, u));
  }
  if (n <= 0) return Math.max(s, Math.round(r));
  const h = Math.round(r * Math.min(1, Math.max(0, e / n)));
  return Math.max(s, h);
}
const Qe = 96, On = () => typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), na = Ae.gesture["overdrag-max"], br = Qe + na;
function Ff({ onAction: e, openId: n, setOpenId: a, id: r, disabled: i = !1 }) {
  const [s, o] = T(0), [l, m] = T(!1), [h, u] = T(null), p = B(null), f = B("none"), g = B(null), x = B(0), k = n === r, w = l ? s : k ? Qe : 0, y = me((P) => {
    const C = Math.abs(P - w), V = Math.max(x.current, Ae.gesture["velocity-floor"]), E = jm({
      distanceLeft: Math.max(C, 1),
      distanceFull: br,
      velocityPxMs: V,
      baseMs: Ae.duration.sm
    });
    u({ to: P, dur: E }), o(P), window.setTimeout(() => {
      u(null), a(P >= Qe ? r : null);
    }, Math.max(E, 60) + 20);
  }, [w, a, r]), b = me((P) => {
    if (i) return;
    const C = P.currentTarget.getBoundingClientRect(), V = C.width > 0 && P.clientX <= C.right && P.clientX >= C.left, E = C.right - P.clientX;
    if (!k && V && E <= Ae.gesture["back-edge"]) return;
    const j = On();
    p.current = { x: P.clientX, y: P.clientY, t: j }, f.current = "none", x.current = 0, g.current = { x: P.clientX, t: j };
  }, [i, k]), v = me((P) => {
    const C = p.current;
    if (!C || i) return;
    const V = P.clientX - C.x, E = P.clientY - C.y;
    if (f.current === "none") {
      if ((Math.abs(V) >= Ae.swipe.slop || Math.abs(E) >= Ae.swipe.slop) && (f.current = Math.abs(V) >= Ae.swipe["axis-ratio"] * Math.abs(E) ? "horizontal" : "vertical", f.current === "horizontal")) {
        m(!0);
        try {
          P.currentTarget.setPointerCapture(P.pointerId);
        } catch {
        }
      }
      if (f.current !== "horizontal") return;
    }
    if (f.current !== "horizontal") return;
    if (g.current) {
      const I = Math.max(On() - g.current.t, 1);
      x.current = Math.abs(P.clientX - g.current.x) / I;
    }
    g.current = { x: P.clientX, t: On() };
    const j = Math.max(0, Math.min(V, Qe)), R = V > Qe ? Math.min((V - Qe) * Ae.gesture["overdrag-factor"], na) : 0, $ = V < 0 ? Math.max(V * Ae.gesture["overdrag-factor"], -na) : 0;
    o(Math.max(0, Math.min(j + R + $ + (k ? Qe - V * 0 : 0), br)));
  }, [i, k]), N = me(() => {
    const P = p.current;
    if (p.current = null, !P || f.current !== "horizontal") {
      m(!1), o(k ? Qe : 0);
      return;
    }
    m(!1);
    const C = s >= Qe * Ae.swipe["open-ratio"] || x.current >= Ae.swipe.velocity;
    y(C ? Qe : 0);
  }, [s, k, y]), A = me(() => N(), [N]), M = me(() => {
    p.current = null, m(!1), o(k ? Qe : 0);
  }, [k]), H = me(() => {
    a(null), e();
  }, [e, a]), S = me(
    (P) => {
      if (k) {
        y(0);
        return;
      }
      P();
    },
    [k, y]
  );
  return {
    translateX: w,
    actionOpacity: Math.min(Math.max(w / Qe, 0), 1),
    open: k,
    dragging: l,
    onPointerDown: b,
    onPointerMove: v,
    onPointerUp: A,
    onPointerCancel: M,
    actionPress: H,
    rowPress: S,
    settle: h
  };
}
function _f(e) {
  if (e)
    return { transition: `transform ${e.dur}ms var(--ds-motion-ease-micro, ease)` };
}
export {
  st as ActionBar,
  l2 as ActionBarStates,
  q2 as ActivityLog,
  z2 as ActivityLogStates,
  Wu as AddIcon,
  u8 as AgendaList,
  h8 as AgendaListStates,
  Vr as AmountField,
  Qh as AmountFieldStates,
  Rr as AmountKeypad,
  Jh as AmountKeypadStates,
  It as AmountVisibilityProvider,
  Aa as AmountVisibilityToggle,
  Oh as AmountVisibilityToggleStates,
  Oi as AmountsHiddenIcon,
  Fi as AmountsShownIcon,
  yu as AppointmentIcon,
  fu as ArrowDownLeftIcon,
  gu as ArrowUpRightIcon,
  _1 as AskAboutThis,
  tf as AskAboutThisStates,
  U8 as AskAnswer,
  G8 as AskAnswerStates,
  Pp as AskButton,
  Mp as AskButtonStates,
  Y8 as AskComputedResult,
  X8 as AskComputedResultStates,
  I1 as AskContextChip,
  F8 as AskContextChipStates,
  nf as AskDraftCard,
  af as AskDraftCardStates,
  J8 as AskLimit,
  ef as AskLimitStates,
  K8 as AskNavResult,
  Q8 as AskNavResultStates,
  O8 as AskPanel,
  q8 as AskPanelStates,
  rf as AskReplies,
  sf as AskRepliesStates,
  Ft as AskSymbolIcon,
  D1 as AskThinking,
  _8 as AskThinkingStates,
  z8 as AskUserMessage,
  W8 as AskUserMessageStates,
  Gu as AvailabilityIcon,
  St as BackIcon,
  Js as BackspaceIcon,
  Hf as BalanceRow,
  Cf as BalanceRowStates,
  sl as BecomesIcon,
  I2 as BeforeAfter,
  D2 as BeforeAfterStates,
  Se as Button,
  a2 as ButtonStates,
  _t as CalendarIcon,
  Ch as CalendarPlusIcon,
  ca as CameraIcon,
  Vh as CarIcon,
  lu as CatAdsIcon,
  cu as CatEquipmentIcon,
  iu as CatGasIcon,
  au as CatMaterialsIcon,
  mu as CatOtherIcon,
  su as CatRentIcon,
  du as CatToolsIcon,
  ou as CatTransportIcon,
  ru as CatUtilitiesIcon,
  xh as CategoryBusinessIcon,
  dh as CategoryCleaningIcon,
  oh as CategoryConstructionIcon,
  vh as CategoryContractingIcon,
  ch as CategoryCosmeticsIcon,
  ah as CategoryFoodIcon,
  hh as CategoryIndustrialIcon,
  bh as CategoryMaintenanceIcon,
  yh as CategoryOtherIcon,
  nh as CategoryPackagingIcon,
  lh as CategoryPrintingIcon,
  rh as CategoryProduceIcon,
  uh as CategoryRestaurantIcon,
  fh as CategorySalonIcon,
  ph as CategoryStoreIcon,
  gh as CategoryTechIcon,
  ih as CategoryTextilesIcon,
  mh as CategoryToolsIcon,
  kh as CategoryTransportIcon,
  sh as CategoryWoodIcon,
  vf as ChartBalance,
  df as ChartBars,
  cf as ChartBarsStates,
  of as ChartCard,
  lf as ChartCardStates,
  bf as ChartCompare,
  kf as ChartCompareStates,
  wo as ChartIcon,
  hf as ChartLine,
  pf as ChartLineStates,
  mf as ChartRanked,
  uf as ChartRankedStates,
  ff as ChartStacked,
  gf as ChartStackedStates,
  qh as Checkbox,
  zh as CheckboxStates,
  Lf as ChoiceGrid,
  ft as ClearIcon,
  yn as ClockIcon,
  Mt as CloseIcon,
  Pn as ConfirmSheet,
  M2 as ConfirmSheetStates,
  H1 as ContactBar,
  k8 as ContactBarStates,
  Vp as ContextBar,
  Rp as ContextBarStates,
  ya as CopyIcon,
  xn as DangerIcon,
  F2 as DataTable,
  _2 as DataTableStates,
  Vf as DateLine,
  m2 as DatePicker,
  u2 as DatePickerStates,
  h2 as DateQuickChips,
  p2 as DateQuickChipsStates,
  c8 as DayTimeline,
  m8 as DayTimelineStates,
  n8 as DebtCard,
  a8 as DebtCardStates,
  qs as DebtIcon,
  r8 as DebtSummary,
  i8 as DebtSummaryStates,
  $8 as DecisionCard,
  V8 as DecisionCardStates,
  Yu as DeliveryIcon,
  pu as DeltaDownIcon,
  hu as DeltaUpIcon,
  Fm as DensityProvider,
  g0 as Disclosure,
  O2 as DisclosureStates,
  Ps as DraftIcon,
  R8 as DriverApprovalCard,
  E8 as DriverApprovalCardStates,
  v8 as DriverApprovalStatus,
  x8 as DriverApprovalStatusStates,
  Nf as DriverCard,
  Iu as DriverIcon,
  b2 as DurationPicker,
  k2 as DurationPickerStates,
  hs as EditIcon,
  fa as EmptyState,
  v2 as EmptyStateStates,
  js as EntityApprovedIcon,
  Ie as EntityMark,
  x2 as EntityMarkStates,
  $s as EntityPendingIcon,
  A0 as ErrorState,
  X2 as ErrorStatesStates,
  ot as ExpandIcon,
  $o as FavoriteIcon,
  mt as FieldErrorIcon,
  Cu as FileIcon,
  ei as FilterChips,
  hp as FilterChipsStates,
  al as FiltersIcon,
  et as ForwardIcon,
  Is as FundBankIcon,
  Jp as FundCard,
  e8 as FundCardStates,
  Cr as FundCashIcon,
  S2 as FundPicker,
  P2 as FundPickerStates,
  Fs as FundWalletIcon,
  N8 as Gallery,
  A8 as GalleryStates,
  Jr as GoogleSignInSlot,
  ep as GoogleSignInSlotStates,
  ip as GuestShell,
  sp as GuestShellStates,
  jh as HandArrowDownIcon,
  Lh as HandArrowUpIcon,
  $u as HelpIcon,
  bp as HeroSurface,
  kp as HeroSurfaceStates,
  ma as HistoryIcon,
  Ce as IconButton,
  n2 as IconButtonStates,
  Rh as IdCardIcon,
  Hr as InfoIcon,
  Qr as InlineBanner,
  Y2 as InlineBannerStates,
  Bf as InsightCard,
  Tf as InsightCardStates,
  Hh as InsightsIcon,
  Qu as InstallIcon,
  ue as IsolatedText,
  vu as JobFailedIcon,
  Eh as KeyIcon,
  u0 as KeyValueList,
  E2 as KeyValueListStates,
  bd as KeyboardIcon,
  yi as LONG_PRESS_MS,
  _m as LayersProvider,
  Pf as LedgerRow,
  Mf as LedgerRowStates,
  Rf as LineItemRow,
  Co as LinkIcon,
  U2 as LinkedObjects,
  G2 as LinkedObjectsStates,
  y8 as ListingCard,
  w8 as ListingCardStates,
  Fl as ListingDraftIcon,
  Jl as ListingHiddenIcon,
  Ol as ListingInReviewIcon,
  Kl as ListingNeedsAvailabilityIcon,
  zl as ListingNeedsEditsIcon,
  ad as ListingPausedAdminIcon,
  td as ListingPausedIcon,
  Yl as ListingPublishedIcon,
  Ul as ListingRejectedIcon,
  T8 as ListingStatusBadge,
  Z8 as ListingStatusBadgeStates,
  Fu as ListingsIcon,
  tp as LockedDetails,
  np as LockedDetailsStates,
  mn as LockedIcon,
  eh as MadeInJordanIcon,
  Mu as MapPinIcon,
  Eu as MenuIcon,
  W0 as Metric,
  wp as MetricSmall,
  Np as MetricSmallStates,
  yp as MetricStates,
  Br as MicIcon,
  Uu as MinOrderIcon,
  no as MinusIcon,
  ye as Money,
  Zr as MoneyBetweenIcon,
  Ht as MoneyInIcon,
  Ct as MoneyOutIcon,
  Du as MoneyReviewIcon,
  _h as MoneyStates,
  qr as MonthGrid,
  s2 as MonthGridStates,
  Wr as MonthSheet,
  da as MoreIcon,
  Su as MovementInIcon,
  Pu as MovementOutIcon,
  Yp as MovementRow,
  Xp as MovementRowStates,
  e2 as MovementTypeControl,
  t2 as MovementTypeControlStates,
  $f as NameField,
  Km as NavDeliveryIcon,
  Ym as NavFinanceIcon,
  Qm as NavMarketIcon,
  Xm as NavOrdersIcon,
  Gm as NavTodayIcon,
  Af as NextActionCard,
  To as NoteIcon,
  Tp as NotificationBanner,
  ap as NotificationCenter,
  rp as NotificationCenterStates,
  i1 as NotificationRow,
  Bp as NotificationsBell,
  Hp as NotificationsButton,
  Cp as NotificationsButtonStates,
  Ii as NotificationsIcon,
  Zp as NotificationsPage,
  vp as ObjectCard,
  xp as ObjectCardStates,
  ct as ObjectRow,
  y2 as ObjectRowStates,
  Q2 as ObjectSheet,
  J2 as ObjectSheetStates,
  Mr as OfflineIcon,
  eu as OpCollectPayIcon,
  tu as OpExpenseIcon,
  nu as OpOwnerIcon,
  Jm as OpSaleIcon,
  $h as OpenOutIcon,
  s8 as OrderCard,
  o8 as OrderCardStates,
  xu as OrderIcon,
  xf as OrderRow,
  yf as OrderRowStates,
  Bm as PRESENCE_ENTER_TOTAL,
  Tm as PRESENCE_LEAVE_MS,
  Fp as PageHeader,
  _p as PageHeaderStates,
  jp as PageSearch,
  N2 as PartyPicker,
  A2 as PartyPickerStates,
  Tu as PauseIcon,
  Zh as PaymentDatesIcon,
  Ku as PaymentIcon,
  x1 as PaymentProgress,
  t8 as PaymentProgressStates,
  uc as PeriodSwitcher,
  c2 as PeriodSwitcherStates,
  S0 as PermissionNotice,
  K2 as PermissionNoticeStates,
  fo as PhoneIcon,
  up as PhotoCrop,
  C2 as PhotoUploader,
  B2 as PhotoUploaderStates,
  un as PlusIcon,
  V2 as PriceTierBuilder,
  R2 as PriceTierBuilderStates,
  wu as PriceTierIcon,
  S8 as PriceTierTable,
  P8 as PriceTierTableStates,
  _u as ProfileIcon,
  Qo as ProhibitIcon,
  Lp as ProjectSwitcher,
  $p as ProjectSwitcherStates,
  Ir as QuantityStepper,
  i2 as QuantityStepperStates,
  Sm as QuickActions,
  ku as QuoteIcon,
  Fh as RTL_FLIP_ICONS,
  Wh as Radio,
  Uh as RadioStates,
  Un as RatingIcon,
  wf as RatingStars,
  Tr as RecordingDoneIcon,
  Au as ReportIcon,
  I8 as ReportItem,
  D8 as ReportItemStates,
  C8 as ReportSheet,
  B8 as ReportSheetStates,
  la as RetryIcon,
  Ef as ReviewCard,
  Nu as ReviewIcon,
  j8 as ReviewQueueItem,
  L8 as ReviewQueueItemStates,
  Io as RouteIcon,
  lm as RouteLine,
  dp as STEPLIST_STATE_ITEMS,
  zu as SafetyIcon,
  wa as SaveIcon,
  Op as SaveState,
  qp as SaveStateStates,
  $r as SearchField,
  Xh as SearchFieldStates,
  Sr as SearchIcon,
  Kr as Section,
  W2 as SectionStates,
  pa as SegmentedControl,
  d2 as SegmentedControlStates,
  Fe as SelectedIcon,
  xa as SendIcon,
  Xu as ServiceAreaIcon,
  Lu as SettingsAccountIcon,
  ju as SettingsAppIcon,
  Zu as SettingsProjectIcon,
  Ou as ShareIcon,
  Ze as Sheet,
  r2 as SheetStates,
  Ap as SidePanel,
  Sp as SidePanelStates,
  Vu as SignOutIcon,
  se as Skeleton,
  w2 as SkeletonStates,
  Z2 as SlideToConfirm,
  j2 as SlideToConfirmStates,
  Bu as SlidersIcon,
  p8 as SlotPicker,
  f8 as SlotPickerStates,
  qu as SortIcon,
  mp as StartArt,
  cp as StartCard,
  Zf as Statement,
  jf as StatementStates,
  Me as StatusBadge,
  H2 as StatusBadgeStates,
  uu as StatusScheduledIcon,
  g8 as StatusTrack,
  b8 as StatusTrackStates,
  op as StepList,
  lp as StepListStates,
  lo as StopIcon,
  Sf as SuggestionWell,
  M8 as SupplierHeader,
  H8 as SupplierHeaderStates,
  De as Surface,
  L2 as SurfaceStates,
  qu as SwapFundsIcon,
  Ip as TabBar,
  Dp as TabBarStates,
  Ep as TabBarTab,
  Hu as TableIcon,
  Du as TasksIcon,
  An as TextArea,
  Kh as TextAreaStates,
  Zn as TextField,
  $2 as TextFieldStates,
  fp as Tile,
  gp as TileStates,
  f2 as TimePicker,
  g2 as TimePickerStates,
  zp as Toast,
  Wp as ToastStates,
  Gh as Toggle,
  Yh as ToggleStates,
  oa as ToneDoneIcon,
  ws as ToneInfoIcon,
  As as ToneNeutralIcon,
  Dt as ToneProblemIcon,
  Pr as ToneWaitingIcon,
  Sh as ToolHourIcon,
  Mh as ToolIdeaIcon,
  Nh as ToolPricingIcon,
  Up as ToolRow,
  Gp as ToolRowStates,
  Ph as ToolShareIcon,
  Ah as ToolTargetIcon,
  wh as ToolsIcon,
  bu as TransferIcon,
  Kp as TransferRow,
  Qp as TransferRowStates,
  mo as TrashIcon,
  Ju as UsedIcon,
  Bh as UserCircleMinusIcon,
  Th as UserCirclePlusIcon,
  Ih as UserPlusIcon,
  Dh as UserSwitchIcon,
  dl as VerifiedIcon,
  Ru as ViewListIcon,
  th as ViewsIcon,
  Kt as VoiceInput,
  T2 as VoiceInputStates,
  l8 as WeekStrip,
  d8 as WeekStripStates,
  ga as Well,
  pp as WellStates,
  bo as WhatsappIcon,
  Ao as ZoomInIcon,
  Po as ZoomOutIcon,
  pm as ageWords,
  hi as ar,
  ui as arBase,
  Ud as currentPeriod,
  Je as dateKey,
  ha as daysInMonth,
  Re as epochDays,
  Dm as formatCount,
  Le as formatDateParts,
  Xn as formatDuration,
  Um as formatManageAge,
  va as formatManageDate,
  Wm as formatManagePeriod,
  Te as formatMoney,
  _r as formatPeriod,
  ki as formatTime12,
  Ur as formatTimeValue,
  pt as fromEpochDays,
  xe as getMoneyTexts,
  $e as getToken,
  Gd as isSamePeriod,
  zm as manageAgeText,
  om as mapsHref,
  Wd as monthEndOf,
  Fr as monthStartOf,
  $t as normalizeAmount,
  Sn as normalizePeriod,
  In as offersCountWord,
  Im as overriddenText,
  Rm as overrideTexts,
  at as parseDateParts,
  hn as periodEnd,
  Vt as pluralAr,
  cn as pluralNouns,
  jm as releaseDuration,
  Em as resetTextOverrides,
  Si as splitIsolatedRuns,
  zt as startOfToday,
  Mn as stepPeriod,
  _f as swipeTransitionStyle,
  d as t,
  tn as toInternational,
  je as tokens,
  Ee as useAmountVisibility,
  ia as useDensity,
  Df as useGhostClickShield,
  o2 as useMonthFold,
  qm as useOpenSheetCount,
  Ar as usePendingDelay,
  If as usePresence,
  te as usePress,
  Om as useSheetLayer,
  Ff as useSwipeAction,
  Nr as useVisualViewport,
  Dr as weekStartOf
};
