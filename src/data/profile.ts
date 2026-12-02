export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 이미지 URL. 비워 두면 이름 첫 글자로 대체돼요. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (영문/숫자/하이픈) */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김백건",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요.",
  // 화면에 보이는 최대 크기(sm 이상 144px)보다 넉넉하게 잡아 선명하게 보여요.
  image: "https://placehold.co/192x192/orange/white",
};

// TODO: 보여 주기용 더미 값이에요. 실제 내 링크로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/your-id" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/your-id" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
