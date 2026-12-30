/**
 * MICRO-R8 (البند 4، C16–C17): قسم «الخصوصية» في إعدادات التطبيق — مفتاح
 * «المساعد الذكي» بكلمته في الحالتين، واختياره يُحفظ في الحالة (إذن مرة
 * واحدة للحساب) ويسري فوراً على شاشة «اسأل».
 */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { SimProvider, useSim } from '../../state/store';
import { AppSettingsScreen } from './SettingsScreens';

afterEach(cleanup);

function renderSettings() {
  function Probe() {
    const s = useSim();
    return <output data-sim-probe="">{s.ui.settingsEdits.assistant ?? 'none'}</output>;
  }
  render(
    <SimProvider>
      <AppSettingsScreen />
      <Probe />
    </SimProvider>,
  );
}

const consentText = () => document.querySelector('[data-sim-probe]')?.textContent ?? '';
const toggle = () => screen.getByRole('switch', { name: /المساعد الذكي/ }) as HTMLInputElement;

describe('الخصوصية — المساعد الذكي (MICRO-R8 C16–C17)', () => {
  test('متوقف: «متوقف. لا يُرسل شيء.» — وتشغيله يحفظ الإذن للحساب ويغيّر الجملة، وأسئلة مشروعك تعمل في الحالتين', () => {
    renderSettings();
    // المفتاحان في قسم «الخصوصية»: المبالغ المخفية (كما كان) والمساعد الذكي
    expect(screen.getByText('ابدأ والمبالغ مخفية')).toBeTruthy();
    expect(screen.getByText('المساعد الذكي')).toBeTruthy();
    expect(screen.getByText('متوقف. لا يُرسل شيء.')).toBeTruthy();
    expect(screen.getByText('أسئلة مشروعك تعمل في الحالتين.')).toBeTruthy();
    expect(toggle().getAttribute('aria-checked')).toBe('false');
    expect(consentText()).toBe('none');
    fireEvent.click(toggle());
    expect(consentText()).toBe('granted');
    expect(toggle().getAttribute('aria-checked')).toBe('true');
    expect(screen.getByText('يُرسل نص السؤال الذي لا يفهمه مايكرو، وحده.')).toBeTruthy();
    expect(screen.queryByText('متوقف. لا يُرسل شيء.')).toBeNull();
    // الإيقاف من هنا مرة ثانية: يُحفظ «متوقفاً» لا «بلا إذن» — فلا بطاقة إذن بعده
    fireEvent.click(toggle());
    expect(consentText()).toBe('stopped');
    expect(screen.getByText('متوقف. لا يُرسل شيء.')).toBeTruthy();
    // المفتاح في قسم «الخصوصية» مع مفتاح المبالغ المخفية وحدهما
    const section = toggle().closest('[data-section-kind]') as HTMLElement | null;
    expect(section).not.toBeNull();
    expect(within(section!).getAllByRole('switch').length).toBe(2);
  });
});
