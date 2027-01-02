/**
 * StartCard.types.ts — بطاقتا البداية (micro-final/2-start §11.1).
 *
 * شكلان من بطاقة واحدة (Decision 87):
 * - `choice`: خيار «ماذا تريد؟» (J05) — ارتفاع أدنى 104، رسم 60
 *   على البداية، الاسم title-card، سطر label بلون text-secondary،
 *   ومربع اختيار 24 عند النهاية. المختار: خلفية brand-selected-bg
 *   وحد 2 بلون brand-text. البطاقة كلها تُضغط.
 * - `tile`: بلاطة «من أين تحب أن تبدأ؟» (J07) — ارتفاع أدنى 172،
 *   الرسم أعلى والنص أسفل.
 * الرسم عبر خاصية art (SVG كما هو من art/)؛ الوصف للقارئ
 * من label + line.
 */
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
export type StartCardVariant = 'choice' | 'tile';
export interface StartCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onPress'> {
    /** ضغطة البطاقة كلها — عبر use-press كما Tile (23.2). */
    onPress?: () => void;
    /** الشكل: choice (J05) أو tile (J07) — الافتراضي choice. */
    variant?: StartCardVariant;
    /** اسم البطاقة («صاحب مشروع») — title-card. */
    label: string;
    /** السطر الشارح («افتح مشروعك وادِر فلوسك») — label بلون text-secondary. */
    line: string;
    /** الرسم (SVG من art/ كما هو) — 60 في choice وأعلى في tile. */
    art: ReactNode;
    /** المختار (choice فقط): خلفية brand-selected-bg وحد 2 brand-text. */
    selected?: boolean;
    /** React 19 ref-as-prop على جذر الزر. */
    ref?: Ref<HTMLButtonElement>;
}
