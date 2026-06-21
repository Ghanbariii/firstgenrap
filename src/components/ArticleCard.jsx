import { Link } from 'react-router-dom'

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

export default function ArticleCard({ article, index = 0 }) {
  const { slug, title, excerpt, coverImage, category, publishedDate } = article

  return (
    <Link
      to={`/articles/${slug}`}
      className="group relative block overflow-hidden rounded-lg opacity-0 animate-fadeInUp"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="aspect-[16/10] overflow-hidden bg-bg">
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div
        className="absolute inset-0 rounded-lg"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.0) 100%)',
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="mb-2 flex items-center gap-2">
          <span
            className="font-body font-semibold text-[10px] uppercase tracking-wide2 border px-1.5 py-0.5 rounded-sm"
            style={{ color: '#FFD23F', borderColor: 'rgba(255,210,63,0.45)' }}
          >
            {categoryLabel[category] || category}
          </span>
          {publishedDate && (
            <span className="font-caption font-light text-[10px] text-white/50">
              {formatDate(publishedDate)}
            </span>
          )}
        </div>

        <h3 className="font-body font-semibold text-base text-white leading-snug group-hover:text-acid transition-colors duration-200">
          {title}
        </h3>

        {excerpt && (
          <p className="mt-1 font-body font-regular text-xs text-white/60 line-clamp-2">
            {excerpt}
          </p>
        )}
      </div>
    </Link>
  )
}

export function ArticleCardSkeleton({ index = 0 }) {
  return (
    <div
      className="relative block overflow-hidden rounded-lg"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* تصویر */}
      <div className="skeleton aspect-[16/10] w-full" />

      {/* متن پایین */}
      <div className="mt-3 space-y-2 px-1">
        <div className="skeleton h-3 w-16" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-3 w-3/4" />
      </div>
    </div>
  )
}
