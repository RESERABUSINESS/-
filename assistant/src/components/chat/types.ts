import type { ChatErrorCode } from "@/lib/chat/contracts";

export type ClientErrorCode = ChatErrorCode | "network";

export interface LocalMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  status: "pending" | "failed" | "delivered";
  errorCode?: ClientErrorCode;
}
