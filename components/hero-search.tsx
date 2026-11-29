"use client";

import { useState } from "react";

export const EXCHANGE_SEARCH_EVENT = "bitnavi:exchange-search";

export function HeroSearch() {
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      className="flex max-w-[560px] gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(EXCHANGE_SEARCH_EVENT, { detail: q }));
        document.getElementById("exchanges")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="取引所名で探す(例:Coincheck、bitbank)"
        aria-label="取引所名で検索"
        className="min-h-12 min-w-0 flex-1 rounded-[10px] border-2 border-border bg-background px-3.5 text-base text-foreground outline-none focus-visible:border-gold"
      />
      <button
        type="submit"
        className="min-h-12 rounded-[10px] bg-primary px-6 font-bold text-primary-foreground hover:bg-green-dark hover:text-white"
      >
        探す
      </button>
    </form>
  );
}
