import { useEffect, useState } from 'react'
import ChartRow, { ChartRowSkeleton } from '../components/ChartRow.jsx'
import { getChartEntries } from '../lib/contentful.js'

export default function Chart({ dark = true }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getChartEntries(50)
      .then(setEntries)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  const tapeText = dark ? 'text-tape' : 'text-light-warning'
  const mutedText = dark ? 'text-muted' : 'text-light-muted'

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-5 py-8 sm:py-12">
      <p className={`font-caption font-light text-[11px] sm:text-xs uppercase tracking-wide2 ${tapeText}`}>
        به‌روزرسانی هفتگی
      </p>
      <h1
        className="mt-2 text-xl sm:text-2xl"
        style={{ fontFamily: 'Estedad', fontWeight: 800, color: dark ? '#F2F0EA' : '#111827' }}
      >
        چارت کامل
      </h1>

      <div className="mt-6 sm:mt-8">
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <ChartRowSkeleton key={i} index={i} />
        ))}
        {!loading && entries.length === 0 && (
          <p className={`font-body text-sm ${mutedText}`}>هنوز هیچ آهنگی توی چارت ثبت نشده.</p>
        )}
        {!loading && entries.map((entry, i) => (
          <ChartRow key={entry.rank} entry={entry} index={i} dark={dark} />
        ))}
      </div>
    </div>
  )
}
