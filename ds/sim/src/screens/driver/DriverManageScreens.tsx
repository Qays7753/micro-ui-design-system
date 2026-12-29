/**
 * DriverManageScreens — S-سائق (خطة 1.3): شاشتا إدارة السائق لملفه:
 *
 * - **D-14 أسعاري (`driverPrices`):** شاشة فرعية من «ملفي»: «داخل
 *   {محافظتك}» وسعره (لا يُحذف — سعر الاتجاهين)، وباقي الأسعار صفاً
 *   لكل طريق مع حذفه، و«أضف سعراً» بورقة «من» و«إلى» و«السعر» (السعر
 *   أولاً — ت8 كما في ورقة تحرير الشرائح)، وActionBar «احفظ الأسعار»
 *   عند وجود تغيير فقط. النجاح ح40.
 * - **D-16 عدّل معلوماتي (`driverEdit`):** تعديل ما يحتاج مراجعة
 *   (ر-س2/§4.6): الاسم والهاتف ونوع السيارة واللوحة — الحقل المتغير
 *   عليه شارة «تغيّر»، و«أرسل للمراجعة» معطل حتى يتغير شيء، ونجاحه
 *   يعلّق القيم الجديدة في D-13 («بانتظار المراجعة») حتى تقرر الإدارة.
 */
import {
  ActionBar,
  AmountField,
  BackIcon,
  Button,
  ConfirmSheet,
  ContextBar,
  IconButton,
  Money,
  ObjectRow,
  SelectedIcon,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
  Toast,
  Well,
} from '@micro/ds';
import { useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyText } from '../parts';
import { filsToMoneyString } from '../../format';
import { SimActionBar } from '../../shell/SimActionBar';
import { BarLogo } from '../../shell/BarLogo';
import { liveDriver } from '../../delivery/parts';
import { useToastExit } from '../../motion/toastMotion';
import { SIM_DRIVER_ID } from '../../delivery/reducer';
import { APPLY_VEHICLES } from './DriverApplyScreens';
import type { DriverPriceBook } from '../../delivery/types';

/* ── D-14: أسعاري ───────────────────────────────────────────────────── */

