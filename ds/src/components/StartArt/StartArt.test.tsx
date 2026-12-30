import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartArt } from './StartArt';

describe('StartArt', () => {
  it('الترحيب سبعة أجزاء، ووصف واحد', () => {
    const { container } = render(<StartArt scene="welcome" label="وصف" />);
    expect(container.querySelectorAll('.mds-start-art-tile svg')).toHaveLength(7);
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });
  it('الصندوق بلا أي كلمة عليه (بلا projectName)', () => {
    const { container } = render(<StartArt scene="project" label="وصف" />);
    expect(container.textContent?.trim()).toBe('');
    expect(container.querySelector('text')).toBeNull();
  });
  it('الاسم على بطاقة الصندوق داخل الرسم (نموذج J06)', () => {
    const { container } = render(<StartArt scene="project" label="وصف" projectName="Zman Greens" />);
    const t = container.querySelector('text');
    expect(t?.textContent).toBe('Zman Greens');
    /* البطاقة داخل مجموعة الرسم (تحويلها 52/-4 بحجم 1.09) —
       فتتمركز على وجه الصندوق وتتقلص معه. */
    expect(t?.getAttribute('x')).toBe('131');
  });
  it('paused', () => {
    render(<StartArt scene="driver" label="وصف" paused />);
    expect(screen.getByRole('img').className).toContain('mds-start-art--paused');
  });
  it('mode (جولة المكوّنات): fixed بلا صنف، shrink وfill بصنفهما', () => {
    const { container, rerender } = render(<StartArt scene="welcome" label="وصف" />);
    expect(container.querySelector('.mds-start-art')?.className ?? '').not.toMatch(/mds-start-art--(shrink|fill)/);
    rerender(<StartArt scene="browser" label="وصف" mode="shrink" />);
    expect(screen.getByRole('img').className).toContain('mds-start-art--shrink');
    rerender(<StartArt scene="welcome" label="وصف" mode="fill" />);
    expect(screen.getByRole('img').className).toContain('mds-start-art--fill');
    expect(screen.getByRole('img').className).not.toContain('mds-start-art--shrink');
  });
  it('mode في CSS: الحدود 46/38/34 على shrink وحده وfill بلا حد (كانت media في المحاكي)', () => {
    const css = readFileSync(join(__dirname, 'StartArt.css'), 'utf8');
    expect(css).toMatch(/\.mds-start-art--shrink \{[^}]*max-block-size: 46%/);
    expect(css).toMatch(/\(max-height: 700px\) \{\s*\.mds-start-art--shrink \{[^}]*38%/);
    expect(css).toMatch(/\(max-height: 660px\) \{\s*\.mds-start-art--shrink \{[^}]*34%/);
    expect(css).toMatch(/\.mds-start-art--fill \{[^}]*flex: 1 0 var\(--mds-size-start-art-welcome-min\)[^}]*max-block-size: none/);
  });
});
