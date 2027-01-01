/**
 * ChartTanks.tsx — نسب الإنجاز: ارتفاع السائل هو النسبة.
 *
 * - تحت الصفر = فارغ، وفوق المئة = ممتلئ، والنص هو الحقيقي دائماً.
 * - الموج مستمر، ويقف خارج الشاشة ومع «تقليل الحركة».
 * - الضغط يظهر التفصيل، وضغطة ثانية تخفيه.
 * - مخفي: مكعب فارغ و«••».
 */
import { useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChartFigure, HIDDEN_LABEL, MISSING_LABEL, names, useOnScreen, useChartHidden } from '../../lib/chart-kit/index';
import type { ChartTanksProps } from './ChartTanks.types';
import './ChartTanks.css';

/** موجتان بالعرض: النصف الثاني يكمل الأول، فلا يظهر وصل. */
const WAVE = `M0 4${'q25 -7 50 0q25 7 50 0'.repeat(4)}V8H0Z`;

type TankStyle = CSSProperties & Record<`--mds-chart-tanks-${string}`, string>;

const maskNumbers = (text: string): string => text.replace(/\d[\d,.]*/g, '••••');

export function ChartTanks({
  title,
  items,
  hidden: hiddenProp,
  defaultSelectedId,
  onSelectItem,
  hiddenLabel = HIDDEN_LABEL,
  missingLabel = MISSING_LABEL,
  className,
  ref,
  ...rest
}: ChartTanksProps) {
  const hidden = useChartHidden(hiddenProp);
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const { seen, onScreen } = useOnScreen(listRef);
  const [selectedId, setSelectedId] = useState<string | null>(defaultSelectedId ?? null);

  const press = (itemId: string) => {
    const next = selectedId === itemId ? null : itemId;
    setSelectedId(next);
    onSelectItem?.(next);
  };

  return (
    <section
      {...rest}
      ref={ref}
      className={names(
        'mds-chart-kit-card',
        'mds-chart-tanks',
        !seen && 'mds-chart-kit-waiting',
        !onScreen && 'mds-chart-tanks--still',
        className,
      )}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} className="mds-chart-kit-title">
        {title}
      </h2>
      <ul ref={listRef} className="mds-chart-tanks-list" role="list">
        {items.map((item) => {
          const masked = item.hidden ?? hidden;
          const open = selectedId === item.id && Boolean(item.detail);
          const level = masked ? 0 : Math.min(100, Math.max(0, item.value ?? 0));
          const look: TankStyle = { '--mds-chart-tanks-level': `${level}%` };
          if (item.color) look['--mds-chart-tanks-color'] = item.color;
          if (item.edgeColor) look['--mds-chart-tanks-edge'] = item.edgeColor;
          return (
            <li key={item.id} className="mds-chart-tanks-item" style={look}>
              <button
                type="button"
                className="mds-chart-tanks-button"
                aria-expanded={item.detail ? open : undefined}
                onClick={() => press(item.id)}
              >
                <span className="mds-chart-tanks-box" aria-hidden="true">
                  <span className="mds-chart-tanks-face">
                    {level > 0 ? (
                      <span className="mds-chart-tanks-liquid">
                        <svg className="mds-chart-tanks-wave" viewBox="0 0 400 8" preserveAspectRatio="none">
                          <path d={WAVE} />
                        </svg>
                      </span>
                    ) : null}
                  </span>
                </span>
                <span
                  className={names(
                    'mds-chart-kit-number mds-chart-tanks-value',
                    !masked && item.text.length > 5 && 'mds-chart-tanks-value--long',
                  )}
                >
                  <ChartFigure
                    text={item.text}
                    missing={item.value === null}
                    hidden={masked}
                    hiddenLabel={hiddenLabel}
                    missingLabel={missingLabel}
                    shortMask
                  />
                </span>
                <span className="mds-chart-tanks-name">{item.name}</span>
              </button>
              {item.detail ? (
                <span
                  className={names('mds-chart-tanks-detail', open && 'mds-chart-tanks-detail--open')}
                  role="status"
                >
                  {open ? (masked ? maskNumbers(item.detail) : item.detail) : null}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
