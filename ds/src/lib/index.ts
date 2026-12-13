/**
 * lib — shared, framework-level behavior for every component.
 * No Arabic strings here: all user-visible words live in src/i18n/ar.ts.
 */
export {
  formatMoney,
  type DebtSide,
  type MoneyAriaTexts,
  type MoneyFlow,
  type MoneyFormatOptions,
  type MoneyInput,
  type MoneyResult,
} from './format-money';
export {
  AmountVisibilityProvider,
  useAmountVisibility,
  type AmountVisibility,
  type AmountVisibilityContextValue,
  type AmountVisibilityProviderProps,
} from './amount-visibility';
export {
  DensityProvider,
  useDensity,
  type DensityContextValue,
  type DensityProviderProps,
} from './density';
export {
  usePress,
  LONG_PRESS_MS,
  type PressProps,
  type UsePressOptions,
  type UsePressResult,
} from './use-press';
export {
  IsolatedText,
  splitIsolatedRuns,
  type IsolatedRun,
} from './isolate';
export {
  useVisualViewport,
  type VisualViewportState,
} from './use-visual-viewport';
export { usePendingDelay } from './use-pending-delay';
export { useCountUp } from './use-count-up';
export {
  LayersProvider,
  useOpenSheetCount,
  useSheetLayer,
  type LayersProviderProps,
  type SheetLayerInfo,
} from './layers';
export {
  formatManageMoney,
  formatManageDate,
  formatManagePeriod,
  formatManageAge,
  manageAgeText,
  type ManageAge,
  type ManageAgeKey,
  type ManageMoneyMode,
  type ManagePeriodKind,
} from './format-manage';
export type { ButtonVariant, DataState, Density, Size } from './types';
