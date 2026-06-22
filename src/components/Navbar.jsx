import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";
import { FiSun, FiMoon } from "react-icons/fi";

const links = [
  { to: "/", label: "خانه" },
  { to: "/chart", label: "چارت" },
  { to: "/artists", label: "آرتیست‌ها" },
  { to: "/articles", label: "اخبار" },
  { to: "/about", label: "درباره ما" },
];

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);

  const activeClass = dark ? "text-acid" : "text-light-accent";
  const mutedClass = dark ? "text-muted" : "text-light-muted";
  const hoverClass = dark ? "hover:text-acid" : "hover:text-light-accent";
  const bgClass = dark
    ? "bg-bg/90 border-line"
    : "bg-light-surface/95 border-light-line";
  const mobileMenuBg = dark
    ? "bg-surface border-line"
    : "bg-light-surface border-light-line";
  const toggleBg = dark
    ? "bg-surface text-muted hover:text-ink border border-line"
    : "bg-light-surface2 text-light-muted hover:text-light-ink border border-light-line";

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur ${bgClass}`}>
      <div className="flex h-[60px] sm:h-[72px] items-center justify-between px-4 sm:px-6">
        {/* دکمه‌ی تم — چپ */}
        <div className="flex items-center gap-2 min-w-[70px] sm:min-w-[100px]">
          <button
            onClick={() => setDark(!dark)}
            className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors ${toggleBg}`}
            aria-label={dark ? "لایت مود" : "دارک مود"}
          >
            {dark ? (
              <>
                <FiSun className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">روشن</span>
              </>
            ) : (
              <>
                <FiMoon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">تاریک</span>
              </>
            )}
          </button>

          {/* همبرگر — موبایل */}
          <button
            className="sm:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setOpen(!open)}
            aria-label="منو"
          >
            <span
              className={`block h-0.5 w-5 sm:w-6 transition-all duration-200 ${dark ? "bg-ink" : "bg-light-ink"} ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 sm:w-6 transition-all duration-200 ${dark ? "bg-ink" : "bg-light-ink"} ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 sm:w-6 transition-all duration-200 ${dark ? "bg-ink" : "bg-light-ink"} ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* لینک‌های ناوبری — وسط */}
        <nav className="hidden sm:flex items-center gap-6 md:gap-10 font-body text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `transition-colors ${hoverClass} ${isActive ? activeClass : mutedClass}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* لوگو — راست */}
        <div className="flex justify-end min-w-[70px] sm:min-w-[100px]">
          <a href="/" className="flex items-center">
            <Logo size="sm" dark={dark} />
          </a>
        </div>
      </div>

      {/* منوی موبایل */}
      {open && (
        <nav
          className={`sm:hidden border-t px-4 sm:px-5 py-4 flex flex-col gap-4 ${mobileMenuBg}`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-body text-sm transition-colors ${hoverClass} ${isActive ? activeClass : mutedClass}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}

      <div className="tape-divider" />
    </header>
  );
}
