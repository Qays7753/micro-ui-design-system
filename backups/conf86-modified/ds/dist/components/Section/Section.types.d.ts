/**
 * Section.types.ts — props of the Section container (BRIEF 9.2, 23.24(16),
 * 23.18).
 *
 * A titled group of surfaces: the header renders the `title-section` title,
 * then the caption count — `caption-strong` in text-secondary, NEUTRAL by
 * default (ر-05/ف-ت6 of VISUAL-REVIEW-1.0, DIAGNOSIS-PHONE #19; the waiting
 * badge is opt-in below) — 8 after, and at the line's end «الكل»
 * `label-strong` in brand-text with the forward icon — all three on ONE
 * baseline. The «الكل» link is a 48 touch zone. It does NOT render when the
 * section is empty (owner decision 2026-11-25). Props stay inside the
 * unified 23.18 vocabulary.
 */
import type { ReactNode, Ref } from 'react';
/** القرار 79 (MICRO-POLISH-R2 §1) — the header's END action: a text
 * button with an icon riding the «الكل» anatomy (label-strong
 * brand-text, the 48 touch zone, the same baseline). The finance
 * section's own «حوّل» (ArrowsLeftRight 20) is the first carrier. */
export interface SectionAction {
    /** The action's own word («حوّل») — a verb, dictionary text from the app. */
    label: string;
    /** The icon at the label's end (20); the forward caret stays the
     * default when omitted. */
    icon?: ReactNode;
    /** Fires on press (23.2's press pattern, same as «الكل»). */
    onPress: () => void;
}
export interface SectionProps {
    /** The section title (`title-section` 22/30/600). */
    label: string;
    /** The count shown after the title — `caption-strong` in text-secondary
     *  (ر-05/ف-ت6), 8 away, NEUTRAL by default. Omitted when undefined. */
    caption?: number | string;
    /** The count's tone (DIAGNOSIS-PHONE #19 fix, ر-05/ف-ت6): `neutral`
     *  (default) is the caption-strong number in text-secondary — no badge,
     *  no background; `waiting` is the waiting badge anatomy the composition
     *  passes ONLY where the section means «this awaits you» («يحتاجك»). */
    countTone?: 'neutral' | 'waiting';
    /** Fires when «الكل» is pressed; when undefined AND the section is empty
     *  the link is not rendered at all (owner decision, REPORT). */
    onPress?: () => void;
    /** القرار 79 (MICRO-POLISH-R2 §1): the header's END action («حوّل» —
     * a text button with an icon 20). REPLACES the «الكل» link while
     * passed: one end action per header line, and the section's own verb
     * sits beside its name («فعل على الصنابيق، بجانب اسمها»). */
    action?: SectionAction;
    /** The section body — one Surface or more (9.2). */
    children?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
