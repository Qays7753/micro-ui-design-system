/**
 * finance.tsx — the B1 finance wing of the domains lab (plan B). Every
 * interactive example owns real state (owner note §1: no onChange={() => {}}).
 * Sections: the six finance components + the finance compose page (§2.7).
 *
 * The compose page builds only what exists on this branch; PeriodSwitcher
 * and the record-movement sheet's stage-4 pieces (MovementTypeControl,
 * AmountKeypad, FundPicker, PartyPicker, DateQuickChips) do NOT exist yet —
 * their places are left and listed in REPORT-B under «يُكمَّل بعد الدمج»
 * (PLAN-B independence rule).
 */
import { useState } from 'react';
import {
  AmountVisibilityProvider, AskButton, Button, ContextBar, DebtCard,
  DebtSummary, FundCard, HeroSurface, Money, MoneyQuad, MovementRow, NotificationsButton, PageHeader,
  PaymentProgress, ProjectSwitcher, Section, Surface, TabBar, TabBarTab, TransferRow,
  ar, t, NavTodayIcon, NavOrdersIcon, NavFinanceIcon, NavMarketIcon,
  HandArrowDownIcon, HandArrowUpIcon, FundBankIcon, FundCashIcon } from '@micro/ds';
import type { MoneyQuadCell } from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';

/* البند 33: كلمتا الصندوقين المعتمدتان (قرار الصندوقين 89 + ملف
   31/12) — لا «درج النقد» ولا «الحساب البنكي» في العيّنات الحية. */
const CASH = ar['f.cash'].text;
const BANK = ar['f.account'].text;
const WALLET = ar['fund.walletName'].text;

