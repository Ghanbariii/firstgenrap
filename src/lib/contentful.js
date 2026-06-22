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
