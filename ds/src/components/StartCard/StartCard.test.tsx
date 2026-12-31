import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StartCard } from './StartCard';

const ART = (
  <svg viewBox="0 0 60 60" data-testid="art">
    <rect width="60" height="60" />
  </svg>
);

describe('StartCard (micro-final/2-start §11.1)', () => {
  it('renders label and line exactly once in choice', () => {
    render(<StartCard label="صاحب مشروع" line="افتح مشروعك وادِر فلوسك" art={ART} />);
    expect(screen.getAllByText('صاحب مشروع')).toHaveLength(1);
    expect(screen.getAllByText('افتح مشروعك وادِر فلوسك')).toHaveLength(1);
  });

  it('is a single button — the whole card presses', () => {
    const onPress = vi.fn();
    render(<StartCard label="خيار" line="سطر" art={ART} onPress={onPress} />);
    fireEvent.click(screen.getByRole('button', { name: /خيار/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('choice carries aria-pressed reflecting selection', () => {
    const { rerender } = render(<StartCard label="خيار" line="سطر" art={ART} selected={false} />);
    expect(screen.getByRole('button', { name: /خيار/ }).getAttribute('aria-pressed')).toBe('false');
    rerender(<StartCard label="خيار" line="سطر" art={ART} selected />);
    expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe('true');
  });

  it('selected paints the chosen classes (§11.1: brand-selected-bg وحد 2)', () => {
    const { container } = render(<StartCard label="خيار" line="سطر" art={ART} selected />);
    const root = container.querySelector('.mds-start-card');
    expect(root?.className).toContain('mds-start-card--selected');
  });

  it('choice always paints the 24 mark box, tile never does', () => {
    const { container, rerender } = render(<StartCard label="خيار" line="سطر" art={ART} />);
    expect(container.querySelector('.mds-start-card-mark')).toBeTruthy();
    rerender(<StartCard variant="tile" label="بلاطة" line="سطر" art={ART} />);
    expect(container.querySelector('.mds-start-card-mark')).toBeNull();
  });

  it('tile rides its own variant class (الرسم أعلى والنص أسفل)', () => {
    const { container } = render(<StartCard variant="tile" label="بلاطة" line="سطر" art={ART} />);
    const root = container.querySelector('.mds-start-card');
    expect(root?.className).toContain('mds-start-card--tile');
    expect(root?.getAttribute('aria-pressed')).toBeNull();
  });

  it('ع7 (audit): the art element class matches the CSS selectors — --choice/--tile on both sides', () => {
    const css = readFileSync(join(__dirname, 'StartCard.css'), 'utf8');
    for (const variant of ['choice', 'tile'] as const) {
      const { container } = render(
        <StartCard variant={variant} label="خيار" line="سطر" art={<span />} />,
      );
      const art = container.querySelector(`.mds-start-card-art--${variant}`);
      expect(art).toBeTruthy();
      expect(css).toContain(`.mds-start-card-art--${variant}`);
    }
  });

  it('ع7: tile rides the model J07 — space-between, art 60 box, min 172', () => {
    const css = readFileSync(join(__dirname, 'StartCard.css'), 'utf8');
    expect(css).toMatch(/\.mds-start-card--tile \{[\s\S]*?justify-content: space-between/);
    expect(css).toMatch(/\.mds-start-card-art--tile \{[\s\S]*?block-size: var\(--mds-size-start-card-art\)/);
    expect(css).not.toContain('aspect-ratio: 16 / 9');
  });

  it('forwards press through the art area too (the card is one button)', () => {
    const onPress = vi.fn();
    const { container } = render(<StartCard label="خيار" line="سطر" art={ART} onPress={onPress} />);
    fireEvent.click(container.querySelector('.mds-start-card-art') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
  it('disabled: الزر معطّل بلا onPress، وhasOwnProperty يمنع تمرير undefined (23.24(15))', () => {
    const onPress = vi.fn();
    const { rerender } = render(<StartCard label="خيار" line="سطر" art={ART} disabled onPress={onPress} />);
    const btn = screen.getByRole('button', { name: /خيار/ }) as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
    fireEvent.click(btn);
    expect(onPress).not.toHaveBeenCalled();
    rerender(<StartCard label="خيار" line="سطر" art={ART} onPress={onPress} />);
    fireEvent.click(screen.getByRole('button', { name: /خيار/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
  it('جولة المكوّنات — J05 حرفياً: الفجوة 14 والحشو 0/16 وبلا فجوة بين الاسم والسطر، ومربع 24 بألوان النموذج', () => {
    const css = readFileSync(join(__dirname, 'StartCard.css'), 'utf8');
    expect(css).toMatch(/\.mds-start-card--choice \{[^}]*gap: var\(--mds-space-14\)[^}]*padding: 0 var\(--mds-space-16\)/);
    expect(css).toMatch(/\.mds-start-card-text \{[^}]*gap: 0/);
    expect(css).toMatch(/\.mds-start-card-mark \{[^}]*border: var\(--mds-border-field\) solid var\(--mds-color-border-field\)/);
    expect(css).toMatch(/\.mds-start-card--selected \.mds-start-card-mark \{[^}]*background: var\(--mds-color-brand-anchor\)/);
    expect(css).toMatch(/\.mds-start-card-line \{[^}]*font-weight: var\(--mds-type-label-weight\)/);
  });
  it('art كصورة: تدخل صندوق الرسم --choice وتُقاس منه (المحاكاة تمرر img)', () => {
    const { container } = render(<StartCard label="خيار" line="سطر" art={<img src="x.svg" alt="" />} />);
    const box = container.querySelector('.mds-start-card-art--choice');
    expect(box).not.toBeNull();
    expect(box?.querySelector('img')).not.toBeNull();
  });
});

describe('جولة الإصلاح (ب14): بطاقة J07 كما النموذج', () => {
  const css = readFileSync(join(__dirname, 'StartCard.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  it('the tile line is the model caption (13/20, normal weight), not the choice label', () => {
    const block = css.slice(css.indexOf('.mds-start-card--tile .mds-start-card-line {'));
    const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'));
    expect(body).toContain('font-size: var(--mds-type-caption-size);');
    expect(body).toContain('line-height: var(--mds-type-caption-line);');
    expect(body).toContain('font-weight: var(--mds-type-caption-weight);');
  });
});
