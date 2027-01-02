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
/** رسوم بطاقات الأدوار (J05: صاحب مشروع، مورّد، سائق، زائر) — نسخة واحدة تُصدَّر للمضيف. */
export declare const OPTION_ART: Readonly<Record<'project' | 'supplier' | 'driver' | 'ask', string>>;
/** بلاطات أول يوم (J07: سجّل أول طلب، ابحث عن مورّد، احجز توصيلاً، اسأل مايكرو) — نسخة واحدة تُصدَّر للمضيف. */
export declare const J07_TILE_ART: Readonly<Record<'order' | 'market' | 'delivery' | 'ask', string>>;
