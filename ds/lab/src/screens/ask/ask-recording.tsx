/**
 * اسأل — التسجيل (المهمة 50، القرار 86): الضغطة الطويلة على الشعار فتحت
 * المحادثة وبدأ التسجيل وحده — الشعار نفسه هو الموجة يتبع الصوت،
 * والكلام الحي يصل نصًا.
 */
import { useState } from 'react';
import { AskPanel, AskUserMessage, AskAnswer, MicroLogo } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: تسجيل';

export default function AskRecordingScreen() {
  const [key, setKey] = useState(0);
  return (
    <AskPanel
      key={key}
      label="ورشة الياسمين للخياطة"
      caption="من: المالية"
      recording
      capture
      transcript="كم بعت هذا الأسبوع من الخياطة"
      onRecordingChange={(on, reason) => { if (!on && reason === 'ended') setKey((k) => k + 1); }}
      onHistory={() => setKey((k) => k + 1)}
      onDismiss={() => setKey((k) => k + 1)}
    >
      <AskUserMessage label="كم صافي الشهر؟" />
      <AskAnswer mark={<MicroLogo size={24} motion="answer" />}>
        <p>صافي هذا الشهر — حتى الآن.</p>
      </AskAnswer>
    </AskPanel>
  );
}
