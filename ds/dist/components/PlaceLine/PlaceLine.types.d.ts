/**
 * PlaceLine.types.ts — props of the market's place line (MICRO-MARKET-2.0
 * §1.3, S01; design-kit/13-market `.cy`).
 *
 * The market row's START tool: the place («كل الأردن» with `map-pin` and a
 * caret) that opens the city choice (M-08). It sits in `ToolRow`'s `start`
 * slot; the row itself stays a ToolRow composition (the spec: «صف السوق
 * وصف «الطلبات» تركيب واحد: ToolRow تركيب، لا مكوّن»). Free design-value
 * props banned (23.18).
 */
import type { ButtonHTMLAttributes, Ref } from 'react';
export interface PlaceLineProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress'> {
    /** The place as the app keeps it: «كل الأردن» until a city is chosen,
     *  then the city's name. The app owns the word and the saving (§1.3). */
    label: string;
    /** Fired on release unless the press was cancelled (moved > 8px) — the
     *  app opens the city choice (M-08) and re-renders the page with it. */
    onPress: () => void;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
}
