/**
 * J16 — افتح مايكرو من Chrome (المهمة 50): ثلاث خطوات بسطر ثانٍ،
 * و«انسخ الرابط» يصير «نُسخ الرابط» مع ✓ لثانيتين، و«أكمل التصفّح هنا».
 */
import { useState } from 'react';
import { StartArt, Button, StepList, CopyIcon, ToneDoneIcon } from '@micro/ds';
import { StartScreen, ScreenTitle, ScreenLine, BackOver, TextLinks } from './start-parts';

export const SCREEN_NAME = 'متصفح داخلي';

export default function StartBrowserScreen() {
  const [copied, setCopied] = useState(false);
  return (
    <StartScreen
      art={<StartArt scene="browser" mode="shrink" label="الانتقال من تطبيق آخر إلى المتصفح" />}
      back={<BackOver onBack={() => setCopied(false)} />}
      fixed={(
        <>
          <Button
            leading={copied ? <ToneDoneIcon /> : <CopyIcon />}
            onPress={() => { setCopied(true); window.setTimeout(() => setCopied(false), 2000); }}
          >
            {copied ? 'نُسخ الرابط' : 'انسخ الرابط'}
          </Button>
          <TextLinks items={[{ label: 'أكمل التصفّح هنا', onPress: () => setCopied(false) }]} />
        </>
      )}
    >
      <ScreenTitle>افتح مايكرو من Chrome</ScreenTitle>
      <ScreenLine>أنت داخل تطبيق آخر، وGoogle لا يقبل الدخول منه.</ScreenLine>
      <StepList
        size="lg"
        label="خطوات فتح مايكرو"
        items={[
          { label: 'انسخ الرابط' },
          { label: 'افتح الإنترنت في هاتفك', line: 'Chrome أو Safari.' },
          { label: 'الصق الرابط وادخل', line: 'تكمل من الصفحة نفسها.' },
        ]}
      />
    </StartScreen>
  );
}
