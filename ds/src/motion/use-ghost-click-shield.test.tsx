/**
 * use-ghost-click-shield.test.tsx — البند 120: النقرة المصنّعة بعد رجوع
 * الشاشة تسقط على بلاطة قسم. الدرع يبتلع كل click بلا زوج pointerdown
 * على الطبقة، ويمرر نقرات لمساتها الحقيقية (زوجها مسجل) ونقرات
 * المحركات بلا ختم معرف بعد هبوط حديث.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useGhostClickShield } from './use-ghost-click-shield';

function Host({ onTile }: { onTile: () => void }) {
  const shield = useGhostClickShield(true);
  return (
    <div ref={shield} data-testid="layer">
      <button type="button" onClick={onTile}>بلاطة قسم</button>
    </div>
  );
}

describe('useGhostClickShield (البند 120 — نمط #34 على طبقات الانتقال)', () => {
  it('يبتلع النقرة بلا زوجها: معرف لم يهبط على هذه الطبقة إطلاقاً', () => {
    const onTile = vi.fn();
    render(<Host onTile={onTile} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    // سلّح الدرع أولاً بلمسة حقيقية أخرى (معرف 3) — البيئة حية
    fireEvent.pointerDown(tile, { pointerId: 3, pointerType: 'touch', isPrimary: true });
    // النقرة المصنّعة: معرف 7 لم يهبط هنا أبداً (لمسة الشاشة الخارجة)
    fireEvent.click(tile, { pointerId: 7 });
    expect(onTile).toHaveBeenCalledTimes(1); // نقرة الزوج الحقيقي (3) وحدها عبرت
    // والالتقاط منع المصنّعة قبل معالجات التطبيق ومنع سلوكها الافتراضي
    const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'pointerId', { value: 9 });
    const ok = !tile.dispatchEvent(ev);
    expect(onTile).toHaveBeenCalledTimes(1);
    expect(ok).toBe(true); // preventDefault نفذ (cancelable وردت false)
  });

  it('يمرر لمسة المستخدم الحقيقية: هبوطها على الطبقة نفسها قبل نقرتها', () => {
    const onTile = vi.fn();
    render(<Host onTile={onTile} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.pointerDown(tile, { pointerId: 1, pointerType: 'touch', isPrimary: true });
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    Object.defineProperty(click, 'pointerId', { value: 1 });
    tile.dispatchEvent(click);
    expect(onTile).toHaveBeenCalledTimes(1);
  });

  it('يمرر نقرات المحرك بلا ختم معرف بعد هبوط حديث على الطبقة (ويبكِت)', () => {
    const onTile = vi.fn();
    render(<Host onTile={onTile} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.pointerDown(tile, { pointerId: 1, pointerType: 'touch', isPrimary: true });
    // click بلا pointerId أصلاً (كما تبنيه المحركات التي لا تختم)
    fireEvent.click(tile);
    expect(onTile).toHaveBeenCalledTimes(1);
  });

  it('نمط #34 بالاسم: نقرة زوجها هبط في الطبقة ثم فُكِّك عند تبديل الشاشات — تُبتلع', () => {
    // المشهد المقيس 4/4 (البند 120): الهبوط الحقيقي على زر الرجوع (في
    // الطبقة ذاتها قبل التبديل)، ثم الطبقة تبدّل محتواها فيُفكّ الزر،
    // ثم تصل النقرة المصنّعة بمعرف الزوج نفسه على بلاطة الشاشة الجديدة.
    const onOld = vi.fn();
    const onTile = vi.fn();
    const Layer = ({ phase }: { phase: 'old' | 'next' }) => {
      const shield = useGhostClickShield(true);
      return (
        <div ref={shield} data-testid="layer">
          {phase === 'old' ? (
            <button key="back" type="button" onClick={onOld}>رجوع إلى السوق</button>
          ) : (
            <button key="tile" type="button" onClick={onTile}>بلاطة قسم</button>
          )}
        </div>
      );
    };
    const { rerender } = render(<Layer phase="old" />);
    const back = screen.getByRole('button', { name: 'رجوع إلى السوق' });
    // اللمسة الحقيقية الأولى: هبوطها على زر الرجوع في الطبقة نفسها
    fireEvent.pointerDown(back, { pointerId: 5, pointerType: 'touch', isPrimary: true });
    // التبديل: رياكت يفكّ زر الرجوع ويركّب البلاطة في الطبقة ذاتها
    rerender(<Layer phase="next" />);
    expect(screen.queryByRole('button', { name: 'رجوع إلى السوق' })).toBeNull();
    const freshTile = screen.getByRole('button', { name: 'بلاطة قسم' });
    // النقرة المصنّعة بمعرف الزوج نفسه تسقط على البلاطة — تُبتلع
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    Object.defineProperty(click, 'pointerId', { value: 5 });
    freshTile.dispatchEvent(click);
    expect(onTile).not.toHaveBeenCalled();
  });

  it('خارج نافذة الانتقال (active=false): لا حكم أصلاً — نقرات jsdom الخالصة تمر', () => {
    const onTile = vi.fn();
    const Off = () => {
      const shield = useGhostClickShield(false);
      return (
        <div ref={shield} data-testid="layer">
          <button type="button" onClick={onTile}>بلاطة قسم</button>
        </div>
      );
    };
    render(<Off />);
    fireEvent.click(screen.getByRole('button', { name: 'بلاطة قسم' }), { pointerId: 7 });
    expect(onTile).toHaveBeenCalledTimes(1);
  });

  it('بيئة بلا هبوط مؤشر حي (jsdom بلا pointerdown) داخل النافذة: النقرات تمر كما في Sheet (#17)', () => {
    // الدرع لا يسلّح إلا بعد أول هبوط يُرى — بيئة النقر الخالص (اختبارات
    // jsdom التي ترسل click وحده) يمر مسارها كما قرر Sheet للمحيط نفسه.
    const onTile = vi.fn();
    render(<Host onTile={onTile} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.click(tile, { pointerId: 11 });
    fireEvent.click(tile);
    expect(onTile).toHaveBeenCalledTimes(2);
  });

  it('سلسلة المتصفح الحقيقية (كروميوم، المسبار dbg): mousedown يسلّح والمصنّعة بمعرف زوجها تُبتلع', () => {
    // القياس 4/4 (probe-120-ghost-shielded-dbg): السلسلة المصنّعة داخل
    // الـ48ms هي mousedown→mouseup→click على بلاطة الشاشة الداخلة،
    // والنقرة بمعرف لمسة الرجوع نفسها (pid=5) لا زوج له على الطبقة —
    // mousedown يسلّح (المحيط حي) ثم النقرة تُبتلع قبل معالجات التطبيق.
    const onTile = vi.fn();
    render(<Host onTile={onTile} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.mouseDown(tile);
    fireEvent.mouseUp(tile);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    Object.defineProperty(click, 'pointerId', { value: 5 });
    tile.dispatchEvent(click);
    expect(onTile).not.toHaveBeenCalled();
    // والتسليح باقٍ: نقرة أخرى بلا معرف بعد سلسلة حية بلا هبوط مؤشر
    // موصول (لا زوج) تُبتلع أيضاً — لا عودة إلى الخالص بعد أول هبوط حي
    fireEvent.click(tile);
    expect(onTile).not.toHaveBeenCalled();
  });

  it('محرك بلا ختم معرف: نقرة بلا معرف بعد هبوط فُكِّك عنصره — تُبتلع (نظير ويبكِت)', () => {
    // هبوط الزوج على الشاشة الخارجة ثم فُكّك معها — والنقرة المصنّعة بلا
    // معرف تسقط على الشاشة الداخلة: قناع «الهبوط الحديث الموصول» يرفضها
    // لأن عنصر آخر هبوط فُكِّك (وليس لأن الزمن انقضى).
    const onOld = vi.fn();
    const onTile = vi.fn();
    const Layer = ({ phase }: { phase: 'old' | 'next' }) => {
      const shield = useGhostClickShield(true);
      return (
        <div ref={shield} data-testid="layer">
          {phase === 'old' ? (
            <button key="back" type="button" onClick={onOld}>رجوع إلى السوق</button>
          ) : (
            <button key="tile" type="button" onClick={onTile}>بلاطة قسم</button>
          )}
        </div>
      );
    };
    const { rerender } = render(<Layer phase="old" />);
    fireEvent.pointerDown(screen.getByRole('button', { name: 'رجوع إلى السوق' }),
      { pointerId: 1, pointerType: 'touch', isPrimary: true });
    rerender(<Layer phase="next" />);
    // النقرة المصنّعة: بلا معرف أصلاً كما تبنيها محركات بلا ختم
    fireEvent.click(screen.getByRole('button', { name: 'بلاطة قسم' }));
    expect(onTile).not.toHaveBeenCalled();
  });
});
