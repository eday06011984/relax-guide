import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "按摩店家免費上架｜刊登申請",
  description:
    "高雄按摩店家刊登申請：免費上架、專屬店家頁，讓找按摩的客人主動找到你。",
  alternates: { canonical: "/join" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
