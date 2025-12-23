import { NextResponse } from 'next/server'
import { generateText, getAIModel, getAvailableProviders, type AIProvider } from '@repo/ai'

/**
 * AI Chat API
 *
 * Supports conversation with AI models
 * POST /api/ai/chat
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      prompt,
      provider = 'gemini',
      model,
    }: {
      prompt: string
      provider?: AIProvider
      model?: string
    } = body

    // Validate prompt
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'prompt 参数是必需的,且必须是字符串' }, { status: 400 })
    }

    console.log(`\n🤖 AI Chat 请求:`)
    console.log(`   Provider: ${provider}`)
    console.log(`   Model: ${model || '默认'}`)
    console.log(`   Prompt: ${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}`)

    // Get AI model
    const aiModel = getAIModel(provider, model)
    console.log(`   AI Model: ${aiModel}`)

    // Generate response
    const startTime = Date.now()
    const { text, usage } = await generateText({
      model: aiModel,
      prompt,
    })
    const duration = Date.now() - startTime

    console.log(`\n✅ AI 响应生成成功 (${duration}ms)`)
    console.log(`   Token 使用: ${usage?.totalTokens || 'N/A'}`)
    console.log(`   响应长度: ${text.length} 字符`)

    return NextResponse.json({
      success: true,
      data: {
        text,
        provider,
        model: model || 'default',
        usage: {
          promptTokens: usage?.inputTokens,
          completionTokens: usage?.outputTokens,
          totalTokens: usage?.totalTokens,
        },
        duration,
      },
    })
  } catch (error) {
    console.error('\n❌ AI Chat 错误:', error)

    // Handle API Key not configured error
    if (error instanceof Error && error.message.includes('API_KEY 未设置')) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          hint: '请在 .env.local 文件中配置相应的 API Key',
        },
        { status: 401 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'AI Chat 请求失败',
      },
      { status: 500 }
    )
  }
}

/**
 * Get list of available AI providers
 * GET /api/ai/chat
 */
export async function GET() {
  return NextResponse.json({
    success: true,
    availableProviders: getAvailableProviders(),
    supportedProviders: ['gemini', 'openai', 'grok'],
  })
}
