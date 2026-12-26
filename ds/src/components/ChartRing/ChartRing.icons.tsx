/** ChartRing.icons.tsx — سهمان من Phosphor (bold): arrow-up وarrow-down. */
export function ChangeArrow({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg className="mds-chart-ring-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">
      {direction === 'up' ? (
        <path d="M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" />
      ) : (
        <path d="M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" />
      )}
    </svg>
  );
}
