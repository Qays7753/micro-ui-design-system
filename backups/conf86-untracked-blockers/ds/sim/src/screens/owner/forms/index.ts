/**
 * forms/index.ts — نماذج العمليات الأربعة (P-63/P-64/P-65/P-66) وتحليل
 * معرّف ورقتها. الربط في Sheets.tsx بأسطر قليلة.
 */
export { parseFormSheetId } from './shared';
export type { FormSheetId, ReconMode } from './shared';
export { CollectPayForm } from './CollectPayForm';
export { ExpenseForm } from './ExpenseForm';
export { OwnerMoneyForm } from './OwnerMoneyForm';
export { TransferForm } from './TransferForm';
