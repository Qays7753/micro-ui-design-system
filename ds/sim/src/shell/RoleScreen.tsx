/**
 * RoleScreen — أول شاشة (§5.8): on canvas, no ContextBar/TabBar, the top safe
 * area like the cover (§9.ب 4), NO sim bar. م4: شارة النسخة هنا فقط، ولوحة
 * المحاكاة تفتح منها بضغطة مطوّلة (الشريط العلوي مخفي افتراضيًا في التجربة). The symbol at 64 centered, then a
 * Surface with the five role rows (title + second line ONLY — no explanation
 * text), «أعد البيانات» with its ConfirmSheet, and the version at the bottom.
 */
import { useState } from 'react';
import {
  Button,
  ConfirmSheet,
  EntityMark,
  NavMarketIcon,
  ObjectRow,
  ReviewIcon,
  Surface,
} from '@micro/ds';
import type { SimRole } from '../data/types';
import { useSimDispatch } from '../state/store';
import type { Screen } from '../state/types';
import { MicroSymbol } from '../motion/MicroSymbol';
import { captureArrivalStart } from '../motion/arrival';
import { VersionBadge } from './VersionBadge';

/** §5.8: each role's FIRST screen. */
const FIRST_SCREEN: Record<SimRole, Screen> = {
  owner: 'today',
  driver: 'driverOrders',
  supplier: 'myListings',
  reviewer: 'review',
  guest: 'market',
};

interface RoleRow {
  mark: string;
  name: string;
  role: SimRole;
  roleLabel: string;
  icon?: boolean;
}

const ROWS: readonly RoleRow[] = [
  { mark: 'و', name: 'ورشة الياسمين للخياطة', role: 'owner', roleLabel: 'مالك' },
  { mark: 'ع', name: 'عمر الزعبي', role: 'driver', roleLabel: 'سائق' },
  { mark: 'م', name: 'مخبز الأصيل للجملة', role: 'supplier', roleLabel: 'مورد' },
  { mark: '', name: 'مراجعة المنصة', role: 'reviewer', roleLabel: 'مراجع', icon: true },
  { mark: '', name: 'بلا حساب', role: 'guest', roleLabel: 'زائر', icon: true },
];

export function RoleScreen({ onOpenPanel }: { onOpenPanel?: () => void } = {}) {
  const dispatch = useSimDispatch();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const enter = (role: SimRole) => {
    // م1 — التقاط مستطيل رمز شاشة الأدوار قبل تفكيكها: طبقة الوصول
    // (ح32) تنطلق من موضعه ومقاسه نفسهين — استمرار شاشة البدء بلا قفزة.
    captureArrivalStart();
    dispatch({ type: 'role/enter', role });
    dispatch({ type: 'ui/navigate', screen: FIRST_SCREEN[role] });
  };

  return (
    <div className="sim-role" data-sim-role-screen="">
      <main className="sim-role__body">
        {/* ت19 — الترحيب يشغّل ح34 التجمّع (وحدات الأركان الأربعة بإزاحة
            32 بتأخيرات 0/60/120/200 في 440 والإجمالي 640) — ت4 يمنع
            طبقة الوصول هنا، والتجمّع مكانها على شاشة الترحيب. */}
        <div className="sim-role__mark">
          <MicroSymbol size={64} motion="assemble" />
        </div>
        <Surface>
          {ROWS.map((row) => (
            <ObjectRow
              key={row.role}
              label={row.name}
              caption={row.roleLabel}
              leading={
                row.icon ? (
                  row.role === 'reviewer' ? (
                    <ReviewIcon size={24} />
                  ) : (
                    <NavMarketIcon size={24} />
                  )
                ) : (
                  <EntityMark value={row.name} />
                )
              }
              onPress={() => enter(row.role)}
            />
          ))}
        </Surface>
        <Button variant="text" onPress={() => setConfirmOpen(true)}>
          أعد البيانات
        </Button>
      </main>
      <footer className="sim-role__footer">
        {/* م4 — رقم النسخة يبقى ظاهرًا صغيرًا أسفل شاشة الأدوار فقط، ولوحة
            المحاكاة تفتح منه بضغطة مطوّلة. */}
        <VersionBadge onLongPress={onOpenPanel} />
      </footer>
      {confirmOpen ? (
        <ConfirmSheet
          label="تعيد البيانات للأصل؟"
          caption="تُحذف كل الإدخالات الجديدة."
          value="أعد البيانات"
          onPress={() => {
            setConfirmOpen(false);
            dispatch({ type: 'data/reset' });
          }}
          onDismiss={() => setConfirmOpen(false)}
        />
      ) : null}
    </div>
  );
}

export function firstScreenOf(role: SimRole): Screen {
  return FIRST_SCREEN[role];
}
