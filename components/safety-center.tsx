"use client";

import { useState } from "react";

import { checkOperator, type CheckResult } from "@/lib/exchanges";
import { facts, timeline } from "@/lib/facts";
import { SectionHead } from "@/components/pillars";
import { cn } from "@/lib/utils";

function message(r: CheckResult): { tone: "ok" | "ng" | "closed"; text: string } | null {
  switch (r.kind) {
    case "empty":
      return { tone: "ng", text: "業者名を入力してください。" };
    case "closed":
      return { tone: "closed", text: "DMM Bitcoinは2025年にサービスを終了し、口座はSBI VCトレードへ移管されました。現在名乗るサイトや案内があれば、公式の移管案内と必ず照合してください。" };
    case "registered":
      return { tone: "ok", text: `「${r.exchange.name}」は本サイト掲載の登録業者に一致しました。ただし同名をかたる偽サイトも存在します。アクセス先が公式ドメインかどうか、必ず確認済みの公式リンクから辿ってください。` };
    case "unknown":
      return { tone: "ng", text: `本サイト掲載の主要業者には一致しませんでした。登録業者の場合と無登録業者の場合の両方があります。入金の前に、金融庁の登録一覧と警告リストの両方で必ず確認してください。` };
  }
}

const tone = {
  ok: "bg-green-soft",
  ng: "bg-gold-soft",
  closed: "bg-danger-soft",
};

export function SafetyCenter() {
  const [q, setQ] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const m = result ? message(result) : null;

  return (
    <div id="security" className="mt-14 scroll-mt-20 border-y border-border bg-card py-13">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <SectionHead title="安全センター:名前を入れるだけの登録チェック">
          広告やSNSで見かけたサービスが、金融庁に登録された業者かどうか。送金・入金の前に、ここで確認してください。
        </SectionHead>
        <div className="grid gap-9 md:grid-cols-2">
          <div>
            <div className="rounded-[var(--radius)] border border-border bg-danger-soft p-5.5">
              <span className="text-4xl leading-none font-black text-danger">{facts.warnings.value}件</span>
              <h3 className="mt-2.5 mb-1.5 text-lg font-bold">金融庁が警告中の無登録業者</h3>
              <p className="m-0 text-sm text-ink-2">
                金融庁は、無登録で暗号資産交換業を行う業者への警告を公表しています({facts.warnings.asOf}時点で{facts.warnings.value}件)。有名かどうかは無関係です。
              </p>
            </div>

            <form
              className="mt-4"
              onSubmit={(e) => {
                e.preventDefault();
                setResult(checkOperator(q));
              }}
            >
              <label htmlFor="check-input" className="mb-2 block text-sm font-bold">
                業者名チェック(簡易版)
              </label>
              <div className="flex gap-2">
                <input
                  id="check-input"
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="例:Coincheck / DMM Bitcoin / 知らない海外業者"
                  className="min-h-12 min-w-0 flex-1 rounded-[10px] border-2 border-border bg-card px-3.5 outline-none focus-visible:border-gold"
                />
                <button type="submit" className="min-h-12 rounded-[10px] bg-danger px-5 font-bold text-white hover:opacity-90">
                  確認する
                </button>
              </div>
              <div role="status" aria-live="polite">
                {m && <p className={cn("mt-3 rounded-[10px] px-3.5 py-3 text-sm", tone[m.tone])}>{m.text}</p>}
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground">
                ※ 判定は本サイトに掲載している主要業者との完全一致のみです。最終確認は必ず
                <a className="text-primary underline underline-offset-4" href="https://www.fsa.go.jp/" target="_blank" rel="noopener noreferrer">金融庁の公表情報</a>
                でも行ってください。
              </p>
            </form>
          </div>

          <div>
            <h3 className="mb-1.5 text-[1.05rem] font-bold">最近の変化(ステータス監視の例)</h3>
            <p className="mb-2 text-sm text-ink-2">業者の状態は変わります。BitNaviが記録を続ける「沿革」の実例です。</p>
            <ul className="m-0 list-none p-0">
              {timeline.map((t) => (
                <li key={t.title} className="relative border-l-2 border-border py-3.5 pl-5.5 before:absolute before:top-6 before:-left-1.5 before:size-2.5 before:rounded-full before:bg-gold">
                  <time className="text-xs font-bold tracking-wide text-muted-foreground">{t.date}</time>
                  <h4 className="mt-0.5 mb-1 font-bold">{t.title}</h4>
                  <p className="m-0 text-sm text-ink-2">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
