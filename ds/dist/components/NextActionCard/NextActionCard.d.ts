import type { NextActionCardProps, SuggestionSection } from './NextActionCard.types';
import './NextActionCard.css';
export declare function NextActionCard({ status, label, sentence, explanation, children, primary, secondary, deadline, density, saving, loading, className, id, style, ref, ...rest }: NextActionCardProps): import("react").JSX.Element;
/** §2.2.6's suggestion section — exported for the lab and the app to
 *  build inside the card's children slot. */
export declare function SuggestionWell({ section }: {
    section: SuggestionSection;
}): import("react").JSX.Element;
