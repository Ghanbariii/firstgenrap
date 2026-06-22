import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

const categoryColors = {
  News:      { bg: '#D90429', text: '#fff' },
  Review:    { bg: '#2563EB', text: '#fff' },
  Interview: { bg: '#7C3AED', text: '#fff' },
  Analysis:  { bg: '#EA580C', text: '#fff' },
  Exclusive: { bg: '#111827', text: '#fff' },
}
const categoryLabel = {
  News:      'خبر',
  Review:    'ریویو',
  Interview: 'مصاحبه',
  Analysis:  'تحلیل',
  Exclusive: 'اختصاصی',
}

function formatDate(raw) {
  if (!raw) return null
  const d = new Date(raw)
  if (isNaN(d)) return raw
  return d.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
}

// لوگوی واترمارک — گوشه‌ی تامبنیل، مثل بیلبورد/کامپلکس
// همیشه رنگ سفید با سایه، چون روی عکس می‌نشینه نه روی پس‌زمینه‌ی صفحه
function FgrWatermark() {
  return (
    <div
      className="absolute top-2 left-2 sm:top-3 sm:left-3 scale-[0.4] sm:scale-[0.5] origin-top-left pointer-events-none"
      style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.7))' }}
    >
      <Logo size="md" dark />
    </div>
  )
}

export default function ArticleCard({ article, index = 0, dark = true }) {
  const { slug, title, excerpt, coverImage, category, publishedDate } = article
  const badge = categoryColors[category] || { bg: '#D90429', text: '#fff' }

  const gradient = dark
    ? 'linear-gradient(to top, rgba(0,0,0,0.93) 0%, rgba(0,0,0,0.75) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.0) 100%)'
    : 'linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.82) 35%, rgba(255,255,255,0.25) 65%, rgba(255,255,255,0.0) 100%)'

  const titleColor = dark ? 'text-white' : 'text-light-ink'
  const excerptColor = dark ? 'text-white/70' : 'text-light-ink/70'
  const dateColor = dark ? 'text-white/60' : 'text-light-ink/60'
  const titleHover = dark ? 'group-hover:text-acid' : 'group-hover:text-light-accent'
  const cardShadow = dark ? '' : 'hover:shadow-xl hover:shadow-gray-300/40'

  return (
    <Link
      to={`/articles/${slug}`}
      className={`group relative block overflow-hidden rounded-lg sm:rounded-xl opacity-0 animate-fadeInUp transition-all duration-300 hover:-translate-y-[3px] ${cardShadow}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="aspect-[16/10] overflow-hidden bg-bg">
        <img
          src={coverImage}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <FgrWatermark />

      <div className="absolute inset-0 rounded-lg sm:rounded-xl" style={{ background: gradient }} />

      <div
        className="absolute bottom-0 left-0 right-0 p-3 sm:p-4"
        style={{ backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)', maskImage: 'linear-gradient(to top, black 60%, transparent 100%)' }}
      >
        <div className="mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
          <span
            className="font-body font-semibold text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-sm uppercase tracking-wide"
            style={{ backgroundColor: badge.bg, color: badge.text }}
          >
            {categoryLabel[category] || category}
          </span>
          {publishedDate && (
            <span className={`font-caption font-light text-[9px] sm:text-[10px] ${dateColor}`}>
              {formatDate(publishedDate)}
            </span>
          )}
        </div>
        <h3 className={`font-body font-semibold text-sm sm:text-base leading-snug transition-colors duration-200 ${titleColor} ${titleHover}`}>
          {title}
        </h3>
        {excerpt && (
          <p className={`mt-1 font-body font-regular text-[11px] sm:text-xs line-clamp-2 ${excerptColor}`}>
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
      className="overflow-hidden rounded-xl opacity-0 animate-fadeInUp"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="skeleton aspect-[16/10] w-full rounded-xl" />
      <div className="mt-3 space-y-2 px-1">
        <div className="skeleton h-3 w-1/4 rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-full rounded" />
      </div>
    </div>
  )
}
