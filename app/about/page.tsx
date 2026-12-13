import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "關於本站與內容編輯原則",
  description:
    "認識高雄按摩舒壓推薦網的知識定位、資料來源、編輯方式與健康資訊使用界線。",
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">ABOUT RELAX GUIDE</p>
        <h1>讓放鬆的選擇，有資訊可依循。</h1>
      </div>

      <div className="content-body">
        <h2>本站在做什麼？</h2>
        <p>
          高雄按摩舒壓推薦網目前以按摩、日常舒壓與健康知識為主，服務想了解放鬆方式與按摩注意事項的讀者。店家介紹將在後續階段加入；目前不提供線上醫療、診斷或預約服務。
        </p>

        <h2>內容如何整理？</h2>
        <p>
          文章由平台運用 AI
          輔助搜尋、整理與撰寫，優先查核政府衛教、醫療機構及原始研究，附來源連結、發布與更新日期。編輯建議與研究結論分開說明，不以個人故事取代證據。
        </p>

        <h2>清楚說明專業界線</h2>
        <p>
          本站不是醫療機構，現有文章未經醫師逐篇審閱。不冒用醫療人員資格，不保證療效，也不將特定研究直接套用到一般店家的服務。閱讀內容不能取代個別醫療評估。
        </p>

        <h2>更新與合作原則</h2>
        <p>
          資料若有更正，將更新內容及日期；不單靠修改日期製造新資訊。未來若有付費合作或優惠，會與一般健康知識分開標示，不以合作關係作為健康效果的證明。
        </p>

        <aside className="health-note">
          <strong>閱讀提醒</strong>
          <p>
            本站依公開衛教資料整理，未經醫師逐篇審閱，供一般健康知識參考，不提供診斷或個別治療建議。醫療研究不等於一般按摩店的療效保證。
          </p>
        </aside>

        <p>
          <Link href="/health">閱讀按摩與健康知識 →</Link>
          {"　"}
          <Link href="/stores">看店家名錄 →</Link>
        </p>
      </div>
    </div>
  );
}
