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
import { BAND_ART, TILE_ART, WELCOME_TILES } from './StartArt.art';
import type { StartArtProps, StartArtTileScene } from './StartArt.types';
import './StartArt.css';
import { t } from '../../i18n/ar';

/** اسم المشروع داخل رسم «project»: النموذج J06 يرسم النص داخل
 *  الـSVG نفسه (text 15.5 وسط البطاقة 114×32 على وجه الصندوق) —
 *  فيتقلص مع الرسم كله على النوافذ القصيرة ولا يُقص الصندوق.
 *  بلا projectName يُحذف النص (المكتبة لا تخبز اسمًا تجريبيًا)،
 *  ومعه يُستبدل بعد تهريبه XML. */
function projectSvg(
  scene: 'account' | 'browser' | 'driver' | 'project' | 'review',
  projectName?: string,
): string {
  const svg = BAND_ART[scene];
  if (scene !== 'project') return svg;
  // البند 230 (ds-copy): نص الرسم الافتراضي من القاموس عبر t() لا قراءة
  // القاموس مباشرة — مسار 3ج.1 (overrideTexts) يمر على كل نصوص المكوّن.
  const seed = t('start.art.projectSeed');
  if (!projectName) {
    return svg.replace(new RegExp(`<text x="131"[^>]*>${seed}</text>`), '');
  }
  const escaped = projectName
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return svg.replace(seed, escaped);
}

const isTile = (scene: string): scene is StartArtTileScene => scene in TILE_ART;

export function StartArt({
  scene,
  label,
  mode = 'fixed',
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
    mode === 'fixed' ? '' : `mds-start-art--${mode}`,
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
      ) : isTile(scene) ? (
        <div
          className={`mds-start-art-tile mds-start-art-tile--${TILE_ART[scene].part} mds-start-art-tile--alone`}
          dangerouslySetInnerHTML={{ __html: TILE_ART[scene].svg }}
        />
      ) : (
        <div key={scene} className="mds-start-art-frame">
          {/* conf98 جولة التطابق (نموذج J06): اسم المشروع على
           * بطاقة الصندوق يُرسم داخل الـSVG نفسه (text 15.5 وسط
           * البطاقة 114×32 على وجه الصندوق) — فيتقلص مع الرسم
           * كله ولا يُقص الصندوق على النوافذ القصيرة. */}
          <div
            dangerouslySetInnerHTML={{ __html: projectSvg(scene, projectName) }}
          />
        </div>
      )}
    </div>
  );
}
