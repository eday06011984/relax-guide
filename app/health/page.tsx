import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "按摩與健康知識｜舒壓、痠痛、循環與睡眠",
  description:
    "按摩舒壓知識網站，整理按摩好處、肩頸痠痛、血液循環、睡眠與按摩注意事項。附衛教來源，幫你了解身體需求與放鬆方法。",
};

export default function HealthPage() {
  const categories = [...getArticlesByCategory().entries()];

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="reading-back">
          <Link href="/">首頁</Link> / 健康知識
        </p>
        <p className="eyebrow">WELLNESS JOURNAL</p>
        <h1>按摩與健康知識</h1>
        <p className="lede">
          讀懂按摩的可能助益與限制，找到適合自己的放鬆方式。
        </p>
      </div>

      <div className="filters" aria-label="主題分類">
        {categories.map(([cat], i) => (
          <a key={cat} className="chip" href={`#topic-${i}`}>
            {cat}
          </a>
        ))}
      </div>

      {categories.map(([cat, list], i) => (
        <section key={cat} className="section" id={`topic-${i}`}>
          <h2>{cat}</h2>
          <p className="sub">{list.length} 篇文章</p>
          <div className="article-list">
            {list.map((a) => (
              <Link
                key={a.slug}
                className="article-item"
                href={`/health/${a.slug}`}
              >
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
      ))}
    </div>
  );
}
