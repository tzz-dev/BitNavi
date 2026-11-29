import { cn } from "@/lib/utils";

/** ロゴマーク。app/icon.svg と同じ図形(導航の矢印)。色はテーマに追従する。 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("size-8 shrink-0", className)}
    >
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <polygon points="32,9 51,53 32,43 13,53" fill="#fff" />
      <polygon points="32,9 32,43 13,53" fill="#f3d99b" />
    </svg>
  );
}

/** マーク + 文字ロゴ。`BitNavi` の Navi だけ主色。 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="text-2xl leading-none font-black tracking-tight">
        Bit<span className="text-primary">Navi</span>
      </span>
    </span>
  );
}
