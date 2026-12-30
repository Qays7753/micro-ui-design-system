/**
 * RoleScreen — أول شاشة (§5.8): on canvas, no ContextBar/TabBar, the top safe
 * area like the cover (§9.ب 4), NO sim bar. م4: شارة النسخة هنا فقط، ولوحة
 * المحاكاة تفتح منها بضغطة مطوّلة (الشريط العلوي مخفي افتراضيًا في التجربة). The symbol at 64 centered, then a
 * Surface with the five role rows (title + second line ONLY — no explanation
 * text) and, under them (MICRO-R8 §4), the two project-stage scenario rows
 * «مشروع جديد فارغ» and «مالك بلا مشروع» (owner, entered through
 * `project/enter-stage`), «ما الجديد» (0.3.19: سجلّ التحديثات بعلامة «جديد» لما لم يُفتح)،
 * «أعد البيانات» with its ConfirmSheet, and the version at the bottom.
 */
import { useState } from 'react';
import {
  AccountUserIcon,
  Button,
  ConfirmSheet,
  EntityMark,
  NavMarketIcon,
  ObjectRow,
  PlusIcon,
  ReviewIcon,
  Surface,
} from '@micro/ds';
import type { SimRole } from '../data/types';
import { useSim, useSimDispatch } from '../state/store';
import type { Screen } from '../state/types';
import { MicroLogo } from '@micro/ds';
import { VersionBadge } from './VersionBadge';
import { WhatsNewSheet } from './WhatsNewSheet';
import { hasUnseenWhatsNew } from '../whatsNew';
import { START_FLOW_READY } from '../state/featureFlags';
import type { ProjectStage } from '../state/projectStage';

/** §5.8: each role's FIRST screen. */
const FIRST_SCREEN: Record<SimRole, Screen> = {
  owner: 'today',
  driver: 'driverOrders',
  supplier: 'market', // قرار 50: أفتح على «السوق»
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
  { mark: 'و', name: 'Zman Greens', role: 'owner', roleLabel: 'مالك' },
  { mark: 'ع', name: 'عمر الزعبي', role: 'driver', roleLabel: 'سائق' },
  { mark: 'م', name: 'مخبز الأصيل للجملة', role: 'supplier', roleLabel: 'مورد' },
  { mark: '', name: 'مراجعة المنصة', role: 'reviewer', roleLabel: 'مراجع', icon: true },
  { mark: '', name: 'بلا حساب', role: 'guest', roleLabel: 'زائر', icon: true },
];
/** MICRO-R8 (القسم 4 «المشروع الجديد»): سيناريوهان لمرحلة المشروع
 *  على صفحة السيناريوهات — الدخول بـproject/enter-stage (state/projectStage.ts):
 *  «مشروع جديد فارغ» (بلا طلب ولا مبلغ ولا توصيلة) و«مالك بلا مشروع».
 *  الدور في الاثنين المالك، فالسطر الثاني «مالك» كالصفوف الخمسة. */
const STAGE_ROWS: readonly {
  name: string;
  stage: Extract<ProjectStage, 'empty' | 'none'>;
  icon: 'plus' | 'user';
}[] = [
  { name: 'مشروع جديد فارغ', stage: 'empty', icon: 'plus' },
  { name: 'مالك بلا مشروع', stage: 'none', icon: 'user' },
];

