import { NextResponse } from 'next/server'
import { ExchangePriceFetcher } from '@repo/api/fetcher'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    // symbol: 交易对（默认：BTC/USDT）
    const symbol = searchParams.get('symbol') || 'BTC/USDT'
    // timeframe: 时间周期（支持：1m, 5m, 15m, 1h, 4h, 1d 等，默认：1h）
    const timeframe = searchParams.get('timeframe') || '1h'
    // limit: 数据条数（默认：20）
    const limit = parseInt(searchParams.get('limit') || '20')

    const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' })
    await fetcher.initialize()

    const ohlcv = await fetcher.getOHLCV(symbol, timeframe, limit)

    // 格式化数据便于阅读
    const formattedData = ohlcv.map(([timestamp, open, high, low, close, volume]) => ({
      time: new Date(timestamp).toLocaleString('zh-CN'),
      timestamp,
      open,
      high,
      low,
      close,
      volume,
    }))

    return NextResponse.json({
      success: true,
      symbol,
      timeframe,
      count: ohlcv.length,
      data: formattedData,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '获取 K 线数据失败',
      },
      { status: 500 }
    )
  }
}
