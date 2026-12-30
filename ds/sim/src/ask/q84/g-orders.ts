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
import { c, dayWord, duePayments, dueRow, ordersCount, ordersPart, saved, statusOf, viewOf, w } from './shared';

const STATUS_WORD: Readonly<Record<string, string>> = {
  scheduled: 'قادم',
  overdue: 'متأخر',
  deliveredUnpaid: 'بانتظار الدفع',
  completed: 'مسلَّم',
  cancelled: 'ملغى',
};

const orderRows = (orders: readonly Order[]): ReturnType<typeof orderRow>[] => orders.map(orderRow);
/** عنوان الطلب بلا الكمية المفصولة في نهايته («… × 150»)، والكمية وحدها —
 *  كما في صف الطلبات (البندان 215 و216): الكمية في labelEnd لا تُقص مع الاسم. */
function orderRow(o: Order) {
  const m = o.content.match(/\s×\s(\d+)$/u);
  const label = m ? o.content.slice(0, o.content.length - m[0].length).trimEnd() : o.content;
  // الكمية من نهاية العنوان، وإلا من بنود الطلب (606: «× 1، سلمى الحوراني»)
  const qty = m ? Number(m[1]) : (o.lines ?? []).reduce((t, l) => t + l.qty, 0);
  return { id: o.id, label, caption: o.customer, labelEnd: qty > 0 ? `× ${qty}` : undefined, amount: o.price, target: o.id };
}
/** صف طلب في «طلبات اليوم» (606): قيمته وقت تسليمه، وسطره الثاني الكمية والزبون. */
function todayRow(o: Order) {
  const r = orderRow(o);
  return { ...r, caption: [r.labelEnd, o.customer].filter(Boolean).join('، '), labelEnd: undefined, amount: null, text: o.time === null ? '—' : (time12(o.time) ?? '—') };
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
      const orders: AskInlinePart[] = today.length === 0 ? [] : ordersPart(today.length);
      const sentence: AskInlinePart[] =
        today.length === 0 && late.length === 0 ? [w('لا شيء اليوم.')]
          : today.length === 0 ? latePaymentsPart(late.length)
            : [...orders, ...(late.length > 0 ? [w('، و'), ...latePaymentsPart(late.length)] : [w('.')])];
      return {
        n: 52, shape: 'schedule',
        sentence, value: null, source: 'دفعات فات موعدها، وطلبات موعدها اليوم',
        schedule: {
          groups: [
            ...(late.length > 0 ? [{ label: 'فات موعدها', late: true, rows: late.map(dueRow) }] : []),
            ...(today.length > 0 ? [{ label: 'طلبات اليوم', rows: today.map(todayRow) }] : []),
          ],
        },
      };
    },
  },
  {
    n: 53, question: 'شو عندي بكرة أو هالأسبوع؟', keys: ['عندي', 'بكره'], shape: 'schedule',
    build: (s) => {
      const upcoming = byDue(
        viewOf(s).orders.filter((o) => statusOf(o) === 'scheduled' && o.dueDate !== null && o.dueDate >= SIM_TODAY && o.dueDate <= WEEK_END),
      );
      if (upcoming.length === 0) return { n: 53, shape: 'schedule', sentence: [w('لا طلبات هذا الأسبوع.')], value: null, source: 'طلبات مواعيدها في هذا الأسبوع' };
      const first = upcoming[0]!;
      const when = `${dayWord(first.dueDate ?? SIM_TODAY)}${first.time === null ? '' : ` ${(time12(first.time) ?? '').replace('\u00A0', ' ')}`}`;
      const groups = new Map<string, ReturnType<typeof orderRow>[]>();
      for (const o of upcoming) {
        const key = dayWord(o.dueDate ?? SIM_TODAY);
        groups.set(key, [...(groups.get(key) ?? []), { ...orderRow(o), caption: `${o.customer} · ${o.time === null ? '—' : (time12(o.time) ?? '—')}` }]);
      }
      return {
        n: 53, shape: 'schedule',
        sentence: [...ordersPart(upcoming.length), w(`. أقربها ${when}.`)],
        value: null, source: 'طلبات مواعيدها في هذا الأسبوع',
        schedule: { groups: [...groups].map(([label, rows]) => ({ label, rows })) },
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
                : [...ordersPart(late.length), w(' فات موعدها.')],
        value: null, source: 'الطلبات التي فات موعدها ولم تُسلَّم، الأقدم أولاً',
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
                : [...ordersPart(unpaid.length), w(' سلّمتها ولم يُدفع ثمنها كاملاً.')],
        value: null, source: 'الطلبات المسلَّمة ولم يُدفع ثمنها كاملاً',
        list: { rows: unpaid.map((o) => ({ ...orderRow(o), amount: (o.price ?? 0) - (o.prepaid ?? 0), direction: 'in' as const })) },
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
      // 704: لا طلب بهذا الاسم — الجملة كما في التصميم وزر «ابحث في الطلبات»
      if (hers.length === 0) return { n: 56, shape: 'text', sentence: [w(`لا طلب باسم ${name === '' ? 'هذا الاسم' : name}. جرّب اسم المنتج، أو الاسم كما كتبته في الطلب.`)], value: null, source: 'طلباتك حسب اسم الزبون أو المنتج', action: { label: 'ابحث في الطلبات', target: 'screen:orders' } };
      // 703: الاسم يقع في أكثر من زبون («رنا» و«رنا العبادي») — يسأل أيهما بقصد
      const names = [...new Set(hers.map((o) => o.customer).filter((c) => norm(c).includes(key)))];
      if (names.length > 1) {
        const captionOf = (customer: string): string => {
          const mine = byDue(hers.filter((o) => o.customer === customer));
          const first = mine[0];
          return `${sentenceText(ordersPart(mine.length))}، ${first === undefined ? '' : first.dueDate === null ? 'بلا موعد' : dayWord(first.dueDate)}`.replace(/، $/, '');
        };
        return {
          n: 56, shape: 'text',
          sentence: [w(`عندك أكثر من ${name}. أيهما تقصد؟`)], value: null, source: 'الطلبات التي يقع فيها الاسم',
          clarify: { options: names.slice(0, 5).map((customer) => ({ label: customer, caption: captionOf(customer), question: `وين صار طلب ${customer}؟` })) },
        };
      }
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
        value: { word: STATUS_WORD[st] ?? st },
        // 701: تحت الكلمة موعد الطلب («اليوم 9:00 ص»)، ثم صفوف السعر والمدفوع والباقي
        source: `${st === 'overdue' ? `كان ${dayWord(o.dueDate ?? SIM_TODAY)}` : dayWord(o.dueDate ?? SIM_TODAY)}${o.time === null ? '' : ` ${time12(o.time) ?? ''}`}`,
        list: {
          rows: [
            // صف الطلب: سعره كاملاً، وسطره الثاني الكمية ثم الزبون («× 150، رنا العبادي»)
            // 701: الصفوف تُفتح على الطلب (button.mds-object-row في التصميم)
            { ...orderRow(o), caption: [orderRow(o).labelEnd, o.customer].filter(Boolean).join('، '), labelEnd: undefined },
            ...(o.prepaid !== undefined && o.prepaid > 0 ? [{ label: 'دفعت مقدماً', amount: o.prepaid, direction: 'in' as const, target: o.id }] : []),
            // 701: «باقٍ عليها» كما في التصميم
            ...(o.price === null ? [] : [{ label: 'باقٍ عليها', amount: o.price - (o.prepaid ?? 0), target: o.id }]),
          ],
        },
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
          ...ordersPart(priced.length), w('.'),
          ...(missing === 0 ? [] : missing === 1 ? [w(' طلب واحد بلا سعر لم يدخل.')] : missing === 2 ? [w(' طلبان بلا سعر لم يدخلا.')] : [...ordersPart(missing), w(' بلا سعر لم تدخل.')]),
        ],
        value: total === 0 ? null : { fils: total }, source: 'طلبات لم تُسلَّم بعد ولها سعر',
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
        value: { word: done === 1 ? (late === 0 ? 'الطلب الوحيد في موعده' : 'تأخر الطلب الوحيد') : `${done - late} من ${done === 2 ? 'طلبين' : ordersCount(done)}` }, source: 'الطلبات المسلّمة في آخر 3 أشهر',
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
                : [...ordersPart(cancelled.length), w(' انلغت. هذه قيمتها، وليست كلها خسارة.')],
        value: total === 0 ? null : { fils: total }, source: 'الطلبات الملغاة وقيمتها',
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
        value: null, source: 'طلبات لها سعر وتكلفة، وربحها المتوقع أقل من 10%',
        list: { rows: low.map((o) => ({ id: o.id, label: o.content, caption: o.customer, amount: (o.price ?? 0) - (o.cost ?? 0), target: o.id })) },
        action: low[0] === undefined ? undefined : { label: 'افتح الطلب', target: low[0].id },
      };
    },
  },
];

/** نص أجزاء جملة (للتسميات). */
function sentenceText(parts: readonly { t: string; text?: string }[]): string {
  return parts.map((p) => p.text ?? '').join('').trim();
}
