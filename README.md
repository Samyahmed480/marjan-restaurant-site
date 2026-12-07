# مرجان — موقع مطعم مأكولات بحرية (نسخة تجريبية)

موقع تعريفي ثابت (HTML/CSS/JS بدون build) لمطعم مأكولات بحرية: عربي RTL أساسي مع تبديل إنجليزي فوري.

**Live:** https://samyahmed480.github.io/marjan-restaurant-site/

## المميزات
- عربي RTL + إنجليزي، تبديل فوري بدون إعادة تحميل (`localStorage` + `?lang=en`).
- منيو بتابات وأسعار وأوصاف، وبياناته كلها في ملف واحد.
- فروع بروابط اتجاهات على Google Maps.
- طلب على واتساب (زر عائم + زر لكل طبق + فورم بيبني رسالة واتساب).
- صور WebP بنسختين، سكيما `Restaurant`، وسم `meta` وOG.
- متجاوب من ٣٢٠px، ويحترم `prefers-reduced-motion`.

## التشغيل محليًا
```bash
python3 -m http.server 8000
# http://localhost:8000
```

## التعديل
| إيه | فين |
|---|---|
| الأطباق والأسعار والفروع | `assets/js/menu-data.js` |
| رقم الواتساب | أول `CONFIG` في `assets/js/app.js` |
| النصوص والترجمة | قاموس `I18N` في `assets/js/app.js` |
| الألوان والخطوط | `:root` في `assets/css/styles.css` |

## تنبيه
الأسعار والفروع والأرقام والإيميل **بيانات تجريبية** للعرض فقط. الصور من Wikimedia Commons بتراخيص حرة — التفاصيل في [CREDITS.md](CREDITS.md).

## ملفات إضافية
- `REPORT.md` — تحليل موقع مشابه (shrimpnation.com).
- `PROMPT.md` — بروبت جاهز لإعادة توليد موقع بنفس الروح.
