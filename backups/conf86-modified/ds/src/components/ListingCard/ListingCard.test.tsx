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
  it('R2 §2: سطر الميتا الواحد — المدينة والوقت وحدهما؛ اسم المورد في M-09 و«موثّق» أيقونة فوق الصورة (يحل محل 75هـ.2)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    const meta = container.querySelector('.mds-listing-card-meta') as HTMLElement;
    expect(meta).not.toBeNull();
    expect(meta.textContent).toContain('خلدا، عمان');
    // the row is ONE line — the old caption rows are gone
    expect(container.querySelectorAll('.mds-listing-card-line').length).toBe(0);
    // R2 §2: اسم المورد غاب عن البطاقة كلها — المورد في صفحة التفاصيل
    expect(container.textContent).not.toContain('مخبز الأصيل للجملة');
    // وكلمة «موثّق» غابت نصاً — موثّق أيقونة SealCheck فوق الصورة الآن
    expect(meta.textContent).not.toContain(ar['supplier.verified'].text);
    expect(container.querySelector('.mds-listing-card-meta-verified')).toBeNull();
    expect(container.querySelector('.mds-listing-card-figure .mds-listing-card-verified')).not.toBeNull();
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
    // the composed name: المدينة والوقت والوسم وموثّق — وبلا اسم المورد
    // (R2 §2: اسم المورد في M-09 وحده)
    expect(label).toContain('خلدا، عمان');
    expect(label).toContain('إعلان جديد');
    expect(label).toContain(ar['listing.verifiedWord'].text);
    expect(label).not.toContain('مخبز الأصيل للجملة');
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

  it('ق4: at most THREE elements over the photo — موثّق + save + tag and nothing more (R2 §2: موثّق عاد فوق الصورة)', () => {
    const { container } = render(<ListingCard {...MARKET} onSave={() => {}} />);
    const figure = container.querySelector('.mds-listing-card-figure') as HTMLElement;
    const overlays = Array.from(figure.children).filter(
      (c) => !(c as HTMLElement).classList.contains('mds-listing-card-figure-fallback')
        && !(c as HTMLElement).classList.contains('mds-listing-card-photo'),
    );
    expect(overlays.length).toBe(3);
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

  it('ق1: الصورة مربعة (1:1) في نمط السوق دائماً — محجوزة قبل التحميل (R2 §2 يحل محل 4:3)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    expect(container.querySelector('.mds-listing-card-figure--square')).not.toBeNull();
    // نمط الدفعة الثانية يبقى 4:3 بلا خيار (اختبار الأساس أدناه)
    const baseRule = CSS.match(/\.mds-listing-card-figure\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*3/);
    expect(baseRule).not.toBeNull();
    const marketRule = CSS.match(/\.mds-listing-card--market:not\(\.mds-listing-card--mini\) \.mds-listing-card-figure\s*\{[^}]*aspect-ratio:\s*1 \/ 1/s);
    expect(marketRule).not.toBeNull();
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

  it('state=unavailable (R2 §2): الصورة بتشبع 0 وشفافية 60%، والسعر «غير متاح» بلون ثانوي، و«أزل» باقٍ — والبطاقة تبقى قابلة للفتح', () => {
    const onRemove = vi.fn();
    const onPress = vi.fn();
    const { container } = render(
      <ListingCard {...MARKET} state="unavailable" onRemove={onRemove} onPress={onPress} />,
    );
    expect(container.querySelector('.mds-listing-card--unavailable')).not.toBeNull();
    expect(container.textContent).toContain(ar['listing.noLonger'].text);
    // السعر المستبدل بـ«غير متاح» (لا رقم ولا خط السعر العريض)
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).toContain(ar['listing.unavailablePrice'].text);
    // سطر الميتا باقٍ (R2 §2 يستبدل السعر وحده)
    expect(container.textContent).toContain('خلدا، عمان');
    // البطاقة رابط يُفتح (R2 §2 «وتبقى البطاقة قابلة للفتح»)
    expect(screen.queryByRole('link')).not.toBeNull();
    const root = container.querySelector('.mds-listing-card') as HTMLElement;
    fireEvent.pointerDown(root);
    fireEvent.pointerUp(root);
    expect(onPress).toHaveBeenCalledTimes(1);
    // «أزل» يجيب أيضاً (الزر النصي — أفعال البطاقة في المحفوظة)
    const remove = screen.getByText(ar['listing.remove'].text).closest('button') as HTMLElement;
    fireEvent.pointerDown(remove);
    fireEvent.pointerUp(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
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

  it('market loading (R2 §2): المربع 1:1 وثلاثة مستطيلات (50/90/60) — لا أربعة', () => {
    const { container } = render(
      <ListingCard {...MARKET} state="loading" label="…" />,
    );
    expect(container.querySelectorAll('.mds-skeleton').length).toBe(4);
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

/* ============================================================
 * R2 §2 (بطاقة إعلان السوق — يحل محل 75هـ.2): الصورة 1:1 حتى
 * الحواف، والسعر أول شيء تحتها، والعنوان سطران، ثم سطر ميتا واحد
 * «{المدينة} · {منذ}» — ثلاثة أسطر نص لا ستة، واسم المورد في M-09.
 * ========================================================== */
describe('R2 §2 — بطاقة إعلان السوق: سعر أولاً وثلاثة أسطر وصورة حتى الحواف', () => {
  it('السعر أول صف نصي قبل العنوان (قرار السوق: السعر أولاً ما يُقرأ به)', () => {
    const { container } = render(<ListingCard {...MARKET} />);
    const body = container.querySelector('.mds-listing-card-body') as HTMLElement;
    const price = body.querySelector('.mds-listing-card-price--market') as HTMLElement;
    const title = body.querySelector('.mds-listing-card-title') as HTMLElement;
    expect(price).not.toBeNull();
    expect(title).not.toBeNull();
    // السعر قبل العنوان في DOM (فوقه في RTL)
    expect(title.compareDocumentPosition(price) & Node.DOCUMENT_POSITION_PRECEDING).not.toBe(0);
    // والميتا تحتهما
    const meta = body.querySelector('.mds-listing-card-meta') as HTMLElement;
    expect(meta).not.toBeNull();
    expect(title.compareDocumentPosition(meta) & Node.DOCUMENT_POSITION_FOLLOWING).not.toBe(0);
  });

  it('سطر الميتا الوحيد «{المدينة} · {منذ}» بفراغين غير قابلين للكسر — وبلا اسم المورد (اسم المورد في M-09)', () => {
    const { container } = render(
      <ListingCard {...MARKET} lines={['الزرقاء', 'منذ ساعة']} supplier="مؤسسة الخطيب للتغليف" />,
    );
    const meta = container.querySelector('.mds-listing-card-meta') as HTMLElement;
    expect(meta.textContent).toContain('الزرقاء\u00A0·\u00A0منذ ساعة');
    // اسم المورد غاب عن البطاقة كلها (انتقل إلى صفحة التفاصيل)
    expect(container.textContent).not.toContain('مؤسسة الخطيب للتغليف');
    // ولا كلمة «موثّق» نصاً في الميتا — الموثق أيقونة فوق الصورة الآن
    expect(meta.textContent).not.toContain(ar['supplier.verified'].text);
    expect(container.querySelector('.mds-listing-card-meta-verified')).toBeNull();
  });

  it('البند 163/فحص 21: التاريخ في سطر الميتا معزول — «08/12/2026» داخل bdi dir="ltr" لا نصاً سائباً', () => {
    const { container } = render(
      <ListingCard {...MARKET} lines={['عمان', '08/12/2026']} />,
    );
    const meta = container.querySelector('.mds-listing-card-meta') as HTMLElement;
    expect(meta.textContent).toContain('08/12/2026');
    // الفاصل nbsp يبقى ملتصقاً بجيرتيه — والتاريخ داخل عزل LTR (R3).
    const part = [...meta.querySelectorAll('.mds-listing-card-meta-part')].find(
      (p) => (p.textContent ?? '').includes('08/12/2026'),
    ) as HTMLElement;
    expect(part).toBeTruthy();
    const bdi = part.querySelector('bdi[dir="ltr"]');
    expect(bdi).not.toBeNull();
    expect(bdi!.textContent).toBe('08/12/2026');
    // والمدينة (نص عربي بلا أرقام) بلا عزل غبي — نص خام كما هو.
    const cityPart = [...meta.querySelectorAll('.mds-listing-card-meta-part')].find(
      (p) => (p.textContent ?? '').includes('عمان'),
    ) as HTMLElement;
    expect(cityPart.querySelector('bdi')).toBeNull();
  });

  it('موثّق: أيقونة SealCheck (VerifiedIcon fill) فوق الصورة في دائرة سطحية 24 بجهة البداية — وكلمة «موثّق» للقارئ فقط', () => {
    const { container } = render(<ListingCard {...MARKET} verified />);
    const overPhoto = container.querySelector('.mds-listing-card-figure .mds-listing-card-verified') as HTMLElement;
    expect(overPhoto).not.toBeNull();
    // أيقونة SealCheck فعلية داخل الدائرة
    expect(overPhoto!.querySelector('svg')).not.toBeNull();
    // والكلمة تُقرأ للقارئ (aria على البطاقة)
    expect(container.querySelector('[role="link"]')?.getAttribute('aria-label')).toContain(ar['listing.verifiedWord'].text);
  });

  it('غير متاح: الصورة بتشبع 0 وشفافية 60%، وشارة «لم يعد متاحاً»، والسعر «غير متاح» بلون ثانوي — والبطاقة تبقى قابلة للفتح', () => {
    const onOpen = vi.fn();
    const { container } = render(<ListingCard {...MARKET} state="unavailable" onPress={onOpen} />);
    // شارة «لم يعد متاحاً» فوق الصورة
    expect(container.querySelector('.mds-listing-card-tag')?.textContent).toContain(ar['listing.noLonger'].text);
    // السعر المستبدل بـ«غير متاح» بلون ثانوي (ليس خط السعر العريض)
    const gone = container.querySelector('.mds-listing-card-price--unavailable') as HTMLElement;
    expect(gone.textContent).toContain(ar['listing.unavailablePrice'].text);
    expect(gone.className).toContain('mds-type-label');
    expect(gone.className).not.toContain('mds-type-amount');
    // البطاقة تبقى قابلة للفتح (R2 §2 «وتبقى البطاقة قابلة للفتح»)
    const root = container.querySelector('.mds-listing-card') as HTMLElement;
    fireEvent.pointerDown(root);
    fireEvent.pointerUp(root);
    expect(onOpen).toHaveBeenCalledTimes(1);
    // والتشبع والشفافية في CSS
    const unBlock = CSS.match(/\.mds-listing-card--unavailable \.mds-listing-card-figure\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(unBlock).toMatch(/grayscale\(1\)/);
    expect(unBlock).toMatch(/opacity:\s*\.6/);
  });

  it('التحميل: مربع 1:1 ثم ثلاثة مستطيلات بعرض 50% و90% و60% — لا أربعة أسطر', () => {
    const { container } = render(<ListingCard {...MARKET} state="loading" />);
    expect(container.querySelector('.mds-listing-card-figure--square')).not.toBeNull();
    const rects = [...container.querySelectorAll('.mds-listing-card-body .mds-skeleton')];
    expect(rects.length).toBe(3);
  });

  it('CSS: بلا حشوة حول الصورة — الجذر padding 0 وoverflow hidden والصورة تملأ العرض، وكتلة النص 12 جانباً و8 فوق و12 تحت وارتفاعها الأدنى 6em', () => {
    const marketBlock = CSS.match(/\.mds-listing-card--market:not\(\.mds-listing-card--mini\)\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(marketBlock).toMatch(/padding:\s*0/);
    expect(marketBlock).toMatch(/overflow:\s*hidden/);
    expect(marketBlock).toMatch(/border-radius:\s*var\(--mds-radius-lg\)/);
    // كتلة النص: 12 جانباً، 8 فوق، 12 تحت، وبلا card-media-padding
    const bodyBlock = CSS.match(/\.mds-listing-card--market:not\(\.mds-listing-card--mini\) \.mds-listing-card-body\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(bodyBlock).toMatch(/padding:\s*var\(--mds-space-8\)\s+var\(--mds-space-12\)\s+var\(--mds-space-12\)/);
    expect(bodyBlock).not.toContain('card-media-padding');
    expect(bodyBlock).toMatch(/min-block-size:\s*var\(--mds-size-listing-card-text-min\)/);
    // والصورة مربعة دائماً في نمط السوق
    const squareBlock = CSS.match(/\.mds-listing-card--market:not\(\.mds-listing-card--mini\) \.mds-listing-card-figure\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(squareBlock).toMatch(/aspect-ratio:\s*1 \/ 1/);
    expect(squareBlock).toMatch(/border-radius:\s*0/);
    expect(squareBlock).not.toContain('entity-image-edge');
  });

  it('CSS: العنوان type.label (14/500) بسطرين حداً وreserve لسطرين، وخط 200% يرخي إلى 3 أسطر باستعلام الحاوية نفسه', () => {
    const titleBlock = CSS.match(/\.mds-listing-card--market:not\(\.mds-listing-card--mini\) \.mds-listing-card-title\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(titleBlock).toContain('--mds-type-label-');
    // الكلامب الفعلي بالمثلث القياسي+الويبكِت (القياسي وحده غير معرَّف
    // في محركي هذا الجهاز — العنوان كان بلا قص)
    expect(titleBlock).toMatch(/-webkit-line-clamp:\s*2/);
    expect(titleBlock).toMatch(/line-clamp:\s*2/);
    expect(titleBlock).toMatch(/min-block-size:\s*calc\(2 \* var\(--mds-type-label-line\)\)/);
    // وعند ضيق البطاقة نسبة لخطها (عملياً 200%) العنوان حتى 3 أسطر
    const clamp3 = CSS.match(/@container[^{]*\{[^@]*-webkit-line-clamp:\s*3/s);
    expect(clamp3).not.toBeNull();
  });

  it('CSS: زر الحفظ بخلفية surface بشفافية 90% (دائرة 32) وأيقونته brand-text — و«موثّق» دائرة 24 بخلفية surface', () => {
    const saveBefore = CSS.match(/\.mds-listing-card-save::before\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(saveBefore).toMatch(/color-mix\(in srgb,\s*var\(--mds-color-surface\) 90%,\s*transparent\)/);
    const saveColor = CSS.match(/\.mds-listing-card-save\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(saveColor).toMatch(/color:\s*var\(--mds-color-brand-text\)/);
    const verifiedBlock = CSS.match(/\.mds-listing-card-verified\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(verifiedBlock).toMatch(/--mds-size-badge/);
    expect(verifiedBlock).toMatch(/background-color:\s*var\(--mds-color-surface\)/);
  });

  it('ظهور الصورة بعد تحميلها: شفافية بمدة motion.duration.sm فوق البئر — وتُلغى بتقليل الحركة', () => {
    const imgBlock = CSS.match(/\.mds-listing-card-photo\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(imgBlock).toMatch(/opacity:\s*0/);
    expect(imgBlock).toMatch(/transition:\s*opacity var\(--mds-motion-duration-sm\)/);
    const loadedBlock = CSS.match(/\.mds-listing-card-photo--loaded\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(loadedBlock).toMatch(/opacity:\s*1/);
    const reduced = CSS.match(/@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*\.mds-listing-card-photo[^}]*\}[^}]*\}/s)?.[0] ?? '';
    expect(reduced).toMatch(/transition:\s*none/);
  });
});
