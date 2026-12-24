import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoresCta } from "@/components/SiteChrome";
import {
  articles,
  formatDate,
  getArticle,
  getCategoryPeers,
  getRelatedArticles,
} from "@/lib/articles";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/health/${article.slug}`,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const peers = getCategoryPeers(article, new Set(related.map((r) => r.slug)));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/health/${article.slug}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: "zh-Hant",
    articleSection: article.category,
    keywords: article.keywords,
    citation: article.citations,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/health/${article.slug}`,
    },
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-head">
        <p className="reading-back">
          <Link href="/">首頁</Link> / <Link href="/health">健康知識</Link> /{" "}
          {article.category}
        </p>
        <div className="article-meta">
          <span>{article.category}</span>
          <time dateTime={article.datePublished}>
            發布：{formatDate(article.datePublished)}
          </time>
          <time dateTime={article.dateModified}>
            更新：{formatDate(article.dateModified)}
          </time>
        </div>
        <h1>{article.title}</h1>
        <p className="reading-description">{article.description}</p>
        <p className="article-byline">
          <Link href="/about">{SITE_NAME}・資料整理</Link>
          ，附衛教來源；一般健康知識參考，非個別醫療建議
        </p>
      </div>

      <article
        className="content-body"
        dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
      />

      <aside aria-label="找店家">
        <StoresCta />
      </aside>

      {peers.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <h2>更多「{article.category}」文章</h2>
          <ul>
            {peers.map((r) => (
              <li key={r.slug}>
                <Link href={`/health/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <h2>接著閱讀</h2>
          <div className="article-list">
            {related.map((r) => (
              <Link
                key={r.slug}
                className="article-item"
                href={`/health/${r.slug}`}
              >
                <div className="meta">
                  <span>{r.category}</span>
                  <span>{formatDate(r.datePublished)}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
