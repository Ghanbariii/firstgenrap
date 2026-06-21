# FirstGenRap

رسانه‌ی مستقل رپ فارسی — چارت هفتگی + اخبار/ریویو، شبیه به Billboard.

## استک
React + Vite + Tailwind CSS v3 + React Router + Contentful

## اجرا
```bash
npm install
cp .env.example .env   # مقادیر Contentful رو پر کن
npm run dev
```

## وضعیت فعلی
صفحات با داده‌ی نمایشی (mockData.js) کار می‌کنن تا قبل از ساختن مدل‌ها
توی Contentful هم بشه ظاهر سایت رو دید. وقتی Content Type‌های زیر رو توی
Contentful ساختی، کافیه توی pages/Home.jsx و Chart.jsx و Articles.jsx
به‌جای mockData از توابع lib/contentful.js استفاده کنی (getChartEntries،
getArticles، getArticleBySlug).

### Content Type: chartEntry
- title, artist (Text)
- rank, previousRank (Number)
- coverImage (Media)
- weekOf (Date)
- spotifyUrl / youtubeUrl (Text, اختیاری)

### Content Type: article
- title, slug, excerpt, author, category (Text)
- coverImage (Media)
- body (Rich Text)
- publishedDate (Date)

## ساختار پوشه‌ها
```
src/
  components/   Navbar, Footer, ChartRow, ArticleCard
  pages/        Home, Chart, Articles, ArticleDetail, About
  lib/          contentful.js (client واقعی), mockData.js (داده نمایشی)
```

## طراحی
پس‌زمینه‌ی تیره با لهجه‌ی قرمز (heat) برای ریزش رتبه و سبز اسیدی (acid) برای
رشد رتبه، زرد خطر (tape) به‌عنوان لهجه‌ی دوم. لوگو از فایل `public/logo.png`
لود می‌شه.

فونت‌ها:
- **Peyda Black** → عنوان صفحه‌ها (`font-title`) — فونت پولیه، توضیح کامل و
  مسیر فعال‌سازیش توی `public/fonts/README.md`
- **Peyda Bold** → عنوان کارت‌ها (`font-subtitle`) — همون توضیح بالا
- **Vazirmatn** → متن فارسی (`font-body`) و fallback رایگان واقعی برای Peyda تا وقتی
  لایسنسش رو بخری
- **Anton** → اعداد رتبه‌ی بزرگ (`font-numeral`)
- **Bebas Neue** → برای جایی که لوگوی متنی لاتین لازم شه (`font-logo`)
- **Montserrat** → متن‌های انگلیسی (`font-en`)
- **JetBrains Mono** → تاریخ، دلتای رتبه، اعداد (`font-mono`)
