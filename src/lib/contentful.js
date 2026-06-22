  import { createClient } from "contentful";

  export const client = createClient({
    space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
    accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
  });

  // Contentful asset URLs come back as "//images.ctfassets.net/..." (protocol-relative)
  function imgUrl(asset) {
    const url = asset?.fields?.file?.url;
    if (!url) return null;
    return url.startsWith("//") ? `https:${url}` : url;
  }

  function mapArtist(artistEntry) {
    if (!artistEntry?.fields) return null;
    return {
      name: artistEntry.fields.name,
      slug: artistEntry.fields.slug,
      photo: imgUrl(artistEntry.fields.photo),
    };
  }

  export async function getChartEntries(limit = 20) {
    const res = await client.getEntries({
      content_type: "chartEntry",
      order: "fields.rank",
      limit,
    });
    return res.items.map((item) => ({
      rank: item.fields.rank,
      previousRank: item.fields.previousRank,
      title: item.fields.title,
      // ChartRow expects an array: [{ name, slug }, ...] — used to link to artist profiles
      artists: (item.fields.artists || []).map(mapArtist).filter(Boolean),
      coverImage: imgUrl(item.fields.coverImage),
      weekOf: item.fields.weekOf,
      spotifyUrl: item.fields.spotifyUrl,
      youtubeUrl: item.fields.youtubeUrl,
    }));
  }

  export async function getArticles(limit = 20) {
    const res = await client.getEntries({
      content_type: "article",
      order: "-fields.publishedDate",
      limit,
    });
    return res.items.map((item) => ({
      slug: item.fields.slug,
      title: item.fields.title,
      excerpt: item.fields.excerpt,
      category: item.fields.category,
      coverImage: imgUrl(item.fields.coverImage),
      publishedDate: item.fields.publishedDate,
      author: item.fields.author,
      relatedArtist: mapArtist(item.fields.relatedArtist),
    }));
  }

  export async function getArticleBySlug(slug) {
    const res = await client.getEntries({
      content_type: "article",
      "fields.slug": slug,
      limit: 1,
    });
    const item = res.items[0];
    if (!item) return null;
    return {
      slug: item.fields.slug,
      title: item.fields.title,
      excerpt: item.fields.excerpt,
      category: item.fields.category,
      coverImage: imgUrl(item.fields.coverImage),
      publishedDate: item.fields.publishedDate,
      author: item.fields.author,
      body: item.fields.body,
      relatedArtist: mapArtist(item.fields.relatedArtist),
    };
  }

  // لیست همه‌ی آرتیست‌ها — برای صفحه‌ی آرشیو آرتیست‌ها
  export async function getArtists(limit = 100) {
    const res = await client.getEntries({
      content_type: "artist",
      order: "fields.name",
      limit,
    });
    return res.items.map((item) => ({
      name: item.fields.name,
      slug: item.fields.slug,
      photo: imgUrl(item.fields.photo),
      genre: item.fields.genre ?? null,
    }));
  }

// نوار «ترندینگ» بالای صفحه‌ی اصلی — کاملاً خودکار، بدون نیاز به ثبت دستی
// منابع: بیشترین صعود/نزول در چارت، صدرنشین جدید، تازه‌وارد به چارت، آرتیست/خبر جدید
export async function getTrendingItems(limit = 5) {
  const [chartRes, artistsRes, articlesRes] = await Promise.all([
    client.getEntries({
      content_type: "chartEntry",
      order: "fields.rank",
      limit: 50,
    }),
    client.getEntries({
      content_type: "artist",
      order: "-sys.createdAt",
      limit: 3,
    }),
    client.getEntries({
      content_type: "article",
      order: "-fields.publishedDate",
      limit: 3,
    }),
  ]);

  const items = [];

  const ranked = chartRes.items
    .filter((i) => i.fields.previousRank != null)
    .map((i) => ({
      title: i.fields.title,
      rank: i.fields.rank,
      diff: i.fields.previousRank - i.fields.rank,
    }));

  // صدرنشین جدید: رتبه‌ی ۱ که قبلاً رتبه‌ی ۱ نبوده
  const newNumberOne = ranked.find((i) => i.rank === 1 && i.diff > 0);
  if (newNumberOne) {
    items.push({
      tag: newNumberOne.title,
      detail: "صدرنشین جدید چارت",
      type: "chartNumberOne",
    });
  }

  // بیشترین صعود
  const biggestJump = ranked.filter((i) => i.diff > 0).sort((a, b) => b.diff - a.diff)[0];
  if (biggestJump) {
    items.push({
      tag: biggestJump.title,
      detail: `${biggestJump.diff} پله صعود در چارت`,
      type: "chartUp",
    });
  }

  // بیشترین نزول
  const biggestDrop = ranked.filter((i) => i.diff < 0).sort((a, b) => a.diff - b.diff)[0];
  if (biggestDrop) {
    items.push({
      tag: biggestDrop.title,
      detail: `${Math.abs(biggestDrop.diff)} پله نزول در چارت`,
      type: "chartDown",
    });
  }

  // تازه‌ترین آهنگ NEW توی چارت (بدون previousRank)
  const freshEntry = chartRes.items.find((i) => i.fields.previousRank == null);
  if (freshEntry) {
    items.push({
      tag: freshEntry.fields.title,
      detail: "تازه وارد چارت شده",
      type: "songRelease",
    });
  }

  // جدیدترین آرتیست‌های اضافه‌شده
  artistsRes.items.forEach((item) => {
    items.push({
      tag: item.fields.name,
      detail: "آرتیست جدید اضافه شد",
      type: "news",
    });
  });

  // جدیدترین خبر/مقاله
  const newestArticle = articlesRes.items[0];
  if (newestArticle) {
    items.push({
      tag: newestArticle.fields.title,
      detail: "تازه‌ترین خبر",
      type: "news",
    });
  }

  return items.slice(0, limit);
}

  export async function getArtistBySlug(slug) {
    const res = await client.getEntries({
      content_type: "artist",
      "fields.slug": slug,
      limit: 1,
    });
    const item = res.items[0];
    if (!item) return null;
    return {
      name: item.fields.name,
      slug: item.fields.slug,
      photo: imgUrl(item.fields.photo),
      bio: item.fields.bio,
      instagramUrl: item.fields.instagramUrl,
      spotifyUrl: item.fields.spotifyUrl,
      genre: item.fields.genre ?? null,
      activeFrom: item.fields.activeFrom ?? null,
      albumCount: item.fields.albumCount ?? null,
      trackCount: item.fields.trackCount ?? null,
    };
  }
