import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" href="/">
          {SITE_NAME}
          <small>按摩舒壓知識 · 店家指南</small>
        </Link>
        <nav className="site-nav" aria-label="主選單">
          <Link href="/health">按摩知識</Link>
          <Link href="/stores">店家名錄</Link>
          <Link href="/about">關於本站</Link>
          <Link className="nav-cta" href="/join">
            店家刊登
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function StoresCta() {
  return (
    <section className="consult" aria-label="找高雄按摩店家">
      <h2>在高雄找按摩，先看懂再選擇</h2>
      <p>
        店家名錄建置中，之後可依地區與服務類型找指壓、油壓、足底按摩與
        SPA 舒壓店家。預約前先確認服務內容、實際操作時間、費用與力道溝通方式。
      </p>
      <div className="row">
        <Link className="btn" href="/stores">
          看店家名錄
        </Link>
        <Link className="btn ghost" href="/health/first-massage-checklist">
          第一次按摩溝通清單
        </Link>
        <Link className="btn ghost" href="/join">
          我是店家，我要刊登
        </Link>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <strong>{SITE_NAME}</strong>
            <br />
            從知識開始，找到適合自己的放鬆。
          </div>
          <div>
            <Link href="/health">按摩與健康知識</Link>
            <br />
            <Link href="/stores">店家名錄</Link>
            <br />
            <Link href="/join">店家刊登加入</Link>
            <br />
            <Link href="/about">內容與來源說明</Link>
          </div>
          <div>
            本站不是醫療機構
            <br />
            不提供診斷或個別治療建議
            <br />
            緊急狀況請撥 <a href="tel:119">119</a>
          </div>
        </div>
        <p className="disclaimer">
          本站依公開衛教資料整理，未經醫師逐篇審閱，供一般健康知識參考，不提供診斷或個別治療建議。醫療研究不等於一般按摩店的療效保證；身體有持續不適時，請先尋求醫療評估。
        </p>
      </div>
    </footer>
  );
}
