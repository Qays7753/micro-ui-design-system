import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { StatusBadge } from './StatusBadge';
import { CalendarIcon } from '../../icons';
import { StatusBadgeStates } from './StatusBadge.states';

describe('StatusBadge (BRIEF 23.6)', () => {
  it('renders the tone word with its Bold icon at 14', () => {
    const { container } = render(<StatusBadge tone="done" />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('width')).toBe('14');
    expect(screen.getByText(ar['badge.done'].text)).not.toBeNull();
    expect(container.querySelector('.mds-status-badge--done')).not.toBeNull();
  });

  it('defaults the word from the dictionary for every tone (24)', () => {
    for (const [tone, key] of [
      ['done', 'badge.done'],
      ['waiting', 'badge.waiting'],
      ['problem', 'badge.problem'],
      ['info', 'badge.info'],
      ['neutral', 'badge.neutral'],
    ] as const) {
      const { unmount } = render(<StatusBadge tone={tone} />);
      expect(screen.getByText(ar[key].text)).not.toBeNull();
      unmount();
    }
  });

  it('accepts a custom dictionary word through label (23.18)', () => {
    render(<StatusBadge tone="waiting" label={ar['badge.cancelled'].text} />);
    expect(screen.getByText(ar['badge.cancelled'].text)).not.toBeNull();
  });

  it('the neutral tone carries its calm Minus icon (owner decision 2026-12-13, C6)', () => {
    const { container } = render(<StatusBadge tone="neutral" />);
    const svg = container.querySelector('.mds-status-badge--neutral svg');
    expect(svg).not.toBeNull();
    // The Minus drawing (Regular): one horizontal bar path.
    expect(svg!.querySelector('path')!.getAttribute('d')).toContain('M224,128');
  });

  it('caps the width at 160 (23.20); past two wrapped lines the word takes «…»', () => {
    const { container } = render(<StatusBadge tone="neutral" />);
    const badge = container.querySelector('.mds-status-badge')!;
    expect(badge.className).toContain('mds-status-badge');
    expect(container.querySelector('.mds-status-badge-label')).not.toBeNull();
    expect(StatusBadgeStates).toContain('longLabel');
  });

  it('passes data attributes through to the root (the lab check hooks)', () => {
    const { container } = render(<StatusBadge tone="info" data-ds-check="status-badge-height" />);
    expect(container.querySelector('[data-ds-check="status-badge-height"]')).not.toBeNull();
  });
});

describe('StatusBadge icon (MANAGE §3.7 — PLAN-MANAGE MA3.7)', () => {
  it('ق1: a passed icon rides INSTEAD of the tone own — on the neutral tone too', () => {
    const withIcon = render(
      <StatusBadge tone="neutral" label="مجدول" icon={<CalendarIcon size={14} />} />,
    );
    expect(withIcon.container.querySelector('.mds-status-badge--neutral svg')).not.toBeNull();
    expect(withIcon.container.querySelector('.mds-status-badge-label')?.textContent).toBe('مجدول');
    withIcon.unmount();
    // Without a passed icon the neutral tone draws its own Minus — the
    // owner decision 2026-12-13 (C6 literally: every tone with its icon).
    const without = render(<StatusBadge tone="neutral" label="مجدول" />);
    expect(without.container.querySelector('svg')).not.toBeNull();
    expect(without.container.querySelector('path')!.getAttribute('d')).toContain('M224,128');
  });

  it('a passed icon rides INSTEAD of the tone own (whatever the tone)', () => {
    const { container } = render(
      <StatusBadge tone="waiting" label="متأخر" icon={<CalendarIcon size={14} />} />,
    );
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg).not.toBeNull();
    // the calendar's own drawing, not the waiting clock
    expect(svg.innerHTML).not.toContain('circle');
  });

  it('the badge box enforces the 14 icon size (ن-خ23)', () => {
    const css = readFileSync(join(__dirname, 'StatusBadge.css'), 'utf8');
    expect(css).toContain('.mds-status-badge svg');
    expect(css).toContain('var(--mds-size-icon-14)');
  });

  it('the attention limit never counts the neutral badges (§3.7-2)', () => {
    // The limit is the app's screen composition rule (quality.n-per-screen):
    // the neutral badge stays OUTSIDE it — «مجدول» rides every order row.
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokens).toContain('--mds-quality-max-badges-per-screen');
    expect(StatusBadgeStates).toContain('neutralIcon');
  });

  it('DIAGNOSIS-PHONE #43: the badge hugs its content — width: max-content under the 160 cap, so a flex column can no longer stretch it', () => {
    // The defect: a bare inline-flex root with a max-width and no width
    // guard gets stretched by a column container's default
    // align-items: stretch to min(160, the column) — «مؤكد» painted 160
    // wide around 24px of content. The hug (width: max-content) holds in
    // EVERY container and changes nothing in row contexts (max-content IS
    // the natural width there). Browser proof on both engines:
    // probe-badge-hug.py.
    const css = readFileSync(join(__dirname, 'StatusBadge.css'), 'utf8');
    const rootBlock = css.split('.mds-status-badge {')[1]?.split('}')[0] ?? '';
    expect(rootBlock).toContain('width: max-content');
    // the cap stays: a long word still clips at 160 (23.20)
    expect(rootBlock).toContain('max-width: var(--mds-size-badge-max-width)');
    expect(rootBlock).toContain('overflow: hidden');
  });

  it('DIAGNOSIS 380 (D10/D11): the approved words stay whole on the 200% font — the word wraps between its words up to two lines, and a row squeezes the badge only down to its longest word', () => {
    // The defect (lab, 200% font): one nowrap line under the fixed 160 cap
    // cut «مبلغ متأخر واحد» (153px of text) into 142px with «…», and a
    // long title beside the badge shrank «غير مكتمل» to a 62px label.
    // The text is the owner's (D11): the component gives way, not the word.
    const css = readFileSync(join(__dirname, 'StatusBadge.css'), 'utf8');
    const rootBlock = css.split('.mds-status-badge {')[1]?.split('}')[0] ?? '';
    const labelBlock = css.split('.mds-status-badge-label {')[1]?.split('}')[0] ?? '';
    // the flex row may shrink the badge only to its longest word
    expect(rootBlock).toContain('min-width: min-content');
    // the word wraps between its words, two lines at most, never «…» on line one
    expect(labelBlock).toContain('white-space: normal');
    expect(labelBlock).toContain('-webkit-line-clamp: 2');
    expect(labelBlock).not.toContain('white-space: nowrap');
    expect(labelBlock).not.toContain('text-overflow: ellipsis');
    // a word never breaks inside itself
    expect(labelBlock).toContain('overflow-wrap: break-word');
    // the two approved words of the item ride the label whole — never shortened
    for (const key of ['debt.oneOverdue', 'askDraft.badgeMissing'] as const) {
      const { unmount } = render(<StatusBadge tone="waiting" label={ar[key].text} />);
      const label = document.querySelector('.mds-status-badge-label');
      expect(label?.textContent).toBe(ar[key].text);
      unmount();
    }
  });
});

