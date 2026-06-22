import { Link } from 'react-router-dom'

export default function NotFound({ dark = true }) {
  const ink     = dark ? 'text-ink'    : 'text-light-ink'
  const muted   = dark ? 'text-muted'  : 'text-light-muted'
  const accent  = dark ? 'text-acid'   : 'text-light-accent'
  const tape    = dark ? 'text-tape'   : 'text-light-warning'
  const heat    = dark ? 'text-heat'   : 'text-light-accent'
  const border  = dark ? 'border-line' : 'border-light-line'
  const bg      = dark ? 'bg-bg'       : 'bg-light-bg'
  const accentBtn = dark
    ? 'border-acid text-acid hover:bg-acid hover:text-bg'
    : 'border-light-accent text-light-accent hover:bg-light-accent hover:text-white'

  return (
    <div className={`flex min-h-[70vh] items-center justify-center px-4 sm:px-5 ${bg}`}>
      <div className="mx-auto max-w-md text-center">
        <p
          className={`opacity-0 animate-fadeInUp font-mono text-[10px] sm:text-xs uppercase tracking-wide2 ${tape}`}
          style={{ animationDelay: '0ms' }}
        >
          error 404
        </p>

        <h1
          className="mt-2 opacity-0 animate-fadeInUp font-numeral tracking-tightest text-6xl sm:text-8xl md:text-9xl leading-none"
          style={{ fontFamily: '"Bebas Neue"', fontWeight: 400, animationDelay: '90ms' }}
        >
          <span className={ink}>4</span>
          <span className={`inline-block animate-pulseSoft ${heat}`}>0</span>
          <span className={ink}>4</span>
        </h1>

        <h2
          className={`mt-4 opacity-0 animate-fadeInUp text-lg sm:text-xl ${ink}`}
          style={{ fontFamily: 'Estedad', fontWeight: 800, animationDelay: '180ms' }}
        >
          این ترک پیدا نشد
        </h2>
        <p
          className={`mt-2 opacity-0 animate-fadeInUp font-body text-xs sm:text-sm ${muted}`}
          style={{ animationDelay: '260ms' }}
        >
          صفحه‌ای که دنبالش بودی حذف شده، منتقل شده یا اصلاً وجود نداشته.
        </p>

        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-3 opacity-0 animate-fadeInUp"
          style={{ animationDelay: '340ms' }}
        >
          <Link
            to="/"
            className={`inline-block rounded border px-5 py-2 font-mono text-sm transition-all duration-200 hover:-translate-y-0.5 ${accentBtn}`}
          >
            بازگشت به خانه
          </Link>
          <Link
            to="/chart"
            className={`font-mono text-sm transition-colors ${accent} hover:underline`}
          >
            مشاهده‌ی چارت ←
          </Link>
        </div>

        <div
          className={`mx-auto mt-10 h-px w-24 opacity-0 animate-fadeInUp ${border} border-t`}
          style={{ animationDelay: '420ms' }}
        />
        <p
          className={`mt-4 opacity-0 animate-fadeInUp font-en text-[10px] uppercase tracking-wide2 ${muted}`}
          style={{ animationDelay: '480ms' }}
        >
          FirstGenRap
        </p>
      </div>
    </div>
  )
}
