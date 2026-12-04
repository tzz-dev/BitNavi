"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { EXCHANGE_SEARCH_EVENT } from "@/components/hero-search";
import { defaultNote, exchanges, normalize } from "@/lib/exchanges";
import { facts } from "@/lib/facts";
import { cn } from "@/lib/utils";

export function ExchangeTable() {
  const [q, setQ] = useState("");
  const [showAll, setShowAll] = useState(false);
  const total = facts.registeredOperators.value;

  useEffect(() => {
    const onSearch = (e: Event) => setQ(String((e as CustomEvent).detail ?? ""));
    window.addEventListener(EXCHANGE_SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(EXCHANGE_SEARCH_EVENT, onSearch);
  }, []);

  const rows = useMemo(() => {
    const n = normalize(q);
    if (!n) return exchanges;
    return exchanges.filter((e) =>
      [e.name, e.kana, ...e.aliases].some((s) => normalize(s).includes(n)),
    );
  }, [q]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="業者名で絞り込む"
          aria-label="業者名で絞り込む"
          className="min-h-12 min-w-[220px] flex-1 rounded-[10px] border-2 border-border bg-card px-3.5 text-foreground outline-none focus-visible:border-gold"
        />
        <div role="group" aria-label="表示切替" className="flex overflow-hidden rounded-[10px] border border-border bg-card">
          <SegButton pressed={!showAll} onClick={() => setShowAll(false)}>個人向け主要</SegButton>
          <SegButton pressed={showAll} onClick={() => setShowAll(true)}>全{total}社について</SegButton>
        </div>
      </div>

      <div role="table" aria-label="主要な登録業者の速覧表" className="overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-sm">
        <div role="row" className="hidden grid-cols-[1.15fr_1.5fr_0.9fr_auto] gap-3.5 bg-muted px-5 py-2.5 text-xs font-bold tracking-wider text-muted-foreground md:grid">
          <span>業者名</span>
          <span>メモ(確認済みの事実のみ)</span>
          <span>状態</span>
          <span className="w-24" />
        </div>

        {rows.map((e) => (
          <div
            key={e.id}
            role="row"
            className="grid grid-cols-[1fr_auto] items-center gap-x-3.5 gap-y-1 border-t border-border px-5 py-4 first:border-t-0 md:grid-cols-[1.15fr_1.5fr_0.9fr_auto]"
          >
            <div className="font-black leading-snug">
              {e.name}
              <span className="block text-xs font-medium text-muted-foreground">{e.kana}</span>
            </div>
            <p className="order-last col-span-2 m-0 text-sm text-ink-2 md:order-none md:col-span-1">
              {e.note ?? defaultNote}
            </p>
            <div className="order-last col-span-2 flex flex-wrap items-center gap-2.5 md:order-none md:col-span-1">
              <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-green-dark">
                登録業者
              </span>
              {e.linkVerifiedAt ? (
                <span className="text-xs whitespace-nowrap text-muted-foreground">
                  リンク確認 <b className="text-primary">済</b>({e.linkVerifiedAt})
                </span>
              ) : (
                <span className="text-xs whitespace-nowrap text-muted-foreground">リンク確認待ち</span>
              )}
            </div>
            <Link
              href={`/exchanges/${e.id}`}
              aria-label={`${e.name}の詳細`}
              className="inline-flex min-h-11 w-24 items-center justify-end text-sm font-bold text-primary hover:underline"
            >
              詳細を見る →
            </Link>
          </div>
        ))}

        {rows.length === 0 && (
          <p className="m-0 px-5 py-7 text-center text-sm text-muted-foreground">
            該当する業者が見つかりませんでした。表記ゆれ(英語/カタカナ)を変えてお試しください。登録{total}社にない名前は、
            <a className="text-primary underline underline-offset-4" href="#security">安全センター</a>で確認してください。
          </p>
        )}

        {showAll && (
          <div className="border-t border-border bg-muted/50 px-5 py-4 text-sm text-ink-2">
            <b className="text-foreground">全{total}社(金融庁登録一覧ベース)</b>
            :残りの業者は法人向け・特化型が中心です。全社の一覧は準備中で、現在は主要{exchanges.length}社のみ掲載しています。
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        ※ この速覧表に手数料や銘柄数の数値を並べていないのは意図的です。数値は変動するため、抽出日時と算出方法を明記した詳細ページ/比較ページでのみ提示します。
      </p>
    </div>
  );
}

function SegButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-12 px-4 text-sm font-medium",
        pressed ? "bg-primary font-bold text-primary-foreground" : "text-ink-2 hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
