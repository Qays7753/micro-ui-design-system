/**
 * ToolRow.tsx — the tools row of «الطلبات» and السوق
 * (MICRO-ORDERS-TOOLS-1.0 §1 + MICRO-MARKET-2.0 §1.3, decisions 87–90).
 *
 * - ONE row in both modes of «الطلبات» — the same place, the same size,
 *   the same order; only the toggle's icon changes («اعرض كقائمة» /
 *   «اعرض كتقويم»). The screen keeps the row FIXED under the bar
 *   («الصف ثابت تحت الشريط») — the component owns the row's own layout
 *   alone, so the screens can pin it their way.
 * - The anatomy from the row's start (the right in RTL): the month
 *   switcher («السهمان والشهر») or the location button, then the tools
 *   («+» الممتلئ، «المنتجات»), and the end group pinned to the row's
 *   end edge («التبديل، آخر اليسار» / السوق's cluster).
 * - Touch 48 / visual 40: the row carries the 48 line with its 4px
 *   block padding (56 total, the base spec's own arithmetic) and the
 *   host's IconButtons carry the 48-touch box with the 40 tile.
 * - The whole row stays visible on 320: no scroll — the end group
 *   wraps to a second line AS A GROUP when the row cannot hold it
 *   (the base spec's «الأزرار تنزل إلى سطر ثانٍ»).
 * - Free design-value props banned (23.18); every value is a token.
 */
import type { ToolRowProps } from './ToolRow.types';
import './ToolRow.css';

export function ToolRow({
  start,
  tools,
  end,
  className,
  id,
  style,
  ref,
  ...rest
}: ToolRowProps) {
  const classes = ['mds-tool-row', className].filter(Boolean).join(' ');
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="tool-row"
      {...(rest as Record<string, unknown>)}
    >
      {/* §1: the start tool rides its own span so it can shrink
          (min-width 0) — the month label ellipsizes inside exactly as
          the live row's own label does, and the row keeps one line
          where it can. */}
      <span className="mds-tool-row-start">{start}</span>
      {tools?.length ? (
        <span className="mds-tool-row-group mds-tool-row-group--tools">
          {tools.map((tool, index) => (
            <span className="mds-tool-row-slot" key={index}>{tool}</span>
          ))}
        </span>
      ) : null}
      {end?.length ? (
        <span className="mds-tool-row-group mds-tool-row-group--end">
          {end.map((tool, index) => (
            <span className="mds-tool-row-slot" key={index}>{tool}</span>
          ))}
        </span>
      ) : null}
    </div>
  );
}
