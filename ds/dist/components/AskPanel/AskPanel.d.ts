import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';
export declare function AskPanel({ label, caption, value, state, busy, empty, welcome, suggestions, placeholder, inputMode, onModeChange, recording, capture, transcript, landingFrom, landingRef, voiceLevel, onRecordingChange, supported, permissionDenied, voiceNotice, onSuggestion, onHistory, onStop, children, onChange, onSend, onDismiss, onClosed, className, id, style, ref, ...rest }: AskPanelProps): import("react").JSX.Element;
