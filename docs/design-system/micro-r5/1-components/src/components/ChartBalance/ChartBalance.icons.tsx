/** ChartBalance.icons.tsx — سهمان من Phosphor (regular): caret-right وcaret-left. */
export function StepArrow({ side }: { side: 'right' | 'left' }) {
  return (
    <svg className="mds-chart-balance-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">
      {side === 'right' ? (
        <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
      ) : (
        <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
      )}
    </svg>
  );
}
