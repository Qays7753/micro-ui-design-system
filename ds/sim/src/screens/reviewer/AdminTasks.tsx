/**
 * AdminTasks.tsx — S-مراجع (خطة 1.5): مهام الإدارة المتبقية —
 *
 * - **A-11 الإشارات المتكررة (ر-أ5):** السائقون والمشاريع المعلَّمون، لكل
 *   منهم عدد إشاراته خلال 30 يوماً بجانب عدد حجوزاته في الفترة نفسها.
 *   الصف يفتح السجل (A-06 للسائق وA-15 للمشروع) حيث القرار: تجاهل أو
 *   نبّه أو أوقف.
 * - **A-12 الوثائق (ر-أ8):** التي تنتهي خلال 30 يوماً والمنتهية — كل صف:
 *   السائق، والوثيقة، والتاريخ، وزر «اتصل». لا إيقاف تلقائي.
 * - **A-13 طلبات «أريد سائقاً» (ر-أ9):** مجمّعة بالطريق مع عدد الطلبات
 *   وآخر تاريخ وأيام الأسبوع المطلوبة — بذورها زرعت ومنها إلى «دعوات
 *   السائقين»، وطلبات O-03 الحية تنضم إليها.
 * - **A-16 نبّه (ر-أ5):** ورقة بنص التنبيه وActionBar «أرسل التنبيه» —
 *   يصل الطرف إشعاراً (P9).
 */
import {
  ConfirmSheet,
  ActionBar,
  BackIcon,
  ContactBar,
  ContextBar,
  EmptyState,
  EntityMark,
  FilterChips,
  IconButton,
  ObjectRow,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  TextArea,
  Well,
SafetyIcon, RouteIcon } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { dayDisplay } from '../../data/bookings';
import { ADMIN_DOCS, ADMIN_SIGNALS, ROAD_REQUESTS, docDaysLeft } from '../../data/admin';
import { PROJECTS } from '../../data/workspace';
import { driverPhoto, liveDriver } from '../../delivery/parts';
import { arabicCount } from '../../lib/arabicCount';

/* ── A-11: الإشارات المتكررة ────────────────────────────────────────── */

export function AdminSignalsScreen() {
  // C5/القرار 33 (الفحص 10): صورة الشخص هي الاستثناء الموثق في صفوف
  // الإشارة — وبلا صورة لا علامة أصلا (لا حرفا).
  const state = useSim();
  const dispatch = useSimDispatch();
  const rows = ADMIN_SIGNALS.filter((s) => !state.admin.ignoredSignals.includes(s.ref));

  return (
    <div className="sim-screen" data-sim-screen-body="adminSignals">
      <ContextBar
        label="الإشارات المتكررة"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        <p className="sim-delivery-empty__line">علامات من المستخدمين خلال 30 يوماً، بجانب حجوزات الطرف في الفترة نفسها.</p>
        {rows.length === 0 ? (
          <EmptyState icon={<SafetyIcon size={24} />} label="لا إشارات متكررة الآن." trailing={<p className="sim-delivery-empty__line">علامات المستخدمين المتكررة خلال 30 يوماً تجتمع هنا.</p>} />
        ) : (
          <Surface>
            <div className="sim-rows">
              {rows.map((s) => {
                const driver = s.kind === 'driver' ? liveDriver(state.bookingDrivers, s.ref) : null;
                const project = s.kind === 'project' ? PROJECTS.find((p) => p.id === s.ref) : null;
                const name = driver?.name ?? project?.name ?? s.ref;
                return (
                  <ObjectRow
                    key={s.ref}
                    /* القرار 33 (الفحص 10): العلامة بصورة أو لا علامة. */
                    leading={driver && driverPhoto(driver) ? <EntityMark src={driverPhoto(driver)} value={name} /> : undefined}
                    label={name}
                    // R4-29: العدد في الشارة وحدها — الشرح يحمل الأيام والفترة.
                    caption={`خلال 30 يوماً · ${s.bookings} حجزاً في الفترة`}
                    trailing={<StatusBadge tone={s.signals >= 3 ? 'problem' : 'waiting'} label={arabicCount(s.signals, { one: 'إشارة', two: 'إشارتان', few: 'إشارات', many: 'إشارةً' })} />}
                    onPress={() => {
                      if (s.kind === 'driver') {
                        dispatch({ type: 'admin/openDriver', id: s.ref });
                        dispatch({ type: 'ui/navigate', screen: 'adminDriverRecord', kind: 'forward' });
                      } else {
                        dispatch({ type: 'admin/openProject', id: s.ref as 'yasmine' | 'reef' });
                        dispatch({ type: 'ui/navigate', screen: 'adminProject', kind: 'forward' });
                      }
                    }}
                  />
                );
              })}
            </div>
          </Surface>
        )}
      </div>
    </div>
  );
}

