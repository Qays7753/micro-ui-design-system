# ListingStatusBadge — شارة حالة العرض

> **قديم** — بانتظار قرار المالك بالأرشفة (القسم 5 من ROUND-FIX، 31/12/2026)؛ لا يُستعمل في موضع جديد، ولا يُصلَح.

الحالة: مسودة

حالة عرض المورد في قائمته وتفاصيله، وفق مواصفات الدفعة الثانية §5.7: قيد المراجعة / معتمد / مرفوض، والرفض يصحبه سببه دائمًا.

## متى يُستخدم
- قائمة عروض المورد وتفاصيلها.

## متى لا يُستخدم
- شبكة السوق للمتصفحين.

## الخصائص
| الخاصية | القيم | ملاحظة |
|---|---|---|
| `tone` | `waiting` · `done` · `rejected` | الحالة |
| `caption` | نص | سبب الرفض — إلزامي مع rejected (ق1) |

الرفض بلا سبب يرمي خطأ في التطوير.

## حالات السوق التسع (2.1.10 — A9)

`state`† يحمل الحالة بنغمتها وأيقونتها (Bold 14)، **والتسمية من التطبيق** في `label`† (جدول 3.1 في المواصفة):

| الحالة | النغمة | الأيقونة (Phosphor) |
|---|---|---|
| مسودة (`draft`) | `neutral` | `PencilSimple` |
| قيد المراجعة (`inReview`) | `info` | `HourglassSimple` |
| يحتاج تعديلاً (`needsEdits`) | `waiting` | `NotePencil` |
| مرفوض (`rejected`) | `problem` | `XCircle` |
| منشور (`published`) | `done` | `CheckCircle` |
| يحتاج تأكيد التوفر (`needsAvailability`) | `waiting` | `ClockCountdown` |
| مخفي لعدم التأكيد (`hiddenUnconfirmed`) | `waiting` | `EyeSlash` |
| موقوف (`paused`) | `neutral` | `PauseCircle` |
| موقوف من الإدارة (`pausedByAdmin`) | `problem` | `Prohibit` |

**ق1 (كما كان):** «يحتاج تعديلاً» و«مرفوض» و«موقوف من الإدارة» ترفض بلا `caption` — السبب تحت الشارة إلزامي. الشكل الثلاثي القائم (`tone`) كما هو بلا `state`.

```tsx
<ListingStatusBadge state="needsEdits" label="يحتاج تعديلاً" caption="الصور غير واضحة" />
```
