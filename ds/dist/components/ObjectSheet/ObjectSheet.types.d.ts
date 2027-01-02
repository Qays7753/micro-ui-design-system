/**
 * ObjectSheet.types.ts — props of the object details sheet
 * (BATCH2-SPECS §1.19, composition pattern 10.2(5)).
 *
 * The details of any object opened from a row or a card — NEVER a
 * creation form (that is a plain `Sheet`). Composes the batch-1 Sheet
 * (detail variant: canvas with white surfaces, height inside the
 * ت6 50–92% pair) with the structured object header and the parts the
 * app passes as children.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { SheetProps } from '../Sheet/index';
/** The sheet's data states (§1.19-4): idle shows the full anatomy;
 *  loading rests the header skeleton plus two surface skeletons; error
 *  composes ErrorState (§1.21) in the content's place; locked composes
 *  PermissionNotice (§1.22) in place of the content — the header
 *  stays (the object is known, its content is not permitted). */
export type ObjectSheetState = 'idle' | 'loading' | 'error' | 'locked';
export interface ObjectSheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
    /** The object's title — `title-section`, two lines max (§1.19-2). */
    label: string;
    /** conf92 (صفحة الطلب): الاسم المقروء للقارئ حين يختلف عن
     *  العنوان الظاهر — «{العنوان}، طلب {الرقم}». اختياري: بدونه
     *  الاسم المقروء هو العنوان نفسه (السلوك الافتراضي بلا تغيير). */
    accessibilityLabel?: string;
    /** The header's EntityMark 64 (§1.19-2 part 1) — the app passes
     *  `<EntityMark size="lg">` (a person's initial or a type icon). */
    leading?: ReactNode;
    /** The header's figure — a `MetricSmall` or a `Money size="lg"`
     *  (both ride `number-lg`, §1.19-2 part 1). */
    value?: ReactNode;
    /** The header's StatusBadge (§1.19-2 part 1). */
    trailing?: ReactNode;
    /** idle · loading · error · locked (§1.19-4). */
    state?: ObjectSheetState;
    /** Fires from the error state's «أعد المحاولة» (§1.19-4). */
    onRetry?: () => void;
    /** The sheet header's extra actions — an `IconButton` with the `more`
     *  icon (§1.19-2: edit/delete ride here). Forwarded to Sheet's
     *  additive slot beside the close. */
    headerActions?: ReactNode;
    /** شكل الورقة يُمرَّر إلى Sheet كما هو (أمر المالك، جولة المكوّنات
     *  البند 2هـ): `full` هو لوح التفاصيل الثابت (92%) وصفحة الطلب
     *  تفتح به من أول مرة؛ والافتراضي (detail) كما هو. */
    variant?: SheetProps['variant'];
    /** Fires when the sheet asks to close (Sheet's own contract). */
    onDismiss: () => void;
    /** Fires when the composed Sheet's exit motion has COMPLETED — right
     *  after onDismiss, at the same commit (DIAGNOSIS-PHONE #15: the
     *  property reached Sheet at runtime all along through the
     *  rest-forwarding, but it was undeclared here so TypeScript rejected
     *  it on the host while accepting it on Sheet directly — now declared
     *  and passed explicitly to the composed Sheet). Purely additive:
     *  nothing fires it when absent. */
    onClosed?: () => void;
    /** The parts after the header (§1.19-2 parts 2–6): StatusTrack,
     *  LinkedObjects, the information Surfaces (KeyValueList inside,
     *  max 2 before the log), ActivityLog — and ONE ActionBar (the next
     *  step) as the last child. */
    children?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
