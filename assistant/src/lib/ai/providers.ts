import type { ServerEnv } from "@/lib/env";

/**
 * Registry of supported model providers. In this phase the app only detects
 * whether credentials are present; no provider SDK is installed or called.
 */
export const providerDefinitions = [
  { id: "anthropic", label: "Anthropic", envKey: "ANTHROPIC_API_KEY" },
  { id: "openai", label: "OpenAI", envKey: "OPENAI_API_KEY" },
  { id: "google", label: "Google", envKey: "GOOGLE_GENERATIVE_AI_API_KEY" },
] as const satisfies ReadonlyArray<{ id: string; label: string; envKey: keyof ServerEnv }>;

export type ProviderId = (typeof providerDefinitions)[number]["id"];

export interface ProviderStatus {
  id: ProviderId;
  label: string;
  configured: boolean;
}

export function getProviderStatuses(env: ServerEnv): ProviderStatus[] {
  return providerDefinitions.map(({ id, label, envKey }) => ({
    id,
    label,
    configured: Boolean(env[envKey]),
  }));
}

export function hasConfiguredProvider(env: ServerEnv): boolean {
  return getProviderStatuses(env).some((provider) => provider.configured);
}
