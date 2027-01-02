/**
 * AgendaList.types.ts — props of the agenda list (BATCH2-SPECS §3.4;
 * م-خ1 items).
 *
 * Items grouped by day for the calendar's day view: a pinned day heading
 * («اليوم · خميس 27/11» with its count at the end) then a Surface of
 * ObjectRow rows (row-with-mark 72) — the customer mark, name, content,
 * the time at the end with the status badge under it. Days without items
 * never render. A single day of overlapping DURATION items is
 * DayTimeline, NOT this.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { DataState } from '../../lib/types';
import type { Tone } from '../../tokens/tokens';
import type { OrderRowProps } from '../OrderRow/index';
export interface AgendaRow {
    /** The customer name (the letter mark renders from it). */
    label: string;
    /** البندان 215 و216 (قائمة الطلبات O02): نهاية العنوان التي لا تُقص —
     *  الكمية مثل «× 600»؛ الاسم وحده يُقص بـ«…» وهذه تبقى ظاهرة على
     *  السطر نفسه كما في صف التقويم. الصف كما كان دونها. */
    labelEnd?: string;
    /** The content caption. */
    caption?: string;
    /** The time text at the row's end: «4:00 م» or «10:00 ص – 11:30 ص». */
    time: string;
    /** The status badge tone under the time. */
    tone?: Tone;
    /** A custom badge node instead of the tone's default word. */
    badge?: ReactNode;
    /** Fires when the row is pressed. */
    onPress?: () => void;
    /** `detail` — صف تفاصيل الطلب (أمر المالك، جولة المكوّنات): حين
     *  يُمرَّر يُرسم الصف بـ`OrderRow` بخصائصه كما هي بدل `ObjectRow` —
     *  الطلب صف واحد في كل مكان (التقويم والقائمة)؛ وبقية الحقول أعلاه
     *  تُترك (و`label` و`time` مفتاحا الصف وحدهما). */
    detail?: OrderRowProps;
}
export interface AgendaDay {
    /** The pinned heading text: «اليوم · خميس 27/11». */
    label: string;
    /** The day's rows, sorted by time by the app (ق2 checks the order). */
    rows: readonly AgendaRow[];
    /** نموذج 6-orders (O02، عنوان مجموعة القائمة): «اليوم» بلونه
     *  (brand-signal-text) ونقطته 8 قبله. بلا العلم يُرسم العنوان
     *  الحالي نفسه. */
    today?: boolean;
    /** العدد بصيغة كلمات عربية («طلبان» / «13 طلباً») بدل الرقم الخام
     *  «، N» — يفتح نموذج عنوان O02 (48 ارتفاعاً و18/600)، وتغيبه
     *  يبقي العنوان القائم حرفياً. صيغة صريحة تعني لا عدد إطلاقاً. */
    count?: string;
    /** مفتاح التمرير الأولي (initialDate يطابقه) حين تختلف التسمية
     *  عنه — ISO ‏«2026-11-27» والتسمية «اليوم». */
    date?: string;
}
export interface AgendaListProps extends HTMLAttributes<HTMLDivElement> {
    /** The days, in order; empty days must not be passed (ق1). */
    items: readonly AgendaDay[];
    /** `tight` (أمر المالك، جولة المكوّنات — البند 3): المجموعات متراصة
     *  بلا فجوة بينها ولا بين العنوان والسطح (نموذج 6-orders O02)، مع سياق
     *  رسم معزول. مكان قاعدة كانت في شاشة الطلبات. */
    tight?: boolean;
    /** MANAGE 3.11 (ن-خ26): legacy («اليوم · خميس 27/11», the current
     *  behavior — the default) · numeric («27/11/2026», with «اليوم · »
     *  before today's; NO weekday names). The app composes the labels. */
    headerFormat?: 'legacy' | 'numeric';
    /** MANAGE 3.11 (ن-خ27): a Section pinned ABOVE the days (like «الطلبات
     *  المتأخرة») — the app's rows inside it. */
    pinned?: React.ReactNode;
    /** القرار 21 (DESIGN-STANDARD-4.0، DIAGNOSIS #108): كلمة التمييز —
     *  حين تفتتح تسمية اليوم النصية (legacy «اليوم · خميس 27/11» أو
     *  numeric «اليوم · 27/11/2026»)، تُطلى الكلمة الافتتاحية بـ
     *  brand-signal-text (رؤوس المجموعات، P1) — بنمط highlight نفسه في
     *  ObjectRow (#51): نص بسيط يُقسم، والكلمة خارج العزل LTR (لا أرقام
     *  فيها)، والعدّ («، 1») بلا لون. الكلمة في وسط التسمية أو آخرها لا
     *  تُطلى — الافتتاح وحده. */
    highlight?: string;
    /** MANAGE 3.11: the list opens with this day's heading at the top of
     *  the visible region (under pinned) — the scroll target. */
    initialDate?: string;
    /** MANAGE 3.11: fires when the scroll nears the top by less than one
     *  viewport (the app prepends the earlier days). */
    onReachStart?: () => void;
    /** A7 (`mark`† on the operational rows): `false` renders the rows with
     *  NO EntityMark — the row-plain anatomy (C5's operational form: the
     *  money/order rows carry no entity mark). The default keeps the
     *  customer's letter mark exactly as today; the host opts out where
     *  the screen's context does not need it. */
    mark?: boolean;
    /** Loading renders skeleton day groups (§0.2 item 1). */
    state?: DataState;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
