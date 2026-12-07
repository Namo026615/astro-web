"use client";

import React, { useState } from "react";
import SolarSystem from "./components/SolarSystem";
import NewsFeed from "./components/NewsFeed";
import Encyclopedia from "./components/Encyclopedia";

type Lang = "th" | "en";

const CONTENT = {
  th: {
    badge: "ASTRONOMY & COSMOS HUB",
    title: "สำรวจจักรวาลและดาราศาสตร์",
    subtitle:
      "ศูนย์รวมแผนที่ดาวแบบเรียลไทม์ ระบบสุริยะ 3 มิติ ข่าวดาราศาสตร์ทั้งไทยและต่างประเทศ และคลังความรู้ครบวงจร",
    tabSolar: "ระบบสุริยะ 3 มิติ",
    tabSky: "แผนที่ดาว (Stellarium)",
    tabNews: "ข่าวดาราศาสตร์สด",
    tabLearn: "คลังความรู้ดาราศาสตร์",
    skyTitle: "ท้องฟ้าจำลอง Stellarium Web",
    skyDesc: "หมุนดูตำแหน่งดวงดาว ดาวเคราะห์ และกลุ่มดาวบนท้องฟ้าได้ทันที",
    openStellarium: "เปิด Stellarium เต็มจอ",
  },
  en: {
    badge: "ASTRONOMY & COSMOS HUB",
    title: "Explore the Universe & Astronomy",
    subtitle:
      "Your all-in-one hub for real-time star maps, 3D solar system exploration, global + Thai astronomy news, and knowledge guides.",
    tabSolar: "3D Solar System",
    tabSky: "Star Map (Stellarium)",
    tabNews: "Live Astronomy News",
    tabLearn: "Encyclopedia",
    skyTitle: "Stellarium Web Sky View",
    skyDesc: "Explore stars, planets, and constellations interactively right from your browser.",
    openStellarium: "Open Stellarium Fullscreen",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("th");
  const [activeTab, setActiveTab] = useState<"solar" | "sky" | "news" | "learn">("solar");

  const t = CONTENT[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/20 text-lg">
              ✦
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-indigo-400">
                {t.badge}
              </p>
              <p className="text-sm font-bold text-white">COSMOS STUDIO</p>
            </div>
          </div>

          <button
            onClick={() => setLang(lang === "th" ? "en" : "th")}
            className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            {lang === "th" ? "🇬🇧 English" : "🇹🇭 ภาษาไทย"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-8 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-950 p-6 shadow-2xl md:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            {t.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300 md:text-lg">
            {t.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab("solar")}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === "solar"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t.tabSolar}
            </button>
            <button
              onClick={() => setActiveTab("sky")}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === "sky"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t.tabSky}
            </button>
            <button
              onClick={() => setActiveTab("news")}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === "news"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t.tabNews}
            </button>
            <button
              onClick={() => setActiveTab("learn")}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === "learn"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t.tabLearn}
            </button>
          </div>
        </section>

        {activeTab === "solar" && <SolarSystem lang={lang} />}
        {activeTab === "news" && <NewsFeed lang={lang} />}
        {activeTab === "learn" && <Encyclopedia lang={lang} />}

        {activeTab === "sky" && (
          <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-white">{t.skyTitle}</h2>
                <p className="text-sm text-slate-400">{t.skyDesc}</p>
              </div>
              <a
                href="https://stellarium.com/sky/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-200 hover:bg-indigo-500/30"
              >
                {t.openStellarium} ↗
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <iframe
                src="https://stellarium.com/sky/"
                title="Stellarium Sky"
                className="h-[520px] w-full border-0"
                allowFullScreen
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}