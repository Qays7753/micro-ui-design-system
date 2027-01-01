/**
 * ObjectRow — the list row of an object (BRIEF 23.4).
 *
 * - Order from the start (RTL: right): EntityMark 44 → 12 → the text
 *   column (flex: 1, min-width: 0 — the title ellipsizes, NEVER the
 *   amount) → 12 → the end column (width by content, never truncated).
 * - Baselines: the title sits on the value's baseline; the caption sits
 *   on the time's baseline (align-items: baseline on both columns'
 *   first/second lines via matched line-heights).
 * - Heights (و-1 هـ1): the height follows what STARTS the row — an entity
 *   row renders EntityMark 44, so every entity row is 72, one line or two;
 *   the one-line row centers its text vertically. An ICON row (ت4 1.7: a
 *   ReactNode `leading` — an action or a setting) starts with the icon 20
 *   in text-secondary and rides the row-plain 56 height.
 * - Press: the row-inset treatment (23.2 + 1.7 ت13): surface-pressed
 *   background, inset 8 from the surface's edges (the row's own padding
 *   absorbs the inset so the CONTENT never moves), corner radius r-sm 8 —
 *   to sit inside a surface whose own corner is 16 (radius.lg). No
 *   trailing «›» (23.24).
 * - Landed (1.7 ت12): after a save closes its sheet the affected row
 *   plays motion.landed ONCE — brand-selected-bg fading to transparent
 *   over 1200ms ease-out (reduced motion: no fade; the Toast alone
 *   signals) — with the same floating-inset geometry as the press.
 * - End column (ت5 1.7): a row WITHOUT a value shows NOTHING at its end —
 *   «—» belongs to a LABELED value cell (KeyValueList, Metric), never to
 *   an object row.
 * - Values (batch-2 1.2): a FINANCIAL value must be passed as a <Money>
 *   node (md size — 23.4 fixes the size, not the shape) so the sign and
 *   the unit «د» ride on Money and the hidden-amounts context applies
 *   (23.22). Non-financial numbers stay plain text. A raw «45 د» text
 *   value FAILS the ds-money gate (rule 1: every amount through Money).
 */
import { type ReactNode } from 'react';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { SlideName } from '../SlideName/index';
import {
  rowMotionAnimationEnd,
  rowMotionAttrs,
  useRowLandedEnd,
} from '../../motion/row-motion';
import { EntityMark } from '../EntityMark/index';

/** A ReactNode leading is the icon-row pattern (ت4); a string is the mark's
 *  value (the app's explicit opt-in); undefined/false render NO mark — C5
 *  (#62, owner ruling 2026-12-13): an operational row starts with its
 *  text, never an EntityMark grown from the label. */
function isIconLead(leading: ReactNode): leading is ReactNode {
  return leading !== undefined && leading !== null && typeof leading !== 'string';
}
import type { ObjectRowProps } from './ObjectRow.types';
import './ObjectRow.css';

/** conf94 ب1-1: هل عقدة الـtrailing عنصر React تفاعلي (يحمل
 *  onPress/onClick)؟ نص وشارة StatusBadge ليسا كذلك. */
function isReactElementWithPress(node: unknown): boolean {
  if (node == null || typeof node !== 'object' || !('props' in node)) return false;
  const props = (node as { props?: Record<string, unknown> }).props;
  if (!props) return false;
  return 'onPress' in props || 'onClick' in props;
}

