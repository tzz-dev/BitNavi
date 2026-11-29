import { ExchangeTable } from "@/components/exchange-table";
import { Hero } from "@/components/hero";
import { Pillars, SectionHead } from "@/components/pillars";
import { SafetyCenter } from "@/components/safety-center";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SpreadExplainer } from "@/components/spread-explainer";

const compares = [
  { tag: "COMPARE 01", title: "手数料の実質コスト比較", body: "取引手数料に販売所スプレッドを換算して合算した、全業者の横断比較。BitNaviの中心ページです。スプレッドは抽出時点の値であること、算出方法も明記します。", cta: "実質コスト比較へ(準備中)" },
  { tag: "COMPARE 02", title: "初心者向け比較", body: "アプリの使いやすさ、少額から買えるか、つみたて(積立)ができるか——初めての人がつまずく観点だけで絞った比較です。", cta: "初心者向け比較へ(準備中)" },
  { tag: "COMPARE 03", title: "銘柄から探す", body: "「買いたい銘柄が、どの登録業者で買えるか」の逆引き。銘柄ごとに取扱い業者を一覧化します(取扱い状況は変動するため確認日付き)。", cta: "銘柄から探す(準備中)" },
];

const steps = [
  { title: "業者を選ぶ", body: "登録業者の中から、買いたい銘柄と実質コストで候補を絞ります。無登録の海外サービスは候補に入れません。" },
  { title: "口座を開設する", body: "本人確認書類を用意し、公式サイト(確認済みリンク)から申し込みます。偽サイト対策に、必ず本サイトのリンク経由で。" },
  { title: "日本円を入金する", body: "入金方法ごとに手数料と反映時間が違います。詳細ページの入出金欄で事前に確認してください。" },
  { title: "少額で最初の一回", body: "まずは少額で、販売所と取引所の違いを体感しながら。価格変動リスクの説明も併せてご確認ください。" },
];

const card = "rounded-[var(--radius)] border border-border bg-card shadow-sm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Pillars />

        <section id="exchanges" className="scroll-mt-20 pt-14" aria-labelledby="ex-h">
          <div className="mx-auto w-full max-w-[1120px] px-5">
            <SectionHead id="ex-h" title="登録業者・主要どころ速覧">
              金融庁登録業者のうち、個人が口座を開ける主要な業者を掲載しています。各社の詳細(手数料の実質コスト、取扱い銘柄、入出金、沿革)は詳細ページで確認できるよう準備中です。
            </SectionHead>
            <ExchangeTable />
          </div>
        </section>

        <section id="compare" className="scroll-mt-20 pt-14" aria-labelledby="cmp-h">
          <div className="mx-auto w-full max-w-[1120px] px-5">
            <SectionHead id="cmp-h" title="目的で選ぶ、3つの比較">
              「おすすめランキング」ではなく、目的ごとに確認すべき数字が違います。入口を3つに分けました。
            </SectionHead>
            <div className="grid gap-3.5 md:grid-cols-3">
              {compares.map((c) => (
                <article key={c.tag} className={`${card} flex flex-col p-6`}>
                  <span className="text-xs font-black tracking-[0.12em] text-gold">{c.tag}</span>
                  <h3 className="mt-2 mb-2 text-lg leading-normal font-bold">{c.title}</h3>
                  <p className="mb-4 flex-1 text-sm text-ink-2">{c.body}</p>
                  <span className="text-sm font-bold text-muted-foreground">{c.cta}</span>
                </article>
              ))}
            </div>
            <SpreadExplainer />
          </div>
        </section>

        <section id="learn" className="scroll-mt-20 pt-14" aria-labelledby="learn-h">
          <div className="mx-auto w-full max-w-[1120px] px-5">
            <SectionHead id="learn-h" title="初めての口座開設は、4ステップ">
              迷う場所はだいたい決まっています。順番に進めば、最初の購入までたどり着けます。
            </SectionHead>
            <ol className="m-0 grid list-none gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className={`${card} p-5.5`}>
                  <span className="text-xs font-black tracking-[0.16em] text-primary">STEP {i + 1}</span>
                  <h3 className="mt-2 mb-1.5 font-bold">{s.title}</h3>
                  <p className="m-0 text-sm text-ink-2">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SafetyCenter />

        <section id="tax" className="scroll-mt-20 pt-12" aria-labelledby="tax-h">
          <div className="mx-auto w-full max-w-[1120px] px-5">
            <div className="grid gap-3.5 md:grid-cols-2">
              <article className={`${card} p-6`}>
                <h3 id="tax-h" className="mb-2 text-lg font-bold">確定申告ガイド(1〜3月が本番)</h3>
                <p className="mb-3 text-sm text-ink-2">
                  暗号資産の利益は確定申告の対象になり得ます。BitNaviでは制度の一般的な説明と、損益計算ツール(クリプタクト、Gtaxなど)の比較・入口を用意する予定です。
                </p>
                <ul className="m-0 list-disc pl-5 text-sm text-ink-2">
                  <li>掲載するのは一般的な制度説明のみです</li>
                  <li>個別の判断は税理士にご相談ください(ページ上にも明記します)</li>
                </ul>
              </article>
              <article id="about" className={`${card} scroll-mt-20 p-6`}>
                <h3 className="mb-2 text-lg font-bold">編集方針・運営者情報</h3>
                <p className="mb-3 text-sm text-ink-2">
                  お金に関わる情報だからこそ、誰が・どう確認して書いているかを公開します。
                </p>
                <ul className="m-0 list-disc pl-5 text-sm text-ink-2">
                  <li>収録は金融庁の登録業者のみ。公式リンクは逐一確認し、確認日を表示</li>
                  <li>手数料・銘柄数は定期的に全量再確認(頻度は正式公開時に明記)</li>
                  <li>掲載順位と提携報酬は連動させません</li>
                  <li>「No.1」「必ず儲かる」等の根拠のない表現は使いません</li>
                </ul>
              </article>
            </div>

            <div role="note" className="mt-12 rounded-[var(--radius)] bg-muted px-6 py-5 text-sm text-ink-2">
              <b className="text-foreground">リスク表示:</b>
              暗号資産は価格変動が大きく、元本は保証されません。本サイトは情報の確認と比較のためのもので、特定の銘柄・業者の購入を推奨する投資助言ではありません。取引は各登録業者の説明とご自身の判断で行ってください。
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
