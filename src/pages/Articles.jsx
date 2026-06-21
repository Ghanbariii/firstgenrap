import { useEffect, useState } from 'react'
import ArticleCard, { ArticleCardSkeleton } from '../components/ArticleCard.jsx'
import { getArticles } from '../lib/contentful.js'

export default function Articles() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArticles(50)
      .then(setArticles)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-2xl text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>اخبار</h1>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {loading && Array.from({ length: 6 }).map((_, i) => (
          <ArticleCardSkeleton key={i} index={i} />
        ))}
        {!loading && articles.length === 0 && (
          <p className="font-mono text-sm text-muted col-span-2">هنوز هیچ مقاله‌ای منتشر نشده.</p>
        )}
        {!loading && articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} index={i} />
        ))}
      </div>
    </div>
  )
}
