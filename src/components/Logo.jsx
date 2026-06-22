export default function Logo({ size = 'md', withSubtitle = false, dark = true }) {
  const sizes = {
    sm: 'text-xl sm:text-2xl',
    md: 'text-2xl sm:text-3xl',
    lg: 'text-3xl sm:text-4xl md:text-5xl',
  }

  const baseColor = dark ? 'text-ink' : 'text-light-ink'
  const accentColor = dark ? 'text-heat' : 'text-light-accent'

  return (
    <div className="inline-flex flex-col items-center leading-none">
      <span className={`font-numeral tracking-tightest ${baseColor} ${sizes[size]}`}>
        FIRSTGEN<span className={accentColor}>RAP</span>
      </span>
      {withSubtitle && (
        <span className={`mt-1 font-numeral text-[9px] tracking-wide2 sm:text-[10px] md:text-xs ${dark ? 'text-muted' : 'text-light-muted'}`}>
          PERSIAN HIP-HOP ARCHIVE
        </span>
      )}
    </div>
  )
}
