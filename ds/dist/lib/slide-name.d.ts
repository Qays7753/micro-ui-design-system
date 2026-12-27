/** مدة المشي: ثابتة السرعة، ولها حد أدنى حتى لا يخطف الاسم القصير. */
export declare function slideDuration(px: number, way: 'forward' | 'back'): number;
/** يراقب اسماً واحداً. الجذر يقص، وأول ابن فيه هو النص. يرجع دالة الإيقاف. */
export declare function observeSlideName(root: HTMLElement): () => void;
