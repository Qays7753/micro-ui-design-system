/**
 * اسأل — المحادثات السابقة (المهمة 50): ورقة detail فوق المحادثة —
 * «محادثة جديدة» أولًا ثم محادثات الجلسة، والضغط يستعيدها.
 */
import { useState } from 'react';
import { Sheet, ObjectRow, PlusIcon } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: المحادثات السابقة';

const CHATS: ReadonlyArray<{ first: string; at: string }> = [
  { first: 'كم بعت هذا الأسبوع؟', at: 'اليوم 11:20 ص' },
  { first: 'سجّل مصروف 12 دينارًا للخيوط', at: 'اليوم 10:15 ص' },
  { first: 'من عليه دين لي؟', at: 'أمس 4:30 م' },
];

export default function AskPreviousChatsScreen() {
  const [resumed, setResumed] = useState<string | null>(null);
  return (
    <Sheet variant="detail" label="المحادثات السابقة" onDismiss={() => setResumed(null)}>
      <ObjectRow label="محادثة جديدة" leading={<PlusIcon size={20} />} onPress={() => setResumed('جديدة')} />
      {CHATS.map((c) => (
        <ObjectRow
          key={c.first}
          label={c.first}
          caption={c.at}
          selected={resumed === c.first}
          onPress={() => setResumed(c.first)}
        />
      ))}
      {resumed ? (
        <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>
          استعدت «{resumed}».
        </p>
      ) : null}
    </Sheet>
  );
}
