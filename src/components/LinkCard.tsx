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
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border-2 border-foreground/80 px-5 py-4 text-center text-lg font-medium transition hover:-translate-y-0.5 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:translate-y-0"
    >
      {link.title}
    </a>
  );
}
