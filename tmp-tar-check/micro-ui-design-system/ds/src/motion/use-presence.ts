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

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MOTION } from './tokens';

export type PresenceState = 'entering' | 'present' | 'leaving';

/** The full enter duration (delay 80 + motion 200) for the fallback cap. */
export const PRESENCE_ENTER_TOTAL = MOTION.presence['enter-delay'] + MOTION.presence.enter;
/** The leave duration 120 for the fallback cap. */
export const PRESENCE_LEAVE_MS = MOTION.presence.leave;

interface LiveItem {
  state: PresenceState;
  /** the item's position at enter/leave (for the leaving one: its previous
   *  position so it stands still while it fades). */
  index: number;
  /** the leaving item's content at the moment it left — the new snapshot
   *  no longer carries it. */
  item?: unknown;
}

export interface PresenceApi<T extends { id: string }> {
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

export function usePresence<T extends { id: string }>(items: T[], opts?: PresenceOpts): PresenceApi<T> {
  const [snap, setSnap] = useState<{
    ids: string[];
    items: Map<string, T>;
    index: Map<string, number>;
  } | null>(null);
  const [live, setLive] = useState<Map<string, LiveItem>>(new Map());

  const currentIds = useMemo(() => items.map((i) => i.id), [items]);
  const sameIds =
    snap !== null &&
    snap.ids.length === currentIds.length &&
    snap.ids.every((v, i) => v === currentIds[i]);

  if (!sameIds) {
    // a change round (the «adjust state during render» pattern — guarded):
    const prevIndex = snap?.index ?? new Map<string, number>();
    const added = snap ? currentIds.filter((id) => !snap.ids.includes(id)) : [];
    const removed = snap ? snap.ids.filter((id) => !currentIds.includes(id)) : [];
    const next = new Map(live);
    for (const id of added) {
      next.set(id, { state: 'entering', index: currentIds.indexOf(id) });
    }
    for (const id of removed) {
      // the leaving one's content comes from the previous snapshot (the
      // new one no longer carries it).
      next.set(id, {
        state: 'leaving',
        index: prevIndex.get(id) ?? 0,
        item: snap?.items.get(id),
      });
    }
    setLive(next);
    setSnap({
      ids: [...currentIds],
      items: new Map(items.map((i) => [i.id, i] as const)),
      index: new Map(currentIds.map((id, i) => [id, i] as const)),
    });
  }

  // the ت20 option and the live-state mirror sync in an effect (no ref
  // writes during render — react-hooks), with a repeat guard so a leave
  // never fires twice (the event + the fallback timer). Reads through the
  // mirrors happen only from event callbacks and timers — always after
  // the commit.
  const leaveEndRef = useRef(opts?.onLeaveEnd);
  const liveRef = useRef<Map<string, LiveItem>>(live);
  useEffect(() => {
    leaveEndRef.current = opts?.onLeaveEnd;
    liveRef.current = live;
  });
  const leaveFiredRef = useRef<Set<string>>(new Set());

  const fireLeaveEnd = useCallback((id: string) => {
    if (leaveFiredRef.current.has(id)) return;
    leaveFiredRef.current.add(id);
    // the leaving one's previous index (to move the focus to the next one
    // after it drops from the paint).
    const idx = liveRef.current.get(id)?.index ?? 0;
    leaveEndRef.current?.(id, idx);
  }, []);

  const onPresenceEnd = useCallback(
    (id: string) => {
      const wasLeaving = liveRef.current.get(id)?.state === 'leaving';
      setLive((prev) => {
        const cur = prev.get(id);
        if (!cur) return prev;
        const next = new Map(prev);
        if (cur.state === 'leaving') next.delete(id);
        else next.set(id, { ...cur, state: 'present' });
        return next;
      });
      if (wasLeaving) fireLeaveEnd(id);
    },
    [fireLeaveEnd],
  );

  // the fallback in an environment without CSS events: the leaving one
  // drops after leave, the entering one settles present after the full
  // enter — one timer re-armed on every key change.
  const leavingKeys = useMemo(() => [...live].filter(([, v]) => v.state === 'leaving').map(([k]) => k), [live]);
  const enteringKeys = useMemo(() => [...live].filter(([, v]) => v.state === 'entering').map(([k]) => k), [live]);
  const settleKey = `${leavingKeys.join(',')}|${enteringKeys.join(',')}`;
  useEffect(() => {
    if (!leavingKeys.length && !enteringKeys.length) return undefined;
    const t = window.setTimeout(() => {
      const fellLeaving = leavingKeys.filter((k) => !leaveFiredRef.current.has(k));
      setLive((prev) => {
        const next = new Map(prev);
        leavingKeys.forEach((k) => next.delete(k));
        enteringKeys.forEach((k) => {
          const cur = next.get(k);
          if (cur && cur.state === 'entering') next.set(k, { ...cur, state: 'present' });
        });
        return next;
      });
      fellLeaving.forEach((k) => fireLeaveEnd(k));
    }, Math.max(PRESENCE_LEAVE_MS, PRESENCE_ENTER_TOTAL) + 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settleKey]);

  const held = useMemo(() => {
    // the present ones in their order + the leaving ones at their previous
    // positions (their last content).
    const leavingItems = new Map<string, T>();
    for (const [k, v] of live) {
      if (v.state === 'leaving' && !currentIds.includes(k) && v.item !== undefined) {
        leavingItems.set(k, v.item as T);
      }
    }
    const sources: Array<{ id: string; item: T; pos: number; leaving: boolean }> = [];
    items.forEach((it, i) => sources.push({ id: it.id, item: it, pos: i, leaving: false }));
    leavingItems.forEach((it, id) => sources.push({ id, item: it, pos: live.get(id)?.index ?? 0, leaving: true }));
    sources.sort((a, b) => a.pos - b.pos || (a.leaving ? -1 : 1) - (b.leaving ? -1 : 1));
    const merged: T[] = [];
    const used = new Set<string>();
    for (const s of sources) {
      if (used.has(s.id)) continue;
      if (s.leaving && currentIds.includes(s.id)) continue;
      merged.push(s.item);
      used.add(s.id);
    }
    return merged;
  }, [items, live, currentIds]);

  const presenceOf = useCallback(
    (id: string): PresenceState | undefined => {
      const st = live.get(id);
      if (st && (st.state === 'entering' || st.state === 'leaving')) return st.state;
      return currentIds.includes(id) ? 'present' : undefined;
    },
    [live, currentIds],
  );

  const leavingCount = leavingKeys.length;
  const enteringCount = enteringKeys.length;
  return { held, presenceOf, onPresenceEnd, leavingCount, enteringCount };
}
