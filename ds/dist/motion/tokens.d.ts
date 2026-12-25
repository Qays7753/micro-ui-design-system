/**
 * The motion ladder (F5.4). Durations reach CSS through --mds-motion-* custom
 * properties (tokens.css); this module is the TypeScript view of the same
 * source — the ladder names alone (check 26/30; A13 deleted the legacy
 * aliases from tokens.json, so no old names resolve anymore).
 */
export declare const MOTION: {
    readonly duration: {
        readonly press: 80;
        readonly "press-out": 160;
        readonly xs: 120;
        readonly sm: 200;
        readonly md: 280;
        readonly lg: 360;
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
/** ح41 — the invite (K1.5): the ladder's brand.invite family verbatim. */
export declare const MOTION_INVITE: {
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
/** §8.1 exit.sm — the label fold (the capsule collapses after the first Ask
 *  open, §2-3). */
export declare const MOTION_EXIT_SM: 120;
/** The CSS vars the invite keyframes read (the component plants them on its
 *  own root; the --ds- names are the app-level MotionProvider contract —
 *  values here, ownership there). */
export declare function inviteCssVars(): Record<string, string>;
