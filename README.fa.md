<div dir="rtl" align="right">

<p align="center">
  <img src="./assets/logo.jpg" width="128" style="border-radius:24px" alt="MiLi Logo">
</p>

<h1 align="center">پنل مدیریت لبه MiLi</h1>

<p align="center">
  پنل مدرن و فوق‌سبک مدیریت پروکسی روی <b>Cloudflare Workers</b> و <b>Cloudflare Pages</b> با رابط کاربری الهام‌گرفته از اندروید ۱۷ و ۱۸، دیتابیس اتمیک D1، لایه استتار ضد ابیوس و مخزن ۳٬۸۷۶ پروکسی آی‌پی در ۲۱ کشور.
</p>

## ویژگی‌های کلیدی

- **طراحی اندروید ۱۷ و ۱۸ (Material 3 Expressive + Unslop RTL):** تایپوگرافی استاندارد فارسی (`Vazirmatn` + `JetBrains Mono`)، ۶ تم پویا (کریمسون MiLi، گرافیت، زمرد، کبالت، روشن گرم و روشن خالص)، ناوبری کپسولی موبایل و دکمه‌های دسترسی سریع تخصصی.
- **معماری TypeScript فشرده و بهینه:** کامپایل‌شده با `esbuild` به یک فایل تک‌ماژول (`dist/worker.js` و `dist/_worker.js`) با حجم زیر ۵۰ کیلوبایت برای جلوگیری کامل از خطای 1101 و محدودیت CPU.
- **دیتابیس اتمیک D1 + پشتیبان خودکار:** ساخت خودکار جداول با `CREATE TABLE IF NOT EXISTS` و تزریق دسته‌ای (Chunked Atomic Batch) پروکسی آی‌پی‌ها بدون خطا و با حالت جایگزین KV/حافظه در صورت متصل نبودن D1.
- **لایه استتار ضد ابیوس (Anti-Abuse Camouflage):** صفحه اصلی `/` به‌صورت پیش‌فرض یک صفحه وضعیت سرویس ساده (یا وبلاگ مهندسی / Nginx / پروکسی معکوس) نمایش می‌دهد و پنل تنها روی مسیر مخفی (`/mili` یا مسیر دلخواه) در دسترس است.
- **پشتیبانی کامل پروتکل‌ها و اشتراک‌ها:** VLESS و Trojan روی WebSocket با سوییچ خودکار پروکسی آی‌پی بر اساس کشور (۲۱ منطقه شامل `DE`، `NL`، `US`، `FI`، `GB`، `SG`، `JP`، `FR` و...)، خروجی v2rayNG/Hiddify، Clash Meta YAML، Sing-Box JSON، فرگمنت و ECH.
- **استقرار هزاران کاربر با ربات و مینی‌اپ:** برای استقرار خودکار یک‌کلیکی روی Workers و Pages همراه با سید اتمیک D1 و ضدابیوس، از مخزن همراه **[MiLi-Bot](https://github.com/miladjahani/MiLi-Bot)** استفاده کنید.

## استقرار سریع (دستی)

```bash
npm install
npm run build
npm test
# استقرار روی Workers
npx wrangler deploy
# یا استقرار روی Pages
npx wrangler pages deploy dist
```

</div>
