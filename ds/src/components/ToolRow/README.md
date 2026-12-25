# ToolRow

الحالة: مسودة 0.21.0 (micro-r3-2/1-orders + micro-r3-2/3-market §1.3، القرارات 87–90)

صف الأدوات — صف واحد للتقويم والقائمة في «الطلبات»، وهو نفسه صف السوق.

## متى تُستخدم

- «الطلبات»: تحت الشريط، ثابت في الوضعين (التقويم والقائمة). المكان والمقاس والترتيب نفسه، ويتغير زر واحد فقط (أيقونته): التبديل.
- السوق (§1.3): المكان في بداية الصف، ومن النهاية المحفوظة ثم إعلاناتي وعليها العدد ثم «+» الممتلئ.

## الشكل

- من البداية (يمين RTL): «السهمان والشهر» في الطلبات، أو المكان («كل الأردن» مع `map-pin` وسهم) في السوق. ثم الأزرار («+» الممتلئ، «المنتجات»).
- «التبديل» في نهاية الصف (آخر اليسار): `list-bullets` و«اعرض كقائمة» في وضع التقويم، و`calendar-blank` و«اعرض كتقويم» في وضع القائمة.
- اللمس 48 والظاهر 40 في كل زر (IconButton ببلاطه 40 داخل لمس 48)، والصف 56 (اللمس 48 و4 فوقه وتحته).
- الصف كله سطر واحد ظاهر على 320 و360: لا تمرير ولا التفاف أبداً (design-kit/6-orders O01/O02 — «11/2026» والسهمان والأزرار الثلاثة تتسع كلها على السطر).

## الخصائص (23.18)

`start` (أداة البداية: مبدّل الشهر أو المكان)، `tools` (الأزرار بعده بالترتيب)، `end` (مجموعة النهاية المثبتة على حافتها). لا قيم تصميم حرة.

## حالات القائمة (9.0)

`ToolRow.states.ts`: default، calendarMode، listMode، marketRow، wrapped320.

## مثال

```tsx
import { ToolRow, IconButton } from '@micro/ds';

<ToolRow
  aria-label="أدوات الطلبات"
  start={
    <>
      <IconButton label="الشهر السابق" onPress={prev}><BackIcon /></IconButton>
      <span className="mds-type-label-strong">ديسمبر</span>
      <IconButton label="الشهر التالي" onPress={next}><ForwardIcon /></IconButton>
    </>
  }
  tools={[
    <IconButton variant="primary" label="أضف طلباً" onPress={add}><PlusIcon size={20} /></IconButton>,
    <IconButton variant="secondary" label="المنتجات" onPress={products}><CategoryStoreIcon size={20} /></IconButton>,
  ]}
  end={[
    <IconButton variant="secondary" label="اعرض كقائمة" onPress={toList}><ViewListIcon size={20} /></IconButton>,
  ]}
/>
```
