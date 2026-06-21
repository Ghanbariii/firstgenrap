import { Link } from 'react-router-dom'
import { FiArchive, FiBarChart2, FiFileText, FiCalendar, FiUser, FiMonitor } from 'react-icons/fi'
import { FaInstagram, FaTelegramPlane, FaSpotify, FaYoutube } from 'react-icons/fa'

function ArchiveIcon() {
  return <FiArchive className="h-7 w-7 text-acid" />
}

function ChartIcon() {
  return <FiBarChart2 className="h-7 w-7 text-acid" />
}

function NewsIcon() {
  return <FiFileText className="h-7 w-7 text-acid" />
}

function CalendarIcon() {
  return <FiCalendar className="h-6 w-6 text-acid" />
}

function PersonIcon() {
  return <FiUser className="h-6 w-6 text-acid" />
}

function LaptopIcon() {
  return <FiMonitor className="h-6 w-6 text-acid" />
}

// آیکون‌های شبکه‌ی اجتماعی از react-icons

// TODO: این عددها رو با آمار واقعی سایت خودت آپدیت کن (همینایی که الان نوشتم صرفاً نمونه‌ست)
const stats = [
  { label: 'آهنگ در آرشیو ما', value: '2' },
  { label: 'آرتیست بررسی‌شده', value: '6' },
  { label: 'مقاله منتشرشده', value: '1' },
]

// TODO: این تایم‌لاین رو با مسیر واقعی پروژه‌ت هماهنگ کن
const timeline = [
  {
    year: '2026',
    title: 'شروع پروژه',
    desc: 'تأسیس FirstGenRap با هدف آرشیو و مستندسازی رپ فارسی.',
    icon: null, // این آیتم به‌جای آیکون، خود سال رو نشون می‌ده
  },
  {
    title: 'اولین نسخه‌ی چارت',
    desc: 'انتشار اولین نسخه‌ی چارت هفتگی رپ فارسی و آغاز فعالیت رسمی رسانه.',
    icon: <CalendarIcon />,
  },
  {
    title: 'آرشیو آرتیست‌ها',
    desc: 'آغاز ساخت صفحات اختصاصی برای آرتیست‌ها و تکمیل آرشیو.',
    icon: <PersonIcon />,
  },
  {
    title: 'نسخه‌ی دوم سایت',
    desc: 'ارائه‌ی تجربه‌ی بهتر، امکانات بیشتر و محتوای عمیق‌تر برای مخاطبان.',
    icon: <LaptopIcon />,
  },
]

const socials = [
  { label: 'اینستاگرام', href: 'https://instagram.com/firstgenrap', color: '#E1306C', icon: <FaInstagram className="h-5 w-5" />, active: true },
  { label: 'تلگرام', href: '#', color: '#2AABEE', icon: <FaTelegramPlane className="h-5 w-5" />, active: false },
  { label: 'پلی‌لیست اسپاتیفای', href: '#', color: '#1DB954', icon: <FaSpotify className="h-5 w-5" />, active: false },
  { label: 'یوتیوب', href: '#', color: '#FF0000', icon: <FaYoutube className="h-5 w-5" />, active: false },
]

function TimelineCard({ item, iconOnOuterEdge }) {
  const iconBox = (
    <div className="flex h-16 w-16 flex-none items-center justify-center rounded-lg border border-line bg-surface">
      {item.year ? (
        <span className="font-numeral text-lg text-acid">{item.year}</span>
      ) : (
        item.icon
      )}
    </div>
  )
  const textBlock = (
    <div className="rounded-lg border border-line bg-surface px-4 py-3" dir="rtl">
      <h3 className="text-base text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>{item.title}</h3>
      <p className="mt-1 font-body text-sm text-muted">{item.desc}</p>
    </div>
  )

  return (
    <div className="flex items-center gap-3">
      {iconOnOuterEdge ? (
        <>
          {iconBox}
          {textBlock}
        </>
      ) : (
        <>
          {textBlock}
          {iconBox}
        </>
      )}
    </div>
  )
}

