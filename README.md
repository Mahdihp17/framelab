# FrameLab — Homepage v2

نسخه دوم صفحه اصلی FrameLab با Astro، HTML و CSS اختصاصی، راست‌چین و واکنش‌گرا.

## موارد جدید

- فونت Vazirmatn از Google Fonts
- بخش مادهای بازی‌ها
- بخش بهینه‌سازی PC برای سیستم‌های ضعیف و متوسط
- مرکز دسته‌بندی خطاهای ویندوز و بازی
- پیوند کامیونیتی به GitHub Discussions
- بخش حمایت مالی با محل آماده اتصال به لینک اختصاصی CoffeeBede
- تنظیم آماده GitHub Pages برای `Mahdihp17/framelab`

## انتشار نسخه جدید

1. فایل ZIP را استخراج کنید.
2. محتویات پوشه `framelab-starter` را داخل پوشه محلی `framelab` کپی کنید و فایل‌های موجود را جایگزین کنید.
3. پوشه مخفی `.git` در پوشه محلی `framelab` را حذف یا جایگزین نکنید.
4. در GitHub Desktop تغییرات را بررسی کنید.
5. در Summary بنویسید `Redesign FrameLab homepage`.
6. روی `Commit to main` و سپس `Push origin` کلیک کنید.
7. در تب Actions وضعیت Deploy را بررسی کنید.

## نیازهای تکمیلی برای فعال‌شدن همه قابلیت‌ها

- برای کامیونیتی: در GitHub به Settings → General → Features بروید و Discussions را فعال کنید.
- برای حمایت مالی: ابتدا در CoffeeBede حساب و صفحه اختصاصی FrameLab بسازید؛ سپس URL اختصاصی را جایگزین `coffeeBedeUrl` در `src/pages/index.astro` کنید و متن وضعیت «در حال آماده‌سازی» را نیز به دکمه حمایت تبدیل کنید.

## نکته فونت

فونت Vazirmatn از Google Fonts بارگذاری می‌شود. در نتیجه برای نمایش دقیق آن، مرورگر باید به Google Fonts دسترسی داشته باشد. در صورت نیاز می‌توان در مرحله بعد فونت را به‌صورت فایل محلی در `public/fonts` میزبانی کرد.
