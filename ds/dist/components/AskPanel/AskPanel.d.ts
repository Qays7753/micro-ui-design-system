import type { AskPanelProps } from './AskPanel.types';
import './AskPanel.css';
export declare function AskPanel({ label, caption, value, state, busy, empty, welcome, suggestions, suggestionsLayout, onAllSuggestions, notice, match, placeholder, inputMode, onModeChange, recording, capture, transcript, landingFrom, landingRef, voiceLevel, onRecordingChange, supported, permissionDenied, voiceNotice, voice, onSuggestion, onHistory, onStop, children, onChange, onSend, onDismiss, onClosed, className, id, style, ref, ...rest }: AskPanelProps): import("react").JSX.Element;
