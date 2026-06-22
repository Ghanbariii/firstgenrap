import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer({ dark = true }) {
  const bg      = dark ? 'bg-surface border-line'       : 'bg-light-surface border-light-line'
  const heading = dark ? 'text-acid'                    : 'text-light-accent'
  const muted   = dark ? 'text-muted hover:text-acid'   : 'text-light-muted hover:text-light-accent'
  const copy    = dark ? 'text-muted border-line'        : 'text-light-muted border-light-line'
  const divider = dark ? 'border-line'                  : 'border-light-line'

  return (
    <footer className={`border-t mt-8 ${bg}`}>
      <div className="mx-auto max-w-5xl px-5 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-start">
          <div className="text-center col-span-2 md:col-span-1">
            <Logo size="md" withSubtitle dark={dark} />
            <p className={`mt-3 font-body text-xs ${dark ? 'text-muted' : 'text-light-muted'}`}>
              صدای مستقل رپ فارسی
            </p>
          </div>

          <div className="text-right">
            <p className={`mb-4 text-sm ${heading}`} style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              دسترسی سریع
            </p>
            <ul className="space-y-3">
              {[['/', 'خانه'], ['/chart', 'چارت'], ['/articles', 'اخبار'], ['/about', 'درباره ما']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className={`font-body text-sm transition-colors ${muted}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-right">
            <p className={`mb-4 text-sm ${heading}`} style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              منابع
            </p>
            <ul className="space-y-3">
              {[['آرشیو آرتیست‌ها', '/artists'], ['آلبوم‌ها', '/chart'], ['مصاحبه‌ها', '/articles'], ['تماس با ما', '/about']].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className={`font-body text-sm transition-colors ${muted}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`text-center md:text-center col-span-2 md:col-span-1 border-t md:border-t-0 md:border-r pt-6 md:pt-0 mt-2 md:mt-0 md:pr-8 ${divider}`}>
            <p className={`mb-4 text-sm ${heading}`} style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              ارتباط با ما
            </p>
            <ul className="space-y-3">
              <li>
                <a href="mailto:firstgenrap@gmail.com" className={`font-body text-sm transition-colors ${muted}`}>
                  firstgenrap@gmail.com
                </a>
              </li>
              <li>
                <span className={`font-body text-sm ${dark ? 'text-muted' : 'text-light-muted'}`}>تهران، ایران</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`mt-6 border-t pt-4 text-center ${copy}`}>
          <p className="font-en text-xs" dir="ltr">
            © {new Date().getFullYear()} FirstGenRap. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
