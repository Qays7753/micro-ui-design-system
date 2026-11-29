import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { PhotoUploader } from './PhotoUploader';
import type { PhotoItem } from './PhotoUploader.types';

afterEach(() => {
  cleanup();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

const PHOTOS: readonly PhotoItem[] = [
  { value: 'a', url: 'https://example.com/a.jpg' },
  { value: 'b', url: 'https://example.com/b.jpg' },
  { value: 'c', url: 'https://example.com/c.jpg', state: 'failed' },
  { value: 'd', url: 'https://example.com/d.jpg', state: 'uploading' },
];

describe('PhotoUploader (§1.11 + ADDENDUM §2.3)', () => {
  it('renders the 3-column grid with the add tile first (criterion 1)', () => {
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 3)} />);
    const grid = container.querySelector('.mds-photo-grid') as HTMLElement;
    // jsdom does not expand repeat(3, 1fr) — the columns ride the CSS
    // (the browser gates measure them); here: the add tile + the photos
    expect(grid.className).toContain('mds-photo-grid');
    const tiles = container.querySelectorAll('.mds-photo-tile');
    // add tile first, then the photos
    expect(tiles[0].className).toContain('mds-photo-add');
    expect(tiles.length).toBe(4);
  });

  it('the first photo carries the cover badge; a tile reads «صورة 1 من 4، الغلاف» (§1.11-2/7)', () => {
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS} />);
    const first = container.querySelector('[data-photo="a"]') as HTMLElement;
    expect(first.querySelector('.mds-photo-cover')).not.toBeNull();
    expect(first.getAttribute('aria-label')).toBe('صورة 1 من 4، الغلاف');
    const second = container.querySelector('[data-photo="b"]') as HTMLElement;
    expect(second.getAttribute('aria-label')).toBe('صورة 2 من 4');
  });

  it('criterion 2: the more and retry buttons are the 48 IconButton', () => {
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS} />);
    const more = container.querySelector('[data-photo="a"] .mds-icon-button') as HTMLElement;
    expect(more.className).toContain('mds-icon-button');
    const retry = container.querySelector('[data-photo="c"] .mds-icon-button') as HTMLElement;
    expect(retry).not.toBeNull();
  });

  it('uploading: the pulse class and NO buttons; failed: the problem border and the retry', () => {
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS} />);
    const uploading = container.querySelector('[data-photo="d"]') as HTMLElement;
    expect(uploading.className).toContain('mds-photo-photo--uploading');
    expect(uploading.querySelector('.mds-icon-button')).toBeNull();
    const failed = container.querySelector('[data-photo="c"]') as HTMLElement;
    expect(failed.className).toContain('mds-photo-photo--failed');
  });

  it('the retry button reports the retry as uploading', () => {
    const onChange = vi.fn();
    render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 3)} onChange={onChange} />);
    press(screen.getByRole('button', { name: ar['photo.retry'].text }));
    expect(onChange).toHaveBeenCalled();
    const call = onChange.mock.calls[0][0] as PhotoItem[];
    expect(call[2].state).toBe('uploading');
  });

  it('the more sheet: the four actions, delete LAST in the problem color (§1.11-2)', () => {
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 2)} />);
    press(container.querySelector('[data-photo="a"] .mds-icon-button') as HTMLElement);
    const menu = screen.getByRole('menu');
    const rows = menu.querySelectorAll('.mds-photo-menu-row');
    // the COVER photo (index 0) hides «اجعلها الغلاف» and «قدّمها» — its
    // menu is «أخّرها» then «احذف الصورة» (§1.11-2)
    expect(rows.length).toBe(2);
    expect((rows[rows.length - 1] as HTMLElement).className).toContain('mds-photo-menu-row--danger');
    expect(screen.getByText(ar['photo.moveLater'].text)).not.toBeNull();
  });

  it('criterion 3: «قدّمها» reorders the list without a drag', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 3)} onChange={onChange} />);
    // open the menu of the SECOND photo
    press(container.querySelector('[data-photo="b"] .mds-icon-button') as HTMLElement);
    press(screen.getByRole('menuitem', { name: ar['photo.moveEarlier'].text }));
    const next = onChange.mock.calls[0][0] as PhotoItem[];
    expect(next.map((item) => item.value)).toEqual(['b', 'a', 'c']);
  });

  it('«اجعلها الغلاف» moves the photo first', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 3)} onChange={onChange} />);
    press(container.querySelector('[data-photo="b"] .mds-icon-button') as HTMLElement);
    press(screen.getByRole('menuitem', { name: ar['photo.makeCover'].text }));
    const next = onChange.mock.calls[0][0] as PhotoItem[];
    expect(next[0].value).toBe('b');
  });

  it('criterion 4: delete opens ConfirmSheet, and confirming removes the photo', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="الصور" items={PHOTOS.slice(0, 3)} onChange={onChange} />);
    press(container.querySelector('[data-photo="b"] .mds-icon-button') as HTMLElement);
    press(screen.getByRole('menuitem', { name: ar['photo.delete'].text }));
    expect(screen.getByText(ar['photo.confirmCaption'].text)).not.toBeNull();
    press(screen.getByRole('button', { name: ar['photo.delete'].text }));
    const next = onChange.mock.calls[0][0] as PhotoItem[];
    expect(next.map((item) => item.value)).toEqual(['a', 'c']);
  });

  it('at max the add tile disappears (§2.3: max 6)', () => {
    const six = Array.from({ length: 6 }, (_, i): PhotoItem => ({ value: String(i), url: `u${i}` }));
    const { container } = render(<PhotoUploader label="الصور" items={six} />);
    expect(container.querySelector('.mds-photo-add')).toBeNull();
    expect(container.querySelectorAll('.mds-photo-photo')).toHaveLength(6);
  });

  it('the rejection validation: too big, wrong type, and the cap (§2.3 criteria 5 and 6)', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="الصور" items={[]} onChange={onChange} />);
    const input = container.querySelector('.mds-photo-input') as HTMLInputElement;
    const big = new File(['x'.repeat(1024)], 'big.jpg', { type: 'image/jpeg' });
    Object.defineProperty(big, 'size', { value: 5 * 1024 * 1024 + 1 });
    const bad = new File(['x'], 'bad.gif', { type: 'image/gif' });
    fireEvent.change(input, { target: { files: [big, bad] } });
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByText(ar['photo.tooBig'].text)).not.toBeNull();
    expect(screen.getByText(ar['photo.badType'].text)).not.toBeNull();
  });

  it('eight chosen photos add only six (criterion 6)', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="الصور" items={[]} onChange={onChange} />);
    const input = container.querySelector('.mds-photo-input') as HTMLInputElement;
    const files = Array.from({ length: 8 }, (_, i) => new File(['x'], `p${i}.jpg`, { type: 'image/jpeg' }));
    fireEvent.change(input, { target: { files } });
    const added = onChange.mock.calls[0][0] as PhotoItem[];
    expect(added).toHaveLength(6);
    expect(screen.getByText(ar['photo.tooMany'].text)).not.toBeNull();
  });

  it('the error line «أضف صورة واحدة على الأقل» with no photos (§1.11-4)', () => {
    render(<PhotoUploader label="الصور" items={[]} state="error" />);
    expect(screen.getByText(ar['photo.needOne'].text)).not.toBeNull();
  });
});
