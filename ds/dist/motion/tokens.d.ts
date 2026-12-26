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
