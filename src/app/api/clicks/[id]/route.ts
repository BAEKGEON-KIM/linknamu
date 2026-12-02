import type { NextRequest } from "next/server";
import { links } from "@/data/profile";
import { DB_NAME, getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

// 링크 클릭 수를 1 증가시켜요.
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "존재하지 않는 링크예요." }, { status: 404 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ error: "MONGODB_URI가 설정되지 않았어요." }, { status: 503 });
  }

  try {
    const client = await clientPromise;
    await client
      .db(DB_NAME)
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: id },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했어요." }, { status: 500 });
  }
}
