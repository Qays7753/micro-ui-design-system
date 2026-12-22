import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { App } from '../App';
import { SimProvider, useSim, useSimDispatch } from '../state/store';

afterEach(cleanup);
let st: ReturnType<typeof useSim> | null = null;
let dsp: ReturnType<typeof useSimDispatch> | null = null;
function Probe() { st = useSim(); dsp = useSimDispatch(); return null; }

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerId: 1, pointerType: 'touch' });
  fireEvent.click(target);
  await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
}

describe('debug', () => {
  test('press سداد and dump', async () => {
    render(<SimProvider><Probe /><App /></SimProvider>);
    await press(screen.getByText('ورشة الياسمين للخياطة'));
    await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    // direct dispatch — does the sheet stay?
    dsp!({ type: 'ui/openSheet', id: 'movement:pay' });
    await act(async () => { await new Promise((r) => setTimeout(r, 100)); });
    console.log('A: ui.sheet:', st!.ui.sheet, '| stack:', JSON.stringify(st!.ui.sheetStack));
    const sheetEl = document.querySelector('[data-ds-check="sheet"]');
    console.log('A: sheet?', !!sheetEl, '| label:', sheetEl?.querySelector('h2')?.textContent ?? sheetEl?.getAttribute('aria-label'));
    await act(async () => { await new Promise((r) => setTimeout(r, 400)); });
    console.log('B: ui.sheet:', st!.ui.sheet, '| sheet still?', !!document.querySelector('[data-ds-check="sheet"]'));
    expect(true).toBe(true);
  }, 20000);
});
