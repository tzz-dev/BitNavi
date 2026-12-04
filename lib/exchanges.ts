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
  /** 登録番号(例: 関東財務局長 第00014号)。金融庁の一覧で照合したものだけ */
  registrationNumber?: string;
  /** 登録日(YYYY-MM-DD)。金融庁の一覧で確認できるまで未設定(「確認中」表示) */
  registeredAt?: string;
  /** 本店所在地 */
  headquarters?: string;
  /** 運営会社の会社概要ページ(operator の出典) */
  companyPageUrl?: string;
  /** 沿革(新しい順)。出来事は出典を確認してから追加する */
  history?: { date: string; title: string; body?: string }[];
};

/**
 * 個人向け主要業者。linkVerifiedAt は確認作業の後に埋めること。
 * 未設定のうちは画面に「確認待ち」と表示される(「確認済」とは表示しない)。
 */
export const exchanges: Exchange[] = [
  { id: "coincheck", name: "Coincheck", kana: "コインチェック", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["coincheck", "コインチェック"], operator: "コインチェック株式会社", officialUrl: "https://coincheck.com/ja/", registrationNumber: "関東財務局長 第00014号", registeredAt: "2019-01-11", headquarters: "〒150-6227 東京都渋谷区桜丘町1-4 渋谷サクラステージ SHIBUYAサイド27階" },
  { id: "bitflyer", name: "bitFlyer", kana: "ビットフライヤー", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["bitflyer", "ビットフライヤー"], operator: "株式会社bitFlyer", officialUrl: "https://bitflyer.com", registrationNumber: "関東財務局長 第00003号", registeredAt: "2017-09-29", headquarters: "〒107-6230 東京都港区赤坂9-7-1 ミッドタウン・タワー", companyPageUrl: "https://bitflyer.com/ja-jp/s/company" },
  { id: "bitbank", name: "bitbank", kana: "ビットバンク", status: "registered", note: "2026年10月、SBIグループの完全子会社となりました(沿革として詳細ページに記録)。", linkVerifiedAt: "2026-12-04", aliases: ["bitbank", "ビットバンク"], operator: "ビットバンク株式会社", officialUrl: "https://bitbank.cc", registrationNumber: "関東財務局長 第00004号", registeredAt: "2017-09-29", headquarters: "〒104-0028 東京都中央区八重洲2丁目2-1 東京ミッドタウン八重洲 八重洲セントラルタワー10F", companyPageUrl: "https://corporate.bitbank.cc/company", history: [{"date": "2026年10月", "title": "SBIグループの完全子会社となる"}] },
  { id: "gmo", name: "GMOコイン", kana: "GMOコイン", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["gmoコイン", "gmo"], operator: "GMOコイン株式会社", officialUrl: "https://coin.z.com/jp/", registrationNumber: "関東財務局長 第00006号", registeredAt: "2017-09-29", headquarters: "〒150-0043 東京都渋谷区道玄坂1-2-3 渋谷フクラス（SHIBUYA FUKURAS）", companyPageUrl: "https://coin.z.com/jp/corp/about/company/" },
  { id: "sbivc", name: "SBI VCトレード", kana: "SBI VCトレード", status: "registered", note: "サービスを終了したDMM Bitcoinの口座の移管先となった業者です(2025年)。", linkVerifiedAt: "2026-12-04", aliases: ["sbi vcトレード", "sbivc", "sbi vc"], operator: "SBI VCトレード株式会社", officialUrl: "https://www.sbivc.co.jp", registrationNumber: "関東財務局長 第00011号", headquarters: "〒106-6027 東京都港区六本木1-6-1 泉ガーデンタワー", companyPageUrl: "https://www.sbivc.co.jp/company-profile", history: [{"date": "2025年", "title": "DMM Bitcoinの口座の移管先となる"}] },
  { id: "binance-jp", name: "Binance Japan", kana: "バイナンス ジャパン", status: "registered", note: "取扱い銘柄数は約66で、登録業者のなかで最多とされています(公表報道ベース)。", linkVerifiedAt: "2026-12-04", aliases: ["binance japan", "binance", "バイナンス"], operator: "Binance Japan株式会社", officialUrl: "https://www.binance.com/ja", registrationNumber: "関東財務局長 第00031号", headquarters: "〒102-0084 東京都千代田区二番町9-3" },
  { id: "okcoin-jp", name: "OKCoin Japan", kana: "オーケーコイン・ジャパン", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["okcoin japan", "okcoin", "オーケーコイン", "okj"], operator: "オーケーコイン・ジャパン株式会社", officialUrl: "https://www.okcoin.jp", registrationNumber: "関東財務局長 第00020号", registeredAt: "2020-03-30", headquarters: "〒105-0001 東京都港区虎ノ門1-2-10 虎ノ門桜田通ビル5階", companyPageUrl: "https://www.okj.com/pages/company/about.html" },
  { id: "bittrade", name: "BitTrade", kana: "ビットトレード", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["bittrade", "ビットトレード"], operator: "ビットトレード株式会社", officialUrl: "https://www.bittrade.co.jp/ja-jp/", registrationNumber: "関東財務局長 第00007号", registeredAt: "2017-09-29", headquarters: "〒105-0003 東京都港区西新橋1-1-1", companyPageUrl: "https://m.bittrade.co.jp/ja-jp/profile/" },
  { id: "rakuten", name: "楽天ウォレット", kana: "楽天ウォレット", status: "registered", linkVerifiedAt: "2026-12-04", aliases: ["楽天ウォレット", "rakuten wallet", "rakuten"], operator: "楽天ウォレット株式会社", officialUrl: "https://www.rakuten-wallet.co.jp", registrationNumber: "関東財務局長 第00015号", registeredAt: "2019-03-25", headquarters: "〒107-0062 東京都港区南青山二丁目6番21号 楽天クリムゾンハウス青山", companyPageUrl: "https://www.rakuten-wallet.co.jp/company/company.html" },
];

/** 登録番号・登録日の出典(金融庁の暗号資産交換業者登録一覧)。 */
export const fsaListUrl = "https://www.fsa.go.jp/menkyo/menkyoj/kasoutuka.pdf";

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
