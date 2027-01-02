/**
 * J06 — ما اسم مشروعك؟ (المهمة 50): الحقل بلا عنوان مكرر فوقه والتلميح
 * تحته، والرسم StartArt «project» عليه الاسم المكتوب حياً، و«أنشئ
 * المشروع» يعمل حين يُكتب اسم — يتحول إلى «يُنشأ…» ثم شاشة البداية.
 */
import { useState } from 'react';
import { StartArt, TextField, InlineBanner, Button } from '@micro/ds';
import { StartScreen, ScreenTitle, BackOver } from './start-parts';

export const SCREEN_NAME = 'البداية: اسم المشروع';

export default function StartProjectNameScreen() {
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="project" mode="shrink" label={`صندوق فيه منتجات متنوعة، وعليه اسم مشروعك: ${name.trim() || 'اسم مشروعك'}`} projectName={name.trim()} />}
      back={<BackOver onBack={() => setDone(false)} />}
      fixed={(
        <Button
          disabled={name.trim().length === 0 || creating}
          aria-busy={creating || undefined}
          onPress={() => { setCreating(true); window.setTimeout(() => { setCreating(false); setDone(true); }, 600); }}
        >
          {creating ? 'يُنشأ…' : 'أنشئ المشروع'}
        </Button>
      )}
    >
      <ScreenTitle>ما اسم مشروعك؟</ScreenTitle>
      <TextField label=" " placeholder="اسم مشروعك" value={name} maxLength={40} onChange={setName} />
      <p className="mds-type-caption" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>يراه السائق حين تحجز معه.</p>
      {done ? <InlineBanner tone="done" label="أُنشئ المشروع. هذه أول شاشتك." /> : null}
    </StartScreen>
  );
}
