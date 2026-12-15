/**
 * NextActionCard — DELIVERY 3.1 §2.1.3 (أ10).
 *
 * - The DriverApprovalStatus anatomy: the StatusBadge head, space-8,
 *   the sentence title-section (≤3 lines), 4, the explanation body
 *   secondary, the children slot (the suggestion Well or the balance
 *   block), space-16, the primary Button (ONE — ق1) full width, space-8,
 *   the secondary (the alternative decision secondary full width, or
 *   the link as text), space-8, the deadline caption.
 * - The buttons stack (never side by side — 248 inner at 320).
 * - density large: the buttons touch-driver tall.
 * - saving: saveState on the primary; skeleton: the whole card.
 * - The card itself never presses; the buttons are the interactions.
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Button } from '../Button/index';
import { StatusBadge } from '../StatusBadge/index';
import { Well } from '../Well/index';
import { KeyValueList } from '../KeyValueList/index';
import type { NextAction, NextActionCardProps, SuggestionSection } from './NextActionCard.types';
import './NextActionCard.css';

function actionButton(a: NextAction, density: 'regular' | 'large', saving = false) {
  const variant = a.variant || 'primary';
  return (
    <Button
      variant={variant}
      size="md"
      className="mds-next-action-button"
      density={density === 'large' ? 'large' : undefined}
      onPress={a.onPress}
      saveState={saving ? 'sending' : undefined}
    >
      {a.label}
    </Button>
  );
}

export function NextActionCard({
  status,
  label,
  sentence,
  explanation,
  children,
  primary,
  secondary,
  deadline,
  density = 'regular',
  saving = false,
  loading = false,
  className,
  id,
  style,
  ref,
  ...rest
}: NextActionCardProps) {
  if (loading) {
    return (
      <section
        ref={ref} id={id} style={style}
        aria-busy="true"
        className={['mds-next-action-card', 'mds-next-action-card--skeleton', className].filter(Boolean).join(' ')}
        data-ds-check="next-action-card"
        {...rest}
      >
        <span className="mds-next-action-skeleton-badge" aria-hidden="true" />
        <span className="mds-next-action-skeleton-line" aria-hidden="true" />
        <span className="mds-next-action-skeleton-line mds-next-action-skeleton-line--short" aria-hidden="true" />
        <span className="mds-next-action-skeleton-button" aria-hidden="true" />
      </section>
    );
  }

  return (
    <section
      ref={ref} id={id} style={style}
      role="region"
      aria-label={t('nextAction.region')}
      className={['mds-next-action-card', density === 'large' ? 'mds-next-action-card--large' : '', className]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="next-action-card"
      {...rest}
    >
      {/* ت8 (القرار 23, B3): the card's label line — its own name in
          brand-signal-text caption-strong ABOVE the badge: Micro's
          terracotta voice in delivery's most important card. No label,
          no line — the P7 screens that name the section around the
          card keep the card as it was. */}
      {label ? <span className="mds-next-action-label mds-type-caption-strong">{label}</span> : null}
      <StatusBadge tone={status.tone} label={status.label} icon={status.icon} />
      <h3 className="mds-next-action-sentence mds-type-title-section">
        {/* R3 (check 21): the step sentence («الجلب 27/11/2026 الساعة
            7:30 ص») — its date/time digits ride the shared LTR isolation
            like the explanation below; the Arabic words stay outside it. */}
        {IsolatedText({ text: sentence })}
      </h3>
      {/* R3 (check 21): the explanation sentence («الجلب 11:30 ص من …») —
          its time digits ride the shared LTR isolation. */}
      {explanation ? (
        <p className="mds-next-action-explanation mds-type-body">{IsolatedText({ text: explanation })}</p>
      ) : null}
      {children}
      {primary ? (
        <div className="mds-next-action-buttons">
          {actionButton(primary, density, saving)}
          {secondary ? actionButton(secondary, density) : null}
        </div>
      ) : secondary ? (
        <div className="mds-next-action-buttons">{actionButton(secondary, density)}</div>
      ) : null}
      {deadline ? <span className="mds-next-action-deadline mds-type-caption">{deadline}</span> : null}
    </section>
  );
}

/** §2.2.6's suggestion section — exported for the lab and the app to
 *  build inside the card's children slot. */
export function SuggestionWell({ section }: { section: SuggestionSection }) {
  return (
    <Well className="mds-next-action-suggestion">
      <span className="mds-next-action-suggestion-sentence mds-type-body-strong">{section.sentence}</span>
      {section.rows && section.rows.length ? (
        <KeyValueList
          items={section.rows.map((r) => ({ label: r.label, value: r.value }))}
        />
      ) : null}
      {section.approve ? (
        <Button
          variant="secondary"
          size="sm"
          className="mds-next-action-suggestion-approve"
          onPress={section.approve.onPress}
        >
          {section.approve.label}
        </Button>
      ) : section.ownSentence ? (
        <span className="mds-next-action-suggestion-own mds-type-caption">{section.ownSentence}</span>
      ) : null}
    </Well>
  );
}
