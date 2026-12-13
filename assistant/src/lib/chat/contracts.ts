import { z } from "zod";

export const MAX_MESSAGE_LENGTH = 8000;

export const chatRequestSchema = z.object({
  conversationId: z.uuid().optional(),
  message: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatErrorCodes = [
  "invalid_request",
  "provider_not_configured",
  "not_implemented",
  "internal_error",
] as const;

export type ChatErrorCode = (typeof chatErrorCodes)[number];

export interface ChatErrorResponse {
  error: { code: ChatErrorCode; message: string };
}

export function isChatErrorResponse(value: unknown): value is ChatErrorResponse {
  if (typeof value !== "object" || value === null || !("error" in value)) return false;
  const error = (value as { error: unknown }).error;
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (chatErrorCodes as readonly unknown[]).includes((error as { code: unknown }).code)
  );
}