export function ObjectRow({
  leading,
  tone,
  leadingTone,
  density = 'regular',
  trailingBeside = false,
  editable = false,
  brandText = false,
  label,
  labelEnd,
  caption,
  value,
  highlight,
  trailing,
  selected = false,
  danger = false,
  layout = 'wrap',
  onPress,
  landed = false,
  onLandedEnd,
  presence,
  onPresenceEnd,
  disabled = false,
  className,
  id,
  style,
  ref,
  ...rest
}: ObjectRowProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled });
  const interactive = onPress !== undefined;
  /* conf95 ب1 (يحل محل إصلاح conf94 ب1-1): صف تفاعلي يحمل
   *  trailing تفاعليًا (زر «دفعت») — منطقة الصف القابلة للضغط
   *  زر حقيقي <button> داخل الجذر div، والزر الجانبي شقيق لها
   *  لا داخلها. هكذا: (أ) لا زر داخل زر في DOM، و(ب) Enter و
   *  Space على منطقة الصف يفتحانه (زر حقيقي بلا معالج مفاتيح
   *  يدوي — الرفع السابق جعل الجذر div بtabIndex بلا معالج
   *  فماتت المفاتيح)، و(ج) لمسة الزر الجانبي لا تعبر إلى
   *  الصف (أخوان لا تداخل)، و(د) قارئ الشاشة يقرأ زرين
   *  مستقلين. الشكل لا يتغير: الجذر يحمل أصناف الصف كلها
   *  وdata-ds-check كما كانت، ومنطقة الصف شفافة بلا حدود
   *  ولا خلفية تمتد على الصف عدا الزر الجانبي. الصف بلا
   *  trailing تفاعلي يبقى <button> كما كان (لا تغيير DOM). */
  const hasInteractiveTrailing =
    trailing !== undefined && trailing !== null && typeof trailing === 'object'
    && (Array.isArray(trailing)
      ? trailing.some(isReactElementWithPress)
      : isReactElementWithPress(trailing));
  // ح26 (A10): the ladder's landing light — the timer IS the onLandedEnd
  // channel (ت11): landedTotalMs = hold + fade exactly (ق1: 800/1200 ±32),
  // it fires ONCE per landing round on every engine and needs no CSS
  // event, so the animation never races the callback.
  useRowLandedEnd(landed, onLandedEnd);
  const classes = [
    'mds-object-row',
    isIconLead(leading) && !leadingTone ? 'mds-object-row--icon' : '',
    /* القرار 75(أ): the mark-lead variant rides its own class so the
       list divider's lead (44 + gap) can follow it in CSS — the icon
       lead already had one (--icon). */
    typeof leading === 'string' ? 'mds-object-row--mark' : '',
    /* R3/4 + 276/5 (جولة الإصلاح 31/12/2026): صف يبدأ بدائرة ملوّنة
       (لوحة الحساب §8) أو دائرة neutral (S01) — دائرة المكتبة
       mds-row-circle بنغمتها، والأيقونة من `leading`. */
    leadingTone ? 'mds-object-row--circle' : '',
    /* البند 269: الكثافة المدمجة المشتركة مع OrderRow. */
    density === 'tight' ? 'mds-object-row--tight' : '',
    trailingBeside ? 'mds-object-row--trailing-beside' : '',
    editable ? 'mds-object-row--editable' : '',
    isPressed ? 'mds-object-row--pressed' : '',
    landed ? 'mds-object-row--landed' : '',
    selected ? 'mds-object-row--current' : '',
    disabled ? 'mds-object-row--disabled' : '',
    interactive ? '' : 'mds-object-row--passive',
    layout === 'share' ? 'mds-object-row--share' : '',
    /* MICRO-R7 (06-rows §1): صف بلا سطر ثانٍ (لا وصف ولا كمية) — في
       الوسط؛ الصف ذو السطر الثاني يبدأ سطوره من أعلى (الشكل المعتمد). */
    caption === undefined && labelEnd === undefined ? 'mds-object-row--single' : '',
    /* ع5 (COMPONENTS-AUDIT-20261225): الصف التدميري — العنوان
       بلون problem-fg (نُقل من قواعد المحاكاة الجانبية). */
    danger ? 'mds-object-row--danger' : '',
    /* القسم 9ب/3: صف الإضافة في لوحة الحساب — العنوان والأيقونة بلون brand-text. */
    brandText ? 'mds-object-row--brand-text' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* conf94 ب1-1: زر داخل زر DOM غير صالح — الجذر عنصر نقر
   *  (role=button + tabIndex) عندما يحمل trailing تفاعليًا. */
  const Root = interactive && !hasInteractiveTrailing ? 'button' : 'div';

  /* conf95 ب1: محتوى الصف البصري (العلامة/الأيقونة، النص،
   *  والقيمة) — عند trailing تفاعلي تُلف منطقة اللمس في زر
   *  حقيقي يحمل نقر الصف. العمود الأخير (القيمة + الـtrailing)
   *  يظل خارج زر المنطقة: القيمة والوقت الشقيقان للزر
   *  الجانبي بجانبه — لا زر داخل زر أبدًا. */
  const body = (
    <>
      {leadingTone && leading !== undefined && leading !== false ? (
        /* R3/4: the category circle (36, three tones) or the neutral
           circle (40) carries the leading icon; the tones live on the
           shared .mds-row-circle classes. */
        <span
          className={['mds-row-circle', `mds-row-circle--${leadingTone}`].join(' ')}
          aria-hidden="true"
        >
          {leading}
        </span>
      ) : leading === undefined || leading === false ? null : isIconLead(leading) ? (
        /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
           icon 20 in text-secondary — no 44 mark box, a row-plain height. */
        <span className="mds-object-row-icon" aria-hidden="true">{leading}</span>
      ) : (
        /* C5 (#62): the mark renders ONLY on the app's explicit opt-in (a
           string leading = the letter) — an operational row never grows
           an EntityMark from its label by default. */
        <EntityMark
          size="md"
          tone={tone}
          value={typeof leading === 'string' ? leading : undefined}
        />
      )}
      <span className="mds-object-row-text">
        {/* MICRO-R7 (06-rows §1): الاسم على سطر واحد دائماً — ما اتسع له
            سطره سكن، وما طال خفّ طرفه ومشى وحده (طابور SlideName واحد
            لكل الشاشة)، وبلا «…» (المحذوف). القرار 21 (#51) باقٍ: كلمة
            التمييز بلونها — النص المسموع كامل والحركة شكل لا نص
            (القسم 4: لا تُضاف الحركة إلى القارئ). */}
        <span className="mds-object-row-title mds-type-body-strong">
          <SlideName>
            {typeof label === 'string' && highlight && label.includes(highlight)
              ? label.split(highlight).flatMap((part, i, arr) => [
                  part,
                  i < arr.length - 1
                    ? <span key={i} className="mds-object-row-hl">{highlight}</span>
                    : null,
                ])
              : label}
          </SlideName>
        </span>
        {/* MICRO-R7 (القسم 5 — البندان 215 و216 يحل محلهما): الكمية
            (labelEnd) انتقلت من الاسم إلى أول السطر الثاني فلا تختفي
            قبل أن يمشي الاسم. نص حقيقي في سطر الوصف — قارئ الشاشة
            يسمعه مرة واحدة مع الكل. */}
        {labelEnd !== undefined || caption ? (
          <span className="mds-object-row-caption mds-type-caption">
            {labelEnd !== undefined ? (
              <span className="mds-object-row-quantity">{labelEnd}</span>
            ) : null}
            {labelEnd !== undefined && caption ? ' ' : null}
            {/* R3 (check 21): a string caption's date/time digits ride the
                shared LTR isolation; a node caption owns its own spans. */}
            {typeof caption === 'string' ? IsolatedText({ text: caption }) : caption}
          </span>
        ) : null}
      </span>
    </>
  );

  /* conf95 ب1: العمود الأخير — خارج زر منطقة الصف: القيمة
   *  والوقت/الشارة والزر الجانبي كلهم أشقاء في الجذر. */
  const endColumn = (
    <>
      {value !== undefined ? (
        <span
          className={[
            'mds-object-row-value',
            'mds-type-amount-row',
            /* القرار 21 (#51): «والمجموع بلونه» — a plain
             * rides the same accent as the label's word. */
            highlight && typeof value === 'string' ? 'mds-object-row-value--hl' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {typeof value === 'string' ? (
            /* ع4: أرقام القيمة وحدها في العزل المشترك (IsolatedText) والحرف
                ص/م أو الكلمة العربية خارجه — عزل السطر كله بـbdi ltr كان
                يقلب «11:00 ص» إلى «ص 11:00» ويعكس ترتيب أي قيمة تحمل
                كلمة عربية. */
            IsolatedText({ text: value })
          ) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            value
          )}
        </span>
      ) : null}
      {trailing ? (
        /* conf97 ب1-1: مصفوفة trailing — كل عنصر في span مستقل
         *  داخل span العمود (.mds-object-row-end بalign-items:
         *  flex-end) فتصفّ حواف كل العناصر على خط واحد من
         *  جهة نهاية الصف (المبلغ والشارة وزر «دفعت» في
         *  مواعيد الدفع). الرسم القديم كان يلفّ المصفوفة
         *  كلها داخل .mds-object-row-time واحد — بلوك نص،
         *  سطوره منسّقة لجهة بداية السطر فتفاوتت البدايات.
         *  السلسلة الواحدة تبقى كما كانت تمامًا. */
        Array.isArray(trailing) ? (
          trailing.filter((t) => t !== null && t !== undefined && t !== false).map((t, i) => (
            <span key={i} className="mds-object-row-time mds-type-caption">
              {typeof t === 'string' ? IsolatedText({ text: t }) : t}
            </span>
          ))
        ) : (
          <span className="mds-object-row-time mds-type-caption">
            {/* R3 (check 21): the row's time («10:24 ص») — digits
                isolated, the ص/م word outside, the Money anatomy. */}
            {typeof trailing === 'string' ? IsolatedText({ text: trailing }) : trailing}
          </span>
        )
      ) : null}
    </>
  );

  /* conf95 ب1: عند trailing تفاعلي — منطقة الصف زر حقيقي
   *  (button) يحمل pressProps الصف وdisabled، شفاف بلا حدود
   *  ولا خلفية ويمتد على الصف كله (flex:1) كي تظل منطقة
   *  اللمس كاملة، والزر الجانبي شقيق له في الجذر div.
   *  Enter وSpace يعملان لأنه زر أصلي. الصف العادي (بلا
   *  trailing تفاعلي) كما كان تمامًا: الجذر button يحمل
   *  body مباشرة. */
  const area = hasInteractiveTrailing && interactive ? (
    <button
      type="button"
      className={
        /* 204: منطقة الصف تحمل شكل ضغطها الخاص — صنف الضغط على الزر
            نفسه فيرى الفاحص تغير أسلوبه المحسوب (خلفية surface-pressed
            فوق رسم الجذر نفسه فلا يتغير الشكل المرئي). */
        'mds-object-row-area' + (isPressed ? ' mds-object-row-area--pressed' : '')
      }
      disabled={disabled}
      {...pressProps}
    >
      {body}
    </button>
  ) : (
    <>{body}</>
  );

  return (
    <Root
      ref={ref as never}
      id={id}
      style={style}
      type={Root === 'button' ? 'button' : undefined}
      className={classes}
      disabled={Root === 'button' ? disabled : undefined}
      {...(interactive && !hasInteractiveTrailing ? pressProps : {})}
      aria-current={selected ? 'true' : undefined}
      data-ds-check="object-row"
      /* القرار 75(أ): the list-row marker — Surface density="list"
       * draws the internal hairline between consecutive rows that carry
       * it (and nothing else). */
      data-ds-row=""
      {...rowMotionAttrs({ id, landed, presence })}
      onAnimationEnd={rowMotionAnimationEnd(onPresenceEnd)}
      {...rest}
    >
      {area}
      {(value !== undefined || trailing) ? (
        <span className="mds-object-row-end">{endColumn}</span>
      ) : null}
    </Root>
  );
}
