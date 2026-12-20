import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { CatMaterialsIcon } from '../../icons';
import { ListingCard } from './ListingCard';

const CSS = readFileSync(join(__dirname, 'ListingCard.css'), 'utf8');

/* The shared market specimen: every option at once (the concept §9's
   product card). */
const MARKET = {
  label: 'كراتين شحن مضلعة 40×30 سم',
  image: 'https://picsum.photos/seed/box/288/288',
  aspect: '4:3' as const,
  price: { prefix: ar['listing.from'].text, amount: 12.5, unit: 'الكرتونة' },
  supplier: 'مخبز الأصيل للجملة',
  lines: ['خلدا، عمان'],
  verified: true,
  tag: { label: 'جديد', fullLabel: 'إعلان جديد', icon: undefined },
  /* A pressable market card reads as a link; without onPress the card
     renders inert (never a dead link). */
  onPress: () => {},
};

describe('ListingCard (BATCH2-SPECS §5.1)', () => {
  it('75هـ.2: THE meta row — supplier + the single «موثّق» badge + city, ALL in ONE caption row under the price', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    const meta = container.querySelector('.mds-listing-card-meta') as HTMLElement;
    expect(meta).not.toBeNull();
    expect(meta.textContent).toContain('مخبز الأصيل للجملة');
    expect(meta.textContent).toContain(ar['supplier.verified'].text);
    expect(meta.textContent).toContain('خلدا، عمان');
    // the row is ONE line — the old caption rows are gone
    expect(container.querySelectorAll('.mds-listing-card-line').length).toBe(0);
    // the verified badge is INLINE here, never over the photo (75هـ.2)
    expect(container.querySelector('.mds-listing-card-verified')).toBeNull();
    expect(container.querySelector('.mds-listing-card-meta-verified')).not.toBeNull();
  });

  it('renders title, price with unit and supplier', () => {
    render(<ListingCard label="طحين أبيض 50 كغ" value={2.5} caption="عبوة" supplier="مخبز الأصيل للجملة" />);
    expect(screen.getByText('طحين أبيض 50 كغ')).not.toBeNull();
    expect(screen.getByText('مخبز الأصيل للجملة')).not.toBeNull();
    expect(screen.getByRole('button').textContent).toContain('2.500');
  });

  it('tiers price renders «من» first', () => {
    render(<ListingCard label="أ" value={2} caption="عبوة" tone="tiers" />);
    expect(screen.getByText(ar['listing.from'].text)).not.toBeNull();
  });

  it('unavailable: neutral badge, NO price number (§5.1 item 2)', () => {
    const { container } = render(<ListingCard label="أ" value={2} unavailable />);
    expect(container.textContent).toContain(ar['listing.unavailable'].text);
    expect(container.textContent).not.toContain('2.000');
    expect(container.textContent).not.toContain('2.500');
  });

  it('locked (visitor): no number in the page at all (ق3)', () => {
    const { container } = render(<ListingCard label="أ" value={1234.5} locked caption="عبوة" />);
    expect(container.textContent).not.toContain('1');
    expect(container.textContent).not.toContain('234');
  });

  it('no image: camera glyph in the well (owner decision amending §5.1), the supplier mark in its own line', () => {
    const { container } = render(<ListingCard label="أ" supplier="مخبز" />);
    expect(container.querySelector('.mds-listing-card-photo')).toBeNull();
    expect(container.querySelector('.mds-listing-card-figure-empty')).not.toBeNull();
    expect(container.querySelectorAll('.mds-entity-mark').length).toBe(1);
  });

  it('loading: skeleton, no real text', () => {
    const { container } = render(<ListingCard label="أ" state="loading" />);
    expect(container.querySelector('.mds-listing-card--loading')).not.toBeNull();
    expect(container.querySelector('.mds-skeleton')).not.toBeNull();
  });

  it('the aria reads title, price, unit, supplier (§5.1 item 7)', () => {
    render(<ListingCard label="طحين أبيض 50 كغ" value={2.5} caption="عبوة" supplier="مخبز الأصيل للجملة" />);
    const label = screen.getByRole('button').getAttribute('aria-label') ?? '';
    expect(label).toContain('طحين أبيض 50 كغ');
    expect(label).toContain('مخبز الأصيل للجملة');
  });

  it('the batch-2 form keeps its BUTTON root when no market option is present', () => {
    render(<ListingCard label="أ" value={2} caption="عبوة" />);
    expect(screen.getByRole('button')).not.toBeNull();
  });
});

