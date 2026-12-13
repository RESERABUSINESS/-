import { describe, expect, it } from "vitest";
import { handleChatRequest } from "@/lib/chat/handle-chat-request";
import { isChatErrorResponse } from "@/lib/chat/contracts";
import { parseServerEnv } from "@/lib/env";

const noProviders = parseServerEnv({});
const withProvider = parseServerEnv({ ANTHROPIC_API_KEY: "test-key" });

describe("handleChatRequest", () => {
  it.each([undefined, null, {}, { message: "" }, { message: "   " }, { message: 42 }])(
    "rejects invalid payload %j with 400",
    (payload) => {
      const result = handleChatRequest(payload, noProviders);
      expect(result.status).toBe(400);
      expect(result.body.error.code).toBe("invalid_request");
    },
  );

  it("rejects an invalid conversationId", () => {
    expect(handleChatRequest({ message: "hi", conversationId: "nope" }, noProviders).status).toBe(400);
  });

  it("returns 503 when no model provider is configured (no fake reply)", () => {
    const result = handleChatRequest({ message: "Hello" }, noProviders);
    expect(result.status).toBe(503);
    expect(result.body.error.code).toBe("provider_not_configured");
    expect(isChatErrorResponse(result.body)).toBe(true);
  });

  it("returns 501 when a provider key exists but integration is not built", () => {
    const result = handleChatRequest({ message: "Hello" }, withProvider);
    expect(result.status).toBe(501);
    expect(result.body.error.code).toBe("not_implemented");
  });
});
