/**
 * MICRO-R8 — ز. الطلبات (52–60) من حالات الطلبات الخمس (orderStatusOf)
 * وحركات التسليم؛ الموعد القريب يُكتب «اليوم»/«غداً».
 */
import { SIM_TODAY, WEEK_END } from '../../data';
import { time12 } from '../../format';
import { normalizeArabic as norm } from '../normalize';
import type { Order } from '../../data';
import type { AskInlinePart } from '../types';
import type { Question84 } from './shared';
import { c, dayWord, duePayments, dueRow, saved, statusOf, viewOf, w } from './shared';

const STATUS_WORD: Readonly<Record<string, string>> = {
  scheduled: 'قادم',
  overdue: 'متأخر',
  deliveredUnpaid: 'بانتظار الدفع',
  completed: 'مسلَّم',
  cancelled: 'ملغى',
};

const orderRows = (orders: readonly Order[]): ReturnType<typeof orderRow>[] => orders.map(orderRow);
function orderRow(o: Order) {
  return { id: o.id, label: o.content, caption: o.customer, amount: o.price, target: o.id };
}
const byDue = (rows: readonly Order[]): Order[] => [...rows].sort((p, q) => (p.dueDate ?? '').localeCompare(q.dueDate ?? ''));

/** «دفعة فات موعدها» بصيغ العدد. */
function latePaymentsPart(n: number): AskInlinePart[] {
  if (n === 1) return [w('دفعة فات موعدها.')];
  if (n === 2) return [w('دفعتان فات موعدهما.')];
  return [c(n), w(' دفعات فات موعدها.')];
}

