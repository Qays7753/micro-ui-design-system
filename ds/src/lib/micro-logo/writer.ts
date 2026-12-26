/**
 * writer.ts — الخط الذي يكتب الجواب: قياس الأسطر، ثم كشفها من اليمين.
 */
import { clamp, easeBoth, easeIn, easeOut, mix, seg } from './engine';
import { V } from './values';

interface Line {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** أسطر النص كما رسمها المتصفح، منسوبة إلى الصندوق. بيئة بلا تخطيط
 *  حقيقي (jsdom في الاختبارات) تُرجع سطراً واحداً بعرض صفري: النص كامل
 *  في الصفحة (عقد قارئ الشاشة)، والكشف توقيته لا معنى له بلا رسم. */
function linesOf(box: HTMLElement): Line[] {
  const base = box.getBoundingClientRect();
  if (typeof document.createRange !== 'function'
    || typeof (document.createRange() as Range & { getClientRects?: unknown }).getClientRects !== 'function') {
    return [{ left: 0, right: 0, top: 0, bottom: base.bottom - base.top }];
  }
  const range = document.createRange();
  range.selectNodeContents(box);
  const lines: Line[] = [];
  for (const r of Array.from(range.getClientRects())) {
    if (r.width < 1) continue;
    const mid = (r.top + r.bottom) / 2 - base.top;
    const same = lines.find((l) => mid > l.top && mid < l.bottom);
    const line = { left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top };
    if (same) {
      same.left = Math.min(same.left, line.left);
      same.right = Math.max(same.right, line.right);
      same.top = Math.min(same.top, line.top);
      same.bottom = Math.max(same.bottom, line.bottom);
    } else lines.push(line);
  }
  return lines.sort((a, b) => a.top - b.top);
}

export function createWriter(box: HTMLElement, pen: HTMLElement) {
  const v = V.write;
  let lines: Line[] = [];
  const lead = (at: number, ms: number, t: number): number => {
    const p = seg(t, at, ms);
    return easeBoth(p) * v.easeShare + (1 - v.easeShare) * p;
  };
  const end = (): number => {
    const last = lines.length > 1 ? v.nextAtMs + v.nextMs : v.firstAtMs + v.firstMs;
    return last + v.leaveAtMs + v.leaveMs;
  };
  return {
    measure(): void {
      lines = linesOf(box);
    },
    end,
    hide(): void {
      box.style.clipPath = 'inset(0 0 100% 0)';
      pen.style.opacity = '0';
    },
    show(): void {
      box.style.clipPath = '';
      pen.style.opacity = '0';
    },
    draw(t: number): void {
      const [one, two] = lines;
      if (!one || t >= end()) {
        this.show();
        return;
      }
      const hop = v.firstAtMs + v.firstMs + v.hopMs;
      const second = two !== undefined && t >= hop;
      const line = second ? two : one;
      const p = second ? lead(v.nextAtMs, v.nextMs, t) : lead(v.firstAtMs, v.firstMs, t);
      const wide = box.clientWidth;
      const over = one.bottom - one.top;
      const x = line.right - (line.right - line.left) * p;
      const head = second ? (one.bottom + two.top) / 2 : -over;
      const foot = two === undefined ? line.bottom + over : second ? two.bottom : (one.bottom + two.top) / 2;
      if (second && p >= 1) box.style.clipPath = '';
      else {
        const f = (n: number): string => `${n.toFixed(2)}px`;
        box.style.clipPath =
          `polygon(${f(-over)} ${f(-over)}, ${f(wide + over)} ${f(-over)}, ${f(wide + over)} ${f(foot)}, ` +
          `${f(x)} ${f(foot)}, ${f(x)} ${f(head)}, ${f(-over)} ${f(head)})`;
      }
      const tall = second
        ? easeOut(seg(t, hop, v.hopShowMs)) * (1 - easeIn(seg(t, v.nextAtMs + v.nextMs + v.leaveAtMs, v.leaveMs)))
        : easeOut(seg(t, v.showAtMs, v.showMs)) *
          (1 - easeIn(two === undefined ? seg(t, v.firstAtMs + v.firstMs + v.leaveAtMs, v.leaveMs) : seg(t, v.firstAtMs + v.firstMs, v.hopMs)));
      const at = mix(line.right + v.overshootStart, line.left - v.overshootEnd, p);
      pen.style.opacity = tall > 0 ? '1' : '0';
      pen.style.transform = `translate(${at}px, ${(line.top + line.bottom) / 2}px) translate(-50%, -50%) scaleY(${clamp(tall)})`;
    },
  };
}
