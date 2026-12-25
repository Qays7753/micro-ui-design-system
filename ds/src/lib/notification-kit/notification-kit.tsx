/**
 * notification-kit.tsx — المشترك بين صف الإشعار والبطاقة النازلة:
 * الصورة وعليها الختم، والجملة بأسمائها ومبالغها.
 */
import { KitGlyph, StampGlyph } from './icons';
import type { NotificationIcon, NotificationStamp } from './icons';
import { t } from '../../i18n/ar';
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
 * `['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4 د' }]`.
 */
export type NotificationSentence = ReadonlyArray<string | { name: string } | { amount: string }>;

export function names(...list: Array<string | false | null | undefined>): string {
  return list.filter(Boolean).join(' ');
}

/** الجملة نصاً واحداً، لقارئ الشاشة. */
export function sentenceText(sentence: NotificationSentence, hidden: boolean, hiddenLabel: string): string {
  return sentence
    .map((part) => {
      if (typeof part === 'string') return part;
      if ('name' in part) return part.name;
      return hidden ? hiddenLabel : part.amount;
    })
    .join('');
}

export function Sentence({ parts, hidden }: { parts: NotificationSentence; hidden: boolean }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return <span key={index}>{part}</span>;
    if ('name' in part) return <b key={index}>{part.name}</b>;
    return hidden ? (
      /* قاعدة المكتبة (ds-copy أ): القناع من القاموس عبر t() — نفس نص
         النموذج «•••• د» (مع الوحدة، بخلاف قناع Money «••••»). */
      <span key={index} className="mds-notification-kit-hidden">
        {t('notify.hiddenAmountGlyph')}
      </span>
    ) : (
      <bdi key={index}>{part.amount}</bdi>
    );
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
