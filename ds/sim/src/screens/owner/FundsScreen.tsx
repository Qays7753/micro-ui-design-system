/**
 * FundsScreen — الصناديق (MICRO-FUNDS-1.0 — القرار 89، خلف
 * MONEY_NEXT_READY): «معك الآن» والمجموع، وبطاقتا الكاش والحساب بشكل
 * بطاقات «فلوسك» نفسه (F01)، ومكان الحساب محفوظ دائماً — رصيده مع
 * الصندوقين، وبعد الدمج إطار متقطع «افصل الحساب» (F05/F06 — Tile
 * empty)، والأفعال في بطاقة: «حوّل بينهما» و«راجع فلوسك» و«ادمج
 * الصندوقين» آخرها، وبعد الدمج «راجع فلوسك» وحده.
 *
 * الدمج والفصل تحويلان حقيقيان (P-38/P-40): الدمج يحوّل رصيد الحساب
 * كله إلى الكاش فيصير المجموع فيه، والفصل يسأل «كم في الحساب الآن؟»
 * فيرجع بالمبلغ الذي تكتبه — حركات الحساب القديمة تبقى باسمه، ومجموع
 * فلوسك لا يتغير، والربح لا يمسّه شيء (التحويل لا يدخل الربح).
 * تُفتح من «في صندوقين» في بطاقة «رصيدك».
 */
import {
  Checkbox,
  ConfirmSheet,
  FundBankIcon,
  FundCashIcon,
  FundsMergeIcon,
  FundsReviewIcon,
  PlusIcon,
  Money,
  ObjectRow,
  Surface,
  Tile,
  TransferIcon,
  MoneyBetweenIcon,
  Button,
  AmountField,
  Sheet,
  BackIcon, t } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { SimEdgeBack } from '../../motion/edgeBack';
import { ContextBarShell } from '../parts';
import { FUNDS, fundBalance, totalBalance } from '../../data';
import { fundOpeningKnown } from '../../state/projectStage';
import { filsToMoneyString, moneyBandOf } from '../../format';
import { moneyText } from '../parts';