export const G_ORDERS: Question84[] = [
  {
    n: 52, question: 'شو عندي اليوم؟', keys: ['عندي', 'اليوم'], shape: 'schedule',
    build: (s) => {
      const v = viewOf(s);
      const today = byDue(v.orders.filter((o) => statusOf(o) === 'scheduled' && o.dueDate === SIM_TODAY));
      const late = duePayments(s, v).filter((o) => o.dueOn < SIM_TODAY);
      const ordersPart: AskInlinePart[] = today.length === 0 ? [] : today.length === 1 ? [w('طلب واحد')] : today.length === 2 ? [w('طلبان')] : [c(today.length), w(' طلبات')];
      const sentence: AskInlinePart[] =
        today.length === 0 && late.length === 0 ? [w('لا شيء اليوم.')]
          : today.length === 0 ? latePaymentsPart(late.length)
            : [...ordersPart, ...(late.length > 0 ? [w('، و'), ...latePaymentsPart(late.length)] : [w('.')])];
      return {
        n: 52, shape: 'schedule',
        sentence, value: null, source: 'فات موعدها، طلبات اليوم',
        schedule: {
          groups: [
            ...(late.length > 0 ? [{ label: 'فات موعدها', rows: late.map(dueRow) }] : []),
            ...(today.length > 0 ? [{ label: 'طلبات اليوم', rows: today.map((o) => ({ ...orderRow(o), caption: `${o.customer} · ${o.time === null ? '—' : (time12(o.time) ?? '—')}` })) }] : []),
          ],
        },
        action: today[0] === undefined ? undefined : { label: 'افتح الطلب', target: today[0].id },
      };
    },
  },
  {
    n: 53, question: 'شو عندي بكرة أو هالأسبوع؟', keys: ['عندي', 'بكره'], shape: 'schedule',
    build: (s) => {
      const upcoming = byDue(
        viewOf(s).orders.filter((o) => statusOf(o) === 'scheduled' && o.dueDate !== null && o.dueDate >= SIM_TODAY && o.dueDate <= WEEK_END),
      );
      if (upcoming.length === 0) return { n: 53, shape: 'schedule', sentence: [w('لا طلبات هذا الأسبوع.')], value: null, source: 'كل يوم وما فيه' };
      const first = upcoming[0]!;
      const when = `${dayWord(first.dueDate ?? SIM_TODAY)}${first.time === null ? '' : ` ${(time12(first.time) ?? '').replace('\u00A0', ' ')}`}`;
      const groups = new Map<string, ReturnType<typeof orderRow>[]>();
      for (const o of upcoming) {
        const key = dayWord(o.dueDate ?? SIM_TODAY);
        groups.set(key, [...(groups.get(key) ?? []), { ...orderRow(o), caption: `${o.customer} · ${o.time === null ? '—' : (time12(o.time) ?? '—')}` }]);
      }
      return {
        n: 53, shape: 'schedule',
        sentence: [c(upcoming.length), w(` طلبات. أقربها ${when}.`)],
        value: null, source: 'كل يوم وما فيه',
        schedule: { groups: [...groups].map(([label, rows]) => ({ label, rows })) },
        action: { label: 'افتح الطلب', target: first.id },
      };
    },
  },
  {
    n: 54, question: 'شو الطلبات المتأخرة؟', keys: ['الطلبات', 'المتاخرة'], shape: 'list',
    build: (s) => {
      const late = byDue(viewOf(s).orders.filter((o) => statusOf(o) === 'overdue'));
      return {
        n: 54, shape: 'list',
        sentence:
          late.length === 0 ? [w('لا طلب متأخر.')]
            : late.length === 1 ? [w('طلب واحد فات موعده.')]
              : late.length === 2 ? [w('طلبان فات موعدهما.')]
                : [c(late.length), w(' طلبات فات موعدها.')],
        value: null, source: 'الطلبات، الأقدم أولاً',
        list: { rows: late.map((o) => ({ ...orderRow(o), caption: `${o.customer} · ${dayWord(o.dueDate ?? SIM_TODAY)}` })) },
        action: late[0] === undefined ? undefined : { label: 'افتح الطلب', target: late[0].id },
      };
    },
  },
  {
    n: 55, question: 'شو سلمت وما انقبض ثمنه؟', keys: ['سلمت', 'انقبض'], shape: 'list',
    build: (s) => {
      const unpaid = byDue(viewOf(s).orders.filter((o) => statusOf(o) === 'deliveredUnpaid'));
      return {
        n: 55, shape: 'list',
        sentence:
          unpaid.length === 0 ? [w('لا طلب سلّم بلا دفع كامل.')]
            : unpaid.length === 1 ? [w('طلب واحد سلّمته ولم يُدفع ثمنه كاملاً.')]
              : unpaid.length === 2 ? [w('طلبان سلّمتهما ولم يُدفع ثمنهما كاملاً.')]
                : [c(unpaid.length), w(' طلبات سلّمتها ولم يُدفع ثمنها كاملاً.')],
        value: null, source: 'كل طلب وما بقي منه',
        list: { rows: unpaid.map((o) => ({ id: o.id, label: o.content, caption: o.customer, amount: (o.price ?? 0) - (o.prepaid ?? 0), target: o.id })) },
        action: unpaid[0] === undefined ? undefined : { label: 'سجّل تحصيل', target: `collect:${unpaid[0].id}` },
      };
    },
  },
  {
    n: 56, question: 'وين صار طلب [اسم أو عنوان]؟', keys: ['وين', 'صار', 'طلب'], shape: 'text',
    build: (s, param) => {
      const name = param ?? '';
      const key = norm(name);
      const hers = viewOf(s).orders.filter((o) => key !== '' && (norm(o.customer).includes(key) || norm(o.content).includes(key)));
      if (hers.length === 0) return { n: 56, shape: 'text', sentence: [w(`لا طلب باسم ${name === '' ? 'هذا الاسم' : name}.`)], value: null, source: 'الطلب والمدفوع والباقي' };
      const scheduled = byDue(hers.filter((o) => statusOf(o) === 'scheduled' && o.dueDate !== null));
      const o = scheduled[0] ?? hers[0]!;
      const st = statusOf(o);
      const when =
        st === 'overdue' ? 'فات موعده ولم يُسلَّم.'
          : st === 'scheduled' ? `لم يُسلَّم بعد. موعده ${dayWord(o.dueDate ?? SIM_TODAY)}.`
            : st === 'deliveredUnpaid' ? 'سلّم، ولم يُدفع ثمنه كاملاً.'
              : st === 'completed' ? 'سلّم ودُفع ثمنه.'
                : 'أُلغي.';
      return {
        n: 56, shape: 'text',
        sentence: [w(when)],
        value: { word: STATUS_WORD[st] ?? st }, source: `الطلب والمدفوع والباقي: ${o.content}`,
        list: { rows: [{ ...orderRow(o), amount: (o.price ?? 0) - (o.prepaid ?? 0), caption: `ما بقي من ثمن ${o.customer}` }] },
        action: { label: 'افتح الطلب', target: o.id },
      };
    },
  },
  {
    n: 57, question: 'كم قيمة الطلبات الجاي تسليمها؟', keys: ['الجاي', 'تسليمها'], shape: 'numberDetail',
    build: (s) => {
      const upcoming = viewOf(s).orders.filter((o) => statusOf(o) === 'scheduled' || statusOf(o) === 'overdue');
      const priced = upcoming.filter((o) => typeof o.price === 'number' && o.price > 0);
      const missing = upcoming.length - priced.length;
      const total = priced.reduce((t, o) => t + (o.price ?? 0), 0);
      return {
        n: 57, shape: 'numberDetail',
        sentence: [
          c(priced.length), w(' طلبات.'),
          ...(missing === 0 ? [] : missing === 1 ? [w(' طلب واحد بلا سعر لم يدخل.')] : missing === 2 ? [w(' طلبان بلا سعر لم يدخلا.')] : [c(missing), w(' طلبات بلا سعر لم تدخل.')]),
        ],
        value: total === 0 ? null : { fils: total }, source: 'كل طلب وسعره',
        list: { rows: byDue(priced).map((o) => ({ ...orderRow(o), caption: `${o.customer} · ${dayWord(o.dueDate ?? SIM_TODAY)}` })) },
      };
    },
  },
  {
    n: 58, question: 'بسلّم بالموعد؟', keys: ['بالموعد'], shape: 'number',
    build: (s) => {
      const v = viewOf(s);
      const late = saved(v).filter((m) => {
        if (m.op !== 'deliver' || m.type !== 'in' || m.linkedOrderId === undefined) return false;
        const o = v.orders.find((y) => y.id === m.linkedOrderId);
        return o !== undefined && o.dueDate !== null && m.date > o.dueDate;
      }).length;
      const done = v.orders.filter((o) => o.status === 'completed').length;
      return {
        n: 58, shape: 'number',
        sentence:
          late === 0 ? [w('سلمت كلها في موعدها.')]
            : late === 1 ? [w('تأخرت في طلب واحد.')]
              : late === 2 ? [w('تأخرت في طلبين.')]
                : [c(late), w(' طلبات تأخرت عن موعدها.')],
        value: { word: `${done - late} من ${countText(done)}` }, source: 'كلمة: المسلّم في موعده من كل المسلّم',
        action: late === 0 ? undefined : { label: 'اعرض المتأخر', target: 'screen:today' },
      };
    },
  },
  {
    n: 59, question: 'كم طلب انلغى؟ وكم خسرت منهم؟', keys: ['انلغى'], shape: 'numberDetail',
    build: (s) => {
      const cancelled = viewOf(s).orders.filter((o) => o.status === 'cancelled');
      const total = cancelled.reduce((t, o) => t + (o.price ?? 0), 0);
      return {
        n: 59, shape: 'numberDetail',
        sentence:
          cancelled.length === 0 ? [w('لا طلب ملغى.')]
            : cancelled.length === 1 ? [w('طلب واحد انلغى. هذه قيمته، وليست كلها خسارة.')]
              : cancelled.length === 2 ? [w('طلبان انلغيا. هذه قيمتهما، وليست كلها خسارة.')]
                : [c(cancelled.length), w(' طلبات انلغت. هذه قيمتها، وليست كلها خسارة.')],
        value: total === 0 ? null : { fils: total }, source: 'كل طلب وقيمته',
        list: { rows: orderRows(cancelled) },
      };
    },
  },
  {
    n: 60, question: 'في طلب ربحه المتوقع قليل أو خسران؟', keys: ['المتوقع', 'قليل'], shape: 'list',
    build: (s) => {
      const low = viewOf(s).orders.filter(
        (o) => typeof o.price === 'number' && typeof o.cost === 'number' && o.price > 0 && (o.price - o.cost) / o.price < 0.1 && o.status !== 'completed' && o.status !== 'cancelled',
      );
      return {
        n: 60, shape: 'list',
        sentence:
          low.length === 0 ? [w('لا طلب ربحه قليل.')]
            : low.length === 1 ? [w('طلب واحد قد يخسر.')]
              : low.length === 2 ? [w('طلبان قد يخسران.')]
                : [c(low.length), w(' طلبات قد تخسر.')],
        value: null, source: 'كل طلب وربحه المتوقع',
        list: { rows: low.map((o) => ({ id: o.id, label: o.content, caption: o.customer, amount: (o.price ?? 0) - (o.cost ?? 0), target: o.id })) },
        action: low[0] === undefined ? undefined : { label: 'افتح الطلب', target: low[0].id },
      };
    },
  },
];

function countText(n: number): string {
  return n === 1 ? 'طلب واحد' : n === 2 ? 'طلبان' : `${n} ${n <= 10 ? 'طلبات' : 'طلباً'}`;
}
