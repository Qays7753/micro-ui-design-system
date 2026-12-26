/**
 * The literal token tree (as const) mirrors tokens.json exactly. CSS values
 * live in tokens.css; this module is the TypeScript view of the same source.
 */
export declare const tokens: {
    readonly color: {
        readonly canvas: "#E8ECEF";
        readonly surface: "#FFFFFF";
        readonly "surface-edge": "#D5DCE0";
        readonly "surface-focus-edge": "#B5CFD4";
        readonly "surface-well": "#E8ECEF";
        readonly "surface-pressed": "#EEF1F3";
        readonly track: "#DDE2E6";
        readonly "text-primary": "#101719";
        readonly "text-secondary": "#5B666C";
        readonly "border-field": "#8A959B";
        readonly "line-table": "#E3E7EA";
        readonly scrim: "rgb(16 23 25 / 40%)";
        readonly "brand-anchor": "#0E3E46";
        readonly "brand-anchor-pressed": "#0A2F35";
        readonly "brand-logo": "#164D59";
        readonly "brand-text": "#0B6A75";
        readonly "brand-data": "#507F8B";
        readonly "brand-selected-bg": "#E6EFF1";
        readonly "brand-selected-pressed": "#D5E4E7";
        readonly "brand-signal": "#D97757";
        readonly "brand-signal-text": "#AF4928";
        readonly "brand-signal-tint": "#F6DDD5";
        readonly "on-anchor": "#FFFFFF";
        readonly "on-anchor-secondary": "#A8C4C9";
        readonly "money-out": "#1A5A66";
        readonly "money-transfer": "#B85B19";
        readonly "status-done-fg": "#0E7550";
        readonly "status-done-bg": "#E7F4EA";
        readonly "status-waiting-fg": "#8A5200";
        readonly "status-waiting-bg": "#FFF3D6";
        readonly "status-problem-fg": "#B3261E";
        readonly "status-problem-bg": "#FDECEA";
        readonly "status-info-fg": "#0B6A75";
        readonly "status-info-bg": "#ECFBFB";
        readonly "status-neutral-fg": "#5B666C";
        readonly "status-neutral-bg": "#EEF1F3";
        readonly "disabled-bg": "#DDE2E6";
        readonly "disabled-fg": "#8A959B";
        readonly skeleton: "#E9EDEF";
        readonly "entity-bg": "#EAEEF1";
        readonly "entity-bg-canvas": "#FFFFFF";
        readonly "entity-fg": "#3A464C";
        readonly "entity-image-edge": "rgb(16 23 25 / 6%)";
        readonly handle: "#C9D0D4";
        readonly "toast-bg": "#101719";
        readonly "on-dark": "#FFFFFF";
        readonly "on-dark-action": "#8CCFD6";
        readonly "value-flash-on-anchor": "rgb(255 255 255 / 14%)";
        readonly "art-bell-spark": "#E9B55F";
        readonly "notification-pressed": "rgb(16 23 25 / 5%)";
        readonly "color-art-anchor-deep": "#0A3038";
        readonly "color-art-box": "#DDAE82";
        readonly "color-art-box-fold": "#D3A071";
        readonly "color-art-box-inside": "#8F5F33";
        readonly "color-art-box-light": "#EBC7A3";
        readonly "color-art-box-mark": "#A9743F";
        readonly "color-art-box-side": "#C48F60";
        readonly "color-art-city": "#CFDEE1";
        readonly "color-art-cream": "#F6E4D3";
        readonly "color-art-data-deep": "#3F6B76";
        readonly "color-art-data-halo": "#5D8B97";
        readonly "color-art-gold": "#EDBE78";
        readonly "color-art-gold-deep": "#D29C4F";
        readonly "color-art-gold-light": "#F5D3A0";
        readonly "color-art-leaf": "#7E9A46";
        readonly "color-art-leaf-dark": "#6C883A";
        readonly "color-art-leaf-deep": "#5F7C33";
        readonly "color-art-leaf-light": "#8DAA54";
        readonly "color-art-leaf-pale": "#9DB765";
        readonly "color-art-mist": "#DCE8EA";
        readonly "color-art-mist-deep": "#9DBCC2";
        readonly "color-art-mist-line": "#CFDDE0";
        readonly "color-art-olive-shine": "#AFC476";
        readonly "color-art-paper": "#F1F5F6";
        readonly "color-art-sack": "#EFE6DA";
        readonly "color-art-sack-side": "#D8CBB9";
        readonly "color-art-signal-deep": "#BF5F40";
        readonly "color-art-signal-halo": "#E38C6E";
        readonly "color-art-sky": "#E6EEF0";
        readonly "color-photo-crop-scrim": "rgb(14 62 70 / 78%)";
    };
    readonly role: {
        readonly "focus-ring": "brand-text";
        readonly caret: "brand-text";
        readonly "selection-bg": "brand-selected-bg";
        readonly "field-focus-halo": "brand-selected-bg";
        readonly "dot-unread": "brand-anchor";
        readonly "dot-attention": "status-waiting-fg";
        readonly "chart-zero-line": "border-field";
        readonly "chart-series": "brand-data";
        readonly "chart-highlight": "brand-signal";
        readonly "chart-highlight-negative": "brand-anchor";
        readonly "chart-scrub": "brand-anchor";
        readonly "draft-edge": "brand-signal";
        readonly "today-ring": "brand-signal";
        readonly "now-line": "brand-signal";
        readonly "sparkline-endpoint": "brand-signal";
        readonly "hero-sparkline": "brand-signal";
        readonly "voice-wave": "brand-signal";
        readonly placeholder: "text-secondary";
        readonly "theme-color": "canvas";
        readonly "money-in": "status-done-fg";
        readonly "money-out": "money-out";
        readonly "money-transfer": "money-transfer";
        readonly "money-below": "status-problem-fg";
        readonly "surface-focus": "brand-selected-bg";
        readonly "surface-focus-pressed": "brand-selected-pressed";
        readonly "chart-now-point": "brand-signal";
        readonly "pressed-on-surface": "surface-pressed";
        readonly "pressed-on-canvas": "surface-edge";
        readonly "pressed-on-anchor": "brand-anchor-pressed";
        readonly "selected-bg": "brand-selected-bg";
        readonly "selected-pressed": "brand-selected-pressed";
        readonly "selected-ink": "brand-anchor";
        readonly error: "status-problem-fg";
        readonly "hero-action-bg": "value-flash-on-anchor";
        readonly "hero-divider": "value-flash-on-anchor";
    };
    readonly font: {
        readonly display: "'Rubik', 'IBM Plex Sans Arabic', sans-serif";
        readonly text: "'IBM Plex Sans Arabic', sans-serif";
        readonly "display-file": "Rubik[wght].ttf";
        readonly "display-axis": readonly [300, 900];
        readonly "display-weights": readonly [500, 600];
        readonly "display-banned-from-weight": 700;
        readonly "text-weights": readonly [400, 500, 600];
        readonly "display-min-size": 20;
        readonly numeric: "tabular-nums";
        readonly "digit-tracking": "-0.01em";
        readonly "digit-tracking-min-size": 28;
        readonly "arabic-title-min-line-ratio": 1.25;
        readonly "welcome-title-max-ratio-to-wordmark": 0.6;
    };
    readonly type: {
        readonly "display-hero": {
            readonly font: "display";
            readonly size: 40;
            readonly line: 48;
            readonly weight: 500;
        };
        readonly "amount-input": {
            readonly font: "display";
            readonly size: 32;
            readonly line: 40;
            readonly weight: 500;
        };
        readonly "number-lg": {
            readonly font: "display";
            readonly size: 28;
            readonly line: 36;
            readonly weight: 500;
        };
        readonly "title-screen": {
            readonly font: "display";
            readonly size: 28;
            readonly line: 36;
            readonly weight: 600;
        };
        readonly "title-section": {
            readonly font: "display";
            readonly size: 22;
            readonly line: 30;
            readonly weight: 600;
        };
        readonly "title-card": {
            readonly font: "text";
            readonly size: 18;
            readonly line: 26;
            readonly weight: 600;
        };
        readonly body: {
            readonly font: "text";
            readonly size: 16;
            readonly line: 26;
            readonly weight: 400;
        };
        readonly "body-strong": {
            readonly font: "text";
            readonly size: 16;
            readonly line: 24;
            readonly weight: 500;
        };
        readonly "amount-row": {
            readonly font: "text";
            readonly size: 16;
            readonly line: 24;
            readonly weight: 600;
        };
        readonly button: {
            readonly font: "text";
            readonly size: 16;
            readonly line: 24;
            readonly weight: 600;
        };
        readonly label: {
            readonly font: "text";
            readonly size: 14;
            readonly line: 20;
            readonly weight: 500;
        };
        readonly "label-strong": {
            readonly font: "text";
            readonly size: 14;
            readonly line: 20;
            readonly weight: 600;
        };
        readonly caption: {
            readonly font: "text";
            readonly size: 13;
            readonly line: 20;
            readonly weight: 400;
        };
        readonly "caption-strong": {
            readonly font: "text";
            readonly size: 13;
            readonly line: 20;
            readonly weight: 600;
        };
        readonly micro: {
            readonly font: "text";
            readonly size: 12;
            readonly line: 16;
            readonly weight: 600;
        };
        readonly "entity-initial": {
            readonly font: "text";
            readonly weight: 600;
            readonly "size-by-mark": {
                readonly "32": 14;
                readonly "44": 18;
                readonly "64": 26;
                readonly photo: 40;
            };
        };
        readonly "tab-label": {
            readonly font: "text";
            readonly size: 12;
            readonly line: 16;
            readonly weight: 500;
        };
        readonly "tab-badge": {
            readonly font: "text";
            readonly size: 11;
            readonly line: 16;
            readonly weight: 600;
        };
        readonly "money-tile-name": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 24;
            readonly weight: 500;
        };
        readonly "money-tile-amount-a": {
            readonly font: "display";
            readonly size: 26;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-amount-b": {
            readonly font: "display";
            readonly size: 23;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-amount-c": {
            readonly font: "display";
            readonly size: 19;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-amount-a-compact": {
            readonly font: "display";
            readonly size: 22;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-amount-b-compact": {
            readonly font: "display";
            readonly size: 19;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-amount-c-compact": {
            readonly font: "display";
            readonly size: 16;
            readonly line: 34;
            readonly weight: 600;
        };
        readonly "money-tile-unknown": {
            readonly font: "text";
            readonly size: 18;
            readonly line: 34;
            readonly weight: 500;
        };
        readonly "money-tile-ghost": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 22;
            readonly weight: 600;
        };
        readonly "money-fils-small-size": "68%";
        readonly "money-fils-small-weight": "500";
        readonly "money-fils-small-opacity": "0.9";
        readonly "welcome-title": {
            readonly font: "display";
            readonly size: 32;
            readonly line: 42;
            readonly weight: 600;
        };
        readonly "notification-line": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 24;
            readonly weight: 400;
        };
        readonly "notification-line-strong": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 24;
            readonly weight: 500;
        };
        readonly "notification-name": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 24;
            readonly weight: 700;
        };
        readonly "notification-name-read": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 24;
            readonly weight: 600;
        };
        readonly "notification-time": {
            readonly font: "text";
            readonly size: 12;
            readonly line: 16;
            readonly weight: 400;
        };
        readonly "tool-row-month": {
            readonly font: "display";
            readonly size: 16;
            readonly line: 24;
            readonly weight: 600;
        };
        readonly "chart-balance-amount-size": 20;
        readonly "chart-balance-line": 28;
        readonly "chart-detail-line": 18;
        readonly "chart-quad-number-medium-2-size": 20;
        readonly "chart-ring-total-2-size": 20;
        readonly "chart-ring-total-line": 32;
        readonly "chart-ring-total-size": 24;
        readonly "number-17-size": 17;
        readonly "logo-tip-title": {
            readonly font: "text";
            readonly size: 15;
            readonly line: 21;
            readonly weight: 600;
        };
        readonly "logo-tip-text": {
            readonly font: "text";
            readonly size: 14;
            readonly line: 21;
            readonly weight: 400;
        };
        readonly "notification-notice-line": 21;
        readonly "notification-row-line": 22;
        readonly "notifications-empty-line": 28;
    };
    readonly space: readonly [2, 4, 8, 12, 16, 20, 24, 32, 40, 56];
    readonly layout: {
        readonly "screen-margin-phone": 16;
        readonly "screen-margin-tablet": 24;
        readonly "surface-padding-phone": 16;
        readonly "surface-padding-tablet": 20;
        readonly "list-surface-padding-block": 8;
        readonly "row-padding-inline": 16;
        readonly "row-padding-block": 12;
        readonly "row-gap": 12;
        readonly "row-line-gap": 4;
        readonly "row-divider-inset": readonly [44, 28, 20];
        readonly "hero-padding-phone": 20;
        readonly "hero-padding-tablet": 24;
        readonly "well-padding": 12;
        readonly "tile-padding": 16;
        readonly "card-media-padding": 12;
        readonly "sheet-padding": 20;
        readonly "section-title-to-surface": 8;
        readonly "surface-to-surface": 12;
        readonly "section-to-section": 32;
        readonly "label-to-field": 8;
        readonly "field-to-help": 4;
        readonly "field-to-field": 20;
        readonly "group-to-group": 32;
        readonly "tile-gap": 12;
        readonly "toast-offset": 12;
        readonly "toast-padding-block": 12;
        readonly "toast-padding-inline": 16;
        readonly "button-padding": 20;
        readonly "button-compact-padding": 16;
        readonly "button-icon-gap": 8;
        readonly "badge-padding": 8;
        readonly "badge-icon-gap": 4;
        readonly "amount-unit-gap": 4;
        readonly "chip-padding": 16;
        readonly "chip-gap": 8;
        readonly "filter-cell-padding": 8;
        readonly "touch-gap-min": 8;
        readonly "touch-gap-driver": 12;
        readonly "month-grid-margin": 0;
        readonly "action-bar-padding-inline": 16;
        readonly "action-bar-padding-block": 12;
        readonly "action-bar-gap": 8;
        readonly "segmented-padding": 4;
        readonly "empty-state-gap": 16;
        readonly "pressed-row-inset": 8;
        readonly "overlay-inset": 4;
        readonly "scroll-peek-min": 24;
        readonly "route-stop-gap": 20;
        readonly "scroll-end-padding": 16;
        readonly "statement-indent": 16;
        readonly "tab-padding-top": 6;
        readonly "tab-label-gap": 2;
        readonly "tab-padding-bottom": 8;
        readonly "tab-badge-padding": 4;
        readonly "ask-turn-gap": 24;
        readonly "ask-measure": 328;
        readonly "ask-scroll-jump-after": 160;
        readonly "ask-bubble-padding-block": 10;
        readonly "money-tile-padding": 14;
        readonly "money-tile-padding-compact-block": 12;
        readonly "money-tile-padding-compact-inline": 10;
        readonly "money-tile-padding-compact-end": 10;
        readonly "money-tile-word-height": 24;
        readonly "chart-card-padding-block": 18;
        readonly "chart-balance-empty-gap": 14;
        readonly "chart-change-gap": 3;
        readonly "chart-detail-padding-block": 5;
        readonly "chart-detail-padding-inline": 9;
        readonly "chart-legend-gap": 6;
        readonly "chart-quad-gap-top": 10;
        readonly "chart-quad-padding-top": 14;
        readonly "chart-tanks-gap": 10;
        readonly "chart-title-gap": 14;
        readonly "notification-actions-gap": 10;
        readonly "notification-banner-padding": 10;
        readonly "notification-divider-start": 74;
        readonly "notification-icon-gap": 6;
        readonly "notification-row-padding": 14;
        readonly "notification-stack-shift": 10;
        readonly "notifications-empty-top": 96;
        readonly "page-search-clear": 58;
        readonly "page-search-padding": 14;
    };
    readonly radius: {
        readonly "2xs": 4;
        readonly xs: 6;
        readonly sm: 8;
        readonly md: 12;
        readonly lg: 16;
        readonly "signature-outer": 28;
        readonly xl: 24;
        readonly full: 9999;
        readonly "entity-32": 8;
        readonly "entity-44": 10;
        readonly "entity-64": 14;
        readonly "nested-min": 4;
        readonly "money-tile": 20;
        readonly "photo-crop-square": "22%";
        readonly "notification-card": 20;
        readonly "chart-detail": 9;
        readonly "chart-swatch": 3;
    };
    readonly border: {
        readonly hairline: 1;
        readonly field: 1;
        readonly "field-focus": 2;
        readonly draft: 2;
        readonly "focus-ring-width": 2;
        readonly "focus-ring-offset": 2;
        readonly "field-focus-halo": 4;
        readonly underline: 1;
        readonly "underline-offset": 3;
        readonly "signal-line": 2;
        readonly "track-line": 2;
        readonly "money-tile-empty": 2;
    };
    readonly elevation: {
        readonly surface: "none";
        readonly float: "0 12px 32px rgb(16 23 25 / 12%)";
        readonly "notification-banner": "0 8px 24px rgb(16 23 25 / 18%)";
    };
    readonly layer: {
        readonly content: 0;
        readonly sticky: 10;
        readonly bars: 20;
        readonly scrim: 30;
        readonly sheet: 40;
        readonly "scrim-2": 50;
        readonly "sheet-2": 60;
        readonly toast: 70;
        readonly "max-stacked-sheets": 2;
        readonly brand: 80;
        readonly topmost: 90;
        readonly "notification-banner": 60;
    };
    readonly size: {
        readonly "touch-min": 48;
        readonly "touch-driver": 56;
        readonly "control-xs": 40;
        readonly "control-sm": 48;
        readonly "control-md": 52;
        readonly "control-lg": 56;
        readonly "empty-mark": 48;
        readonly button: 52;
        readonly "button-min-width": 96;
        readonly "icon-button": 48;
        readonly "overlay-button": 32;
        readonly "quick-action": 80;
        readonly "quick-action-min": "4.5em";
        readonly "quick-drawer": 64;
        readonly field: 56;
        readonly "amount-field": 72;
        readonly search: 52;
        readonly chip: 40;
        readonly "menu-min-width": 200;
        readonly "chip-max-width": 200;
        readonly "choice-cell": 72;
        readonly "choice-grid-2col-max": 279;
        readonly "filter-cell": 56;
        readonly segmented: 48;
        readonly "segment-min-width": 72;
        readonly "context-bar": 56;
        readonly "bar-button": 40;
        readonly "tab-bar": 64;
        readonly "row-with-mark": 72;
        readonly "receipt-mark": 32;
        readonly "row-plain": 56;
        readonly "dot-signal": 6;
        readonly "chart-now-point": 6;
        readonly "row-text-min-width": 96;
        readonly badge: 24;
        readonly "badge-max-width": 160;
        readonly "icon-movement": 28;
        readonly icon: readonly [14, 16, 20, 22, 24];
        readonly entity: readonly [32, 44, 64];
        readonly "ask-symbol": 28;
        readonly "ask-symbol-inline": 16;
        readonly "dot-ask": 6;
        readonly "dot-unread": 8;
        readonly "dot-unread-ring": 2;
        readonly "dot-attention": 8;
        readonly "dot-gallery": 8;
        readonly "tile-height": 152;
        readonly "money-tile-height": 136;
        readonly "money-tile-icon": 22;
        readonly "money-tile-compact-max": "310px";
        readonly "hero-min-height": 152;
        readonly "horizontal-card-width": 260;
        readonly "handle-width": 36;
        readonly "handle-height": 5;
        readonly "handle-offset": 8;
        readonly "sheet-tablet-width": 560;
        readonly "side-panel-max-width": 360;
        readonly "side-panel-gap": 56;
        readonly "toast-tablet-max-width": 480;
        readonly "chart-height": 160;
        readonly "chart-label-height": 20;
        readonly "bar-max-width": 24;
        readonly "sparkline-height": 24;
        readonly "hero-sparkline-height": 32;
        readonly "keypad-key": readonly [64, 56];
        readonly "weekstrip-cell": readonly [44, 56];
        readonly "timeline-hour": 64;
        readonly spinner: 20;
        readonly "spinner-stroke": 2;
        readonly "skeleton-line-body": 12;
        readonly "skeleton-line-caption": 10;
        readonly "skeleton-hero": readonly [160, 32];
        readonly "min-content-width-phone": 328;
        readonly "content-width-phone": readonly [328, 398];
        readonly "lab-viewport": readonly [360, 780];
        readonly "surface-min-width": 320;
        readonly "profile-photo-max": 320;
        readonly "driver-photo-tile": 160;
        readonly "photo-tile": 96;
        readonly "row-min-width": 288;
        readonly "tile-min-width": 158;
        readonly "tile-max-width": 354;
        readonly "tile-grid-stack-max": "13rem";
        readonly "textfield-min-width": 160;
        readonly "switcher-min-width": 120;
        readonly "tab-item-max-width": 120;
        readonly "tab-indicator": readonly [56, 32];
        readonly "toggle-thumb-off": 16;
        readonly "entity-badge": 18;
        readonly "entity-badge-overlap": 4;
        readonly "line-item-stepper": 160;
        readonly "review-card-1col-max": 239;
        readonly "rating-star": 32;
        readonly "toggle-track": readonly [52, 32];
        readonly "toggle-thumb": 24;
        readonly "voice-bar": {
            readonly width: 4;
            readonly min: 8;
            readonly max: 24;
        };
        readonly "track-dot": 12;
        readonly "logo-lockup": 28;
        readonly "google-button": 40;
        readonly progress: 8;
        readonly "timeline-block-min": 32;
        readonly "day-mark": 36;
        readonly "day-square": 44;
        readonly "dot-event": 6;
        readonly checkbox: 20;
        readonly "incomplete-stroke": 1.5;
        readonly swatch: 12;
        readonly "row-action-max": 120;
        readonly "swipe-action": 96;
        readonly "statement-row": 40;
        readonly "google-button-max": 400;
        readonly "reputation-line": 20;
        readonly "skeleton-badge": 24;
        readonly "dot-attention-inset": 6;
        readonly "route-column": 20;
        readonly "category-tile": 96;
        readonly "category-icon": 32;
        readonly "listing-card-text-min": "6em";
        readonly "listing-mini-width": 120;
        readonly "empty-state-content-max": 280;
        readonly "splash-lockup": 240;
        readonly "ask-button": 40;
        readonly "ask-button-symbol": 24;
        readonly "micro-symbol": {
            readonly sm: 28;
            readonly lg: 96;
        };
        readonly "hero-headline-min-height": 192;
        readonly "ask-landing-symbol": 64;
        readonly "circle-step": 32;
        readonly "step-state-circle": 28;
        readonly "start-choice-min-h": 104;
        readonly "start-tile-min-h": 172;
        readonly "start-card-art": 60;
        readonly "start-art-welcome-h": 500;
        readonly "start-art-h": 236;
        readonly "start-art-welcome-short-h": 316;
        readonly "start-art-welcome-banner-short-h": 304;
        readonly "start-art-short-h": 160;
        readonly "start-art-keyboard-short-h": 148;
        readonly "start-art-three-cards-short-h": 116;
        readonly "start-choice-short-h": 76;
        readonly "start-short-viewport": 700;
        readonly "start-short-viewport-floor": 600;
        readonly "menu-width": 216;
        readonly "menu-width-wide": 288;
        readonly "notification-media": 44;
        readonly "notification-stamp": 22;
        readonly "notification-stamp-icon": 12;
        readonly "notification-count": 18;
        readonly "notification-dot": 10;
        readonly "photo-crop-frame": 296;
        readonly "photo-crop-frame-short": 48;
        readonly "photo-crop-move": 8;
        readonly "notification-action": 40;
        readonly "tool-row-month-min": 64;
        readonly "chart-balance": 220;
        readonly "chart-balance-empty": 84;
        readonly "chart-balance-swatch": 10;
        readonly "chart-quad-cell": 124;
        readonly "chart-quad-center": 47;
        readonly "chart-quad-center-small": 40;
        readonly "chart-quad-name": 38;
        readonly "chart-ring": 160;
        readonly "chart-ring-amount": 70;
        readonly "chart-tank-height": 50;
        readonly "chart-tank-height-small": 46;
        readonly "chart-tank-wave": 6;
        readonly "chart-tank-width-small": 50;
        readonly "logo-message": 40;
        readonly "logo-tip-width": 236;
        readonly "logo-tip-padding-inline": 14;
        readonly "logo-tip-arrow": 12;
        readonly "logo-tip-arrow-radius": 3;
        readonly "logo-write-width": 3;
        readonly "logo-write-height": 20;
        readonly "notification-arrow": 18;
        readonly "notification-banner-max": 544;
        readonly "notification-count-text": 11;
        readonly "notification-day": 44;
        readonly "notification-due": 24;
        readonly "notification-media-box": 48;
        readonly "notification-result-icon": 18;
        readonly "notification-skeleton-line": 14;
        readonly "notification-stack": 36;
        readonly "notifications-art": 120;
        readonly "page-search-end": 104;
        readonly "size-photo-crop-icon-small": 18;
        readonly "size-start-art-project-h": 262;
    };
    readonly motion: {
        readonly duration: {
            readonly press: 80;
            readonly "press-out": 160;
            readonly xs: 120;
            readonly sm: 200;
            readonly md: 280;
            readonly lg: 360;
            readonly "start-art-arrow": 2400;
            readonly "start-art-box-delay": 1500;
            readonly "start-art-bump": 500;
            readonly "start-art-clock": 8000;
            readonly "start-art-items": 7000;
            readonly "start-art-key": 4000;
            readonly "start-art-star": 5000;
            readonly "start-art-star-offset": 2000;
            readonly "start-art-voice": 1500;
            readonly "start-art-voice-step": 300;
            readonly "start-art-wheel": 900;
        };
        readonly exit: {
            readonly xs: 80;
            readonly sm: 120;
            readonly md: 200;
            readonly lg: 250;
        };
        readonly ease: {
            readonly micro: "cubic-bezier(.22,1,.36,1)";
            readonly exit: "cubic-bezier(.4,0,1,1)";
            readonly move: "cubic-bezier(.65,0,.35,1)";
            readonly linear: "linear";
            readonly "chart-balance": "cubic-bezier(.2, 0, 0, 1)";
            readonly "chart-draw": "cubic-bezier(.5, 0, .2, 1)";
            readonly "chart-grow": "cubic-bezier(.3, .9, .4, 1)";
        };
        readonly "press-scale": {
            readonly surface: 0.98;
            readonly button: 0.96;
        };
        readonly "press-cancel-px": 8;
        readonly "response-max-ms": 100;
        readonly gesture: {
            readonly "release-slope": 4.55;
            readonly "release-min": 160;
            readonly "release-max": 420;
            readonly "velocity-floor": 0.3;
            readonly "sheet-dismiss-ratio": 0.3;
            readonly "sheet-dismiss-velocity": 0.6;
            readonly "overdrag-factor": 0.25;
            readonly "overdrag-max": 24;
            readonly "back-edge": 24;
            readonly "back-commit-ratio": 0.35;
            readonly "back-commit-velocity": 0.5;
        };
        readonly screen: {
            readonly forward: 280;
            readonly back: 200;
            readonly "underlay-shift": 0.3;
            readonly "underlay-opacity": 0.6;
        };
        readonly tab: {
            readonly out: 120;
            readonly in: 200;
            readonly shift: 8;
        };
        readonly stagger: {
            readonly step: 30;
            readonly "max-index": 5;
            readonly shift: 8;
            readonly duration: 200;
        };
        readonly presence: {
            readonly enter: 200;
            readonly "enter-delay": 80;
            readonly leave: 120;
            readonly reflow: 200;
        };
        readonly value: {
            readonly shift: 6;
            readonly out: 120;
            readonly in: 200;
            readonly overlap: 60;
            readonly flash: 800;
        };
        readonly chart: {
            readonly appear: 200;
            readonly morph: 280;
            readonly "labels-in": 120;
            readonly balance: 480;
            readonly change: 600;
            readonly detail: 150;
            readonly grow: 900;
            readonly ring: 1000;
            readonly step: 80;
            readonly wave: 6000;
        };
        readonly track: {
            readonly fill: 280;
            readonly dot: 160;
            readonly "dot-delay": 200;
            readonly "dot-from-scale": 0.6;
            readonly text: 160;
            readonly "text-delay": 280;
        };
        readonly "pending-delay": 300;
        readonly "check-draw": 300;
        readonly landed: {
            readonly color: "brand-signal-tint";
            readonly frequent: {
                readonly hold: 200;
                readonly fade: 600;
            };
            readonly rare: {
                readonly hold: 400;
                readonly fade: 800;
            };
            readonly reduced: {
                readonly hold: 1000;
                readonly fade: 150;
            };
        };
        readonly toast: {
            readonly in: 200;
            readonly out: 120;
            readonly shift: 16;
            readonly ms: 3000;
            readonly "with-action-ms": 5000;
        };
        readonly skeleton: {
            readonly "show-after": 300;
            readonly "min-visible": 500;
            readonly pulse: 1400;
            readonly from: 1;
            readonly to: 0.55;
            readonly "to-content": 200;
        };
        readonly spinner: 800;
        readonly dot: 120;
        readonly "opened-fade": 600;
        readonly time: {
            readonly tick: 60000;
        };
        readonly keyboard: 280;
        readonly ask: {
            readonly "receipt-hold": 420;
        };
        readonly brand: {
            readonly "offset-max": 32;
            readonly welcome: {
                readonly ms: 900;
                readonly ease: "cubic-bezier(.65,0,.35,1)";
            };
            readonly "first-launch": {
                readonly "enter-android": 120;
                readonly split: {
                    readonly ms: 240;
                    readonly offset: 16;
                    readonly ease: "move";
                };
                readonly join: {
                    readonly ms: 240;
                    readonly delay: {
                        readonly left: 0;
                        readonly top: 40;
                        readonly bottom: 80;
                        readonly right: 160;
                    };
                };
                readonly "wordmark-out": 120;
                readonly flight: 360;
                readonly "layer-fade": 200;
                readonly "tile-in": 120;
                readonly "tile-in-at": 880;
                readonly "label-in-at": 1000;
                readonly total: 1000;
            };
            readonly handoff: {
                readonly flight: 360;
                readonly "layer-fade": 200;
                readonly total: 360;
            };
            readonly invite: {
                readonly idle: 3000;
                readonly "max-wait": 20000;
                readonly turn: -360;
                readonly ms: 1200;
                readonly "signal-extra": 80;
                readonly offset: 24;
                readonly "open-at": 0.35;
                readonly "close-at": 0.65;
                readonly "tip-ms": 5000;
            };
            readonly assemble: {
                readonly ms: 440;
                readonly offset: 32;
                readonly "opacity-end": 0.4;
                readonly delay: {
                    readonly left: 0;
                    readonly top: 60;
                    readonly bottom: 120;
                    readonly right: 200;
                };
                readonly total: 640;
            };
            readonly think: {
                readonly step: 240;
                readonly pause: 120;
                readonly "finish-step": 160;
                readonly angle: -90;
                readonly "caption-after": 6000;
            };
            readonly listen: {
                readonly attack: 50;
                readonly release: 200;
                readonly update: 80;
                readonly "reduced-offset": 8;
            };
            readonly logo: {
                readonly curve: {
                    readonly power: 3;
                    readonly "settle-decay": 6.2;
                    readonly "settle-turns": 0.675;
                    readonly "settle-soft-turns": 0.783;
                };
                readonly "join-ms": 220;
                readonly "join-long-ms": 300;
                readonly "max-frame-ms": 50;
                readonly "pin-step-ms": 8;
                readonly "listen-attack-ms": 50;
                readonly travel: {
                    readonly "start-ms": 400;
                    readonly "arm-ms": 380;
                    readonly "open-ms": 440;
                    readonly "open-daily-ms": 360;
                    readonly "follow-ms": 22;
                    readonly spread: 10;
                    readonly "spread-ratio": 0.6;
                    readonly climb: 0.86;
                    readonly land: 2.5;
                    readonly "land-lead-ms": 60;
                    readonly "land-step-ms": 35;
                    readonly "land-tail-ms": 110;
                };
                readonly "open-first": {
                    readonly seed: 32;
                    readonly "seed-ms": 260;
                    readonly "move-at-ms": 360;
                    readonly "move-ms": 230;
                    readonly "stretch-at-ms": 540;
                    readonly "stretch-ms": 220;
                    readonly "stretch-end-ms": 860;
                    readonly "born-top-at-ms": 690;
                    readonly "born-left-at-ms": 850;
                    readonly "born-bottom-at-ms": 1010;
                    readonly "born-ms": 270;
                    readonly "born-widen-ms": 170;
                    readonly "born-from": 134;
                    readonly "born-over": 7;
                    readonly "born-over-at-ms": 190;
                    readonly "born-over-ms": 150;
                    readonly "close-at-ms": 1200;
                    readonly "close-ms": 190;
                    readonly close: 5;
                    readonly "close-top-at-ms": 1240;
                    readonly "close-top-ms": 180;
                    readonly "close-top": 3;
                    readonly "symbol-ms": 1420;
                    readonly "name-at-ms": 1180;
                    readonly "name-ms": 420;
                    readonly "name-reveal-ms": 440;
                    readonly "name-shift": 90;
                    readonly "name-hidden": 72;
                    readonly "depart-at-ms": 1750;
                };
                readonly "open-return": {
                    readonly "appear-ms": 110;
                    readonly "open-at-ms": 230;
                    readonly "open-ms": 490;
                    readonly closed: 5;
                    readonly slide: 10;
                    readonly "slide-ms": 470;
                    readonly "symbol-ms": 720;
                    readonly "name-at-ms": 560;
                    readonly "name-ms": 440;
                    readonly "name-show-ms": 50;
                    readonly "name-show-lead-ms": 30;
                    readonly "name-shift": 860;
                    readonly "name-back-lead-ms": 60;
                    readonly "name-back-ms": 230;
                    readonly "name-gone-at-ms": 150;
                    readonly "name-gone-ms": 25;
                    readonly "depart-at-ms": 1200;
                };
                readonly "open-daily": {
                    readonly "name-fade-ms": 120;
                    readonly "depart-at-ms": 60;
                };
                readonly opening: {
                    readonly "dots-at-ms": 330;
                    readonly "dots-ms": 150;
                    readonly "dots-drop": 46;
                    readonly "name-fade-ms": 170;
                    readonly "name-edge": 25;
                    readonly "page-at-ms": 90;
                    readonly "page-ms": 260;
                    readonly "reduced-depart-at-ms": 500;
                    readonly "reduced-ms": 300;
                    readonly "reduced-page-at": 0.4;
                    readonly "splash-ms": 200;
                };
                readonly invite: {
                    readonly tight: 21;
                    readonly "tight-ms": 180;
                    readonly "open-ms": 340;
                    readonly burst: 17;
                    readonly "burst-at-ms": 190;
                    readonly "burst-ms": 350;
                    readonly "burst-step-ms": 30;
                    readonly "look-x": 22;
                    readonly "look-y": 16;
                    readonly "look-at-ms": 480;
                    readonly "look-ms": 180;
                    readonly "back-at-ms": 880;
                    readonly "back-ms": 200;
                };
                readonly start: {
                    readonly "look-y": 26;
                    readonly "look-at-ms": 470;
                    readonly "look-ms": 160;
                    readonly "back-at-ms": 880;
                    readonly "back-ms": 180;
                };
                readonly "hold-press": {
                    readonly tight: 20;
                    readonly "tight-ms": 300;
                    readonly "long-ms": 420;
                };
                readonly arm: {
                    readonly open: 42;
                    readonly "open-ms": 340;
                };
                readonly wait: {
                    readonly open: 40;
                    readonly "open-ms": 340;
                };
                readonly saved: {
                    readonly tight: 21;
                    readonly "tight-ms": 170;
                    readonly "open-ms": 350;
                };
                readonly answer: {
                    readonly tight: 25;
                    readonly "tight-ms": 140;
                    readonly "open-ms": 280;
                };
                readonly think: {
                    readonly "turn-ms": 860;
                    readonly reach: 21;
                    readonly "ramp-ms": 220;
                    readonly phase: 0.6;
                    readonly "reduced-step-ms": 600;
                    readonly "reduced-tint": 0.45;
                };
                readonly listen: {
                    readonly rest: 40;
                    readonly talk: 29;
                    readonly reach: 25;
                    readonly push: 6;
                    readonly "beat-ms": 640;
                    readonly rise: 0.32;
                    readonly "wake-ms": 240;
                    readonly "calm-ms": 320;
                    readonly floor: 0.06;
                    readonly "ring-near": 9;
                    readonly "ring-reach": 27;
                    readonly "ring-gain": 0.85;
                    readonly "ring-attack": 7;
                    readonly "ring-rest": 13;
                    readonly "ring-rest-opacity": 0.42;
                    readonly "ring-stroke": 5;
                    readonly "reduced-tint": 0.34;
                };
                readonly write: {
                    readonly "show-at-ms": 140;
                    readonly "show-ms": 120;
                    readonly "first-at-ms": 220;
                    readonly "first-ms": 480;
                    readonly "next-at-ms": 770;
                    readonly "next-ms": 380;
                    readonly "hop-ms": 35;
                    readonly "hop-show-ms": 50;
                    readonly "leave-at-ms": 40;
                    readonly "leave-ms": 130;
                    readonly "ease-share": 0.35;
                    readonly "overshoot-start": 3;
                    readonly "overshoot-end": 4;
                };
                readonly tip: {
                    readonly "appear-at-ms": 1000;
                    readonly "appear-ms": 220;
                    readonly "leave-ms": 130;
                    readonly "stay-ms": 6000;
                    readonly "shift-px": 6;
                    readonly ease: "cubic-bezier(.3333, 1, .6667, 1)";
                };
            };
        };
        readonly tier: {
            readonly "slow-frame": 34;
            readonly "slow-max": 3;
            readonly "min-frames": 15;
        };
        readonly "driver-factor": 0.75;
        readonly "max-concurrent": 12;
        readonly "event-wait-max": 400;
        readonly scale: 1;
        readonly "save-hold": 200;
        readonly "save-hold-reduced": 500;
        readonly swipe: {
            readonly slop: 8;
            readonly "axis-ratio": 1.5;
            readonly "open-ratio": 0.5;
            readonly velocity: 0.5;
        };
        readonly "hold-confirm": {
            readonly ms: 600;
        };
        readonly "drag-lift": {
            readonly scale: 1.04;
            readonly elevation: "float";
        };
        readonly "bell-swing": {
            readonly ms: 480;
            readonly "from-deg": 14;
        };
        readonly "start-art-welcome-cycle": 10000;
        readonly "notification-returned": 1070;
        readonly "page-search-guest-return": 100;
        readonly "page-search-return": 140;
    };
    readonly breakpoint: {
        readonly "phone-min": 360;
        readonly "phone-max": 430;
        readonly "tablet-min": 744;
        readonly "content-max": 720;
    };
    readonly quality: {
        readonly "font-layout-shift-max-px": 2;
        readonly "fps-min": 60;
        readonly "text-scale-max": 2;
        readonly "max-badges-per-screen": 6;
        readonly "max-overview-items": 5;
        readonly "max-tile-facts": 2;
        readonly "max-signal-per-screen": 4;
        readonly "max-signal-per-component": 1;
        readonly "max-hub-sections": 6;
        readonly "max-text-lines": 2;
        readonly "max-inline-table-rows": 5;
        readonly "slide-confirm-ratio": 0.8;
        readonly "viewer-zoom-min": 1;
        readonly "viewer-zoom-max": 4;
        readonly "viewer-zoom-step": 1.5;
        readonly "timeline-default-range": readonly [8, 20];
        readonly "voice-max-seconds": 60;
        readonly "voice-warning-seconds": 50;
        readonly "search-debounce-ms": 250;
        readonly "live-result-ms": 250;
        readonly "recent-searches-max": 5;
        readonly "invite-tip-per-week": 2;
        readonly "invite-tip-dismiss-limit": 2;
        readonly "invite-tip-pause-days": 14;
        readonly "invite-tip-max-total": 6;
        readonly "invite-tip-tap-guard-ms": 500;
        readonly "row-trailing-max-ratio": 0.5;
        readonly "title-max-lines": 2;
        readonly "toast-max-lines": 2;
        readonly "menu-visible-rows": 8;
        readonly "menu-max-options": 15;
        readonly "max-segments": 4;
        readonly "max-wells-per-surface": 2;
        readonly "textarea-max-lines": 6;
        readonly "ask-input-max-lines": 4;
        readonly "amount-hidden-glyphs": 4;
        readonly "sheet-height": readonly ["50%", "92%"];
        readonly "spinner-arc": 0.75;
        readonly "skeleton-widths": readonly ["72%", "48%"];
        readonly "chart-area-opacity": 0.08;
        readonly "bar-width-ratio": 0.6;
        readonly "photo-columns": 3;
        readonly "timeline-hours": 48;
    };
};
export type Tokens = typeof tokens;
/** Dotted path to any leaf, e.g. 'color.canvas' or 'motion.press-in.ms'. */
export type TokenPath = PathOf<Tokens>;
type PathOf<T, Prefix extends string = ''> = T extends readonly unknown[] ? Prefix : T extends object ? {
    [K in keyof T & string]: PathOf<T[K], Prefix extends '' ? K : `${Prefix}.${K}`>;
}[keyof T & string] : Prefix;
/** Value type at the end of a TokenPath. */
export type TokenValue<P extends TokenPath> = TokenValueAt<Tokens, P>;
type TokenValueAt<T, P extends string> = P extends `${infer Head}.${infer Rest}` ? Head extends keyof T ? TokenValueAt<T[Head], Rest> : never : P extends keyof T ? T[P] : never;
/** Read a token by dotted path, e.g. getToken('motion.press-cancel-px'). */
export declare function getToken<P extends TokenPath>(path: P): TokenValue<P>;
/** Spacing scale values (BRIEF 7): 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56. */
export type Space = (typeof tokens.space)[number];
/** Icon sizes (BRIEF 5.5) plus the ask-symbol sizes (tokens.size.ask-symbol)
 *  and the one-place rating star (tokens.size.rating-star, spec 2.4 —
 *  outside the size.icon scale intentionally). */
export type IconSize = (typeof tokens.size.icon)[number] | (typeof tokens.size)['ask-symbol'] | (typeof tokens.size)['rating-star'];
/** EntityMark sizes (BRIEF 5.4 / 23.5). */
export type EntityMarkSize = (typeof tokens.size.entity)[number];
/**
 * Semantic tone values (BRIEF 23.18). Colors come from tokens
 * (status-*-fg / status-*-bg); the tone union itself is part of the
 * unified property names, not of tokens.json.
 */
export type Tone = 'neutral' | 'info' | 'done' | 'waiting' | 'problem';
/** StatusBadge text kinds -> tone mapping (BRIEF 23.6). */
export type ToneTokenName = 'status-done' | 'status-waiting' | 'status-problem' | 'status-info' | 'status-neutral';
/** SaveState values (BRIEF 23.18). */
export type SaveStateValue = 'draft' | 'sending' | 'saved' | 'failed';
export {};
