# كل حالة، بشكلها ومكوّنها

رقم الصورة هو اسمها في `images/`.

| البند | الحالة | المكوّن | الصورة |
|---|---|---|---|
| 9 البداية | فات موعده | `AskPanel notice` بـ`tone: 'waiting'` | s01، s06 |
| | مهم اليوم | `notice` | s02، s04 (المبالغ مخفية) |
| | لا شيء مهم، ومشروع جديد | بلا `notice` | s03، s05 |
| | أثناء الكتابة، ولا إنترنت | يغيب السطر، ويبقى | s07، s08 |
| 10 الإذن | أول مرة | `AskConsent variant="assistant"` | k01 |
| | وافق سابقاً | مع `returned` | k02 |
| | من الميكروفون | مع `voice` | k03 |
| | يُحفظ، وتعذّر، ولم يوافق | `busy`، و`explanation.state="failed"`، وأرقام بلا رأي | k04، k05، k06 |
| | الخصوصية | `Toggle` + `ObjectRow` | k07، k08 |
| 11 الحد | بقي 3 أو 2 أو 1 | `AskLimit count` | l01، l02، l03 |
| | انتهى، سؤال رقم | `explanation={{ state: 'unavailable', children: <AskLimit count={0} time /> }}` | l04 |
| | انتهى، استشارة | مثله، بعد أرقام المشروع | l05 |
| 13 محادثة سابقة | رقم | `AskAnswer stale` | t01، t05 (المبالغ مخفية) |
| | رأي | مثله مع `variant="opinion"` | t02 |
| | بعد «احسبه الآن» | `stale` بلا `onPress`، وجواب جديد تحته | t03 |
| | بلا رقم | بلا `stale` | t04 |
| | القائمة | `Sheet` + `ObjectRow` | t06 |
| 6ج التكرار | مصروف، وبيع | `AskDraftCard previous` | u01، u02، u03 (المبالغ مخفية) |
| | سُجّلت، وأُلغيت | `state="saved"`، `state="cancelled"` | u04، u05 |
| 16 التذكّر | يسأل، ويعدّل، ونص طويل | `AskConsent variant="remember"` | m01، m02، m07 |
| | يُحفظ، وتعذّر، وحُفظ، ولا | `busy`، `state` | m03، m04، m05، m06 |
| | القائمة، والمساعد متوقف | `AskPoints layout="list"` | m08، m13 |
| | فارغة، وتعذّر | `EmptyState`، `ErrorState` | m09، m12 |
| | حذف سطر، وحذف الكل | `Toast` مع «تراجع»، `ConfirmSheet` | m10، m11 |
| 17 التحسين | لا يعرف الجواب | `AskReplies` + `Button variant="text"` | i01 |
| | ما سيُرسل، وتعديله | `AskConsent variant="improve"` | i02، i03 |
| | يُرسل، وتعذّر، وأُرسل | `busy`، `state` | i04، i05، i06 |
