import { useEffect, useState } from 'react'
import { FiZap, FiTrendingUp, FiTrendingDown, FiMusic, FiDisc, FiAward } from 'react-icons/fi'
import { getTrendingItems } from '../lib/contentful.js'

const ACCENT = '#FF6A00'

const typeIcon = {
  news: FiZap,
  chartUp: FiTrendingUp,
  chartDown: FiTrendingDown,
  songRelease: FiMusic,
  albumRelease: FiDisc,
  chartNumberOne: FiAward,
}

export default function TrendingBar({ dark = true }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    getTrendingItems(10)
      .then(setItems)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (items.length === 0) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [items])

  if (!loading && items.length === 0) return null

  const barBg = dark ? '#111111' : '#F4F0E8'
  const borderColor = dark ? '#222222' : '#D9D3C7'
  const textColor = dark ? '#FFFFFF' : '#1A1610'
  const mutedColor = dark ? 'rgba(255,255,255,0.6)' : 'rgba(26,22,16,0.55)'
  const dotInactive = dark ? '#3A3A3A' : '#C8BFB0'

  return (
    <div
      className="flex h-10 items-center overflow-hidden border-b sm:h-11"
      style={{ backgroundColor: barBg, borderColor }}
    >
      <span
        className="flex-none border-l px-2.5 font-mono text-[11px] font-semibold sm:px-4 sm:text-xs"
        style={{ color: ACCENT, borderColor }}
      >
        TRENDING
      </span>

      <div className="relative min-w-0 flex-1 h-full overflow-hidden">
        {loading && (
          <div className="absolute inset-0 flex items-center gap-2 px-3">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton hidden sm:block h-3 w-32 rounded" />
          </div>
        )}

        {!loading &&
          items.map((item, i) => {
            const Icon = typeIcon[item.type] || FiZap
            return (
              <div
                key={`${item.tag}-${i}`}
                className="absolute inset-0 flex min-w-0 items-center gap-2 px-3 transition-all duration-500 ease-out"
                style={{
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? 'translateY(0)' : 'translateY(4px)',
                }}
              >
                <Icon className="h-4 w-4 flex-none" style={{ color: ACCENT }} />
                <span
                  className="font-body min-w-0 flex-1 text-[11px] font-semibold whitespace-nowrap truncate sm:text-sm"
                  style={{ color: textColor }}
                >
                  {item.tag}
                </span>
                {item.detail && (
                  <span
                    className="hidden flex-none font-body text-xs sm:inline"
                    style={{ color: mutedColor }}
                  >
                    {item.detail}
                  </span>
                )}
              </div>
            )
          })}
      </div>

      {!loading && items.length > 1 && (
        <div className="hidden flex-none items-center gap-1.5 px-3 sm:flex sm:px-4">
          {items.map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: i === index ? ACCENT : dotInactive }}
            />
          ))}
        </div>
      )}
    </div>
  )
}