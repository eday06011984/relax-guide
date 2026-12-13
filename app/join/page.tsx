"use client";

import { useState } from "react";
import Link from "next/link";
import { STORE_TYPES } from "@/lib/stores";

// Kaohsiung districts (38) for the listing form.
const DISTRICTS = [
  "新興區", "前金區", "苓雅區", "鹽埕區", "鼓山區", "旗津區", "前鎮區",
  "三民區", "楠梓區", "小港區", "左營區", "仁武區", "大社區", "岡山區",
  "路竹區", "阿蓮區", "田寮區", "燕巢區", "橋頭區", "梓官區", "彌陀區",
  "永安區", "湖內區", "鳳山區", "大寮區", "林園區", "鳥松區", "大樹區",
  "旗山區", "美濃區", "六龜區", "內門區", "杉林區", "甲仙區", "桃源區",
  "那瑪夏區", "茂林區", "茄萣區",
];

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [types, setTypes] = useState<string[]>([]);

  const toggleType = (t: string) =>
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">高雄按摩 · 店家刊登</p>
        <h1>店家加入刊登</h1>
        <p className="lede">
          讓正在找高雄按摩舒壓的讀者找到您。填寫以下資料，本站確認後會將您的資訊刊登在店家名錄。
          刊登不代表本站為店家背書，服務內容與收費由店家自行負責，也請勿在刊登內容中宣稱療效。
        </p>
      </div>

      <div className="content-body">
        {submitted ? (
          <div className="empty-box">
            <h3>申請意願已登記（本機填寫完成）</h3>
            <p>
              店家名錄建置中。名錄上線前，本站會再與您核對一次刊登資料與上架時間；
              請保留您填寫的內容，方便屆時確認。
            </p>
            <p>
              <Link className="btn" href="/stores">
                回店家名錄
              </Link>{" "}
              <Link className="btn ghost" href="/health">
                看按摩知識
              </Link>
            </p>
          </div>
        ) : (
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="field">
              <label htmlFor="name">店家名稱 *</label>
              <input id="name" name="name" required placeholder="例：○○按摩舒壓館" />
            </div>
            <div className="field">
              <label htmlFor="district">所在行政區 *</label>
              <select id="district" name="district" required defaultValue="">
                <option value="" disabled>
                  請選擇
                </option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    高雄市{d}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>服務類型 *（可複選）</label>
              <div className="check-row">
                {STORE_TYPES.map((t) => (
                  <label key={t}>
                    <input
                      type="checkbox"
                      checked={types.includes(t)}
                      onChange={() => toggleType(t)}
                    />
                    {t}
                  </label>
                ))}
              </div>
              {types.length === 0 && (
                <p className="hint">請至少勾選一項服務類型。</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="phone">聯絡電話 *</label>
              <input id="phone" name="phone" type="tel" required placeholder="例：07-000-0000 或 09xx-xxx-xxx" />
            </div>
            <div className="field">
              <label htmlFor="address">地址</label>
              <input id="address" name="address" placeholder="例：高雄市○○區○○路 00 號" />
            </div>
            <div className="field">
              <label htmlFor="services">服務內容簡介</label>
              <textarea
                id="services"
                name="services"
                rows={4}
                placeholder="例：提供指壓與足底按摩，營業時間 10:00–22:00，可電話預約。請勿宣稱療效。"
              />
            </div>
            <div className="field">
              <label htmlFor="contact">聯絡人與方便聯繫方式 *</label>
              <input id="contact" name="contact" required placeholder="例：王小姐，LINE ID 或電子信箱" />
              <p className="hint">僅供本站核對刊登資料，不會公開顯示。</p>
            </div>
            <button className="btn" type="submit" disabled={types.length === 0}>
              送出刊登申請
            </button>
          </form>
        )}

        <div className="note" style={{ marginTop: 24 }}>
          刊登前本站會核對店家資料。名錄刊登不代表本站背書或保證健康效果；
          未來若有付費合作或優惠，會與一般健康知識分開標示。
        </div>
      </div>
    </div>
  );
}
