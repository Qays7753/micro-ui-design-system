import { type MicroLogoOpeningMotion, type OpeningInput } from '../../lib/micro-logo';
import type { MicroLogoProps } from './MicroLogo.types';
/** خصائص <MicroLogo> نفسها، بعد أن حُسمت الحركة والمقاس. */
type OpeningProps = Omit<MicroLogoProps, 'motion' | 'size' | 'reduced' | 'to' | 'shape'> & Pick<OpeningInput, 'size' | 'reduced' | 'to'> & Record<'motion', MicroLogoOpeningMotion | 'none'>;
export declare function MicroLogoOpening({ motion, size, to, run, reduced, paused, at, rate, onEnd, splash, className }: OpeningProps): import("react").JSX.Element | null;
export {};
