import { hasConfiguredProvider } from "@/lib/ai/providers";
import type { ServerEnv } from "@/lib/env";
import { chatRequestSchema, type ChatErrorCode, type ChatErrorResponse } from "./contracts";

export interface ChatHandlerResult {
  status: number;
  body: ChatErrorResponse;
}

function failure(status: number, code: ChatErrorCode, message: string): ChatHandlerResult {
  return { status, body: { error: { code, message } } };
}

/**
 * Pure request handler, separated from the route for testability.
 * No model provider integration exists yet, so every valid request ends in an
 * explicit, honest error rather than a fabricated reply.
 */
export function handleChatRequest(payload: unknown, env: ServerEnv): ChatHandlerResult {
  const parsed = chatRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return failure(400, "invalid_request", "Request body must include a non-empty message.");
  }

  if (!hasConfiguredProvider(env)) {
    return failure(503, "provider_not_configured", "No AI model provider is configured.");
  }

  return failure(501, "not_implemented", "Model provider integration is not implemented yet.");
}
