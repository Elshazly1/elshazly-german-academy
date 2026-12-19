# Elshazly German Academy v5.0 — Android Edition

تمت إعادة تجهيز التطبيق من الأساس ليكون متوافقاً تماماً مع **Android APK (Capacitor 6)** مع الحفاظ على كامل المحتوى التعليمي (`v4.0`):
- **ملف CSS مستقل للأندرويد (`www/css/android.css`)** يدعم `safe-area-inset-*`، أحجام أزرار مناسبة للمس (`>= 40px`)، ومنع القفز العشوائي (`overscroll-behavior-y: contain`).
- **أيقونة تشغيل أصلية (`1024×1024` + `192/512`)** وشاشة افتتاحية **`1080×1920`** بتميمة البومة وشريط ألوان العلم الألماني.
- **سكربت `scripts/configure_android.py`** يثبّت الأيقونات في جميع مجلدات `mipmap-*` ويضيف أذونات الميكروفون `RECORD_AUDIO` تلقائياً.
- **مسار GitHub Actions جاهز (`.github/workflows/build-android.yml`)** لتوليد ملف **`app-debug.apk`** فعلياً (وملف **Release APK / AAB** عند إضافة مفاتيح التوقيع).

## تشغيل البناء للحصول على APK
1. ارفع كل الملفات (بما فيها المجلد المخفي `.github`) إلى مستودع جديد على **GitHub**.
2. افتح تبويب **Actions** ← **`Build Elshazly German Academy APK (v5.0)`** ← **`Run workflow`**.
3. حمّل **`Elshazly-German-Academy-v5-Debug-APK`** وثبّت **`app-debug.apk`** على هاتفك.
