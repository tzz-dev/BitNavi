import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
});

const notoSerifJp = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  weight: ["700", "900"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Google タグマネージャーのコンテナ ID(GTM-XXXXXXX)。公開されても問題のない ID。
// 環境変数で上書きでき、本番ビルドでは既定値を使う(開発中のアクセスは計測しない)。
const gtmId =
  process.env.NEXT_PUBLIC_GTM_ID ??
  (process.env.NODE_ENV === "production" ? "GTM-PX327QBF" : undefined);

export const metadata: Metadata = {
  title: "BitNavi(ビットナビ)| 登録業者だけを、確認して案内する暗号資産ナビ",
  description:
    "金融庁に登録された暗号資産交換業者だけを収録。公式リンクを1件ずつ確認し、手数料はスプレッドを含む実質コストで比較します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${notoJp.variable} ${notoSerifJp.variable} h-full antialiased`}
    >
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
