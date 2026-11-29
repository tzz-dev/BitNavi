import type { Metadata } from "next";
import Link from "next/link";

import { Directory } from "@/components/directory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { sites } from "@/lib/sites";

export const metadata: Metadata = {
  title: "暗号資産リンク集 | BitNavi",
  description: "ウォレット・相場分析・エクスプローラー・ニュースなど、暗号資産の定番サイトをカテゴリ別にまとめたリンク集。",
};

export default function ToolsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 py-10">
        <h1 className="mb-2 font-serif text-3xl font-black">暗号資産リンク集</h1>
        <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
          取引所以外のウォレット・相場分析・ニュースなど、定番サイト {sites.length} 件をカテゴリ別にまとめました。
          登録業者の情報は<Link className="text-primary underline underline-offset-4" href="/">トップページ</Link>をご覧ください。
        </p>
        <Directory />
      </main>
      <SiteFooter />
    </>
  );
}
