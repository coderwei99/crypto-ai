import { NextResponse } from 'next/server';
import { ExchangePriceFetcher } from '@repo/api/fetcher';

export async function GET() {
  try {
    console.log('\n🎯 执行 basicExample 演示...\n');
    console.log('=== 基础示例：查询 OKX 的 BTC 价格 ===\n');

    // Create OKX exchange instance
    const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });

    // Initialize (load market data)
    await fetcher.initialize();

    // Query BTC/USDT spot price
    const btcPrice = await fetcher.getPrice('BTC/USDT');

    if ('error' in btcPrice) {
      console.error(`❌ 错误: ${btcPrice.error}`);
      return NextResponse.json({ error: btcPrice.error }, { status: 500 });
    }

    // Print detailed information to console
    console.log(`\n📊 BTC/USDT 实时价格:`);
    console.log(`   最新价: ${btcPrice.last} USDT`);
    console.log(`   买一价: ${btcPrice.bid} USDT`);
    console.log(`   卖一价: ${btcPrice.ask} USDT`);
    console.log(`   成交量: ${btcPrice.volume.toFixed(2)} BTC`);
    console.log(`   时间戳: ${new Date(btcPrice.timestamp).toLocaleString()}`);
    console.log('\n✅ basicExample 执行完成\n');

    // Return result
    return NextResponse.json({
      success: true,
      data: {
        symbol: 'BTC/USDT',
        last: btcPrice.last,
        bid: btcPrice.bid,
        ask: btcPrice.ask,
        volume: btcPrice.volume,
        timestamp: new Date(btcPrice.timestamp).toLocaleString()
      }
    });
  } catch (error) {
    console.error('❌ 执行出错:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '执行失败'
      },
      { status: 500 }
    );
  }
}
