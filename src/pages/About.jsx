import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArchive,
  FiBarChart2,
  FiFileText,
  FiCalendar,
  FiUser,
  FiMonitor,
} from "react-icons/fi";
import {
  FaInstagram,
  FaTelegramPlane,
  FaSpotify,
  FaYoutube,
} from "react-icons/fa";

const stats = [
  { label: "آهنگ در آرشیو ما", value: "2" },
  { label: "آرتیست بررسی‌شده", value: "6" },
  { label: "مقاله منتشرشده", value: "1" },
];

const timeline = [
  {
    year: "2026",
    title: "شروع پروژه",
    desc: "تأسیس FirstGenRap با هدف آرشیو و مستندسازی رپ فارسی.",
  },
  {
    title: "اولین نسخه‌ی چارت",
    desc: "انتشار اولین نسخه‌ی چارت هفتگی رپ فارسی و آغاز فعالیت رسمی رسانه.",
    Icon: FiCalendar,
  },
  {
    title: "آرشیو آرتیست‌ها",
    desc: "آغاز ساخت صفحات اختصاصی برای آرتیست‌ها و تکمیل آرشیو.",
    Icon: FiUser,
  },
  {
    title: "نسخه‌ی دوم سایت",
    desc: "ارائه‌ی تجربه‌ی بهتر، امکانات بیشتر و محتوای عمیق‌تر برای مخاطبان.",
    Icon: FiMonitor,
  },
];

const socials = [
  {
    label: "اینستاگرام",
    href: "https://instagram.com/firstgenrap",
    color: "#E1306C",
    Icon: FaInstagram,
    active: true,
  },
  {
    label: "تلگرام",
    href: "#",
    color: "#2AABEE",
    Icon: FaTelegramPlane,
    active: false,
  },
  {
    label: "اسپاتیفای",
    href: "#",
    color: "#1DB954",
    Icon: FaSpotify,
    active: false,
  },
  {
    label: "یوتیوب",
    href: "#",
    color: "#FF0000",
    Icon: FaYoutube,
    active: false,
  },
];

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function CountUp({ value, duration = 900 }) {
  const target = parseInt(value, 10) || 0
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    let frame
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return <span ref={ref}>{count}</span>
}

