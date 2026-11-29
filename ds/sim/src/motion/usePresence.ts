/**
 * motion/usePresence.ts — ح14/ح15 (الملحق §5-أ): دخول عنصر إلى قائمة
 * وخروجه منها، والتراجع.
 *
 *  - **ح14 دخول**: العنصر الجديد يُدرج بـ`presence="entering"` — opacity
 *    0→1 في `presence.enter` 200 بـmicro بعد `presence.enter-delay` 80،
 *    و**ما بعده FLIP** translateY(−ارتفاع الجديد)→0 في `presence.reflow`
 *    200 بـmicro (القياس في useFlipRows). بعد اكتمال الحركة
 *    `onPresenceEnd` → `present` (والاحتياط: مؤقت الأداة في بيئة بلا
 *    أحداث CSS).
 *  - **ح15 خروج**: التطبيق يحذف من بياناته فورًا؛ هذه الأداة تحتفظ
 *    بالعنصر المحذوف مرسومًا بـ`presence="leaving"` (opacity 1→0 في
 *    `presence.leave` 120 بـexit، pointer-events:none قاعدة 3.5-1) حتى
 *    `onPresenceEnd` ثم يسقط من الرسم، وما بعده FLIP translateY(+ارتفاعه)
 *    →0 بعد الحذف.
 *  - **التراجع**: الإعادة تُدرج في **المكان نفسه** (الفهرس المحفوظ في
 *    بيانات التطبيق) بـ`entering` (ح14).
 *
 * الحساب بالمقارنة بين اللقطات في متن الرسم بنمط «تعديل الحالة أثناء
 * الرسم» (React docs) — محروس بالشرط فلا حلقة، وبلا setState في التأثيرات
 * (react-hooks). الاحتياط: خروجٌ بلا animationend يسقط بعد leave+هامش،
 * ودخولٌ بلا حدث يصير present بعد enter-delay+enter+هامش.
 *
 * عند النقل: الأداة تنتقل كما هي إلى ds/src/motion، والـFLIP يدخل
 * Surface (تعارض 5) وتُحذف الأدوات من المحاكاة.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MOTION } from './tokens';

export type PresenceState = 'entering' | 'present' | 'leaving';

/** مدة الدخول الكاملة (تأخير 80 + حركة 200) لحدّ الاحتياط. */
export const PRESENCE_ENTER_TOTAL = MOTION.presence['enter-delay'] + MOTION.presence.enter;
/** مدة الخروج 120 لحدّ الاحتياط. */
export const PRESENCE_LEAVE_MS = MOTION.presence.leave;

interface LiveItem {
  state: PresenceState;
  /** موضع العنصر عند دخوله/خروجه (للخارج: موضعه السابق كي يقف مكانه). */
  index: number;
  /** محتوى الخارج لحظة خروجه — اللقطة الجديدة لم تعد تحويه. */
  item?: unknown;
}

export interface PresenceApi<T extends { id: string }> {
  /** ما يُرسم فعلًا: الحاضرون بترتيبهم + الخارجون في مواضعهم السابقة. */
  held: T[];
  /** حالة presence للمعرّف — present لمن استقر. */
  presenceOf: (id: string) => PresenceState | undefined;
  /** نهاية حركة عنصر (animationend) — الاحتياط مؤقت الأداة الداخلي. */
  onPresenceEnd: (id: string) => void;
  /** عدد الخارجين المتلفحين الآن. */
  leavingCount: number;
  /** عدد الداخلين الحاليين. */
  enteringCount: number;
}

export interface PresenceOpts {
  /** ت20 — يُستدعى مرة لكل عنصر خارجٍ سقط من الرسم (على المحركين: بعد
   *  animationend أو بعد احتياط المؤقت) بموضعه السابق في القائمة — مكان
   *  وصل «التركيز على التالي». */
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
    // جولة تغيّر (نمط تعديل الحالة أثناء الرسم — محروس بالشرط):
    const prevIndex = snap?.index ?? new Map<string, number>();
    const added = snap ? currentIds.filter((id) => !snap.ids.includes(id)) : [];
    const removed = snap ? snap.ids.filter((id) => !currentIds.includes(id)) : [];
    const next = new Map(live);
    for (const id of added) {
      next.set(id, { state: 'entering', index: currentIds.indexOf(id) });
    }
    for (const id of removed) {
      // محتوى الخارج من اللقطة السابقة (الجديدة لم تعد تحويه).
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

  // خيار ت20 ومرآة حالة live تُزامَنان في تأثير (لا كتابة مراجع أثناء
  // الرسم — react-hooks)، وحارس تكرار كي لا يُطلق الخروج مرتين
  // (الحدث + احتياط المؤقت). القراءة عبر المرايا تجري من ردود الأحداث
  // والمؤقتات فقط — بعد الالتزام دائمًا.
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
    // موضع الخارج السابق (لحسوم التركيز على التالي بعد سقوطه من الرسم).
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

  // الاحتياط في بيئة بلا أحداث CSS: الخارج يسقط بعد leave، والداخل يصير
  // present بعد الدخول الكاملة — مؤقت واحد يُعاد مع كل تغيّر مفتاحي.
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
    // الحاضرون بترتيبهم + الخارجون في مواضعهم السابقة (آخر محتوى لهم).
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
