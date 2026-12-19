import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { AskAnswer } from '../AskAnswer/index';
import { AskUserMessage } from '../AskUserMessage/index';
import { AskPanel } from './AskPanel';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskPanel (BATCH2-SPECS §7.1)', () => {
  it('the dialog is named «Ask Micro» and carries the context chip', () => {
    render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    expect(screen.getByRole('dialog').getAttribute('aria-label')).toBe(ar['ask.title'].text);
    expect(
      screen.getByText(ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك')),
    ).not.toBeNull();
  });

  it("DIAGNOSIS-PHONE #42: ONE closer — the chip-row IconButton; the Sheet corner close is silenced", () => {
    // The defect: the ask sheet carried TWO working closers — the inner
    // Sheet's corner button (aria «أغلق», beside the title) AND the
    // panel's own §7.1 chip-row IconButton (aria «أغلق Ask Micro»),
    // 83px apart. The panel's own closer is the spec's letter; the
    // Sheet's corner one is suppressed through hideClose. Browser proof
    // on both engines: probe-ask-close-once.py.
    render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    // the panel's own closer rides alone...
    expect(document.querySelector('.mds-ask-panel-close')).not.toBeNull();
    // ...and the Sheet's corner close is GONE
    expect(document.querySelector('.mds-sheet-close')).toBeNull();
    // exactly ONE close-labeled control in the whole dialog (the mic in
    // the writing row is a VoiceInput IconButton, not a closer)
    const closers = Array.from(document.querySelectorAll('button'))
      .filter((b) => (b.getAttribute('aria-label') || '').startsWith(ar['sheet.close'].text));
    expect(closers.length).toBe(1);
    expect(closers[0].className).toContain('mds-ask-panel-close');
  });

  it('the first open: EMPTY — no suggestions, no answer nodes (ق4)', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-user-message')).toBeNull();
    expect(container.querySelector('.mds-ask-answer')).toBeNull();
    expect(container.querySelectorAll('.mds-ask-panel-conversation > *').length).toBe(0);
  });

  it('ق2: the field carries enterkeyhint="send"', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.getAttribute('enterkeyhint')).toBe('send');
  });

  it('typing swaps the mic for the send; the send fires with the text', async () => {
    const onSend = vi.fn();
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} onSend={onSend} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: 'كم بعت هذا الأسبوع؟' } });
    await waitFor(() => expect(screen.getByRole('button', { name: ar['ask.send'].text })).not.toBeNull());
    press(screen.getByRole('button', { name: ar['ask.send'].text }));
    expect(onSend).toHaveBeenCalledWith('كم بعت هذا الأسبوع؟');
  });

  it('the prepared question lands EDITABLE in the field (never sent)', () => {
    const onSend = vi.fn();
    const { container } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onSend={onSend} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect((field as HTMLTextAreaElement).value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    expect(onSend).not.toHaveBeenCalled();
  });

  it('offline: the banner shows and the send is disabled', () => {
    const { container } = render(<AskPanel label="المالية" state="offline" onDismiss={() => {}} />);
    expect(screen.getByText(ar['ask.offline'].text)).not.toBeNull();
    // the mic rests disabled too — no recording without a connection
    // (the lab's offline specimen stays measurable: pressing it swaps
    // no tree, DIAGNOSIS-PHONE #79's honest-static remedy)
    const mic = container.querySelector('.mds-voice-input button') as HTMLButtonElement;
    expect(mic).not.toBeNull();
    expect(mic.disabled).toBe(true);
    expect(container.querySelector('.mds-voice-input--disabled')).not.toBeNull();
  });

  it('the conversation hosts the messages and answers as children', () => {
    render(
      <AskPanel label="المالية" onDismiss={() => {}}>
        <AskUserMessage label="كم بعت هذا الأسبوع؟" />
        <AskAnswer><p>بعت كثيرًا.</p></AskAnswer>
      </AskPanel>,
    );
    expect(screen.getByText('كم بعت هذا الأسبوع؟')).not.toBeNull();
    expect(screen.getByText('بعت كثيرًا.')).not.toBeNull();
  });

  it('§5.3: an externally changed value writes the ready question into the field; manual typing survives an unchanged prop', () => {
    const onChange = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onChange={onChange} />,
    );
    const field = container.querySelector('textarea') as HTMLTextAreaElement;
    expect(field.value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    // The app writes a ready question by changing the prop — the field follows.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('كم ربحت هالشهر؟');
    // Manual typing works and reports upward.
    fireEvent.change(field, { target: { value: 'وأنا أكتب بيدي' } });
    expect(field.value).toBe('وأنا أكتب بيدي');
    expect(onChange).toHaveBeenLastCalledWith('وأنا أكتب بيدي');
    // An UNCHANGED prop (an echo, or no change at all) never clobbers the typing.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('وأنا أكتب بيدي');
  });

  it('diagnosis 15: onClosed is accepted in the types and never leaks onto the DOM (it stays off {...rest} until the merge wires Sheet)', () => {
    // The prop is a declared AskPanelProps member: TypeScript accepts it on
    // the host (it did NOT before item 15 — the consumer had to spread it
    // through a loose object). Consumed in the component, so it never rides
    // {...rest} down to Sheet/DOM while my Sheet has no onClosed yet.
    const onClosed = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />,
    );
    expect(screen.getByRole('dialog')).not.toBeNull();
    expect(onClosed).not.toHaveBeenCalled();
    // Not on the sheet root, not anywhere in the DOM — it is held for the merge.
    expect(container.innerHTML).not.toContain('onclosed');
    // Passing it again re-renders cleanly (a stable optional prop).
    rerender(<AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />);
    expect(screen.getByRole('dialog')).not.toBeNull();
  });
});

