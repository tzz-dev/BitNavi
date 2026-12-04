import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { defaultNote, exchanges, fsaListUrl, getExchange } from "@/lib/exchanges";

export const dynamicParams = false;

export function generateStaticParams() {
  return exchanges.map((e) => ({ id: e.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const e = getExchange((await params).id);
  if (!e) return {};
  return {
    title: `${e.name}(${e.kana})の基本情報・実質コスト | BitNavi`,
    description: `${e.name}の登録状況、公式リンクの確認日、実質コスト、取扱い銘柄、入出金、沿革をまとめます。`,
  };
}

const card = "rounded-[var(--radius)] border border-border bg-card shadow-sm";

function Pending({ children }: { children?: React.ReactNode }) {
  return (
    <span className="text-muted-foreground">
      確認中{children ? <span className="ml-1 text-xs">({children})</span> : null}
    </span>
  );
}

export default async function ExchangePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const e = getExchange((await params).id);
  if (!e) notFound();

  const placeholders = [
    { title: "実質コスト", body: "取引手数料と、販売所のスプレッドを率に換算した値を合算して表示します。抽出日時と算出方法を必ず併記します。" },
    { title: "取扱い銘柄", body: "取扱い銘柄の一覧と、販売所/取引所の別を表示します。取扱い状況は変動するため、確認日を付けます。" },
    { title: "入出金", body: "入金方法ごとの手数料と反映時間、出金手数料、暗号資産の送付手数料を表示します。" },
  ];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 py-8">
        <nav aria-label="パンくず" className="mb-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:underline">トップ</Link>
          {" / "}
          <Link href="/#exchanges" className="hover:underline">登録業者一覧</Link>
          {" / "}
          <span className="text-foreground">{e.name}</span>
        </nav>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-black sm:text-4xl">{e.name}</h1>
            <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-xs font-bold text-green-dark">
              {e.status === "registered" ? "登録業者" : "サービス終了"}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{e.kana}</p>
          <p className="mt-3 max-w-2xl text-ink-2">{e.note ?? defaultNote}</p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <section className={`${card} p-6`} aria-labelledby="basic-h">
              <h2 id="basic-h" className="mb-4 text-lg font-bold">基本情報</h2>
              <dl className="m-0 divide-y divide-border text-sm">
                <Row label="運営会社">
                  {e.operator ?? <Pending />}
                  {e.operator && e.companyPageUrl && (
                    <a
                      href={e.companyPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 text-xs text-primary underline underline-offset-4"
                    >
                      会社概要
                    </a>
                  )}
                </Row>
                <Row label="登録区分">
                  {e.status === "registered" ? "暗号資産交換業者(金融庁登録)" : <Pending />}
                </Row>
                <Row label="登録番号">
                  {e.registrationNumber ? (
                    <>
                      {e.registrationNumber}
                      <a
                        href={fsaListUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 text-xs text-primary underline underline-offset-4"
                      >
                        金融庁の登録一覧
                      </a>
                    </>
                  ) : (
                    <Pending>金融庁の登録一覧で照合予定</Pending>
                  )}
                </Row>
                <Row label="登録日">{e.registeredAt ?? <Pending>登録一覧で照合予定</Pending>}</Row>
                <Row label="所在地">{e.headquarters ?? <Pending />}</Row>
                <Row label="公式サイト">
                  {e.officialUrl ? (
                    <>
                      <a
                        href={e.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-primary underline underline-offset-4"
                      >
                        {e.officialUrl}
                      </a>
                      {!e.linkVerifiedAt && (
                        <span className="ml-2 text-xs text-muted-foreground">
                          ※ 公式ドメインかどうかの確認は未完了です。アクセス前にご自身でも確認してください
                        </span>
                      )}
                    </>
                  ) : (
                    <Pending>公式リンクを確認後に掲載</Pending>
                  )}
                </Row>
                <Row label="リンク最終確認日">
                  {e.linkVerifiedAt ?? <span className="text-muted-foreground">未確認</span>}
                </Row>
              </dl>
            </section>

            {placeholders.map((p) => (
              <section key={p.title} className={`${card} p-6`}>
                <h2 className="mb-2 text-lg font-bold">{p.title}</h2>
                <p className="m-0 mb-3 text-sm text-ink-2">{p.body}</p>
                <p className="m-0 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-muted-foreground">
                  データは確認中です。数値は、出典と抽出日時を確認できたものだけを掲載します。
                </p>
              </section>
            ))}

            <section className={`${card} p-6`} aria-labelledby="history-h">
              <h2 id="history-h" className="mb-3 text-lg font-bold">沿革・ステータスの記録</h2>
              {e.history && e.history.length > 0 ? (
                <ul className="m-0 list-none p-0">
                  {e.history.map((h) => (
                    <li
                      key={h.date + h.title}
                      className="relative border-l-2 border-border py-2.5 pl-5 before:absolute before:top-4 before:-left-1.5 before:size-2.5 before:rounded-full before:bg-gold"
                    >
                      <time className="text-xs font-bold text-muted-foreground">{h.date}</time>
                      <p className="m-0 font-bold">{h.title}</p>
                      {h.body && <p className="m-0 text-sm text-ink-2">{h.body}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 text-sm text-muted-foreground">記録できた出来事はまだありません。</p>
              )}
            </section>
          </div>

          <aside className="space-y-5 self-start">
            <div className={`${card} p-5`}>
              <h2 className="mb-2 font-bold">このページの確認状況</h2>
              <ul className="m-0 list-none space-y-1.5 p-0 text-sm">
                <Check ok={e.status === "registered"}>金融庁の登録業者</Check>
                <Check ok={!!e.linkVerifiedAt}>公式リンクの確認</Check>
                <Check ok={false}>実質コストの抽出</Check>
                <Check ok={false}>取扱い銘柄の確認</Check>
              </ul>
            </div>
            <div role="note" className="rounded-[var(--radius)] bg-muted p-5 text-xs leading-relaxed text-ink-2">
              <b className="text-foreground">リスク表示:</b>
              暗号資産は価格変動が大きく、元本は保証されません。本ページは情報提供であり、投資助言ではありません。
            </div>
            <Link href="/#security" className="block text-sm font-bold text-primary hover:underline">
              → 名前で登録チェックする
            </Link>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
      <dt className="font-bold text-ink-2">{label}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}

function Check({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span
        aria-hidden
        className={ok ? "text-primary" : "text-muted-foreground"}
      >
        {ok ? "✓" : "○"}
      </span>
      <span className={ok ? "" : "text-muted-foreground"}>{children}</span>
      <span className="sr-only">{ok ? "確認済み" : "未確認"}</span>
    </li>
  );
}
