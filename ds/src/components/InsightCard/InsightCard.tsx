/**
 * InsightCard — the manage insight card (MANAGE-SPECS 2.10, P-30).
 *
 * - A Surface with its padding; the whole surface is the press zone
 *   when it expands inline or navigates.
 * - The header: the title label (text-secondary) with the 20 indicator
 *   at the END — expand (the chevron, rotating), forward (navigate),
 *   nothing for none — then the optional note ONCE (ق4) under it.
 * - The main sentence title-card with Money compact inside; the
 *   sub-lines 8 after (4 between): neutral text-secondary or waiting
 *   status-waiting-fg with its 14 icon.
 * - The expanded content rides after 16 (the app's chart/bars), with
 *   the optional trailing text Button («قائمة الدخل»).
 * - Screen reader: inline → button + aria-expanded named «<العنوان>،
 *   <الجملة>»; navigate → link; none → not interactive (ق2).
 * - ق3: the collapsed card never composes its chart (children).
 */
import { Fragment, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { BackIcon, ForwardIcon } from '../../icons';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import { useExpandInPlace } from '../../motion/use-expand-in-place';
import type { InsightCardProps, InsightSentencePart } from './InsightCard.types';
import './InsightCard.css';

export function InsightCard({
  title,
  note,
  sentence,
  lines,
  expandable = 'none',
  expanded: controlled,
  onToggle,
  onNavigate,
  children,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: InsightCardProps) {
  const [internal, setInternal] = useState(false);
  const expanded = controlled ?? internal;
  // ح39 (A10, القرار 43): the inline expansion is IN PLACE — the Surface
  // clips through the measured inset (its own radius rides the clip's
  // round), the content fades in after the pre-show delay, the indicator
  // rotates via motion.css's data-ds-expand-arrow. A fold holds the open
  // paint (`holding`) until the clip's last frame — the swap and the
  // clip lift land in ONE commit.
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const { phase, clipStyle, holding } = useExpandInPlace({
    open: expanded,
    containerRef: surfaceRef,
    clipRadiusVar: '--mds-radius-lg',
  });

  const rootProps =
    expandable === 'inline'
      ? {
          role: 'button' as const,
          tabIndex: 0,
          'aria-expanded': expanded,
          'aria-label': [title, sentence.map(textOf).join('')].filter(Boolean).join(t('manage.arrowSr')),
          onClick: () => {
            onToggle?.();
            setInternal((v) => !v);
          },
        }
      : expandable === 'navigate'
        ? {
            role: 'link' as const,
            tabIndex: 0,
            'aria-label': title,
            onClick: onNavigate,
          }
        : {};


  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-insight-card-wrap', className].filter(Boolean).join(' ')}
      data-ds-check="insight-card"
      {...rootProps}
      {...rest}
    >
    <Surface
      ref={surfaceRef}
      data-ds-expand={phase}
      style={clipStyle}
      className={[
        'mds-insight-card',
        `mds-insight-card--${expandable}`,
        expandable !== 'none' ? 'mds-surface--pressable' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="mds-insight-card-head">
        <span className="mds-insight-card-title mds-type-label">{title}</span>
        {expandable === 'inline' ? (
          <span
            className="mds-insight-card-indicator"
            data-ds-expand-arrow=""
            aria-hidden="true"
          >
            <BackIcon size={20} />
          </span>
        ) : expandable === 'navigate' ? (
          <span className="mds-insight-card-indicator" aria-hidden="true">
            <ForwardIcon size={20} />
          </span>
        ) : null}
      </span>
      {note ? <span className="mds-insight-card-note mds-type-caption">{note}</span> : null}
      <span className="mds-insight-card-sentence mds-type-title-card">
        {state === 'loading' ? (
          <span className="mds-insight-card-skeleton">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </span>
        ) : (
          /* DIAGNOSIS 242 (أمر الجولة 3 البند 3): الجملة نص يلتف
             التفافاً عادياً — الأجزاء خام بلا عُقد غلاف، فما يلفّ
             منها أسطراً لا يصير أشقاء مختلفي الارتفاع (m24) — كما
             فُعل في جملة الإشعار (الرابع) وبنية النموذج. */
          sentence.map((part, i) => <Fragment key={i}>{partToNode(part)}</Fragment>)
        )}
      </span>
      {lines ? (
        <span className="mds-insight-card-lines">
          {lines.map((line, i) => (
            <span key={i} className={['mds-insight-card-line', `mds-insight-card-line--${line.tone ?? 'neutral'}`]
              .filter(Boolean)
              .join(' ')}>
              {line.tone === 'waiting' && line.icon ? (
                <span className="mds-insight-card-line-icon" aria-hidden="true">{line.icon}</span>
              ) : null}
              {line.parts.map((part, j) => (
                /* 242 كذلك: أجزاء السطر خام بلا عُقد غلاف. */
                <Fragment key={j}>{typeof part === 'string' ? part : partToNode(part)}</Fragment>
              ))}
            </span>
          ))}
        </span>
      ) : null}
      {/* ق3: the chart NEVER composes while collapsed — it mounts exactly
          when the expansion STARTS (the growing phase) and a fold keeps it
          painted while the clip closes (`holding`). */}
      {expandable === 'inline' && (expanded || holding) ? (
        <span className="mds-insight-card-content" data-ds-expand-content="">{children}</span>
      ) : null}
    </Surface>
    </div>
  );
}

function partToNode(part: string | InsightSentencePart): React.ReactNode {
  if (typeof part === 'string') return part;
  return (
    <>
      {part.label ? `${part.label} ` : ''}
      <Money value={part.money} direction={part.direction} />
    </>
  );
}

function textOf(part: string | InsightSentencePart): string {
  return typeof part === 'string' ? part : part.label ?? '';
}

void t;
