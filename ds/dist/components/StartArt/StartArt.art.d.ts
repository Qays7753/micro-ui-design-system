import type { StartArtScene, StartArtTileScene } from './StartArt.types';
/** الأجزاء السبعة، بترتيبها في اللوحة. */
export declare const WELCOME_TILES: ReadonlyArray<{
    part: string;
    svg: string;
}>;
export declare const BAND_ART: Readonly<Record<Exclude<StartArtScene, 'welcome' | StartArtTileScene>, string>>;
/** MICRO-R8: جزء واحد من اللوحة، بلون خلفيته نفسه. */
export declare const TILE_ART: Readonly<Record<StartArtTileScene, {
    part: string;
    svg: string;
}>>;
