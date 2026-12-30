/**
 * MICRO-R8 — هـ. اللي لي عند الناس (38–44). «متأخر» هنا: دين لك عمره
 * 14 يوماً أو أكثر؛ والترتيب الأقدم أولاً (قاعدة 2).
 */
import { debtsSummary } from '../../data';
import type { Question84 } from './shared';
import { PEOPLE_COUNT, ageOf, c, ctx, daysSince, debtRows, firstWordOf, inRange, largestFirst, openFor, oldestFirst, ordersPart, saved, sumOf, viewOf, w } from './shared';
import { normalizeArabic as norm } from '../normalize';

const isLateForYou = (d: { since: string; overdue: boolean }): boolean => d.overdue || daysSince(d.since) >= 14;

export const E_OWED: Question84[] = [
  {
    n: 38, question: 'كم لي عند الناس؟', keys: ['لي', 'عند', 'الناس'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const open = openFor(v);
      const oldest = oldestFirst(open)[0];
      return {
        n: 38, shape: 'numberDetail',
        sentence: [
          ...(open.length === 0 ? [w('لا أحد عليه فلوس لك.')] : open.length === 1 ? [w('من شخص واحد.')] : open.length === 2 ? [w('من شخصين.')] : [c(open.length), w(' أشخاص.')]),
          ...(oldest === undefined ? [] : [w(` أقدمها ${ageOf(oldest)}.`)]),
        ],
        value: { fils: debtsSummary(v.debts).forYou }, source: `الديون المفتوحة التي لك عند الناس (${PEOPLE_COUNT(open.length)})`,
        list: { rows: debtRows(open) },
        action: oldest === undefined ? undefined : { label: 'سجّل تحصيل', target: `collect:${oldest.id}` },
      };
    },
  },
  {
    n: 39, question: 'مين عليه فلوس لي؟', keys: ['عليه', 'فلوس'], shape: 'numberDetail',
    build: (s) => {
      const v = viewOf(s);
      const open = largestFirst(openFor(v));
      return {
        n: 39, shape: 'numberDetail',
        sentence: [
          ...(open.length === 0 ? [w('لا أحد عليه فلوس لك.')] : open.length === 1 ? [w('شخص واحد.')] : open.length === 2 ? [w('شخصان.')] : [c(open.length), w(' أشخاص.')]),
          ...(open[0] === undefined ? [] : [w(` أكبر مبلغ على ${open[0].party}.`)]),
        ],
        value: { fils: debtsSummary(v.debts).forYou }, source: `الديون المفتوحة التي لك عند الناس (${PEOPLE_COUNT(open.length)})`,
        list: { rows: debtRows(open) },
        action: open[0] === undefined ? undefined : { label: 'سجّل تحصيل', target: `collect:${open[0].id}` },
      };
    },
  },
  {
    n: 40, question: 'مين أحصّل منه أول؟', keys: ['احصل', 'اول'], shape: 'list',
    build: (s) => {
      const open = oldestFirst(openFor(viewOf(s)));
      const first = open[0];
      const largest = largestFirst(open)[0];
      return {
        n: 40, shape: 'list',
        sentence:
          first === undefined ? [w('لا أحد عليه فلوس لك الآن.')]
            // 303: شخص واحد — لا «أولاً» ولا ترتيب
            : open.length === 1 ? [w(`${firstWordOf(first.party)} وحده عليه فلوس لك.`)]
              : [w(`ابدأ ب${firstWordOf(first.party)}، لأن دينه الأقدم.`)],
        // قاعدة 2: الجملة تتغير مع الترتيب (302: «ابدأ بسلمى، لأن دينها الأكبر.»)
        sentenceByOrder: largest === undefined ? undefined : { largest: [w(`ابدأ ب${firstWordOf(largest.party)}، لأن دينه الأكبر.`)] },
        value: null, source: 'الديون المفتوحة التي لك عند الناس، الأقدم أولاً',
        // 303: شخص واحد — بطاقته بلا مفتاح ترتيب
        list: { rows: debtRows(open), sort: open.length > 1 ? 'oldest' : undefined, first: first === undefined ? undefined : debtRows([first])[0] },
        action: first === undefined ? undefined : { label: 'سجّل تحصيل', target: `collect:${first.id}` },
      };
    },
  },
  {
    n: 41, question: 'مين متأخر علي؟', keys: ['متأخر', 'علي'], shape: 'list',
    build: (s) => {
      const late = oldestFirst(openFor(viewOf(s)).filter(isLateForYou));
      return {
        n: 41, shape: 'list',
        sentence:
          late.length === 0 ? [w('لا أحد متأخر عليك.')]
            : late.length === 1 ? [w('شخص واحد متأخر 14 يوماً أو أكثر.')]
              : late.length === 2 ? [w('شخصان متأخران 14 يوماً أو أكثر.')]
                : [c(late.length), w(' أشخاص متأخرون 14 يوماً أو أكثر.')],
        value: null, source: 'الديون التي لك عمرها 14 يوماً أو أكثر',
        list: { rows: debtRows(late) },
        action: late[0] === undefined ? undefined : { label: 'سجّل تحصيل', target: `collect:${late[0].id}` },
      };
    },
  },
  {
    n: 42, question: 'كم ضل على [اسم]؟', keys: ['ضل', 'علي'], shape: 'numberDetail',
    build: (s, param) => {
      const v = viewOf(s);
      const name = param ?? '';
      if (name === '') return { n: 42, shape: 'numberDetail', sentence: [w('اكتب اسم من عليه لك دين.')], value: null, source: 'الديون المفتوحة باسم صاحبها' };
      // الاسم كما كتبه المستخدم (بلا همزات و بواحدة) يطابق الاسم المخزَّن بتطبيعتهما معاً.
      const key = norm(name);
      const debts = openFor(v).filter((d) => norm(d.party).includes(key));
      if (debts.length === 0) return { n: 42, shape: 'numberDetail', sentence: [w(`لا دين باسم ${name}.`)], value: null, source: `الديون المفتوحة باسم ${name}` };
      const linked = v.orders.filter((o) => debts.some((d) => d.id === o.linkedDebtId));
      const rows = linked.length > 0
        ? linked.map((o) => ({ id: o.id, label: o.content, caption: o.customer, amount: (o.price ?? 0) - (o.prepaid ?? 0), target: o.id, direction: 'in' as const }))
        : debtRows(debts);
      return {
        n: 42, shape: 'numberDetail',
        sentence: [w('بقي عليه هذا، من '), ...ordersPart(linked.length), w('.')],
        value: { fils: debts.reduce((t, d) => t + d.remaining, 0) }, source: `الديون المفتوحة باسم ${name}`,
        list: { rows },
        action: { label: 'سجّل تحصيل', target: `collect:${debts[0]!.id}` },
      };
    },
  },
  {
    n: 43, question: 'كم حصّلت هالشهر؟', keys: ['حصلت', 'هالشهر'], shape: 'numberDetail',
    build: (s) => {
      const x = ctx(s);
      const collects = saved(x.v).filter((m) => inRange(m.date, x.month) && m.type === 'in' && m.op === 'collect');
      const prepays = saved(x.v).filter((m) => inRange(m.date, x.month) && m.op === 'prepayment' && m.type === 'in');
      const total = sumOf(collects) + sumOf(prepays);
      return {
        n: 43, shape: 'numberDetail',
        sentence: total === 0 ? [w('لا تحصيل هذا الشهر.')] : [w(sumOf(collects) >= sumOf(prepays) ? 'أكثره من ديون قديمة.' : 'أكثره من دفعات مقدمة.')],
        value: total === 0 ? null : { fils: total }, source: 'تحصيل ديون ودفعات مقدمة هذا الشهر',
        list: { rows: [{ label: 'تحصيل ديون', amount: sumOf(collects) }, { label: 'دفعات مقدمة', amount: sumOf(prepays) }] },
      };
    },
  },
  {
    n: 44, question: 'كم دين شطبته؟', keys: ['شطبته'], shape: 'numberDetail',
    build: (s) => {
      const moves = saved(viewOf(s)).filter((m) => m.op === 'writeoff');
      const total = sumOf(moves);
      return {
        n: 44, shape: 'numberDetail',
        sentence: total === 0 ? [w('لم تشطب ديناً بعد.')] : [w('هذا ما قلت إنه لن يُحصَّل.')],
        value: total === 0 ? null : { fils: total }, source: 'الديون التي شطبتها',
        list: { rows: moves.map((m) => ({ id: m.id, label: m.party ?? 'شطب', amount: m.amount, target: m.id })) },
      };
    },
  },
];
