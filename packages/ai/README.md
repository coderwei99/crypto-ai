# @repo/ai

AI SDK wrapper module that provides unified multi-provider AI interface.

## Features

- ✅ Google Gemini support
- ⏳ OpenAI support (planned)
- ⏳ Grok (xAI) support (planned)

## Usage

```typescript
import { getAIModel, generateText } from '@repo/ai';

// Use default model
const model = getAIModel('gemini');

// Use specific model (Gemini 2.5)
const flashModel = getAIModel('gemini', 'gemini-2.5-flash');
const proModel = getAIModel('gemini', 'gemini-2.5-pro');

// Generate text
const { text } = await generateText({
  model,
  prompt: 'Hello, AI!',
});

console.log(text);
```

## Supported Gemini Models

**Recommended Models:**
- `gemini-2.5-flash` - Latest Flash model, fast and high quality
- `gemini-2.5-pro` - Latest Pro model, best performance
- `gemini-2.0-flash-exp` - Experimental version (default)

**Other Available Models:**
- `gemini-1.5-pro-latest` - 1.5 generation Pro model
- `gemini-1.5-flash` - 1.5 generation Flash model
- `gemini-2.5-flash-image-preview` - Model with image generation support

You can specify any Google Generative AI supported model name via the `model` parameter.

## API

### `getAIModel(provider, modelName?)`

Get AI model instance for specified provider.

**Parameters:**
- `provider`: AI provider name ('gemini' | 'openai' | 'grok')
- `modelName`: Optional model name, uses default model if not provided

**Returns:**
AI model instance

### `getAvailableProviders()`

Get list of all providers with configured API Keys.

### `hasAPIKey(provider)`

Check if API Key is configured for specified provider.

## Environment Variables

Configure the following environment variables in your application's `.env.local`:

```env
# Google Gemini
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key

# OpenAI (future)
OPENAI_API_KEY=your_api_key

# Grok (future)
XAI_API_KEY=your_api_key
```
