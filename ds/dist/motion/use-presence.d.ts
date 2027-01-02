/**
 * motion/use-presence.ts — ح14/ح15 (the addendum §5-أ): an element entering
 * a list and leaving it, with undo. Ported from the simulation's motion
 * wrapper by Decision 43 (F5.6.1): the tool moves as is into the library,
 * the FLIP moves into Surface, and the simulation's own copy is deleted.
 *
 *  - **ح14 entering:** the new item mounts with presence="entering" —
 *    opacity 0→1 in presence.enter 200 micro after presence.enter-delay 80,
 *    and **what follows flips** translateY(−new height)→0 in
 *    presence.reflow 200 micro (measured in use-flip-rows). After the
 *    motion ends `onPresenceEnd` → present (the fallback: the tool's own
 *    timer in an environment without CSS events).
 *  - **ح15 leaving:** the app deletes from its data at once; the tool
 *    keeps the deleted item painted with presence="leaving" (opacity
 *    1→0 in presence.leave 120 exit, pointer-events none — rule 3.5-1)
 *    until `onPresenceEnd` then it drops, and what follows flips
 *    translateY(+its height)→0 after the drop.
 *  - **Undo:** the restore re-inserts at the SAME index (kept in the
 *    app's data) with entering (ح14).
 *
 * The comparison between snapshots runs inside the render in the
 * documented «adjust state during render» pattern — guarded so there is
 * no loop, with no setState in effects (react-hooks). The fallback: a
 * leave without animationend drops after leave + margin, and an enter
 * without the event settles after enter-delay + enter + margin.
 */
export type PresenceState = 'entering' | 'present' | 'leaving';
/** The full enter duration (delay 80 + motion 200) for the fallback cap. */
export declare const PRESENCE_ENTER_TOTAL: number;
/** The leave duration 120 for the fallback cap. */
export declare const PRESENCE_LEAVE_MS: 120;
export interface PresenceApi<T extends {
    id: string;
}> {
    /** what actually paints: the present ones in order + the leaving ones at
     *  their previous positions. */
    held: T[];
    /** the presence state of an id — present for a settled one. */
    presenceOf: (id: string) => PresenceState | undefined;
    /** an element's motion ended (animationend) — the internal timer is the
     *  fallback. */
    onPresenceEnd: (id: string) => void;
    /** how many leaving items are still painted. */
    leavingCount: number;
    /** how many entering items run now. */
    enteringCount: number;
}
export interface PresenceOpts {
    /** ت20 — fired once per leaving item that dropped from the paint (on
     *  both engines: after animationend or after the tool's fallback timer)
     *  with its previous index in the list — the hook point for «move the
     *  focus to the next one». */
    onLeaveEnd?: (id: string, index: number) => void;
}
export declare function usePresence<T extends {
    id: string;
}>(items: T[], opts?: PresenceOpts): PresenceApi<T>;
