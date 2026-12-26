/**
 * StartArt.tsx — لوحة الرسم في شاشات الدخول.
 *
 * - `welcome`: شبكة من سبعة أجزاء، كل جزء رسم مستقل يملأ خانته بلون
 *   خلفيته، فلا يظهر بينها ولا حولها فراغ. دورة واحدة من 10 ثوانٍ.
 * - غيرها: رسم واحد بعرض الشاشة. الخلفية والأرضية تمتدان إلى الحافتين.
 * - الرسم يصغر كاملاً ويقف على أرضه. لا يُقص.
 * - `paused` يجمّد كل جزء في مكانه فوراً، و«تقليل الحركة» يعرض الرسم ثابتاً.
 *
 * زر الرجوع فوق اللوحة من الشاشة، لا من هنا.
 */
import { BAND_ART, WELCOME_TILES } from './StartArt.art';
import type { StartArtProps } from './StartArt.types';
import './StartArt.css';

export function StartArt({
  scene,
  label,
  space = 'default',
  paused = false,
  projectName,
  className,
  ref,
  ...rest
}: StartArtProps) {
  const classes = [
    'mds-start-art',
    scene === 'welcome' ? 'mds-start-art--welcome' : 'mds-start-art--band',
    `mds-start-art--${scene === 'welcome' ? 'tiles' : scene}`,
    `mds-start-art--space-${space}`,
    paused ? 'mds-start-art--paused' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} ref={ref} className={classes} role="img" aria-label={label}>
      {scene === 'welcome' ? (
        WELCOME_TILES.map(({ part, svg }) => (
          <div
            key={part}
            className={`mds-start-art-tile mds-start-art-tile--${part}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ))
      ) : (
        <div key={scene} className="mds-start-art-frame">
          <div dangerouslySetInnerHTML={{ __html: BAND_ART[scene] }} />
          {/* conf98 جولة التطابق (نموذج J06): اسم المشروع على
           * بطاقة الصندوق في رسم «project» — طبقة نص فوق
           * موضع البطاقة، يتغير مع كتابة المستخدم. */}
          {scene === 'project' && projectName ? (
            <span className="mds-start-art-project-name">{projectName}</span>
          ) : null}
        </div>
      )}
    </div>
  );
}
