import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoresCta } from "@/components/SiteChrome";
import { getStore, stores } from "@/lib/stores";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return stores.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const store = getStore(id);
  if (!store) return {};
  return {
    title: `${store.name}｜${store.district}按摩店家`,
    description: `${store.name}位於高雄市${store.district}，提供${store.types.join("、")}服務。服務內容、收費與預約方式請直接向店家確認。`,
    alternates: { canonical: `/stores/${store.id}` },
  };
}

export default async function StorePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const store = getStore(id);
  if (!store) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/stores/${store.id}#store`,
    name: store.name,
    url: `${SITE_URL}/stores/${store.id}`,
    ...(store.phone ? { telephone: store.phone } : {}),
    ...(store.address
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: "高雄市",
            addressRegion: store.district,
            streetAddress: store.address,
            addressCountry: "TW",
          },
        }
      : {}),
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-head">
        <p className="reading-back">
          <Link href="/">首頁</Link> / <Link href="/stores">店家名錄</Link> /{" "}
          {store.district}
        </p>
        <div className="article-meta">
          <span>{store.district}</span>
          <span>{store.types.join("、")}</span>
        </div>
        <h1>{store.name}</h1>
      </div>

      <div className="content-body">
        {store.services && (
          <>
            <h2>服務內容</h2>
            <p>{store.services}</p>
          </>
        )}
        <h2>店家資訊</h2>
        <ul>
          <li>地區：高雄市{store.district}</li>
          <li>服務類型：{store.types.join("、")}</li>
          {store.address && <li>地址：{store.address}</li>}
          {store.phone && (
            <li>
              電話：<a href={`tel:${store.phone}`}>{store.phone}</a>
            </li>
          )}
        </ul>
        <div className="note">
          刊登資料由店家提供，本站不為店家背書，也不保證任何健康效果。服務內容、收費、實際操作時間與預約方式，請直接向店家確認；身體有持續不適時，請先尋求醫療評估。
        </div>
      </div>

      <aside aria-label="找店家">
        <StoresCta />
      </aside>
    </div>
  );
}
