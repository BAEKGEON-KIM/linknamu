"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용해요.
  if (navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      className="flex min-h-15 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center text-base font-semibold shadow-[0_8px_24px_-12px_rgb(160_90_50/0.3),inset_0_1px_0_rgb(255_255_255/0.6)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgb(160_90_50/0.38),inset_0_1px_0_rgb(255_255_255/0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 active:translate-y-0 motion-reduce:transform-none"
    >
      {link.title}
    </a>
  );
}
