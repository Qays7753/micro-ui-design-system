/**
 * flush-sync.ts — lib-level glue for react-dom's flushSync (#72).
 *
 * The import rule (ds-imports): react-dom belongs to the app and to
 * lib-level glue, never to a component file — ContextBar's K1.3 focus
 * (the flush INSIDE the press handler, iOS keyboard) reaches it through
 * this module so no component file ever names react-dom.
 */
export { flushSync } from 'react-dom';
