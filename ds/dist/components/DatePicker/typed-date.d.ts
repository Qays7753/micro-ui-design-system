/** What the field shows after a keystroke: digits, with the slashes placed.
 *  Deleting never fights the finger: a removed slash stays removed. */
export declare function writeDate(raw: string, before?: string): string;
export type DateReading = 'ok' | 'format' | 'before' | 'after';
/** `min` and `max` are selectable themselves, exactly like the calendar's. */
export declare function readDate(text: string, min?: string, max?: string): DateReading;
