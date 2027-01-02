/* Lab-only asset modules (the library's env.d.ts declares *.svg alone):
   the photo of the crop specimen (FIX-LIBRARY 42) is a webp copy of the
   design kit's own photo. */
declare module '*.webp' {
  const src: string;
  export default src;
}