export function RoleScreen({
  onOpenPanel,
  onStartFlow,
}: {
  onOpenPanel?: () => void;
  /** conf98 الجزء 2: يُمرَّم حين يصير المفتاح true — زر
   * «جرّب الدخول من أول مرة» يفتح الرحلة. بلا قيمة لا زر. */
  onStartFlow?: () => void;
} = {}) {
  const dispatch = useSimDispatch();
  /* الجزء 2 (الأثر المحفوظ): شاشة الأدوار تعرض اسم المشروع وصورته
     كما حُفظا من القائمة (التحرير والشعار). */
  const { ui, photos } = useSim();
  const savedOwnerName = ui.settingsEdits.nameOverrides['yasmine'] ?? null;
  const ownerPhoto = photos.project ?? ui.settingsEdits.projectLogo;
  const [confirmOpen, setConfirmOpen] = useState(false);
  // «ما الجديد» (طلب المالك، 0.3.19): زر بلون من ألوان الهوية تحت قائمة
  //  الأدوار — لا يزاحم اختيار الدور، وعليه علامة «جديد» صغيرة إن وصل
  //  تحديث لم يفتحه المالك بعد (حفظ على الجهاز، مسموح في المحاكاة).
  const [whatsOpen, setWhatsOpen] = useState(false);
  const [whatsUnseen, setWhatsUnseen] = useState(() => hasUnseenWhatsNew());

  const enter = (role: SimRole) => {
    // ملحق الحركة 1.1 (§1.3 ق1): إطار طبقة الوصول الأول = توأم صورة البدء
    // (الشعار الكامل 240×75 في وسط الشاشة) — لا التقاط من شاشة الأدوار.
    /* MICRO-R8 (القسم 4): السيناريو العادي مرحلة 'active' — إن كان آخر
       دخول من سيناريو مرحلة (stageBackup محفوظ) يستعيد Zman Greens كاملة،
       وبلا نسخة لا يغيّر شيئاً (مشروع مُسح يبقى فارغاً من بياناته). */
    if (role === 'owner') dispatch({ type: 'project/enter-stage', stage: 'active' });
    dispatch({ type: 'role/enter', role });
    dispatch({ type: 'ui/navigate', screen: FIRST_SCREEN[role] });
  };
  // MICRO-R8 (القسم 4): الدخول إلى سيناريو مرحلة — البيانات أولاً
  // (enter-stage يفرغها ويحفظ نسخة Zman Greens) ثم الدور كأي صف.
  const enterStage = (stage: Extract<ProjectStage, 'empty' | 'none'>) => {
    dispatch({ type: 'project/enter-stage', stage });
    dispatch({ type: 'role/enter', role: 'owner' });
    dispatch({ type: 'ui/navigate', screen: FIRST_SCREEN.owner });
  };

  return (
    <div className="sim-role" data-sim-role-screen="">
      <main className="sim-role__body">
        {/* MICRO-R6 (القرار 93): شعار شاشة الأدوار ساكن — ح34 التجمّع
            أُلغي بما يذكره README القسم 7، والفتح open-* فوقه يغطي
            اللحظة الأولى (طبقة الوصول نفسها لا تمسك اللمس فالصفحة
            تعمل من أول لحظة). */}
        <div className="sim-role__mark">
          <MicroLogo size={64} />
        </div>
        <Surface>
          {ROWS.map((row) => {
            const isOwner = row.role === 'owner';
            const name = isOwner && savedOwnerName ? savedOwnerName : row.name;
            return (
            <ObjectRow
              key={row.role}
              label={name}
              caption={row.roleLabel}
              leading={
                row.icon ? (
                  /* إصلاح جولة المراجعة 0.10.4 (سجل #8): أيقونتا المراجع والزائر
                     داخل مربع الكيان نفسه (44×44 بنصف قطره وخلفيته) — كانت
                     أيقونة 24 مكشوفة فتكسر إيقاع بدايات الصفوف الخمسة. */
                  <span className="sim-role__icon-mark" aria-hidden="true">
                    {row.role === 'reviewer' ? (
                      <ReviewIcon size={24} />
                    ) : (
                      <NavMarketIcon size={24} />
                    )}
                  </span>
                ) : isOwner && ownerPhoto ? (
                  <EntityMark value={name} src={ownerPhoto} />
                ) : (
                  <EntityMark value={name} />
                )
              }
              onPress={() => enter(row.role)}
            />
            );
          })}
          {STAGE_ROWS.map((row) => (
            <ObjectRow
              key={`stage-${row.stage}`}
              label={row.name}
              caption="مالك"
              leading={
                /* أيقونتا السيناريوهين داخل مربع الكيان نفسه (44×44) —
                   نمطا صفّي المراجع والزائر أعلاه. */
                <span className="sim-role__icon-mark" aria-hidden="true">
                  {row.icon === 'plus' ? <PlusIcon size={24} /> : <AccountUserIcon size={24} />}
                </span>
              }
              onPress={() => enterStage(row.stage)}
            />
          ))}
        </Surface>
        <div className="sim-role__meta" data-sim-whatsnew-open="">
          {/* conf98 الجزء 2 — المدخل حين يصير المفتاح true:
              زر «جرّب الدخول من أول مرة» في شاشة الأدوار.
              شاشة الأدوار نفسها أداة المحاكاة وتبقى كما هي. */}
          {START_FLOW_READY && onStartFlow ? (
            <Button variant="primary" onPress={onStartFlow}>
              جرّب الدخول من أول مرة
            </Button>
          ) : null}
          <Button
            variant="secondary"
            trailing={
              whatsUnseen ? <span className="sim-whatsnew__badge">جديد</span> : undefined
            }
            onPress={() => {
              // العلامة تنطفئ بفتح الصفحة (markWhatsNewSeen داخل الورقة) —
              //  هنا نخفيها فورًا كي لا تبقى ظاهرة أثناء حركة فتح الورقة.
              setWhatsUnseen(false);
              setWhatsOpen(true);
            }}
          >
            ما الجديد
          </Button>
        </div>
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
      {whatsOpen ? <WhatsNewSheet onDismiss={() => setWhatsOpen(false)} /> : null}
    </div>
  );
}

export function firstScreenOf(role: SimRole): Screen {
  return FIRST_SCREEN[role];
}