/* ── A-12: الوثائق ──────────────────────────────────────────────────── */

export function AdminDocsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // الملحق ب (P4): فلتر الحالة خلية في سطر النتيجة — لا صف رقائق يتمرر.
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [openDoc, setOpenDoc] = useState<number | null>(null);

  // وثائق المعتمدين وحدهم (المتقدم وثائقه تُفحص في A-03 لا هنا).
  const rows = ADMIN_DOCS.filter((d) => {
    const driver = state.bookingDrivers.find((x) => x.id === d.driverId);
    return driver && (driver.status === 'receiving' || driver.status === 'paused' || driver.status === 'suspended');
  }).map((d) => ({ ...d, days: docDaysLeft(d) }));

  const soon = rows.filter((r) => r.days >= 0 && r.days <= 30);
  const expired = rows.filter((r) => r.days < 0);
  const show = statusFilter === 'تنتهي قريباً' ? soon : statusFilter === 'المنتهية' ? expired : [...soon, ...expired];

  return (
    <div className="sim-screen" data-sim-screen-body="adminDocs">
      <ContextBar
        label="الوثائق"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {/* C2.4/البند 104: الفاصلة ملحومة nbsp بما بعدها (تعبير JSX — \u00A0
            الحرفي في نص JSX يُرسم نصاً مرئياً لا مسافة). */}
        <p className="sim-delivery-empty__line">تنتهي خلال 30 يوماً أو منتهية — لا إيقاف تلقائي،{'\u00A0'}التواصل بيد الإدارة.</p>
        <div className="sim-result-line" role="status" aria-live="polite">
          <p className="sim-result-line__count">{show.length === 0 ? 'لا وثائق' : show.length === 1 ? 'وثيقة واحدة' : show.length === 2 ? 'وثيقتان' : `${show.length} وثائق`}</p>
          <FilterChips
            leading={[]}
            layout="cells"
            cells={[
              {
                value: statusFilter !== 'الكل' ? `status:${statusFilter}` : 'status',
                label: 'الحالة',
                selectedLabel: statusFilter !== 'الكل' ? statusFilter : undefined,
                menu: {
                  clearLabel: 'الكل',
                  options: [
                    { value: 'status:تنتهي قريباً', label: 'تنتهي خلال 30 يوماً', caption: `${soon.length} وثيقة` },
                    { value: 'status:المنتهية', label: 'المنتهية', caption: `${expired.length} وثيقة` },
                  ],
                },
              },
            ]}
            value={statusFilter !== 'الكل' ? [`status:${statusFilter}`] : []}
            onChange={(next) => {
              const hit = next.find((x) => x.startsWith('status:'));
              setStatusFilter(hit ? hit.slice('status:'.length) : 'الكل');
            }}
            label="فلتر حالة الوثائق"
            allLabel="الكل"
          />
        </div>
        {show.length === 0 ? (
          <EmptyState label="لا وثائق في هذا الفلتر." />
        ) : (
          <Surface>
            <div className="sim-rows">
              {show.map((d, i) => {
                const driver = state.bookingDrivers.find((x) => x.id === d.driverId);
                return (
                  <ObjectRow
                    key={`${d.driverId}:${d.kind}`}
                    leading={driver && driverPhoto(driver) ? <EntityMark src={driverPhoto(driver)} value={driver.name} /> : undefined}
                    label={`${driver?.name ?? d.driverId}\u00A0·\u00A0${d.kind}`}
                    caption={d.days < 0 ? `منتهية منذ ${Math.abs(d.days)} يوماً` : `تنتهي ${dayDisplay(d.expiresOn)}`}
                    trailing={<StatusBadge tone={d.days < 0 ? 'problem' : 'waiting'} label={d.days < 0 ? 'منتهية' : `${d.days} يوماً`} />}
                    onPress={() => setOpenDoc(i)}
                  />
                );
              })}
            </div>
          </Surface>
        )}
      </div>
      {openDoc !== null && show[openDoc] ? (
        <Sheet label={`ورقة ${show[openDoc]!.kind}`} onDismiss={() => setOpenDoc(null)}>
          <div className="sim-sheet__body">
            <ContactBar
              value={state.bookingDrivers.find((x) => x.id === show[openDoc]!.driverId)?.phone ?? ''}
              label={state.bookingDrivers.find((x) => x.id === show[openDoc]!.driverId)?.name ?? ''}
              pair="links"
            />
          </div>
        </Sheet>
      ) : null}
    </div>
  );
}

