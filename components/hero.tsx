import { facts } from "@/lib/facts";
import { HeroSearch } from "@/components/hero-search";

export function Hero() {
  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto grid w-full max-w-[1120px] gap-11 px-5 pt-9 pb-11 md:grid-cols-[1.25fr_0.85fr] md:pt-[52px]">
        <div>
          <h1 className="mb-4 font-serif text-[clamp(1.9rem,4.6vw,2.9rem)] leading-[1.35] font-black">
            暗号資産の取引所選びで、
            <span className="shadow-[inset_0_-0.42em_0_var(--gold-soft)]">
              騙されない・損しない
            </span>
            ための確認済みナビゲーション。
          </h1>
          <p className="mb-6 max-w-[34em] text-ink-2">
            BitNaviは金融庁に登録された暗号資産交換業者だけを収録します。公式リンクは1件ずつ開いて確認し、最終確認日を明記。手数料は「取引手数料無料」の裏にある販売所のスプレッドまで含めた
            <strong>実質コスト</strong>で比べます。
          </p>
          <HeroSearch />
          <div className="mt-3.5 flex flex-wrap gap-x-4 text-sm text-muted-foreground">
            <span>よく探される:</span>
            <a className="text-primary underline underline-offset-4" href="#compare">手数料の実質コスト比較</a>
            <a className="text-primary underline underline-offset-4" href="#learn">初めての口座開設</a>
            <a className="text-primary underline underline-offset-4" href="#security">無登録業者チェック</a>
          </div>
          <p className="mt-5 max-w-[560px] rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
            <b className="text-ink-2">広告表記について:</b>
            本サイトには提携先へのリンク(広告・PR)を含むページがあります。掲載順位は報酬額と連動させていません。詳しくは
            <a className="text-primary underline underline-offset-4" href="#about">編集方針</a>をご覧ください。
          </p>
        </div>

        <aside aria-label="市場の基礎データ" className="self-start rounded-[var(--radius)] bg-muted px-6 py-5">
          <h2 className="mb-3.5 text-xs font-bold tracking-[0.12em] text-muted-foreground">
            まず知っておきたい数字
          </h2>
          <Stat num={String(facts.registeredOperators.value)} unit="社">
            <b className="text-foreground">金融庁の登録業者</b>は全部でこれだけ。この{facts.registeredOperators.value}社以外は、日本で暗号資産交換業を営めません。
          </Stat>
          <Stat num={facts.accounts.opened.value} unit="口座">
            国内の開設済み口座数。うち稼働口座は<b className="text-foreground">{facts.accounts.active.value}</b>。利用者は決して少なくありません。
          </Stat>
          <Stat num={String(facts.warnings.value)} unit="件">
            金融庁が警告を公表している<b className="text-foreground">無登録業者</b>。有名な海外サービスでも、無登録なら対象です。
          </Stat>
          <p className="mt-3.5 text-[11px] leading-relaxed text-muted-foreground">
            出典: 登録業者数は{facts.registeredOperators.source}({facts.registeredOperators.asOf}時点)。
            口座数は{facts.accounts.opened.source}={facts.accounts.opened.asOf}／{facts.accounts.active.source}={facts.accounts.active.asOf}。
            警告件数は{facts.warnings.source}({facts.warnings.asOf}時点)。
          </p>
        </aside>
      </div>
    </div>
  );
}

function Stat({
  num,
  unit,
  children,
}: {
  num: string;
  unit: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-3 border-t border-border py-3 first-of-type:border-t-0 first-of-type:pt-0.5">
      <span className="text-3xl leading-none font-black whitespace-nowrap text-green-dark tabular-nums">
        {num}
        <small className="text-base font-bold">{unit}</small>
      </span>
      <p className="m-0 text-sm leading-relaxed text-ink-2">{children}</p>
    </div>
  );
}
