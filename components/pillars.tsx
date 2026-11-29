const pillars = [
  { no: "01", title: "公式リンク確認制", body: "各業者の公式サイト・アプリのリンクは、1件ずつ実際に開いて確認します。飛び先が公式ドメインであることを確かめた日を、ページ上に「最終確認日」として表示します。", foot: "各詳細ページに確認日を明記" },
  { no: "02", title: "手数料は実質コストで", body: "「取引手数料無料」でも、販売所では買値と売値の差(スプレッド)が実質的なコストになります。BitNaviはスプレッドを率に換算し、手数料と合算して比べます。", foot: "抽出日時と算出方法も併記" },
  { no: "03", title: "業者の状態を追い続ける", body: "サービスの終了、買収、銘柄の取扱い廃止、行政処分——この業界は変化が速く、選んだ後の変化こそ重要です。各業者の沿革・ステータスを記録し続けます。", foot: "下記の「最近の変化」を参照" },
  { no: "04", title: "無登録業者を曝光する", body: "金融庁の警告リストを検索できる形で公開し、各業者がなぜ危険なのかを解説します。無登録業者への送客リンクは一切置きません。", foot: "安全センターで名前をチェック" },
];

export function Pillars() {
  return (
    <section className="pt-14" aria-labelledby="pillars-h">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <SectionHead id="pillars-h" title="「確認している」ことを、仕組みで示す">
          ランキングの順位やキャンペーンの大きさではなく、確認の記録で選べるようにします。BitNaviの4つの約束です。
        </SectionHead>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <article key={p.no} className="rounded-[var(--radius)] border border-border bg-card p-5.5 shadow-sm">
              <span className="text-xs font-black tracking-[0.16em] text-gold">PILLAR {p.no}</span>
              <h3 className="mt-2 mb-2 text-[1.06rem] leading-normal font-bold">{p.title}</h3>
              <p className="m-0 text-sm text-ink-2">{p.body}</p>
              <p className="mt-3.5 mb-0 text-xs font-bold text-primary">→ {p.foot}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 max-w-[44em]">
      <h2 id={id} className="mb-2 text-[clamp(1.45rem,3vw,1.9rem)] leading-snug font-black">
        {title}
      </h2>
      {children && <p className="m-0 text-ink-2">{children}</p>}
    </div>
  );
}
