#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A8/F5.6 mechanical migration: the universal old->ladder renames across MY
components only (the forbidden files — Agent 2's TabBar/FilterChips/Toggle/
SegmentedControl, Agent 4's Gallery/ListingCard — are excluded; their rows
are registered as items).

Universal patterns (per F5.5/F5.6 + the addendum's signed curves):
  press-in-ms ... ease-out      -> duration-press ... ease-out   (ح01-ح03 sign the curve)
  press-in-ease                 -> ease-out literal (in compound lists)
  press-out-ms + press-out-ease -> duration-press-out + ease-micro
  press-in-scale-*              -> press-scale-*
  quick-ms + quick-ease         -> duration-xs + ease-micro
  check-draw-ms + check-draw-ease -> check-draw + ease-out (ح25)
  spinner-ms + spinner-ease     -> spinner + ease-linear
  save-hold(-reduced)-ms         -> save-hold(-reduced)
  skeleton-pulse-ms/ease/from/to-> skeleton-pulse / ease-in-out (motion.skeleton's
                                     curve, F5.7) / skeleton-from / skeleton-to
  reveal-delay-ms               -> presence-enter-delay
  ask-think-step-ms/pause       -> brand-think-step/pause
Per-file specials (fade/standard/emphasized/exit/growth/stagger/landed/...)
are handled SEPARATELY (they need the F5.6 row's decision), NOT here.
"""
import re
import sys

ROOT = '/home/z/my-project/micro-ui-design-system/ds/src'

# Only MY components (forbidden zones excluded by list membership).
FILES = [
    'card-shell.css',
    'components/ActivityLog/ActivityLog.css',
    'components/AmountKeypad/AmountKeypad.css',
    'components/AmountVisibilityToggle/AmountVisibilityToggle.css',
    'components/AskButton/AskButton.css',
    'components/AskLimit/AskLimit.css',
    'components/AskNavResult/AskNavResult.css',
    'components/AskThinking/AskThinking.css',
    'components/AskUserMessage/AskUserMessage.css',
    'components/Button/Button.css',
    'components/ChartBars/ChartBars.css',
    'components/ChartLine/ChartLine.css',
    'components/ChartRanked/ChartRanked.css',
    'components/ChartStacked/ChartStacked.css',
    'components/Checkbox/Checkbox.css',
    'components/ChoiceGrid/ChoiceGrid.css',
    'components/DateLine/DateLine.css',
    'components/DecisionCard/DecisionCard.css',
    'components/Disclosure/Disclosure.css',
    'components/DriverApprovalCard/DriverApprovalCard.css',
    'components/ErrorState/ErrorState.css',
    'components/GoogleSignInSlot/GoogleSignInSlot.css',
    'components/HeroSurface/HeroSurface.css',
    'components/IconButton/IconButton.css',
    'components/InsightCard/InsightCard.css',
    'components/LinkedObjects/LinkedObjects.css',
    'components/Metric/Metric.css',
    'components/Money/Money.css',
    'components/MonthGrid/MonthGrid.css',
    'components/NextActionCard/NextActionCard.css',
    'components/NotificationCenter/NotificationCenter.css',
    'components/ObjectCard/ObjectCard.css',
    'components/ObjectRow/ObjectRow.css',
    'components/ObjectSheet/ObjectSheet.css',
    'components/OrderRow/OrderRow.css',
    'components/PaymentProgress/PaymentProgress.css',
    'components/PeriodSwitcher/PeriodSwitcher.css',
    'components/PhotoUploader/PhotoUploader.css',
    'components/ProjectSwitcher/ProjectSwitcher.css',
    'components/QuickActions/QuickActions.css',
    'components/Radio/Radio.css',
    'components/SaveState/SaveState.css',
    'components/SearchField/SearchField.css',
    'components/Sheet/Sheet.css',
    'components/SidePanel/SidePanel.css',
    'components/Skeleton/Skeleton.css',
    'components/SlideToConfirm/SlideToConfirm.css',
    'components/SlotPicker/SlotPicker.css',
    'components/StatusBadge/StatusBadge.css',
    'components/Surface/Surface.css',
    'components/Tile/Tile.css',
    'components/Toast/Toast.css',
    'components/VoiceInput/VoiceInput.css',
    'components/WeekStrip/WeekStrip.css',
]

# Order matters: compound pairs first, then singles.
PATTERNS = [
    # press pairs
    (r'var\(--mds-motion-press-in-ms\) var\(--mds-motion-press-in-ease\)',
     'var(--mds-motion-duration-press) ease-out'),
    (r'var\(--mds-motion-press-out-ms\) var\(--mds-motion-press-out-ease\)',
     'var(--mds-motion-duration-press-out) var(--mds-motion-ease-micro)'),
    (r'--mds-motion-press-in-scale-surface', '--mds-motion-press-scale-surface'),
    (r'--mds-motion-press-in-scale-button', '--mds-motion-press-scale-button'),
    (r'var\(--mds-motion-press-in-ms\)', 'var(--mds-motion-duration-press)'),
    (r'var\(--mds-motion-press-out-ms\)', 'var(--mds-motion-duration-press-out)'),
    (r'var\(--mds-motion-press-in-ease\)', 'ease-out'),
    (r'var\(--mds-motion-press-out-ease\)', 'var(--mds-motion-ease-micro)'),
    # quick pair
    (r'var\(--mds-motion-quick-ms\) var\(--mds-motion-quick-ease\)',
     'var(--mds-motion-duration-xs) var(--mds-motion-ease-micro)'),
    (r'var\(--mds-motion-quick-ms\)', 'var(--mds-motion-duration-xs)'),
    (r'var\(--mds-motion-quick-ease\)', 'var(--mds-motion-ease-micro)'),
    # check-draw (ح25 signs ease-out)
    (r'var\(--mds-motion-check-draw-ms\) var\(--mds-motion-check-draw-ease\)',
     'var(--mds-motion-check-draw) ease-out'),
    (r'var\(--mds-motion-check-draw-ms\)', 'var(--mds-motion-check-draw)'),
    (r'var\(--mds-motion-check-draw-ease\)', 'ease-out'),
    # spinner (F5.2: linear for the continuous)
    (r'var\(--mds-motion-spinner-ms\) var\(--mds-motion-spinner-ease\)',
     'var(--mds-motion-spinner) var(--mds-motion-ease-linear)'),
    (r'var\(--mds-motion-spinner-ms\)', 'var(--mds-motion-spinner)'),
    (r'var\(--mds-motion-spinner-ease\)', 'var(--mds-motion-ease-linear)'),
    # save-hold family (bare numbers now)
    (r'var\(--mds-motion-save-hold-reduced-ms\)', 'var(--mds-motion-save-hold-reduced)'),
    (r'var\(--mds-motion-save-hold-ms\)', 'var(--mds-motion-save-hold)'),
    # skeleton family
    (r'var\(--mds-motion-skeleton-pulse-ms\) var\(--mds-motion-skeleton-pulse-ease\)',
     'var(--mds-motion-skeleton-pulse) ease-in-out'),
    (r'var\(--mds-motion-skeleton-pulse-ms\)', 'var(--mds-motion-skeleton-pulse)'),
    (r'var\(--mds-motion-skeleton-pulse-ease\)', 'ease-in-out'),
    (r'--mds-motion-skeleton-pulse-from', '--mds-motion-skeleton-from'),
    (r'--mds-motion-skeleton-pulse-to', '--mds-motion-skeleton-to'),
    (r'--mds-motion-skeleton-pulse-show-after', '--mds-motion-skeleton-show-after'),
    (r'--mds-motion-skeleton-pulse-min-visible', '--mds-motion-skeleton-min-visible'),
    # presence delay
    (r'var\(--mds-motion-reveal-delay-ms\)', 'var(--mds-motion-presence-enter-delay)'),
    # think steps
    (r'--mds-motion-ask-think-step-ms', '--mds-motion-brand-think-step'),
    (r'--mds-motion-ask-think-step-pause', '--mds-motion-brand-think-pause'),
]

total = 0
for rel in FILES:
    path = f'{ROOT}/{rel}'
    try:
        src = open(path).read()
    except FileNotFoundError:
        print(f'MISSING: {rel}')
        continue
    orig = src
    count = 0
    for pat, repl in PATTERNS:
        src, n = re.subn(pat, repl, src)
        count += n
    if src != orig:
        open(path, 'w').write(src)
        print(f'{rel}: {count} replacements')
        total += count
print(f'TOTAL: {total}')
