import Link from "next/link";

const nav = [
  { href: "/#exchanges", label: "取引所一覧" },
  { href: "/#compare", label: "手数料比較" },
  { href: "/#learn", label: "初心者ガイド" },
  { href: "/#security", label: "安全センター" },
  { href: "/#tax", label: "確定申告" },
  { href: "/tools", label: "リンク集" },
];

export function Wordmark() {
  return (
    <Link href="/" className="whitespace-nowrap leading-tight font-black tracking-tight">
      <span className="text-2xl">
        Bit<em className="not-italic text-primary">Navi</em>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="mx-auto flex w-full max-w-[1120px] items-center gap-4 px-5 py-2.5">
        <div>
          <Wordmark />
          <small className="block text-[10px] tracking-[0.14em] text-muted-foreground">
            暗号資産ナビ — 登録業者だけを、確認して案内
          </small>
        </div>
        <nav aria-label="メインナビゲーション" className="ml-auto flex flex-wrap gap-0.5">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-muted md:inline-flex"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/#exchanges"
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-3 text-sm font-bold text-primary-foreground hover:bg-green-dark hover:text-white"
          >
            口座開設先を探す
          </Link>
        </nav>
      </div>
    </header>
  );
}
