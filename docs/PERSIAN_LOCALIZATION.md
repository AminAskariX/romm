# Persian localization (fa_IR)

This is the development guide for the community Persian localization. The
branch is a work in progress, not an official RomM release.

[راهنمای فارسی](#راهنمای-فارسی) · [English guide](#english-guide)

## English guide

### Using Persian

Build the frontend from the localization branch and select **فارسی** in the
language settings, or select Auto with a Persian browser preference. Switching
back to another language restores the original left-to-right document direction.

The Persian locale contains all 19 English message namespaces (2,324 leaf
messages at the time of writing). Dates displayed by the shared release-date
and timestamp formatters use the Solar Hijri calendar and Persian digits.
The original UTC timestamps, Gregorian release-year filters, and API values
are unchanged. Playtime labels are localized; player timecodes remain digital.

Local platform, collection, select and combobox searches accept common
Arabic/Persian letter variants, Persian/Arabic digits, and Persian word
separators. The stored names are unchanged. Server-side ROM search expands Persian/Arabic spelling and digit variants through the existing query implementation. It does not normalize stored titles or indexes; arbitrary mixed spellings and separators are not guaranteed. Database integration and query-performance testing remain pending.

### Development and verification

Follow the [contribution guide](../CONTRIBUTING.md) and
[AI usage policy](../AI_POLICY.md) before contributing upstream. AI assistance
was used in preparing this localization and associated tests.

The frontend uses the Node version pinned in `frontend/.nvmrc` and the npm
lockfile. From the repository root:

```sh
python3 frontend/src/locales/check_i18n_locales.py
python3 -B -m unittest discover -s frontend/src/locales -p 'test_*.py'
cd frontend
npm ci
npm run typecheck
npm run build
npm run test -- src/utils/persianSearch.test.ts src/utils/time.test.ts src/composables/useBrowserLocale.test.ts
```

For the full frontend suite, install the browser with
`npx playwright install --only-shell chromium` and run `npm run test`.
Use the [official installation documentation](https://docs.romm.app/) for the
backend and deployment. Back up your library and database before testing a
development build on existing data.

### Review checklist

- Check Persian, automatic browser selection and switching back to English.
- Review gallery, navigation, dialogs, mobile layout and gamepad controls.
- Verify Solar Hijri display across Nowruz and preserve UTC release dates.
- Verify mixed Persian/Latin titles, URLs, paths, hashes and copy actions.
- Exercise local search with both Persian and Arabic spelling and digits.
- Review untranslated runtime messages and check every namespace after upstream updates.

Full browser, build and integration validation is pending. The date picker now supports Jalali month navigation and Saturday-first weeks. A bundled Persian font and complete server-side normalization remain pending. The existing font fallback uses installed system fonts.

## راهنمای فارسی

<div dir="rtl" lang="fa">

### فعال‌سازی زبان فارسی

این شاخه نسخه در حال توسعه فارسی RomM است و هنوز انتشار رسمی پروژه محسوب
نمی‌شود. پس از ساخت فرانت‌اند، از تنظیمات زبان گزینه «فارسی» را انتخاب کنید.
اگر زبان مرورگر فارسی باشد، حالت خودکار نیز آن را تشخیص می‌دهد. با تغییر زبان
به انگلیسی، جهت اصلی رابط بازمی‌گردد.

هر ۱۹ فایل ترجمه رابط کاربری پوشش داده شده است. تاریخ انتشار و زمان ثبت
رویدادها در قالب‌های مشترک نمایش تاریخ به تقویم هجری شمسی تبدیل می‌شوند،
اما داده‌های اصلی پایگاه داده و مقادیر API بدون تغییر باقی می‌مانند.
مدت زمان بازی نیز با اعداد و واحدهای فارسی نمایش داده می‌شود.

جست‌وجوی محلی پلتفرم‌ها، مجموعه‌ها و گزینه‌های فرم از تفاوت ی و ي، ک و ك،
اعداد فارسی و عربی و نیم‌فاصله پشتیبانی می‌کند. جست‌وجوی سراسری ROM در سرور نیز گونه‌های رایج حروف و اعداد فارسی و عربی را از مسیر فعلی پایگاه داده بررسی می‌کند. آزمون کارایی و پوشش کامل ترکیب‌های نویسه‌ها هنوز باقی مانده است.

### نصب و آزمایش

برای راه‌اندازی سرور از [مستندات رسمی RomM](https://docs.romm.app/) استفاده
کنید. دستورات بخش انگلیسی همین راهنما برای نصب وابستگی‌های فرانت‌اند و اجرای
آزمون‌ها هستند. پیش از آزمایش روی کتابخانه واقعی، از پایگاه داده و فایل‌ها
نسخه پشتیبان تهیه کنید.

### وضعیت توسعه

ترجمه‌ها از نظر تطابق کلیدها و متغیرها بررسی شده‌اند. آزمون مستقل موتور
جست‌وجوی فارسی موفق بوده است. آزمون کامل مرورگر، ساخت نهایی، آزمون انتخابگر تاریخ شمسی، فونت داخلی و تکمیل جست‌وجوی فارسی سمت سرور هنوز باقی مانده‌اند.

برای گزارش مشکلات، نام صفحه، زبان انتخابی، مرورگر، اندازه نمایشگر و مراحل
بازتولید خطا را ذکر کنید. در گزارش‌ها توکن، رمز عبور یا اطلاعات خصوصی قرار
ندهید.

</div>
