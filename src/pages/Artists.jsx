import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { getArtists } from '../lib/contentful.js'

function ArtistAvatarSkeleton() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="skeleton h-20 w-20 sm:h-24 sm:w-24 rounded-full" />
      <div className="skeleton h-3 w-16 rounded" />
    </div>
  )
}

export default function Artists({ dark = true }) {
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    getArtists(100)
      .then(setArtists)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  const ink = dark ? 'text-ink' : 'text-light-ink'
  const muted = dark ? 'text-muted' : 'text-light-muted'
  const accent = dark ? 'text-acid' : 'text-light-accent'
  const border = dark ? 'border-line' : 'border-light-line'
  const bg = dark ? 'bg-surface' : 'bg-light-surface'
  const inputBg = dark
    ? 'bg-surface border-line text-ink placeholder:text-muted focus:border-acid'
    : 'bg-light-surface border-light-line text-light-ink placeholder:text-light-muted focus:border-light-accent'

  const filtered = artists.filter((a) =>
    a.name?.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-5 py-8 sm:py-12">
      <h1
        className={`text-xl sm:text-2xl ${ink}`}
        style={{ fontFamily: 'Estedad', fontWeight: 800 }}
      >
        آرشیو آرتیست‌ها
      </h1>
      <p className={`mt-1 font-body text-xs sm:text-sm ${muted}`}>
        جستجو و کشف آرتیست‌های رپ فارسی
      </p>

      {/* جستجو */}
      <div className="relative mt-6 sm:mt-8 max-w-sm">
        <FiSearch className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${muted}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی نام آرتیست..."
          className={`w-full rounded-full border py-2 pr-9 pl-4 font-body text-sm outline-none transition-colors ${inputBg}`}
        />
      </div>

      {/* گرید */}
      <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-5 sm:grid-cols-4 sm:gap-6 md:grid-cols-5">
        {loading &&
          Array.from({ length: 10 }).map((_, i) => <ArtistAvatarSkeleton key={i} />)}

        {!loading && filtered.length === 0 && (
          <p className={`col-span-3 sm:col-span-4 md:col-span-5 font-body text-sm ${muted}`}>
            {artists.length === 0
              ? 'هنوز هیچ آرتیستی ثبت نشده.'
              : 'هیچ آرتیستی با این نام پیدا نشد.'}
          </p>
        )}

        {!loading &&
          filtered.map((artist, i) => (
            <Link
              key={artist.slug}
              to={`/artists/${artist.slug}`}
              className="group flex flex-col items-center gap-2.5 opacity-0 animate-fadeInUp text-center"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div
                className={`h-20 w-20 sm:h-24 sm:w-24 flex-none overflow-hidden rounded-full border ${border} ${bg} transition-transform duration-200 group-hover:scale-105`}
              >
                {artist.photo ? (
                  <img
                    src={artist.photo}
                    alt={artist.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className={`flex h-full w-full items-center justify-center font-numeral text-2xl ${muted}`}>
                    {artist.name?.charAt(0)}
                  </div>
                )}
              </div>
              <span
                className={`font-body text-xs sm:text-sm transition-colors ${ink} ${
                  dark ? 'group-hover:text-acid' : 'group-hover:text-light-accent'
                }`}
              >
                {artist.name}
              </span>
              {artist.genre && (
                <span className={`-mt-1.5 font-caption text-[10px] ${muted}`}>{artist.genre}</span>
              )}
            </Link>
          ))}
      </div>
    </div>
  )
}
