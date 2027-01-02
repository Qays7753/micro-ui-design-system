/**
 * DateLine props — MANAGE-COMPONENTS-SPECS §2.4 item 3.
 *
 * For a FINANCIAL movement's date (C-04, R-26): `today` arrives from the
 * app (ن-خ4) so «اليوم» matches the server — the device clock is never
 * read. Built beside DateQuickChips (which hosts the DELIVERY date that
 * may face the future), never instead of it.
 */
export interface DateLineProps {
    /** The ISO date the app holds. */
    value: string;
    /** The app's today (ISO) — the fold-open grid caps here. */
    today: string;
    onChange?: (value: string) => void;
    /** `hidden` leaves NOTHING in the DOM (ق3) — the app owns the state. */
    hidden?: boolean;
    disabled?: boolean;
    /** The ready error text under the row (ن-خ2). */
    error?: string;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<HTMLDivElement>;
}
