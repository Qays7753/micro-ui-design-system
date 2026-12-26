/**
 * MovementsScreen — «الحركات» (10.2 (3), the finance «الكل» destination): a
 * sub-screen with the back header, the search + filter control row (real),
 * fixed time sections, and every row at its MovementRow / TransferRow place
 * (batch-2, unbuilt — the internal marker).
 *
 * S2 (L3/P6.2): «عملية جديدة» في ActionBar أسفل الشاشة — الشاشة بلا
 * TabBar فأسفلها لفعلها؛ لا فعل إنشاء في PageHeader (L3 بند 4).
 *
 * القرار 85 (MICRO-MONEY-3.0 §2.1 — جولة 0.20.0): الدوائر واللون من
 * direction عبر الصفوف (لا اختيار لون في الشاشة)، ورأس اليوم «دخل» و«خرج»
 * مجموعين منفصلين بلا صافٍ ولا «د» ولا تحويل ولا ملغاة ولا مسودة (ف13)،
 * والمسودة صفّ بين صفوف يومها بشارة «لم يُحفظ» (§2.1)، وشارة «صارت تحت
 * الصفر» على الحركة التي عبرت الصفر وحدها ما دام صندوقها تحته (§2.1).
 */
import { ActionBar, Button, FilterChips, IsolatedText, Money, MovementRow, Surface, Toast, TransferRow } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { movementSearchText } from '../barSearch';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { dateDisplay, filsToMoneyString } from '../../format';
import { SimActionBar } from '../../shell/SimActionBar';
import { useToastExit } from '../../motion/toastMotion';
import { SCREEN_NAMES } from '../../texts';
import { FUNDS, MOVEMENT_OP_WORDS } from '../../data';
import type { Movement } from '../../data/types';
import { SimEdgeBack } from '../../motion/edgeBack';

const TYPE_FILTERS: readonly ChipOption[] = [
  { value: 'in', label: 'داخل' },
  { value: 'out', label: 'خارج' },
  { value: 'transfer', label: 'تحويل' },
];

/** رأس اليوم (§2.1): مجموعان منفصلان — دخل أخضر وخرج بترولي، من صفوف
 * اليوم المحفوظة وحدها: لا تحويل (لا يغيّر صافي مالك الصناديق)، ولا
 * ملغاة، ولا مسودة (ف13: رأس اليوم = مجموع صفوفه المحفوظة). الصفر
 * المعروف يظهر «0.000» عادياً في الطرفين (§2.2). */
function daySums(list: readonly Movement[]): { inSum: number; outSum: number } {
  let inSum = 0;
  let outSum = 0;
  for (const m of list) {
    if (!m.saved || m.type === 'transfer') continue;
    if (m.type === 'in') inSum += m.amount;
    else outSum += m.amount;
  }
  return { inSum, outSum };
}

/** §2.1: «صارت تحت الصفر» على الحركة التي عبرت الصفر وحدها — أنزلت
 * صندوقها من رصيد ≥ 0 إلى تحت الصفر. الشارة على آخر عبور ما دام الصندوق
 * تحت الصفر الآن، وتزول حين يرجع (كل عبور سابق رجع الصندوق بعده فوق
 * الصفر وإلا لما عُبِر من جديد). حركات الصندوق وحدها بالترتيب الزمني
 * (تاريخاً فوقتاً)، والافتتاحية حركة داخل كبقية الحركات. */
export function crossedZeroIds(movements: readonly Movement[]): Set<string> {
  const ids = new Set<string>();
  const funds = new Set(
    movements.filter((m) => m.saved && m.fund !== undefined && (m.type === 'in' || m.type === 'out')).map((m) => m.fund),
  );
  for (const fund of funds) {
    const rows = movements
      .filter((m) => m.saved && m.fund === fund && (m.type === 'in' || m.type === 'out'))
      .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
    let balance = 0;
    let lastCrossing: string | null = null;
    for (const m of rows) {
      const before = balance;
      balance += m.type === 'in' ? m.amount : -m.amount;
      if (before >= 0 && balance < 0) lastCrossing = m.id;
    }
    if (lastCrossing !== null && balance < 0) ids.add(lastCrossing);
  }
  return ids;
}

