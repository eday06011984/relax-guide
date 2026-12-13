"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  STORE_TYPES,
  getDistricts,
  stores,
  type StoreType,
} from "@/lib/stores";

export default function StoresPage() {
  const [district, setDistrict] = useState<string>("全部");
  const [type, setType] = useState<StoreType | "全部">("全部");

  const districts = useMemo(() => ["全部", ...getDistricts()], []);
  const filtered = useMemo(
    () =>
      stores.filter(
        (s) =>
          (district === "全部" || s.district === district) &&
          (type === "全部" || s.types.includes(type)),
      ),
    [district, type],
  );

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">高雄按摩 · 店家名錄</p>
        <h1>找高雄按摩店家</h1>
        <p className="lede">
          依地區與服務類型，找指壓、油壓、足底按摩、運動按摩、泰式按摩與 SPA
          舒壓店家。刊登資料由店家提供，實際服務內容、收費與預約方式請直接向店家確認。
        </p>
      </div>

      <div className="content-body">
        <div className="filters" aria-label="篩選店家">
          <label htmlFor="district">地區</label>
          <select
            id="district"
            className="chip"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span style={{ width: 8 }} />
          {["全部", ...STORE_TYPES].map((t) => (
            <button
              key={t}
              type="button"
              className={`chip${type === t ? " active" : ""}`}
              onClick={() => setType(t as StoreType | "全部")}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-box">
            <h3>店家名錄建置中</h3>
            <p>
              目前還沒有店家完成刊登。我們正在邀請高雄按摩舒壓店家加入，
              讓讀者能在這裡依地區與服務類型找到合適的店家。
            </p>
            <p>
              <Link className="btn" href="/join">
                我是店家，我要刊登
              </Link>
            </p>
            <p style={{ fontSize: 14 }}>
              預約前先看：
              <Link href="/health/kaohsiung-first-massage-guide">
                在高雄安排按摩：交通、預約與費用確認清單
              </Link>
              、
              <Link href="/health/first-massage-checklist">
                第一次按摩溝通清單
              </Link>
              。
            </p>
          </div>
        ) : (
          <div className="card-grid">
            {filtered.map((s) => (
              <Link key={s.id} className="card" href={`/stores/${s.id}`}>
                <span className="tag">{s.district}</span>
                <h3>{s.name}</h3>
                <p>{s.types.join("、")}</p>
                {s.services && <p>{s.services}</p>}
              </Link>
            ))}
          </div>
        )}

        <div className="note" style={{ marginTop: 24 }}>
          名錄刊登不代表本站為店家背書，也不保證任何健康效果。服務內容、收費、實際操作時間與預約方式，請以店家實際回覆為準；身體有持續不適時，請先尋求醫療評估。
        </div>
      </div>
    </div>
  );
}
