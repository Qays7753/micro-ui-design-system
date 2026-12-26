/**
 * forms/shared.tsx — المشترك بين نماذج العمليات الأربعة (P-63/P-64/P-65/
 * P-66، بالشكل في MANAGE-COMPONENTS-SPECS-1.0 §4.1): معرّف الورقة، ونصوص
 * الأخطاء الحرفية (§11)، و«إظهار المزيد» (§4.4)، واختيار الصندوق C-02،
 * ومصدر الدفع C-03، ووضع المطابقة (G-21: المبلغ معبّى بـ|Δ| قابل للتعديل،
 * والصندوق مقفول ومخفي، والتاريخ مقفول ومخفي، والنوع مقفول حسب السؤال).
 */
import { useState, type ReactNode } from 'react';
import { SegmentedControl, Button } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { FUNDS } from '../../../data';
import type { FundId } from '../../../data/types';
import type { FormErrorCode } from '../../../state/ownerForms';

/** نصوص §11 حرفيًا (وسطر الصندوقين نفسهما من ورقة الحركة القائمة). */
export const FORM_ERRORS: Record<FormErrorCode, string> = {
  'E-AMOUNT': 'المبلغ يجب أن يكون أكبر من صفر',
  'E-NAME-REQUIRED': 'أدخل الاسم',
  'E-NO-OPEN-BALANCE': 'لا يوجد مستحق مفتوح بهذا الاسم. اختر «دين قديم لك» إذا كان من قبل',
  'E-OVERPAY': 'المبلغ أكبر من المتبقي',
  'E-FUTURE-DATE': 'لا يمكن تسجيل حركة مالية بتاريخ مستقبلي',
  'E-BOX-STATE': 'هذا الصندوق غير متاح',
  'E-SAME-BOX': 'من وإلى لا يكونان الصندوق نفسه.',
};

/** وضع المطابقة داخل النموذج (P-52 → النموذج بوضع المطابقة). */
export interface ReconMode {
  /** الصندوق صاحب الفرق — مقفول ومخفي. */
  fund: FundId;
  /** |Δ| معبّى قابل للتعديل (فلس). */
  amount: number;
  /** القفل الإضافي حسب السؤال: اتجاه التحصيل/السداد أو نوع الإيداع/السحب. */
  lock?: string;
}

/** معرّف ورقة النموذج: form:<اسم>[:recon:<قفل>:<صندوق>:<مبلغ-فلس>]. */
export interface FormSheetId {
  name: 'collect' | 'expense' | 'owner' | 'transfer';
  recon: ReconMode | null;
}

export function parseFormSheetId(id: string): FormSheetId | null {
  const parts = id.split(':');
  if (parts[0] !== 'form') return null;
  const name = parts[1] as FormSheetId['name'];
  if (!['collect', 'expense', 'owner', 'transfer'].includes(name)) return null;
  if (parts[2] === 'recon' && parts.length >= 6) {
    return {
      name,
      recon: { lock: parts[3], fund: parts[4] as FundId, amount: Number.parseInt(parts[5]!, 10) },
    };
  }
  return { name, recon: null };
}

/** جسم ورقة النموذج — إيقاع field-to-field نفسه (sim-sheet__body). */
export function FormBody({ children }: { children: ReactNode }) {
  return <div className="sim-sheet__body">{children}</div>;
}

/** «إظهار المزيد» (§4.4): زر نصي يكشف الحقول تحته ويختفي — لا طي بعدها. */
export function ShowMore({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  if (open) return <>{children}</>;
  return (
    <Button variant="text" onPress={() => setOpen(true)}>
      إظهار المزيد
    </Button>
  );
}

/** C-02 — اختيار الصندوق (§4.5): SegmentedControl بتسمية «الصندوق». */
export function FundChoice({
  value,
  onChange,
  label = 'الصندوق',
}: {
  value: FundId | undefined;
  onChange: (v: FundId) => void;
  label?: string;
}) {
  const items: SegmentOption[] = FUNDS.map((f) => ({ value: f.id, label: f.name }));
  return (
    <SegmentedControl label={label} leading={items} value={value ?? ''} onChange={(v) => onChange(v as FundId)} />
  );
}

/** C-03 — مصدر الدفع (§4.6): الصناديق + «من مالي الشخصي». */
export function PaySourceChoice({
  value,
  onChange,
}: {
  value: FundId | 'personal' | undefined;
  onChange: (v: FundId | 'personal') => void;
}) {
  const items: SegmentOption[] = [
    ...FUNDS.map((f) => ({ value: f.id, label: f.name })),
    { value: 'personal', label: 'من مالي الشخصي' },
  ];
  return (
    <SegmentedControl label="مصدر الدفع" leading={items} value={value ?? ''} onChange={(v) => onChange(v as FundId | 'personal')} />
  );
}

/** فلس ← نص الحقل (المبلغ بالدينار بصيغة الحقل). */
export function filsToField(fils: number): string {
  return (fils / 1000).toString();
}

/** نص الحقل ← فلس صحيح (بلا قيمة = 0). */
export function fieldToFils(text: string): number {
  const n = Number.parseFloat(text);
  return Number.isFinite(n) ? Math.round(n * 1000) : 0;
}

/** سطر مساعدة تحت الحقل (نمط ورقة الحركة القائمة). */
export function FieldHelp({ error, children }: { error?: string; children?: ReactNode }) {
  if (error) return <p className="sim-form-help sim-form-help--error">{error}</p>;
  if (children) return <p className="sim-form-help">{children}</p>;
  return null;
}
