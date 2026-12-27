import type { StartArtScene } from './StartArt.types';
/** الأجزاء السبعة، بترتيبها في اللوحة. */
export declare const WELCOME_TILES: ReadonlyArray<{
    part: string;
    svg: string;
}>;
export declare const BAND_ART: Readonly<Record<Exclude<StartArtScene, 'welcome'>, string>>;
