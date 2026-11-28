/**
 * PhotoUploader.states.ts — applicable states from BRIEF 9.0 +
 * BATCH2-SPECS §1.11 + ADDENDUM §2.3.
 */
export declare const PhotoUploaderStates: readonly ["default", "empty", "cover-first", "uploading", "failed", "at-max", "rejection-line", "menu-open", "confirm-open", "error", "disabled"];
export type PhotoUploaderStateId = (typeof PhotoUploaderStates)[number];
