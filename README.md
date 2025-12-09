# محمد صالحی | Portfolio Website

یک پورتفولیو مدرن و ریسپانسیو ساخته شده با React که نمایش‌دهنده سوابق، مهارت‌ها و نمونه کارهای من است.

## ویژگی‌ها

- 🎨 طراحی مدرن و ریسپانسیو
- 🚀 ساخته شده با React و Tailwind CSS
- 📱 کاملاً ریسپانسیو برای همه دستگاه‌ها
- 🎯 بهینه‌سازی شده برای موتورهای جستجو (SEO)
- ⚡ عملکرد بالا و سریع
- 🎯 پیمایش روان بین بخش‌های مختلف
- 📧 فرم تماس کاربرپسند
- 🎨 افکت‌ها و انیمیشن‌های جذاب

## بخش‌های وبسایت

1. **صفحه اصلی (Hero)**: معرفی کوتاه و لینک‌های سریع
2. **درباره من**: اطلاعات شخصی و خلاصه‌ای از سوابق
3. **مهارت‌ها**: نمایش تمام مهارت‌های فنی با دسته‌بندی
4. **سوابق کاری**: خط زمانی سوابق شغلی با دستاوردها
5. **تحصیلات**: اطلاعات تحصیلی و گواهینامه‌ها
6. **نمونه کارها**: نمایش پروژه‌ها با قابلیت فیلتر
7. **تماس با من**: فرم تماس و اطلاعات ارتباطی

## تکنولوژی‌های استفاده شده

- **React 18.2.0**: فریمورک اصلی جاوااسکریپت
- **Tailwind CSS**: فریمورک CSS برای استایل‌دهی
- **React Router**: برای مدیریت مسیرها
- **Vazirmatn Font**: فونت فارسی زیبا
- **React Scripts**: ابزار ساخت و توسعه

## ساختار پروژه

```
portfolio-react/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Skills.js
│   │   ├── Experience.js
│   │   ├── Education.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── data/
│   │   └── resume.json
│   ├── assets/
│   ├── App.js
│   ├── index.js
│   ├── App.css
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## نصب و اجرا

1. کلون کردن ریپازیتوری:
```bash
git clone <repository-url>
cd portfolio-react
```

2. نصب وابستگی‌ها:
```bash
npm install
```

3. اجرای پروژه در حالت توسعه:
```bash
npm start
```

4. ساخت نسخه نهایی برای انتشار:
```bash
npm run build
```

## شخصی‌سازی

برای شخصی‌سازی محتوای پورتفولیو، فایل `src/data/resume.json` را ویرایش کنید. این فایل شامل تمام اطلاعات مربوط به:
- اطلاعات شخصی
- خلاصه سوابق
- مهارت‌ها
- سوابق شغلی
- تحصیلات
- گواهینامه‌ها
- نمونه کارها
- افتخارات

## انتشار

### GitHub Pages

1. نصب پکیج `gh-pages`:
```bash
npm install gh-pages --save-dev
```

2. افزودن اسکریپت‌های لازم به `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

3. اجرای دستور انتشار:
```bash
npm run deploy
```

### Vercel

1. اتصال ریپازیتوری به Vercel
2. تنظیمات به صورت خودکار شناسایی و اجرا می‌شود

## مجوز

این پروژه تحت مجوز MIT منتشر شده است.

## تماس

- ایمیل: mohamad.salehi.dev@gmail.com
- گیت‌هاب: [MSallehi](https://github.com/MSallehi)
- لینکدین: [mohammad-salehi-dev](https://linkedin.com/in/mohammad-salehi-dev)