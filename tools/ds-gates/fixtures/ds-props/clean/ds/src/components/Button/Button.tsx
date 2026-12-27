interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  tone?: 'neutral';
  onPress?: () => void;
  onLongPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

/* أ16: the account-panel vocabulary joins the unified list — the panel's
   own props declared on a component interface pass the registry (the
   SidePanel contract itself, in miniature). */
interface SidePanelLikeProps {
  open: boolean;
  presentation?: boolean;
  labelledBy?: string;
  onDismiss?: () => void;
  onClosed?: () => void;
  subject?: 'project' | 'person';
  target?: 'sheet' | 'panel';
  expanded?: boolean;
  src?: string;
}

export function Button(props: ButtonProps) {
  return <button variant={undefined} />;
}

export function SidePanelLike(props: SidePanelLikeProps) {
  return <div open={props.open} labelledBy={props.labelledBy} subject={props.subject} target={props.target} />;
}
