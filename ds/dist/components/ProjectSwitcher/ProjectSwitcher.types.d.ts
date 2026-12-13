/**
 * ProjectSwitcher.types.ts — props of the project switcher (BRIEF 9.1,
 * 23.20 width table, 23.23 expand/selected rows + ACCOUNT-PANEL-1.0 §ج:
 * the subject and target options, unit أ16 + MAIN-SCREENS-1.1 §1.2/§1.5:
 * the bar appearance and the other-interface dot, unit ج3).
 *
 * A button: EntityMark 32 + project name `body-strong` + role `micro`
 * in `text-secondary` + the expand caret (CaretDown Bold 16) — the
 * caret HIDES when the user has one project and one role (9.1: «من له
 * مشروع ودور واحد لا يرى السهم»), UNLESS the switcher opens the
 * account PANEL (target="panel"): the panel carries settings for every
 * user, so its caret shows always (ACCOUNT-PANEL ب1). The name
 * ellipsizes and never pushes the bar's buttons (23.20: min 120, max
 * bar − 3×48 − 16). Pressing opens the projects sheet or the account
 * panel (the host owns both; this is the trigger). Free design-value
 * props banned (23.18).
 *
 * MAIN-SCREENS-1.1 §1.2 (unit ج3): `appearance="bar"` — the account box
 * of the main screens' bar: the bar's tile family (§1.1 — a size.bar-button
 * 40 tile of surface + hairline inside the 48 touch), EntityMark 32 +
 * `label-strong` name + `micro` role + NO caret (§1.2: «بلا سهم»), the
 * other-interface dot (unread), and the panel-entry aria contract
 * (§1.5). At font 200% the role line yields by MEASURED fit — the box
 * never grows past its 40 tile (§1.5: «المربع يبقى 40 مرئياً»).
 */
import type { Ref } from 'react';
export interface ProjectSwitcherProps {
    /** The name line (`body-strong`, one line, ellipsized): the project's
     *  name with subject="project", the person's name with
     *  subject="person" — the mark and the line follow the same subject. */
    label: string;
    /** The role name (`micro`, text-secondary), e.g. «مالك». */
    caption?: string;
    /** True when only one project and one role exist: no caret (9.1) —
     *  unless target="panel" (the account panel always opens). */
    locked?: boolean;
    /** ACCOUNT-PANEL §ج (أ16): `project` (default) — the mark carries the
     *  PROJECT's identity, exactly the current behavior; `person` — the
     *  mark carries the PERSON's: their photo through `src`, or their
     *  name's letter (ب1: «العلامة صورتك، أو حرف اسمك» — the personal
     *  roles: driver, reviewer). */
    subject?: 'project' | 'person';
    /** The person's photo URL (subject="person" only, the EntityMark src
     *  contract — أ4 §2.3.4): a CENTER crop filling the mark with the
     *  hairline edge; a failed load (or none) falls back to the letter. */
    src?: string;
    /** ACCOUNT-PANEL §ج (أ16): `sheet` (default) — the current behavior
     *  exactly (the projects sheet, the caret by 9.1's rule); `panel` —
     *  the switcher opens the account SidePanel: the caret shows ALWAYS
     *  and the button declares aria-haspopup="dialog" (ب1/ب8). What the
     *  press actually opens stays the app's own onPress. */
    target?: 'sheet' | 'panel';
    /** aria-expanded's value while the target overlay is open (ب1's
     *  «مفتوح» row: no visible change — the overlay covers the entry).
     *  Omitted → the attribute stays absent. */
    expanded?: boolean;
    /** MAIN-SCREENS-1.1 §1.2 (ج3): `default` (بقاؤه كما هو) — the trigger as
     *  described above (the sub-screens' sheet anatomy, 23.20); `bar` — the
     *  account box of the main screens' bar: the tile family's flexible
     *  tile (40 visible inside the 48 touch), NO caret, the
     *  aria-haspopup="dialog" panel-entry contract (§1.5), and the name
     *  line at `label-strong` (§1.2's own column).
     *
     * K4 (DESIGN-STANDARD-4.0, A4): `panel` — the PANEL HEADER form of the
     *  account SidePanel's head: the project's name at `type.title-card`
     *  beside the expand caret 16, and the caret shows ALWAYS and ROTATES
     *  180° while `expanded` (the projects list opens UNDER the header in
     *  place — P1 with no title — never a second sheet; choosing another
     *  project closes the panel through the same onPress; the host owns
     *  the list itself). */
    appearance?: 'default' | 'bar' | 'panel';
    /** MAIN-SCREENS-1.1 §1.2 (ج3): the other-interface dot — true when
     *  something waits in another project or role: the size.dot-unread dot
     *  (role.dot-unread, surface ring) on the mark's top-END corner, and
     *  the screen-reader name gains «فيه جديد في واجهة أخرى» (§1.5). */
    unread?: boolean;
    /** Fires when the switcher is pressed (opens the projects sheet or the
     *  account panel — the host owns both). */
    onPress: () => void;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
