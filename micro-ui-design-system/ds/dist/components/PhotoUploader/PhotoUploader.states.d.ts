/**
 * PhotoUploader.states.ts — applicable states from BRIEF 9.0 +
 * BATCH2-SPECS §1.11 + ADDENDUM §2.3 + spec 3.1 §2.3.5 (single, أ4).
 */
export declare const PhotoUploaderStates: readonly ["default", "empty", "cover-first", "uploading", "failed", "at-max", "rejection-line", "menu-open", "confirm-open", "error", "disabled", "single"];
export type PhotoUploaderStateId = (typeof PhotoUploaderStates)[number];
