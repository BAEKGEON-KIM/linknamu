import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-40 overflow-hidden rounded-full border-2 border-foreground/80 bg-foreground/5 sm:size-48">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="192px"
            className="object-cover"
            unoptimized={profile.image.endsWith(".svg")}
            priority
          />
        ) : (
          <span
            aria-hidden
            className="flex h-full w-full items-center justify-center text-5xl font-semibold"
          >
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-8 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-3 text-lg text-foreground/70">{profile.bio}</p>
    </header>
  );
}
