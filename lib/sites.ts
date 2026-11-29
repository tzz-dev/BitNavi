export type CategoryId =
  | "exchange"
  | "wallet"
  | "data"
  | "explorer"
  | "news"
  | "defi"
  | "tax"
  | "learn";

export type Category = { id: CategoryId; label: string; description: string };

export type Site = {
  name: string;
  url: string;
  description: string;
  category: CategoryId;
  /** 日本の暗号資産交換業者(登録業者)など、国内向けサービス */
  jp?: boolean;
  tags?: string[];
};

export const categories: Category[] = [
  { id: "exchange", label: "取引所", description: "暗号資産の売買ができるサービス" },
  { id: "wallet", label: "ウォレット", description: "資産を自分で管理するためのツール" },
  { id: "data", label: "相場・分析", description: "価格やオンチェーンデータの確認" },
  { id: "explorer", label: "エクスプローラー", description: "トランザクションやアドレスの検索" },
  { id: "news", label: "ニュース", description: "業界の最新情報" },
  { id: "defi", label: "DeFi", description: "分散型の取引・貸借サービス" },
  { id: "tax", label: "税金・損益計算", description: "確定申告に役立つツール" },
  { id: "learn", label: "公式・学習", description: "規制当局や公式の情報源" },
];

export const sites: Site[] = [
  // 取引所
  { name: "bitFlyer", url: "https://bitflyer.com", description: "国内大手の暗号資産取引所。", category: "exchange", jp: true },
  { name: "Coincheck", url: "https://coincheck.com/ja/", description: "アプリが使いやすい国内取引所。", category: "exchange", jp: true },
  { name: "GMOコイン", url: "https://coin.z.com/jp/", description: "現物・レバレッジ取引に対応する国内取引所。", category: "exchange", jp: true },
  { name: "bitbank", url: "https://bitbank.cc", description: "板取引に強い国内取引所。", category: "exchange", jp: true },
  { name: "SBI VCトレード", url: "https://www.sbivc.co.jp", description: "SBIグループの暗号資産取引サービス。", category: "exchange", jp: true },
  { name: "OKJ", url: "https://www.okcoin.jp", description: "OKCoin Japan。国内の暗号資産取引所。", category: "exchange", jp: true },
  { name: "BITPOINT", url: "https://www.bitpoint.co.jp", description: "国内の暗号資産取引所。", category: "exchange", jp: true },
  { name: "楽天ウォレット", url: "https://www.rakuten-wallet.co.jp", description: "楽天グループの暗号資産取引サービス。", category: "exchange", jp: true },
  { name: "Binance", url: "https://www.binance.com", description: "世界最大級の取引量を持つ海外取引所。", category: "exchange" },
  { name: "Coinbase", url: "https://www.coinbase.com", description: "米国上場の大手取引所。", category: "exchange" },
  { name: "Kraken", url: "https://www.kraken.com", description: "老舗の海外取引所。", category: "exchange" },

  // ウォレット
  { name: "MetaMask", url: "https://metamask.io", description: "EVM系チェーン向けの定番ブラウザウォレット。", category: "wallet" },
  { name: "Phantom", url: "https://phantom.com", description: "Solanaを中心としたマルチチェーンウォレット。", category: "wallet" },
  { name: "Rabby", url: "https://rabby.io", description: "EVM向けのセキュリティ重視ウォレット。", category: "wallet" },
  { name: "Ledger", url: "https://www.ledger.com", description: "ハードウェアウォレットの代表格。", category: "wallet", tags: ["ハードウェア"] },
  { name: "Trezor", url: "https://trezor.io", description: "オープンソースのハードウェアウォレット。", category: "wallet", tags: ["ハードウェア"] },

  // 相場・分析
  { name: "CoinMarketCap", url: "https://coinmarketcap.com", description: "時価総額ランキングと価格データ。", category: "data" },
  { name: "CoinGecko", url: "https://www.coingecko.com", description: "価格・時価総額・取引所情報を網羅。", category: "data" },
  { name: "TradingView", url: "https://www.tradingview.com", description: "高機能チャートとテクニカル分析。", category: "data" },
  { name: "DefiLlama", url: "https://defillama.com", description: "DeFiのTVLやチェーン別データ。", category: "data" },
  { name: "Glassnode", url: "https://glassnode.com", description: "オンチェーン指標の分析プラットフォーム。", category: "data" },
  { name: "Dune", url: "https://dune.com", description: "SQLでオンチェーンデータを分析・共有。", category: "data" },

  // エクスプローラー
  { name: "Etherscan", url: "https://etherscan.io", description: "Ethereumのブロックエクスプローラー。", category: "explorer" },
  { name: "Solscan", url: "https://solscan.io", description: "Solanaのブロックエクスプローラー。", category: "explorer" },
  { name: "mempool.space", url: "https://mempool.space", description: "Bitcoinのメンプールと手数料の確認。", category: "explorer" },
  { name: "Blockchain.com Explorer", url: "https://www.blockchain.com/explorer", description: "BTC・ETHなど複数チェーンを検索。", category: "explorer" },

  // ニュース
  { name: "CoinPost", url: "https://coinpost.jp", description: "国内最大級の暗号資産ニュースメディア。", category: "news", jp: true },
  { name: "CoinDesk JAPAN", url: "https://www.coindeskjapan.com", description: "CoinDeskの日本版。", category: "news", jp: true },
  { name: "Cointelegraph Japan", url: "https://jp.cointelegraph.com", description: "Cointelegraphの日本語版。", category: "news", jp: true },
  { name: "The Block", url: "https://www.theblock.co", description: "海外の調査・ニュースメディア。", category: "news" },

  // DeFi
  { name: "Uniswap", url: "https://uniswap.org", description: "代表的な分散型取引所(DEX)。", category: "defi" },
  { name: "Aave", url: "https://aave.com", description: "分散型の貸借プロトコル。", category: "defi" },
  { name: "Lido", url: "https://lido.fi", description: "ETHなどのリキッドステーキング。", category: "defi" },
  { name: "Curve", url: "https://curve.fi", description: "ステーブルコイン特化のDEX。", category: "defi" },

  // 税金
  { name: "Gtax", url: "https://gtax.jp", description: "暗号資産の損益計算・確定申告サポート。", category: "tax", jp: true },
  { name: "Cryptact", url: "https://www.cryptact.com/ja", description: "取引履歴から損益を自動計算。", category: "tax", jp: true },
  { name: "国税庁", url: "https://www.nta.go.jp", description: "暗号資産の税務に関する公式情報。", category: "tax", jp: true },

  // 公式・学習
  { name: "金融庁", url: "https://www.fsa.go.jp", description: "登録業者の一覧など規制・制度の公式情報。", category: "learn", jp: true },
  { name: "JVCEA", url: "https://jvcea.or.jp", description: "日本暗号資産取引業協会。", category: "learn", jp: true },
  { name: "ethereum.org", url: "https://ethereum.org/ja/", description: "Ethereumの公式学習ポータル。", category: "learn" },
  { name: "Bitcoin.org", url: "https://bitcoin.org", description: "Bitcoinの基礎を学べる公式サイト。", category: "learn" },
];