export function MovementsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  /* V05 (خلف المفتاح): توست «تراجع» بعد الإلغاء — يعيد الحركة كاملة
   *  (أمر المالك: الإلغاء ثم «تراجع» يعيد كل شيء). */
  const cancelToast = state.ui.cancelToast;
  const toastExit = useToastExit(cancelToast !== null ? 5000 : Infinity);
  // إصلاح جولة المراجعة 0.10.4 (سجل #4): تسمية الرجوع من الشاشة التي جاء
  // منها فعليًا (اليوم أو المالية) — نمط SettingsScreens نفسه.
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'finance'] ?? 'المالية';
  // S3 (K1.3، وL8، والقرار 27): البحث المعتمد من مربع الشريط
  // (ui.search) — حُذف SearchField من المحتوى، والفلترة بالنص المشترك
  // نفسه (movementSearchText) فلا يفترق مطابق اللوحة عن الشاشة.
  const query = state.ui.search;
  // §6 (القرار 85): مع إخفاء المبالغ يختفي مجموعا رأس اليوم كلياً —
  // يبقى التاريخ وحده (ف17: لا يُعرف صندوق تحت الصفر).
  const { amountsHidden } = state;
  const [types, setTypes] = useState<string[]>([]);

  // §2.1: المسودات صفوف بين صفوف يومها (شارة «لم يُحفظ» من draft في
  // الصف نفسه) — لا تدخل رأس اليوم ولا أي رصيد (saved وحدها في المجاميع).
  const crossed = useMemo(() => crossedZeroIds(state.movements), [state.movements]);

  const groups = useMemo(() => {
    const filtered = state.movements.filter((m) => {
      if (types.length && !types.includes(m.type)) return false;
      if (query.trim()) return movementSearchText(m).includes(query.trim());
      return true;
    });
    const byDate = new Map<string, typeof filtered>();
    for (const m of filtered) {
      const list = byDate.get(m.date) ?? [];
      list.push(m);
      byDate.set(m.date, list);
    }
    return [...byDate.entries()]
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([date, list]) => ({ date, list }));
  }, [state.movements, types, query]);

  return (
    <SimEdgeBack>
    <div className="sim-screen" data-sim-screen-body="movements">
      {/* ل7: رجوع واحد في الشريط (زر الرجوع الثاني داخل PageHeader حُذف —
          كان الشريط يحمل واحداً والصفحة آخر تحته). */}
      <ContextBarShell backTo={prevName} />
      {/* القرار 39 (L7): اسم الشاشة في مربع الشريط (h1 الوحيد) — بلا
          PageHeader يكرره. الفعل في ActionBar أسفل الشاشة (P6.2).
          S3: البحث في مربع الشريط — لا SearchField في المحتوى (L8). */}
      <div className="sim-screen__body">
        <FilterChips leading={TYPE_FILTERS} value={types} onChange={setTypes} label="نوع الحركة" />
      {groups.length ? (
        groups.map((group) => {
          const { inSum, outSum } = daySums(group.list);
          return (
          /* و-2 (جولة ف-خ2): عنوان المجموعة الزمنية مثبت — label-strong
              على خلفية canvas بطبقة layer.sticky — زوجا (title-section
              22/600 وcaption-strong 13/600) كانا فوق حد الأزواج الثمانية
              (ف-خ2)؛ العدد غطّته الصفوف الظاهرة والمجموع معلومة جديدة في
              مكانه. القرار 85 §2.1: رأس اليوم «دخل» و«خرج» — الكلمتان
              عاديتان والمبلغان بلون معناهما من Money/direction بلا «د»،
              وإن لم يتسع المجموعان نزلا كاملين تحت التاريخ (وحدة واحدة)،
              ومع الإخفاء يختفيان ويبقى التاريخ وحده (§6). */
          <div key={group.date} className="sim-mov-group">
            <div className="sim-mov-head" role="heading" aria-level={2}>
              {/* R3/الفحص 21: تاريخ رأس المجموعة معزول LTR (عنصري أنا). */}
              <span className="sim-mov-head__date"><IsolatedText text={dateDisplay(group.date) ?? group.date} /></span>
              {!amountsHidden ? (
                <span className="sim-mov-head__sums">
                  {/* الكلمتا «دخل» و«خرج» مخفيتان عن القارئ — Money
                      بdirection يقرأ الاسم نفسه مرة واحدة مع الرقم
                      («دخل 52 ديناراً و500 فلس» — §6/ف19). */}
                  <span className="sim-mov-head__sum">
                    <span className="sim-mov-head__word" aria-hidden="true">دخل</span>
                    {/* البند 191 (جولته الأولى وصل 7856fac06): خيار
                        المكتبة unit="none" يُسقط «د» وحدها بصرياً — والقارئ
                        يسمع الدينار كاملاً — فحُذفت قاعدة الإخفاء المؤقتة
                        من sim.css. */}
                    <Money value={filsToMoneyString(inSum)} direction="in" unit="none" />
                  </span>
                  <span className="sim-mov-head__sum">
                    <span className="sim-mov-head__word" aria-hidden="true">خرج</span>
                    <Money value={filsToMoneyString(outSum)} direction="out" unit="none" />
                  </span>
                </span>
              ) : null}
            </div>
            {/* أ.4 (75أ): الصفوف أبناء السطح مباشرة — density="list"
                يرسم الخط الرفيع بين كل صفين متجاورين من المكتبة، يبدأ
                بعد أيقونة الاتجاه (ط.2: «الخط الداخلي يبدأ بعد الأيقونة»)
                ولا خط بعد آخر صف — بلا غلاف sim-rows (الغلاف يفصل الصف
                عن السطح فينكسر مبدّل الأبناء المباشرين للفاصل). */}
            <Surface density="list">
              {group.list.map((m) =>
                /* 78د (قرار المالك بعد مراجعة 0.17.5): التاريخ وحده هو
                    القراءة الأولى للصف — وهو في رأس المجموعة المثبت
                    أعلاه بتاريخه، والوقت تفصيل لا يعرض في الصف أصلاً.
                    القرار 85 §2.1: المسودة بشارة «لم يُحفظ» (draft) ودائرة
                    اتجاهها ولونه، وشارة «صارت تحت الصفر» (problem) على
                    الحركة التي عبرت الصفر وحدها — وتختفي مع الإخفاء (§6:
                    لا يُعرف صندوق تحت الصفر). */
                m.type === 'transfer' ? (
                  <TransferRow
                    key={m.id}
                    from={FUNDS.find((f) => f.id === m.from)?.name ?? '—'}
                    to={FUNDS.find((f) => f.id === m.to)?.name ?? '—'}
                    caption={[m.note || MOVEMENT_OP_WORDS[m.op], m.edits?.length ? 'معدَّلة' : null].filter(Boolean).join(' · ')}
                    value={filsToMoneyString(m.amount)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ) : (
                  <MovementRow
                    key={m.id}
                    label={m.party ?? m.note ?? MOVEMENT_OP_WORDS[m.op]}
                    caption={[FUNDS.find((f) => f.id === m.fund)?.name, m.edits?.length ? 'معدَّلة' : null].filter(Boolean).join(' · ')}
                    value={filsToMoneyString(m.amount)}
                    direction={m.type === 'in' ? 'in' : 'out'}
                    draft={!m.saved && !m.cancelled}
                    cancelled={m.cancelled}
                    badge={
                      crossed.has(m.id) && !amountsHidden
                        ? { label: 'صارت تحت الصفر', tone: 'problem' }
                        : undefined
                    }
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ),
              )}
            </Surface>
          </div>
          );
        })
      ) : null}
      {/* P6.2: شريط الفعل أسفل الشاشة — الشاشة بلا TabBar، وفعلها الوحيد
          «عملية جديدة» يفتح ورقة العملية. SimActionBar يقيس ارتفاعه
          فيحجز نهاية الجسم مساحته (آخر المحتوى فوقه بها). */}
      <SimActionBar>
        <ActionBar
          label="عملية جديدة"
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'newOperation' })}
        />
      </SimActionBar>
      </div>
      {cancelToast !== null && toastExit.visible ? (
        <Toast
          label="أُلغيت الحركة"
          onDismiss={() => {
            toastExit.dismiss();
            dispatch({ type: 'movement/cancelToastDismiss' });
          }}
          trailing={
            <Button
              variant="text"
              size="sm"
              onPress={() => {
                dispatch({ type: 'movement/undoCancel', id: cancelToast });
              }}
            >
              تراجع
            </Button>
          }
          className={toastExit.closing ? 'mds-toast--closing' : undefined}
        />
      ) : null}
    </div>
    </SimEdgeBack>
  );
}