export function DriverPricesScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  const saved = state.driverPrices;
  const [rows, setRows] = useState(saved.rows);
  const [inside, setInside] = useState<number | null>(saved.inside);
  const [addOpen, setAddOpen] = useState(false);
  // R4-17 (HIG — الأفعال المدمرة ليست فعل الضغط الأول): حذف صف السعر
  // صار زرًّا صريحًا بنغمة المشكلة في طرف الصف، والحذف يوقظ Toast
  // «تراجع» (5000 كما في 23.12 — النمط المعتمد في «حذف من المتتبّع»
  // في الطلبات) يعيد الصف إلى مكانه حتى «احفظ الأسعار». لمسة الصف
  // نفسها لم تعد تحذف — الحذف قرار معلن لا فعل خفي.
  const [deletedToast, setDeletedToast] = useState<string | null>(null);
  const deletedExit = useToastExit(deletedToast !== null ? 5000 : Infinity);
  // الصف المحذوف الأخير — يمسكه ref لا state حتى لا يُعاد رسم التوست
  // عند تحديث قيمته أثناء دورة حياة التوست نفسها.
  const deletedRowRef = useRef<DriverPriceBook['rows'][number] | null>(null);
  const governorate = driver?.home.governorate ?? 'محافظتك';
  const dirty =
    inside !== saved.inside || JSON.stringify(rows) !== JSON.stringify(saved.rows);

  return (
    <>
      {/* K1.1 الفرعي لكل الأدوار (21.1): رجوع، والمربع، و«اسأل». بلا
          more† — لا أفعال ثانوية للكائن هنا (القرار 35 خيار لا واجب). */}
      <ContextBar
        label="أسعاري"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          /* أمر الجولة 3 البند 6: شاشات السائق — الشعار ظاهر بلا ضغط
             ولا ضغطة طويلة ولا دعوة ولا فقاعة، وليس زراً لقارئ
             الشاشة (الموضع والمقاس كما زر «اسأل»). */
          <BarLogo />
        }
      />
      <div className="sim-screen__body">
        <p className="sim-form-section__caption">كل سعر للاتجاهين.</p>
        <Surface>
          <div className="sim-rows">
            {/* الجرد (الوكيل الخامس): حقل «داخل {المحافظة}» الخام
                (sim-apply-price) صار AmountField من المكتبة — التسمية
                المقروءة نفسها «سعر داخل {المحافظة}» تصبح تسميته الظاهرة
                فوق الحقل، وعقد المبلغ من المكتبة (دينار خام غربي،
                والتطبيع والوحدة «د») — القيمة تُحوّل من/إلى الفلس. */}
            <AmountField
              label={`سعر داخل ${governorate}`}
              value={inside != null ? filsToMoneyString(inside) : ''}
              onChange={(v) => setInside(v === '' ? null : Math.round(Number(v.replace(/[^\d.]/g, '')) * 1000))}
            />
          </div>
        </Surface>
        {rows.length ? (
          /* L4/P1 (الفحص 6): الصفوف داخل سطح — لا صف يتيم خارج Surface. */
          <Surface>
            {/* فاصل قوائم التوصيل (الجزء 1 بند 2): الصفوف أبناء السطح مباشرة — فجوة sim-rows الـ12 تُبطل فاصل المكتبة (78ج) */}
              {rows.map((r, i) => (
                <ObjectRow
                  key={`${r.from}-${r.to}-${i}`}
                  label={`${r.from} ← ${r.to}`}
                  value={<Money value={moneyText(r.amount)} />}
                  trailing={
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`احذف سعر ${r.from} ← ${r.to}`}
                      onPress={() => {
                        const removed = rows[i]!;
                        setRows(rows.filter((_, x) => x !== i));
                        setDeletedToast(`${r.from} ← ${r.to}`);
                        // «تراجع» يعيد الصف نفسه إلى موضعه (الأعمدة لا
                        // تُرتَّب، فالإلحاق كافٍ) حتى «احفظ الأسعار».
                        deletedRowRef.current = removed;
                      }}
                    >
                      حذف
                    </Button>
                  }
                />
              ))}
          </Surface>
        ) : (
          <p className="sim-apply-line">لا أسعار لطرق بعد.</p>
        )}
        <Button variant="secondary" onPress={() => setAddOpen(true)}>
          أضف سعراً
        </Button>
      </div>
      {dirty ? (
        <SimActionBar>
          <ActionBar
            label="احفظ الأسعار"
            onPress={() => {
              dispatch({ type: 'driver/priceBook', book: { inside, rows } });
              dispatch({ type: 'ui/back' });
            }}
          />
        </SimActionBar>
      ) : null}
      {addOpen ? <AddPriceSheet rows={rows} onAdd={(row) => setRows([...rows, row])} onDismiss={() => setAddOpen(false)} /> : null}
      {deletedToast !== null && deletedExit.visible ? (
        <Toast
          label={`حُذف سعر ${deletedToast}.`}
          onDismiss={deletedExit.dismiss}
          /* الجرد: زر «تراجع» الخام صار Button نصياً sm — والتوست
             يملك معالجة on-dark لأي زر في خانته (.mds-toast-action). */
          trailing={
            <Button
              variant="text"
              size="sm"
              onClick={() => {
                const back = deletedRowRef.current;
                if (back) setRows((rs) => [...rs, back]);
                setDeletedToast(null);
              }}
            >
              تراجع
            </Button>
          }
          className={deletedExit.closing ? 'mds-toast--closing' : undefined}
        />
      ) : null}
    </>
  );
}

