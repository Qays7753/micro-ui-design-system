/**
 * press-log — البند 256 (DIAGNOSIS-PHONE): قانون المختبر «كل ضغطة تترك
 * أثراً مرئياً». العيّنات التي كانت تُمرّر معالجاً فارغاً (‏onPress={() => {}}
 * في بطاقة أو زر بلا وظيفة في المختبر) تكتب آخر ضغطة في سطر نتيجة تحت
 * العيّنة، فيقرأ فحص ds-lab-live الأثرَ أثراً حقيقياً. العدّاد يتزايد مع
 * كل ضغطة حتى تختلف الضغطة الثانية عن الأولى (نصّ واحد متكرر لا يُعدّ
 * تغييراً)، والاسم في النص ليختلف أثرُ عنصرين يشتركان في النوع.
 */
import { useState } from 'react';

export function usePressLog(prefix = 'آخر ضغطة') {
  const [entry, setEntry] = useState<{ label: string; n: number } | null>(null);
  const log = (label: string) => setEntry((now) => ({ label, n: (now?.n ?? 0) + 1 }));
  const text = entry ? `${prefix}: ${entry.label} (${entry.n})` : '';
  return [text, log] as const;
}

export function PressLog({ text }: { text: string }) {
  return text ? (
    <div className="lab-row lab-row--full" data-ds-check="lab-press-log">
      <span className="lab-label">{text}</span>
    </div>
  ) : null;
}
