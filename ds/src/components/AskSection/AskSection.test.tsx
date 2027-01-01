import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Well } from '../Well/index';
import { AskSection } from './AskSection';

describe('AskSection (ASK-2، البند 4)', () => {
  it('العنوان يسمّي الجزء لقارئ الشاشة، وبلا عنوان لا اسم', () => {
    const { container } = render(<><AskSection label="قادمة">أ</AskSection><AskSection>ب</AskSection></>);
    expect(screen.getByRole('region', { name: 'قادمة' })).not.toBeNull();
    expect(container.querySelectorAll('.mds-ask-section')[1]?.getAttribute('aria-labelledby')).toBeNull();
  });

  it('list: سطح واحد، و«عرض الكل» داخله ويبلّغ التطبيق', () => {
    const onPress = vi.fn();
    const { container } = render(<AskSection layout="list" more={{ label: 'عرض الكل (8)', onPress }}><span>صف</span></AskSection>);
    expect(container.querySelectorAll('.mds-surface').length).toBe(1);
    const more = screen.getByRole('button', { name: 'عرض الكل (8)' });
    expect(more.closest('.mds-surface')).not.toBeNull();
    fireEvent.pointerDown(more, { button: 0, pointerId: 1 });
    fireEvent.pointerUp(more, { button: 0, pointerId: 1 });
    fireEvent.click(more);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('pair: المربعان في شبكة واحدة، و«عرض الكل» لا يظهر خارج القائمة', () => {
    const { container } = render(<AskSection layout="pair" more={{ label: 'عرض الكل', onPress: () => {} }}><Well>أ</Well><Well>ب</Well></AskSection>);
    expect(container.querySelectorAll('.mds-ask-section-pair > .mds-well').length).toBe(2);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('waiting: لون الانتظار على العنوان وحده', () => {
    const { container } = render(<AskSection label="فات موعدها" tone="waiting">أ</AskSection>);
    expect(container.querySelector('h3')?.className).toContain('--waiting');
  });
});
