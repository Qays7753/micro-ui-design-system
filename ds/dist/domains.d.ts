/**
 * domains.ts — public exports of the seven domain components (plan B,
 * stage 5; PLAN-B.md "your own files"). `src/index.ts` re-exports this
 * module with one linking line (`export * from './domains';`) so the
 * package surface stays a single flat list while agent-2's components
 * stay in their own file. Each domain's components are appended here in
 * their unit (B1 finance first). Until B1 lands the module is empty by
 * design — `export {}` keeps it a module for the index re-export.
 */
export * from './components/RecordTable';
export * from './components/MovementRow';
export * from './components/TransferRow';
export * from './components/FundCard';
export * from './components/DebtCard';
export * from './components/DebtSummary';
export * from './components/PaymentProgress';
export * from './components/OrderCard';
export * from './components/WeekStrip';
export * from './components/DayTimeline';
export * from './components/AgendaList';
export * from './components/SlotPicker';
export * from './components/StatusTrack';
export * from './components/ContactBar';
export * from './components/DriverApprovalStatus';
export * from './components/ListingCard';
export * from './components/Gallery';
export * from './components/PriceTierTable';
export * from './components/SupplierHeader';
export * from './components/ReportSheet';
export * from './components/ListingStatusBadge';
export * from './components/ReviewQueueItem';
export * from './components/DecisionCard';
export * from './components/DriverApprovalCard';
export * from './components/ReportItem';
export * from './components/AskPanel';
export * from './components/AskContextChip';
export * from './components/AskUserMessage';
export * from './components/AskAnswer';
export * from './components/AskComputedResult';
export * from './components/AskNavResult';
export * from './components/AskSection';
export * from './components/AskPoints';
export * from './components/AskLimit';
export * from './components/AskThinking';
export * from './components/AskAboutThis';
export * from './components/AskDraftCard';
export * from './components/AskReplies';
export * from './components/AskTrial';
export * from './components/AskConsent';
export * from './components/ChartCard';
export * from './components/ChartBars';
export * from './components/ChartRanked';
export * from './components/ChartLine';
export * from './components/ChartStacked';
export * from './components/ChartCompare';
export * from './components/ChartBalance';
export * from './components/ChartQuad';
export * from './components/ChartRing';
export * from './components/ChartTanks';
export * from './components/Switch';
export * from './components/OrderRow';
export * from './components/RatingStars';
export * from './components/RouteLine';
export * from './components/DriverCard';
export * from './components/NextActionCard';
export * from './components/LedgerRow';
export * from './components/BalanceRow';
export * from './components/InsightCard';
export * from './components/Statement';
export * from './components/AdminFrame';
export * from './components/SplitView';
