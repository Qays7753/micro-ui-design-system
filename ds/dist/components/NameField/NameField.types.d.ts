/**
 * NameField props — MANAGE-COMPONENTS-SPECS §2.3 item 3.
 *
 * Built BESIDE PartyPicker, never instead of it (PLAN-MANAGE MB5): free
 * typing with suggestions, not a record lookup. The suggestions arrive
 * in the APP'S order (ن-خ3) — no fixed list inside the component.
 */
export interface NameSuggestion {
    value: string;
    /** The optional second line — the app's caption, e.g. «بقي 25.000 د». */
    caption?: string;
}
export interface NameFieldProps {
    label: string;
    value: string;
    /** Accepts ANY text (ق4) — the library never rejects a name. */
    onChange: (value: string) => void;
    disabled?: boolean;
    /** The ready error text; its appearance closes the list (§2.3 item 2). */
    error?: string;
    /** The app-ordered suggestions (ن-خ3). */
    suggestions?: NameSuggestion[];
    onSelect?: (value: string) => void;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
