/**
 * StepList.tsx — الخطوات المرقّمة لشاشات البداية (micro-final/2-start
 * §11.1، القرار 87 — دفعة 0.21.0).
 *
 * قائمة عمودية لشاشات «كيف» في رحلة الدخول (J04 وJ16): خطوة
 * في سطر — دائرة brand-anchor تحمل رقمها بخط Rubik، وكلماتها
 * بجانبها، وخط شعري يصل الخطوة بالتي تليها. الحالات الثلاث
 * (done/now/next) من الخطوة نفسها، والرقم من ترتيب القائمة —
 * الكلمات لا ترقم نفسها، وقارئ الشاشة يسمع «خطوات إنشاء الحساب،
 * 3 خطوات» ثم كل خطوة بموضعها.
 */
import { t } from '../../i18n/ar';
import { ToneDoneIcon } from '../../icons/ToneDoneIcon';
import type { StepListProps, StepListStep, StepListStepState } from './StepList.types';
import './StepList.css';

/** حالات الخطوة الثلاث — الافتراضي next (§11.1 «بحالات»). */
function stateOf(step: StepListStep): StepListStepState {
  return step.state ?? 'next';
}

export function StepList({ items, label, marks = false, ref, ...rest }: StepListProps) {
  return (
    <ol
      ref={ref}
      className="mds-step-list"
      aria-label={`${label} · ${t('steps-count', { n: items.length })}`}
      {...rest}
    >
      {items.map((step, i) => {
        const st = stateOf(step);
        return (
          <li
            key={i}
            className={`mds-step-list-item mds-step-list-item--${st}`}
            aria-current={st === 'now' ? 'step' : undefined}
          >
            <span
              className={`mds-step-list-circle${marks ? ' mds-step-list-circle--mark' : ''}`}
              data-state={st}
              aria-hidden="true"
            >
              {marks ? (
                st === 'done' ? (
                  <ToneDoneIcon size={16} />
                ) : st === 'now' ? (
                  <span className="mds-step-list-dot" />
                ) : null
              ) : (
                i + 1
              )}
            </span>
            {/* conf98 جولة التطابق (نموذج 2-start): عنوان الخطوة
             * وسطرها الثانوي عنصران منفصلان — كل واحد نص مستقل
             * قابل للقياس. */}
            <span className="mds-step-list-label">
              <span className="mds-step-list-heading">{step.label}</span>
              {step.line ? (
                <span className="mds-step-list-line">{step.line}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
