import { useEffect, useState } from 'react'
import ChartRow, { ChartRowSkeleton } from '../components/ChartRow.jsx'
import { getChartEntries } from '../lib/contentful.js'

export default function Chart() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getChartEntries(50)
      .then(setEntries)
      .catch((err) => console.error('Contentful fetch failed:', err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <p className="font-mono text-xs uppercase tracking-wide2 text-tape">
        به‌روزرسانی هفتگی
      </p>
      <h1 className="mt-2 text-2xl text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
        چارت کامل
      </h1>

      <div className="mt-8">
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <ChartRowSkeleton key={i} index={i} />
        ))}
        {!loading && entries.length === 0 && (
          <p className="font-mono text-sm text-muted">هنوز هیچ آهنگی توی چارت ثبت نشده.</p>
        )}
        {!loading && entries.map((entry, i) => (
          <ChartRow key={entry.rank} entry={entry} index={i} />
        ))}
      </div>
    </div>
  )
}
