/**
 * @repo/ai - AI SDK 封装模块
 *
 * 提供统一的 AI 提供商接口，支持多个 AI 服务
 */

export {
  getAIModel,
  getAvailableProviders,
  hasAPIKey,
  DEFAULT_MODELS,
  type AIProvider,
  type AIModelConfig,
} from './providers'

// Re-export AI SDK 核心功能
export { generateText, streamText, type GenerateTextResult } from 'ai'