export default function About() {
  return (
    <div>
      {/* هیرو: عکس تمام‌عرض با گرادینت، مثل صفحه‌ی آرتیست */}
      <section className="relative flex h-[28rem] items-end overflow-hidden border-b border-line sm:h-[34rem]">
        <img
          src="/public/about-hero.png"
          alt="تهران"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/10" />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-12 opacity-0 animate-fadeInUp">
          <p className="font-mono text-xs uppercase tracking-wide2 text-tape">
            persian hip-hop archive
          </p>
          <h1 className="mt-2 font-numeral text-4xl tracking-tightest text-ink drop-shadow-lg sm:text-6xl">
            FIRSTGEN<span className="text-heat">RAP</span>
          </h1>
          <p className="mt-2  text-xl  text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
            صدای مستقل رپ فارسی
          </p>
          <p className="mt-4 max-w-md font-body text-sm leading-7 text-muted">
            FirstGenRap رسانه‌ای مستقل برای رپ فارسیه. هر هفته چارت برترین
            آهنگ‌ها رو منتشر می‌کنیم و با اخبار، ریویو و تحلیل، مسیر این
            موسیقی رو دنبال می‌کنیم.
          </p>
          <Link
            to="/chart"
            className="mt-6 inline-block rounded border border-acid px-5 py-2 font-mono text-sm text-acid transition-colors hover:bg-acid hover:text-bg"
          >
            مشاهده‌ی چارت هفتگی ↗
          </Link>
        </div>
      </section>

      {/* ما چه کاری می‌کنیم؟ */}
      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-center  text-2xl  text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
          ما چه کاری می‌کنیم؟
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            { icon: <ArchiveIcon />, title: 'آرشیو', desc: 'آرشیو کامل آرتیست‌ها، آلبوم‌ها، ترک‌ها و تاریخچه‌ی رپ فارسی از گذشته تا امروز.' },
            { icon: <ChartIcon />, title: 'چارت', desc: 'هر هفته جدیدترین چارت رپ فارسی بر اساس داده‌ها و شنیده‌ها.' },
            { icon: <NewsIcon />, title: 'خبر و تحلیل', desc: 'اخبار روز رپ فارسی، بررسی آلبوم‌ها، مصاحبه‌ها و تحلیل‌های اختصاصی.' },
          ].map((item, i) => (
            <div
              key={item.title}
              className="rounded-lg border border-line bg-surface p-5 opacity-0 animate-fadeInUp"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {item.icon}
              <h3 className="mt-3 text-base text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
                {item.title}
              </h3>
              <p className="mt-1 font-body text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* آمار */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-5 py-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-numeral text-3xl text-acid sm:text-4xl">+{s.value}</p>
              <p className="mt-1 font-body text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* مسیر ما — تایم‌لاین زیگزاگ با خط مرکزی */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <h2 className="text-center  text-2xl  text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
          مسیر ما
        </h2>

        <div className="relative mt-10" dir="ltr">
          {/* خط اتصال عمودی، وسط */}
          <div className="absolute left-1/2 top-2 h-[calc(100%-1rem)] w-px -translate-x-1/2 bg-line" />

          <div className="space-y-4">
            {timeline.map((item, i) => {
              const onLeft = i % 2 === 0
              return (
                <div
                  key={item.title}
                  className="relative flex items-center opacity-0 animate-fadeInUp"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <div className="flex-1 pl-4">
                    {onLeft && <TimelineCard item={item} iconOnOuterEdge />}
                  </div>

                  {/* نشانگر روی خط مرکزی */}
                  <span className="relative z-10 h-4 w-4 flex-none rounded-full border-[3px] border-bg bg-acid" />

                  <div className="flex-1 pr-4">
                    {!onLeft && <TimelineCard item={item} iconOnOuterEdge={false} />}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* شبکه‌های اجتماعی */}
      <section className="mx-auto max-w-5xl px-5 pb-16 text-center">
        <h2 className=" text-xl  text-ink" style={{ fontFamily: 'Estedad', fontWeight: 800 }}>
          به جمع ما بپیوندید
        </h2>
        <div className="mx-auto mt-2 h-0.5 w-16 bg-acid" />

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border bg-surface px-5 py-2.5 font-body text-sm text-ink transition-transform hover:-translate-y-0.5"
              style={{ borderColor: s.color, color: s.color, opacity: s.active ? 1 : 0.35, cursor: s.active ? 'pointer' : 'not-allowed' }}
            >
              {s.icon}
              {s.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
