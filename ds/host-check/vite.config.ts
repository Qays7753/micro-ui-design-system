// host-check build config — the empty app (Part 1): Vite + react only.
// No tailwind, no alias to ds/src, no import from ds/sim or ds/lab: the
// ONLY source of the library is the packed tarball installed by
// `npm pack` + `npm install` (public entries @micro/ds and
// @micro/ds/styles.css — the exact contract Micro's app will use).
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: 'dist' },
});
