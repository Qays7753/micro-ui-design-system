/**
 * MovementsScreen — «الحركات» (10.2 (3), the finance «الكل» destination): a
 * sub-screen with the back header, the search + filter control row (real),
 * fixed time sections with live sums, and every row at its MovementRow /
 * TransferRow place (batch-2, unbuilt — the internal marker).
 *
 * S2 (L3/P6.2): «عملية جديدة» في ActionBar أسفل الشاشة — الشاشة بلا
 * TabBar فأسفلها لفعلها؛ لا فعل إنشاء في PageHeader (L3 بند 4).
 */
import { ActionBar, FilterChips, IsolatedText, Money, MovementRow, Surface, TransferRow } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { movementSearchText } from '../barSearch';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { dateDisplay, filsToMoneyString } from '../../format';
import { SimActionBar } from '../../shell/SimActionBar';
import { SCREEN_NAMES } from '../../texts';
import { FUNDS, MOVEMENT_OP_WORDS } from '../../data';
import { SimEdgeBack } from '../../motion/edgeBack';

const TYPE_FILTERS: readonly ChipOption[] = [
  { value: 'in', label: 'داخل' },
  { value: 'out', label: 'خارج' },
  { value: 'transfer', label: 'تحويل' },
];

/** مجموع المجموعة الزمنية (و-2: «المجموع amount-row») — صافي داخل−خارج؛
 * التحويل بين صندوقين المالك لا يغيّر صافي اليوم فيُستثنى من المجموع. */
function groupNet(list: readonly { amount: number; type: string }[]): number {
  return list.reduce((s, m) => s + (m.type === 'in' ? m.amount : m.type === 'out' ? -m.amount : 0), 0);
}

export function MovementsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // إصلاح جولة المراجعة 0.10.4 (سجل #4): تسمية الرجوع من الشاشة التي جاء
  // منها فعليًا (اليوم أو المالية) — نمط SettingsScreens نفسه.
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'finance'] ?? 'المالية';
  // S3 (K1.3، وL8، والقرار 27): البحث المعتمد من مربع الشريط
  // (ui.search) — حُذف SearchField من المحتوى، والفلترة بالنص المشترك
  // نفسه (movementSearchText) فلا يفترق مطابق اللوحة عن الشاشة.
  const query = state.ui.search;
  const [types, setTypes] = useState<string[]>([]);

  const groups = useMemo(() => {
    const saved = state.movements.filter((m) => m.saved);
    const filtered = saved.filter((m) => {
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
        groups.map((group) => (
          /* و-2 (جولة ف-خ2): عنوان المجموعة الزمنية مثبت — label-strong +
              المجموع amount-row على خلفية canvas بطبقة layer.sticky —
              زوجا (title-section 22/600 و caption-strong 13/600) كانا فوق
              حد الأزواج الثمانية (ف-خ2)؛ العدد غطّته الصفوف الظاهرة
              والمجموع معلومة جديدة في مكانه. */
          <div key={group.date} className="sim-mov-group">
            <div className="sim-mov-head" role="heading" aria-level={2}>
              {/* R3/الفحص 21: تاريخ رأس المجموعة معزول LTR (عنصري أنا). */}
              <span className="sim-mov-head__date"><IsolatedText text={dateDisplay(group.date) ?? group.date} /></span>
              <Money className="sim-mov-head__sum" mode="detailed" value={filsToMoneyString(groupNet(group.list))} />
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
                    أعلاه بتاريخه ومجموعه — والوقت تفصيل لا يعرض في
                    الصف أصلاً: مكانه ورقة تفاصيل الحركة عند الضغط
                    (كان الوقت يظهر تحت المبلغ). */
                m.type === 'transfer' ? (
                  <TransferRow
                    key={m.id}
                    from={FUNDS.find((f) => f.id === m.from)?.name ?? '—'}
                    to={FUNDS.find((f) => f.id === m.to)?.name ?? '—'}
                    caption={m.note || MOVEMENT_OP_WORDS[m.op]}
                    value={filsToMoneyString(m.amount)}
                    mode="detailed"
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ) : (
                  <MovementRow
                    key={m.id}
                    label={m.party ?? m.note ?? MOVEMENT_OP_WORDS[m.op]}
                    caption={FUNDS.find((f) => f.id === m.fund)?.name}
                    value={filsToMoneyString(m.amount)}
                    mode="detailed"
                    direction={m.type === 'in' ? 'in' : 'out'}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ),
              )}
            </Surface>
          </div>
        ))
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
    </div>
    </SimEdgeBack>
  );
}
