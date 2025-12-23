/**
 * Custom Model Support
 *
 * Support for user-defined AI models using OpenAI-compatible APIs
 */

import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText, streamText } from "ai";

/**
 * Custom model configuration
 */
export interface CustomModelConfig {
  /** API base URL */
  baseUrl: string;
  /** API authentication key */
  apiKey: string;
  /** Model identifier/name */
  model: string;
  /** Optional custom headers */
  headers?: Record<string, string>;
  /** Request timeout in milliseconds */
  timeout?: number;
  /** Maximum retry attempts */
  maxRetries?: number;
  /** Temperature parameter (0-2) */
  temperature?: number;
  /** Maximum tokens in response */
  maxTokens?: number;
}

/**
 * Custom model instance
 */
export interface CustomModelInstance {
  /** Unique identifier */
  id: string;
  /** Configuration */
  config: CustomModelConfig;
  /** Creation timestamp */
  createdAt: Date;
  /** Model function for AI SDK */
  model: any;
}

/**
 * Create custom model instance
 */
export async function createCustomModel(
  config: CustomModelConfig,
): Promise<CustomModelInstance> {
  const id = generateId();

  // Create AI SDK compatible provider
  const provider = createOpenAICompatible({
    name: `custom-${id}`,
    baseURL: config.baseUrl,
    apiKey: config.apiKey,
    headers: config.headers,
  });

  // Create model instance
  const model = provider(config.model);

  return {
    id,
    config,
    createdAt: new Date(),
    model,
  };
}

/**
 * Validate custom model configuration
 */
export async function validateCustomModel(config: CustomModelConfig): Promise<{
  isValid: boolean;
  error?: string;
  responseTime?: number;
}> {
  const startTime = Date.now();

  try {
    const provider = createOpenAICompatible({
      name: "validation",
      baseURL: config.baseUrl,
      apiKey: config.apiKey,
      headers: config.headers,
    });

    const model = provider(config.model);

    // Test with a simple prompt
    await generateText({
      model,
      prompt: 'Respond with just "OK"',
      maxOutputTokens: 10,
    });

    const responseTime = Date.now() - startTime;

    return {
      isValid: true,
      responseTime,
    };
  } catch (error) {
    return {
      isValid: false,
      error:
        error instanceof Error ? error.message : "Unknown validation error",
    };
  }
}

/**
 * Generate text using custom model
 */
export async function generateCustomText(
  instance: CustomModelInstance,
  prompt: string,
): Promise<string> {
  const { text } = await generateText({
    model: instance.model,
    prompt,
    temperature: instance.config.temperature,
    maxOutputTokens: instance.config.maxTokens,
  });

  return text;
}

/**
 * Stream text using custom model
 */
export async function* streamCustomText(
  instance: CustomModelInstance,
  prompt: string,
): AsyncIterable<string> {
  const { textStream } = await streamText({
    model: instance.model,
    prompt,
    temperature: instance.config.temperature,
    maxOutputTokens: instance.config.maxTokens,
  });

  for await (const chunk of textStream) {
    yield chunk;
  }
}

/**
 * Generate UUID
 */
function generateId(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