describe('ListingCard market options (A9 — السوق 2.1.1)', () => {
  it('the market card reads as a LINK with the full composed name', () => {
    render(<ListingCard {...MARKET} />);
    const link = screen.getByRole('link');
    const label = link.getAttribute('aria-label') ?? '';
    expect(label).toContain('كراتين شحن مضلعة 40×30 سم');
    // the price in words (detailed, decision 26)
    expect(label).toContain('دينار');
    expect(label).toContain('فلس');
    // the composed name: المنطقة والمدينة والوسم وموثّق (بلا صف وقت بعد 75هـ.2)
    expect(label).toContain('خلدا، عمان');
    expect(label).toContain('إعلان جديد');
    expect(label).toContain(ar['listing.verifiedWord'].text);
    expect(label).toContain('مخبز الأصيل للجملة');
  });

  it('ق2: the save button never fires the card onPress — onSave answers', () => {
    const onPress = vi.fn();
    const onSave = vi.fn();
    const { container } = render(<ListingCard {...MARKET} onPress={onPress} onSave={onSave} />);
    const save = container.querySelector('.mds-listing-card-save') as HTMLElement;
    expect(save).not.toBeNull();
    fireEvent.click(save);
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('the save button: «احفظ الإعلان، {title}» + aria-pressed, the Fill alone carries the state', () => {
    const { container } = render(<ListingCard {...MARKET} onSave={() => {}} saved />);
    const save = container.querySelector('.mds-listing-card-save') as HTMLElement;
    expect(save.getAttribute('aria-pressed')).toBe('true');
    expect(save.getAttribute('aria-label')).toContain(ar['listing.saveOf'].text.replace('{name}', MARKET.label));
    expect(save.className).toContain('mds-listing-card-save--saved');
  });

  it('no onSave and not saved: NO save button at all (#39: never a dead button)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.querySelector('.mds-listing-card-save')).toBeNull();
  });

  it('ق4: at most TWO elements over the photo — save + tag and nothing more (75هـ.2: موثّق moved to the meta row)', () => {
    const { container } = render(<ListingCard {...MARKET} onSave={() => {}} />);
    const figure = container.querySelector('.mds-listing-card-figure') as HTMLElement;
    const overlays = Array.from(figure.children).filter(
      (c) => !(c as HTMLElement).classList.contains('mds-media-fill'),
    );
    expect(overlays.length).toBe(2);
  });

  it('the verified badge and the tag are not buttons', () => {
    const { container } = render(<ListingCard {...MARKET} onSave={() => {}} />);
    expect(container.querySelectorAll('.mds-listing-card-figure button').length).toBe(1); // the save alone
  });

  it('the tag twin rides the text column for the horizontal card (both stay in the DOM; CSS picks one)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.querySelectorAll('.mds-listing-card-tag').length).toBe(1);
    expect(container.querySelectorAll('.mds-listing-card-tag-inline').length).toBe(1);
  });

  it('ق1: the 4:3 ratio is reserved by CSS before load — the default figure (75هـ.2: the market grid went 4:3)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.querySelector('.mds-listing-card-figure--square')).toBeNull();
    const rule = CSS.match(/\.mds-listing-card-figure\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*3/);
    expect(rule).not.toBeNull();
  });

  it('ق3: the price parts never break inside — nowrap parts, wrapping row, unit drops alone', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.querySelector('.mds-listing-card-price--market')).not.toBeNull();
    // the parts carry nowrap and the row wraps (the unit drops alone)
    expect(CSS).toMatch(/\.mds-listing-card-price--market\s*\{[^}]*flex-wrap:\s*wrap/);
    expect(CSS).toMatch(/\.mds-listing-card-price-unit[^{]*\{[^}]*white-space:\s*nowrap/);
    expect(CSS).toMatch(/\.mds-listing-card-price--market \.mds-money\s*\{[^}]*white-space:\s*nowrap/);
  });

  it('ق3: the Money amount rides Money detailed (decision 26) — three decimals', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.textContent).toContain('12.500');
  });

  it('«السعر عند التواصل» replaces the whole price line', () => {
    const { container } = render(
      <ListingCard {...MARKET} price={{ byRequest: true }} lines={undefined} />,
    );
    expect(container.textContent).toContain(ar['listing.priceOnRequest'].text);
    expect(container.querySelector('.mds-money')).toBeNull();
  });

  it('the body rows ride layout.row-line-gap and the title sits layout.card-media-padding under the photo (75هـ.2)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(CSS).toMatch(/\.mds-listing-card-body\s*\{[^}]*var\(--mds-layout-row-line-gap\)/);
    expect(CSS).toMatch(/\.mds-listing-card-body\s*\{[^}]*var\(--mds-layout-card-media-padding\)/);
    expect(container.textContent).toContain('خلدا، عمان');
  });

  it('stale: ToneWaiting 14 + the hint caption', () => {
    const { container } = render(<ListingCard {...MARKET} stale />);
    expect(container.textContent).toContain(ar['listing.staleHint'].text);
    expect(container.querySelector('.mds-listing-card-stale svg')).not.toBeNull();
  });

  it('notice: a StatusBadge under the price with its tone', () => {
    const { container } = render(
      <ListingCard {...MARKET} notice={{ label: 'تغيّر السعر', tone: 'waiting' }} />,
    );
    expect(container.textContent).toContain('تغيّر السعر');
  });

  it('the failed photo carries the category icon 32 on the well — no empty space (concept §8.6)', () => {
    const { container } = render(<ListingCard {...MARKET} icon={<CatMaterialsIcon />} />);
    const img = container.querySelector('.mds-listing-card-figure img');
    fireEvent.error(img as HTMLElement);
    expect(container.querySelector('.mds-listing-card-figure-category')).not.toBeNull();
    // the forced 32 (decision 55's own size.category-icon)
    expect(CSS).toMatch(/\.mds-listing-card-figure-fallback svg\s*\{[^}]*var\(--mds-size-category-icon\)/);
  });

  it('state=unavailable: grayscale photo, the Prohibit tag «لم يعد متاحاً», the rows disappear, «أزل» replaces them — and the card NEVER opens', () => {
    const onRemove = vi.fn();
    const onPress = vi.fn();
    const { container } = render(
      <ListingCard {...MARKET} state="unavailable" onRemove={onRemove} onPress={onPress} />,
    );
    expect(container.querySelector('.mds-listing-card--unavailable')).not.toBeNull();
    expect(container.textContent).toContain(ar['listing.noLonger'].text);
    // the price/lines/time rows are gone
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('أقل طلب');
    expect(container.textContent).not.toContain('منذ 3 ساعات');
    // no link role at all — the card does not open (concept §13.1)
    expect(screen.queryByRole('link')).toBeNull();
    // «أزل» answers (the ds Button rides pointer events — jsdom fires no
    // pointer on click, so the press walks down/up like the Button tests)
    const remove = screen.getByText(ar['listing.remove'].text).closest('button') as HTMLElement;
    fireEvent.pointerDown(remove);
    fireEvent.pointerUp(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('state=unavailable without onRemove: no dead «أزل» button (#39)', () => {
    const { container } = render(<ListingCard {...MARKET} state="unavailable" />);
    expect(container.querySelector('.mds-listing-card-remove')).toBeNull();
  });

  it('state=preview: no press, no save, no focus, no role', () => {
    const { container } = render(<ListingCard {...MARKET} state="preview" onSave={() => {}} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(container.querySelector('.mds-listing-card-save')).toBeNull();
    const root = container.querySelector('.mds-listing-card') as HTMLElement;
    expect(root.getAttribute('tabindex')).toBeNull();
  });

  it('market loading: the SQUARE skeleton photo + four skeleton lines', () => {
    const { container } = render(
      <ListingCard {...MARKET} state="loading" label="…" />,
    );
    expect(container.querySelectorAll('.mds-skeleton').length).toBe(5);
    expect(container.querySelector('.mds-listing-card-figure--square')).not.toBeNull();
    expect(container.querySelector('.mds-listing-card-figure-filler')).not.toBeNull();
  });

  it('mini: 120 wide, no overlays, one-line title, prefix + amount alone in label-strong, no unit', () => {
    const { container } = render(
      <ListingCard {...MARKET} size="mini" verified tag={{ label: 'جديد' }} />,
    );
    const root = container.querySelector('.mds-listing-card') as HTMLElement;
    expect(root.className).toContain('mds-listing-card--mini');
    expect(container.querySelector('.mds-listing-card-save')).toBeNull();
    expect(container.querySelector('.mds-listing-card-verified')).toBeNull();
    expect(container.querySelector('.mds-listing-card-tag')).toBeNull();
    expect(container.textContent).toContain('من');
    expect(container.textContent).toContain('12.500');
    expect(container.textContent).not.toContain('/ الكرتونة');
    expect(CSS).toMatch(/\.mds-listing-card--mini\s*\{[^}]*var\(--mds-size-listing-mini-width\)/);
    expect(CSS).toMatch(/\.mds-listing-card-price--mini\s*\{[^}]*var\(--mds-type-label-strong-font\)/);
  });

  it('ق5 (القرار 72أ): بطاقة الشبكة لا تنقلب أبداً — عمودية بعرض المحتوى عند أي خط، والقلب نمط القوائم خارج الشبكة وحدها (opt-in)', () => {
    // القرار 72أ (17/12/2026): the market-GRID card stays VERTICAL at
    // content width at every font — the decision replaces «البطاقة
    // الأفقية عند الخط الكبير» FOR THE GRID. The horizontal pattern
    // survives for LISTS outside the grid, gated by the `flip`† option
    // (mds-listing-card--flip); without the class NO card flips.
    // تشديد ق5 بنص القرار: على 360×150% و320×125% البطاقة في الشبكة
    // عمودية بلا قص وبلا تمرير أفقي — مسبار scripts-local/probe-q5-
    // decision72.py يقيسها على المحركين، وهذا الاختبار يثبّت البوابة:
    const { container } = render(<ListingCard {...MARKET} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains('mds-listing-card--market')).toBe(true);
    expect(root.classList.contains('mds-listing-card--flip')).toBe(false);
    const flipRoot = render(<ListingCard {...MARKET} flip />).container.firstElementChild as HTMLElement;
    expect(flipRoot.classList.contains('mds-listing-card--flip')).toBe(true);
    expect(CSS).toContain('container-type: inline-size');
    // the LITERAL threshold (no var(): an em through a custom property
    // freezes at the declaring element's font — measured, the var form
    // never flips); the literal tracks the card's own font.
    // #137 (مراجعة الهاتف): the query measures the container's CONTENT
    // box (border − the 8+8 shell), and the list pattern's flip condition is
    // «text < 6em» where text = border − 16 shell − 8 body padding, so
    //   text < 6em ⇔ border < 6em + 24 ⇔ content < 6em + 8.
    // The 2*4px is space-4 spelled out (the file's allowlisted value):
    // 6em + 8 on the content box keeps the list pattern's exact boundary
    // (360@150% and 320@125% flip a LIST card; the grid never does).
    const query = CSS.match(/@container \(max-width: calc\(6em \+ 2 \* 4px\)\)/);
    expect(query).not.toBeNull();
    const block = query ? CSS.slice(query.index) : '';
    // every flip rule is GATED by the opt-in class (the mini card stays
    // excluded) and the axis switch rides the inner STACK (a container
    // query can never style the container itself)
    expect(block).toMatch(/\.mds-listing-card--market\.mds-listing-card--flip:not\(\.mds-listing-card--mini\) \.mds-listing-card-stack\s*\{[^}]*flex-direction:\s*row/);
    // تشديد: لا قاعدة قلب بلا البوابة — كل flex-direction:row داخل
    // الاستعلام يقف خلف الصنف --flip (بطاقة الشبكة عمودية دائماً).
    const rows = (block.match(/flex-direction:\s*row/g) || []).length;
    const gatedBlocks = block.match(/\.mds-listing-card--flip[^{]*\{[^}]*flex-direction:\s*row/g) || [];
    expect(rows).toBe(gatedBlocks.length);
  });

  it('the horizontal flip rides the card: the 96 photo (radius.inset) + 12 + the text column', () => {
    expect(CSS).toMatch(/\.mds-listing-card--market\.mds-listing-card--flip:not\(\.mds-listing-card--mini\) \.mds-listing-card-figure--square\s*\{[^}]*var\(--mds-size-photo-tile\)/);
    expect(CSS).toMatch(/\.mds-listing-card--market\.mds-listing-card--flip:not\(\.mds-listing-card--mini\) \.mds-listing-card-figure--square\s*\{[^}]*var\(--mds-radius-md\)/);
    expect(CSS).toMatch(/\.mds-listing-card--market\.mds-listing-card--flip:not\(\.mds-listing-card--mini\) \.mds-listing-card-body\s*\{[^}]*var\(--mds-space-12\)/);
  });

  it('the market root keeps the press paint and the focus ring of the shared rules', () => {
    expect(CSS).toMatch(/\.mds-listing-card--market:active[^{]*\{[^}]*var\(--mds-motion-press-scale-surface\)/);
    expect(CSS).toMatch(/\.mds-listing-card--market:focus-visible\s*\{[^}]*var\(--mds-color-role-focus-ring\)/);
  });

  it('the save button presses and disables ON ITS ROOT (23.2 — the gate reads the element itself, never the ::before disc)', () => {
    // The 48 touch box paints both channels (IconButton/#70 precedent:
    // the zone owns the press paint); the circle keeps its own scale on
    // :active, dims to disabled-bg when disabled, and never scales then.
    expect(CSS).toMatch(/\.mds-listing-card-save:active\s*\{[^}]*var\(--mds-color-surface-pressed\)/);
    expect(CSS).toMatch(/\.mds-listing-card-save:disabled\s*\{[^}]*var\(--mds-color-disabled-fg\)/);
    expect(CSS).toMatch(/\.mds-listing-card-save:disabled::before\s*\{[^}]*var\(--mds-color-disabled-bg\)/);
    expect(CSS).toMatch(/\.mds-listing-card-save:disabled:active::before\s*\{\s*transform: none/);
  });
});

describe('R2-D3 (العين الجديدة): «من 35,000 د» بعزل صحيح في البطاقة المصغرة — والوحدة تدفق نص لا داخل الجزيرة', () => {
  it('the digits ride ALONE in the LTR island and «د» flows after it as a separate span (Money\'s own anatomy)', () => {
    const { container } = render(
      <ListingCard {...MARKET} size="mini" price={{ prefix: 'من', amount: 35000 }} />,
    );
    const digits = container.querySelector('.mds-listing-card-price-digits') as HTMLElement;
    const unit = container.querySelector('.mds-listing-card-price-unit-mini') as HTMLElement;
    expect(digits).not.toBeNull();
    expect(unit).not.toBeNull();
    // the island carries the NUMBER ONLY — never the unit (the old
    // whole-display island glued «د» inside and RTL read «من د 35,000»)
    expect(digits.getAttribute('dir')).toBe('ltr');
    expect((digits.textContent ?? '').replace(/\u00A0/g, ' ')).toBe('35,000.000');
    expect(unit.textContent).toBe('د');
    // DOM order: prefix → digits island → unit (RTL flow then paints
    // «من» rightmost, the digits, and «د» left of them — like the full card)
    const price = container.querySelector('.mds-listing-card-price--mini') as HTMLElement;
    const order = [...price.children].map((c) => (c as HTMLElement).className);
    expect(order[0]).toContain('mds-listing-card-price-prefix');
    expect(order[1]).toContain('mds-listing-card-price-amount');
  });

  it('the unit gap is Money\'s own token by name — and the VALUE passes through as-is (R4-49 belongs to the data layer, never the card)', () => {
    const css = readFileSync(join(__dirname, 'ListingCard.css'), 'utf8');
    expect(css).toMatch(/\.mds-listing-card-price-amount\s*\{[^}]*gap:\s*var\(--mds-layout-amount-unit-gap\)/s);
    const { container } = render(
      <ListingCard {...MARKET} size="mini" price={{ prefix: 'من', amount: 12.5 }} />,
    );
    // 12.5 arrives as dinars-decimal and renders 12.500 — the card never
    // multiplies or divides the host's value
    expect(container.querySelector('.mds-listing-card-price-digits')?.textContent).toBe('12.500');
  });
});

describe('ListingCard mini strips — one height (ملاحظة المالك بعد 0.17.5)', () => {
  it('البطاقة الصغيرة لا تلغي تمدد الصف: بطاقات الشريط الواحد ارتفاع واحد (ق2)', () => {
    // ق2: «بطاقات في صف واحد تتشارك ارتفاعاً واحداً (الصف يتمدد)» —
    // جذر البطاقة align-self: stretch، والنسخة الصغيرة كانت تلغيه
    // flex-start فقامت كل بطاقة بارتفاع محتواها (بطاقة «السعر عند
    // التواصل» بلا سطر سعر أقصر 20px بخط 100% و40px بخط 200%).
    expect(CSS).toMatch(/\.mds-listing-card\s*\{[^}]*align-self:\s*stretch/s);
    const miniBlock = CSS.match(/\.mds-listing-card--mini\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(miniBlock).toContain('inline-size');
    expect(miniBlock).not.toMatch(/align-self:\s*flex-start/);
  });
});
