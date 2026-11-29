"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const modes = {
  hanbai: {
    label: "販売所で買う",
    title: "販売所(業者と売買)",
    body: "業者が提示する価格で即座に買えます。操作は簡単ですが、買値と売値の間に差(スプレッド)があり、その差が実質的なコストになります。「手数料無料」と表示されていても、この差は別にかかります。",
    point: "見るべき数字:スプレッド率",
    pointBody: "同じ金額を買うなら、スプレッド率が小さいほど実質コストは下がります。BitNaviの比較では、この率を抽出日時つきで記録し、手数料と合わせて提示します。",
  },
  torihiki: {
    label: "取引所で買う",
    title: "取引所(ユーザー同士で売買)",
    body: "板(注文一覧)を通じて他のユーザーと売買します。スプレッドは市場の注文状況で決まり、一般に販売所より狭くなりますが、注文方法の理解が必要です。手数料がかかる場合は、その料率がコストになります。",
    point: "見るべき数字:取引手数料+板のスプレッド",
    pointBody: "取引所形式では「手数料無料」をうたう業者も多く、その場合は板のスプレッドが主なコストです。どちらの形式でも、BitNaviは実質コストの内訳を分けて示します。",
  },
} as const;

export function SpreadExplainer() {
  const [mode, setMode] = useState<keyof typeof modes>("hanbai");
  const v = modes[mode];

  return (
    <div className="mt-3.5 rounded-[var(--radius)] bg-navy p-6 text-[#eef4f9]">
      <h3 className="mb-1.5 text-lg font-bold text-white">なぜ「手数料無料」だけでは比べられないのか</h3>
      <p className="mb-4 max-w-[46em] text-sm text-[#b9cbdc]">
        多くの業者は取引所の手数料を無料としていますが、手軽に買える「販売所」では、買値と売値の差(スプレッド)がコストそのものです。下の切替で、2つの買い方の違いを確認してください。
      </p>
      <div role="group" aria-label="買い方の切替" className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(modes) as (keyof typeof modes)[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={mode === k}
            onClick={() => setMode(k)}
            className={cn(
              "min-h-12 rounded-full border px-5 font-bold",
              mode === k
                ? "border-[#e0aa3e] bg-[#e0aa3e] text-[#1c1503]"
                : "border-[#47617c] text-[#dbe7f2] hover:bg-white/10",
            )}
          >
            {modes[k].label}
          </button>
        ))}
      </div>
      <div className="grid gap-3.5 md:grid-cols-2" aria-live="polite">
        <div className="rounded-[10px] border border-white/15 bg-white/5 p-4.5">
          <h4 className="mb-1.5 font-bold text-white">{v.title}</h4>
          <p className="m-0 text-sm text-[#c3d3e2]">{v.body}</p>
        </div>
        <div className="rounded-[10px] border border-white/15 bg-white/5 p-4.5">
          <span className="mb-1 block text-xl font-black text-[#e0aa3e]">{v.point}</span>
          <p className="m-0 text-sm text-[#c3d3e2]">{v.pointBody}</p>
        </div>
      </div>
      <p className="mt-4 mb-0 text-xs text-[#8fa6bb]">
        ※ 概念説明のみを表示しています。具体的なスプレッド率は変動値のため、正式版では抽出日時・算出方法とセットでのみ掲載します。数値の無い比較表は作りません。
      </p>
    </div>
  );
}