/* ── A-13: طلبات «أريد سائقاً» ──────────────────────────────────────── */

export function AdminRoadScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();

  // البذور + طلبات O-03 الحية، مجمّعة بالطريق (ر-أ9).
  const live = state.admin.roadRequests;
  const grouped = new Map<string, { from: string; to: string; count: number; lastAt: string; days: Set<string> }>();
  for (const r of ROAD_REQUESTS) {
    grouped.set(`${r.from}→${r.to}`, { from: r.from, to: r.to, count: r.count, lastAt: r.lastAt, days: new Set(r.days) });
  }
  for (const r of live) {
    const key = `${r.from}→${r.to}`;
    const g = grouped.get(key) ?? { from: r.from, to: r.to, count: 0, lastAt: r.at, days: new Set<string>() };
    g.count += 1;
    if (r.at > g.lastAt) g.lastAt = r.at;
    if (r.day) g.days.add(r.day);
    grouped.set(key, g);
  }
  const rows = [...grouped.values()];

  return (
    <div className="sim-screen" data-sim-screen-body="adminRoad">
      <ContextBar
        label="طلبات سائق لطريق"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        <p className="sim-delivery-empty__line">طلبات «أريد سائقاً لهذا الطريق» مجمّعة بالطريق — منها إلى دعوات السائقين.</p>
        {rows.length === 0 ? (
          <EmptyState icon={<RouteIcon size={24} />} label="لا طلبات طرق الآن." trailing={<p className="sim-delivery-empty__line">طلبات «أريد سائقاً لهذا الطريق» تُجمَّع هنا بالطريق.</p>} />
        ) : (
          <Surface>
            <div className="sim-rows">
              {rows.map((r) => (
                <ObjectRow
                  key={`${r.from}→${r.to}`}
                  label={`${r.from} ← ${r.to}`}
                  // R4-29: العدد مرة واحدة في خانة النهاية البارزة —
                  // الشرح يحمل الزمن والأيام فقط.
                  caption={`آخرها ${dayDisplay(r.lastAt)}${r.days.size ? ` · ${[...r.days].join(' و')}` : ''}`}
                  value={String(r.count)}
                />
              ))}
            </div>
          </Surface>
        )}
        <Section label="التالي">
          {/* L4/P1 (الفحص 6): الصف داخل سطح. */}
          <Surface>
            <ObjectRow
              label="دعوات السائقين"
              caption="أرسل دعوات للسائقين على هذه الطرق (A-17)."
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'adminInvites' })}
            />
          </Surface>
        </Section>
      </div>
    </div>
  );
}