/** مدخل الصفحة من بطاقة «رصيدك» (خلف المفتاح). */
export function FundsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const merged = state.fundsMerged === true;
  /* F02/F03: الحساب لم يُضَف بعد — مكانه إطار «أضف الحساب».
   *  F07: أُضيف بلا رصيد معلوم — بطاقته والمجموع «غير معروف». */
  const accountMissing = state.fundsAccountMissing === true;
  const accountUnknown = state.fundsAccountUnknown === true && !merged && !accountMissing;
  const [mergeAsk, setMergeAsk] = useState(false);
  const [splitAsk, setSplitAsk] = useState(false);
  const [addAsk, setAddAsk] = useState(false);

  const balances = useMemo(
    () => FUNDS.map((f) => fundBalance(state.movements, f.id)),
    [state.movements],
  );
  const total = totalBalance(state.movements);
  const band = moneyBandOf(balances);
  /* المصدر الواحد (fundOpeningKnown): الصندوق غير المعروف رصيده «—»
   * والمجموع «غير معروف» — لا رقم من الحركات وحدها. */
  const known = FUNDS.map((f) => fundOpeningKnown(state, f.id));
  const totalKnown = known.every(Boolean);

  return (
    <SimEdgeBack>
      <div className="sim-screen" data-sim-screen-body="funds">
        <ContextBarShell backTo="المالية" title="الصناديق" />
        <div className="sim-screen__body">
          {/* F01: «معك الآن» والمجموع 30 — وF07: «غير معروف» بلا أرقام */}
          <div className="sim-funds-total">
            <small>{t('balance.withYouNow')}</small>
            {accountUnknown || !totalKnown ? (
              <span className="sim-funds-unknown">غير معروف</span>
            ) : (
              <Money size="lg" value={filsToMoneyString(total)} />
            )}
          </div>
          <div className="mds-tile-grid">
            {/* الكاش يميناً — ضغطها يفتح حركاتها (ورقة الصندوق) */}
            <Tile
              align="center"
              corner="none"
              amountBand={band}
              label="الكاش"
              leading={<FundCashIcon />}
              value={
                <Money
                  size="inherit"
                  fils="small"
                  value={merged ? (totalKnown ? filsToMoneyString(total) : null) : known[0] ? filsToMoneyString(balances[0]!) : null}
                />
              }
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'object:cash' })}
            />
            {accountMissing ? (
              /* F02: الحساب لم يُضَف — إطار متقطع «أضف الحساب» في مكانه */
              <Tile
                align="center"
                corner="none"
                empty
                label="أضف الحساب"
                leading={<PlusIcon size={28} />}
                trailing="بنك أو محفظة"
                onPress={() => setAddAsk(true)}
              />
            ) : merged ? (
              /* F05: بعد الدمج — إطار متقطع «افصل الحساب» في مكانها */
              <Tile
                align="center"
                corner="none"
                empty
                label="افصل الحساب"
                leading={<MoneyBetweenIcon size={28} />}
                trailing="يرجع صندوقين كما كان"
                onPress={() => setSplitAsk(true)}
              />
            ) : (
              <Tile
                align="center"
                corner="none"
                amountBand={band}
                label="الحساب"
                leading={<FundBankIcon />}
                /* F07: «غير معروف» بلا أرقام، وسطره «اكتب رصيدك» يفتح
                    ورقة كتابة الرصيد */
                value={
                  accountUnknown ? (
                    <span className="sim-funds-unknown sim-funds-unknown--tile">غير معروف</span>
                  ) : (
                    <Money size="inherit" fils="small" value={known[1] ? filsToMoneyString(balances[1]!) : null} />
                  )
                }
                trailing={accountUnknown ? 'اكتب رصيدك' : undefined}
                onPress={() =>
                  accountUnknown
                    ? setAddAsk(true)
                    : dispatch({ type: 'ui/openSheet', id: 'object:account' })
                }
              />
            )}
          </div>
          {/* الأفعال في بطاقة (F01) — «ادمج الصندوقين» آخرها، وبعد الدمج
              «راجع فلوسك» وحده (F06). */}
          <Surface density="list" className="sim-funds-actions">
            {/* F01 (.rw في النموذج): أيقونة 22 في البداية والسهم في
                النهاية — ميزان «راجع فلوسك» وسهمُو «ادمج الصندوقين»
                رسما النموذج نفسه (FundsReviewIcon/FundsMergeIcon). */}
            {accountMissing ? (
              /* F02: «راجع فلوسك» وحدها — لا تحويل ولا دمج بصندوق واحد */
              <ObjectRow
                label={t('op.reconcile')}
                caption="عدّ ما معك وقارنه"
                leading={<FundsReviewIcon size={22} />}
                trailing={<BackIcon size={16} />}
                onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
              />
            ) : accountUnknown ? (
              /* F07: الأفعال الثلاثة — «ادمج الصندوقين» تحته «راجع فلوسك
                  أولاً» وضغطه يفتح المراجعة (§6). */
              <>
                <ObjectRow
                  label="حوّل بينهما"
                  leading={<TransferIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: 'movement:transfer' })}
                />
                <ObjectRow
                  label={t('op.reconcile')}
                  caption="عدّ ما معك وقارنه"
                  leading={<FundsReviewIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
                />
                <ObjectRow
                  label="ادمج الصندوقين"
                  caption="مطابقة الرصيد أولاً"
                  leading={<FundsMergeIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
                />
              </>
            ) : !merged ? (
              <>
                <ObjectRow
                  label="حوّل بينهما"
                  leading={<TransferIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: 'movement:transfer' })}
                />
                <ObjectRow
                  label={t('op.reconcile')}
                  caption="عدّ ما معك وقارنه"
                  leading={<FundsReviewIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
                />
                <ObjectRow
                  label="ادمج الصندوقين"
                  caption="يصير كله في الكاش"
                  leading={<FundsMergeIcon size={22} />}
                  trailing={<BackIcon size={16} />}
                  onPress={() => setMergeAsk(true)}
                />
              </>
            ) : (
              <ObjectRow
                label={t('op.reconcile')}
                caption="عدّ ما معك وقارنه"
                leading={<FundsReviewIcon size={22} />}
                trailing={<BackIcon size={16} />}
                onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
              />
            )}
          </Surface>
        </div>
        {mergeAsk ? (
          <MergeConfirmSheet
            cash={balances[0]!}
            account={balances[1]!}
            onDismiss={() => setMergeAsk(false)}
          />
        ) : null}
        {splitAsk ? <SplitSheet total={total} onDismiss={() => setSplitAsk(false)} /> : null}
        {addAsk ? (
          <AddAccountSheet
            writeOnly={accountUnknown}
            onDismiss={() => setAddAsk(false)}
          />
        ) : null}
      </div>
    </SimEdgeBack>
  );
}

