import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { PhotoUploader } from './PhotoUploader';
import { PhotoUploaderStates } from './PhotoUploader.states';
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

  it('single joined the states list (أ4)', () => {
    expect(PhotoUploaderStates).toContain('single');
  });
});

describe('PhotoUploader single (spec 3.1 §2.3.5, unit أ4 — the driver photo)', () => {
  it('empty: ONE 4:5 add tile + the two secondary sm buttons (shoot with capture=user, pick)', () => {
    const { container } = render(<PhotoUploader label="صورة السائق" items={[]} single />);
    // no 3-column grid — the single column instead
    expect(container.querySelector('.mds-photo-grid')).toBeNull();
    const single = container.querySelector('.mds-photo-single') as HTMLElement;
    expect(single).not.toBeNull();
    // the add tile carries the 4:5 class
    const add = container.querySelector('[data-ds-check="photo-single-add"]') as HTMLElement;
    expect(add.className).toContain('mds-photo-tile--single');
    // the two secondary sm buttons with their words
    const actions = container.querySelectorAll('.mds-photo-single-actions .mds-button');
    expect(actions.length).toBe(2);
    expect(actions[0].textContent).toBe(ar['photo.shootNow'].text);
    expect(actions[1].textContent).toBe(ar['photo.pickFromPhone'].text);
    expect(actions[0].className).toContain('mds-button--secondary');
    expect(actions[0].className).toContain('mds-button--sm');
    // the camera input carries capture="user"; the picker does not
    const inputs = container.querySelectorAll('.mds-photo-input') as NodeListOf<HTMLInputElement>;
    expect(inputs.length).toBe(2);
    const camera = Array.from(inputs).find((i) => i.getAttribute('capture') === 'user');
    const picker = Array.from(inputs).find((i) => !i.hasAttribute('capture'));
    expect(camera).toBeDefined();
    expect(picker).toBeDefined();
  });

  it('the single tile geometry: 160 (size.driver-photo-tile) × 4:5 in the CSS (أ4)', () => {
    const css = readFileSync(join(__dirname, 'PhotoUploader.css'), 'utf8');
    const block = css.split('.mds-photo-tile--single')[1]?.split('}')[0] ?? '';
    expect(block).toContain('inline-size: var(--mds-size-driver-photo-tile)');
    expect(block).toContain('aspect-ratio: 4 / 5');
    const actions = css.split('.mds-photo-single-actions')[1]?.split('}')[0] ?? '';
    expect(actions).toContain('gap: var(--mds-layout-chip-gap)');
    expect(actions).toContain('margin-block-start: var(--mds-space-12)');
  });

  it('resting photo: the 4:5 photo tile + ONE «غيّر الصورة» — no cover badge, no more button', () => {
    const { container } = render(
      <PhotoUploader label="صورة السائق" items={[{ value: 'me', url: 'https://example.com/me.jpg' }]} single />,
    );
    const tile = container.querySelector('[data-photo="me"]') as HTMLElement;
    expect(tile.className).toContain('mds-photo-tile--single');
    // NOT a listitem — the single tile is a plain tile
    expect(tile.getAttribute('role')).toBeNull();
    expect(tile.getAttribute('aria-label')).toBe(ar['photo.srSingle'].text);
    expect(tile.querySelector('.mds-photo-cover')).toBeNull();
    expect(tile.querySelector('.mds-photo-more')).toBeNull();
    // one change button, not two
    const buttons = container.querySelectorAll('.mds-photo-single-actions .mds-button');
    expect(buttons.length).toBe(1);
    expect(buttons[0].textContent).toBe(ar['photo.changePhoto'].text);
  });

  it('uploading: the pulse rides and NO buttons under the tile; failed: the retry, no buttons', () => {
    const { container, rerender } = render(
      <PhotoUploader label="صورة السائق" items={[{ value: 'me', url: 'u', state: 'uploading' }]} single />,
    );
    expect(container.querySelector('[data-photo="me"]')?.className).toContain('mds-photo-photo--uploading');
    expect(container.querySelectorAll('.mds-photo-single-actions .mds-button').length).toBe(0);
    rerender(<PhotoUploader label="صورة السائق" items={[{ value: 'me', url: 'u', state: 'failed' }]} single />);
    const failed = container.querySelector('[data-photo="me"]') as HTMLElement;
    expect(failed.className).toContain('mds-photo-photo--failed');
    expect(failed.querySelector('.mds-photo-retry')).not.toBeNull();
    expect(container.querySelectorAll('.mds-photo-single-actions .mds-button').length).toBe(0);
    expect(failed.getAttribute('aria-label')).toBe(
      `${ar['photo.srSingle'].text}، ${ar['photo.srFailed'].text}`,
    );
  });

  it('the failed retry reports the single photo as uploading again (أ4)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PhotoUploader label="صورة السائق" items={[{ value: 'me', url: 'u', state: 'failed' }]} single onChange={onChange} />,
    );
    press(container.querySelector('[data-photo="me"] .mds-icon-button') as HTMLElement);
    const next = onChange.mock.calls[0][0] as PhotoItem[];
    expect(next).toHaveLength(1);
    expect(next[0].state).toBe('uploading');
  });

  it('a picked file REPLACES the list with ONE item (single never appends, max never applies)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PhotoUploader label="صورة السائق" items={[{ value: 'old', url: 'u' }]} single onChange={onChange} />,
    );
    const picker = Array.from(container.querySelectorAll('.mds-photo-input'))
      .find((i) => !i.hasAttribute('capture')) as HTMLInputElement;
    const files = [
      new File(['x'], 'one.jpg', { type: 'image/jpeg' }),
      new File(['y'], 'two.jpg', { type: 'image/jpeg' }),
    ];
    fireEvent.change(picker, { target: { files } });
    const next = onChange.mock.calls[0][0] as PhotoItem[];
    expect(next).toHaveLength(1);
    expect(next[0].state).toBe('uploading');
  });

  it('a rejected file shows its reason line under the tile — no onChange (أ4 = the grid rules)', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoUploader label="صورة السائق" items={[]} single onChange={onChange} />);
    const picker = Array.from(container.querySelectorAll('.mds-photo-input'))
      .find((i) => !i.hasAttribute('capture')) as HTMLInputElement;
    const big = new File(['x'.repeat(1024)], 'big.jpg', { type: 'image/jpeg' });
    Object.defineProperty(big, 'size', { value: 5 * 1024 * 1024 + 1 });
    fireEvent.change(picker, { target: { files: [big] } });
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByText(ar['photo.tooBig'].text)).not.toBeNull();
  });

  it('the error line still rides under a single empty tile (§1.11-4 × single)', () => {
    render(<PhotoUploader label="صورة السائق" items={[]} single state="error" />);
    expect(screen.getByText(ar['photo.needOne'].text)).not.toBeNull();
  });

  it('disabled: the add tile and both buttons ride disabled (23.2)', () => {
    const { container } = render(<PhotoUploader label="صورة السائق" items={[]} single disabled />);
    expect((container.querySelector('[data-ds-check="photo-single-add"]') as HTMLButtonElement).disabled).toBe(true);
    const buttons = container.querySelectorAll('.mds-photo-single-actions .mds-button') as NodeListOf<HTMLButtonElement>;
    expect(buttons.length).toBe(2);
    for (const button of Array.from(buttons)) {
      expect(button.disabled).toBe(true);
    }
  });
});

describe('PhotoUploader at 200% (DIAGNOSIS 323/397)', () => {
  it('the grid tracks shrink to their share: three columns stay inside the frame, the label breaks in the tile', () => {
    const css = readFileSync(join(__dirname, 'PhotoUploader.css'), 'utf8');
    const grid = css.slice(css.indexOf('.mds-photo-grid {'), css.indexOf('}', css.indexOf('.mds-photo-grid {')));
    expect(grid).toContain('grid-template-columns: repeat(3, minmax(0, 1fr))');
    expect(grid).not.toMatch(/repeat\(3, 1fr\)/);
  });
});
