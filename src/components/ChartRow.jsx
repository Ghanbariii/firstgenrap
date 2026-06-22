import { Link } from 'react-router-dom'

function formatDate(raw) {
  if (!raw) return null
  const d = new Date(raw)
  if (isNaN(d)) return raw
  return d.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function Delta({ rank, previousRank, dark }) {
  if (!previousRank) return <span className={`font-en text-xs ${dark ? 'text-tape animate-pulseSoft' : 'text-light-warning animate-pulseSoft'}`}>NEW</span>
  const diff = previousRank - rank
  if (diff === 0) return <span className={`font-en text-xs ${dark ? 'text-muted' : 'text-light-muted'}`}>—</span>
  const up = diff > 0
  return (
    <span className={`font-en text-xs ${up ? (dark ? 'text-acid' : 'text-light-success') : (dark ? 'text-heat' : 'text-light-accent')}`}>
      {up ? '▲' : '▼'} {Math.abs(diff)}
    </span>
  )
}

function ArtistLinks({ artists, dark }) {
  if (!artists || artists.length === 0) return null
  return (
    <p className={`font-body text-xs sm:text-sm ${dark ? 'text-muted' : 'text-light-muted'}`}>
      {artists.map((artist, i) => (
        <span key={artist.slug || artist.name}>
          {artist.slug ? (
            <Link to={`/artists/${artist.slug}`} className={dark ? 'hover:text-acid' : 'hover:text-light-accent'}>
              {artist.name}
            </Link>
          ) : artist.name}
          {i < artists.length - 2 && '، '}
          {i === artists.length - 2 && ' و '}
        </span>
      ))}
    </p>
  )
}

export default function ChartRow({ entry, index = 0, dark = true }) {
  const { rank, previousRank, title, artists, coverImage, weekOf } = entry
  const borderColor = dark ? 'border-line' : 'border-light-line'

  return (
    <div
      className={`relative flex items-center gap-3 sm:gap-4 border-b py-4 sm:py-5 opacity-0 animate-fadeInUp ${borderColor}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <span
        className="numeral-outline pointer-events-none absolute -right-1 sm:-right-2 top-1/2 -translate-y-1/2 select-none text-4xl sm:text-6xl md:text-7xl"
        style={{ fontFamily: '"Bebas Neue"', fontWeight: 400 }}
        aria-hidden="true"
      >
        {String(rank).padStart(2, '0')}
      </span>

      <div className="relative z-10 flex w-full items-center gap-3 sm:gap-4 pr-9 sm:pr-12 md:pr-14 transition-transform duration-200 hover:translate-x-[-2px]">
        <img
          src={coverImage}
          alt={`کاور ${title}`}
          className={`h-12 w-12 sm:h-16 sm:w-16 flex-none rounded object-cover ${dark ? 'bg-surface' : 'bg-light-surface2'}`}
        />
        <div className="flex-1 min-w-0">
          <h3 className={`font-body font-semibold text-sm sm:text-base ${dark ? 'text-ink' : 'text-light-ink'} truncate`}>
            {title}
          </h3>
          <ArtistLinks artists={artists} dark={dark} />
        </div>
        <div className="flex flex-none flex-col items-end gap-1">
          <Delta rank={rank} previousRank={previousRank} dark={dark} />
          {weekOf && (
            <span className={`font-caption font-light text-[9px] sm:text-[10px] ${dark ? 'text-muted' : 'text-light-muted'}`}>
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
      className="relative flex items-center gap-3 sm:gap-4 border-b border-line py-4 sm:py-5 opacity-0 animate-fadeInUp"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="skeleton h-12 w-12 sm:h-16 sm:w-16 rounded flex-none" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
      </div>
    </div>
  )
}