function MovementRowGarden() {
  const [pressed, setPressed] = useState(0);
  const press = () => setPressed(pressed + 1);
  return (
    <div>
      {/* MICRO-R7 (06-rows §1): الدائرة 40 ممتلئة بلون الاتجاه وسهم
          أبيض 20، والاسم سطر واحد داخل SlideName، والتاريخ تحت
          المبلغ. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('movement.in')}</span>
        <Surface>
          <MovementRow label="خالد الزعبي" caption="بيع، نقد" value="12.500" direction="in" time="27/11" onPress={press} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('movement.out')}</span>
        <Surface>
          <MovementRow label="مواصلات، توصيل طلبات للزرقاء والرصيفة" caption="نقد" value={3} direction="out" time="27/11" onPress={press} />
        </Surface>
      </div>
      {/* الاسم الطويل يمشي: ما اتسع سكن وما طال خفّ طرفه ومشى (06-rows
          §1/§7 — R02). */}
      <div className="lab-row lab-row--full"><span className="lab-label">اسم طويل يمشي (06-rows R02)</span>
        <Surface>
          <MovementRow label="مؤسسة الخطيب للشمع والفتائل والعطور والرصيف الأول بجوار الجامع الكبير" caption="مورّد" value="310.000" direction="out" onPress={press} />
        </Surface>
      </div>
      {/* المسودة: كلمة «لم يُحفظ» تحت المبلغ، والتاريخ انتقل إلى السطر
          الثاني «الكاش، 27/11» (06-rows §1 — R04). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['movement.badgeUnsaved'].text}</span>
        <Surface>
          <MovementRow label="رول طباعة UV DTF" caption="نقد" value={7} direction="out" draft time="27/11" onPress={press} />
        </Surface>
      </div>
      {/* الملغاة: دائرة رمادية ومبلغ مشطوب وكلمة «ملغاة» تحت المبلغ
          (06-rows §1 — R04). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['movement.badgeCancelled'].text}</span>
        <Surface>
          <MovementRow label="خيوط وأزرار" caption="نقد" value={7} direction="out" cancelled time="25/11" onPress={press} />
        </Surface>
      </div>
      {/* شارة المشكلة صارت كلمة تحت المبلغ (06-rows §1): «صارت تحت
          الصفر» بلون التنبيه، والتاريخ في السطر الثاني. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['movement.badgeBelowZero'].text}</span>
        <Surface>
          <MovementRow label="إيجار المحل" caption="نقد" value={90} direction="out" badge={{ label: ar['movement.badgeBelowZero'].text }} time="24/12" onPress={press} />
        </Surface>
      </div>
      {/* المبالغ الكبيرة: سبع خانات لا تُقص والفلس صغير 75% (R06/R13). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ من سبع خانات (R06)</span>
        <Surface>
          <MovementRow label="مؤسسة الخطيب للشمع والفتائل والعطور" caption="مورّد" value="1,892,750.250" direction="out" onPress={press} />
        </Surface>
      </div>
      {/* المبلغ الأقل من دينار بحجم واحد (06-rows §3). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ أقل من دينار بحجم واحد</span>
        <Surface>
          <MovementRow label="مواصلات" caption="نقد" value="0.450" direction="out" onPress={press} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <Surface><MovementRow label="…" value={0} direction="in" state="loading" /></Surface>
      </div>
      {/* جولة المكوّنات (31/12/2026، البند 3): الخطأ والتعطيل والمبلغ المفقود «—» لا صفر. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <Surface><MovementRow label="خالد الزعبي" caption="بيع، نقد" value="12.500" direction="in" time="27/11" state="error" onPress={press} /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.rowDisabled')}</span>
        <Surface><MovementRow label="خالد الزعبي" caption="بيع، نقد" value="12.500" direction="in" time="27/11" disabled onPress={press} /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.missing')}</span>
        <Surface><MovementRow label="رول طباعة UV DTF" caption="نقد" value={null} direction="out" time="27/11" onPress={press} /></Surface>
      </div>
      {/* المبالغ مخفية: الدائرة تبقى شكلاً وترتاح رمادياً (06-rows R09). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.hidden')}</span>
        <AmountVisibilityProvider hidden>
          <Surface>
            <MovementRow label="خالد الزعبي" caption="بيع، نقد" value="12.500" direction="in" time="27/11" onPress={press} />
          </Surface>
        </AmountVisibilityProvider>
      </div>
      {/* A7 (`mark`†): علامة الطرف تستبدل الدائرة — يستدعيها المضيف. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOn')}</span>
        <Surface>
          <MovementRow label="أبو محمد (بقالة النور)" caption={CASH} value={35} direction="out" mark="سلمى الحوراني" time="10:42 صباحاً" onPress={press} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.pressed')} <bdi dir="ltr">{pressed}</bdi></span></div>
    </div>
  );
}

function TransferRowGarden() {
  const [pressed, setPressed] = useState(0);
  return (
    <div>
      {/* MICRO-R7 (06-rows §3): العنوان واحد — «من الكاش إلى الحساب»
          سطر واحد داخل SlideName، والدائرة 40 برتقالية بسهمين أبيضين. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <Surface>
          <TransferRow from={CASH} to={BANK} caption="تحويل نهاية الأسبوع" value={45} time="26/11" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['movement.transfer'].text}</span>
        <Surface>
          <TransferRow from={BANK} to={WALLET} value="120" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      {/* المسار الطويل يمشي: الاسمان كاملان في العنوان والسطر يمشي
          (06-rows §1). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مسار طويل يمشي (06-rows)</span>
        <Surface>
          <TransferRow from="صندوق النقد الرئيسي في الفرع الأول بوسط البلد" to="الحساب البنكي" value="45.750" time="26/11" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      {/* المبالغ الكبيرة: سبع خانات بفلس صغير (R06/R13). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ من سبع خانات (R06)</span>
        <Surface>
          <TransferRow from={CASH} to={BANK} value="1,892,750.250" time="26/11" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      {/* المبلغ الأقل من دينار بحجم واحد (06-rows §3). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ أقل من دينار بحجم واحد</span>
        <Surface>
          <TransferRow from={CASH} to={BANK} value="0.450" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      {/* المبالغ مخفية: الدائرة تبقى شكلاً وترتاح رمادياً (06-rows R09). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.hidden')}</span>
        <AmountVisibilityProvider hidden>
          <Surface>
            <TransferRow from={CASH} to={BANK} value={45} time="26/11" onPress={() => setPressed(pressed + 1)} />
          </Surface>
        </AmountVisibilityProvider>
      </div>
      {/* A7 (`mark`†): علامة الطرف تستبدل الدائرة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOn')}</span>
        <Surface>
          <TransferRow from={CASH} to={BANK} value={45} mark="سلمى الحوراني" time="26/11" onPress={() => setPressed(pressed + 1)} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <Surface><TransferRow from="أ" to="ب" value={1} state="loading" /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <Surface><TransferRow from={CASH} to={BANK} value={45} time="26/11" state="error" onPress={() => setPressed(pressed + 1)} /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.rowDisabled')}</span>
        <Surface><TransferRow from={CASH} to={BANK} value={45} time="26/11" disabled onPress={() => setPressed(pressed + 1)} /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.missing')}</span>
        <Surface><TransferRow from={CASH} to={BANK} value={null} time="26/11" onPress={() => setPressed(pressed + 1)} /></Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.pressed')} <bdi dir="ltr">{pressed}</bdi></span></div>
    </div>
  );
}

/* C2.4 (الفحص 13.9): الفاصل «·» في عقدة يركّبها المضيف يُكتب بفراغين غير قابلين للكسر (U+00A0 قبل «·» وبعده) — المكوّن يلصق الفاصل تلقائياً في النص الخام (IsolatedText) لا داخل عقدة ReactNode. */
function FundCardGarden() {
  const [opened, setOpened] = useState('');
  const [fundPresses, setFundPresses] = useState(0);
  return (
    <div>
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُصلَح ولا يُستعمل في مكان جديد.</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.fundTypes')}</span>
        <div className="mds-fund-card-list">
          <FundCard label={CASH} variant="cash" value="1,280" caption={<>{ar['fund.lastMovement'].text} <Money value={85} flow="in" /> · أمس</>} onPress={() => { setFundPresses((n) => n + 1); setOpened(CASH); }} />
          <FundCard label={BANK} variant="bank" value="12,450.125" caption={<>{ar['fund.lastMovement'].text} <span style={{ whiteSpace: 'nowrap' }}><Money value="18.500" flow="out" /> · اليوم</span></>} onPress={() => { setFundPresses((n) => n + 1); setOpened(BANK); }} />
          <FundCard label={WALLET} variant="wallet" value={0} caption={<>{ar['fund.lastMovement'].text} <Money value={23} flow="out" /></>} onPress={() => { setFundPresses((n) => n + 1); setOpened(WALLET); }} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['state.draft'].text}</span>
        <div className="mds-fund-card-list">
          <FundCard label={CASH} variant="cash" value="271.250" caption={<>{ar['fund.lastMovement'].text} <span style={{ whiteSpace: 'nowrap' }}><Money value="12.500" flow="in" /> · اليوم</span></>} draft onPress={() => { setFundPresses((n) => n + 1); setOpened(CASH); }} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.negativeBalance')}</span>
        <div className="mds-fund-card-list">
          <FundCard label={WALLET} variant="wallet" value={-3} caption={<>{ar['fund.lastMovement'].text} <Money value={3} flow="out" /></>} />
        </div>
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{t('state.opened')} {opened} ({fundPresses})</span></div>
    </div>
  );
}

function DebtCardGarden() {
  const [paid, setPaid] = useState(35);
  return (
    <div>
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُصلَح ولا يُستعمل في مكان جديد.</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['debt.forYou'].text}</span>
        <DebtCard
          label="سلمى الحوراني"
          value={80 - paid}
          debt="owed-to-you"
          caption="يستحق 30/11/2026"
          paid={paid}
          total={80}
          action={<Button variant="secondary" size="sm" onPress={() => setPaid((v) => (v >= 80 ? 35 : Math.min(v + 5, 80)))}>{ar['button.recordPayment'].text}</Button>}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['debt.againstYou'].text}</span>
        {/* القرار 85 §2.3: جهة الدين هي المعنى — الدائرة بجوار المبلغ
            (ممتلئة خضراء لك، مفرّغة بترولية عليك) والمبلغ بلونها. */}
        <DebtCard label="مؤسسة الخطيب للأقمشة" value="1,280" debt="you-owe" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['debt.overdue'].text}</span>
        <DebtCard label="أبو محمد (بقالة النور)" value="12.500" debt="owed-to-you" caption="يستحق 25/11/2026" tone="overdue" paid={0} total="12.500" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['debt.settled'].text}</span>
        <DebtCard label="رنا العبادي" value={0} debt="owed-to-you" tone="done" />
      </div>
      {/* A7 (`mark`†): mark=false hides the party's EntityMark — the
          name starts the head (the default keeps the mark exactly, C5's
          opt-out for the host). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOff')}</span>
        <DebtCard label="مؤسسة الخطيب للأقمشة" value="1,280" debt="you-owe" mark={false} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <DebtCard label="رنا العبادي" value={0} debt="owed-to-you" state="loading" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <DebtCard label="رنا العبادي" value={0} debt="owed-to-you" state="error" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.longest')}</span>
        <DebtCard label="مؤسسة الخطيب للشمع والفتائل والعطور والرصيف الأول بجوار المسجد الكبير" value="1,892,750.250" debt="you-owe" caption="يستحق 30/11/2026" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.missing')}</span>
        <DebtCard label="أبو محمد (بقالة النور)" value={null} debt="owed-to-you" caption="يستحق 25/11/2026" />
      </div>
    </div>
  );
}

function DebtSummaryGarden() {
  return (
    <div>
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُصلَح ولا يُستعمل في مكان جديد.</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <DebtSummary forYou={{ value: '57.500', counted: 'من زبونين' }} againstYou={{ value: '1,280', counted: 'من مورد واحد' }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.negativeBalance')}</span>
        <DebtSummary forYou={{ value: '12,450.125', counted: 'من موردين' }} againstYou={{ value: 0, counted: 'لا شيء' }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <DebtSummary forYou={{ value: 1, counted: 'x' }} againstYou={{ value: 2, counted: 'y' }} state="loading" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <DebtSummary forYou={{ value: 1, counted: 'x' }} againstYou={{ value: 2, counted: 'y' }} state="error" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <DebtSummary forYou={{ value: 0, counted: 'لا شيء' }} againstYou={{ value: 0, counted: 'لا شيء' }} state="empty" />
      </div>
    </div>
  );
}

function PaymentProgressGarden() {
  const [paid, setPaid] = useState(35);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <PaymentProgress value={paid} total={80} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <PaymentProgress value={0} total={80} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <PaymentProgress value={35} total={80} state="loading" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <PaymentProgress value={35} total={80} state="error" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['badge.done'].text}</span>
        <PaymentProgress value={80} total={80} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.hidden')}</span>
        <AmountVisibilityProvider hidden><PaymentProgress value={35} total={80} /></AmountVisibilityProvider>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['button.recordPayment'].text}</span>
        <button type="button" className="lab-key" onClick={() => setPaid((v) => (v >= 80 ? 35 : Math.min(v + 5, 80)))}>{ar['button.recordPayment'].text}</button>
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">المدفوع: {paid}</span></div>
    </div>
  );
}

function FinanceCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  const [paid, setPaid] = useState(35);
  /* The hero's embedded toggle rides a REAL local hidden state (the
     lab-live lesson: the compose screens sat under the app's master
     provider, so the hero's onChange moved garden state only — the
     label never flipped and the amounts never hid; both signatures
     stayed flat and the gate read the press inert). */
  const [heroHidden, setHeroHidden] = useState(false);
  // The compose's fund cards answer their press (the lab-live lesson:
  // an unwired card read inert — 327.250's bank card on webkit).
  const [fundOpened, setFundOpened] = useState('');
  return (
    <AmountVisibilityProvider hidden={heroHidden}>
    <div className="lab-compose-screen" data-ds-check="finance-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /><AskButton onPress={() => barPress('اسأل')} /></>}
      />
        <PressLog text={barLog} />
      <PageHeader label={t('nav.finance')} />
      {/* PeriodSwitcher (stage 4) غير موجود بعد — موضعه يُكمَّل بعد الدمج */}
      <HeroSurface
        label={t('metric.weekIn')}
        value="294.750"
        trailing={ar['money.unit'].text}
        debt={t('metric.sourceFrom', { counted: '7 حركات' })}
        onDismiss={() => setPaid(paid)}
        onChange={(visible) => { setPaid(visible ? 35 : 40); setHeroHidden(!visible); }}
      />
      <div role="status"><span className="lab-label">{heroHidden ? 'مبالغ البطل مخفية' : 'مبالغ البطل ظاهرة'}</span></div>
      {/* AmountVisibilityToggle inside the hero rides the lab master switch
          (23.22): the compose strip carries the real one. */}
      <Section label={t('title.needsYou')} caption={1}>
        <Surface>
          <MovementRow label="طباعة" caption={CASH} value={7} direction="out" draft />
        </Surface>
      </Section>
      <Section label={t('title.funds')} caption={3}>
        <div role="status" aria-live="polite"><span className="lab-label">{fundOpened ? fundOpened : '—'}</span></div>
        <div className="mds-fund-card-list">
          <FundCard label={CASH} variant="cash" value="271.250" caption={<>{ar['fund.lastMovement'].text} <span style={{ whiteSpace: 'nowrap' }}><Money value="12.500" flow="in" /> · اليوم</span></>} draft onPress={() => setFundOpened(CASH)} />
          <FundCard label={BANK} variant="bank" value="327.250" caption={<>{ar['fund.lastMovement'].text} <span style={{ whiteSpace: 'nowrap' }}><Money value="18.500" flow="out" /> · اليوم</span></>} onPress={() => setFundOpened(BANK)} />
          <FundCard label={WALLET} variant="wallet" value={-3} caption={<>{ar['fund.lastMovement'].text} <Money value={3} flow="out" /></>} onPress={() => setFundOpened(WALLET)} />
        </div>
      </Section>
      <Section label={t('title.movements')} caption={5}>
        <Surface>
          <MovementRow label="خالد الزعبي" caption={`${CASH} · تفصيل قميص`} value={40} direction="in" time="11:05 ص" />
          <TransferRow from={CASH} to={BANK} value={45} time="26/11" />
          <MovementRow label="مؤسسة الخطيب للأقمشة" caption={`${BANK} · خيوط وإبر`} value="18.500" direction="out" time="12:10 م" />
          <MovementRow label="خالد الزعبي" caption={`${CASH} · تعديل بنطال`} value="12.500" direction="in" time="9:40 ص" />
          <MovementRow label="عمر الزعبي" caption={`${CASH} · توصيل`} value={3} direction="out" time="5:30 م" />
        </Surface>
      </Section>
      <Section label={t('title.debts')}>
        <DebtSummary forYou={{ value: '57.500', counted: 'من زبونين' }} againstYou={{ value: '1,280', counted: 'من مورد واحد' }} />
        <div style={{ display: 'grid', gap: 12, marginTop: 12, maxWidth: '100%' }}>
          <DebtCard
            label="سلمى الحوراني"
            value={80 - paid}
            debt="owed-to-you"
            caption="يستحق 30/11/2026"
            paid={paid}
            total={80}
            action={<Button variant="secondary" size="sm" onPress={() => setPaid((v) => (v >= 80 ? 35 : Math.min(v + 5, 80)))}>{ar['button.recordPayment'].text}</Button>}
          />
          <DebtCard label="أبو محمد (بقالة النور)" value="12.500" debt="owed-to-you" caption="يستحق 25/11/2026" tone="overdue" paid={0} total="12.500" />
        </div>
      </Section>
      <TabBar>
        <TabBarTab label={t('nav.today')} icon={NavTodayIcon} onPress={() => undefined} />
        <TabBarTab label={t('nav.orders')} icon={NavOrdersIcon} onPress={() => undefined} />
        <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => undefined} />
        <TabBarTab label={t('nav.market')} icon={NavMarketIcon} onPress={() => undefined} />
      </TabBar>
    </div>
    </AmountVisibilityProvider>
  );
}


