/**
 * LinkedObjects.types.ts — props of the linked-objects strip
 * (BATCH2-SPECS-ADDENDUM §3.6).
 *
 * Shows the objects LINKED to one object (a linked delivery, a debt) in
 * OrderCard (the chips row) and in ObjectSheet (the
 * «مرتبط بـ» section with rows and the link button). NEVER unrelated
 * objects — no link registered, nothing renders (in the card) / the button
 * rides alone (in the sheet, §3.6-4).
 *
 * The two anatomies ride `size` (23.18's documented subset, the
 * LockedDetails/GoogleSignInSlot precedent — the spec's own prop list
 * carries no switch; recorded under «يحتاج قرار المالك»): sm = the card's
 * chips row, md = the sheet's section.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One type segment of the link sheet («حركة، دين، توصيل، كما يمررها
 *  التطبيق») — the app's own words and values. */
export interface LinkedTypeOption {
    /** The type's stable identity — the candidates' `mode` matches it. */
    value: string;
    /** The segment's label («حركة»، «دين»، «توصيل»). */
    label: string;
}
/** A linked (or linkable) object. */
export interface LinkedObject {
    /** The object's stable identity — handed to onPress/onChange. */
    value: string;
    /** The object's kind — matches one of the `types` values; filters the
     *  link sheet's rows (the app's own category, rule 4). */
    mode?: string;
    /** The short title («توصيل · عرض سعر وصل») — an amount rides a Money
     *  node so it hides with the page (§3.6-6). */
    label: ReactNode;
    /** The type icon at the start (order · the money circles · debt ·
     *  nav-delivery — the app passes it with its own mapping, rule 4);
     *  the money circles ride 20 (القرار 85 §3: «20 في «مرتبط بـ». لا
     *  أصغر»). */
    leading?: ReactNode;
    /** The linked MOVEMENT's meaning (القرار 85 §3/§6): in → the leading
     *  circle rides role.money-in, out → role.money-out, transfer → the
     *  terracotta composite. With the amounts hidden the circle keeps its
     *  gray shape (§6: «والدوائر تبقى بشكلها رمادية»). */
    direction?: 'in' | 'out' | 'transfer';
    /** The row form's end slot — the object's StatusBadge in the sheet
     *  form (§3.6-2). */
    trailing?: ReactNode;
}
export interface LinkedObjectsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The linked objects, in display order. Empty: nothing in the card
     *  form, the button alone in the sheet form (§3.6-4). */
    items: readonly LinkedObject[];
    /** sm (default) = the card's scrolling chips row · md = the sheet's
     *  «مرتبط بـ» section with rows and the «اربط كائناً» button. */
    size?: 'sm' | 'md';
    /** The link sheet's type segments — the allowed kinds as the app
     *  passes them (§3.6-2); with none the sheet shows every candidate. */
    types?: readonly LinkedTypeOption[];
    /** The linkable objects the sheet lists (the app passes them — nothing
     *  lives inside the library). */
    linkable?: readonly LinkedObject[];
    /** A chip (sm) or row (md) press opens the object — the app mounts it
     *  in `layer.sheet-2` (§3.6-2). */
    onPress?: (item: LinkedObject) => void;
    /** Link and unlink: reports the NEW linked list (§3.6-3) — a choice in
     *  the sheet appends, «افصل الربط» removes. */
    onChange?: (items: readonly LinkedObject[]) => void;
    /** Disables the chips/rows and the link button (23.2). */
    disabled?: boolean;
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
