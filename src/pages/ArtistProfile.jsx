import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getArtistBySlug } from '../lib/contentful.js'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

function SpotifyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  )
}

export default function ArtistProfile({ dark = true }) {
  const { slug } = useParams()
  const [artist, setArtist] = useState(null)
  const [loading, setLoading] = useState(true)

  const ink    = dark ? 'text-ink'          : 'text-light-ink'
  const muted  = dark ? 'text-muted'        : 'text-light-muted'
  const accent = dark ? 'text-acid'         : 'text-light-accent'
  const border = dark ? 'border-line'       : 'border-light-line'
  const bg     = dark ? 'bg-surface'        : 'bg-light-surface'
  const heroBg = dark ? 'from-bg via-bg/30' : 'from-white via-white/40'
  const tagColor   = dark ? 'text-tape'     : 'text-light-warning'
  const hoverAccent = dark
    ? 'hover:border-acid hover:text-acid'
    : 'hover:border-light-accent hover:text-light-accent'

  useEffect(() => {
    setLoading(true)
    getArtistBySlug(slug)
      .then(setArtist)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div>
        <div className="skeleton h-56 w-full sm:h-72 md:h-96 opacity-60" />
        <div className="mx-auto max-w-4xl px-4 sm:px-5 py-8 sm:py-10 space-y-4">
          <div className="skeleton h-3 w-20" />
          <div className="skeleton h-7 sm:h-8 w-48" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="skeleton h-4 w-4/6" />
          <div className="mt-6 flex gap-3">
            <div className="skeleton h-9 w-28 rounded-full" />
            <div className="skeleton h-9 w-28 rounded-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!artist) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-5 py-8 sm:py-12 text-center">
        <p className={`font-body text-sm sm:text-base ${muted}`}>این آرتیست پیدا نشد.</p>
        <Link to="/chart" className={`mt-3 inline-block font-mono text-sm ${accent}`}>
          بازگشت به چارت
        </Link>
      </div>
    )
  }

  const meta = [
    artist.genre && { label: artist.genre },
    artist.activeFrom && { label: `فعال از ${artist.activeFrom}` },
    (artist.albumCount != null || artist.trackCount != null) && {
      label: [
        artist.albumCount != null && `${artist.albumCount} آلبوم`,
        artist.trackCount != null && `${artist.trackCount} تک‌آهنگ`,
      ].filter(Boolean).join(' • '),
    },
  ].filter(Boolean)

  return (
    <div>
      {/* Hero */}
      <div className={`relative h-56 w-full overflow-hidden ${bg} sm:h-72 md:h-96`}>
        {artist.photo && (
          <img
            src={artist.photo}
            alt={artist.name}
            className="h-full w-full object-cover"
          />
        )}
        <div className={`absolute inset-0 bg-gradient-to-t ${heroBg} to-transparent`} />
        <div className="absolute bottom-0 right-0 p-4 pr-10 sm:p-8 sm:pr-20 md:p-10 md:pr-32">
          <p className={`font-mono text-[10px] sm:text-xs uppercase tracking-wide2 ${tagColor}`}>
            آرتیست
          </p>
          <div className="flex items-center gap-2">
            <h1
              className={`text-2xl drop-shadow-lg sm:text-4xl md:text-6xl ${dark ? 'text-white' : 'text-light-ink'}`}
              style={{ fontFamily: 'Estedad', fontWeight: 800 }}
            >
              {artist.name}
            </h1>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 flex-none drop-shadow sm:h-7 sm:w-7 md:h-9 md:w-9"
              aria-label="آرتیست تأیید‌شده"
            >
              <polygon
                points="12.00,1.00 14.87,3.16 18.47,3.10 19.52,6.53 22.46,8.60 21.30,12.00 22.46,15.40 19.52,17.47 18.47,20.90 14.87,20.84 12.00,23.00 9.13,20.84 5.53,20.90 4.48,17.47 1.54,15.40 2.70,12.00 1.54,8.60 4.48,6.53 5.53,3.10 9.13,3.16"
                fill="#C8FF4D"
                stroke="#FF3D6E"
                strokeWidth="0.6"
              />
              <path
                d="M7.5 12.5l3 3L17 9.5"
                stroke="#0B0B0D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          {meta.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {meta.map((m, i) => (
                <span key={i} className={`font-mono text-[10px] sm:text-xs ${dark ? 'text-white/60' : 'text-light-ink/60'}`}>
                  {i > 0 && <span className={dark ? 'ml-3 text-white/20' : 'ml-3 text-light-ink/20'}>|</span>}
                  {m.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* بدنه */}
      <div className="mx-auto max-w-4xl px-4 sm:px-5 py-8 sm:py-10">
        {artist.bio && (
          <p
            className={`whitespace-pre-line font-body text-base sm:text-[18px] leading-7 sm:leading-[1.8] ${ink}`}
          >
            {artist.bio}
          </p>
        )}

        {(artist.instagramUrl || artist.spotifyUrl) && (
          <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
            {artist.instagramUrl && (
              <a
                href={artist.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-2 rounded-full border ${border} ${bg} px-4 py-2 font-mono text-sm ${ink} transition-colors ${hoverAccent}`}
              >
                <InstagramIcon />
                اینستاگرام
              </a>
            )}
            {artist.spotifyUrl && (
              <a
                href={artist.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-2 rounded-full border ${border} ${bg} px-4 py-2 font-mono text-sm ${ink} transition-colors ${hoverAccent}`}
              >
                <SpotifyIcon />
                اسپاتیفای
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
