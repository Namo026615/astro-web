"use client";

import React, { useEffect, useState } from "react";

type Lang = "th" | "en";

interface NewsItem {
  id: string;
  region: "global" | "th";
  source: string;
  title: string;
  summary: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
}

export default function NewsFeed({ lang }: { lang: Lang }) {
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [filter, setFilter] = useState<"all" | "th" | "global">("all");
  const [loading, setLoading] = useState<boolean>(true);

  const loadNews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/news");
      const data = await res.json();
      setArticles(data.articles || []);
    } catch {
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const filteredArticles = articles.filter((item) => {
    if (filter === "all") return true;
    return item.region === filter;
  });

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/75 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">
            {lang === "th"
              ? "ข่าวดาราศาสตร์อัปเดตอัตโนมัติ (ไทย & ต่างประเทศ)"
              : "Live Astronomy News Feed (Thailand & Global)"}
          </h2>
          <p className="text-sm text-slate-400">
            {lang === "th"
              ? "ดึงข้อมูลข่าวสารอวกาศและดาราศาสตร์ล่าสุดแบบเรียลไทม์"
              : "Automatically aggregated updates from international space agencies and Thai astronomy sources."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === "all"
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {lang === "th" ? "ทั้งหมด" : "All"}
          </button>
          <button
            onClick={() => setFilter("th")}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === "th"
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            🇹🇭 {lang === "th" ? "ข่าวไทย" : "Thailand"}
          </button>
          <button
            onClick={() => setFilter("global")}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === "global"
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            🌍 {lang === "th" ? "ต่างประเทศ" : "Global"}
          </button>
          <button
            onClick={loadNews}
            className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15"
            title={lang === "th" ? "รีเฟรชข่าว" : "Refresh"}
          >
            ↻
          </button>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-52 animate-pulse rounded-xl border border-white/10 bg-slate-950/60 p-5"
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-slate-950/85 transition hover:border-indigo-400/40"
            >
              <div>
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-40 w-full object-cover"
                  />
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        item.region === "th"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-indigo-500/20 text-indigo-300"
                      }`}
                    >
                      {item.region === "th" ? "🇹🇭 " : "🌍 "}
                      {item.source}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 px-5 py-3 text-xs">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  {lang === "th" ? "อ่านข่าวต้นฉบับ ↗" : "Read Article ↗"}
                </a>

                {item.region === "global" && lang === "th" && (
                  <a
                    href={`https://translate.google.com/translate?sl=en&tl=th&u=${encodeURIComponent(
                      item.url
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/15"
                  >
                    แปลเป็นไทย ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}