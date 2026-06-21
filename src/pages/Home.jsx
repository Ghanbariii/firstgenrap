import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ChartRow, { ChartRowSkeleton } from '../components/ChartRow.jsx'
import ArticleCard, { ArticleCardSkeleton } from '../components/ArticleCard.jsx'
import { getChartEntries, getArticles } from '../lib/contentful.js'

export default function Home() {
  const [topThree, setTopThree] = useState([])
  const [latestArticles, setLatestArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getChartEntries(3), getArticles(2)])
      .then(([chart, articles]) => {
        setTopThree(chart)
        setLatestArticles(articles)
      })
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <p className="font-caption font-light text-xs uppercase tracking-wide2 text-tape">
            چارت این هفته
          </p>
          {/* Hero Title — Estedad ExtraBold */}
          <h1
            className="mt-2 text-3xl text-ink opacity-0 animate-fadeInUp sm:text-4xl"
            style={{ fontFamily: 'Estedad', fontWeight: 800 }}
          >
            صدای رپ فارسی، رتبه به رتبه
          </h1>
          <p className="mt-3 max-w-md font-body text-sm text-muted">
            هر هفته برترین آهنگ‌های رپ فارسی رو رصد می‌کنیم و رتبه‌بندی می‌کنیم.
          </p>

          <div className="mt-8">
            {loading && Array.from({ length: 3 }).map((_, i) => (
              <ChartRowSkeleton key={i} index={i} />
            ))}
            {!loading && topThree.length === 0 && (
              <p className="font-body text-sm text-muted">
                هنوز هیچ آهنگی توی چارت ثبت نشده.
              </p>
            )}
            {!loading && topThree.map((entry, i) => (
              <ChartRow key={entry.rank} entry={entry} index={i} />
            ))}
          </div>

          <Link
            to="/chart"
            className="mt-6 inline-block font-en text-sm text-acid hover:underline"
          >
            مشاهده‌ی چارت کامل ←
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-6 flex items-center justify-between">
          {/* Section Title — Estedad Bold */}
          <h2
            className="text-xl text-ink"
            style={{ fontFamily: 'Estedad', fontWeight: 700 }}
          >
            آخرین اخبار
          </h2>
          <Link to="/articles" className="font-en text-xs text-acid hover:underline">
            همه‌ی اخبار ←
          </Link>
        </div>
        {!loading && latestArticles.length === 0 && (
          <p className="font-body text-sm text-muted">هنوز هیچ مقاله‌ای منتشر نشده.</p>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          {loading && Array.from({ length: 2 }).map((_, i) => (
            <ArticleCardSkeleton key={i} index={i} />
          ))}
          {!loading && latestArticles.map((a, i) => (
            <ArticleCard key={a.slug} article={a} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
