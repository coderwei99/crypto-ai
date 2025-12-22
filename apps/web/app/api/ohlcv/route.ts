import { NextResponse } from 'next/server'
import { ExchangePriceFetcher } from '@repo/api/fetcher'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    // symbol: Trading pair (default: BTC/USDT)
    const symbol = searchParams.get('symbol') || 'BTC/USDT'
    // timeframe: Time period (supported: 1m, 5m, 15m, 1h, 4h, 1d, etc., default: 1h)
    const timeframe = searchParams.get('timeframe') || '1h'
    // limit: Number of data points (default: 20)
    const limit = parseInt(searchParams.get('limit') || '20')

    const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' })
    await fetcher.initialize()

    const ohlcv = await fetcher.getOHLCV(symbol, timeframe, limit)

    // Format data for readability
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
