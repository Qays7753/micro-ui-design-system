/**
 * Gallery.states.ts — the component's axis (BATCH2-SPECS §5.2 +
 * ADDENDUM §1.2): four photos, two, one (no dots), a photo still
 * loading; the viewer at rest, zoomed, and a failed photo.
 */
export declare const GalleryStates: readonly ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed", "review"];
export type GalleryStateId = (typeof GalleryStates)[number];
