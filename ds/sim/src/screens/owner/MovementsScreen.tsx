/**
 * MovementsScreen — «الحركات» (10.2 (3), the finance «الكل» destination): a
 * sub-screen with the back header, the search + filter control row (real),
 * fixed time sections with live sums, and every row at its MovementRow /
 * TransferRow place (batch-2, unbuilt — the internal marker).
 *
 * S2 (L3/P6.2): «عملية جديدة» في ActionBar أسفل الشاشة — الشاشة بلا
 * TabBar فأسفلها لفعلها؛ لا فعل إنشاء في PageHeader (L3 بند 4).
 */
import { ActionBar, FilterChips, IsolatedText, Money, MovementRow, SearchField, Surface, TransferRow } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText, whenLine } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { SCREEN_NAMES } from '../../texts';
import { FUNDS, MOVEMENT_OP_WORDS } from '../../data';
import { dateDisplay } from '../../format';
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
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState<string[]>([]);

  const groups = useMemo(() => {
    const saved = state.movements.filter((m) => m.saved);
    const filtered = saved.filter((m) => {
      if (types.length && !types.includes(m.type)) return false;
      if (query.trim()) {
        const q = query.trim();
        return m.party?.includes(q) || m.note.includes(q) || m.id.includes(q);
      }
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
          PageHeader يكرره. الفعل في ActionBar أسفل الشاشة (P6.2). */}
      <div className="sim-screen__body">
        <SearchField
          label="ابحث في الحركات"
          placeholder="ابحث في الحركات"
          value={query}
          onChange={setQuery}
        />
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
              <Money className="sim-mov-head__sum" value={moneyText(groupNet(group.list))} />
            </div>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح — لا صف يتيم خارج Surface. */}
            <Surface>
              <div className="sim-rows">
              {group.list.map((m) =>
                m.type === 'transfer' ? (
                  <TransferRow
                    key={m.id}
                    from={FUNDS.find((f) => f.id === m.from)?.name ?? '—'}
                    to={FUNDS.find((f) => f.id === m.to)?.name ?? '—'}
                    caption={m.note || MOVEMENT_OP_WORDS[m.op]}
                    value={moneyText(m.amount)}
                    time={whenLine(m.date, m.time)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ) : (
                  <MovementRow
                    key={m.id}
                    label={m.party ?? m.note ?? MOVEMENT_OP_WORDS[m.op]}
                    caption={m.party ? `${MOVEMENT_OP_WORDS[m.op]}\u00A0·\u00A0${FUNDS.find((f) => f.id === m.fund)?.name}` : FUNDS.find((f) => f.id === m.fund)?.name}
                    value={moneyText(m.amount)}
                    direction={m.type === 'in' ? 'in' : 'out'}
                    time={whenLine(m.date, m.time)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ),
              )}
              </div>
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
