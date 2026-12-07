"use client";

import React, { useState } from "react";

type Lang = "th" | "en";

interface TopicItem {
  id: string;
  category: "deep-space" | "phenomena" | "tech";
  catLabelTh: string;
  catLabelEn: string;
  titleTh: string;
  titleEn: string;
  summaryTh: string;
  summaryEn: string;
  keyFactTh: string;
  keyFactEn: string;
}

const TOPICS: TopicItem[] = [
  {
    id: "black-hole",
    category: "deep-space",
    catLabelTh: "วัตถุห้วงอวกาศลึก",
    catLabelEn: "Deep Space",
    titleTh: "หลุมดำ (Black Hole)",
    titleEn: "Black Hole",
    summaryTh:
      "บริเวณในอวกาศที่มีแรงโน้มถ่วงมหาศาลจนแม้แต่แสงก็ไม่สามารถหนีออกมาได้ เกิดจากการยุบตัวของดาวฤกษ์มวลมากเมื่อสิ้นอายุขัย",
    summaryEn:
      "A region of spacetime where gravity is so strong that nothing—not even light—can escape, typically formed from collapsing massive stars.",
    keyFactTh: "ขอบเขตที่ไม่สามารถย้อนกลับได้เรียกว่า ขอบฟ้าเหตุการณ์ (Event Horizon)",
    keyFactEn: "The point of no return around a black hole is called the Event Horizon.",
  },
  {
    id: "galaxy",
    category: "deep-space",
    catLabelTh: "วัตถุห้วงอวกาศลึก",
    catLabelEn: "Deep Space",
    titleTh: "กาแล็กซีทางช้างเผือก (Milky Way)",
    titleEn: "Milky Way Galaxy",
    summaryTh:
      "กาแล็กซีชนิดกังหันมีคานซึ่งเป็นที่อยู่ของระบบสุริยะของเรา ประกอบด้วยดาวฤกษ์กว่า 100,000 - 400,000 ล้านดวง",
    summaryEn:
      "The barred spiral galaxy containing our Solar System, home to an estimated 100 to 400 billion stars.",
    keyFactTh: "ใจกลางทางช้างเผือกมีหลุมดำมวลยิ่งยวดชื่อ Sagittarius A*",
    keyFactEn: "At its center lies a supermassive black hole named Sagittarius A*.",
  },
  {
    id: "nebula",
    category: "deep-space",
    catLabelTh: "วัตถุห้วงอวกาศลึก",
    catLabelEn: "Deep Space",
    titleTh: "เนบิวลา (Nebula)",
    titleEn: "Nebula",
    summaryTh:
      "กลุ่มเมฆฝุ่นและก๊าซขนาดมหึมาในอวกาศ เป็นแหล่งกำเนิดดาวฤกษ์ดวงใหม่ (Stellar Nursery) หรือซากที่หลงเหลือจากการระเบิดซูเปอร์โนวา",
    summaryEn:
      "Giant clouds of dust and gas in space that serve as stellar nurseries for newborn stars or remnants of supernovae.",
    keyFactTh: "เนบิวลานายพราน (Orion Nebula) สามารถมองเห็นได้ด้วยตาเปล่าในคืนเดือนมืด",
    keyFactEn: "The Orion Nebula is visible to the naked eye under dark skies.",
  },
  {
    id: "meteor-shower",
    category: "phenomena",
    catLabelTh: "ปรากฏการณ์ดาราศาสตร์",
    catLabelEn: "Celestial Events",
    titleTh: "ฝนดาวตก (Meteor Shower)",
    titleEn: "Meteor Shower",
    summaryTh:
      "เกิดขึ้นเมื่อโลกโคจรตัดผ่านสายธารเศษฝุ่นและหินที่ดาวหางหรือดาวเคราะห์น้อยทิ้งไว้ เศษฝุ่นเสียดสีกับชั้นบรรยากาศโลกเกิดเป็นแสงวาบบนท้องฟ้า",
    summaryEn:
      "Occurs when Earth passes through debris trails left by comets or asteroids, burning up in the atmosphere as bright streaks.",
    keyFactTh: "ฝนดาวตกเด่นในไทย เช่น ฝนดาวตกเพอร์เซอิดส์ (ส.ค.) และเจมินิดส์ (ธ.ค.)",
    keyFactEn: "Major annual showers include the Perseids (August) and Geminids (December).",
  },
  {
    id: "eclipse",
    category: "phenomena",
    catLabelTh: "ปรากฏการณ์ดาราศาสตร์",
    catLabelEn: "Celestial Events",
    titleTh: "สุริยุปราคา & จันทรุปราคา",
    titleEn: "Solar & Lunar Eclipses",
    summaryTh:
      "สุริยุปราคาเกิดเมื่อดวงจันทร์โคจรมาบังดวงอาทิตย์ ส่วนจันทรุปราคาเกิดเมื่อโลกโคจรมาอยู่ระหว่างดวงอาทิตย์กับดวงจันทร์ทำให้เงาโลกบังดวงจันทร์",
    summaryEn:
      "Solar eclipses happen when the Moon blocks the Sun; lunar eclipses happen when Earth casts its shadow across the Moon.",
    keyFactTh: "ห้ามมองดวงอาทิตย์ด้วยตาเปล่าขณะเกิดสุริยุปราคา ต้องใช้แว่นดูดวงอาทิตย์มาตรฐานเท่านั้น",
    keyFactEn: "Never look directly at a solar eclipse without certified solar viewing filters.",
  },
  {
    id: "jwst",
    category: "tech",
    catLabelTh: "เทคโนโลยีอวกาศ",
    catLabelEn: "Space Tech",
    titleTh: "กล้องโทรทรรศน์อวกาศเจมส์ เวบบ์ (JWST)",
    titleEn: "James Webb Space Telescope (JWST)",
    summaryTh:
      "กล้องโทรทรรศน์อวกาศอินฟราเรดขนาดใหญ่ที่สุด สามารถมองย้อนอดีตไปดูกาแล็กซีแรกเริ่มของเอกภพ และวิเคราะห์ชั้นบรรยากาศของดาวเคราะห์นอกระบบสุริยะ",
    summaryEn:
      "The largest infrared space telescope, observing the earliest galaxies of the universe and analyzing exoplanet atmospheres.",
    keyFactTh: "กระจกปฐมภูมิเคลือบทองคำขนาดเส้นผ่านศูนย์กลาง 6.5 เมตร",
    keyFactEn: "Features a 6.5-meter gold-coated segmented primary mirror.",
  },
];

