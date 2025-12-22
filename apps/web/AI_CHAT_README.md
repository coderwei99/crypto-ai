# AI Chat 功能说明

## 功能概述

本项目集成了 Vercel AI SDK，支持与多个 AI 提供商进行对话。

**当前支持：**
- ✅ Google Gemini（已实现）

**计划支持：**
- ⏳ OpenAI GPT
- ⏳ Grok (xAI)

---

## 快速开始

### 1. 配置 API Key

复制环境变量示例文件：
```bash
cp .env.example .env.local
```

在 `.env.local` 中填写你的 API Key：
```env
# Google Gemini API Key（必需）
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

**获取 API Key：**
- Google Gemini: https://ai.google.dev/

### 2. 启动开发服务器

```bash
bun dev
```

### 3. 测试 AI Chat 功能

**方法一：使用 curl 测试**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "用简短的话介绍一下比特币",
    "provider": "gemini"
  }'
```

**方法二：查看可用的提供商**
```bash
curl http://localhost:3000/api/ai/chat
```

---

## API 文档

### POST `/api/ai/chat`

与 AI 模型进行对话。

**请求体：**
```typescript
{
  prompt: string;        // 必需：用户输入的提示词
  provider?: string;     // 可选：AI 提供商（默认：'gemini'）
  model?: string;        // 可选：模型名称（不提供则使用默认）
}
```

**响应：**
```typescript
{
  success: true,
  data: {
    text: string;           // AI 生成的文本
    provider: string;       // 使用的提供商
    model: string;          // 使用的模型
    usage: {                // Token 使用统计
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
    },
    duration: number;       // 响应时间（毫秒）
  }
}
```

**示例：**
```bash
# 使用默认模型（Gemini 2.0 Flash）
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, AI!"}'

# 指定模型
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "分析一下 BTC 的市场趋势",
    "provider": "gemini",
    "model": "gemini-1.5-pro-latest"
  }'
```

### GET `/api/ai/chat`

获取可用的 AI 提供商列表。

**响应：**
```typescript
{
  success: true,
  availableProviders: string[];    // 已配置 API Key 的提供商
  supportedProviders: string[];    // 所有支持的提供商
}
```

---

## 支持的模型

### Google Gemini
- `gemini-2.0-flash-exp`（默认）
- `gemini-1.5-pro-latest`
- `gemini-1.5-flash`

### OpenAI（即将支持）
- `gpt-4o-mini`（默认）
- `gpt-4o`
- `gpt-4-turbo`

### Grok（即将支持）
- `grok-beta`（默认）

---

## 项目结构

```
packages/
└── ai/                      # AI SDK 封装模块（@repo/ai）
    ├── src/
    │   ├── index.ts        # 主入口，导出所有 API
    │   └── providers.ts    # AI 提供商配置
    └── package.json

apps/web/
├── .env.local              # 环境变量配置（不会提交到 git）
├── .env.example            # 环境变量示例
└── app/
    └── api/
        └── ai/
            └── chat/
                └── route.ts # AI Chat API 路由
```

---

## 安全注意事项

- ✅ `.env.local` 已在 `.gitignore` 中，不会被提交
- ✅ API Key 仅在服务器端使用，不会暴露给客户端
- ✅ 所有 AI 调用都在 API 路由中进行，确保安全

---

## 故障排除

### 错误：API_KEY 未设置

**原因：** 未在 `.env.local` 中配置 API Key

**解决：**
1. 确保已创建 `.env.local` 文件
2. 填写正确的 API Key
3. 重启开发服务器

### 错误：Provider 尚未实现

**原因：** 使用了尚未实现的提供商（如 openai、grok）

**解决：**
- 当前仅支持 `gemini`
- 其他提供商将在后续版本中支持

---

## 未来扩展

- [ ] 支持流式响应（Server-Sent Events）
- [ ] 支持对话历史记录
- [ ] 支持多轮对话上下文
- [ ] 集成更多 AI 提供商（OpenAI、Grok、Claude 等）
- [ ] 支持工具调用（Tool Calling）
- [ ] 支持多模态输入（图片、音频等）
