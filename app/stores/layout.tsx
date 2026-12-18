import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "找高雄按摩店家｜依行政區與按摩類型挑店",
  description:
    "依行政區與類型找高雄按摩店家，先看懂按摩知識與注意事項，再挑適合自己的放鬆方式。",
  alternates: { canonical: "/stores" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
