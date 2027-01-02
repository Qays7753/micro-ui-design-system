/**
 * marketPhotos.ts — photos of the market specimens (FIX-LIBRARY 39/44).
 *
 * The design kit's own product photos (design-kit/13-market/assets), copied
 * as they are: no face, no brand. One believable story runs through every
 * market sample — the suppliers and products named here are the same the
 * cards, the detail, the tiers and the screens use.
 */
import boxes from '../art/photos/boxes.webp';
import boxesSmall from '../art/photos/boxes-small.webp';
import flour from '../art/photos/flour.webp';
import labels from '../art/photos/labels.webp';
import labels2 from '../art/photos/labels-2.webp';
import film from '../art/photos/film.webp';
import cups from '../art/photos/cups.webp';
import dates from '../art/photos/dates.webp';
import blocks from '../art/photos/blocks.webp';

export const PHOTOS = {
  /** كراتين شحن مضلعة — مؤسسة الخطيب للتغليف */
  boxes,
  boxesSmall,
  /** طحين أبيض 50 كغ — مخبز الأصيل للجملة */
  flour,
  /** ملصقات مطبوعة باركود — رولات */
  labels,
  labels2,
  /** شريط تغليف شفاف */
  film,
  /** أكواب ورقية */
  cups,
  /** تمر مجحول */
  dates,
  /** بلوك خرساني */
  blocks,
} as const;

/** Photos of one listing's gallery (S12: four photos of the same product). */
export const LISTING_PHOTOS = [labels, labels2, boxes, film];
