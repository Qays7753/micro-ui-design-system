/**
 * سجل الشاشات (FIX-LIBRARY §7، المهمة 4.3): كل ملف في `ds/lab/src/screens/`
 * يُسجَّل تلقائيًا — فالسجل يبقى سليمًا مهما أُضيف: أسماء عربية غير فارغة،
 * ومناطق الوكلاء الخمس، ومكوّن لكل شاشة، ومعرّف فريد. القائمة فارغة ما
 * دام لا ملفات، والمجموعة تختفي معها في المعرض.
 */
import { describe, expect, test } from 'vitest';
import { SCREENS } from '../lab/src/screens';

describe('screens registry', () => {
  test('كل شاشة باسم عربي ومنطقة صاحبها ومكوّن، ومعرّفها فريد', () => {
    expect(Array.isArray(SCREENS)).toBe(true);
    const ids = new Set<string>();
    for (const screen of SCREENS) {
      expect(screen.id, 'معرّف الشاشة').toMatch(/^screen-[a-z0-9-]+$/);
      expect(screen.name.trim().length, `اسم الشاشة ${screen.id} فارغ`).toBeGreaterThan(0);
      expect(['ask', 'market', 'money', 'navigation', 'basics'], `منطقة الشاشة ${screen.id}`).toContain(screen.area);
      expect(typeof screen.Component, `مكوّن الشاشة ${screen.id}`).toBe('function');
      expect(ids.has(screen.id), `معرّف شاشة مكرر: ${screen.id}`).toBe(false);
      ids.add(screen.id);
    }
  });
});
