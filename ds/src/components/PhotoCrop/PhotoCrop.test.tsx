import { describe, expect, it } from 'vitest';
import { clampView, fromValue, toValue, zoomAt } from './PhotoCrop.math';

const boxes = [
  { naturalWidth: 760, naturalHeight: 1000, stage: 360, frame: 296 },
  { naturalWidth: 2000, naturalHeight: 300, stage: 320, frame: 272 },
  { naturalWidth: 300, naturalHeight: 300, stage: 390, frame: 296 },
];

describe('PhotoCrop', () => {
  it('لا فراغ: المربع داخل الصورة دائماً', () => {
    for (const box of boxes)
      for (const zoom of [0, 1, 1.7, 3, 9])
        for (const dx of [-9999, -40, 0, 9999])
          for (const dy of [-9999, 13, 9999]) {
            const v = toValue(clampView({ zoom, dx, dy }, box), box);
            expect(v.x).toBeGreaterThanOrEqual(0);
            expect(v.y).toBeGreaterThanOrEqual(0);
            expect(v.x + v.size).toBeLessThanOrEqual(box.naturalWidth + 1e-6);
            expect(v.y + v.size).toBeLessThanOrEqual(box.naturalHeight + 1e-6);
            expect(v.zoom).toBeGreaterThanOrEqual(1);
            expect(v.zoom).toBeLessThanOrEqual(3);
          }
  });
  it('الموضع يرجع كما حُفظ', () => {
    const box = boxes[0]!;
    const view = clampView({ zoom: 2, dx: 60, dy: -90 }, box);
    const back = fromValue(toValue(view, box), box);
    expect(back.dx).toBeCloseTo(60);
    expect(back.dy).toBeCloseTo(-90);
  });
  it('التكبير حول نقطة يبقيها مكانها', () => {
    expect(zoomAt({ zoom: 1, dx: 0, dy: 0 }, 2, 50, 20)).toEqual({ zoom: 2, dx: -50, dy: -20 });
  });
});
