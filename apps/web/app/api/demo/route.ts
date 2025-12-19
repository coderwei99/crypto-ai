import { NextResponse } from 'next/server';
import { ExchangePriceFetcher } from '@repo/api/fetcher';

export async function GET() {
  try {
    console.log('\n🎯 执行 basicExample 演示...\n');
    console.log('=== 基础示例：查询 OKX 的 BTC 价格 ===\n');

    // 创建 OKX 交易所实例
    const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });

    // 初始化（加载市场数据）
    await fetcher.initialize();

    // 查询 BTC/USDT 现货价格
    const btcPrice = await fetcher.getPrice('BTC/USDT');

    if ('error' in btcPrice) {
      console.error(`❌ 错误: ${btcPrice.error}`);
      return NextResponse.json({ error: btcPrice.error }, { status: 500 });
    }

    // 在控制台打印详细信息
    console.log(`\n📊 BTC/USDT 实时价格:`);
    console.log(`   最新价: ${btcPrice.last} USDT`);
    console.log(`   买一价: ${btcPrice.bid} USDT`);
    console.log(`   卖一价: ${btcPrice.ask} USDT`);
    console.log(`   成交量: ${btcPrice.volume.toFixed(2)} BTC`);
    console.log(`   时间戳: ${new Date(btcPrice.timestamp).toLocaleString()}`);
    console.log('\n✅ basicExample 执行完成\n');

    // 返回结果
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
