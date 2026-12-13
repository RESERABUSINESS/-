import { isChatErrorResponse, type ChatRequest } from "@/lib/chat/contracts";
import type { ClientErrorCode } from "./types";

export type SendResult = { ok: true } | { ok: false; code: ClientErrorCode };

/**
 * Posts a message to the chat API. The API currently never returns a model
 * reply; any non-2xx response is mapped to a typed error code for the UI.
 */
export async function sendChatMessage(request: ChatRequest, fetchImpl: typeof fetch = fetch): Promise<SendResult> {
  let response: Response;
  try {
    response = await fetchImpl("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
  } catch {
    return { ok: false, code: "network" };
  }

  if (response.ok) return { ok: true };

  try {
    const body: unknown = await response.json();
    if (isChatErrorResponse(body)) return { ok: false, code: body.error.code };
  } catch {
    // fall through
  }
  return { ok: false, code: "internal_error" };
}
