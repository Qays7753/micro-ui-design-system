/**
 * ReconSheet.tsx — تدفق المطابقة P-50 إلى P-53 (concept §7 و§13.10-أ/ج،
 * وspec §7.1/§7.3، والشكل في MANAGE-COMPONENTS-SPECS-1.0 §4.9):
 *
 * - P-50 الأرصدة: لكل صندوق فعّال صف (النقد أولًا) — المسجَّل في Well،
 *   وRadio «مطابق»/«غير مطابق» بحقل الموجود، والصندوق غير المعروف بلا
 *   Radio وحقل الموجود إجباري (صفر مقبول). «لاحقاً» أعلى الصفحة يخرج بلا
 *   حفظ (§7.2: الإجابات المحفوظة تبقى، والمطابقة نفسها لا تُحفظ).
 * - P-51 اقتراح التحويل: فرقان متعاكسان → «هل حوّلت {amount} من {from}
 *   إلى {to}؟» — تأكيد يسجّل Q14 ويعيد حساب الفروق.
 * - P-52 أسئلة الفرق: رأس لاصق باسم الصندوق والفرق، وصفوف الأسئلة حسب
 *   إشارة الفرق، وسطر التذكير بلا زر، وزر «إنهاء» دائمًا. الأسئلة تفتح
 *   نماذج P-63/P-64/P-65 بوضع المطابقة، و«هل بعت شيئاً لم تسجّله؟»
 *   نموذج مصغّر (وصف ومبلغ) حتى يصل P-60 من الوكيل الثاني. كل إجابة
 *   حركة حقيقية بتاريخ المطابقة على الصندوق صاحب الفرق، والفرق يُعاد
 *   حسابه من الحركات بعد كل إغلاق (الإشارة المنقلبة تقلب مجموعة
 *   الأسئلة، والصفر ينقل للصندوق التالي أو للنتيجة).
 * - P-53 النتيجة: «اكتملت المطابقة» وسطر الفرق غير المفسَّر لكل صندوق
 *   بقي فيه فرق (Q19 — يصحح الرصيد ولا يدخل الربح).
 */
import { useState } from 'react';
/* إصلاح ميكانيكي من الوكيل الأول (22/12/2026): سطرا InlineBanner
   وNameField بقيا مستوردين بلا استعمال من رفعة 3bdfd4c0 فكسرا
   typecheck ‏ds/sim على main لكل الوكلاء — حُذفا وحدهما وبلا أي مس
   آخر بملف الوكيل الثالث. */
import {
  ActionBar,
  AmountField,
  Button,
  ConfirmSheet,
  KeyValueList,
  ObjectRow,
  Radio,
  Sheet,
  Surface,
  Well, t } from '@micro/ds';
import { FUNDS, SIM_TODAY, fundBalance } from '../../data';
import type { FundId, Movement } from '../../data/types';
import { moneyNode, moneyText, projectView } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { computeDiffs, questionsFor, transferProposal, unknownOpening, unexplainedMovement } from '../../state/recon';
import { fundOpeningKnown } from '../../state/projectStage';
import type { ReconQuestionKind } from '../../state/recon';

/** نصوص الأسئلة (spec §10.4 حرفيًا). */
const QUESTION_TEXT: Record<ReconQuestionKind, string> = {
  expense: 'هل دفعت مصروفاً لم تسجّله؟',
  withdraw: 'هل سحبت مبلغاً لنفسك؟',
  pay: 'هل سددت التزاماً؟',
  lend: 'هل أعطيت سلفة لأحد؟',
  collect: 'هل حصّلت مبلغاً من أحد؟',
  sale: 'هل بعت شيئاً لم تسجّله؟',
  deposit: 'هل أودعت من مالك الشخصي؟',
  borrow: 'هل استدنت مبلغاً من أحد؟',
};

/** سؤال → معرّف ورقة النموذج بوضع المطابقة (|Δ| يُحقن لحظة الفتح). */
function questionSheet(kind: ReconQuestionKind, fund: FundId, amount: number): string {
  switch (kind) {
    case 'expense':
      // lock = full: الدفع مقفول «مدفوع بالكامل» من صندوق الفرق (G-21).
      return `form:expense:recon:full:${fund}:${amount}`;
    case 'withdraw':
      return `form:owner:recon:withdraw-personal:${fund}:${amount}`;
    case 'lend':
      return `form:owner:recon:withdraw-loan:${fund}:${amount}`;
    case 'deposit':
      return `form:owner:recon:deposit-personal:${fund}:${amount}`;
    case 'borrow':
      return `form:owner:recon:deposit-borrowed:${fund}:${amount}`;
    case 'pay':
      return `form:collect:recon:pay:${fund}:${amount}`;
    case 'collect':
      return `form:collect:recon:collect:${fund}:${amount}`;
    case 'sale':
      return `recon:sale:${fund}:${amount}`;
  }
}

