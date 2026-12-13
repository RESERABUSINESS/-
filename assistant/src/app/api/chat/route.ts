import { NextResponse } from "next/server";
import { handleChatRequest } from "@/lib/chat/handle-chat-request";
import type { ChatErrorResponse } from "@/lib/chat/contracts";
import { getServerEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse<ChatErrorResponse>> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    payload = undefined;
  }

  try {
    const { status, body } = handleChatRequest(payload, getServerEnv());
    return NextResponse.json(body, { status });
  } catch (error) {
    console.error("[api/chat] unexpected error", error);
    return NextResponse.json(
      { error: { code: "internal_error", message: "Unexpected server error." } },
      { status: 500 },
    );
  }
}
