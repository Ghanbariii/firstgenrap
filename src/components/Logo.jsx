export default function Logo({ size = 'md', withSubtitle = false }) {
  const sizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl sm:text-5xl',
  }

  return (
    <div className="inline-flex flex-col items-center leading-none">
      <span
        className={`font-numeral tracking-tightest text-ink ${sizes[size]}`}
      >
        FIRSTGEN<span className="text-heat">RAP</span>
      </span>
      {withSubtitle && (
        <span className="mt-1 font-numeral text-[10px] tracking-wide2 text-muted sm:text-xs">
          PERSIAN HIP-HOP ARCHIVE
        </span>
      )}
    </div>
  )
}
