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
});
