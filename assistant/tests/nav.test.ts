import { describe, expect, it } from "vitest";
import { isActivePath } from "@/components/layout/nav-items";

describe("isActivePath", () => {
  it("matches home only exactly", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/chat", "/")).toBe(false);
  });

  it("matches nested routes for sections", () => {
    expect(isActivePath("/chat", "/chat")).toBe(true);
    expect(isActivePath("/chat/abc", "/chat")).toBe(true);
    expect(isActivePath("/chatter", "/chat")).toBe(false);
  });
});
