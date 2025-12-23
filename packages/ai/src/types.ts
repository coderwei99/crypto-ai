/**
 * Unified Type Definitions
 *
 * Centralized type definitions for AI module
 */

import type { AIProvider, AIModelConfig } from "./providers";
import type { CustomModelConfig, CustomModelInstance } from "./custom";

// Re-export from providers
export type { AIProvider, AIModelConfig };

// Re-export from custom
export type { CustomModelConfig, CustomModelInstance };

/**
 * Unified model configuration
 * Can be either a provider name or custom model config
 */
export type ModelConfig =
  | { provider: AIProvider; model?: string }
  | CustomModelConfig;

/**
 * Model type for unified interface
 */
export type ModelType = AIProvider | "custom";

/**
 * Validation result
 */
export interface ValidationResult {
  isValid: boolean;
  error?: string;
  responseTime?: number;
}

/**
 * Usage statistics
 */
export interface UsageStats {
  requestCount: number;
  totalTokens: number;
  successRate: number;
}

/**
 * API response metadata
 */
export interface ResponseMetadata {
  model: string;
  finishReason: string;
  created: number;
  processingTime: number;
}

/**
 * Token usage information
 */
export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}
