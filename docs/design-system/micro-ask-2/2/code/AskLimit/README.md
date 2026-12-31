# AskLimit

الحالة: مسودة

صفه في جدول تغطية المكوّنات (الجزء 20 من `docs/design-system/DESIGN-STANDARD-4.0.md`، الصف 12).

## ASK-2: الحد اليومي

`count` = أجوبة المساعد الذكي الباقية اليوم. أكثر من 3: لا شيء. من 3 إلى 1:
سطر صغير تحت الجواب. 0: انتهت، ومتى تعود (`time`)، وما بقي يعمل.

```tsx
<AskAnswer explanation={{ state: 'unavailable', children: <AskLimit count={0} time="غداً الساعة 12:00 ص" /> }}>…</AskAnswer>
```