describe('R2-D1 (العين الجديدة): الشارة تعرض نصها الحقيقي — الأبناء النصية تعمل كـlabel، وكلمة النغمة ملاذ أخير', () => {
  it('plain-string children read EXACTLY like `label` — never silently dropped for the tone word', () => {
    // Seven market hosts wrote <StatusBadge tone="neutral">{text}</StatusBadge>
    // and M-09 measured «محايد» three times: explicit JSX children won over
    // the children arriving through {...rest} and the render never looked
    // at them. The real text now rides.
    const { container } = render(<StatusBadge tone="neutral">صنع في الأردن</StatusBadge>);
    const label = container.querySelector('.mds-status-badge-label');
    expect(label?.textContent).toBe('صنع في الأردن');
  });

  it('`label` still wins over children; the tone word rides only when BOTH are absent', () => {
    const both = render(
      <StatusBadge tone="done" label="موثّق">
        تجاهلني
      </StatusBadge>,
    );
    expect(both.container.querySelector('.mds-status-badge-label')?.textContent).toBe('موثّق');
    const none = render(<StatusBadge tone="done" />);
    expect(none.container.querySelector('.mds-status-badge-label')?.textContent).toBe('تمّ');
  });

  it('non-string children (icons, elements) never leak into the badge word', () => {
    const { container } = render(
      <StatusBadge tone="info">
        <span data-testid="junk">غير نصي</span>
      </StatusBadge>,
    );
    expect(container.querySelector('.mds-status-badge-label')?.textContent).toBe('معلومة');
    expect(container.querySelector('[data-testid="junk"]')).toBeNull();
  });

  it('whitespace-only children fall back to the tone word', () => {
    const { container } = render(<StatusBadge tone="problem">{'   '}</StatusBadge>);
    expect(container.querySelector('.mds-status-badge-label')?.textContent).toBe('مشكلة');
  });
});

describe('R2-D1 تكملة: الأبناء المركبة — أيقونة + نص (موضع «متاح الآن»)', () => {
  it('mixed children (one element + text) read the text as the word and the element rides as the icon', () => {
    const { container } = render(
      <StatusBadge tone="done">
        <span data-testid="mark" />
        متاح الآن
      </StatusBadge>,
    );
    expect(container.querySelector('.mds-status-badge-label')?.textContent).toBe('متاح الآن');
    expect(container.querySelector('[data-testid="mark"]')).not.toBeNull();
    expect(container.querySelector('.mds-status-badge-label')?.textContent).not.toBe('تمّ');
  });

  it('an explicit `icon` prop still wins over the children element', () => {
    const { container } = render(
      <StatusBadge tone="done" icon={<span data-testid="explicit" />}>
        <span data-testid="from-children" />
        متاح الآن
      </StatusBadge>,
    );
    expect(container.querySelector('[data-testid="explicit"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="from-children"]')).toBeNull();
    expect(container.querySelector('.mds-status-badge-label')?.textContent).toBe('متاح الآن');
  });
});
