/* App.tsx — التطبيق الفارغ (الجزء 1): كل مكوّن مصدَّر من @micro/ds بحالته
 * الافتراضية، موزّعاً على صفحات متوازية (`?page=`). كل صفحة قائمة
 * `Case` واحدة؛ مع كل مكوّن يتحرك أو يُفتح زر تشغيل `hc-trigger-*`.
 * محتوى العيّنات عربي ثابت ومطابق لما يعرضه المختبر/المحاكاة حيث أمكن،
 * بلا أي استيراد من ds/sim أو ds/lab. */
import { useState } from 'react';
import { pages } from './pages/pages';

export function App() {
  const [page, setPage] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('page');
    return q && pages.some((p) => p.id === q) ? q : pages[0]!.id;
  });

  const current = pages.find((p) => p.id === page) ?? pages[0]!;

  return (
    <div data-hc-app={current.id}>
      <nav data-hc-nav aria-label="صفحات الفحص">
        {pages.map((p) => (
          <a
            key={p.id}
            href={`?page=${p.id}`}
            data-hc-nav-link={p.id === page ? 'current' : 'other'}
            onClick={(e) => {
              e.preventDefault();
              setPage(p.id);
              window.history.replaceState(null, '', `?page=${p.id}`);
            }}
          >
            {p.title}
          </a>
        ))}
      </nav>
      <main data-hc-main>{current.render()}</main>
    </div>
  );
}
