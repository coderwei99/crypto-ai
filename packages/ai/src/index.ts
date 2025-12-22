/**
 * @repo/ai - AI SDK Wrapper Module
 *
 * Provides unified AI provider interface, supporting multiple AI services
 */

export {
  getAIModel,
  getAvailableProviders,
  hasAPIKey,
  DEFAULT_MODELS,
  type AIProvider,
  type AIModelConfig,
} from './providers'

// Re-export AI SDK core functionality
export { generateText, streamText, type GenerateTextResult } from 'ai'
