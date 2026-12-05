/**
 * MovementsScreen — «الحركات» (10.2 (3), the finance «الكل» destination): a
 * sub-screen with the back header, the search + filter control row (real),
 * fixed time sections with live sums, and every row at its MovementRow /
 * TransferRow place (batch-2, unbuilt — the internal marker).
 */
import { BackIcon, Button, FilterChips, IconButton, MovementRow, PageHeader, Section, SearchField, TransferRow } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText, whenLine } from '../parts';
import { FUNDS, MOVEMENT_OP_WORDS } from '../../data';
import { pluralAr } from '@micro/ds';
import { dateDisplay } from '../../format';
import { SimEdgeBack } from '../../motion/edgeBack';

const TYPE_FILTERS: readonly ChipOption[] = [
  { value: 'in', label: 'داخل' },
  { value: 'out', label: 'خارج' },
  { value: 'transfer', label: 'تحويل' },
];

const COUNTED = { zero: 'لا حركات', one: 'حركة واحدة', two: 'حركتان', few: 'حركات', many: 'حركة' };

export function MovementsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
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
      <ContextBarShell backTo="المالية" />
      <PageHeader
        label="الحركات"
        leading={
          <IconButton
            label="رجوع إلى المالية"
            onPress={() => dispatch({ type: 'ui/back' })}
          >
            <BackIcon size={24} />
          </IconButton>
        }
        trailing={
          <Button size="sm" variant="primary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'newOperation' })}>
            عملية جديدة
          </Button>
        }
      />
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
          <Section
            key={group.date}
            label={dateDisplay(group.date) ?? group.date}
            data-section-kind="history"
            caption={pluralAr(group.list.length, COUNTED)}
          >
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
                    caption={m.party ? `${MOVEMENT_OP_WORDS[m.op]} · ${FUNDS.find((f) => f.id === m.fund)?.name}` : FUNDS.find((f) => f.id === m.fund)?.name}
                    value={moneyText(m.amount)}
                    direction={m.type === 'in' ? 'in' : 'out'}
                    time={whenLine(m.date, m.time)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                  />
                ),
              )}
            </div>
          </Section>
        ))
      ) : null}
      </div>
    </div>
    </SimEdgeBack>
  );
}
