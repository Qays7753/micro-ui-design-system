interface ButtonProps {
  kind: 'primary' | 'secondary';
  onLongTap?: () => void;
  padding?: number;
}

/* أ16's planted defect: the panel's vocabulary misspelled off the
   registry — `showing` instead of `open`, `labelFor` instead of
   `labelledBy`, `destination` instead of `target` (a free design-value
   prop). */
interface SidePanelLikeProps {
  showing: boolean;
  labelFor?: string;
  destination?: 'sheet' | 'panel';
}

export function Button(props: ButtonProps) {
  return <button kind={props.kind} onLongTap={props.onLongTap} />;
}

export function SidePanelLike(props: SidePanelLikeProps) {
  return <div showing={props.showing} labelFor={props.labelFor} destination={props.destination} />;
}
