/**
 * KeyValueList.tsx — the fixed detail pairs (BATCH2-SPECS §1.15).
 *
 * - Each pair stacks VERTICALLY: the term `caption` in text-secondary,
 *   layout.row-line-gap, then the value `body` in text-primary; between
 *   pairs layout.row-gap. The app composes the Well around the list
 *   (Well's 23.21 allow-list names this component as a child).
 * - String values render with dir="auto" (text, phones, and dates all
 *   resolve correctly); node values render composed (Money, isolated
 *   spans). A missing value renders «—» (BRIEF 8 — never a zero).
 * - Loading rests the pairs on skeletons (caption + body lines).
 * - Screen reader (§1.15-7): a real description list — dl, dt, dd.
 * - Motion: none (§1.15-5). 200%: the value breaks without a line
 *   ceiling (it is the content). 320: the well's width.
 * - هـ.3 (MICRO-VISUAL-POLISH-1.0): `columns={2}` lays the pairs as
 *   P3-like cells in a two-column grid (the market's dealing-info short
 *   values). Default `1` keeps the vertical stack exactly as it was.
 * - R3/5 (design-kit/8-edit-movement V01): `layout="inline"` sets each
 *   pair on ONE line — the term at the start, the value at the end, a 44
 *   row floor and a hairline between rows. The app composes the card
 *   (Surface) around the list.
 */
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import type { KeyValueItem, KeyValueListProps } from './KeyValueList.types';
import './KeyValueList.css';

const MISSING = '—';
const SKELETON_PAIRS = 3;

function Value({ item }: { item: KeyValueItem }) {
  if (item.value === undefined || item.value === null || item.value === '') {
    // BRIEF 8: the missing value is «—», never a zero.
    return (
      <dd className="mds-key-value-value mds-type-body mds-key-value-value--missing">
        {MISSING}
        {item.trailing ? <span className="mds-key-value-trailing">{item.trailing}</span> : null}
      </dd>
    );
  }
  const value =
    item.direction !== undefined && (typeof item.value === 'string' || typeof item.value === 'number') ? (
      // القرار 85 §2.5: a direction declares the string an amount —
      // Money owns its shape, color and reader text.
      <Money value={item.value} direction={item.direction} />
    ) :
    typeof item.value === 'string' || typeof item.value === 'number' ? (
      // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
      // the container's start alignment (a left-hugging phone broke the
      // value column), while the digits' own order stays LTR.
      <bdi dir="auto">{item.value}</bdi>
    ) : (
      item.value
    );
  return (
    <dd className="mds-key-value-value mds-type-body">
      {value}
      {item.trailing ? <span className="mds-key-value-trailing">{item.trailing}</span> : null}
    </dd>
  );
}

export function KeyValueList({
  items,
  variant = 'default',
  layout = 'default',
  columns = 1,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: KeyValueListProps) {
  const classes = [
    'mds-key-value',
    variant === 'icon' ? 'mds-key-value--icon' : '',
    /* R3/5: صف واحد — الاسم في الطرف والقيمة في الطرف المقابل، وخط
     * شعري بين الصفوف (نموذج 8-edit-movement ‏V01 ‎.ln). */
    layout === 'inline' ? 'mds-key-value--inline' : '',
    /* هـ.3: العمودان يرسمان الأزواج خلايا P3 — الشبكة على الجذر
     * نفسه فتصل كل حالات variant كما هي. */
    columns === 2 ? 'mds-key-value--cols-2' : '',
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    state !== 'idle' ? `mds-key-value--${state}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <dl
      ref={ref}
      id={id}
      style={style}
      className={classes}
      aria-busy={state === 'loading' || undefined}
      data-ds-check="key-value-list"
      {...rest}
    >
      {state === 'loading'
        ? Array.from({ length: SKELETON_PAIRS }, (_, index) => (
            <div key={index} className="mds-key-value-pair">
              <dt className="mds-key-value-term mds-type-caption" aria-hidden="true">
                <Skeleton variant="caption" />
              </dt>
              <dd className="mds-key-value-value mds-type-body" aria-hidden="true">
                <Skeleton variant="body" />
              </dd>
            </div>
          ))
        : items.map((item, index) => (
            <div
              key={item.label}
              className="mds-key-value-pair"
              data-ds-check={
                index === 0
                  ? variant === 'icon'
                    ? 'key-value-pair-icon'
                    : layout === 'inline'
                      ? 'key-value-pair-inline'
                      : 'key-value-pair'
                  : undefined
              }
            >
              {/* بند 103: قياس مستقل موثق لنمط الأيقونة — نمط icon سطر واحد
                  (مواصفة السوق §2.1.5: أيقونة 20
                  ثم space-12 ثم القيمة)، فارتفاع الزوج سطر القيمة body لا
                  إيقاع الزوج الافتراضي 50؛ غطاس ds-measure يحتاج هوية
                  مستقلة (key-value-pair-icon في measure-spec.json). */}
              {variant === 'icon' && item.icon ? (
                /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
                 * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
                <dt className="mds-key-value-term mds-type-caption mds-visually-hidden">{item.label}</dt>
              ) : (
                <dt className="mds-key-value-term mds-type-caption">{item.label}</dt>
              )}
              {variant === 'icon' && item.icon ? (
                <span className="mds-key-value-icon" aria-hidden="true">{item.icon}</span>
              ) : null}
              <Value item={item} />
            </div>
          ))}
    </dl>
  );
}
