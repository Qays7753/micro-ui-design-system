import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartArt } from './StartArt';

describe('StartArt', () => {
  it('الترحيب سبعة أجزاء، ووصف واحد', () => {
    const { container } = render(<StartArt scene="welcome" label="وصف" />);
    expect(container.querySelectorAll('.mds-start-art-tile svg')).toHaveLength(7);
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });
  it('الصندوق بلا أي كلمة عليه', () => {
    const { container } = render(<StartArt scene="project" label="وصف" />);
    expect(container.textContent?.trim()).toBe('');
    expect(container.querySelector('text')).toBeNull();
  });
  it('paused', () => {
    render(<StartArt scene="driver" label="وصف" paused />);
    expect(screen.getByRole('img').className).toContain('mds-start-art--paused');
  });
});
