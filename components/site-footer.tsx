import Link from "next/link";

import { Wordmark } from "@/components/site-header";

const cols = [
  { title: "取引所と比較", links: [["登録業者一覧", "/#exchanges"], ["手数料の実質コスト比較", "/#compare"], ["初心者向け比較", "/#compare"], ["銘柄から探す", "/#compare"]] },
  { title: "ガイドと安全", links: [["口座開設の総ガイド", "/#learn"], ["安全センター", "/#security"], ["確定申告ガイド", "/#tax"], ["リンク集", "/tools"]] },
  { title: "サイトについて", links: [["運営者情報・編集方針", "/#about"], ["広告表記について", "/#about"]] },
];

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-border bg-card pt-9 pb-11">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-[1.2fr_repeat(3,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-2 max-w-[22em] text-sm text-muted-foreground">
              金融庁登録業者だけを、リンクまで確認して案内する暗号資産ナビゲーション。
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="mb-2.5 text-sm font-bold tracking-wide">{c.title}</h3>
              <ul className="m-0 list-none p-0">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="inline-flex min-h-9 items-center text-sm text-ink-2 hover:text-primary hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-7 border-t border-border pt-4 text-xs text-muted-foreground">
          BitNavi(bitnavi.jp)／掲載数値の出典:金融庁登録一覧・警告リスト、JVCEA月次統計(時点は各所に明記)
        </p>
      </div>
    </footer>
  );
}
