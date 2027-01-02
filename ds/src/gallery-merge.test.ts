/**
 * gallery-merge — جداول المعرض الخمسة بعد التقسيم (FIX-LIBRARY §3، المهمة 4.1).
 *
 * الملفات الخمسة (ask وmarket وmoney وnavigation وbasics) يحمل كل منها
 * عيّنات صاحبه وحده، و`lab/src/gallery/index.ts` يدمجها. القاعدة: معرّف
 * واحد لا يكون في ملفين — المدخل المكوّن معرّف واحد في المعرض، ومالكه
 * واحد؛ فأي تكرار يعني أن مالكين يعدّلان العيّنة نفسها ويضيع التعديل.
 */
import { describe, expect, test } from 'vitest';
import * as ask from '../lab/src/gallery/ask';
import * as market from '../lab/src/gallery/market';
import * as money from '../lab/src/gallery/money';
import * as navigation from '../lab/src/gallery/navigation';
import * as basics from '../lab/src/gallery/basics';
import { GALLERY_GROUPS, GALLERY_LEFT_OUT, GALLERY_LOOK } from '../lab/src/gallery';

const AREAS = [
  ['ask', ask],
  ['market', market],
  ['money', money],
  ['navigation', navigation],
  ['basics', basics],
] as const;

describe('gallery: split per area', () => {
  test('كل معرّف مكوّن في ملف واحد', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const [name, area] of AREAS) {
      for (const group of area.GROUPS) {
        for (const [id] of group.items) {
          if (seen.has(id)) clashes.push(`${id}: ${seen.get(id)} + ${name}`);
          else seen.set(id, name);
        }
      }
    }
    expect(clashes, clashes.join('؛ ')).toEqual([]);
  });

  test('كل معرّف مخفي أو قاعدة شكل في ملف واحد', () => {
    const leftSeen = new Map<string, string>();
    const lookSeen = new Map<string, string>();
    const clashes: string[] = [];
    for (const [name, area] of AREAS) {
      for (const id of Object.keys(area.LEFT_OUT)) {
        if (leftSeen.has(id)) clashes.push(`LEFT_OUT ${id}: ${leftSeen.get(id)} + ${name}`);
        else leftSeen.set(id, name);
      }
      for (const id of Object.keys(area.LOOK)) {
        if (lookSeen.has(id)) clashes.push(`LOOK ${id}: ${lookSeen.get(id)} + ${name}`);
        else lookSeen.set(id, name);
      }
    }
    expect(clashes, clashes.join('؛ ')).toEqual([]);
  });

  test('لا معرّف معروض ومخفي معًا', () => {
    const shown = new Set(GALLERY_GROUPS.flatMap((group) => group.items.map((item) => item.id)));
    const both = Object.keys(GALLERY_LEFT_OUT).filter((id) => shown.has(id));
    expect(both, both.join('؛ ')).toEqual([]);
  });

  test('كل قاعدة شكل لمدخل موجود', () => {
    const shown = new Set(GALLERY_GROUPS.flatMap((group) => group.items.map((item) => item.id)));
    const missing = Object.keys(GALLERY_LOOK).filter((id) => !shown.has(id) && !(id in GALLERY_LEFT_OUT));
    expect(missing, missing.join('؛ ')).toEqual([]);
  });

  test('المجموعة الواحدة اسمها واحد في كل الملفات، وكل تعريف مجموعة غير فارغ', () => {
    const names = new Map<string, string>();
    const clashes: string[] = [];
    for (const [name, area] of AREAS) {
      for (const group of area.GROUPS) {
        if (group.items.length === 0) clashes.push(`مجموعة فارغة ${group.id} في ${name}`);
        const known = names.get(group.id);
        if (known !== undefined && known !== group.name) clashes.push(`${group.id}: «${known}» + «${group.name}»`);
        else names.set(group.id, group.name);
      }
    }
    expect(clashes, clashes.join('؛ ')).toEqual([]);
  });

  test('الدمج يعرض كل مدخل مرة واحدة', () => {
    const ids = GALLERY_GROUPS.flatMap((group) => group.items.map((item) => item.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(GALLERY_GROUPS.every((group) => group.items.length > 0)).toBe(true);
  });
});
