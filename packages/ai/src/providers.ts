/**
 * AI Provider 配置模块
 *
 * 统一管理多个 AI 提供商的配置和初始化
 * 当前支持：Google Gemini
 * 未来支持：OpenAI、Grok (xAI)
 */

import { google } from '@ai-sdk/google';

/**
 * 支持的 AI 提供商类型
 */
export type AIProvider = 'gemini' | 'openai' | 'grok';

/**
 * AI 模型配置接口
 */
export interface AIModelConfig {
  provider: AIProvider;
  model: string;
  apiKey?: string;
}

/**
 * 默认模型配置
 */
export const DEFAULT_MODELS: Record<AIProvider, string> = {
  gemini: 'gemini-2.0-flash-exp',
  openai: 'gpt-4o-mini',
  grok: 'grok-beta',
};

/**
 * 获取 AI 模型实例
 *
 * @param provider - AI 提供商名称
 * @param modelName - 可选的模型名称，不提供则使用默认模型
 * @returns AI 模型实例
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
    case 'gemini': {
      const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!apiKey) {
        throw new Error(
          'GOOGLE_GENERATIVE_AI_API_KEY 未设置。请在 .env.local 中配置 API Key。'
        );
      }
      return google(model);
    }

    case 'openai': {
      // 未来实现
      throw new Error('OpenAI provider 尚未实现，敬请期待');
    }

    case 'grok': {
      // 未来实现
      throw new Error('Grok provider 尚未实现，敬请期待');
    }

    default: {
      throw new Error(`不支持的 AI 提供商: ${provider}`);
    }
  }
}

/**
 * 验证 API Key 是否已配置
 *
 * @param provider - AI 提供商名称
 * @returns 是否已配置 API Key
 */
export function hasAPIKey(provider: AIProvider): boolean {
  switch (provider) {
    case 'gemini':
      return !!process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    case 'openai':
      return !!process.env.OPENAI_API_KEY;
    case 'grok':
      return !!process.env.XAI_API_KEY;
    default:
      return false;
  }
}

/**
 * 获取所有可用的 AI 提供商
 *
 * @returns 已配置 API Key 的提供商列表
 */
export function getAvailableProviders(): AIProvider[] {
  const providers: AIProvider[] = ['gemini', 'openai', 'grok'];
  return providers.filter(provider => hasAPIKey(provider));
}
