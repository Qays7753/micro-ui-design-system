import type { MicroLogoMotion, MicroLogoOpeningMotion, MicroLogoPlace } from './types';
export interface OpeningInput {
    motion: MicroLogoOpeningMotion | 'none';
    size: number;
    to: MicroLogoPlace;
    reduced: boolean;
    splash: boolean;
    paused: boolean;
    at: number | undefined;
    rate: number;
    onEnd: ((motion: MicroLogoMotion) => void) | undefined;
}
export declare function createOpening(layer: HTMLElement, live: {
    current: OpeningInput;
}, done: () => void): {
    begin(next: MicroLogoOpeningMotion): void;
    finish(): void;
    refresh(): void;
    destroy(): void;
};
