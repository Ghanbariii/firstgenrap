import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChartRow from "../components/ChartRow.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import TrendingBar from "../components/TrendingBar.jsx";
import { getChartEntries, getArticles } from "../lib/contentful.js";

export default function Home({ dark = true }) {
  const [topThree, setTopThree] = useState([]);
  const [latestArticles, setLatestArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getChartEntries(3), getArticles(2)])
      .then(([chart, articles]) => {
        setTopThree(chart);
        setLatestArticles(articles);
      })
      .catch((err) => console.error("Contentful fetch failed:", err))
      .finally(() => setLoading(false));
  }, []);

  const sectionBg = dark
    ? "bg-surface border-line"
    : "bg-light-surface2 border-light-line";
  const mutedText = dark ? "text-muted" : "text-light-muted";
  const accentText = dark ? "text-acid" : "text-light-accent";
  const tapeText = dark ? "text-tape" : "text-light-warning";

  return (
    <div>
      <TrendingBar dark={dark} />
      <section className={`relative overflow-hidden border-b ${sectionBg}`}>
        {/* کاور رتبه‌ی اول، به‌صورت پس‌زمینه‌ی محو پشت هیرو */}
        {!loading && topThree[0]?.coverImage && (
          <img
            src={topThree[0].coverImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{ opacity: 0.12, filter: "blur(28px)" }}
          />
        )}

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-5 py-6 sm:py-7">
          <p
            className={`font-caption font-light text-[11px] sm:text-xs uppercase tracking-wide2 ${tapeText}`}
          >
            چارت این هفته
          </p>
          <h1
            className="mt-2 text-2xl opacity-0 animate-fadeInUp sm:text-3xl md:text-4xl"
            style={{
              fontFamily: "Estedad",
              fontWeight: 800,
              color: dark ? "#F2F0EA" : "#111827",
            }}
          >
            صدای رپ فارسی، رتبه به رتبه
          </h1>
          <p className={`mt-3 max-w-md font-body text-xs sm:text-sm ${mutedText}`}>
            هر هفته برترین آهنگ‌های رپ فارسی رو رصد می‌کنیم و رتبه‌بندی می‌کنیم.
          </p>

          <div className="mt-5 sm:mt-6">
            {loading && (
              <p className={`font-body text-sm ${mutedText}`}>
                در حال بارگذاری...
              </p>
            )}
            {!loading && topThree.length === 0 && (
              <p className={`font-body text-sm ${mutedText}`}>
                هنوز هیچ آهنگی توی چارت ثبت نشده.
              </p>
            )}
            {topThree.map((entry, i) => (
              <ChartRow key={entry.rank} entry={entry} index={i} dark={dark} />
            ))}
          </div>

          <Link
            to="/chart"
            className={`mt-5 inline-block font-en text-sm ${accentText} hover:underline`}
          >
            مشاهده‌ی چارت کامل ←
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-5 py-6 sm:py-8">
        <div className="mb-5 sm:mb-6 flex items-center justify-between">
          <h2
            className="text-lg sm:text-xl"
            style={{
              fontFamily: "Estedad",
              fontWeight: 700,
              color: dark ? "#F2F0EA" : "#111827",
            }}
          >
            آخرین اخبار
          </h2>
          <Link
            to="/articles"
            className={`font-en text-xs ${accentText} hover:underline`}
          >
            همه‌ی اخبار ←
          </Link>
        </div>
        {!loading && latestArticles.length === 0 && (
          <p className={`font-body text-sm ${mutedText}`}>
            هنوز هیچ مقاله‌ای منتشر نشده.
          </p>
        )}

        {/* ۲ کارت بزرگ */}
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
          {latestArticles.slice(0, 2).map((a, i) => (
            <ArticleCard
              key={a.slug}
              article={a}
              index={i}
              dark={dark}
              featured
            />
          ))}
        </div>

        {/* ۳ کارت کوچک */}
        {latestArticles.length > 2 && (
          <div className="mt-4 sm:mt-5 grid gap-4 sm:grid-cols-3">
            {latestArticles.slice(2, 5).map((a, i) => (
              <ArticleCard
                key={a.slug}
                article={a}
                index={i + 2}
                dark={dark}
                featured={false}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