/* ── A-16: نبّه (ورقة) ──────────────────────────────────────────────── */

/** ورقة التنبيه — إلى سائق (من سجله A-06) أو مشروع (من A-15) — بمعاينة
 *  ما يصل كما في الورقة (مواصفة A-16). */
export function AdminAlertSheet({ to, name, onDismiss }: { to: 'driver' | 'owner'; name: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [text, setText] = useState('');
  /* 12-sheet-or-page (أمر الجولة 3 البند 5): شاشة كتابة كاملة — ✕ فوق
     كتابة غير محفوظة يسأل أولاً (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = text !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  return (
    <Sheet label={`تنبيه إلى ${name}`} onDismiss={askClose} size="full">
      <div className="sim-sheet__body">
        <TextArea label="نص التنبيه" value={text} onChange={setText} caption="إلزامي حتى 300 حرف." />
        {text.trim() ? (
          <Well>
            <p className="sim-form-section__caption">{`يصل كإشعار: "تنبيه من إدارة مايكرو: ${text.trim()}"`}</p>
          </Well>
        ) : null}
        <ActionBar
          label="أرسل التنبيه"
          disabled={text.trim().length < 2}
          onPress={() => {
            dispatch({ type: 'admin/sendAlert', to, text: text.trim() });
            onDismiss();
          }}
        />
        {exitAsk ? (
          <ConfirmSheet
            label="تترك ما كتبته؟"
            caption="لم يُحفظ بعد."
            value="اتركه"
            dismissLabel="أكمل الكتابة"
            destructive={false}
            onPress={onDismiss}
            onDismiss={() => setExitAsk(false)}
          />
        ) : null}
      </div>
    </Sheet>
  );
}

/* ── A-17: دعوات السائقين ───────────────────────────────────────────── */

/**
 * A-17 دعوات السائقين — الخطة تقول «موجودة، بلا تغيير (3.3)» لكن لا
 * أثر لها في المحاكاة (ولا الكونسبت §5.1 في المستودع) — فبُنيت أدنى
 * تركيبة صادقة منها بمواصفة A-13 («منها إلى دعوات السائقين»): الطرق
 * المطلوبة، والدعوة تصل السائقين إشعاراً. تنتظر عين المالك على
 * الكونسبت لتصير كما هي هناك.
 */
export function DriverInvitesSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const grouped = new Map<string, { from: string; to: string; count: number }>();
  for (const r of ROAD_REQUESTS) grouped.set(`${r.from}→${r.to}`, { from: r.from, to: r.to, count: r.count });
  for (const r of state.admin.roadRequests) {
    const key = `${r.from}→${r.to}`;
    const g = grouped.get(key) ?? { from: r.from, to: r.to, count: 0 };
    g.count += 1;
    grouped.set(key, g);
  }
  const rows = [...grouped.values()];

  return (
    <Sheet label="دعوات السائقين" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        {rows.length === 0 ? (
          <EmptyState label="لا طرق مطلوبة الآن." />
        ) : (
          <>
            <p className="sim-form-section__caption">الطرق المطلوبة — الدعوة تصل السائقين إشعاراً.</p>
            <div className="sim-rows">
              {rows.map((r) => (
                <ObjectRow key={`${r.from}→${r.to}`} label={`${r.from} ← ${r.to}`} caption={`${r.count} طلبات`} />
              ))}
            </div>
            <ActionBar
              label="ادعُ سائقين على هذه الطرق"
              onPress={() => {
                const routes = rows.map((r) => `${r.from} ← ${r.to}`).join('، ');
                dispatch({ type: 'admin/sendAlert', to: 'driver', text: `دعوة: نبحث عن سائقين على طرق ${routes}` });
                onDismiss();
              }}
            />
          </>
        )}
      </div>
    </Sheet>
  );
}
