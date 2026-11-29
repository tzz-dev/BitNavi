"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  ChartColumn,
  Coins,
  ExternalLink,
  GraduationCap,
  Landmark,
  LayoutGrid,
  Newspaper,
  ScanSearch,
  Search,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { SiteLogo } from "@/components/site-logo";
import { cn } from "@/lib/utils";
import { categories, sites, type CategoryId } from "@/lib/sites";

const icons: Record<CategoryId, LucideIcon> = {
  exchange: Landmark,
  wallet: Wallet,
  data: ChartColumn,
  explorer: ScanSearch,
  news: Newspaper,
  defi: Coins,
  tax: Calculator,
  learn: GraduationCap,
};

export function Directory() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [jpOnly, setJpOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sites.filter((s) => {
      if (active !== "all" && s.category !== active) return false;
      if (jpOnly && !s.jp) return false;
      if (!q) return true;
      return [s.name, s.description, ...(s.tags ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, active, jpOnly]);

  const visibleCategories = categories.filter(
    (c) => active === "all" || c.id === active,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="サービス名やキーワードで検索"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </label>
        <button
          type="button"
          aria-pressed={jpOnly}
          onClick={() => setJpOnly((v) => !v)}
          className={cn(
            "h-10 shrink-0 rounded-lg border px-4 text-sm transition-colors",
            jpOnly
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background hover:bg-muted",
          )}
        >
          🇯🇵 日本向けのみ
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip selected={active === "all"} onClick={() => setActive("all")}>
          <LayoutGrid className="size-3.5" />
          すべて
        </Chip>
        {categories.map((c) => {
          const Icon = icons[c.id];
          return (
            <Chip
              key={c.id}
              selected={active === c.id}
              onClick={() => setActive(c.id)}
            >
              <Icon className="size-3.5" />
              {c.label}
            </Chip>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-muted-foreground">
          該当するサービスが見つかりませんでした。
        </p>
      )}

      {visibleCategories.map((c) => {
        const items = filtered.filter((s) => s.category === c.id);
        if (items.length === 0) return null;
        const Icon = icons[c.id];
        return (
          <section key={c.id} id={c.id} className="scroll-mt-20 space-y-3">
            <div className="flex items-center gap-2 border-l-4 border-primary pl-3">
              <Icon className="size-4 text-muted-foreground" />
              <h2 className="text-base font-bold">{c.label}</h2>
              <span className="text-xs text-muted-foreground">
                {items.length}件
              </span>
              <span className="hidden text-xs text-muted-foreground sm:inline">
                · {c.description}
              </span>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full gap-3 items-start rounded-lg border border-border bg-card p-3 transition hover:border-primary hover:shadow-sm"
                  >
                    <SiteLogo name={s.name} url={s.url} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-semibold">{s.name}</span>
                        {s.jp && (
                          <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
                            国内
                          </span>
                        )}
                        <ExternalLink className="ml-auto size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                        {s.description}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-sm transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
