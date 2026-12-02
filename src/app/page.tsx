import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

// wireframe.png 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 3개 → 하단 점 3개
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 pt-14 pb-8 sm:pt-20">
      <ProfileHeader profile={profile} />

      <section aria-label="링크 목록" className="mt-12 w-full">
        <LinkList links={links} />
      </section>

      <footer aria-hidden className="mt-auto flex gap-2 pt-12">
        <span className="size-2.5 rounded-full bg-foreground/80" />
        <span className="size-2.5 rounded-full bg-foreground/80" />
        <span className="size-2.5 rounded-full bg-foreground/80" />
      </footer>
    </main>
  );
}
