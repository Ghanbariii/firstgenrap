import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface mt-8">
      <div className="mx-auto max-w-5xl px-5 py-6">
        <div className="grid grid-cols-4 gap-8 items-start">

          {/* ستون ۱ — لوگو (وسط‌چین) */}
          <div className="text-center">
            <Logo size="md" withSubtitle />
            <p className="mt-3 font-body text-xs text-muted">
              صدای مستقل رپ فارسی
            </p>
          </div>

          {/* ستون ۲ — دسترسی سریع */}
          <div className="text-right">
            <p className="mb-4 text-sm text-acid" style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              دسترسی سریع
            </p>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'خانه' },
                { to: '/chart', label: 'چارت' },
                { to: '/articles', label: 'اخبار' },
                { to: '/about', label: 'درباره ما' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="font-body text-sm text-muted hover:text-acid transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون ۳ — منابع */}
          <div className="text-right">
            <p className="mb-4 text-sm text-acid" style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              منابع
            </p>
            <ul className="space-y-3">
              {[
                { to: '/chart', label: 'آرشیو آرتیست‌ها' },
                { to: '/chart', label: 'آلبوم‌ها' },
                { to: '/articles', label: 'مصاحبه‌ها' },
                { to: '/about', label: 'تماس با ما' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="font-body text-sm text-muted hover:text-acid transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون ۴ — ارتباط با ما (خط عمودی + وسط‌چین) */}
          <div className="text-center border-r border-line pr-8">
            <p className="mb-4 text-sm text-acid" style={{ fontFamily: 'Estedad', fontWeight: 700 }}>
              ارتباط با ما
            </p>
            <ul className="space-y-3">
              <li>
                <a href="mailto:firstgenrap@gmail.com" className="font-body text-sm text-muted hover:text-acid transition-colors">
                  firstgenrap@gmail.com
                </a>
              </li>
              <li>
                <span className="font-body text-sm text-muted">تهران، ایران</span>
              </li>
            </ul>
          </div>

        </div>

        {/* کپی‌رایت */}
        <div className="mt-6 border-t border-line pt-4 text-center">
          <p className="font-mono text-xs text-muted" dir="ltr">
            © {new Date().getFullYear()} FirstGenRap. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
