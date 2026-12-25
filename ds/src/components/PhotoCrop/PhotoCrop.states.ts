/**
 * PhotoCrop.states.ts — محور القص في المختبر: الشكلان
 * (square/circle) وحالتا الحد (تكبير 1 و3).
 */
export const PhotoCropStates = ['square', 'circle'] as const;
export type PhotoCropStateId = (typeof PhotoCropStates)[number];