export default function Encyclopedia({ lang }: { lang: Lang }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = TOPICS.filter((item) => {
    const matchCat = category === "all" || item.category === category;
    const q = search.toLowerCase().trim();
    if (!q) return matchCat;
    return (
      item.titleTh.toLowerCase().includes(q) ||
      item.titleEn.toLowerCase().includes(q) ||
      item.summaryTh.toLowerCase().includes(q) ||
      item.summaryEn.toLowerCase().includes(q)
    );
  });

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/75 p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">
            {lang === "th"
              ? "คลังความรู้ดาราศาสตร์ (Astronomy Encyclopedia)"
              : "Astronomy Encyclopedia & Guides"}
          </h2>
          <p className="text-sm text-slate-400">
            {lang === "th"
              ? "รวมเนื้อหาสำคัญตั้งแต่ปรากฏการณ์บนท้องฟ้า วัตถุห้วงอวกาศลึก ไปจนถึงเทคโนโลยีอวกาศ"
              : "Explore celestial phenomena, deep space objects, and modern space exploration technology."}
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            lang === "th" ? "ค้นหาหัวข้อ เช่น หลุมดำ, ฝนดาวตก..." : "Search topics..."
          }
          className="w-full rounded-lg border border-white/15 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none md:w-64"
        />
      </div>

      {/* Category Filter */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[
          { id: "all", th: "ทั้งหมด", en: "All Topics" },
          { id: "deep-space", th: "ห้วงอวกาศลึก", en: "Deep Space" },
          { id: "phenomena", th: "ปรากฏการณ์ดาราศาสตร์", en: "Phenomena" },
          { id: "tech", th: "เทคโนโลยีอวกาศ", en: "Space Tech" },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              category === cat.id
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {lang === "th" ? cat.th : cat.en}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/85 p-5"
          >
            <div>
              <span className="inline-block rounded-md bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                {lang === "th" ? item.catLabelTh : item.catLabelEn}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">
                {lang === "th" ? item.titleTh : item.titleEn}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {lang === "th" ? item.summaryTh : item.summaryEn}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs text-amber-200">
              ✦ {lang === "th" ? item.keyFactTh : item.keyFactEn}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}