function TimelineCard({ item, flip = false, dark }) {
  const accent = dark ? "text-acid" : "text-light-accent";
  const border = dark ? "border-line" : "border-light-line";
  const bg = dark ? "bg-surface" : "bg-light-surface";
  const ink = dark ? "text-ink" : "text-light-ink";
  const muted = dark ? "text-muted" : "text-light-muted";

  const iconBox = (
    <div
      className={`flex h-11 w-11 sm:h-14 sm:w-14 flex-none items-center justify-center rounded-lg border ${border} ${bg}`}
    >
      {item.year ? (
        <span className={`font-numeral text-sm sm:text-base ${accent}`}>{item.year}</span>
      ) : (
        item.Icon && <item.Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${accent}`} />
      )}
    </div>
  );

  const textBox = (
    <div
      className={`flex-1 rounded-lg border ${border} ${bg} px-3 sm:px-4 py-2.5 sm:py-3`}
      dir="rtl"
    >
      <h3
        className={`text-sm sm:text-base ${ink}`}
        style={{ fontFamily: "Estedad", fontWeight: 800 }}
      >
        {item.title}
      </h3>
      <p className={`mt-1 font-body text-xs sm:text-sm ${muted}`}>{item.desc}</p>
    </div>
  );

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      {flip ? (
        <>
          {iconBox}
          {textBox}
        </>
      ) : (
        <>
          {textBox}
          {iconBox}
        </>
      )}
    </div>
  );
}

export default function About({ dark = true }) {
  const ink = dark ? "text-ink" : "text-light-ink";
  const muted = dark ? "text-muted" : "text-light-muted";
  const accent = dark ? "text-acid" : "text-light-accent";
  const border = dark ? "border-line" : "border-light-line";
  const bg = dark ? "bg-surface" : "bg-light-surface";
  const sectionBg = dark
    ? "bg-surface border-line"
    : "bg-light-surface2 border-light-line";
  const heroBg = dark
    ? "from-bg via-bg/70 to-bg/10"
    : "from-white via-white/80 to-white/20";
  const heroTitle = dark ? "text-ink" : "text-light-ink";
  const heroSub = dark ? "text-white/70" : "text-light-muted";
  const dotBorder = dark ? "border-bg" : "border-light-bg";
  const dotBg = dark ? "bg-acid" : "bg-light-accent";
  const lineBg = dark ? "bg-line" : "bg-light-line";
  const accentBtn = dark
    ? "border-acid text-acid hover:bg-acid hover:text-bg"
    : "border-light-accent text-light-accent hover:bg-light-accent hover:text-white";
  const accentBar = dark ? "bg-acid" : "bg-light-accent";

  return (
    <div>
      {/* هیرو */}
      <section className="relative flex h-[22rem] sm:h-[28rem] md:h-[34rem] items-end overflow-hidden border-b border-line">
        <img
          src="/public/about-hero.png"
          alt="تهران"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${heroBg}`} />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-5 pb-8 sm:pb-12 opacity-0 animate-fadeInUp">
          <p
            className={`font-mono text-[10px] sm:text-xs uppercase tracking-wide2 ${dark ? "text-tape" : "text-light-warning"}`}
          >
            persian hip-hop archive
          </p>
          <h1
            className={`mt-2 font-numeral text-3xl tracking-tightest drop-shadow-lg sm:text-5xl md:text-6xl ${heroTitle}`}
          >
            FIRSTGEN
            <span className={dark ? "text-heat" : "text-light-accent"}>
              RAP
            </span>
          </h1>
          <p
            className={`mt-2 text-base sm:text-xl ${heroTitle}`}
            style={{ fontFamily: "Estedad", fontWeight: 800 }}
          >
            صدای مستقل رپ فارسی
          </p>
          <p className={`mt-4 max-w-md font-body text-xs sm:text-sm leading-6 sm:leading-7 ${heroSub}`}>
            {" "}
            FirstGenRap رسانه‌ای مستقل برای رپ فارسیه. هر هفته چارت برترین
            آهنگ‌ها رو منتشر می‌کنیم و با اخبار، ریویو و تحلیل، مسیر این موسیقی
            رو دنبال می‌کنیم.
          </p>
          <Link
            to="/chart"
            className={`mt-5 sm:mt-6 inline-block rounded border px-4 sm:px-5 py-1.5 sm:py-2 font-mono text-xs sm:text-sm transition-colors ${accentBtn}`}
          >
            مشاهده‌ی چارت هفتگی ↗
          </Link>
        </div>
      </section>

      {/* ما چه کاری می‌کنیم */}
      <section className="mx-auto max-w-5xl px-4 sm:px-5 py-10 sm:py-14">
        <h2
          className={`text-center text-xl sm:text-2xl ${ink}`}
          style={{ fontFamily: "Estedad", fontWeight: 800 }}
        >
          ما چه کاری می‌کنیم؟
        </h2>
        <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 sm:grid-cols-3">
          {[
            {
              Icon: FiArchive,
              title: "آرشیو",
              desc: "آرشیو کامل آرتیست‌ها، آلبوم‌ها، ترک‌ها و تاریخچه‌ی رپ فارسی از گذشته تا امروز.",
            },
            {
              Icon: FiBarChart2,
              title: "چارت",
              desc: "هر هفته جدیدترین چارت رپ فارسی بر اساس داده‌ها و شنیده‌ها.",
            },
            {
              Icon: FiFileText,
              title: "خبر و تحلیل",
              desc: "اخبار روز رپ فارسی، بررسی آلبوم‌ها، مصاحبه‌ها و تحلیل‌های اختصاصی.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className={`rounded-lg border ${border} ${bg} p-4 sm:p-5 opacity-0 animate-fadeInUp`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <item.Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${accent}`} />
              <h3
                className={`mt-3 text-sm sm:text-base ${ink}`}
                style={{ fontFamily: "Estedad", fontWeight: 800 }}
              >
                {item.title}
              </h3>
              <p className={`mt-1 font-body text-xs sm:text-sm ${muted}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* آمار */}
      <section className={`border-y ${sectionBg}`}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 sm:gap-6 px-4 sm:px-5 py-8 sm:py-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className={`font-numeral text-2xl sm:text-3xl md:text-4xl ${accent}`}>
                +<CountUp value={s.value} />
              </p>
              <p className={`mt-1 font-body text-xs sm:text-sm ${muted}`}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* تایم‌لاین */}
      <section className="mx-auto max-w-4xl px-4 sm:px-5 py-10 sm:py-14">
        <h2
          className={`text-center text-xl sm:text-2xl ${ink}`}
          style={{ fontFamily: "Estedad", fontWeight: 800 }}
        >
          مسیر ما
        </h2>

        {/* موبایل: لیست تک‌ستونه، خط سمت راست */}
        <div className="relative mt-8 sm:mt-10 sm:hidden" dir="rtl">
          <div className={`absolute right-[21px] top-2 h-[calc(100%-1rem)] w-px ${lineBg}`} />
          <div className="space-y-5">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <TimelineCard item={item} flip dark={dark} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* دسکتاپ/تبلت: خط وسط با چینش متناوب */}
        <div className="relative mt-10 hidden sm:block" dir="ltr">
          <div
            className={`absolute left-1/2 top-2 h-[calc(100%-1rem)] w-px -translate-x-1/2 ${lineBg}`}
          />
          <div className="space-y-4">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="relative flex items-center">
                <div className="flex-1 pl-4">
                  {i % 2 === 0 && <TimelineCard item={item} flip dark={dark} />}
                </div>
                <span
                  className={`relative z-10 h-4 w-4 flex-none animate-pulseSoft rounded-full border-[3px] ${dotBorder} ${dotBg}`}
                />
                <div className="flex-1 pr-4">
                  {i % 2 !== 0 && (
                    <TimelineCard item={item} flip={false} dark={dark} />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* شبکه‌های اجتماعی */}
      <section className="mx-auto max-w-5xl px-4 sm:px-5 pb-12 sm:pb-16 text-center">
        <h2
          className={`text-lg sm:text-xl ${ink}`}
          style={{ fontFamily: "Estedad", fontWeight: 800 }}
        >
          به جمع ما بپیوندید
        </h2>
        <div className={`mx-auto mt-2 h-0.5 w-16 ${accentBar}`} />
        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-2 rounded-full border ${bg} px-4 sm:px-5 py-2 sm:py-2.5 font-body text-xs sm:text-sm transition-transform hover:-translate-y-0.5`}
              style={{
                borderColor: s.color,
                color: s.color,
                opacity: s.active ? 1 : 0.35,
                cursor: s.active ? "pointer" : "not-allowed",
              }}
            >
              <s.Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              {s.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
