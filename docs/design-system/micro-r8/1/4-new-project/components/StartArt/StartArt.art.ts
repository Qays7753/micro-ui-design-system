/**
 * StartArt.art.ts — يربط كل رسم بملفه. الرسوم نصوص ثابتة من هذا المجلد
 * (art/*.svg)، تدخل الصفحة كما هي كي تتحرك أجزاؤها بأسمائها من StartArt.css.
 */
import accountArt from './art/band-account.svg?raw';
import browserArt from './art/band-browser.svg?raw';
import driverArt from './art/band-driver.svg?raw';
import projectArt from './art/band-project.svg?raw';
import reviewArt from './art/band-review.svg?raw';
import askArt from './art/welcome-ask.svg?raw';
import boxArt from './art/welcome-box.svg?raw';
import calendarArt from './art/welcome-calendar.svg?raw';
import deliveryArt from './art/welcome-delivery.svg?raw';
import embroideryArt from './art/welcome-embroidery.svg?raw';
import materialsArt from './art/welcome-materials.svg?raw';
import moneyArt from './art/welcome-money.svg?raw';
import type { StartArtScene, StartArtTileScene } from './StartArt.types';

/** الأجزاء السبعة، بترتيبها في اللوحة. */
export const WELCOME_TILES: ReadonlyArray<{ part: string; svg: string }> = [
  { part: 'ask', svg: askArt },
  { part: 'products', svg: boxArt },
  { part: 'calendar', svg: calendarArt },
  { part: 'delivery', svg: deliveryArt },
  { part: 'materials', svg: materialsArt },
  { part: 'embroidery', svg: embroideryArt },
  { part: 'money', svg: moneyArt },
];

export const BAND_ART: Readonly<Record<Exclude<StartArtScene, 'welcome' | StartArtTileScene>, string>> = {
  account: accountArt,
  browser: browserArt,
  driver: driverArt,
  project: projectArt,
  review: reviewArt,
};

/** MICRO-R8: جزء واحد من اللوحة، بلون خلفيته نفسه. */
export const TILE_ART: Readonly<Record<StartArtTileScene, { part: string; svg: string }>> = {
  orders: { part: 'calendar', svg: calendarArt },
  money: { part: 'money', svg: moneyArt },
  delivery: { part: 'delivery', svg: deliveryArt },
};
