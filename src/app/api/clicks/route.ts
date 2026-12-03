import { connection } from "next/server";
import { links } from "@/data/profile";
import { DB_NAME, getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

// 모든 링크의 현재 클릭 수를 한 번에 돌려줘요. 예: { "counts": { "github": 42, "blog": 0 } }
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 DB에서 최신 값을 읽어요.
  await connection();

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ error: "MONGODB_URI가 설정되지 않았어요." }, { status: 503 });
  }

  try {
    const client = await clientPromise;
    const ids = links.map((link) => link.id);
    const docs = await client
      .db(DB_NAME)
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: ids } }, { projection: { count: 1 } })
      .toArray();

    // 아직 한 번도 클릭되지 않은 링크는 DB에 문서가 없으니 0으로 채워요.
    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했어요." }, { status: 500 });
  }
}
