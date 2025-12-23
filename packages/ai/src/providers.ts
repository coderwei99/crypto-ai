/**
 * AI Provider Configuration Module
 *
 * Unified management of multiple AI provider configurations and initialization
 * Supported: Google Gemini, OpenAI, Grok (xAI)
 */

import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { xai } from "@ai-sdk/xai";

/**
 * Supported AI provider types
 */
export type AIProvider = "gemini" | "openai" | "grok";

/**
 * AI model configuration interface
 */
export interface AIModelConfig {
  provider: AIProvider;
  model: string;
  apiKey?: string;
}

/**
 * Default model configuration
 */
export const DEFAULT_MODELS: Record<AIProvider, string> = {
  gemini: "gemini-2.0-flash-exp",
  openai: "gpt-4o-mini",
  grok: "grok-beta",
};

/**
 * Get AI model instance
 *
 * @param provider - AI provider name
 * @param modelName - Optional model name, uses default model if not provided
 * @returns AI model instance
 *
 * @example
 * ```typescript
 * const model = getAIModel('gemini');
 * const customModel = getAIModel('gemini', 'gemini-1.5-pro-latest');
 * ```
 */
export function getAIModel(provider: AIProvider, modelName?: string) {
  const model = modelName || DEFAULT_MODELS[provider];

  switch (provider) {
    case "gemini": {
      const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!apiKey) {
        throw new Error(
          "GOOGLE_GENERATIVE_AI_API_KEY 未设置。请在 .env.local 中配置 API Key。",
        );
      }
      return google(model);
    }

    case "openai": {
      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        throw new Error(
          "OPENAI_API_KEY 未设置。请在 .env.local 中配置 API Key。",
        );
      }
      return openai(model);
    }

    case "grok": {
      const apiKey = process.env.XAI_API_KEY;
      if (!apiKey) {
        throw new Error("XAI_API_KEY 未设置。请在 .env.local 中配置 API Key。");
      }
      return xai(model);
    }

    default: {
      throw new Error(`不支持的 AI 提供商: ${provider}`);
    }
  }
}

/**
 * Verify if API Key is configured
 *
 * @param provider - AI provider name
 * @returns Whether API Key is configured
 */
export function hasAPIKey(provider: AIProvider): boolean {
  switch (provider) {
    case "gemini":
      return !!process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    case "openai":
      return !!process.env.OPENAI_API_KEY;
    case "grok":
      return !!process.env.XAI_API_KEY;
    default:
      return false;
  }
}

/**
 * Get all available AI providers
 *
 * @returns List of providers with configured API Keys
 */
export function getAvailableProviders(): AIProvider[] {
  const providers: AIProvider[] = ["gemini", "openai", "grok"];
  return providers.filter((provider) => hasAPIKey(provider));
}