describe('AskPanel A6 (K2.1)', () => {
  it('onHistory renders the history IconButton; absent: no button', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} onHistory={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).not.toBeNull();
    rerender(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).toBeNull();
  });

  it('busy paints the busy header class', () => {
    const { container } = render(
      <AskPanel label="المالية" onDismiss={() => {}} busy />,
    );
    expect(container.querySelector('.mds-ask-panel-header--busy')).not.toBeNull();
  });
});

describe('AskPanel A6 (K2.1 + K2.5)', () => {
  it('the writing box flips: empty=VoiceInput mic, text=terracotta send, busy=stop', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    // empty: the mic path (VoiceInput renders its own mic button)
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
    // with text: the send button with the terracotta class pair
    rerender(
      <AskPanel label="المالية · ورشة" value="كم الداخل؟" onDismiss={() => {}} />,
    );
    const send = container.querySelector('.mds-ask-panel-send');
    expect(send).not.toBeNull();
    // busy + onStop: the stop button replaces everything
    rerender(
      <AskPanel
        label="المالية · ورشة"
        value="كم الداخل؟"
        busy
        onStop={() => {}}
        onDismiss={() => {}}
      />,
    );
    expect(container.querySelector('.mds-ask-panel-stop')).not.toBeNull();
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
  });

  it('the placeholder is «اكتب سؤالك…» (K2.5)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.placeholder).toBe('اكتب سؤالك…');
  });

  it('the sheet grows to the full depth — the screen is the panel’s only depth after A13 (K2، N4)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-sheet--screen')).not.toBeNull();
  });

  it('the box css: surface floor, field hairline, radius.xl, FLOATING (75ز5 elevation.float)', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toContain('.mds-ask-panel-box {');
    const box = css.match(/\.mds-ask-panel-box \{[^}]*\}/s)?.[0] ?? '';
    expect(box).toContain('background-color: var(--mds-color-surface)');
    expect(box).toContain('border: var(--mds-border-field) solid var(--mds-color-surface-edge)');
    expect(box).toContain('border-radius: var(--mds-radius-xl)');
    /* القرار 75(ز5): the box FLOATS — elevation.float over the
       conversation that passes under it (K2.5's «no shadow» stepped
       aside for the decision's own letter). */
    expect(box).toContain('box-shadow: var(--mds-elevation-float)');
    // send/stop: the terracotta fill with an on-anchor icon (Decision 17)
    expect(css).toContain('background-color: var(--mds-color-brand-signal-text)');
    expect(css).toContain('color: var(--mds-color-on-anchor)');
  });
});

