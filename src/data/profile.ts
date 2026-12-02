export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로. 비워 두면 이름 첫 글자로 대체돼요. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (영문/숫자/하이픈) */
  id: string;
  title: string;
  url: string;
};

// TODO: 보여 주기용 더미 값이에요. 실제 내 정보로 바꿔 주세요.
export const profile: Profile = {
  name: "김백건",
  bio: "개발자 꿈나무",
  image: "/profile-placeholder.svg",
};

// TODO: 보여 주기용 더미 값이에요. 실제 내 링크로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/your-id" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/your-id" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
