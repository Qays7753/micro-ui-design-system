// host-check entry — the empty app mounts components from the INSTALLED
// package only: '@micro/ds' (JS) and '@micro/ds/styles.css' (CSS).
// Nothing is imported from ds/sim or ds/lab and no alias reaches ds/src.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@micro/ds/styles.css';
import { App } from './App';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
