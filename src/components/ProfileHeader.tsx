import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 아래로 떨어지는 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="relative size-32 overflow-hidden rounded-full bg-white/60 shadow-[0_18px_40px_-14px_rgb(160_90_50/0.45),0_2px_6px_rgb(160_90_50/0.12)] ring-4 ring-white/80 sm:size-36">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="144px"
            className="object-cover"
            // SVG와 외부 이미지는 Next 이미지 최적화를 거치지 않고 그대로 불러와요.
            // (placehold.co는 기본으로 SVG를 돌려줘서 최적화 대상이 아니에요.)
            unoptimized={
              profile.image.endsWith(".svg") || /^https?:\/\//.test(profile.image)
            }
            priority
          />
        ) : (
          <span
            aria-hidden
            className="flex h-full w-full items-center justify-center text-4xl font-semibold text-muted"
          >
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">{profile.bio}</p>
    </header>
  );
}
