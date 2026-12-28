/**
 * notification-kit.tsx — المشترك بين صف الإشعار والبطاقة النازلة:
 * الصورة وعليها الختم، والجملة بأسمائها ومبالغها.
 */
import { KitGlyph, StampGlyph } from './icons';
import type { NotificationIcon, NotificationStamp } from './icons';
import { getMoneyTexts } from '../../i18n/ar';
import { Money } from '../../components/Money/index';
import { AmountVisibilityProvider, useAmountVisibility } from '../amount-visibility';
import { formatMoney } from '../format-money';
import type { MoneyInput } from '../format-money';
import './notification-kit.css';

/** الصورة على يمين الإشعار. */
export type NotificationMediaData =
  /** صورة السائق، أو المشروع، أو الإعلان. */
  | { kind: 'photo'; src: string }
  /** إشعار مجمّع: صورتان متداخلتان. */
  | { kind: 'stack'; src: readonly [string, string] }
  /** من الإدارة أو النظام. */
  | { kind: 'icon'; icon: NotificationIcon };

/**
 * الجملة قطعاً، كي تُعرف الأسماء والمبالغ:
 * `['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: 4 }]`.
 *
 * الفرق الموثق الخامس عن النموذج (قواعد المكتبة، القرار 91 يسمح):
 * قيمة المبلغ من نوع MoneyInput — عُرض المبلغ في النموذج نصاً حراً
 * ‏(bdi) فخالف قاعدة المال الواحدة (ف2: كل مبلغ «9.000 د» — ثلاثة
 * خانات وفاصل دائماً) وقاعدة ds-money الأولى (كل مبلغ داخل عقدة
 * Money ليخفيه قناع المكتبة الموحد)؛ فصار المبلغ عقدة Money
 * بحجم inherit (خط السطر نفسه) يقرؤه القارئ بصيغة المال
 * («4 دينار») ويقنّعه «•••• د» — قناع النموذج نفسه حرفياً.
 */
export type NotificationSentence = ReadonlyArray<string | { name: string } | { amount: MoneyInput }>;

export function names(...list: Array<string | false | null | undefined>): string {
  return list.filter(Boolean).join(' ');
}

/** الجملة نصاً واحداً، لقارئ الشاشة — المبلغ بصيغة المال المقروءة. */
export function sentenceText(sentence: NotificationSentence, hidden: boolean, hiddenLabel: string): string {
  const texts = getMoneyTexts();
  return sentence
    .map((part) => {
      if (typeof part === 'string') return part;
      if ('name' in part) return part.name;
      return hidden
        ? (hiddenLabel || formatMoney(part.amount, { hidden: true, texts }).aria)
        : formatMoney(part.amount, { hidden: false, texts }).aria;
    })
    .join('');
}

/** مبلغ الجملة: عقدة Money (ف2 وds-money ق1) — قناع الإخفاء من
 *  القناة الموحدة والقناة الخاصة بالصف معاً (كل واحدة تكفي). */
function SentenceAmount({ amount, hidden }: { amount: MoneyInput; hidden: boolean }) {
  const { hidden: appHidden } = useAmountVisibility();
  return (
    <span className={hidden || appHidden ? 'mds-notification-kit-hidden' : 'mds-notification-kit-amount'}>
      <AmountVisibilityProvider hidden={appHidden || hidden}>
        <Money value={amount} size="inherit" />
      </AmountVisibilityProvider>
    </span>
  );
}

export function Sentence({ parts, hidden }: { parts: NotificationSentence; hidden: boolean }) {
  return parts.map((part, index) => {
    /* الجزء النصي عقدة خام كما النموذج (micro-r4/1: «سلّم <b>خالد</b>
       الغرض…» — نص وباءض بلا أغلفة span): الجملة سطر نص واحد يلتف
       بسطوره كما صُمم (قيس: النموذج نفسه يلفها سطرين h44)، فلا
       تُقرأ أشقاؤه في m24 صفاً هندسياً غير متساوٍ. */
    if (typeof part === 'string') return part;
    if ('name' in part) return <b key={index}>{part.name}</b>;
    /* المبلغ عقدة Money في الحالتين (الفرق الموثق الخامس أعلاه): ظاهراً
       «4.000 د» بشكل المال الواحد، ومخفياً قناع Money «•••• د» — قناع
       النموذج نفسه حرفياً (لذلك لم يعد القاموس يُقرأ هنا). */
    return <SentenceAmount key={index} amount={part.amount} hidden={hidden} />;
  });
}

interface NotificationMediaProps {
  media: NotificationMediaData;
  stamp?: NotificationStamp;
}

export function NotificationMedia({ media, stamp }: NotificationMediaProps) {
  return (
    <span
      className={names('mds-notification-kit-media', media.kind === 'stack' && 'mds-notification-kit-media--stack')}
      aria-hidden="true"
    >
      {media.kind === 'photo' ? <img className="mds-notification-kit-photo" src={media.src} alt="" /> : null}
      {media.kind === 'stack'
        ? media.src.map((src) => <img key={src} className="mds-notification-kit-photo" src={src} alt="" />)
        : null}
      {media.kind === 'icon' ? (
        <span className="mds-notification-kit-photo">
          <KitGlyph name={media.icon} className="mds-notification-kit-icon" />
        </span>
      ) : null}
      {stamp && media.kind !== 'stack' ? (
        <span className="mds-notification-kit-stamp">
          <StampGlyph name={stamp} className="mds-notification-kit-stamp-icon" />
        </span>
      ) : null}
    </span>
  );
}
