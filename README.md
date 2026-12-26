# مدى · رحلة المليون | Mada Trader

لعبة تجارة عربية فردية. ابدأ برصيد افتراضي، وازن بين وقت العمل وسعر الشراء وتكلفة التذاكر وحاول بلوغ المليون خلال 30 يومًا. راجع قيمة المخزون قبل الانتقال بين المدن العشر. تعرض اللعبة محاكاة محلية للمنشورات والترتيب.

Mada is an Arabic trading game with a 30-day challenge. Work a shift, compare prices across cities, buy inventory, and plan a route that covers transport costs. Try the project and shipping menus to diversify your fictional income.

The public version uses local skyline illustrations instead of the original embedded photography. The icon notices in index.html and THIRD_PARTY_NOTICES.txt apply to the Lucide and Feather artwork.

## التشغيل | Run

نزّل **Code → Download ZIP**. فك الضغط وافتح **index.html** مع إبقاء باقي الملفات في المجلد نفسه. اللعبة تحفظ على المتصفح الحالي فقط. مسح بيانات الموقع يمسح التقدّم.

Open **index.html** from an extracted copy. For stable browser storage, you can instead run the following from the project directory, then open http://127.0.0.1:8080 in a modern browser.

~~~sh
python3 -m http.server --bind 127.0.0.1 8080
~~~

No build step or external requests. Use **node --test game.test.js** with Node 18+ for rules and menu checks using a simulated DOM. Graphics, touch interaction and sound require a real device check.

## Contributing

Report the browser, steps, and expected result using a new game. Avoid sharing save data. Please include a test for any change to game rules. Original code is available under [Apache-2.0](LICENSE).
