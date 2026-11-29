"use client";

import { useState } from "react";

/** 公式サイトのファビコンを表示。取得できなければ頭文字にフォールバック。 */
export function SiteLogo({ name, url }: { name: string; url: string }) {
  const [failed, setFailed] = useState(false);
  const host = new URL(url).hostname;

  return (
    <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white text-sm font-semibold text-neutral-700">
      {failed ? (
        name.charAt(0)
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
