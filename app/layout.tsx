import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const SITE_DESCRIPTION =
  "高雄按摩舒壓推薦網整理按摩好處、肩頸痠痛、血液循環、睡眠與按摩安全注意事項，附衛教來源與查核日期，協助高雄讀者了解身體需求、溝通力道，找到適合自己的放鬆方式。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `高雄按摩推薦｜按摩舒壓知識與店家指南 — ${SITE_NAME}`,
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  robots: { index: true, follow: true },
  verification: { google: "QrjJgF-Zs_2ZoV-Bl3h9I-YGjyiXqDMUFgJkF_1kT0Q" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: SITE_NAME,
    title: `高雄按摩推薦｜按摩舒壓知識與店家指南 — ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "zh-Hant",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
