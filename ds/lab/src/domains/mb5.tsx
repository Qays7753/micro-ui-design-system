/**
 * mb5.tsx — the six MB5 manage components' lab sections, one per commit
 * (PLAN-MANAGE MB5: QuickActions, ChoiceGrid, NameField, DateLine,
 * LineItemRow, ReviewCard — MANAGE-COMPONENTS-SPECS §2.1-2.5, §2.9).
 *
 * Every interactive example owns real state (no onChange={() => {}}), all
 * words ride the ar-domains dictionary (no English in the lab), and the
 * specimens follow the known fix list: no overflowing min-widths, 48
 * touch floors, wrap-not-clip at 200%, no horizontal overflow at 320.
 */
import { useState } from 'react';
import { OpCollectPayIcon, OpExpenseIcon, OpOwnerIcon, OpSaleIcon, QuickActions, t } from '@micro/ds';
import type { DomainSection } from './index';

function QuickActionsGarden() {
  const [last, setLast] = useState('');
  const items = [
    { value: 'sale', label: t('manage.qaSale'), fullLabel: t('manage.opSale'), icon: <OpSaleIcon /> },
    { value: 'collect', label: t('manage.qaCollectPay'), fullLabel: t('manage.opCollectPay'), icon: <OpCollectPayIcon /> },
    { value: 'expense', label: t('manage.qaExpense'), fullLabel: t('manage.opExpense'), icon: <OpExpenseIcon /> },
    { value: 'owner', label: t('manage.qaOwner'), fullLabel: t('manage.opOwner'), icon: <OpOwnerIcon /> },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <QuickActions items={items} onPress={setLast} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <QuickActions items={items.map((it, i) => ({ ...it, disabled: i % 2 === 1 }))} onPress={setLast} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <QuickActions items={[]} onPress={setLast} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.h.qaList')}</span>
        <QuickActions items={items} layout="list" onPress={setLast} />
      </div>
      {last ? <div className="lab-row lab-row--full"><span className="lab-label">{last}</span></div> : null}
    </div>
  );
}

export const mb5Sections: DomainSection[] = [
  { id: 'quick-actions', name: t('lab.h.quickActions'), content: <QuickActionsGarden /> },
  // MB5 units land here one per commit: choice-grid, name-field, date-line,
  // line-item-row, review-card (PLAN-MANAGE MB5 order).
];
