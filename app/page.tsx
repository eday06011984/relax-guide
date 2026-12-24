import Link from "next/link";
import { StoresCta } from "@/components/SiteChrome";
import {
  formatDate,
  getArticle,
  getArticlesByCategory,
  getLatestArticles,
} from "@/lib/articles";

// "第一次找按摩，先走完這四步" reading path migrated from the old homepage.
const START_HERE_SLUGS = [
  "before-your-massage",
  "first-massage-checklist",
  "massage-pressure-pain-scale",
  "post-massage-soreness",
];

export default function HomePage() {
  const startHere = START_HERE_SLUGS.map((slug) => getArticle(slug)).filter(
    (a) => a !== undefined,
  );
  const categories = [...getArticlesByCategory().entries()];
  const latest = getLatestArticles(6);
  const districtGuides = [...getArticlesByCategory().values()]
    .flat()
    .filter((a) => a.slug.startsWith("kaohsiung-"));

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">RELAX GUIDE · WELLNESS JOURNAL</p>
            <h1>高雄按摩舒壓，先看懂再選擇。</h1>
            <p className="lede">
              懂一點身體，多一點放鬆。按摩有什麼幫助？痠痛該注意什麼？
              把健康知識，變成日常照顧自己的起點。
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/health">
                閱讀按摩與舒壓知識
              </Link>
              <Link className="btn ghost" href="/stores">
                高雄按摩店家名錄
              </Link>
            </div>
          </div>
          <div className="hero-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/spa.jpg" alt="暖光按摩空間的情境示意" />
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">START HERE</p>
        <h2>第一次找按摩，先走完這四步</h2>
        <p className="sub">
          依目前需要選讀：先了解注意事項，再準備預約問題、溝通力道，最後閱讀按摩後的觀察重點。
        </p>
        <div className="article-list">
          {startHere.map((a, i) => (
            <Link key={a.slug} className="article-item" href={`/health/${a.slug}`}>
              <div className="meta">
                <span>{a.category}</span>
                <span>{formatDate(a.datePublished)}</span>
              </div>
              <h3>
                {i + 1}. {a.title}
              </h3>
              <p>{a.description}</p>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 16 }}>
          <Link href="/health/kaohsiung-first-massage-guide">
            在高雄安排按摩：交通、預約與費用確認清單 →
          </Link>
        </p>
      </section>

      <section className="section">
        <h2>從你關心的主題開始</h2>
        <p className="sub">
          從有來源的按摩與舒壓知識開始，協助你判斷需求、理解服務界線。本站目前以知識內容為主，店家資訊將於後續階段加入。
        </p>
        <div className="card-grid">
          {categories.map(([cat, list], i) => (
            <Link key={cat} className="card" href={`/health#topic-${i}`}>
              <span className="tag">{list.length} 篇</span>
              <h3>{cat}</h3>
              <p>{list[0]?.title}</p>
            </Link>
          ))}
          <Link className="card" href="/stores">
            <span className="tag">建置中</span>
            <h3>高雄按摩店家名錄</h3>
            <p>依地區與服務類型找店家，店家刊登開放申請中。</p>
          </Link>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">LATEST READING</p>
        <h2>最新健康資訊</h2>
        <p className="sub">
          <Link href="/health">全部文章 →</Link>
        </p>
        <div className="article-list">
          {latest.map((a) => (
            <Link key={a.slug} className="article-item" href={`/health/${a.slug}`}>
              <div className="meta">
                <span>{a.category}</span>
                <span>{formatDate(a.datePublished)}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {districtGuides.length > 0 && (
        <section className="section">
          <h2>高雄各區按摩指南</h2>
          <p className="sub">住高雄？先看你那一區的挑店與預約重點。</p>
          <div className="article-list">
            {districtGuides.map((a) => (
              <Link key={a.slug} className="article-item" href={`/health/${a.slug}`}>
                <div className="meta">
                  <span>{a.category}</span>
                  <span>{formatDate(a.datePublished)}</span>
                </div>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <StoresCta />
    </div>
  );
}