/** F04: «تدمج الصندوقين؟» — الصندوقان ثم السهم ثم الكاش بالمجموع. */
function MergeConfirmSheet({ cash, account, onDismiss }: { cash: number; account: number; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const total = cash + account;
  return (
    /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): يؤكد —
       variant="choice". */
    <Sheet label="تدمج الصندوقين؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-funds-merge">
        <MergeBox label="الكاش" amount={cash} icon={<FundCashIcon />} />
        <b>+</b>
        <MergeBox label="الحساب" amount={account} icon={<FundBankIcon />} />
      </div>
      {/* السهم من ملف النموذج نفسه (F04 .dn) — رسم لا حرف */}
      <div className="sim-funds-merge-down" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 256 256" fill="var(--mds-color-text-secondary)">
          <path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z" />
        </svg>
      </div>
      <div className="sim-funds-merge sim-funds-merge--one">
        <MergeBox label="الكاش" amount={total} icon={<FundCashIcon />} />
      </div>
      <p className="sim-funds-hint">مجموع فلوسك لا يتغير. تفصلهما متى شئت.</p>
      <div className="sim-sheet__actions">
        <Button variant="secondary" onPress={onDismiss}>رجوع</Button>
        <Button variant="primary" onPress={() => { dispatch({ type: 'funds/merge' }); onDismiss(); }}>
          ادمجهما
        </Button>
      </div>
    </Sheet>
  );
}
    
    function MergeBox({ label, amount, icon }: { label: string; amount: number; icon: React.ReactNode }) {
    return (
    <div className="sim-funds-box">
    {icon}
    <small>{label}</small>
    <Money value={filsToMoneyString(amount)} />
    </div>
    );
    }
    
    /** F06: «كم في الحساب الآن؟» — مربعان يتبدلان مع الكتابة، وصفر مقبول،
    *  وأكثر مما معك خطأ والزر معطل والمربعان على آخر رقم صحيح. */
