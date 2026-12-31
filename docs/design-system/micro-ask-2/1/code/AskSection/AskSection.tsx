/**
 * AskSection — جزء له عنوان داخل جواب «اسأل مايكرو» (ASK-2، البند 4).
 *
 * عنوان صغير، ثم المحتوى بواحد من ثلاثة ترتيبات، ثم سطر صغير اختياري.
 * القائمة تأخذ سطح المكتبة نفسه، وزر «عرض الكل» آخر صف فيه.
 */
import { useId } from 'react';
import { Button } from '../Button/index';
import { Surface } from '../Surface/index';
import type { AskSectionProps } from './AskSection.types';
import './AskSection.css';

export function AskSection({
  label,
  tone = 'neutral',
  layout = 'stack',
  children,
  caption,
  more,
  className,
  ref,
  ...rest
}: AskSectionProps) {
  const titleId = useId();
  return (
    <section
      ref={ref}
      className={['mds-ask-section', className].filter(Boolean).join(' ')}
      aria-labelledby={label ? titleId : undefined}
      data-ds-check="ask-section"
      {...rest}
    >
      {label ? (
        <h3
          id={titleId}
          className={['mds-ask-section-title', 'mds-type-label-strong', tone === 'waiting' ? 'mds-ask-section-title--waiting' : ''].filter(Boolean).join(' ')}
        >
          {label}
        </h3>
      ) : null}
      {layout === 'list' ? (
        <Surface density="list">
          {children}
          {more ? <Button variant="text" onPress={more.onPress}>{more.label}</Button> : null}
        </Surface>
      ) : layout === 'pair' ? (
        <div className="mds-ask-section-pair">{children}</div>
      ) : (
        children
      )}
      {caption ? <p className="mds-ask-section-caption mds-type-caption">{caption}</p> : null}
    </section>
  );
}
