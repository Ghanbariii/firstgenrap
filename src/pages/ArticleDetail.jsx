import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { getArticleBySlug } from '../lib/contentful.js'

const categoryLabel = {
  News: 'خبر',
  Review: 'ریویو',
  Interview: 'مصاحبه',
  Analysis: 'تحلیل',
}

function formatDate(raw) {
  if (!raw) return null
  const d = new Date(raw)
  if (isNaN(d)) return raw
  return d.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function ArticleSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
      <div className="skeleton h-3 w-16" />
      <div className="skeleton h-8 w-3/4" />
      <div className="skeleton h-3 w-40" />
      <div className="skeleton mt-6 w-full rounded-lg" style={{ aspectRatio: '16/9' }} />
      <div className="space-y-3 mt-6">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-4/6" />
      </div>
    </div>
  )
}

export default function ArticleDetail() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getArticleBySlug(slug)
      .then(setArticle)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <ArticleSkeleton />

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 text-center">
        <p className="font-body text-muted">این مقاله پیدا نشد.</p>
        <Link to="/articles" className="mt-3 inline-block font-mono text-sm text-acid">
          بازگشت به اخبار
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <span className="font-mono text-xs uppercase tracking-wide2 text-tape">
        {categoryLabel[article.category] || article.category}
      </span>
      <h1
        className="mt-2 text-3xl text-ink"
        style={{ fontFamily: 'Estedad', fontWeight: 800 }}
      >
        {article.title}
      </h1>
      <div className="mt-2 flex gap-3 font-mono text-xs text-muted">
        {article.author && <span>{article.author}</span>}
        {article.publishedDate && <span>{formatDate(article.publishedDate)}</span>}
      </div>

      {article.coverImage && (
        <img
          src={article.coverImage}
          alt={article.title}
          className="mt-6 w-full rounded-lg border border-line"
        />
      )}

      <div
        className="mt-8 font-body text-ink space-y-4"
        style={{ fontSize: '17px', lineHeight: '1.9' }}
      >
        {article.body ? documentToReactComponents(article.body) : null}
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <Link to="/articles" className="font-mono text-sm text-acid hover:underline">
          ← بازگشت به اخبار
        </Link>
      </div>
    </article>
  )
}
