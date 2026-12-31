/**
 * key-place.ts — MICRO-ADMIN: a shortcut by the key's PLACE on the board.
 *
 * `code` names the place («KeyJ»), `key` names the letter («ت» on an Arabic
 * board): the owner's keyboard is Arabic most of the day, so only the place
 * works. Returns '' — no shortcut — while typing in a field, with a
 * modifier held, while composing, or while a window is open.
 */
export function keyPlace(e: KeyboardEvent): string {
  if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return '';
  const at = e.target instanceof Element ? e.target : null;
  if (at?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return '';
  if (document.querySelector('[aria-modal="true"]')) return '';
  return e.code;
}
