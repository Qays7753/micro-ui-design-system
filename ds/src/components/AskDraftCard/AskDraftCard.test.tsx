import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { Money } from '../Money/index';
import { OpExpenseIcon } from '../../icons';
import { AskDraftCard } from './AskDraftCard';

afterEach(() => {
  cleanup();
});

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const ROWS = [
  { label: 'البند', value: <span>طباعة ملصقات</span> },
  { label: 'الصندوق', value: <Money value={7} /> },
  { label: 'التاريخ', value: '23/12/2026' },
];

describe('AskDraftCard (MICRO-ASK-CHAT-1.0 §5, القرار 84)', () => {
  it('§5.1 anatomy: surface, the header badge «لم يُحفظ», the ONE amount through Money, «تأكيد» full width + the two equal text buttons', () => {
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" icon={<OpExpenseIcon size={20} />} value={7} rows={ROWS}
        onPress={() => {}} onEdit={() => {}} onCancel={() => {}} />,
    );
    const card = container.querySelector('.mds-ask-draft-card') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.className).toContain('mds-ask-draft-card--pending');
    expect(screen.getByText(ar['askDraft.badgeUnsaved'].text)).not.toBeNull();
    // the amount rides Money — the card writes no color/sign of its own
    expect(card.querySelector('.mds-money')).not.toBeNull();
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe(ar['askDraft.confirm'].text);
    const secondaries = container.querySelectorAll('.mds-ask-draft-secondaries > *');
    expect(secondaries).toHaveLength(2);
    expect(screen.getByRole('button', { name: ar['askDraft.edit'].text })).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['askDraft.cancel'].text })).not.toBeNull();
    // the CSS contract: the surface tokens, no shadow (§5.1)
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    expect(css).toContain('background-color: var(--mds-color-surface)');
    expect(css).not.toMatch(/box-shadow(?!.*\/\*)/s);
  });

  it('ك8: two QUICK presses on «تأكيد» = ONE call', () => {
    const onPress = vi.fn();
    const { container } = render(<AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} onPress={onPress} />);
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    press(primary);
    press(primary);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('§5.1: a text value renders in title-section (up to two lines) — one prominent value only', () => {
    const { container } = render(
      <AskDraftCard title="إلغاء طلب" value="فستان سهرة — قماش ساتان" rows={ROWS} onPress={() => {}} />,
    );
    const text = container.querySelector('.mds-ask-draft-value--text') as HTMLElement;
    expect(text).not.toBeNull();
    expect(text.className).toContain('mds-type-title-section');
    expect(container.querySelector('.mds-ask-draft-value--amount')).toBeNull();
  });

  it('§5.2: the MISSING row paints edge to edge with «اختر» and blocks the confirm (the button says «أكمل الناقص» and opens the first missing)', () => {
    const onChoose = vi.fn();
    const rows = [
      { label: 'البند', value: 'طباعة ملصقات' },
      { label: 'الصندوق', state: 'missing' as const, onPress: onChoose },
    ];
    const onPress = vi.fn();
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} onPress={onPress} />,
    );
    const missing = container.querySelector('.mds-ask-draft-row--missing') as HTMLElement;
    expect(missing).not.toBeNull();
    expect(screen.getByText(ar['askDraft.choose'].text)).not.toBeNull();
    // §5.2: while a row is missing the card's badge reads «ناقص», never «لم يُحفظ»
    expect(screen.getByText(ar['askDraft.badgeMissing'].text)).not.toBeNull();
    expect(screen.queryByText(ar['askDraft.badgeUnsaved'].text)).toBeNull();
    // the CSS contract: edge to edge (stretch + the two negative margins,
    // NOT the row's 100% width that stops 32 short at the end edge) and
    // NO rounding of the band's own (بلا استدارة)
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    const missingRule = css.match(/\.mds-ask-draft-row--missing \{[^}]*\}/s)?.[0] ?? '';
    expect(missingRule).toContain('margin-inline: calc(-1 * var(--mds-space-16))');
    expect(missingRule).toContain('width: auto');
    expect(missingRule).not.toContain('border-radius');
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe(ar['askDraft.completeMissing'].text);
    press(primary);
    expect(onChoose).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('§5.2: the UNCERTAIN row shows its value with «تأكّد منه» and never blocks', () => {
    const onPress = vi.fn();
    const rows = [
      { label: 'التاريخ', value: '22/12/2026', state: 'uncertain' as const },
    ];
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} onPress={onPress} />,
    );
    const uncertain = container.querySelector('.mds-ask-draft-row--uncertain') as HTMLElement;
    expect(uncertain).not.toBeNull();
    expect(screen.getByText(ar['askDraft.confirmIt'].text)).not.toBeNull();
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe(ar['askDraft.confirm'].text);
    press(primary);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('§5.1: more than five rows fold to the first four + «كل التفاصيل ({count})»; the review rows stay visible ALWAYS', () => {
    const rows: { label: string; value: string; state?: 'missing' }[] =
      Array.from({ length: 8 }, (_, i) => ({ label: `صف ${i}`, value: `${i}` }));
    rows[7].state = 'missing' as const;
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} onPress={() => {}} />,
    );
    const rendered = container.querySelectorAll('.mds-ask-draft-row:not(.mds-ask-draft-row--all)');
    // the first four + the ALWAYS-visible missing row
    expect(rendered).toHaveLength(5);
    expect(screen.getByText(ar['askDraft.allDetails'].text.replace('{count}', '3'))).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-row--missing')).not.toBeNull();
  });

  it('ASK-2 (§4 البند 6): «الباقي» و«الموعد» لا يُطويان — يبقيان ظاهرين مع الناقص حين تُطوى الصفوف', () => {
    const rows = [
      { label: 'الثمن', value: '120.000' },
      { label: 'الزبون', value: 'سلمى الحوراني' },
      { label: 'التاريخ', value: 'اليوم' },
      { label: 'الصندوق', value: 'النقد' },
      { label: 'الباقي', value: '80.000', keep: true },
      { label: 'ملاحظة', value: 'توزيعة عرس' },
      { label: 'الموعد', value: '28/11', keep: true },
    ];
    const { container } = render(
      <AskDraftCard title="بيع بالدين" value="12.000" direction="in" rows={rows} onPress={() => {}} />,
    );
    const rendered = container.querySelectorAll('.mds-ask-draft-row:not(.mds-ask-draft-row--all)');
    // the first four + the two kept rows; «ملاحظة» alone folded
    expect(rendered).toHaveLength(6);
    expect(screen.getByText('الباقي')).not.toBeNull();
    expect(screen.getByText('الموعد')).not.toBeNull();
    expect(screen.queryByText('ملاحظة')).toBeNull();
    expect(screen.getByText(ar['askDraft.allDetails'].text.replace('{count}', '1'))).not.toBeNull();
  });

  it('§5.3 states: sending quiets everything («يحفظ…» + aria-busy), failed shows the line, unknown says «لم نتأكد» alone, offline disables the confirm', () => {
    const { container, rerender } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} state="sending" onPress={() => {}} />,
    );
    const card = container.querySelector('.mds-ask-draft-card') as HTMLElement;
    expect(card.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText(ar['askDraft.saving'].text)).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-secondaries')).toBeNull();

    rerender(<AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} state="failed" onPress={() => {}} />);
    expect(screen.getByText(ar['askDraft.failedLine'].text)).not.toBeNull();
    expect(screen.getByText(ar['askDraft.failedLine'].text).textContent).toContain('ولم تتغير أرقامك');
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe(ar['ask.retry'].text);
    // the failed line appears with NO shake (§5.7) — no shake KEYFRAME or
    // animation rule exists in the stylesheet
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    expect(css).not.toMatch(/animation[^;]*shake|@keyframes[^{]*shake/s);

    rerender(<AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} state="unknown" onPress={() => {}} />);
    expect(screen.getByText(ar['askDraft.badgeUnknown'].text)).not.toBeNull();
    // «لم يُحفظ» is NEVER shown before the check (§5.3)
    expect(screen.queryByText(ar['askDraft.badgeUnsaved'].text)).toBeNull();
    expect(screen.getByText(ar['askDraft.unknownLine'].text)).not.toBeNull();
    expect((container.querySelector('.mds-ask-draft-primary') as HTMLElement).textContent).toBe(ar['askDraft.verify'].text);

    rerender(<AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} state="offline" onPress={() => {}} />);
    const confirm = container.querySelector('.mds-ask-draft-primary button, .mds-ask-draft-primary') as HTMLButtonElement;
    expect(screen.getByText(ar['askDraft.offlineLine'].text)).not.toBeNull();
    expect(confirm.disabled).toBe(true);
  });

  it('§5.3 editing: «تم» + «تراجع عن التعديل» alone, and the prominent amount becomes an AmountField', () => {
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} state="editing" onPress={() => {}} onCancel={() => {}} />,
    );
    expect(screen.getByText(ar['askDraft.done'].text)).not.toBeNull();
    expect(screen.getByText(ar['askDraft.undoEdit'].text)).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-secondaries')).toBeNull();
    expect(container.querySelector('.mds-ask-draft-value-field input')).not.toBeNull();
  });

  it('§5.4 the receipt: saved folds to the 72-high row — the done mark, the sub-line, and «تراجع» at the end', () => {
    const onUndo = vi.fn();
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} state="saved" note="درج الكاش" onUndo={onUndo} />,
    );
    const receipt = container.querySelector('.mds-ask-draft-receipt') as HTMLElement;
    expect(receipt).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-mark--done')).not.toBeNull();
    expect(screen.getByText('حُفظ · درج الكاش')).not.toBeNull();
    press(screen.getByRole('button', { name: ar['askDraft.undo'].text }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    // the CSS contract: the receipt rides the presence.reflow + check-draw
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    expect(css).toContain('animation: mds-ask-draft-refold var(--mds-motion-presence-reflow)');
    expect(css).toContain('var(--mds-motion-check-draw)');
  });

  it('§5.4: the gray receipts — cancelled/undone carry NO «تراجع»; held/expired carry «افتحها»/«جهّزها»', () => {
    const { container, rerender } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} state="cancelled" onPress={() => {}} />,
    );
    expect(screen.getByText(ar['askDraft.receiptCancelled'].text)).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-mark--done')).toBeNull();
    expect(screen.queryByRole('button', { name: ar['askDraft.undo'].text })).toBeNull();

    rerender(<AskDraftCard title="تسجيل مصروف" value={7} state="held" onPress={() => {}} />);
    expect(screen.getByRole('button', { name: ar['askDraft.open'].text })).not.toBeNull();

    rerender(<AskDraftCard title="تسجيل مصروف" value={7} state="expired" onPress={() => {}} />);
    expect(screen.getByRole('button', { name: ar['askDraft.prepare'].text })).not.toBeNull();
  });

  it('§5.5 irreversible (القرار 6): the «لم يُنفَّذ» badge, the warning line, the action\'s own words on danger, «لا، ارجع», and ConfirmSheet before the call', () => {
    const onPress = vi.fn();
    const { container } = render(
      <AskDraftCard
        title="إلغاء طلب"
        value={20}
        irreversible
        actionLabel="ألغِ الطلب"
        rows={[{ label: 'الموعد', value: '28/12/2026' }]}
        onPress={onPress}
        onCancel={() => {}}
      />,
    );
    expect(screen.getByText(ar['askDraft.badgeNotDone'].text)).not.toBeNull();
    expect(screen.getByText(ar['askDraft.warningIrreversible'].text)).not.toBeNull();
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe('ألغِ الطلب');
    // D3 + R1/9 (31/12/2026): the irreversible action is the SOLID red button
    // (danger, filled), and it sits BELOW «رجوع»
    expect(primary.classList.contains('mds-button--danger')).toBe(true);
    expect(primary.classList.contains('mds-button--tone-filled')).toBe(true);
    const back = screen.getByRole('button', { name: ar['askDraft.back'].text });
    expect(back.compareDocumentPosition(primary) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // «رجوع» replaces «إلغاء», and «تعديل» is hidden
    expect(screen.queryByRole('button', { name: ar['askDraft.cancel'].text })).toBeNull();
    expect(screen.queryByRole('button', { name: ar['askDraft.edit'].text })).toBeNull();
    // the press opens ConfirmSheet first — the confirm there is the only call
    press(primary);
    expect(onPress).not.toHaveBeenCalled();
    const confirm = screen.getByRole('alertdialog');
    expect(confirm).not.toBeNull();
    const sheetConfirm = confirm.querySelector('button[class*="danger"]') as HTMLElement;
    expect(sheetConfirm).not.toBeNull();
    press(sheetConfirm);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('R5/3 + item 274: a string row value rides IsolatedText (a date is one unbreakable LTR run), and the rows and the header wrap', () => {
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={[{ label: 'التاريخ', value: '23/12/2026' }, { label: 'البند', value: 'طباعة' }]} onPress={() => {}} />,
    );
    const values = container.querySelectorAll('.mds-ask-draft-row-value');
    const date = values[0]!.querySelector('bdi.mds-isolated-value');
    expect(date?.getAttribute('dir')).toBe('ltr');
    expect(date?.textContent).toBe('23/12/2026');
    // a plain word stays plain text — no wrapper
    expect(values[1]!.querySelector('bdi')).toBeNull();
    expect(values[1]!.textContent).toBe('طباعة');
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-draft-row\s*\{[^}]*flex-wrap:\s*wrap/);
    expect(css).toMatch(/\.mds-ask-draft-header\s*\{[^}]*flex-wrap:\s*wrap/);
  });

  it('البند 300(2): شرح الصف («28/12») معزول كقيمة — لا ينقلب ولا ينكسر', () => {
    const { container } = render(
      <AskDraftCard title="3 أشياء للتأكيد" items={[{ icon: <OpExpenseIcon size={20} />, label: 'فعل', caption: '28/12', value: <Money value={45} /> }]} onPress={() => {}} />,
    );
    const caption = container.querySelector('.mds-ask-draft-row-caption') as HTMLElement;
    expect(caption.textContent).toBe('28/12');
    expect(caption.querySelector('bdi[dir="ltr"]')?.textContent).toBe('28/12');
  });

  it('§5.6 items: «تأكيد الكل ({count})» says the count, the first five show when eight, and the partial save paints its rows', () => {
    const onPress = vi.fn();
    const items = Array.from({ length: 8 }, (_, i) => ({
      icon: <OpExpenseIcon size={20} />,
      label: `فعل ${i}`,
      caption: 'سطر',
      value: <Money value={45} />,
    }));
    const { container, rerender } = render(
      <AskDraftCard title="3 أشياء للتأكيد" items={items} onPress={onPress} />,
    );
    const rows = container.querySelectorAll('.mds-ask-draft-row--item');
    expect(rows).toHaveLength(5);
    const primary = container.querySelector('.mds-ask-draft-primary') as HTMLElement;
    expect(primary.textContent).toBe(ar['askDraft.confirmAll'].text.replace('{count}', '8'));

    // the partial save: every row with its own result, «أعد محاولة الباقي»
    const partial = [
      { ...items[0], state: 'saved' as const },
      { ...items[1], state: 'failed' as const },
    ];
    rerender(<AskDraftCard title="حُفظ 2 من 3" items={partial} onPress={onPress} />);
    expect(container.querySelector('.mds-ask-draft-row-result--saved')).not.toBeNull();
    expect(container.querySelector('.mds-ask-draft-row-result--failed')).not.toBeNull();
    expect((container.querySelector('.mds-ask-draft-primary') as HTMLElement).textContent).toBe(
      ar['askDraft.retryRest'].text,
    );
  });

  it('§5.7: a value changed after an edit flashes on the value ALONE (motion.value.flash)', () => {
    const { container, rerender } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} rows={ROWS} onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-draft-value--flash')).toBeNull();
    rerender(<AskDraftCard title="تسجيل مصروف" value={8} rows={ROWS} onPress={() => {}} />);
    const flash = container.querySelector('.mds-ask-draft-value--flash');
    expect(flash).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AskDraftCard.css'), 'utf8');
    expect(css).toContain('animation: mds-value-flash var(--mds-motion-value-flash)');
  });

  it('the receipt\'s body press opens the underlying motion (onPress), and the state axis is complete', async () => {
    const onPress = vi.fn();
    const { container } = render(
      <AskDraftCard title="تسجيل مصروف" value={7} state="saved" note="درج الكاش" onPress={onPress} />,
    );
    press(container.querySelector('.mds-ask-draft-receipt-body') as HTMLElement);
    expect(onPress).toHaveBeenCalledTimes(1);
    // the states file carries the eleven states of §5.3
    const states = readFileSync(join(__dirname, 'AskDraftCard.states.ts'), 'utf8');
    for (const s of ['pending', 'editing', 'sending', 'saved', 'failed', 'unknown', 'offline', 'cancelled', 'undone', 'held', 'expired']) {
      expect(states).toContain(`'${s}'`);
    }
    await act(async () => {});
  });
});

