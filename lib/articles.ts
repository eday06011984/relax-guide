import articlesData from "../content/articles.json";

export interface Article {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  category: string;
  keywords: string[];
  citations: string[];
  bodyHtml: string;
}

export const articles: Article[] = articlesData as Article[];

export const articlesBySlug = new Map(articles.map((a) => [a.slug, a]));

export function getArticle(slug: string): Article | undefined {
  return articlesBySlug.get(slug);
}

export function getLatestArticles(count: number): Article[] {
  return [...articles]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, count);
}

// Category display order (matches the old site's topic order).
export const CATEGORY_ORDER = [
  "按摩入門",
  "按摩安全",
  "肌肉與痠痛",
  "壓力與放鬆",
  "睡眠與作息",
  "循環與活動",
];

export function getArticlesByCategory(): Map<string, Article[]> {
  const map = new Map<string, Article[]>();
  for (const cat of CATEGORY_ORDER) map.set(cat, []);
  for (const a of articles) {
    const list = map.get(a.category) ?? [];
    list.push(a);
    map.set(a.category, list);
  }
  for (const [cat, list] of map) {
    if (list.length === 0) map.delete(cat);
    else list.sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  }
  return map;
}

// Related articles: half by topical similarity (character-bigram overlap of
// title + keywords, same category boosted), half by a deterministic ring
// within the category. Same approach as the pingan-care fix: the ring
// guarantees every article is linked from its category neighbours, so no
// article is an orphan and crawlers can reach the whole archive.
const bigramCache = new Map<string, Set<string>>();
function bigrams(article: Article): Set<string> {
  let grams = bigramCache.get(article.slug);
  if (!grams) {
    const text = `${article.title}${article.keywords.join("")}`.replace(
      /[^一-鿿A-Za-z0-9]/g,
      "",
    );
    grams = new Set<string>();
    for (let i = 0; i + 1 < text.length; i++) grams.add(text.slice(i, i + 2));
    bigramCache.set(article.slug, grams);
  }
  return grams;
}

// Category peers: a deterministic rotating window of other articles in the
// same category (walking forward from this article, skipping any slugs the
// caller already shows, e.g. the related-articles block). Rendered as a
// plain title-link list on article pages so every article links to more of
// its category than the related block alone, densifying the crawl mesh.
export function getCategoryPeers(
  article: Article,
  excludeSlugs: ReadonlySet<string> = new Set(),
  count = 6,
): Article[] {
  const byDate = (a: Article, b: Article) =>
    a.datePublished.localeCompare(b.datePublished) ||
    a.slug.localeCompare(b.slug);
  let pool = articles.filter((a) => a.category === article.category).sort(byDate);
  if (pool.length <= 2) pool = [...articles].sort(byDate);
  const idx = pool.findIndex((a) => a.slug === article.slug);
  const out: Article[] = [];
  for (let d = 1; out.length < count && d < pool.length; d++) {
    const next = pool[(idx + d) % pool.length];
    if (next.slug === article.slug || excludeSlugs.has(next.slug)) continue;
    out.push(next);
  }
  return out;
}

export function getRelatedArticles(article: Article, count = 4): Article[] {
  const ringCount = Math.floor(count / 2);
  const topicalCount = count - ringCount;

  const byDate = (a: Article, b: Article) =>
    a.datePublished.localeCompare(b.datePublished) ||
    a.slug.localeCompare(b.slug);
  let pool = articles.filter((a) => a.category === article.category).sort(byDate);
  if (pool.length <= ringCount) pool = [...articles].sort(byDate);
  const idx = pool.findIndex((a) => a.slug === article.slug);
  const ring: Article[] = [];
  for (let d = 1; ring.length < ringCount && d < pool.length; d++) {
    const next = pool[(idx + d) % pool.length];
    if (next.slug !== article.slug) ring.push(next);
  }

  const own = bigrams(article);
  const ringSlugs = new Set(ring.map((a) => a.slug));
  const topical = articles
    .filter((a) => a.slug !== article.slug && !ringSlugs.has(a.slug))
    .map((a) => {
      let score = a.category === article.category ? 3 : 0;
      for (const gram of bigrams(a)) if (own.has(gram)) score++;
      return { a, score };
    })
    .sort((x, y) => y.score - x.score || x.a.slug.localeCompare(y.a.slug))
    .slice(0, topicalCount)
    .map((x) => x.a);

  return [...topical, ...ring];
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
