/**
 * 首页展示的基础数据。出典和时点必须随数字一起维护;
 * 更新数字时同步更新 asOf / source。
 */
export const facts = {
  registeredOperators: {
    value: 27,
    asOf: "2026年9月30日",
    source: "金融庁「暗号資産交換業者登録一覧」(関東25社・近畿2社)",
  },
  accounts: {
    opened: { value: "約1,447万", asOf: "2026年8月", source: "JVCEA月次統計(設定口座数 14,469,295)" },
    active: { value: "約880万", asOf: "2026年3月", source: "JVCEA月次統計(稼働口座数 8,801,638)" },
  },
  warnings: {
    value: 21,
    asOf: "2026年9月29日",
    source: "金融庁公表の無登録業者への警告リスト",
  },
} as const;

export type TimelineItem = { date: string; title: string; body: string };

export const timeline: TimelineItem[] = [
  {
    date: "2026年10月",
    title: "bitbank、SBIグループの完全子会社に",
    body: "登録業者の資本構成の変化として、各社の沿革ページに記録します。",
  },
  {
    date: "2026年7月15日",
    title: "改正金融商品取引法が成立",
    body: "暗号資産は金商法の枠組みへ移行し、業者は「暗号資産取引業者」へ改称予定。施行は2027年7月前後と見込まれ、広告・勧誘ルールは金融商品並みに厳格化されます。",
  },
  {
    date: "2025年",
    title: "DMM Bitcoinがサービス終了",
    body: "口座はSBI VCトレードへ移管されました。「選んだ業者が終わる」ことは実際に起きます——だから状態の記録が必要です。",
  },
];