describe('AskDraftCard — ASK-2', () => {
  it('لا تعليق من الكود يظهر للمستخدم في البطاقة', () => {
    const { container } = render(<AskDraftCard title="تسجيل مصروف" value="12.000" direction="out" onPress={() => {}} onEdit={() => {}} onCancel={() => {}} />);
    expect(container.textContent).not.toMatch(/[a-z]{3,}|\/\*/i);
  });
});

describe('AskDraftCard — عملية مثلها مسجّلة (ASK-2، 6ج)', () => {
  const card = (state: 'pending' | 'saved', open = vi.fn()) => (
    <AskDraftCard title="تسجيل مصروف" value="12.000" direction="out" state={state} previous={{ label: 'تغليف، من النقد،', time: 'اليوم 10:15 ص', onPress: open }} onPress={() => {}} onEdit={() => {}} onCancel={() => {}} />
  );
  it('يظهر السطر ويُفتح، والزر «سجّل عملية ثانية» بدل «تأكيد»', () => {
    const open = vi.fn();
    render(card('pending', open));
    fireEvent.click(screen.getByRole('button', { name: /سجّلت عملية مثلها/ }));
    expect(open).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'سجّل عملية ثانية' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'تأكيد' })).toBeNull();
  });
  it('بعد الحفظ يختفي', () => {
    const { container } = render(card('saved'));
    expect(container.textContent).not.toContain('سجّلت عملية مثلها');
  });
});
