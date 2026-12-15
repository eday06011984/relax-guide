"use client";

import { useState } from "react";
import Link from "next/link";

// Applications are collected via Google Forms; responses land in a spreadsheet.
const FORM_RESPONSE_URL =
  "https://docs.google.com/forms/d/1hBJmx3zY7eb5mXP1hc12dcixOpJtPnh0jp7rmv_9wUw/formResponse";
const FORM_PUBLIC_URL = "https://forms.gle/48t2o2Z1d4cm4fqj9";
const ENTRY = {
  name: "entry.1602443131",
  district: "entry.1507440875",
  address: "entry.178887419",
  phone: "entry.2019572635",
  line: "entry.1605859744",
  instagram: "entry.1015887199",
  types: "entry.1956625452",
  pricing: "entry.2007173506",
  intro: "entry.39359815",
  contact: "entry.1242260535",
};

// Must match the Google Form checkbox options exactly.
const JOIN_TYPES = [
  "全身按摩",
  "腳底按摩",
  "油壓",
  "指壓",
  "SPA",
  "芳療",
  "運動按摩",
  "其他",
];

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
  const [sending, setSending] = useState(false);
  const [types, setTypes] = useState<string[]>([]);

  const toggleType = (t: string) =>
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const pairs: [string, string][] = [];
    pairs.push([ENTRY.name, String(fd.get("name") ?? "")]);
    pairs.push([ENTRY.district, String(fd.get("district") ?? "")]);
    pairs.push([ENTRY.address, String(fd.get("address") ?? "")]);
    pairs.push([ENTRY.phone, String(fd.get("phone") ?? "")]);
    pairs.push([ENTRY.line, String(fd.get("line") ?? "")]);
    pairs.push([ENTRY.instagram, String(fd.get("instagram") ?? "")]);
    types.forEach((t) => pairs.push([ENTRY.types, t]));
    pairs.push([ENTRY.pricing, String(fd.get("pricing") ?? "")]);
    pairs.push([ENTRY.intro, String(fd.get("intro") ?? "")]);
    pairs.push([ENTRY.contact, String(fd.get("contact") ?? "")]);
    setSending(true);
    // Submit via a hidden iframe form POST: more reliable than a
    // no-cors fetch on iOS Safari / in-app browsers, which can drop it.
    const iframe = document.createElement("iframe");
    iframe.name = "gform-target";
    iframe.style.display = "none";
    document.body.appendChild(iframe);
    const form = document.createElement("form");
    form.method = "POST";
    form.action = FORM_RESPONSE_URL;
    form.target = "gform-target";
    pairs.forEach(([k, v]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = v;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
    window.setTimeout(() => {
      form.remove();
      iframe.remove();
      setSending(false);
      setSubmitted(true);
    }, 1500);
  };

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
            <h3>申請已送出</h3>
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
          <form className="form" onSubmit={handleSubmit}>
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
                {JOIN_TYPES.map((t) => (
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
              <label htmlFor="line">LINE ID / 官方帳號</label>
              <input id="line" name="line" placeholder="例：@xxxxxxx（客人預約用）" />
            </div>
            <div className="field">
              <label htmlFor="instagram">Instagram</label>
              <input
                id="instagram"
                name="instagram"
                placeholder="例：https://www.instagram.com/yourshop"
              />
            </div>
            <div className="field">
              <label htmlFor="pricing">價目簡介</label>
              <textarea
                id="pricing"
                name="pricing"
                rows={3}
                placeholder="例：全身指壓 60 分鐘 000 元起（請填你的真實價目）"
              />
            </div>
            <div className="field">
              <label htmlFor="intro">店家介紹</label>
              <textarea
                id="intro"
                name="intro"
                rows={4}
                placeholder="例：提供指壓與足底按摩，營業時間 10:00–22:00，可電話預約。請勿宣稱療效。"
              />
            </div>
            <div className="field">
              <label htmlFor="contact">聯絡人姓名 *</label>
              <input id="contact" name="contact" required placeholder="例：王小姐" />
              <p className="hint">僅供本站核對刊登資料，不會公開顯示。</p>
            </div>
            <button
              className="btn"
              type="submit"
              disabled={types.length === 0 || sending}
            >
              {sending ? "送出中…" : "送出刊登申請"}
            </button>
            <p className="hint">
              表單無法送出時，
              <a href={FORM_PUBLIC_URL} target="_blank" rel="noopener noreferrer">
                點此直接填寫
              </a>
              。
            </p>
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
