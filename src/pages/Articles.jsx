import { useEffect, useState } from 'react'
import ArticleCard, { ArticleCardSkeleton } from '../components/ArticleCard.jsx'
import { getArticles } from '../lib/contentful.js'

export default function Articles({ dark = true }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArticles(50)
      .then(setArticles)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  const mutedText = dark ? 'text-muted' : 'text-light-muted'

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-5 py-8 sm:py-12">
      <h1
        className="text-xl sm:text-2xl"
        style={{ fontFamily: 'Estedad', fontWeight: 800, color: dark ? '#F2F0EA' : '#111827' }}
      >
        اخبار
      </h1>

      <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 sm:grid-cols-2">
        {loading && Array.from({ length: 6 }).map((_, i) => (
          <ArticleCardSkeleton key={i} index={i} />
        ))}
        {!loading && articles.length === 0 && (
          <p className={`font-body text-sm col-span-1 sm:col-span-2 ${mutedText}`}>هنوز هیچ مقاله‌ای منتشر نشده.</p>
        )}
        {!loading && articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} index={i} dark={dark} />
        ))}
      </div>
    </div>
  )
}
