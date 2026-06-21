// Placeholder data — remove once Contentful entries exist and pages call
// getChartEntries() / getArticles() from lib/contentful.js instead.

export const mockChart = [
  {
    rank: 1,
    previousRank: 2,
    title: 'نام آهنگ نمونه',
    artist: 'نام آرتیست',
    coverImage: 'https://placehold.co/200x200/16151B/8B8791?text=01',
    weekOf: '۱۴۰۵/۰۳/۳۰',
  },
  {
    rank: 2,
    previousRank: 1,
    title: 'نام آهنگ نمونه دو',
    artist: 'نام آرتیست دو',
    coverImage: 'https://placehold.co/200x200/16151B/8B8791?text=02',
    weekOf: '۱۴۰۵/۰۳/۳۰',
  },
  {
    rank: 3,
    previousRank: null,
    title: 'نام آهنگ نمونه سه',
    artist: 'نام آرتیست سه',
    coverImage: 'https://placehold.co/200x200/16151B/8B8791?text=03',
    weekOf: '۱۴۰۵/۰۳/۳۰',
  },
]

export const mockArticles = [
  {
    slug: 'sample-review',
    title: 'ریویوی نمونه روی یک آلبوم',
    excerpt: 'یک خلاصه‌ی کوتاه از محتوای مقاله که در کارت نشون داده می‌شه.',
    category: 'Review',
    coverImage: 'https://placehold.co/640x360/16151B/8B8791?text=Cover',
    publishedDate: '۱۴۰۵/۰۳/۲۸',
    body: 'متن کامل مقاله اینجا قرار می‌گیره...',
    author: 'سردبیر',
  },
  {
    slug: 'sample-news',
    title: 'خبر نمونه درباره‌ی انتشار یک آلبوم',
    excerpt: 'توضیح کوتاه خبر برای پیش‌نمایش در صفحه‌ی اخبار.',
    category: 'News',
    coverImage: 'https://placehold.co/640x360/16151B/8B8791?text=Cover',
    publishedDate: '۱۴۰۵/۰۳/۲۵',
    body: 'متن کامل خبر اینجا قرار می‌گیره...',
    author: 'سردبیر',
  },
]
