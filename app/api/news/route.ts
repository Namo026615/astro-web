import { NextResponse } from "next/server";

export interface NewsItem {
  id: string;
  region: "global" | "th";
  source: string;
  title: string;
  summary: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
}

const THAI_FALLBACK_NEWS: NewsItem[] = [
  {
    id: "th-1",
    region: "th",
    source: "NARIT (สถาบันวิจัยดาราศาสตร์แห่งชาติ)",
    title: "ติดตามปฏิทินปรากฏการณ์ดาราศาสตร์สำคัญตลอดปีในประเทศไทย",
    summary:
      "รวมช่วงเวลาสังเกตการณ์ฝนดาวตก ดาวเคราะห์ใกล้โลก ปรากฏการณ์ดาวเคียงเดือน และกิจกรรมดูดาวทั่วประเทศ",
    url: "https://www.narit.or.th/",
    publishedAt: new Date().toISOString(),
  },
  {
    id: "th-2",
    region: "th",
    source: "GISTDA (สำนักงานพัฒนาเทคโนโลยีอวกาศและภูมิสารสนเทศ)",
    title: "อัปเดตภารกิจดาวเทียมสำรวจโลกและเทคโนโลยีอวกาศของไทย",
    summary:
      "ติดตามข้อมูลภาพถ่ายดาวเทียม ภารกิจสำรวจอวกาศ และการพัฒนาเทคโนโลยีอวกาศในประเทศไทย",
    url: "https://www.gistda.or.th/",
    publishedAt: new Date().toISOString(),
  },
  {
    id: "th-3",
    region: "th",
    source: "ท้องฟ้าจำลองกรุงเทพ (Bangkok Planetarium)",
    title: "รอบการแสดงท้องฟ้าจำลองและนิทรรศการความรู้ดาราศาสตร์",
    summary:
      "เรียนรู้กลุ่มดาวตามฤดูกาล ระบบสุริยะ และสำรวจเอกภพผ่านห้องฉายดาวสำหรับผู้สนใจทุกวัย",
    url: "https://sciplanet.org/",
    publishedAt: new Date().toISOString(),
  },
];

export async function GET() {
  const results: NewsItem[] = [];

  // 1. ดึงข่าวต่างประเทศแบบเรียลไทม์จาก Spaceflight News API (ฟรี ไม่ต้องใช้ API Key)
  try {
    const globalRes = await fetch(
      "https://api.spaceflightnewsapi.net/v4/articles/?limit=6",
      { next: { revalidate: 1800 } }
    );
    if (globalRes.ok) {
      const data = await globalRes.json();
      if (Array.isArray(data.results)) {
        for (const item of data.results) {
          results.push({
            id: `global-${item.id}`,
            region: "global",
            source: item.news_site || "Spaceflight News",
            title: item.title,
            summary: item.summary,
            url: item.url,
            imageUrl: item.image_url,
            publishedAt: item.published_at,
          });
        }
      }
    }
  } catch {
    // ข้ามหากเครือข่ายมีปัญหา
  }

  // 2. ดึงข่าวดาราศาสตร์/อวกาศภาษาไทยผ่าน Google News RSS (คีย์เวิร์ด: ดาราศาสตร์ NARIT)
  try {
    const rssRes = await fetch(
      "https://news.google.com/rss/search?q=%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B9%8C+OR+NARIT&hl=th&gl=TH&ceid=TH:th",
      { next: { revalidate: 1800 } }
    );
    if (rssRes.ok) {
      const xmlText = await rssRes.text();
      const itemMatches = [...xmlText.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 6);

      itemMatches.forEach((match, index) => {
        const block = match[1];
        const titleMatch = block.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/);
        const linkMatch = block.match(/<link>(.*?)<\/link>/);
        const pubDateMatch = block.match(/<pubDate>(.*?)<\/pubDate>/);
        const sourceMatch = block.match(/<source[^>]*>(.*?)<\/source>/);

        const rawTitle = (titleMatch?.[1] || titleMatch?.[2] || "").trim();
        const url = (linkMatch?.[1] || "").trim();
        const source = (sourceMatch?.[1] || "ข่าวดาราศาสตร์ไทย").trim();
        const pubDate = pubDateMatch?.[1]
          ? new Date(pubDateMatch[1]).toISOString()
          : new Date().toISOString();

        if (rawTitle && url) {
          results.push({
            id: `th-rss-${index}`,
            region: "th",
            source,
            title: rawTitle,
            summary: "คลิกอ่านรายละเอียดข่าวฉบับเต็มจากแหล่งข่าวต้นทาง",
            url,
            publishedAt: pubDate,
          });
        }
      });
    }
  } catch {
    // หากดึง RSS ไม่สำเร็จ จะใช้ข้อมูลสำรองด้านล่าง
  }

  const hasThaiNews = results.some((item) => item.region === "th");
  if (!hasThaiNews) {
    results.push(...THAI_FALLBACK_NEWS);
  }

  return NextResponse.json({ articles: results });
}