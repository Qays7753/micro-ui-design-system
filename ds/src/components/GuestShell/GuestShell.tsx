/**
 * GuestShell.tsx — the guest shell (BATCH2-SPECS §1.24).
 *
 * - The shell fills its host's screen container (a flex column at
 *   100% block-size): the top bar flexes nothing, the content takes
 *   the rest and scrolls INSIDE (overscroll contained), so the bar
 *   never rides away with the scroll.
 * - The top bar: size.context-bar (56) + env(safe-area-inset-top) top
 *   padding, canvas background, and the 1px surface-edge BOTTOM
 *   hairline that appears ONLY while content scrolled under it
 *   (23.16) — the shell owns the signal itself (a passive scroll
 *   listener on its own content element, the NotificationCenter
 *   pinned-titles precedent; the listener dies with the component).
 *   The start carries the brand MARK; the end carries GoogleSignInSlot
 *   in its BAR form (§1.24-2) — the app reaches the slot through its
 *   own ref contract (4.30).
 * - The MARK: the symbol ALONE at 28 — the brand rule's own call
 *   (docs/brand/reference/README.md: the full lockup needs ≥144px
 *   width; size.logo-lockup 28 gives the Arabic lockup ≈90px — below
 *   the absolute minimum, so the lockup is FORBIDDEN at the bar's
 *   height; the spec's own 320 fallback names the symbol at
 *   size.ask-symbol 28). The geometry is verbatim the delivered
 *   favicon.svg (criterion 2) with the three module colors on the
 *   brand tokens — the AskSymbolIcon lineage. role="img" named
 *   «Micro» (§1.24-7).
 * - NO TabBar, NO AskButton, NO NotificationsButton — criterion 1:
 *   the shell renders none of them and the visitor's screen carries
 *   none (the lab garden asserts the page).
 * - Screen reader: the bar is role="banner" (§1.24-7); the mark is
 *   the only named element of it.
 * - 200%: the mark is fixed (a brand asset never scales with text).
 *   320: the mark 28 + the bar slot's 200-wide skeleton + the two
 *   16 gutters = 260 ≤ 288 (§1.24-6 — fits; the lockup would not
 *   have). Motion: none (§1.24-5).
 */
import { useEffect, useRef, useState } from 'react';
import { GoogleSignInSlot } from '../GoogleSignInSlot/index';
import { SearchIcon } from '../../icons';
import { Button } from '../Button/index';
import { MicroLogo } from '../MicroLogo/index';
import type { Ref } from 'react';
import { getToken } from '../../tokens/tokens';
import type { GuestShellProps } from './GuestShell.types';
import './GuestShell.css';

/** MICRO-R6 (القرار 93): المكان الساكن — `<MicroLogo>` بلا حركة.
 *  The delivered favicon's own geometry and the three module colors
 *  live inside the component (the verbatim copy); rendered at 28
 *  (size.logo-lockup — the symbol alone; the lockup is forbidden at
 *  the bar's height). `markRef` is the app's single aim: the open-*
 *  target of the visitor's opening. */
function MicroMark({ markRef }: { markRef?: Ref<HTMLSpanElement> }) {
  return (
    <MicroLogo
      className="mds-guest-mark"
      size={getToken('size.logo-lockup')}
      label="Micro"
      ref={markRef}
    />
  );
}

export function GuestShell({
  children,
  markRef,
  search,
  signIn,
  className,
  id,
  style,
  ref,
  ...rest
}: GuestShellProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // 23.16: the bar's hairline appears ONLY while content scrolled
  // under it — the shell owns the signal (passive listener on its own
  // scroller; the component's unmount removes it).
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const update = () => setScrolled(content.scrollTop > 0);
    update();
    content.addEventListener('scroll', update, { passive: true });
    return () => content.removeEventListener('scroll', update);
  }, []);

  const classes = ['mds-guest-shell', className].filter(Boolean).join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="guest-shell"
      {...rest}
    >
      <header
        className={'mds-guest-bar' + (scrolled ? ' mds-guest-bar--scrolled' : '')}
        role="banner"
      >
        <MicroMark markRef={markRef} />
        {/* §1.24-2: the BAR form of Google's own slot at the end — the
            container only; Google draws the button itself (4.30). */}
        {search ? (
          <button type="button" className="mds-guest-search" onClick={search.onPress}>
            <SearchIcon size={20} />
            <span>{search.label}</span>
          </button>
        ) : null}
        {signIn ? (
          <Button variant="primary" size="sm" onPress={signIn.onPress}>{signIn.label}</Button>
        ) : (
          <GoogleSignInSlot size="sm" />
        )}
      </header>
      <div className="mds-guest-content" ref={contentRef}>
        {children}
      </div>
    </div>
  );
}
