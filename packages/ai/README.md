# @repo/ai

AI SDK 封装模块，提供统一的多提供商 AI 接口。

## 功能

- ✅ 支持 Google Gemini
- ⏳ 计划支持 OpenAI
- ⏳ 计划支持 Grok (xAI)

## 使用

```typescript
import { getAIModel, generateText } from '@repo/ai';

// 使用默认模型
const model = getAIModel('gemini');

// 使用特定模型（Gemini 2.5）
const flashModel = getAIModel('gemini', 'gemini-2.5-flash');
const proModel = getAIModel('gemini', 'gemini-2.5-pro');

// 生成文本
const { text } = await generateText({
  model,
  prompt: 'Hello, AI!',
});

console.log(text);
```

## 支持的 Gemini 模型

**推荐模型：**
- `gemini-2.5-flash` - 最新的 Flash 模型，速度快，质量高
- `gemini-2.5-pro` - 最新的 Pro 模型，最强性能
- `gemini-2.0-flash-exp` - 实验版本（默认）

**其他可用模型：**
- `gemini-1.5-pro-latest` - 1.5 代 Pro 模型
- `gemini-1.5-flash` - 1.5 代 Flash 模型
- `gemini-2.5-flash-image-preview` - 支持图像生成的模型

可以通过 `model` 参数指定任何 Google Generative AI 支持的模型名称。

## API

### `getAIModel(provider, modelName?)`

获取指定提供商的 AI 模型实例。

**参数：**
- `provider`: AI 提供商名称（'gemini' | 'openai' | 'grok'）
- `modelName`: 可选的模型名称，不提供则使用默认模型

**返回：**
AI 模型实例

### `getAvailableProviders()`

获取所有已配置 API Key 的提供商列表。

### `hasAPIKey(provider)`

检查指定提供商的 API Key 是否已配置。

## 环境变量

需要在应用的 `.env.local` 中配置以下环境变量：

```env
# Google Gemini
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key

# OpenAI (未来)
OPENAI_API_KEY=your_api_key

# Grok (未来)
XAI_API_KEY=your_api_key
```
