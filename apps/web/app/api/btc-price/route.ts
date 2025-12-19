import { NextResponse } from 'next/server'
import { ExchangePriceFetcher } from '@repo/api/fetcher'

export async function GET() {
  try {
    const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' })
    await fetcher.initialize()

    const result = await fetcher.getPrice('BTC/USDT')
    console.log('hahahahah')
    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({
      price: result.last,
      bid: result.bid,
      ask: result.ask,
      volume: result.volume,
      timestamp: result.timestamp,
    })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : '获取价格失败' }, { status: 500 })
  }
}