describe('AskPanel 117 (K2.1/K2.2 — the header symbol and its motions)', () => {
  // jsdom carries no AnimationEvent constructor, so React (vendor-prefix
  // detection) listens under webkitAnimationEnd there — the repo's own
  // ObjectRow pattern: the name rides the property assignment.
  const fireAnimationEnd = (el: Element, name: string) => {
    // act() flushes the welcome retirement (a setState off a raw dispatch
    // would otherwise sit unapplied until the next render).
    act(() => {
      const ev = new Event('webkitAnimationEnd', { bubbles: true }) as unknown as AnimationEvent;
      Object.defineProperty(ev, 'animationName', { value: name });
      el.dispatchEvent(ev);
    });
  };

  it('K2.1: screen renders the symbol FIRST in the header — decorative, frozen logo, chip beside it; the sheet renders none', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    const header = container.querySelector('.mds-ask-panel-header') as HTMLElement;
    const symbol = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
    expect(symbol).not.toBeNull();
    // decorative: no reader name — the panel's own title carries it (K2.7)
    expect(symbol.getAttribute('aria-hidden')).toBe('true');
    // the frozen logo at size.ask-symbol (28), solid body
    const svg = symbol.querySelector('svg') as SVGSVGElement;
    expect(svg.getAttribute('width')).toBe('28');
    expect(symbol.querySelector('#micro-symbol-master-2')).not.toBeNull();
    // K2.1's two zones: the LEAD cluster (symbol FIRST, chip beside it —
    // space-between can never split them) and the TRAIL group at the end
    // (history then close) — the anatomy holds at every width
    const lead = header.firstElementChild as HTMLElement;
    expect(lead.className).toContain('mds-ask-panel-header-lead');
    expect(lead.firstElementChild).toBe(symbol);
    expect(symbol.nextElementSibling?.className).toContain('mds-ask-context-chip');
    const trail = header.lastElementChild as HTMLElement;
    expect(trail.className).toContain('mds-ask-panel-header-trail');
    expect(trail.lastElementChild?.className).toContain('mds-ask-panel-close');
    // A13: لا ورقة بعد اليوم — الرمز دائم الحضور في كل عرض للوحة
    rerender(<AskPanel label="المالية · ورشة" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-panel-symbol')).not.toBeNull();
  });

  it('K2.2: the welcome cycle rides the fresh open ONCE — animationend retires it and no re-render brings it back; a remount replays it', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} />,
    );
    const symbol = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
    expect(symbol.className).toContain('mds-ask-panel-symbol--welcome');
    // the one cycle lands (900ms in the browser) — the component retires the class
    fireAnimationEnd(symbol, 'mds-ask-symbol-welcome');
    expect((container.querySelector('.mds-ask-panel-symbol') as HTMLElement).className)
      .not.toContain('mds-ask-panel-symbol--welcome');
    // messages arriving (value/busy re-renders) never restart it — «لا مع كل رسالة»
    rerender(<AskPanel label="المالية" value="كم الداخل؟" onDismiss={() => {}} />);
    expect((container.querySelector('.mds-ask-panel-symbol') as HTMLElement).className)
      .not.toContain('mds-ask-panel-symbol--welcome');
    // a FRESH OPEN (remount) plays the welcome again — once per open
    const { container: reopened } = render(
      <AskPanel label="المالية" onDismiss={() => {}} />,
    );
    expect((reopened.querySelector('.mds-ask-panel-symbol') as HTMLElement).className)
      .toContain('mds-ask-panel-symbol--welcome');
  });

  it("K2.2: busy lands the symbol on AskThinking's own class — the reused think logic, never a second copy", () => {
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} />,
    );
    fireAnimationEnd(container.querySelector('.mds-ask-panel-symbol') as HTMLElement, 'mds-ask-symbol-welcome');
    rerender(
      <AskPanel label="المالية" busy onDismiss={() => {}} />,
    );
    const busy = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
    // the header's busy hook (the existing line-116 class) is painted…
    expect(container.querySelector('.mds-ask-panel-header--busy')).not.toBeNull();
    // …and the symbol carries AskThinking's class — the ONE think copy
    expect(busy.className).toContain('mds-ask-thinking-symbol');
    // FIRST in the class string (the probe tools read the class start)
    expect(busy.className.indexOf('mds-ask-thinking-symbol')).toBe(0);
    // busy ending: the class drops — the steps rest on a quarter multiple
    rerender(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect((container.querySelector('.mds-ask-panel-symbol') as HTMLElement).className)
      .not.toContain('mds-ask-thinking-symbol');
  });

  it('K2.2: busy arriving MID-WELCOME waits for the cycle to complete — the rotation never jumps mid-flight', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} />,
    );
    // busy while the welcome is still playing: the welcome completes first
    rerender(<AskPanel label="المالية" busy onDismiss={() => {}} />);
    const mid = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
    expect(mid.className).toContain('mds-ask-panel-symbol--welcome');
    expect(mid.className).not.toContain('mds-ask-thinking-symbol');
    // the welcome lands — the think class takes over with no jump
    fireAnimationEnd(mid, 'mds-ask-symbol-welcome');
    const after = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
    expect(after.className).toContain('mds-ask-thinking-symbol');
    expect(after.className).not.toContain('mds-ask-panel-symbol--welcome');
  });

  it('K2.2: reduced motion — the welcome never plays and busy joins the pulse class at once (either signal honored)', () => {
    // jsdom carries no OS reduce; the provider ATTRIBUTE is the honest
    // testable channel (§3.6: degrade on either signal — motionReduced
    // reads the documentElement, closest() any ancestor).
    document.documentElement.setAttribute('data-ds-motion-reduced', 'true');
    try {
      const { container, rerender } = render(
        <AskPanel label="المالية" onDismiss={() => {}} />,
      );
      const symbol = container.querySelector('.mds-ask-panel-symbol') as HTMLElement;
      // «تقليل الحركة: لا دوران» — the welcome class never applied
      expect(symbol.className).not.toContain('mds-ask-panel-symbol--welcome');
      // busy at once — the opacity pulse (motion.skeleton.pulse) needs no
      // welcome sequencing under reduce
      rerender(<AskPanel label="المالية" busy onDismiss={() => {}} />);
      expect((container.querySelector('.mds-ask-panel-symbol') as HTMLElement).className)
        .toContain('mds-ask-thinking-symbol');
    } finally {
      document.documentElement.removeAttribute('data-ds-motion-reduced');
    }
  });

  it('K2.2 css: the welcome rides the brand tokens; reduce stops it on BOTH channels; busy under forced reduce reuses AskThinking\'s dim — and no second copy of the think steps exists here', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    // the welcome: the brand pair (900 inside the 1000 moment budget)
    expect(css).toContain('animation: mds-ask-symbol-welcome');
    expect(css).toContain('var(--mds-motion-brand-welcome-ms) var(--mds-motion-brand-welcome-ease)');
    // the OS channel and the provider channel both stop the welcome
    expect(css).toContain("[data-ds-motion-reduced='true'] .mds-ask-panel-symbol--welcome");
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.mds-ask-panel-symbol--welcome \{\s*animation: none/);
    // busy under FORCED reduce rides AskThinking's own dim keyframes
    expect(css).toContain("[data-ds-motion-reduced='true'] .mds-ask-panel-header--busy .mds-ask-thinking-symbol");
    expect(css).toContain('mds-ask-thinking-dim var(--mds-motion-skeleton-pulse)');
    // the think STEP keyframes stay in AskThinking.css — one copy only
    expect(css).not.toContain('@keyframes mds-ask-thinking-step');
    expect(css).not.toContain('@keyframes mds-ask-thinking-dim');
  });
});