function SplitSheet({ total, onDismiss }: { total: number; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [raw, setRaw] = useState('');
  const [lastGood, setLastGood] = useState<number | null>(null);
  /* 12-sheet-or-page (البند 10): ✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  const fils = Math.round(Number.parseFloat(raw) * 1000);
  const valid = Number.isFinite(fils) && fils >= 0 && raw.trim() !== '';
  const tooMuch = valid && fils > total;
  if (valid && !tooMuch && fils !== lastGood) setLastGood(fils);
  /* المربعان يبقيان على آخر رقم صحيح (F06) */
  const shown = lastGood;

  return (
    /* 12-sheet-or-page (البند 10): من يكتب — شاشة كتابة كاملة و✕ فوق
       كتابة غير محفوظة يسأل أولاً. */
    <Sheet label="كم في الحساب الآن؟" size="full" onDismiss={() => (raw.trim() !== '' ? setExitAsk(true) : onDismiss())}>
      <AmountField
        label="المبلغ في الحساب"
        value={raw}
        onChange={setRaw}
        /* F06: «صفر مقبول» — الحساب يرجع فارغاً (تتحقق hasAttr
           الإعاقة من tooMuch وحده). */
        allowZero
        state={raw.trim() !== '' && !valid ? 'error' : 'idle'}
        caption={tooMuch ? `أكثر مما معك. اكتب حتى ${moneyText(total)} د.` : undefined}
      />
      <div className="sim-sheet__gap" />
      <div className="sim-funds-split">
        <SplitBox label="يبقى في الكاش" amount={shown === null ? null : total - shown} icon={<FundCashIcon />} />
        <SplitBox label="في الحساب" amount={shown} icon={<FundBankIcon />} />
      </div>
      <div className="sim-sheet__gap" />
      <Button
        variant="primary"
        disabled={!valid || tooMuch}
        onPress={() => {
          dispatch({ type: 'funds/split', amount: fils });
          onDismiss();
        }}
      >
        افصل الحساب
      </Button>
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

function SplitBox({ label, amount, icon }: { label: string; amount: number | null; icon: React.ReactNode }) {
  return (
    <div className="sim-funds-box">
      {icon}
      <small>{label}</small>
      {amount !== null ? <Money value={filsToMoneyString(amount)} /> : null}
    </div>
  );
}

/** F03: «أضف الحساب» — كم فيه الآن؟ أو «لا أعرف الآن، أكتبه لاحقاً»،
 *  والزر يعمل بأيهما (§3). وفي وضع كتابة الرصيد (F07 «اكتب رصيدك») حقل
 *  المبلغ وحده بلا خيار «لا أعرف». */
/** ورقة إضافة الحساب/كتابة رصيده — يستعملها قسم «الصناديق» و«فلوسك»
 *  في المالية (MICRO-R7 2/08 §4: خانة الحساب غير المعروف تفتحها). */
export function AddAccountSheet({ writeOnly, onDismiss }: { writeOnly: boolean; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [amount, setAmount] = useState('');
  const [unknown, setUnknown] = useState(false);
  /* 12-sheet-or-page (البند 10): ✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  const fils = Math.round(Number.parseFloat(amount) * 1000);
  const valid = Number.isFinite(fils) && fils > 0;

  return (
    /* 12-sheet-or-page (البند 10): من يكتب — شاشة كتابة كاملة و✕ فوق
       كتابة غير محفوظة يسأل أولاً. */
    <Sheet label={writeOnly ? 'اكتب رصيد الحساب' : 'أضف الحساب'} size="full" onDismiss={() => ((amount.trim() !== '' || unknown) ? setExitAsk(true) : onDismiss())}>
      {!writeOnly ? (
        <p className="sim-funds-add-hint">للفلوس التي في البنك أو في محفظة إلكترونية.</p>
      ) : null}
      <AmountField
        label="كم فيه الآن؟"
        value={amount}
        onChange={setAmount}
        state={amount.trim() !== '' && !valid ? 'error' : 'idle'}
      />
      {!writeOnly ? (
        <label className="sim-funds-add-unknown">
          <Checkbox
            label="لا أعرف الآن، أكتبه لاحقاً"
            selected={unknown}
            onChange={(next) => setUnknown(Boolean(next))}
          />
        </label>
      ) : null}
      <div className="sim-install-act--white">
        <Button
          variant="primary"
          disabled={!writeOnly && !unknown && !valid}
          onPress={() => {
            if (writeOnly) {
              if (valid) dispatch({ type: 'funds/writeAccountBalance', amount: fils });
            } else if (unknown) {
              dispatch({ type: 'funds/addAccount', amount: null });
            } else if (valid) {
              dispatch({ type: 'funds/addAccount', amount: fils });
            }
            onDismiss();
          }}
        >
          {writeOnly ? 'احفظ الرصيد' : 'أضف الحساب'}
        </Button>
      </div>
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
