import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Chart from "./pages/Chart.jsx";
import Articles from "./pages/Articles.jsx";
import ArticleDetail from "./pages/ArticleDetail.jsx";
import ArtistProfile from "./pages/ArtistProfile.jsx";
import Artists from "./pages/Artists.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    // transition موقت اضافه می‌کنیم فقط هنگام تغییر تم
    root.style.transition = "background-color 0.35s ease, color 0.35s ease";
    if (dark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    localStorage.setItem("theme", dark ? "dark" : "light");
    // بعد از اتمام transition برمی‌داریم تا بقیه چیزها کند نشن
    const t = setTimeout(() => {
      root.style.transition = "";
    }, 400);
    return () => clearTimeout(t);
  }, [dark]);

  return (
    <div
      className={`flex min-h-screen flex-col ${dark ? "bg-bg text-ink" : "bg-light-bg text-light-ink"}`}
    >
      <Navbar dark={dark} setDark={setDark} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home dark={dark} />} />
          <Route path="/chart" element={<Chart dark={dark} />} />
          <Route path="/articles" element={<Articles dark={dark} />} />
          <Route
            path="/articles/:slug"
            element={<ArticleDetail dark={dark} />}
          />
          <Route
            path="/artists/:slug"
            element={<ArtistProfile dark={dark} />}
          />
          <Route path="/about" element={<About dark={dark} />} />
          <Route path="*" element={<NotFound dark={dark} />} />
          <Route path="/artists" element={<Artists dark={dark} />} />
        </Routes>
      </main>
      <Footer dark={dark} />
    </div>
  );
}
