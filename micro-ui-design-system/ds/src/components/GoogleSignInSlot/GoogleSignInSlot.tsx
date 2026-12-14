/**
 * GoogleSignInSlot.tsx — the Google sign-in slot (BATCH2-SPECS §1.25).
 *
 * - The CONTAINER only (§1.25-2): Google draws the button through its
 *   Identity Services library — never redrawn, colors never touched.
 *   The app reaches the container through the forwarded ref and calls
 *   `google.accounts.id.renderButton` with the mode's config
 *   (`large` / `standard` / `signin` / `ar`); nothing visual is added
 *   inside the container beyond the loading skeleton (criterion 1).
 * - The container rides `size.touch-min` tall with the 40 button
 *   centered vertically; md caps the button at Google's own 400 width
 *   limit, centered.
 * - States (§1.25-4): `loading` rests the skeleton — a
 *   `size.google-button`-tall full-radius rectangle in the skeleton
 *   color, pulsing (the token's own pulse motion; static under reduced
 *   motion); `busy` sets aria-busy and lays a TRANSPARENT guard over
 *   the button so a second press cannot open a second request
 *   (criterion 3); `error` renders the failure line under the
 *   container at `layout.field-to-help` — the caption in
 *   status-problem-fg with the `field-error` icon, announced
 *   immediately (§1.25-7), and a retry through `onRetry` when the app
 *   provides one.
 * - Motion (§1.25-5): the button appears after the skeleton with
 *   motion.fade (the fade rests on the container's own reveal — Google
 *   owns the button's paint, the fade rides the container block).
 * - 200% (§1.25-6): Google's button does not follow our text-scale
 *   settings — the container's 48 row and the error line do.
 */
import { FieldErrorIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { GoogleSignInSlotProps } from './GoogleSignInSlot.types';
import './GoogleSignInSlot.css';

export function GoogleSignInSlot({
  size = 'md',
  state = 'loading',
  onRetry,
  className,
  id,
  style,
  ref,
  ...rest
}: GoogleSignInSlotProps) {
  const classes = [
    'mds-google-slot',
    size === 'sm' ? 'mds-google-slot--sm' : 'mds-google-slot--md',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const busy = state === 'busy' || state === 'loading';

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="google-slot"
      aria-busy={busy ? 'true' : undefined}
      {...rest}
    >
      <div className="mds-google-slot-box">
        {/* The container Google renders into — nothing visual of ours
            rides inside it beyond the skeleton (criterion 1). */}
        <div className="mds-google-slot-container">
          {state === 'loading' ? (
            <span
              className="mds-google-slot-skeleton"
              aria-hidden="true"
              data-ds-check="google-slot-skeleton"
            />
          ) : null}
        </div>
        {state === 'busy' ? (
          /* §1.25-4: the transparent layer over the button that blocks
             the second press while the request runs (criterion 3). */
          <span className="mds-google-slot-guard" aria-hidden="true" />
        ) : null}
      </div>
      {state === 'error' ? (
        /* §1.25-4/7: the failure line — announced immediately. With
           onRetry the line itself carries the retry (the press rides
           the plain click — Google's own button owns the gesture
           contract above). */
        onRetry ? (
          <button type="button" className="mds-google-slot-error mds-google-slot-error--button" role="alert" onClick={onRetry}>
            <FieldErrorIcon size={16} />
            <span>{t('googleSlot.error')}</span>
          </button>
        ) : (
          <p className="mds-google-slot-error" role="alert">
            <FieldErrorIcon size={16} />
            <span>{t('googleSlot.error')}</span>
          </p>
        )
      ) : null}
    </div>
  );
}
