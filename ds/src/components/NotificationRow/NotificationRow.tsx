/**
 * NotificationRow.tsx — إشعار واحد: الصورة وختمها، والجملة، والسياق،
 * والوقت، والنقطة، والمهلة، والأزرار، أو النتيجة مكانها.
 *
 * - الضغط على الصف كله يفتحه. والأزرار فوقه، كل واحد بحدثه.
 * - المكوّن يرسل الحدث فقط. لا يغيّر المقروء، ولا يحفظ القرار.
 */
import { KitGlyph, NotificationMedia, Sentence, names, sentenceText } from '../../lib/notification-kit/index';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Button } from '../Button/index';
import type { NotificationRowProps } from './NotificationRow.types';
import './NotificationRow.css';

export function NotificationRow({
  item,
  /* قاعدة المكتبة (ds-copy أ): نصوص المكوّن من القاموس عبر t() — النصان
     أنفسهما اللذان سلّمهما النموذج («جديد» و«المبلغ مخفي»). */
  unreadLabel = t('button.new'),
  hiddenLabel = t('money.ariaHidden'),
  hidden = false,
  offline = false,
  returned = false,
  onOpen,
  onAction,
  className,
  ref,
  ...rest
}: NotificationRowProps) {
  const actions = (hidden && item.actionsWhenHidden) || item.actions || [];
  const label = [
    item.unread ? `${unreadLabel}. ` : '',
    sentenceText(item.text, hidden, hiddenLabel),
    item.context ? `. ${item.context}` : '',
    `. ${item.time}`,
  ].join('');

  return (
    <li
      {...rest}
      ref={ref}
      className={names(
        'mds-notification-row',
        /* الفاصل المشترك (notification-kit): الخط بين الصفين المتجاورين
            يعيش في المكتبة المشتركة لا في ملف الصف وحده. */
        'mds-notification-kit-row',
        item.unread && 'mds-notification-row--unread',
        item.gone && 'mds-notification-row--gone',
        returned && 'mds-notification-row--returned',
        className,
      )}
    >
      <button
        type="button"
        className="mds-notification-row-open"
        aria-label={label}
        onClick={() => onOpen(item.id)}
      />
      <div className="mds-notification-row-grid">
        <NotificationMedia media={item.media} stamp={item.stamp} />
        <div className="mds-notification-row-body" aria-hidden="true">
          <p className="mds-notification-row-text">
            <Sentence parts={item.text} hidden={hidden} />
          </p>
          {/* R3/الفحص 21 (13.21 — جولة المكوّنات البند 3): كل نص قد يحمل وقتاً أو تاريخاً أو هاتفاً يعزل أرقامه بـLTR من المكوّن نفسه — المضيف يمرّر نصاً خاماً. */}
          {item.context ? <span className="mds-notification-row-context mds-notification-kit-context">{IsolatedText({ text: item.context })}</span> : null}
        </div>
        <span className="mds-notification-row-time" aria-hidden="true">
          {/* R1/6 (جولة الإصلاح 31/12/2026): نص الوقت كله في عنصر واحد.
              عمود الوقت flex، فكان كل جزء من أجزاء العزل (‏«أمس»، «9:30»،
              «ص») عنصراً مستقلاً ينزل سطراً: «أمس 9:30 ص» على ثلاثة
              أسطر. */}
          <span className="mds-notification-row-time-text">{IsolatedText({ text: item.time })}</span>
          <span className="mds-notification-row-dot" />
        </span>
        {item.due && !item.result ? (
          <div className="mds-notification-row-line">
            <span className="mds-notification-row-due">
              <KitGlyph name="clock" className="mds-notification-row-due-icon" />
              {IsolatedText({ text: item.due })}
            </span>
          </div>
        ) : null}
        {item.result ? (
          <div className="mds-notification-row-line mds-notification-row-result" role="status">
            <KitGlyph name="result" className="mds-notification-row-result-icon" />
            {IsolatedText({ text: item.result })}
          </div>
        ) : null}
        {!item.result && actions.length > 0 ? (
          <div className="mds-notification-row-line mds-notification-row-actions">
            {/* R3/9 وD8 (جولة الإصلاح 31/12/2026): زرا القرار من مكوّن
                Button المكتبة (كانا مرسومين باليد بلون مربوط بالبترولي
                لا باسم «الزر الأساسي»)، والترتيب: الأساسي (الموافقة)
                يساراً والهادئ (الرفض) يميناً — «الأساسي على اليسار»
                في كل أزواج القرار. */}
            {[...actions].sort((a, b) => (a.tone === b.tone ? 0 : a.tone === 'main' ? 1 : -1)).map((action) => (
              <Button
                key={action.id}
                size="sm"
                variant={action.tone === 'main' ? 'primary' : 'secondary'}
                className="mds-notification-row-action"
                disabled={offline}
                onPress={() => onAction?.(item.id, action.id)}
              >
                <Sentence parts={action.text} hidden={hidden} />
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  );
}
