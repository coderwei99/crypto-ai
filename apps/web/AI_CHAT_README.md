# AI Chat Feature Documentation

## Feature Overview

This project integrates the Vercel AI SDK and supports conversations with multiple AI providers.

**Currently Supported:**
- ✅ Google Gemini (Implemented)

**Planned Support:**
- ⏳ OpenAI GPT
- ⏳ Grok (xAI)

---

## Quick Start

### 1. Configure API Key

Copy the environment variable example file:
```bash
cp .env.example .env.local
```

Fill in your API Key in `.env.local`:
```env
# Google Gemini API Key (Required)
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

**Get API Key:**
- Google Gemini: https://ai.google.dev/

### 2. Start Development Server

```bash
bun dev
```

### 3. Test AI Chat Feature

**Method 1: Test with curl**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "用简短的话介绍一下比特币",
    "provider": "gemini"
  }'
```

**Method 2: View available providers**
```bash
curl http://localhost:3000/api/ai/chat
```

---

## API Documentation

### POST `/api/ai/chat`

Converse with AI models.

**Request Body:**
```typescript
{
  prompt: string;        // Required: User input prompt
  provider?: string;     // Optional: AI provider (default: 'gemini')
  model?: string;        // Optional: Model name (uses default if not provided)
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    text: string;           // AI-generated text
    provider: string;       // Provider used
    model: string;          // Model used
    usage: {                // Token usage statistics
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
    },
    duration: number;       // Response time (milliseconds)
  }
}
```

**Examples:**
```bash
# Use default model (Gemini 2.0 Flash)
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, AI!"}'

# Specify model
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "分析一下 BTC 的市场趋势",
    "provider": "gemini",
    "model": "gemini-1.5-pro-latest"
  }'
```

### GET `/api/ai/chat`

Get list of available AI providers.

**Response:**
```typescript
{
  success: true,
  availableProviders: string[];    // Providers with configured API Keys
  supportedProviders: string[];    // All supported providers
}
```

---

## Supported Models

### Google Gemini
- `gemini-2.0-flash-exp` (default)
- `gemini-1.5-pro-latest`
- `gemini-1.5-flash`

### OpenAI (Coming Soon)
- `gpt-4o-mini` (default)
- `gpt-4o`
- `gpt-4-turbo`

### Grok (Coming Soon)
- `grok-beta` (default)

---

## Project Structure

```
packages/
└── ai/                      # AI SDK wrapper module (@repo/ai)
    ├── src/
    │   ├── index.ts        # Main entry, exports all APIs
    │   └── providers.ts    # AI provider configuration
    └── package.json

apps/web/
├── .env.local              # Environment variable configuration (not committed to git)
├── .env.example            # Environment variable example
└── app/
    └── api/
        └── ai/
            └── chat/
                └── route.ts # AI Chat API route
```

---

## Security Notes

- ✅ `.env.local` is in `.gitignore` and won't be committed
- ✅ API Keys are only used on the server side and won't be exposed to clients
- ✅ All AI calls are made in API routes to ensure security

---

## Troubleshooting

### Error: API_KEY not set

**Cause:** API Key not configured in `.env.local`

**Solution:**
1. Ensure `.env.local` file is created
2. Fill in the correct API Key
3. Restart the development server

### Error: Provider not yet implemented

**Cause:** Using a provider that hasn't been implemented yet (such as openai, grok)

**Solution:**
- Currently only supports `gemini`
- Other providers will be supported in future versions

---

## Future Enhancements

- [ ] Support streaming responses (Server-Sent Events)
- [ ] Support conversation history
- [ ] Support multi-turn conversation context
- [ ] Integrate more AI providers (OpenAI, Grok, Claude, etc.)
- [ ] Support tool calling
- [ ] Support multimodal input (images, audio, etc.)