/* ── MoneyQuad (MICRO-R7 2/08-your-money): «فلوسك» — أربع قطع حول مربع
   النتيجة. عينات الحالات Q01–Q18 من المرجع ببياناته نفسها، وكل ضغطة
   حية تُسجَّل في سطر الحديقة (قانون المختبر: لا زر ميت). الإخفاء تحت
   مزوّد حقيقي (Q06). ── */
function MoneyQuadGarden() {
  const [done, setDone] = useState<string[]>([]);
  const fire = (label: string) => setDone((d) => [...d, label]);
  const quadOf = (
    label: string,
    cells: [MoneyQuadCell, MoneyQuadCell, MoneyQuadCell, MoneyQuadCell],
    center: { label: string; value: string | number | null; below?: boolean },
    opts: { loading?: boolean } = {},
  ) => (
    <div className="lab-row lab-row--full" data-ds-check="money-quad">
      <span className="lab-label">{label}</span>
      <MoneyQuad
        loading={opts.loading}
        items={cells}
        center={{ label: center.label, value: center.value, onPress: () => fire(`وسط: ${center.label}`) }}
        below={center.below}
      />
    </div>
  );
  const cash: MoneyQuadCell = { label: 'نقد', icon: <FundCashIcon size={20} />, value: '892.750', tone: 'plain', onPress: () => fire('نقد') };
  const account: MoneyQuadCell = { label: 'حساب', icon: <FundBankIcon size={20} />, value: '1,379.000', tone: 'plain', onPress: () => fire('حساب') };
  const forYou: MoneyQuadCell = { label: 'لك', icon: <HandArrowDownIcon size={20} />, value: '257.500', tone: 'in', onPress: () => fire('لك') };
  const against: MoneyQuadCell = { label: 'عليك', icon: <HandArrowUpIcon size={20} />, value: '1,472.000', tone: 'out', onPress: () => fire('عليك') };
  return (
    <div>
      {quadOf('يبقى لك — الأربع معروفة (Q01)', [cash, account, forYou, against], { label: 'يبقى لك', value: '1,057.250' })}
      {quadOf('ينقصك — رصيد سالب (Q02)', [cash, account, forYou, against], { label: 'ينقصك', value: '414.500', below: true })}
      {quadOf('سبع خانات — المربع يبقى مربعاً (Q03)', [
        { ...cash, value: '1,892,750.250' },
        { ...account, value: '2,379,000.000' },
        { ...forYou, value: '1,257,500.500' },
        { ...against, value: '4,472,000.000' },
      ], { label: 'يبقى لك', value: '1,057,250' })}
      {/* البند 37 (Q08): صندوق تحت الصفر — بيانات الحالة نفسها من
          المرجع: نقد −120.500 حمراء بلا إشارة زائدة، والوسط موجب
          «يبقى لك» (44.000 = −120.500 + 1,379.000 + 257.500 −
          1,472.000). */}
      {quadOf('صندوق تحت الصفر — القطعة الحمراء (Q08)', [
        { ...cash, value: '-120.500' },
        account,
        forYou,
        against,
      ], { label: 'يبقى لك', value: '44.000' })}
      {quadOf('الحساب غير معروف — «—» لا صفر (Q07)', [
        cash,
        { ...account, value: null },
        forYou,
        against,
      ], { label: 'يبقى لك', value: null })}
      {quadOf('مشروع جديد — كلها صفر (Q09)', [
        { ...cash, value: '0.000' },
        { ...account, value: '0.000' },
        { ...forYou, value: '0.000' },
        { ...against, value: '0.000' },
      ], { label: 'يبقى لك', value: '0.000' })}
      {quadOf('الحساب لم يُضف — الخانة المتقطعة (Q10)', [
        cash,
        { label: 'أضف الحساب', icon: <FundBankIcon size={20} />, value: null, tone: 'add' as const, onPress: () => fire('أضف الحساب') },
        { ...forYou, value: '0.000' },
        { ...against, value: '0.000' },
      ], { label: 'يبقى لك', value: '892.750' })}
      {/* Q06: الإخفاء من Money نفسه — عينة تحت مزوّد حقيقي فتُرى «••••». */}
      <AmountVisibilityProvider hidden>
        {quadOf('المبالغ مخفية — القناع في القطع (Q06)', [cash, account, forYou, against], { label: 'يبقى أو ينقص', value: null })}
      </AmountVisibilityProvider>
      {quadOf('تحميل — الأماكن بلا ألوان معنى (Q11)', [
        { ...cash, value: null },
        { ...account, value: null },
        { ...forYou, value: null },
        { ...against, value: null },
      ], { label: 'يبقى لك', value: null }, { loading: true })}
      <div className="lab-row lab-row--full">
        <span className="lab-label">المضغوط: {done.length ? done.join(' ، ') : '—'}</span>
      </div>
    </div>
  );
}

export const financeSections: DomainSection[] = [
  { id: 'money-quad', name: 'فلوسك (MICRO-R7)', content: <MoneyQuadGarden /> },
  { id: 'movement-row', name: t('lab.h.movementRow'), content: <MovementRowGarden /> },
  { id: 'transfer-row', name: t('lab.h.transferRow'), content: <TransferRowGarden /> },
  { id: 'fund-card', name: t('lab.h.fundCard'), content: <FundCardGarden /> },
  { id: 'debt-card', name: t('lab.h.debtCard'), content: <DebtCardGarden /> },
  { id: 'debt-summary', name: t('lab.h.debtSummary'), content: <DebtSummaryGarden /> },
  { id: 'payment-progress', name: t('lab.h.paymentProgress'), content: <PaymentProgressGarden /> },
  { id: 'finance-compose', name: t('lab.h.financeCompose'), content: <FinanceCompose /> },
];
