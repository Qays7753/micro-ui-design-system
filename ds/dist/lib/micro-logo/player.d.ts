import { type LogoState } from './engine';
import type { MicroLogoPlace, MicroLogoSnapshot, MicroLogoSymbolMotion } from './types';
export interface Clock {
    start(): void;
    stop(): void;
}
/** tick يعيد false حين لا يبقى ما يُرسم. */
export declare function createClock(tick: (dt: number) => boolean): Clock;
export declare function createPainter(svg: Element): (s: LogoState) => void;
export interface Box {
    left: number;
    top: number;
    size: number;
}
interface Live {
    shape: () => LogoState;
    box: () => Box;
    /** أخذه مكان آخر: لا يُرسم مرتين. */
    taken?: () => void;
}
export declare function elementOf(place: MicroLogoPlace | undefined): Element | null;
export declare function boxOf(el: Element): Box;
/** لقطة لمكان الشعار وشكله الآن. خذها قبل أن يختفي مكانه القديم. */
export declare function captureMicroLogo(place: MicroLogoPlace | undefined): MicroLogoSnapshot | null;
export declare function register(el: Element, live: Live): () => void;
export declare function setAway(el: Element | null, away: boolean): void;
export interface PlayerInput {
    motion: MicroLogoSymbolMotion;
    run: number | string | undefined;
    from: MicroLogoPlace | undefined;
    paused: boolean;
    level: number | ((elapsedMs: number) => number);
    reduced: boolean;
    at: number | undefined;
    rate: number;
    onEnd: ((motion: MicroLogoSymbolMotion) => void) | undefined;
}
export interface Player {
    update(next: PlayerInput): void;
    destroy(): void;
}
export declare function createPlayer(root: HTMLElement, svg: SVGSVGElement): Player;
export {};