/** جملة §7.3 للصناديق غير المعروفة — نصها القائم بصيغته (الكاش وحده
 *  = كما كان حرفياً)، وأكثر من صندوق تُعطف أسماؤها بالواو. تقرأه ورقة
 *  المطابقة وتذكير «مشروعي الآن» من مصدر واحد. */
export function unknownOpeningLine(funds: readonly FundId[]): string {
  const names = funds.map((id) => FUNDS.find((f) => f.id === id)?.name ?? '');
  // أسماء الصناديق المعتمدة بلا أل (نقد، حساب) — في الجملة تُعرَّف.
  const defined = names.map((n) => (/^ال/.test(n) ? n : `ال${n}`));
  return `رصيد ${defined.join(' و')} المسجَّل غير معروف حتى المطابقة. أدخل الموجود في الصناديق.`;
}

/** نص الحقل ← فلس (بلا إدخال = NaN → يعالجه المستدعي). */
function fieldToFils(text: string): number {
  const n = Number.parseFloat(text);
  return Number.isFinite(n) ? Math.round(n * 1000) : Number.NaN;
}

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function ReconSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const session = state.ui.recon;
  // الجزء 1 («راجع فلوسك»): نطاق المشروع الحالي وحده — «نفس النطاق
  // للديون والحركات والصناديق»: الريف مشروع تبديل بنقده وحده وبلا
  // ديون (projectView)، والياسمين بصناديقه الثلاثة وحركاته وديونه.
  const view = projectView(state);
  const funds = (state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS).map((f) => f.id);
  /* §7.3 — معرفة رصيد كل صندوق من المصدر الواحد (fundOpeningKnown): مفتاح
   * اللوحة «افتتاحي غير معروف (الكاش)» أو مشروع جديد لم يُكتب رصيده.
   * الصندوق غير المعروف أول القائمة (الكاش أولاً) هو الذي تحسبه أول
   * مطابقة تُتم فيصير معروفاً؛ وما بعده ينتظر دورته (لا يُسأل عنه الآن
   * ولا يُدخل رقمه في الفروق). قراءة المفتاح وحده كانت تُرقّم رصيد
   * المشروع الجديد في هذه الورقة. */
  const isUnknown = (fund: FundId) => !fundOpeningKnown(state, fund);
  const unknownFund: FundId | null = funds.find((f) => isUnknown(f)) ?? null;
  const asked = funds.filter((fund) => !isUnknown(fund) || fund === unknownFund);
  const anyUnknown = funds.some((fund) => isUnknown(fund));
  // P-50 المحلية: اختيار كل صندوق (مطابق/غير مطابق) وقيمة الموجود.
  const [choice, setChoice] = useState<Record<string, 'match' | 'mismatch' | undefined>>({});
  const [counted, setCounted] = useState<Record<string, string>>({});
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): P-50 يكتب
   *  الموجود في الصناديق — شاشة كتابة كاملة و✕ فوق كتابة غير محفوظة
   *  يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  const wroteAny =
    Object.values(counted).some((v) => v.trim() !== '') ||
    Object.values(choice).some((v) => v !== undefined);
  const askLeave = () => (wroteAny ? setExitAsk(true) : leave());

  /** الفروق الحيّة — المسجَّل من الحركات كل عرض (كل إجابة حركة تغيّره). */
  const liveCountings = asked.map((fund) => ({
    fund,
    counted: session
      ? (session.countings.find((c) => c.fund === fund)?.counted ?? null)
      : choice[fund] === 'mismatch' || fund === unknownFund
        ? fieldToFils(counted[fund] ?? '')
        : null,
  }));
  const diffs = computeDiffs(view.movements, liveCountings);
  const proposal = transferProposal(diffs);
  const hasOpenPayables = view.debts.some((d) => d.side === 'againstYou' && !d.settled && d.remaining > 0);

  /** الخروج (لاحقاً/الحافة): الجولة لا تُحفظ، والإجابات المحفوظة تبقى (§7.2). */
  const leave = () => {
    if (session) dispatch({ type: 'recon/end' });
    onDismiss();
  };

  /** P-50 «التالي» — كل الفروق صفر ← P-53، وفرقان متعاكسان ← P-51، وإلا P-52. */
  const startSession = () => {
    const countings = asked.map((fund) => ({
      fund,
      counted: choice[fund] === 'mismatch' || fund === unknownFund ? fieldToFils(counted[fund] ?? '') || 0 : null,
    }));
    dispatch({ type: 'recon/start', countings });
    // الافتتاحي غير المعروف (§7.3): يُحسب عند «التالي» — ≥ 0: Q1 فورًا
    // (بتاريخ إنشاء الصندوق) ويصير الصندوق معروفًا؛ < 0: الفرق السالب
    // لأسئلة «أقل» ثم Q19 عند «إنهاء».
    let movementsAfter = view.movements;
    if (unknownFund) {
      const c = countings.find((x) => x.fund === unknownFund);
      if (c && c.counted !== null) {
        const r = unknownOpening(view.movements, unknownFund, c.counted, SIM_TODAY, nowTime());
        if (r.opening) {
          dispatch({ type: 'recon/apply', opening: r.opening, unexplained: [], knownFund: unknownFund });
          movementsAfter = [...view.movements, { ...r.opening, id: 'ق' } as Movement];
        } else if (r.remainingNegative === 0) {
          dispatch({ type: 'recon/apply', opening: null, unexplained: [], knownFund: unknownFund });
        } else {
          dispatch({ type: 'recon/step', patch: { unknownRemaining: r.remainingNegative } });
        }
      }
    }
    const diffsAfter = computeDiffs(movementsAfter, countings);
    const anyDiff = diffsAfter.some((d) => d.diff !== 0);
    const p = transferProposal(diffsAfter);
    dispatch({ type: 'recon/step', patch: { step: anyDiff ? (p ? 51 : 52) : 53, resultLines: [] } });
  };

  // ── P-53 — النتيجة (§4.9-4). ────────────────────────────────────────
  if (session?.step === 53) {
    const lines = session.resultLines ?? [];
    return (
      <ConfirmSheet
        label={t('op.reconcile')}
        caption={lines.length > 0 ? `الرصيد مطابق. ${lines.join(' ')}` : 'الرصيد مطابق'}
        value="حسناً"
        destructive={false}
        onPress={() => {
          dispatch({ type: 'recon/end' });
          onDismiss();
        }}
        onDismiss={() => {
          dispatch({ type: 'recon/end' });
          onDismiss();
        }}
      />
    );
  }

  // ── P-51 — اقتراح التحويل (فرقان متعاكسان). ────────────────────────
  if (session && session.step === 51 && proposal) {
    return (
      <Sheet label="مطابقة الرصيد" variant="choice" onDismiss={leave}>
        <div className="sim-sheet__body">
          <p>
            هل حوّلت {moneyNode(proposal.amount)} من {FUNDS.find((f) => f.id === proposal.from)!.name} إلى{' '}
            {FUNDS.find((f) => f.id === proposal.to)!.name}؟
          </p>
          <ActionBar
            label="تأكيد"
            onPress={() => {
              dispatch({
                type: 'form/transfer',
                input: { from: proposal.from, to: proposal.to, amount: proposal.amount, date: SIM_TODAY, note: 'اقتراح مطابقة' },
              });
              dispatch({ type: 'recon/step', patch: { step: 52, proposal: null } });
            }}
            caption="لا"
            onRetry={() => dispatch({ type: 'recon/step', patch: { step: 52, proposal: null } })}
          />
        </div>
      </Sheet>
    );
  }

  // ── P-52 — أسئلة الفرق (صندوق صندوق، النقد أولًا). ─────────────────
  if (session && session.step === 52) {
    const withDiff = diffs.filter((d) => d.diff !== 0);
    const current = withDiff[0];
    if (!current) {
      // انتهت الفروق كلها قبل «إنهاء»: النتيجة مباشرة.
      return (
        <ConfirmSheet
          label={t('op.reconcile')}
          caption={t('d.recon_done')}
          value="حسناً"
          destructive={false}
          onPress={() => {
            dispatch({ type: 'recon/end' });
            onDismiss();
          }}
          onDismiss={() => {
            dispatch({ type: 'recon/end' });
            onDismiss();
          }}
        />
      );
    }
    const questions = questionsFor(current.diff, hasOpenPayables);
    const absDiff = Math.abs(current.diff);
    return (
      <Sheet label="مطابقة الرصيد" variant="choice" onDismiss={leave}>
        <div className="sim-sheet__body sim-recon-questions">
          {/* رأس الفرق اللاصق (§4.9-2): يتبدل المبلغ بعد كل سؤال (ح17). */}
          <Surface className="sim-recon-diff-head">
            <p className="sim-recon-diff-fund">{FUNDS.find((f) => f.id === current.fund)!.name}</p>
            <p className="sim-recon-diff-line">
              {current.diff < 0 ? `يوجد نقص ${moneyText(absDiff)}` : `توجد زيادة ${moneyText(absDiff)}`}
            </p>
          </Surface>
          {/* قائمة الأسئلة: صفوف ObjectRow plain بلا علامة ولا سهم —
              المسافة عن الرأس من صنف الشاشة (تركيب) لا من صنف المكتبة. */}
          <Surface className="sim-recon-list">
            {questions.map((q) => (
              <ObjectRow
                key={q}
                label={QUESTION_TEXT[q]}
                onPress={() => dispatch({ type: 'ui/openSheet', id: questionSheet(q, current.fund, absDiff) })}
              />
            ))}
          </Surface>
          {/* سطر التذكير — مش سؤال ولا زر (r.all_places). */}
          <p className="sim-form-help">{t('r.all_places')}</p>
          {/* إنهاء: Q19 لكل صندوق بفرقه المتبقي ← P-53. */}
          <ActionBar
            label="إنهاء"
            onPress={() => {
              const lines: string[] = [];
              const unexplained = withDiff
                .map((d) => {
                  const m = unexplainedMovement(d.fund, d.diff, SIM_TODAY, nowTime());
                  if (m) {
                    lines.push(
                      d.diff < 0
                        ? `يوجد نقص ${moneyText(Math.abs(d.diff))} غير مفسَّر.`
                        : `توجد زيادة ${moneyText(d.diff)} غير مفسَّرة.`,
                    );
                  }
                  return m;
                })
                .filter((m): m is NonNullable<typeof m> => m !== null);
              dispatch({
                type: 'recon/apply',
                opening: null,
                unexplained,
                ...(unknownFund ? { knownFund: unknownFund } : {}),
              });
              dispatch({ type: 'recon/step', patch: { step: 53, resultLines: lines } });
            }}
          />
        </div>
      </Sheet>
    );
  }

  // ── P-50 — الأرصدة (الخطوة 1). ─────────────────────────────────────
  const knownFunds = funds.filter((fund) => !isUnknown(fund));
  const total = knownFunds.reduce((s, f) => s + fundBalance(view.movements, f), 0);
  const breakdown = knownFunds
    .map((f) => `${FUNDS.find((x) => x.id === f)!.name} ${moneyText(fundBalance(view.movements, f))}`)
    .join(' + ');
  const unknownLine = unknownOpeningLine(funds.filter(isUnknown));
  const allAnswered = asked.every((fund) => {
    if (isUnknown(fund)) {
      const v = fieldToFils(counted[fund] ?? '');
      return Number.isFinite(v) && v >= 0;
    }
    if (choice[fund] === 'mismatch') {
      const v = fieldToFils(counted[fund] ?? '');
      return Number.isFinite(v) && v >= 0;
    }
    return choice[fund] === 'match';
  });
  return (
    <Sheet label="مطابقة الرصيد" size="full" onDismiss={askLeave}>
      <div className="sim-sheet__body">
        {/* لاحقًا (d.recon_later): خروج بلا حفظ — أعلى الصفحة دائمًا. */}
        <Button variant="text" onPress={leave}>
          لاحقاً
        </Button>
        {anyUnknown ? (
          <p>{unknownLine}</p>
        ) : (
          <p>
            رصيدك المسجَّل {moneyText(total)} ({breakdown}). هل يطابق الموجود فعلاً؟
          </p>
        )}
        {asked.map((fund) => {
          const name = FUNDS.find((f) => f.id === fund)!.name;
          const recorded = fundBalance(view.movements, fund);
          return (
            <Surface key={fund}>
              <p>{name}</p>
              <Well>
                <KeyValueList items={[{ label: 'المسجَّل', value: isUnknown(fund) ? 'غير معروف' : moneyText(recorded) }]} />
              </Well>
              {isUnknown(fund) ? (
                <AmountField
                  label="الموجود"
                  value={counted[fund] ?? ''}
                  onChange={(v) => setCounted((c) => ({ ...c, [fund]: v }))}
                  allowZero
                />
              ) : (
                <Radio
                  label={t('op.reconcile')}
                  items={[
                    { value: 'match', label: 'مطابق' },
                    {
                      value: 'mismatch',
                      label: 'غير مطابق',
                      reveal: (
                        <AmountField
                          label="الموجود"
                          value={counted[fund] ?? ''}
                          onChange={(v) => setCounted((c) => ({ ...c, [fund]: v }))}
                          allowZero
                        />
                      ),
                    },
                  ]}
                  value={choice[fund]}
                  onChange={(v) => setChoice((c) => ({ ...c, [fund]: v as 'match' | 'mismatch' }))}
                />
              )}
            </Surface>
          );
        })}
        <ActionBar label="التالي" disabled={!allAnswered} onPress={startSession} />
      </div>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={leave}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/**
 * النموذج المصغّر المؤقت لسؤال «هل بعت شيئاً لم تسجّله؟» (وصف ومبلغ)
 * حتى يصل P-60 من الوكيل الثاني — بيع مباشر مسلَّم ومحصَّل على صندوق
 * الفرق بتاريخ المطابقة (حركة «بيع أو طلب» واحدة كبيانات البذرة).
 */
