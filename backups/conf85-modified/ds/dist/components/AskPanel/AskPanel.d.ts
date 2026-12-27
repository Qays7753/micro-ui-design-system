import '../AskThinking/index';
import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';
export declare function AskPanel({ label, value, state, busy, empty, welcome, suggestions, onSuggestion, onHistory, onStop, children, onChange, onSend, onDismiss, onClosed, className, id, style, ref, ...rest }: AskPanelProps): import("react").JSX.Element;
