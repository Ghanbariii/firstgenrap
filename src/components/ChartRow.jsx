import { Link } from 'react-router-dom'

function formatDate(raw) {
  if (!raw) return null
  const d = new Date(raw)
  if (isNaN(d)) return raw
  return d.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function Delta({ rank, previousRank }) {
  if (!previousRank) {
    return <span className="font-en text-xs text-tape animate-pulseSoft">NEW</span>
  }
  const diff = previousRank - rank
  if (diff === 0) {
    return <span className="font-en text-xs text-muted">—</span>
  }
  const up = diff > 0
  return (
    <span className={`font-en text-xs ${up ? 'text-acid' : 'text-heat'}`}>
      {up ? '▲' : '▼'} {Math.abs(diff)}
    </span>
  )
}

function ArtistLinks({ artists }) {
  if (!artists || artists.length === 0) return null
  return (
    <p className="font-body text-sm text-muted">
      {artists.map((artist, i) => (
        <span key={artist.slug || artist.name}>
          {artist.slug ? (
            <Link to={`/artists/${artist.slug}`} className="hover:text-acid">
              {artist.name}
            </Link>
          ) : (
            artist.name
          )}
          {i < artists.length - 2 && '، '}
          {i === artists.length - 2 && ' و '}
        </span>
      ))}
    </p>
  )
}

export default function ChartRow({ entry, index = 0 }) {
  const { rank, previousRank, title, artists, coverImage, weekOf } = entry

  return (
    <div
      className="relative flex items-center gap-4 border-b border-line py-5 opacity-0 animate-fadeInUp"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* عدد رتبه — Bebas Neue */}
      <span
        className="numeral-outline pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none text-7xl"
        style={{ fontFamily: '"Bebas Neue"', fontWeight: 400 }}
        aria-hidden="true"
      >
        {String(rank).padStart(2, '0')}
      </span>

      <div className="relative z-10 flex w-full items-center gap-4 pr-14 transition-transform duration-200 hover:translate-x-[-2px]">
        <img
          src={coverImage}
          alt={`کاور ${title}`}
          className="h-16 w-16 flex-none rounded bg-surface object-cover"
        />
        <div className="flex-1">
          <h3 className="font-body font-semibold text-base text-ink">
            {title}
          </h3>
          <ArtistLinks artists={artists} />
        </div>
        <div className="flex flex-none flex-col items-end gap-1">
          <Delta rank={rank} previousRank={previousRank} />
          {weekOf && (
            <span className="font-caption font-light text-[10px] text-muted">
              {formatDate(weekOf)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function ChartRowSkeleton({ index = 0 }) {
  return (
    <div
      className="relative flex items-center gap-4 border-b border-line py-5"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* شبیه عدد رتبه */}
      <div className="skeleton absolute -right-2 top-1/2 -translate-y-1/2 h-12 w-10 opacity-30" />

      <div className="relative z-10 flex w-full items-center gap-4 pr-14">
        {/* کاور */}
        <div className="skeleton h-16 w-16 flex-none rounded" />
        <div className="flex-1 space-y-2">
          {/* تایتل */}
          <div className="skeleton h-4 w-2/3" />
          {/* آرتیست */}
          <div className="skeleton h-3 w-1/3" />
        </div>
        <div className="flex flex-col items-end gap-2">
          {/* delta */}
          <div className="skeleton h-3 w-8" />
          {/* تاریخ */}
          <div className="skeleton h-2 w-14" />
        </div>
      </div>
    </div>
  )
}
