"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용해요.
  if (navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
}

type Props = {
  link: LinkItem;
  count: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(link.id);
        onClick(link.id);
      }}
      // 가운데 제목이 클릭 수 글자에 밀리지 않도록 좌우 칸을 같은 너비(1fr)로 둬요.
      className="grid min-h-15 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center text-base font-semibold shadow-[0_8px_24px_-12px_rgb(160_90_50/0.3),inset_0_1px_0_rgb(255_255_255/0.6)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgb(160_90_50/0.38),inset_0_1px_0_rgb(255_255_255/0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:translate-y-0 motion-reduce:transform-none"
    >
      <span aria-hidden />
      <span>{link.title}</span>
      <span className="justify-self-end text-xs font-medium text-muted tabular-nums">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
