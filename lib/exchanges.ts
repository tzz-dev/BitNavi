export type ExchangeStatus = "registered" | "closed";

export type Exchange = {
  id: string;
  name: string;
  kana: string;
  status: ExchangeStatus;
  /** 速覧表に出す、確認済みの事実のみ。無ければ undefined(汎用文言を表示) */
  note?: string;
  /** 公式リンクを実際に開いて確認した日(YYYY-MM-DD)。未確認なら undefined */
  linkVerifiedAt?: string;
  /** 検索用の別表記 */
  aliases: string[];
  /** 運営会社名。未確認なら undefined */
  operator?: string;
  /** 公式サイトURL。確認前でも入れてよいが、linkVerifiedAt が無い間は「確認待ち」表示 */
  officialUrl?: string;
  /** 沿革(新しい順)。出来事は出典を確認してから追加する */
  history?: { date: string; title: string; body?: string }[];
};

/**
 * 個人向け主要業者。linkVerifiedAt は確認作業の後に埋めること。
 * 未設定のうちは画面に「確認待ち」と表示される(「確認済」とは表示しない)。
 */
export const exchanges: Exchange[] = [
  { id: "coincheck", officialUrl: "https://coincheck.com/ja/", name: "Coincheck", kana: "コインチェック", status: "registered", aliases: ["coincheck", "コインチェック"] },
  { id: "bitflyer", officialUrl: "https://bitflyer.com", name: "bitFlyer", kana: "ビットフライヤー", status: "registered", aliases: ["bitflyer", "ビットフライヤー"] },
  { id: "bitbank", officialUrl: "https://bitbank.cc", name: "bitbank", kana: "ビットバンク", status: "registered", note: "2026年10月、SBIグループの完全子会社となりました(沿革として詳細ページに記録)。", history: [{ date: "2026年10月", title: "SBIグループの完全子会社となる" }], aliases: ["bitbank", "ビットバンク"] },
  { id: "gmo", officialUrl: "https://coin.z.com/jp/", name: "GMOコイン", kana: "GMOコイン", status: "registered", aliases: ["gmoコイン", "gmo"] },
  { id: "sbivc", officialUrl: "https://www.sbivc.co.jp", name: "SBI VCトレード", kana: "SBI VCトレード", status: "registered", note: "サービスを終了したDMM Bitcoinの口座の移管先となった業者です(2025年)。", history: [{ date: "2025年", title: "DMM Bitcoinの口座の移管先となる" }], aliases: ["sbi vcトレード", "sbivc", "sbi vc"] },
  { id: "binance-jp", name: "Binance Japan", kana: "バイナンス ジャパン", status: "registered", note: "取扱い銘柄数は約66で、登録業者のなかで最多とされています(公表報道ベース)。", aliases: ["binance japan", "binance", "バイナンス"] },
  { id: "okcoin-jp", officialUrl: "https://www.okcoin.jp", name: "OKCoin Japan", kana: "オーケーコイン・ジャパン", status: "registered", aliases: ["okcoin japan", "okcoin", "オーケーコイン", "okj"] },
  { id: "bittrade", name: "BitTrade", kana: "ビットトレード", status: "registered", aliases: ["bittrade", "ビットトレード"] },
  { id: "rakuten", officialUrl: "https://www.rakuten-wallet.co.jp", name: "楽天ウォレット", kana: "楽天ウォレット", status: "registered", aliases: ["楽天ウォレット", "rakuten wallet", "rakuten"] },
];

export const defaultNote =
  "個人向けの主要業者のひとつ。詳細ページで実質コスト・取扱い銘柄・入出金を確認できます。";

export function normalize(s: string) {
  return s.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}

export type CheckResult =
  | { kind: "empty" }
  | { kind: "registered"; exchange: Exchange }
  | { kind: "closed" }
  | { kind: "unknown" };

/** サービス終了済みの業者の表記(空白除去後の完全一致)。前方一致だと「dmm〜」を名乗る別サービスまで終了扱いになる。 */
const CLOSED_ALIASES = ["dmm", "dmmbitcoin", "dmmビットコイン", "dmmbtc"];

/** 完全一致(表記ゆれ込み)のみ。部分一致は偽陽性を生むため使わない。 */
export function checkOperator(input: string): CheckResult {
  const q = normalize(input);
  if (!q) return { kind: "empty" };
  if (CLOSED_ALIASES.includes(q.replace(/\s/g, ""))) return { kind: "closed" };
  const hit = exchanges.find((e) =>
    [e.name, e.kana, ...e.aliases].some((n) => normalize(n) === q),
  );
  return hit ? { kind: "registered", exchange: hit } : { kind: "unknown" };
}

export function getExchange(id: string) {
  return exchanges.find((e) => e.id === id);
}