/** ورقة «أضف سعراً»: السعر أولاً (ت8)، ثم «من» و«إلى» — D-14 البند 5. */
function AddPriceSheet({
  rows,
  onAdd,
  onDismiss,
}: {
  rows: DriverPriceBook['rows'];
  onAdd: (row: { from: string; to: string; amount: number }) => void;
  onDismiss: () => void;
}) {
  const state = useSim();
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  const mine = [...new Set([driver?.home.governorate ?? 'عمّان', ...state.driverPrices.rows.flatMap((r) => [r.from, r.to])])];
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState(mine[0]!);
  const [to, setTo] = useState('');
  const [error, setError] = useState<string | null>(null);
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = amount !== '' || from !== mine[0] || to !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="أضف سعراً" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        {/* الجرد (الوكيل الخامس): حقل «السعر» الخام صار AmountField —
            ت8 (السعر أولاً) يبقى، والاسم المقروء «السعر» نفسه يصبح
            تسميته الظاهرة، وعقد المكوّن يقرأ ديناراً خاماً (كانت أرقام
            المدخل تُفهم فلساً — انظر التزام شاشة أسعاري). */}
        <AmountField label="السعر" value={amount} onChange={setAmount} />
        <TextField label="من" value={from} onChange={setFrom} caption="من محافظاتك." />
        <TextField label="إلى" value={to} onChange={setTo} caption="إلى محافظة تسوق إليها." />
        {error ? <p className="sim-form-section__caption">{error}</p> : null}
      </div>
      <ActionBar
        label="احفظ السعر"
        onPress={() => {
          const n = Math.round(Number(amount.replace(/[^\d.]/g, '')) * 1000);
          if (!n) {
            setError('حدد السعر.');
            return;
          }
          if (!to.trim()) {
            setError('اكتب الوجهة.');
            return;
          }
          if (rows.some((r) => r.from === from && r.to === to.trim())) {
            setError('لهذا الطريق سعر. عدّله من القائمة.');
            return;
          }
          onAdd({ from, to: to.trim(), amount: n });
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
    </Sheet>
  );
}

/* ── D-16: عدّل معلوماتي ─────────────────────────────────────────────── */

export function DriverEditScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  const pending = state.driverProfileEdit;
  const [name, setName] = useState(pending?.name ?? driver?.name ?? '');
  const [phone, setPhone] = useState(pending?.phone ?? driver?.phone ?? '');
  const [vehicleKind, setVehicleKind] = useState(pending?.vehicleKind ?? driver?.vehicle.kind ?? '');
  const [plate, setPlate] = useState(pending?.plate ?? driver?.plate ?? '');

  const changed =
    name !== (driver?.name ?? '') ||
    phone !== (driver?.phone ?? '') ||
    vehicleKind !== (driver?.vehicle.kind ?? '') ||
    plate !== (driver?.plate ?? '');

  return (
    <>
      {/* K1.1 الفرعي لكل الأدوار (21.1): رجوع، والمربع، و«اسأل». بلا
          more† — الإرسال فعل الشاشة في ActionBar (L3) لا فعل ثانوي. */}
      <ContextBar
        label="عدّل معلوماتي"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          /* أمر الجولة 3 البند 6: شاشات السائق — الشعار ظاهر بلا ضغط
             ولا ضغطة طويلة ولا دعوة ولا فقاعة، وليس زراً لقارئ
             الشاشة (الموضع والمقاس كما زر «اسأل»). */
          <BarLogo />
        }
      />
      <div className="sim-screen__body">
        <Well>
          <p className="sim-apply-line">حتى توافق الإدارة، يبقى ملفك بالمعلومات الحالية.</p>
        </Well>
        {pending ? (
          <p className="sim-form-section__caption">لديك تعديل بانتظار المراجعة. إن أرسلت هذا، يحل محله.</p>
        ) : null}
        <TextField label="الاسم" value={name} onChange={setName} caption={name !== driver?.name ? 'تغيّر' : undefined} />
        <TextField
          label="الهاتف"
          value={phone}
          onChange={setPhone}
          caption={phone !== driver?.phone ? 'يصير الرقم الجديد رقم حسابك بعد القبول.' : undefined}
        />
        {/* R4-22: قائمة السيارات وحدها تعرض «نوع السيارة» — KeyValueList
            المكرر (نوع السيارة ورقم اللوحة مرتين في الشاشة) حُذف؛ حقل
            اللوحة الواحد تحته هو العرض الوحيد لقيمتها. */}
        <div className="sim-rows">
          {APPLY_VEHICLES.map((v) => (
            <button
              key={v.value}
              type="button"
              className="sim-apply-doc"
              aria-pressed={vehicleKind === v.value}
              onClick={() => setVehicleKind(v.value)}
            >
              <span>{v.label}</span>
              {/* R4-22: مؤشر الاختيار الحقيقي (SelectedIcon كما في
                  «مشاريعي») على المختار، وشارة «تغيّر» فقط حين اختار
                  نوعًا يخالف المسجّل — لا على المختار لمجرد كونه مختارًا. */}
              {vehicleKind === v.value ? <SelectedIcon size={16} /> : null}
              {vehicleKind === v.value && v.value !== (driver?.vehicle.kind ?? '') ? (
                <StatusBadge label="تغيّر" tone="info" />
              ) : null}
            </button>
          ))}
        </div>
        <TextField label="رقم اللوحة" value={plate} onChange={setPlate} />
        {/* R4-18: سبب تعطيل «أرسل للمراجعة» معلن بجواره (describedBy —
            نمط «اقبل السائق») لا زر صامت يبدو مفعّلًا. */}
        {!changed ? <p id="driver-edit-note" className="sim-form-section__caption">غيّر حقلاً لتفعيل الإرسال.</p> : null}
      </div>
      <SimActionBar>
        <ActionBar
          label="أرسل للمراجعة"
          disabled={!changed}
          describedBy="driver-edit-note"
          onPress={() => {
            if (!changed) return;
            dispatch({ type: 'driver/profileEdit', patch: { name, phone, vehicleKind, plate } });
            dispatch({ type: 'ui/back' });
          }}
        />
      </SimActionBar>
    </>
  );
}
