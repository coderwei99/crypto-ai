/**
 * Utility Functions
 *
 * Common utility functions for AI module
 */

import { getAIModel } from "./providers";
import { createCustomModel } from "./custom";
import type { AIProvider, CustomModelConfig, ModelType } from "./types";

/**
 * Unified model getter
 * Supports both built-in providers and custom models
 */
export async function getModel(
  provider: ModelType,
  config?: string | CustomModelConfig,
): Promise<any> {
  if (provider === "custom") {
    if (!config || typeof config === "string") {
      throw new Error("Custom model requires configuration object");
    }

    const instance = await createCustomModel(config);
    return instance.model;
  }

  // Built-in providers
  const modelName = typeof config === "string" ? config : undefined;
  return getAIModel(provider as AIProvider, modelName);
}

/**
 * Get model by name or configuration
 */
export async function getModelByNameOrConfig(
  input: string | { provider: ModelType; model?: string } | CustomModelConfig,
): Promise<any> {
  if (typeof input === "string") {
    // Parse provider:model format
    const [provider, model] = input.split(":");
    return getModel(provider as ModelType, model);
  }

  if ("baseUrl" in input) {
    // Custom model config
    return getModel("custom", input);
  }

  // Provider config
  return getModel(input.provider, input.model);
}

/**
 * Validate API key for provider
 */
export function validateProvider(provider: AIProvider): {
  isValid: boolean;
  error?: string;
  envVar: string;
} {
  const envVars = {
    gemini: "GOOGLE_GENERATIVE_AI_API_KEY",
    openai: "OPENAI_API_KEY",
    grok: "XAI_API_KEY",
  };

  const envVar = envVars[provider];
  const isValid = !!process.env[envVar];

  return {
    isValid,
    envVar,
    error: isValid ? undefined : `${envVar} 未设置`,
  };
}

/**
 * Format error message
 */
export function formatError(error: unknown, context?: string): string {
  if (error instanceof Error) {
    return context ? `${context}: ${error.message}` : error.message;
  }
  return context ? `${context}: Unknown error` : "Unknown error";
}

/**
 * Generate request ID
 */
export function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Sleep utility
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
