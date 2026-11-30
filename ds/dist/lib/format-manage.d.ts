/** The manage money modes (ب1): detailed = 3 decimals always;
 *  compact = integers bare, fractions at 3. */
export type ManageMoneyMode = 'detailed' | 'compact';
/** The manage period kinds (§1.1; ج2's picker offers week/month/year/
 *  since-the-start — `day` is the single-day form). */
export type ManagePeriodKind = 'day' | 'week' | 'month' | 'year';
/** The age keys of R-19 (typed — no template unions in ArKey). */
export type ManageAgeKey = 'a.today' | 'l.age_day1' | 'l.age_day2' | 'l.age_days' | 'l.age_days_many' | 'l.age_week2' | 'l.age_weeks' | 'l.age_month1' | 'l.age_month2' | 'l.age_months' | 'l.age_months_many';
/** What formatManageAge returns: the dictionary key plus the {n}
 *  variable it needs (absent for the word-only forms). */
export interface ManageAge {
    readonly key: ManageAgeKey;
    readonly vars?: {
        readonly n: number;
    };
}
/** The age rendered through t() — the convenience the app (and the
 *  tests) read; the key+vars form stays the source of truth. */
export declare function manageAgeText(age: ManageAge): string;
/** formatManageMoney — the number alone, no unit (§1.1). */
export declare function formatManageMoney(value: string | number, mode?: ManageMoneyMode): string;
/** formatManageDate — «05/03/2026» with leading zeros (§1.1). */
export declare function formatManageDate(iso: string): string;
/** formatManagePeriod — the four range forms (§1.1). The week's whole
 *  range is ONE string; the render side wraps it in a single LTR
 *  isolation (the spec's own instruction). */
export declare function formatManagePeriod(period: {
    kind: ManagePeriodKind;
    start: string;
    end?: string;
}): string;
/** formatManageAge — R-19's table: the key and its {n} variable (§1.1).
 *  0 today · 1/2 fixed words · 3–10 days · 11–13 days-many · 14–55
 *  weeks (2 fixed, 3–7 with n) · 56+ months (1/2 fixed, 3–10 and 11+
 *  with n). */
export declare function formatManageAge(days: number): ManageAge;
