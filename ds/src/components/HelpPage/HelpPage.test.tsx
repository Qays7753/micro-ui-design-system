import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { HelpPage } from './index';

afterEach(cleanup);

const items = [
  { q: 'السؤال الأول', a: 'الجواب الأول' },
  { q: 'السؤال الثاني', a: 'الجواب الثاني' },
  { q: 'السؤال الثالث', a: 'الجواب الثالث' },
];

function setup() {
  const on = { ask: vi.fn(), contact: vi.fn() };
  const view = render(
    <HelpPage
      askTitle="اسأل مايكرو" askCaption="اكتب سؤالك" onAsk={on.ask}
      questionsTitle="يسألون كثيراً" items={items}
      contactTitle="لم تجد جوابك؟" contactLabel="تواصل معنا" contactCaption="على واتساب" onContact={on.contact}
    />,
  );
  const questions = () => Array.from(view.container.querySelectorAll<HTMLButtonElement>('.mds-help-faq__q'));
  const answers = () => Array.from(view.container.querySelectorAll('.mds-help-faq__a')).map((p) => p.textContent);
  return { ...view, on, questions, answers };
}

describe('HelpPage', () => {
  test('واحد مفتوح في المرة: الثالث أولًا، فتح الأول يغلقه، والضغط الثاني يغلق الأول', () => {
    const { questions, answers } = setup();
    expect(answers()).toEqual(['الجواب الثالث']);
    expect(questions().map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'false', 'true']);

    fireEvent.click(questions()[0]);
    expect(answers()).toEqual(['الجواب الأول']);
    expect(questions().map((b) => b.getAttribute('aria-expanded'))).toEqual(['true', 'false', 'false']);

    fireEvent.click(questions()[0]);
    expect(answers()).toEqual([]);
    expect(questions().every((b) => b.getAttribute('aria-expanded') === 'false')).toBe(true);
  });
});
