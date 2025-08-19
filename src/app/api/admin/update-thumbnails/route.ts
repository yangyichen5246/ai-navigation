import { NextResponse } from "next/server";

export async function POST() {
  // TODO: 重新实现缩略图更新功能
  return NextResponse.json(
    { message: "缩略图更新功能暂时不可用，正在重新实现中" },
    { status: 501 }
  );
}
