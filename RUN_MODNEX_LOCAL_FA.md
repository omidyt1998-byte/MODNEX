# اجرای محلی MODNEX در ویندوز

این راهنما برای اجرای نسخه توسعه MODNEX روی Windows 10/11 است.

## پیش‌نیازها

- Git for Windows
- Node.js نسخه **24.15.0 یا جدیدتر**
- Corepack (همراه Node.js)
- حداقل ۱۵ تا ۲۰ گیگابایت فضای خالی برای نصب وابستگی‌های مونوریپو پیشنهاد می‌شود

## اجرای بار اول

PowerShell را باز کن و دستورات زیر را به‌ترتیب اجرا کن:

```powershell
git clone --branch modnex/initial-brand-system --single-branch https://github.com/omidyt1998-byte/MODNEX.git
cd MODNEX

corepack enable
corepack prepare pnpm@12.11.2 --activate

pnpm install
pnpm web:dev
```

دستورها را از پوشه اصلی `MODNEX` اجرا کن، نه از پوشه `apps/frontend`.

### اتصال به API برای دیدن مودهای واقعی

فایل `apps/frontend/.env.local` در حالت توسعه، API را به `127.0.0.1:8000` وصل می‌کند؛ این آدرس زمانی مناسب است که بک‌اند Rust را هم محلی اجرا کرده باشی.

برای اینکه فقط وب‌سایت را اجرا کنی و فهرست مودها را از API رسمی بگیری، در همان پنجره PowerShell و قبل از اجرای سرور این دو مقدار را تنظیم کن:

```powershell
$env:BASE_URL = "https://api.modrinth.com/v2/"
$env:BROWSER_BASE_URL = "https://api.modrinth.com/v2/"
```

این تنظیم فقط برای همان پنجره PowerShell است و فایل‌های مخزن را تغییر نمی‌دهد. برای اجرای بک‌اند محلی، این دو مقدار را تنظیم نکن و سرویس API محلی را جداگانه راه‌اندازی کن.

پس از آماده‌شدن Nuxt، آدرس محلی در ترمینال نمایش داده می‌شود. در حالت معمول آن را در مرورگر باز کن:

```text
http://localhost:3000
```

## دریافت آخرین تغییرات

اگر مخزن را قبلاً Clone کرده‌ای:

```powershell
git fetch origin
git switch modnex/initial-brand-system
git pull
pnpm install
pnpm web:dev
```

اگر شاخه هنوز در Clone محلی‌ات ساخته نشده است:

```powershell
git fetch origin
git switch --track origin/modnex/initial-brand-system
```

## اگر پورت 3000 اشغال بود

در همان پنجره PowerShell، قبل از اجرای سرور:

```powershell
$env:PORT = "3001"
pnpm web:dev
```

سپس آدرسی را باز کن که ترمینال نشان می‌دهد؛ معمولاً `http://localhost:3001`.

## نکته‌های مهم

- تغییرات فعلی روی شاخه `modnex/initial-brand-system` قرار دارند؛ شاخه `main` هنوز مبنای اصلی مخزن است و نباید برای دیدن این تغییرات انتخاب شود.
- فایل‌های تنظیم محیطی در `apps/frontend` قرار دارند. برای توسعه محلی از تنظیمات همان شاخه استفاده کن و هیچ کلید خصوصی یا رمز عبوری را در Git Commit نکن.
- API پروژه در نسخه فعلی به API رسمی Modrinth متصل است. برای قابلیت‌هایی مثل ورود، انتشار پروژه یا پرداخت، تنظیمات و سرویس‌های سمت API باید مطابق نیاز محیط اجرا شوند.
- این شاخه هنوز نسخه انتشار عمومی نیست. قبل از ادغام Pull Request، باید نصب وابستگی‌ها، اجرای وب، مسیرهای اصلی، RTL و Build نهایی بررسی شوند.
