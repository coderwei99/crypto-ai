/**
 * @repo/ai - AI SDK Wrapper Module
 *
 * Unified AI provider interface supporting multiple AI services:
 * - Built-in providers: Gemini, OpenAI, Grok
 * - Custom models via OpenAI-compatible APIs
 */

// Core AI functionality
export { generateText, streamText, type GenerateTextResult } from "ai";

// Built-in providers
export {
  getAIModel,
  getAvailableProviders,
  hasAPIKey,
  DEFAULT_MODELS,
  type AIProvider,
  type AIModelConfig,
} from "./providers";

// Custom model support
export {
  createCustomModel,
  validateCustomModel,
  generateCustomText,
  streamCustomText,
  type CustomModelConfig,
  type CustomModelInstance,
} from "./custom";

// Unified types
export {
  type ModelConfig,
  type ModelType,
  type ValidationResult,
  type UsageStats,
  type ResponseMetadata,
  type TokenUsage,
} from "./types";

// Utilities
export {
  getModel,
  getModelByNameOrConfig,
  validateProvider,
  formatError,
  generateRequestId,
  sleep,
} from "./utils";

// Legacy exports removed - using simplified custom model approach
// If backward compatibility is needed, these can be implemented differently
