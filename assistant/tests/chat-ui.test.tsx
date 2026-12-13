import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ChatView } from "@/components/chat/chat-view";
import { renderWithIntl } from "./render";

function mockFetch(status: number, body: unknown) {
  const fn = vi.fn(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("ChatView", () => {
  it("shows the empty state and a disabled send button initially", () => {
    renderWithIntl(<ChatView />);
    expect(screen.getByRole("heading", { name: "How can I help?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });

  it("surfaces an honest error when no provider is configured", async () => {
    const fetchMock = mockFetch(503, {
      error: { code: "provider_not_configured", message: "No AI model provider is configured." },
    });
    const user = userEvent.setup();
    renderWithIntl(<ChatView />);

    await user.type(screen.getByLabelText("Message"), "Book a table for two{Enter}");

    expect(fetchMock).toHaveBeenCalledWith("/api/chat", expect.objectContaining({ method: "POST" }));
    expect(screen.getByText("Book a table for two")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/no AI model provider is configured/i),
    );
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("reports network failures", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("offline"))));
    const user = userEvent.setup();
    renderWithIntl(<ChatView />);
    await user.type(screen.getByLabelText("Message"), "Hi{Enter}");
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(/could not reach the server/i));
  });

  it("renders Arabic copy", () => {
    renderWithIntl(<ChatView />, "ar");
    expect(screen.getByRole("heading", { name: "كيف أستطيع مساعدتك؟" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "إرسال" })).toBeDisabled();
  });
});