describe('R4-9 (العين الجديدة): المحادثة الفارغة موزعة — الترحيب في موضع القراءة لا لاصقاً بالقاع', () => {
  it('empty=true rides the distributing modifier; without it the conversation keeps K2.3\'s bottom glue', () => {
    const { container } = render(
      <AskPanel label="المالية · مالك" empty onDismiss={() => {}}>
        <div>كيف أساعدك اليوم؟</div>
      </AskPanel>,
    );
    const conversation = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    expect(conversation.className).toContain('mds-ask-panel-conversation--empty');
    const filled = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <div>سؤال سابق</div>
      </AskPanel>,
    );
    const plain = filled.container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    expect(plain.className).not.toContain('mds-ask-panel-conversation--empty');
  });

  it('the CSS contract: the empty state centers by auto margins (the overflow-safe center), the base keeps the SAFE bottom glue (74ب: flex-start the moment it overflows)', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-conversation\s*\{[^}]*justify-content:\s*safe flex-end/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty\s*\{[^}]*justify-content:\s*flex-start/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty > :first-child\s*\{[^}]*margin-block-start:\s*auto/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty > :last-child\s*\{[^}]*margin-block-end:\s*auto/s);
  });

  it('القرار 74 (د) — the turn rhythm from the tokens: 24 above every question (layout.ask-turn-gap), 16 under it to its answer, 12 inside the answer body; the container gap is zero so wrapped and flat turns measure the same; no time rides any message', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-conversation\s*\{[^}]*gap:\s*0/s);
    expect(css).toMatch(
      /\.mds-ask-panel-conversation \.mds-ask-user-message\s*\{[^}]*margin-block-start:\s*var\(--mds-layout-ask-turn-gap\)[^}]*margin-block-end:\s*var\(--mds-space-16\)/s,
    );
    const tokensCss = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokensCss).toContain('--mds-layout-ask-turn-gap: 24px');
    const answerCss = readFileSync(join(__dirname, '../AskAnswer/AskAnswer.css'), 'utf8');
    expect(answerCss).toMatch(/\.mds-ask-answer-body\s*\{[^}]*gap:\s*var\(--mds-space-12\)/s);
    // the reach: the descendant selector finds the question BOTH as a
    // flat child and inside a host wrapper (the sim wraps its turns in
    // .sim-ask-turn) — the same 24/16 in every app composition.
    const flat = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <AskUserMessage label="كم الداخل هذا الأسبوع؟" />
        <AskAnswer><p>الداخل هذا الأسبوع مرتفع.</p></AskAnswer>
        <AskUserMessage label="وكم الخارج؟" />
        <AskAnswer><p>الخارج طبيعي.</p></AskAnswer>
      </AskPanel>,
    );
    expect(flat.container.querySelectorAll('.mds-ask-panel-conversation .mds-ask-user-message').length).toBe(2);
    const wrapped = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <div>
          <AskUserMessage label="كم الداخل هذا الأسبوع؟" />
          <AskAnswer><p>مرتفع.</p></AskAnswer>
        </div>
        <div>
          <AskUserMessage label="وكم الخارج؟" />
          <AskAnswer><p>طبيعي.</p></AskAnswer>
        </div>
      </AskPanel>,
    );
    expect(wrapped.container.querySelectorAll('.mds-ask-panel-conversation .mds-ask-user-message').length).toBe(2);
    // and the «no time on any message» half: the question renders its
    // text ALONE — the history sheet is the only place that dates (K2.6).
    const q = flat.container.querySelector('.mds-ask-user-message') as HTMLElement;
    expect(q.textContent).toBe('كم الداخل هذا الأسبوع؟');
  });

  it('القرار 74(هـ) — the inline voice takes the FIELD\'s place: the mic press flags the box (data-ask-recording), the stop clears it, and the field\'s placeholder steps out only while the flag rides', () => {
    const { container } = render(<AskPanel label="المالية · مالك" onDismiss={() => {}} />);
    const box = container.querySelector('.mds-ask-panel-box') as HTMLElement;
    expect(box.getAttribute('data-ask-recording')).toBeNull();
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-box\[data-ask-recording\] \.mds-ask-panel-field\s*\{[^}]*display:\s*none/s);
    expect(css).toMatch(/\.mds-ask-panel-box\[data-ask-recording\] \.mds-ask-panel-actions\s*\{[^}]*flex:\s*1 1 auto/s);
    // the mic press starts the inline recording: the box carries the flag
    // (jsdom never lays CSS out; the flag IS the swap's contract) and the
    // VoiceInput cluster — not the bar — renders in the actions slot.
    const mic = container.querySelector('.mds-voice-input button[aria-label]') as HTMLElement;
    const micBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.getAttribute('aria-label') === ar['voice.start'].text,
    ) as HTMLElement;
    expect(micBtn).not.toBeNull();
    expect(mic).not.toBeNull();
    press(micBtn);
    expect(box.getAttribute('data-ask-recording')).not.toBeNull();
    expect(container.querySelector('.mds-voice-inline')).not.toBeNull();
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    // the trailing stop ends the recording: the flag clears, the cluster
    // goes, and the mic returns (nothing heard keeps the field empty).
    const stopBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.getAttribute('aria-label') === ar['voice.stop'].text,
    ) as HTMLElement;
    expect(stopBtn).not.toBeNull();
    press(stopBtn);
    expect(box.getAttribute('data-ask-recording')).toBeNull();
    expect(container.querySelector('.mds-voice-inline')).toBeNull();
  });

  it('القرار 74(ب) — the send moment: ONE pass seats a NEW question (scrollTo fires for its arrival alone, smooth); the stream\'s growth and the panel\'s own rerenders never scroll; the next question fires the next single pass', () => {
    const threeTurns = (turns: Array<{ q: string; a: string }>) => (
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        {turns.map((turn, i) => (
          <div key={`${turn.q}-${i}`}>
            <AskUserMessage label={turn.q} />
            <AskAnswer><p>{turn.a}</p></AskAnswer>
          </div>
        ))}
      </AskPanel>
    );
    const turns = [
      { q: 'كم الداخل؟', a: 'مرتفع.' },
      { q: 'وكم الخارج؟', a: 'طبيعي.' },
    ];
    const { container, rerender } = render(threeTurns(turns));
    const conv = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    const scrollSpy = vi.fn();
    conv.scrollTo = scrollSpy;
    // jsdom's zero geometry: the seat clamps to 0 — the CONTRACT here is
    // the pass's shape: { top: 0 }, smooth (no ancestor forced reduce).
    scrollSpy.mockClear();
    rerender(threeTurns([...turns, { q: 'وما أعلى يوم؟', a: 'الخميس.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    // the stream GROWS the last answer (and rerenders land with it): no
    // new question → NO pass at all — the frozen-scroll contract.
    const grown = [...turns, { q: 'وما أعلى يوم؟', a: 'الخميس بفارق واضح عن بقية الأيام.' }];
    rerender(threeTurns(grown));
    rerender(threeTurns([...grown.slice(0, -1), { q: 'وما أعلى يوم؟', a: 'الخميس بفارق واضح جداً عن كل بقية أيام الأسبوع.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    // the next NEW question fires exactly ONE more pass.
    rerender(threeTurns([...grown, { q: 'وما الصافي؟', a: 'جيد.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(2);
    const lastQuestion = conv.querySelectorAll('.mds-ask-user-message');
    expect(lastQuestion.length).toBe(4);
  });

  it('القرار 74(ج) — the keyboard: the writing box follows the board\'s edge (the visualViewport inset on the box\'s margin), a tap on inert conversation text never blurs the field, a suggestion keeps its own path, and a deliberate downward swipe closes the board', () => {
    const realViewport = window.visualViewport ?? null;
    Object.defineProperty(window, 'visualViewport', {
      value: {
        height: window.innerHeight - 300,
        offsetTop: 0,
        scale: 1,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      } as unknown as VisualViewport,
      configurable: true,
      writable: true,
    });
    try {
      const { container } = render(
        <AskPanel label="المالية · مالك" onDismiss={() => {}}>
          <AskUserMessage label="كم الداخل؟" />
          <AskAnswer suggestions={['وكم الخارج؟']} onSuggestion={() => {}}>
            <p>الداخل مرتفع هذا الأسبوع.</p>
          </AskAnswer>
        </AskPanel>,
      );
      // (ج) the box rides the board's edge: the inset = the visual
      // viewport's missing height (300 here) on the writing area's end.
      const writing = container.querySelector('.mds-ask-panel-writing') as HTMLElement;
      expect(writing.style.marginBlockEnd).toBe('300px');
      // (ج) the tap on INERT text: the press's default is prevented so
      // the board never closes (the real-device keyboard timing stays
      // the owner's eye check; the guard IS the automatable contract).
      const inertP = container.querySelector('.mds-ask-answer-body p') as HTMLElement;
      const inertEvt = new window.Event('pointerdown', { bubbles: true, cancelable: true });
      inertP.dispatchEvent(inertEvt);
      expect(inertEvt.defaultPrevented).toBe(true);
      // (ج) interactive children keep their own path: a suggestion's
      // press is never guarded.
      const chip = container.querySelector('.mds-ask-suggestion') as HTMLElement;
      const chipEvt = new window.Event('pointerdown', { bubbles: true, cancelable: true });
      chip.dispatchEvent(chipEvt);
      expect(chipEvt.defaultPrevented).toBe(false);
      // (ج) the deliberate downward touch swipe (≥ the gesture overdrag
      // bar, 24) blurs the field: the board closes.
      const conv = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
      const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
      field.focus();
      expect(document.activeElement).toBe(field);
      fireEvent.pointerDown(conv, { pointerType: 'touch', clientY: 100 });
      fireEvent.pointerMove(conv, { pointerType: 'touch', clientY: 124 });
      expect(document.activeElement).not.toBe(field);
      // and a shallow drift (under the bar) keeps the board.
      field.focus();
      expect(document.activeElement).toBe(field);
      fireEvent.pointerDown(conv, { pointerType: 'touch', clientY: 100 });
      fireEvent.pointerMove(conv, { pointerType: 'touch', clientY: 110 });
      fireEvent.pointerUp(conv, { pointerType: 'touch' });
      expect(document.activeElement).toBe(field);
    } finally {
      Object.defineProperty(window, 'visualViewport', {
        value: realViewport,
        configurable: true,
        writable: true,
      });
    }
  });
});
